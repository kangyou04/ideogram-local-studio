import base64
import io
import json
import math
import mimetypes
import os
import pathlib
import platform
import random
import shutil
import struct
import subprocess
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
import uuid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

APP_DIR = pathlib.Path(__file__).resolve().parent
CONFIG_FILE = APP_DIR / "config.json"
HOST = "127.0.0.1"
PORT = int(os.environ.get("STUDIO_PORT", "8789"))

REQUIRED_MODELS = [
    {
        "key": "dit",
        "label": "Ideogram 4.6 DiT (int8)",
        "repo_path": "diffusion_models/ideogram_4.6_int8_convrot.safetensors",
        "size_gb": 8.93,
    },
    {
        "key": "clip",
        "label": "Qwen3-VL 8B Text Encoder (int8)",
        "repo_path": "text_encoders/qwen3vl_8b_int8_convrot.safetensors",
        "size_gb": 8.71,
    },
    {
        "key": "lora",
        "label": "Magic Prompt LoRA",
        "repo_path": "loras/qwen3vl_8b_ideogram_4.6_magic_prompt_lora_bf16.safetensors",
        "size_gb": 0.78,
    },
    {
        "key": "vae",
        "label": "Flux2 VAE",
        "repo_path": "vae/flux2-vae.safetensors",
        "size_gb": 0.31,
    },
]

ASPECT_RATIOS = {
    "1:1": (1, 1),
    "2:3": (2, 3),
    "3:4": (3, 4),
    "4:5": (4, 5),
    "16:9": (16, 9),
    "9:16": (9, 16),
}

download_state = {
    "running": False,
    "done": False,
    "error": None,
    "current_file": "",
    "completed_files": [],
    "total_files": len(REQUIRED_MODELS),
    "message": "",
}
download_lock = threading.Lock()

# Lazy SlimSAM (CPU-only, 0 MB GPU VRAM, ~110 MB weights, cached per image)
sam_lock = threading.Lock()
sam_state = {
    "model": None,
    "processor": None,
    "loading": False,
    "error": None,
    "cache_key": None,
    "embeddings": None,
    "orig_size": None,
    "reshaped_size": None,
}


def ensure_sam_loaded():
    with sam_lock:
        if sam_state["model"] is not None:
            return sam_state["model"], sam_state["processor"]
        sam_state["loading"] = True
        sam_state["error"] = None
    try:
        from transformers import SamModel, SamProcessor

        model_id = os.environ.get("SAM_MODEL_ID", "facebook/sam-vit-base")
        proc = SamProcessor.from_pretrained(model_id)
        model = SamModel.from_pretrained(model_id).eval()
        with sam_lock:
            sam_state["model"] = model
            sam_state["processor"] = proc
            sam_state["loading"] = False
        return model, proc
    except Exception as e:
        with sam_lock:
            sam_state["loading"] = False
            sam_state["error"] = str(e)
        raise


def sam_embed_image(img_path: pathlib.Path):
    import torch
    from PIL import Image

    st = img_path.stat()
    key = f"{img_path.resolve()}::{st.st_mtime_ns}::{st.st_size}"
    with sam_lock:
        if sam_state["cache_key"] == key and sam_state["embeddings"] is not None:
            return sam_state["embeddings"], sam_state["orig_size"], sam_state["reshaped_size"]

    model, proc = ensure_sam_loaded()
    img = Image.open(img_path).convert("RGB")
    inputs = proc(img, return_tensors="pt")
    with torch.no_grad():
        embs = model.get_image_embeddings(inputs["pixel_values"])
    orig_size = inputs["original_sizes"]
    reshaped_size = inputs["reshaped_input_sizes"]
    with sam_lock:
        sam_state["cache_key"] = key
        sam_state["embeddings"] = embs
        sam_state["orig_size"] = orig_size
        sam_state["reshaped_size"] = reshaped_size
    return embs, orig_size, reshaped_size


def sam_predict_points(
    img_path: pathlib.Path,
    points: list[dict],
    input_dir: pathlib.Path,
    save_mask: bool = False,
    granularity: int = 0,
) -> dict:
    import numpy as np
    import torch
    from PIL import Image, ImageFilter

    model, proc = ensure_sam_loaded()
    embs, orig_size, reshaped_size = sam_embed_image(img_path)
    img = Image.open(img_path).convert("RGB")
    W, H = img.size

    if not points:
        return {"found": False}

    px_pts = []
    px_lbls = []
    for pt in points:
        px = max(0, min(W - 1, int(round(float(pt["x"]) * W))))
        py = max(0, min(H - 1, int(round(float(pt["y"]) * H))))
        px_pts.append([px, py])
        px_lbls.append(1 if int(pt.get("label", 1)) == 1 else 0)

    multi = len(px_pts) == 1
    pt_inputs = proc(img, input_points=[px_pts], input_labels=[px_lbls], return_tensors="pt")
    with torch.no_grad():
        out = model(
            image_embeddings=embs,
            input_points=pt_inputs["input_points"],
            input_labels=pt_inputs["input_labels"],
            multimask_output=multi,
        )
    masks = proc.image_processor.post_process_masks(
        out.pred_masks, orig_size, reshaped_size
    )[0][0]
    scores = out.iou_scores[0][0].tolist()

    if multi and len(scores) == 3:
        areas = [int(masks[i].sum().item()) for i in range(3)]
        order = sorted(range(3), key=lambda i: areas[i])
        if granularity in (0, 1, 2):
            idx = order[granularity]
            if areas[idx] < (W * H * 0.001):
                idx = int(out.iou_scores[0][0].argmax().item())
        else:
            idx = int(out.iou_scores[0][0].argmax().item())
    else:
        idx = int(out.iou_scores[0][0].argmax().item())

    mask_bool = masks[idx].numpy().astype(bool)
    ys, xs = np.where(mask_bool)
    if len(xs) == 0:
        return {"found": False}

    x1, y1, x2, y2 = int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())
    norm_box = [round(x1 / W, 4), round(y1 / H, 4), round(x2 / W, 4), round(y2 / H, 4)]

    # Translucent teal overlay PNG (max 640px wide for crisp + fast preview)
    ov_w = min(640, W)
    ov_h = max(1, int(round(H * (ov_w / W))))
    m_small = Image.fromarray((mask_bool.astype(np.uint8) * 255)).resize((ov_w, ov_h), Image.BILINEAR)
    m_np = np.array(m_small)
    rgba = np.zeros((ov_h, ov_w, 4), dtype=np.uint8)
    rgba[..., 0] = 20
    rgba[..., 1] = 220
    rgba[..., 2] = 200
    rgba[..., 3] = (m_np.astype(np.float32) * 0.42).astype(np.uint8)
    buf = io.BytesIO()
    Image.fromarray(rgba, mode="RGBA").save(buf, format="PNG")
    overlay_url = "data:image/png;base64," + base64.b64encode(buf.getvalue()).decode("ascii")

    mask_filename = ""
    if save_mask:
        m_img = Image.fromarray((mask_bool.astype(np.uint8) * 255), mode="L")
        m_img = m_img.filter(ImageFilter.MaxFilter(7))
        mask_filename = f"_sam_mask_{int(time.time() * 1000)}.png"
        m_img.convert("RGB").save(input_dir / mask_filename, format="PNG")

    return {
        "found": True,
        "bbox": norm_box,
        "pixel_box": [x1, y1, x2, y2],
        "box_w": x2 - x1,
        "box_h": y2 - y1,
        "img_w": W,
        "img_h": H,
        "score": round(float(scores[idx]), 3),
        "overlay_url": overlay_url,
        "mask_filename": mask_filename,
    }


def create_box_mask_png(w: int, h: int, bbox: list[float], dst_path: pathlib.Path):
    from PIL import Image, ImageDraw

    x1 = max(0, min(w - 1, int(round(bbox[0] * w))))
    y1 = max(0, min(h - 1, int(round(bbox[1] * h))))
    x2 = max(x1 + 1, min(w, int(round(bbox[2] * w))))
    y2 = max(y1 + 1, min(h, int(round(bbox[3] * h))))
    m = Image.new("RGB", (w, h), (0, 0, 0))
    draw = ImageDraw.Draw(m)
    draw.rectangle([x1, y1, x2, y2], fill=(255, 255, 255))
    m.save(dst_path, format="PNG")


def auto_detect_comfy_root() -> str:
    env_root = os.environ.get("COMFYUI_ROOT", "").strip()
    if env_root:
        return env_root
    home = pathlib.Path.home()
    candidates = [
        APP_DIR.parent / "ComfyUI" / "ComfyUI_windows_portable" / "ComfyUI",
        home / "AI" / "ComfyUI" / "ComfyUI_windows_portable" / "ComfyUI",
        home / "ComfyUI_windows_portable" / "ComfyUI",
        home / "ComfyUI",
        pathlib.Path("C:/ComfyUI_windows_portable/ComfyUI"),
        pathlib.Path("C:/ComfyUI"),
    ]
    for c in candidates:
        if (c / "main.py").exists():
            return str(c)
    return str(home / "ComfyUI")


def load_config() -> dict:
    cfg = {
        "comfy_url": os.environ.get("COMFYUI_URL", "http://127.0.0.1:8188").rstrip("/"),
        "comfy_root": auto_detect_comfy_root(),
    }
    if CONFIG_FILE.exists():
        try:
            saved = json.loads(CONFIG_FILE.read_text(encoding="utf-8"))
            if isinstance(saved, dict):
                cfg.update({k: v for k, v in saved.items() if v})
        except Exception:
            pass
    cfg["comfy_url"] = str(cfg["comfy_url"]).rstrip("/")
    return cfg


def save_config(cfg: dict):
    CONFIG_FILE.write_text(json.dumps(cfg, indent=2, ensure_ascii=False), encoding="utf-8")


def get_paths() -> tuple[str, pathlib.Path, pathlib.Path, pathlib.Path, pathlib.Path]:
    cfg = load_config()
    root = pathlib.Path(cfg["comfy_root"])
    return cfg["comfy_url"], root, root / "models", root / "output", root / "input"


def compute_dimensions(aspect_ratio: str, megapixels: float) -> tuple[int, int]:
    rw, rh = ASPECT_RATIOS.get(aspect_ratio, (2, 3))
    target_px = max(0.5, min(16.0, float(megapixels))) * 1_000_000
    h = (target_px * (rh / rw)) ** 0.5
    w = h * (rw / rh)
    w = max(256, int(round(w / 32)) * 32)
    h = max(256, int(round(h / 32)) * 32)
    return w, h


def get_image_size(path: pathlib.Path) -> tuple[int, int]:
    try:
        from PIL import Image

        with Image.open(path) as im:
            return im.size
    except Exception:
        pass
    data = path.read_bytes()
    if data[:8] == b"\x89PNG\r\n\x1a\n" and len(data) >= 24:
        return struct.unpack(">II", data[16:24])
    return 1024, 1024


def auto_resolution_tag(w: int, h: int) -> str:
    mp = (w * h) / 1_000_000
    if mp >= 6.5:
        return "4K"
    if mp >= 3.2:
        return "2K+"
    if mp >= 1.6:
        return "2MP"
    return "1MP"


def comfy_get(path: str, timeout: float = 5.0):
    comfy_url, *_ = get_paths()
    req = urllib.request.Request(f"{comfy_url}{path}")
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode("utf-8"))


def comfy_post(path: str, payload: dict | None = None, timeout: float = 15.0):
    comfy_url, *_ = get_paths()
    data = json.dumps(payload).encode("utf-8") if payload is not None else b""
    headers = {"Content-Type": "application/json"} if payload is not None else {}
    req = urllib.request.Request(f"{comfy_url}{path}", data=data, headers=headers, method="POST")
    with urllib.request.urlopen(req, timeout=timeout) as r:
        raw = r.read().decode("utf-8").strip()
        return json.loads(raw) if raw else {"ok": True}


def check_models_status() -> dict:
    comfy_url, root, models_dir, _, _ = get_paths()
    items = []
    installed_count = 0
    for m in REQUIRED_MODELS:
        p = models_dir / m["repo_path"]
        exists = p.exists() and p.is_file() and p.stat().st_size > 1_000_000
        actual_gb = round(p.stat().st_size / (1024**3), 2) if exists else 0.0
        if exists:
            installed_count += 1
        items.append(
            {
                "key": m["key"],
                "label": m["label"],
                "repo_path": m["repo_path"],
                "expected_gb": m["size_gb"],
                "actual_gb": actual_gb,
                "installed": exists,
            }
        )

    hf_user = None
    try:
        from huggingface_hub import HfApi

        hf_user = HfApi().whoami().get("name")
    except Exception:
        hf_user = None

    s2_files = [
        ("Comfy-Org/MiniMax-H3", "diffusion_models/Minimax-h3_Singularity_ref2va_v2_int8.safetensors", 31.67, "Singularity v2 INT8 UNET"),
        ("Comfy-Org/MiniMax-H3", "text_encoders/qwen3vl_32b_minimax_h3_int8_convrot.safetensors", 25.28, "Qwen3-VL 32B INT8"),
        ("Comfy-Org/MiniMax-H3", "loras/minimax_h3_dmd_8step_turbo.safetensors", 2.12, "DMD 8-Step Turbo LoRA"),
        ("Comfy-Org/MiniMax-H3", "vae/minimax_h3_video_vae_fp16.safetensors", 4.85, "Video VAE (FP16)"),
        ("Comfy-Org/MiniMax-H3", "vae/minimax_h3_audio_vae_fp32.safetensors", 0.56, "Audio VAE (FP32)"),
    ]
    s2_ready = all((models_dir / rp).exists() and (models_dir / rp).stat().st_size > 1_000_000 for _, rp, _, _ in s2_files)

    return {
        "comfy_url": comfy_url,
        "comfy_root": str(root),
        "comfy_root_exists": root.exists(),
        "models": items,
        "installed_count": installed_count,
        "total_count": len(REQUIRED_MODELS),
        "all_ready": installed_count == len(REQUIRED_MODELS),
        "packs": {
            "ideogram": {"ready": installed_count == len(REQUIRED_MODELS), "gb": 18.7},
            "video_s2": {"ready": s2_ready, "gb": 64.5},
        },
        "hf_user": hf_user,
    }


def align_h3_frames(duration_sec: int) -> int:
    """MiniMax-H3 frame count must satisfy n % 17 == 5 (24fps)."""
    n = max(5, int(duration_sec) * 24)
    while n % 17 != 5:
        n += 1
    return n


def run_model_download_worker(hf_token: str, packs: list[str] | None = None):
    selected = set(packs or ["ideogram"])
    queue_items = []
    if "ideogram" in selected:
        for m in sorted(REQUIRED_MODELS, key=lambda x: x["size_gb"]):
            queue_items.append(("ideogram-ai/Ideogram-4.6-dev-Comfy", m["repo_path"], m["size_gb"], m["label"]))
    if "video_s2" in selected:
        queue_items.extend([
            ("Comfy-Org/MiniMax-H3", "vae/minimax_h3_audio_vae_fp32.safetensors", 0.56, "Audio VAE (FP32)"),
            ("Comfy-Org/MiniMax-H3", "loras/minimax_h3_dmd_8step_turbo.safetensors", 2.12, "DMD 8-Step Turbo LoRA"),
            ("Comfy-Org/MiniMax-H3", "vae/minimax_h3_video_vae_fp16.safetensors", 4.85, "Video VAE (FP16)"),
            ("Comfy-Org/MiniMax-H3", "text_encoders/qwen3vl_32b_minimax_h3_int8_convrot.safetensors", 25.28, "Qwen3-VL 32B INT8"),
            ("Comfy-Org/MiniMax-H3", "diffusion_models/Minimax-h3_Singularity_ref2va_v2_int8.safetensors", 31.67, "Singularity v2 INT8 UNET"),
        ])
    # Deduplicate by repo_path
    seen = set()
    deduped = []
    for item in queue_items:
        if item[1] not in seen:
            seen.add(item[1])
            deduped.append(item)

    with download_lock:
        download_state.update(
            {
                "running": True,
                "done": False,
                "error": None,
                "current_file": "",
                "completed_files": [],
                "total_files": len(deduped),
                "message": "Verifying Hugging Face token...",
            }
        )
    try:
        from huggingface_hub import HfApi, hf_hub_download, login

        if hf_token:
            login(token=hf_token, add_to_git_credential=False)
        api = HfApi()
        user = api.whoami().get("name", "")
        with download_lock:
            download_state["message"] = f"Authenticated as {user}. Downloading {len(deduped)} selected files..."

        _, _, models_dir, _, _ = get_paths()
        models_dir.mkdir(parents=True, exist_ok=True)

        for repo_id, repo_path, size_gb, label in deduped:
            target = models_dir / repo_path
            if target.exists() and target.stat().st_size > 1_000_000:
                with download_lock:
                    download_state["completed_files"].append(repo_path)
                    download_state["message"] = f"Already installed: {label}"
                continue

            with download_lock:
                download_state["current_file"] = repo_path
                download_state["message"] = f"Downloading: {label} ({size_gb} GB)"

            hf_hub_download(
                repo_id=repo_id,
                filename=repo_path,
                local_dir=str(models_dir),
                token=hf_token or None,
            )
            with download_lock:
                download_state["completed_files"].append(repo_path)

        with download_lock:
            download_state.update(
                {
                    "running": False,
                    "done": True,
                    "current_file": "",
                    "message": f"Selected {len(deduped)} files installed!",
                }
            )
    except Exception as e:
        with download_lock:
            download_state.update({"running": False, "done": False, "error": str(e), "message": str(e)})


def pick_font(size: int = 22):
    from PIL import ImageFont

    candidates = [
        "C:/Windows/Fonts/segoeuib.ttf",
        "C:/Windows/Fonts/arialbd.ttf",
        "/System/Library/Fonts/Helvetica.ttc",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    ]
    for fp in candidates:
        if pathlib.Path(fp).exists():
            try:
                return ImageFont.truetype(fp, size)
            except Exception:
                pass
    return ImageFont.load_default()


def render_swipe_mp4(before_p: pathlib.Path, after_p: pathlib.Path, out_mp4: pathlib.Path, after_label: str):
    import numpy as np
    from PIL import Image, ImageDraw

    b_img = Image.open(before_p).convert("RGB")
    a_img = Image.open(after_p).convert("RGB")
    W, H = a_img.size
    if H > 1280:
        scale = 1280 / H
        W = int(round(W * scale / 2)) * 2
        H = int(round(H * scale / 2)) * 2
    else:
        W = (W // 2) * 2
        H = (H // 2) * 2
    b_img = b_img.resize((W, H), Image.LANCZOS)
    a_img = a_img.resize((W, H), Image.LANCZOS)

    font = pick_font(22)

    def add_badge(img, text, align="left", accent=False):
        im = img.copy().convert("RGBA")
        overlay = Image.new("RGBA", im.size, (0, 0, 0, 0))
        draw = ImageDraw.Draw(overlay)
        bbox = draw.textbbox((0, 0), text, font=font)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
        pad_x, pad_y = 18, 9
        bw, bh = tw + pad_x * 2, th + pad_y * 2
        margin = 22
        x0 = margin if align == "left" else (W - margin - bw)
        y0 = margin
        bg = (20, 24, 34, 195)
        border = (129, 140, 248, 220) if accent else (255, 255, 255, 110)
        draw.rounded_rectangle([x0, y0, x0 + bw, y0 + bh], radius=bh // 2, fill=bg, outline=border, width=2)
        tc = (199, 210, 254, 255) if accent else (255, 255, 255, 255)
        draw.text((x0 + pad_x, y0 + pad_y - 2), text, font=font, fill=tc)
        return Image.alpha_composite(im, overlay).convert("RGB")

    b_arr = np.array(add_badge(b_img, "BEFORE", "left", False))
    a_arr = np.array(add_badge(a_img, after_label, "right", True))

    fps, duration = 60, 5.0
    n_frames = int(fps * duration)
    cmd = [
        "ffmpeg", "-y",
        "-f", "rawvideo", "-vcodec", "rawvideo",
        "-s", f"{W}x{H}", "-pix_fmt", "rgb24", "-r", str(fps),
        "-i", "-",
        "-c:v", "libx264", "-preset", "medium", "-crf", "17",
        "-pix_fmt", "yuv420p", "-movflags", "+faststart",
        str(out_mp4),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.DEVNULL)
    for i in range(n_frames):
        t = i / n_frames
        pos = 0.5 - 0.42 * math.sin(2 * math.pi * t)
        split_x = max(4, min(W - 4, int(round(pos * W))))
        frame = np.empty_like(b_arr)
        frame[:, :split_x] = b_arr[:, :split_x]
        frame[:, split_x:] = a_arr[:, split_x:]
        frame[:, max(0, split_x - 1) : min(W, split_x + 2)] = 255
        pil_f = Image.fromarray(frame)
        draw = ImageDraw.Draw(pil_f)
        cy, r = H // 2, 22
        draw.ellipse([split_x - r, cy - r, split_x + r, cy + r], fill=(255, 255, 255), outline=(15, 18, 25), width=2)
        draw.polygon([(split_x - 10, cy), (split_x - 4, cy - 6), (split_x - 4, cy + 6)], fill=(20, 22, 30))
        draw.polygon([(split_x + 10, cy), (split_x + 4, cy - 6), (split_x + 4, cy + 6)], fill=(20, 22, 30))
        proc.stdin.write(pil_f.tobytes())
    proc.stdin.close()
    if proc.wait() != 0:
        raise RuntimeError("ffmpeg failed (please check ffmpeg is installed on PATH)")


def build_t2i_workflow(prompt: str, width: int, height: int, seed: int, magic_prompt: bool) -> dict:
    wf = {
        "1": {"class_type": "UNETLoader", "inputs": {"unet_name": "ideogram_4.6_int8_convrot.safetensors", "weight_dtype": "default"}},
        "2": {"class_type": "CLIPLoader", "inputs": {"clip_name": "qwen3vl_8b_int8_convrot.safetensors", "type": "ideogram4", "device": "default"}},
        "3": {"class_type": "VAELoader", "inputs": {"vae_name": "flux2-vae.safetensors"}},
        "10": {"class_type": "KSamplerSelect", "inputs": {"sampler_name": "euler"}},
        "11": {"class_type": "RandomNoise", "inputs": {"noise_seed": seed}},
        "12": {"class_type": "BasicGuider", "inputs": {"model": ["1", 0], "conditioning": ["9", 0]}},
        "15": {"class_type": "Ideogram4Scheduler", "inputs": {"steps": 12, "width": width, "height": height, "mu": 1.25, "std": 2.25, "alpha": 0.25}},
        "17": {"class_type": "EmptyFlux2LatentImage", "inputs": {"width": width, "height": height, "batch_size": 1}},
        "13": {"class_type": "SamplerCustomAdvanced", "inputs": {"noise": ["11", 0], "guider": ["12", 0], "sampler": ["10", 0], "sigmas": ["15", 0], "latent_image": ["17", 0]}},
        "14": {"class_type": "VAEDecode", "inputs": {"samples": ["13", 0], "vae": ["3", 0]}},
        "18": {"class_type": "SaveImage", "inputs": {"images": ["14", 0], "filename_prefix": "ideogram_studio_t2i"}},
    }
    if magic_prompt:
        wf["4"] = {
            "class_type": "LoraLoader",
            "inputs": {"model": ["1", 0], "clip": ["2", 0], "lora_name": "qwen3vl_8b_ideogram_4.6_magic_prompt_lora_bf16.safetensors", "strength_model": 0.0, "strength_clip": 1.0},
        }
        wf["7"] = {
            "class_type": "Ideogram46MagicPrompt",
            "inputs": {"clip": ["4", 1], "prompt": prompt, "seed": seed, "max_length": 4096, "temperature": 0.7, "top_k": 20, "top_p": 0.8, "width": width, "height": height},
        }
        wf["9"] = {"class_type": "CLIPTextEncode", "inputs": {"clip": ["2", 0], "text": ["7", 0]}}
    else:
        wf["9"] = {"class_type": "CLIPTextEncode", "inputs": {"clip": ["2", 0], "text": prompt}}
    return wf


def normalize_image_for_edit(path: pathlib.Path) -> tuple[int, int]:
    """Fix EXIF orientation, cap max area to 4096x4096, and align dimensions to multiples of 32."""
    from PIL import Image, ImageOps

    with Image.open(path) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        w, h = im.size
        max_area = 4096 * 4096
        if w * h > max_area:
            scale = (max_area / (w * h)) ** 0.5
            w, h = int(w * scale), int(h * scale)
        w32 = max(256, min(8192, int(round(w / 32)) * 32))
        h32 = max(256, min(8192, int(round(h / 32)) * 32))
        if (w32, h32) != im.size:
            im = im.resize((w32, h32), Image.LANCZOS)
        im.save(path, format="PNG")
        return w32, h32


def build_edit_workflow(
    image_filename: str,
    prompt: str,
    width: int,
    height: int,
    seed: int,
    magic_prompt: bool,
    snapback: bool,
    ref2_filename: str = "",
    ref3_filename: str = "",
    mask_filename: str = "",
) -> dict:
    wf = {
        "1": {"class_type": "UNETLoader", "inputs": {"unet_name": "ideogram_4.6_int8_convrot.safetensors", "weight_dtype": "default"}},
        "2": {"class_type": "CLIPLoader", "inputs": {"clip_name": "qwen3vl_8b_int8_convrot.safetensors", "type": "ideogram4", "device": "default"}},
        "3": {"class_type": "VAELoader", "inputs": {"vae_name": "flux2-vae.safetensors"}},
        "55": {"class_type": "LoadImage", "inputs": {"image": image_filename}},
        "59": {
            "class_type": "ReferenceMultiLatent",
            "inputs": {"positive": ["9", 0], "resolution": "keep resolution", "vae": ["3", 0], "images.image0": ["55", 0]},
        },
        "10": {"class_type": "KSamplerSelect", "inputs": {"sampler_name": "euler"}},
        "11": {"class_type": "RandomNoise", "inputs": {"noise_seed": seed}},
        "12": {"class_type": "BasicGuider", "inputs": {"model": ["1", 0], "conditioning": ["59", 0]}},
        "15": {"class_type": "Ideogram4Scheduler", "inputs": {"steps": 12, "width": width, "height": height, "mu": 1.25, "std": 2.25, "alpha": 0.25}},
        "13": {"class_type": "SamplerCustomAdvanced", "inputs": {"noise": ["11", 0], "guider": ["12", 0], "sampler": ["10", 0], "sigmas": ["15", 0], "latent_image": ["59", 2]}},
        "14": {"class_type": "VAEDecode", "inputs": {"samples": ["13", 0], "vae": ["3", 0]}},
    }

    if ref2_filename:
        wf["57"] = {"class_type": "LoadImage", "inputs": {"image": ref2_filename}}
        wf["59"]["inputs"]["images.image1"] = ["57", 0]

    if ref3_filename:
        wf["58"] = {"class_type": "LoadImage", "inputs": {"image": ref3_filename}}
        wf["59"]["inputs"]["images.image2" if ref2_filename else "images.image1"] = ["58", 0]

    if magic_prompt:
        wf["4"] = {
            "class_type": "LoraLoader",
            "inputs": {"model": ["1", 0], "clip": ["2", 0], "lora_name": "qwen3vl_8b_ideogram_4.6_magic_prompt_lora_bf16.safetensors", "strength_model": 0.0, "strength_clip": 1.0},
        }
        mp_inputs = {
            "clip": ["4", 1],
            "images.image1": ["55", 0],
            "prompt": prompt,
            "seed": seed,
            "max_length": 4096,
            "temperature": 0.7,
            "top_k": 20,
            "top_p": 0.8,
            "width": width,
            "height": height,
        }
        if ref2_filename:
            mp_inputs["images.image2"] = ["57", 0]
        if ref3_filename:
            mp_inputs["images.image3" if ref2_filename else "images.image2"] = ["58", 0]
        wf["7"] = {"class_type": "Ideogram46MagicPrompt", "inputs": mp_inputs}
        wf["9"] = {"class_type": "CLIPTextEncode", "inputs": {"clip": ["2", 0], "text": ["7", 0]}}
    else:
        wf["9"] = {"class_type": "CLIPTextEncode", "inputs": {"clip": ["2", 0], "text": prompt}}

    if snapback:
        sb_inputs = {
            "image": ["14", 0],
            "reference": ["55", 0],
            "change_threshold": 15,
            "blur": 8,
            "feather": 60,
            "shade_match": True,
        }
        if mask_filename:
            wf["62"] = {"class_type": "LoadImageMask", "inputs": {"image": mask_filename, "channel": "red"}}
            sb_inputs["mask"] = ["62", 0]
            sb_inputs["feather"] = 24
        wf["61"] = {"class_type": "Ideogram46Snapback", "inputs": sb_inputs}
        save_src = ["61", 0]
    else:
        save_src = ["14", 0]

    wf["18"] = {"class_type": "SaveImage", "inputs": {"images": save_src, "filename_prefix": "ideogram_studio_edit"}}
    return wf


def safe_resolve(base: pathlib.Path, name: str) -> pathlib.Path | None:
    clean = pathlib.Path(name).name
    if not clean or clean != name.replace("\\", "/").split("/")[-1]:
        return None
    target = (base / clean).resolve()
    try:
        target.relative_to(base.resolve())
    except ValueError:
        return None
    return target


def open_folder_cross_platform(folder: pathlib.Path):
    if not folder.exists():
        return
    sysname = platform.system()
    if sysname == "Windows":
        subprocess.Popen(["explorer", str(folder)])
    elif sysname == "Darwin":
        subprocess.Popen(["open", str(folder)])
    else:
        subprocess.Popen(["xdg-open", str(folder)])


class StudioHandler(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass

    def send_json(self, code: int, obj: dict):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def send_file(self, path: pathlib.Path, download: bool = False):
        if not path.exists() or not path.is_file():
            self.send_error(404, "Not found")
            return
        mime, _ = mimetypes.guess_type(str(path))
        data = path.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", mime or "application/octet-stream")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-cache")
        if download:
            self.send_header("Content-Disposition", f'attachment; filename="{path.name}"')
        self.end_headers()
        self.wfile.write(data)

    def check_local_security(self, require_same_origin: bool = False) -> bool:
        host = (self.headers.get("Host") or "").split(":")[0].lower()
        if host not in ("127.0.0.1", "localhost", "::1", ""):
            self.send_json(403, {"error": "Forbidden host"})
            return False
        if require_same_origin:
            origin = (self.headers.get("Origin") or "").strip().lower()
            referer = (self.headers.get("Referer") or "").strip().lower()
            allowed = (f"http://127.0.0.1:{PORT}", f"http://localhost:{PORT}")
            if origin and not any(origin == a for a in allowed):
                self.send_json(403, {"error": "Forbidden origin"})
                return False
            if not origin and referer and not any(referer.startswith(a + "/") or referer == a for a in allowed):
                self.send_json(403, {"error": "Forbidden referer"})
                return False
        return True

    def read_json_body(self) -> dict:
        max_bytes = 64 * 1024 * 1024
        length = int(self.headers.get("Content-Length", "0"))
        if length < 0 or length > max_bytes:
            raise ValueError(f"Payload too large (max {max_bytes // (1024*1024)} MB)")
        raw = self.rfile.read(length) if length > 0 else b"{}"
        return json.loads(raw.decode("utf-8"))

    def do_GET(self):
        if not self.check_local_security(require_same_origin=False):
            return
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        qs = urllib.parse.parse_qs(parsed.query)
        comfy_url, _, _, output_dir, input_dir = get_paths()

        if path == "/" or path == "/index.html":
            return self.send_file(APP_DIR / "index.html")
        if path == "/app.js":
            return self.send_file(APP_DIR / "app.js")
        if path == "/app_icon.png":
            return self.send_file(APP_DIR / "app_icon.png")
        if path == "/favicon.ico":
            return self.send_file(APP_DIR / "app_icon.ico")

        if path == "/api/status":
            try:
                stats = comfy_get("/system_stats", timeout=2.5)
                sys_info = stats.get("system", {})
                devs = stats.get("devices", [{}])
                gpu_name = devs[0].get("name", "GPU") if devs else "GPU"
                if "NVIDIA" in gpu_name:
                    gpu_name = gpu_name[gpu_name.index("NVIDIA") :].split(" :")[0]
                return self.send_json(200, {"connected": True, "comfyui_version": sys_info.get("comfyui_version", ""), "gpu": gpu_name, "comfy_url": comfy_url})
            except Exception as e:
                return self.send_json(200, {"connected": False, "error": str(e), "comfy_url": comfy_url})

        if path == "/api/setup-status":
            return self.send_json(200, check_models_status())

        if path == "/api/setup/download-status":
            with download_lock:
                return self.send_json(200, dict(download_state))

        if path == "/api/gallery":
            flt = qs.get("filter", ["all"])[0]
            items = []
            if output_dir.exists():
                files = [
                    p
                    for p in output_dir.iterdir()
                    if p.is_file() and p.suffix.lower() in (".png", ".jpg", ".jpeg", ".webp")
                ]
                files.sort(key=lambda p: p.stat().st_mtime, reverse=True)
                for p in files[:80]:
                    is_ideogram = any(k in p.name.lower() for k in ("ideogram", "bench_", "kpop_idol", "orig_2mp"))
                    if flt == "ideogram" and not is_ideogram:
                        continue
                    st = p.stat()
                    w, h = get_image_size(p)
                    items.append(
                        {
                            "filename": p.name,
                            "type": "output",
                            "width": w,
                            "height": h,
                            "res_tag": auto_resolution_tag(w, h),
                            "is_ideogram": is_ideogram,
                            "size_mb": round(st.st_size / (1024 * 1024), 2),
                            "mtime": int(st.st_mtime),
                            "url": f"/api/image?type=output&name={urllib.parse.quote(p.name)}",
                        }
                    )
            return self.send_json(200, {"items": items})

        if path == "/api/image":
            name = qs.get("name", [""])[0]
            img_type = qs.get("type", ["output"])[0]
            download = qs.get("download", ["0"])[0] == "1"
            base = input_dir if img_type == "input" else output_dir
            target = safe_resolve(base, name)
            if not target:
                return self.send_error(400, "Invalid filename")
            return self.send_file(target, download=download)

        if path == "/api/video":
            name = qs.get("name", [""])[0]
            download = qs.get("download", ["0"])[0] == "1"
            target = safe_resolve(output_dir, name)
            if not target or not target.exists():
                return self.send_error(404, "Video not found")
            if target.suffix.lower() not in (".mp4", ".webm", ".mov"):
                return self.send_error(403, "Invalid video type")
            return self.send_file(target, download=download)

        if path.startswith("/api/job/"):
            pid = path.split("/api/job/", 1)[1].strip("/")
            try:
                hist = comfy_get(f"/history/{pid}", timeout=5.0)
                if pid in hist:
                    entry = hist[pid]
                    status = entry.get("status", {})
                    if status.get("status_str") == "error":
                        return self.send_json(200, {"state": "error", "messages": status.get("messages", [])})
                    images = []
                    videos = []
                    for node_out in entry.get("outputs", {}).values():
                        for im in node_out.get("images", []):
                            fname = im["filename"]
                            sub = im.get("subfolder", "")
                            full_p = (output_dir / sub / fname) if sub else (output_dir / fname)
                            w, h = get_image_size(full_p) if full_p.exists() else (0, 0)
                            images.append(
                                {
                                    "filename": fname,
                                    "type": "output",
                                    "width": w,
                                    "height": h,
                                    "res_tag": auto_resolution_tag(w, h),
                                    "url": f"/api/image?type=output&name={urllib.parse.quote(fname)}",
                                }
                            )
                        for vid in list(node_out.get("gifs", [])) + list(node_out.get("videos", [])):
                            vname = vid["filename"]
                            vsub = vid.get("subfolder", "")
                            rel = f"{vsub}/{vname}" if vsub else vname
                            videos.append(
                                {
                                    "filename": vname,
                                    "relpath": rel,
                                    "url": f"/api/video?name={urllib.parse.quote(rel)}",
                                    "download_url": f"/api/video?name={urllib.parse.quote(rel)}&download=1",
                                }
                            )
                    return self.send_json(200, {"state": "done", "images": images, "videos": videos})

                queue = comfy_get("/queue", timeout=5.0)
                running_ids = [x[1] for x in queue.get("queue_running", [])]
                pending_ids = [x[1] for x in queue.get("queue_pending", [])]
                if pid in running_ids:
                    return self.send_json(200, {"state": "running"})
                if pid in pending_ids:
                    return self.send_json(200, {"state": "queued", "position": pending_ids.index(pid) + 1})
                # Neither in history nor in queue -> interrupted/cancelled
                return self.send_json(200, {"state": "cancelled"})
            except Exception as e:
                return self.send_json(500, {"state": "error", "error": str(e)})

        self.send_error(404, "Not found")

    def do_DELETE(self):
        if not self.check_local_security(require_same_origin=True):
            return
        parsed = urllib.parse.urlparse(self.path)
        qs = urllib.parse.parse_qs(parsed.query)
        _, _, _, output_dir, _ = get_paths()
        if parsed.path == "/api/image":
            name = qs.get("name", [""])[0]
            target = safe_resolve(output_dir, name)
            if not target or not target.exists():
                return self.send_json(404, {"error": "File not found"})
            if target.suffix.lower() not in (".png", ".jpg", ".jpeg", ".webp"):
                return self.send_json(403, {"error": "Only image files can be deleted"})
            target.unlink()
            return self.send_json(200, {"deleted": name})
        self.send_error(404, "Not found")

    def do_POST(self):
        if not self.check_local_security(require_same_origin=True):
            return
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        _, _, _, output_dir, input_dir = get_paths()

        if path == "/api/interrupt":
            try:
                comfy_post("/interrupt", None, timeout=5.0)
                return self.send_json(200, {"interrupted": True})
            except Exception as e:
                return self.send_json(500, {"error": str(e)})

        if path == "/api/setup/config":
            try:
                body = self.read_json_body()
                cfg = load_config()
                if body.get("comfy_root"):
                    cand_root = pathlib.Path(str(body["comfy_root"]).strip())
                    if not cand_root.is_absolute():
                        return self.send_json(400, {"error": "comfy_root must be an absolute path"})
                    cfg["comfy_root"] = str(cand_root)
                if body.get("comfy_url"):
                    cand_url = str(body["comfy_url"]).strip().rstrip("/")
                    u = urllib.parse.urlparse(cand_url)
                    host = (u.hostname or "").lower()
                    is_local_lan = (
                        host in ("127.0.0.1", "localhost", "::1")
                        or host.startswith("192.168.")
                        or host.startswith("10.")
                    )
                    if u.scheme not in ("http", "https") or not is_local_lan:
                        return self.send_json(400, {"error": "comfy_url must be a local/LAN http(s) URL"})
                    cfg["comfy_url"] = cand_url
                save_config(cfg)
                return self.send_json(200, check_models_status())
            except Exception as e:
                return self.send_json(500, {"error": str(e)})

        if path == "/api/setup/download":
            try:
                body = self.read_json_body()
                token = (body.get("hf_token") or "").strip()
                packs = body.get("packs") or ["ideogram"]
                with download_lock:
                    if download_state["running"]:
                        return self.send_json(409, {"error": "Download already in progress"})
                threading.Thread(target=run_model_download_worker, args=(token, packs), daemon=True).start()
                return self.send_json(200, {"started": True, "packs": packs})
            except Exception as e:
                return self.send_json(500, {"error": str(e)})

        if path == "/api/export-video":
            try:
                body = self.read_json_body()
                b_name = (body.get("before_filename") or "").strip()
                a_name = (body.get("after_filename") or "").strip()
                b_type = body.get("before_type", "input")

                b_path = safe_resolve(input_dir if b_type == "input" else output_dir, b_name)
                if not b_path or not b_path.exists():
                    b_path = safe_resolve(output_dir, b_name)
                a_path = safe_resolve(output_dir, a_name)
                if not b_path or not b_path.exists() or not a_path or not a_path.exists():
                    return self.send_json(404, {"error": "Before/After image not found"})

                aw, ah = get_image_size(a_path)
                tag = auto_resolution_tag(aw, ah)
                label = (body.get("label") or f"AFTER · Ideogram 4.6 ({tag})").strip()

                out_name = f"compare_{tag.lower().replace('+', 'plus')}_{int(time.time())}.mp4"
                out_mp4 = output_dir / out_name
                render_swipe_mp4(b_path, a_path, out_mp4, label)
                return self.send_json(
                    200,
                    {
                        "filename": out_name,
                        "res_tag": tag,
                        "url": f"/api/image?type=output&name={urllib.parse.quote(out_name)}&download=1",
                    },
                )
            except Exception as e:
                return self.send_json(500, {"error": str(e)})

        if path == "/api/generate":
            try:
                body = self.read_json_body()
                prompt = (body.get("prompt") or "").strip()
                if not prompt:
                    return self.send_json(400, {"error": "Prompt is required"})
                if body.get("clean_vlog"):
                    prompt += (
                        ", clean modern smartphone front-camera vlog POV, bright neutral-ivory indoor diffused lighting around 3800K, "
                        "soft even frontal light with no harsh shadows, 24mm wide-angle lens with natural deep depth of field, "
                        "moderate-low contrast, zero film grain, zero heavy orange-teal cinematic grading"
                    )
                ratio = body.get("aspect_ratio", "2:3")
                mp = float(body.get("megapixels", 2))
                magic = bool(body.get("magic_prompt", True))
                raw_seed = str(body.get("seed", "")).strip()
                seed = int(raw_seed) if raw_seed.isdigit() else random.randint(1, 2**31 - 1)
                w, h = compute_dimensions(ratio, mp)
                wf = build_t2i_workflow(prompt, w, h, seed, magic)
                res = comfy_post("/prompt", {"prompt": wf})
                return self.send_json(200, {"prompt_id": res["prompt_id"], "width": w, "height": h, "seed": seed})
            except Exception as e:
                return self.send_json(500, {"error": str(e)})

        if path == "/api/use-output-for-edit":
            try:
                body = self.read_json_body()
                name = body.get("filename", "")
                src = safe_resolve(output_dir, name)
                if not src or not src.exists():
                    return self.send_json(404, {"error": "Source image not found"})
                input_dir.mkdir(parents=True, exist_ok=True)
                dst = input_dir / src.name
                shutil.copy2(src, dst)
                w, h = get_image_size(dst)
                return self.send_json(
                    200,
                    {"filename": dst.name, "width": w, "height": h, "url": f"/api/image?type=input&name={urllib.parse.quote(dst.name)}"},
                )
            except Exception as e:
                return self.send_json(500, {"error": str(e)})

        if path == "/api/upload":
            try:
                body = self.read_json_body()
                filename = body.get("filename", f"upload_{int(time.time())}.png")
                data_url = body.get("data_url", "")
                _, b64 = data_url.split(",", 1) if "," in data_url else ("", data_url)
                raw = base64.b64decode(b64)
                clean_name = "".join(c if c.isalnum() or c in "._-" else "_" for c in pathlib.Path(filename).name)
                if not clean_name or "." not in clean_name:
                    clean_name = f"upload_{int(time.time())}.png"
                # Prefix timestamp if generic clipboard name
                if clean_name.lower() in ("image.png", "clipboard.png", "blob.png"):
                    clean_name = f"paste_{int(time.time())}.png"
                input_dir.mkdir(parents=True, exist_ok=True)
                # Always normalize to PNG with 32px multiples
                stem = pathlib.Path(clean_name).stem
                dst = input_dir / f"{stem}.png"
                dst.write_bytes(raw)
                w, h = normalize_image_for_edit(dst)
                return self.send_json(
                    200,
                    {"filename": dst.name, "width": w, "height": h, "url": f"/api/image?type=input&name={urllib.parse.quote(dst.name)}"},
                )
            except Exception as e:
                return self.send_json(500, {"error": str(e)})

        if path == "/api/sam/embed":
            try:
                body = self.read_json_body()
                image_name = (body.get("filename") or "").strip()
                in_path = safe_resolve(input_dir, image_name)
                if not in_path or not in_path.exists():
                    out_path = safe_resolve(output_dir, image_name)
                    if out_path and out_path.exists():
                        input_dir.mkdir(parents=True, exist_ok=True)
                        in_path = input_dir / out_path.name
                        shutil.copy2(out_path, in_path)
                    else:
                        return self.send_json(404, {"error": "Image not found"})
                sam_embed_image(in_path)
                return self.send_json(200, {"ready": True, "filename": in_path.name})
            except Exception as e:
                return self.send_json(500, {"error": str(e)})

        if path == "/api/sam/predict":
            try:
                body = self.read_json_body()
                image_name = (body.get("filename") or "").strip()
                points = body.get("points")
                if not points and "x" in body and "y" in body:
                    points = [{"x": body["x"], "y": body["y"], "label": 1}]
                save_mask = bool(body.get("save_mask", False))
                granularity = int(body.get("granularity", 0))
                in_path = safe_resolve(input_dir, image_name)
                if not in_path or not in_path.exists():
                    return self.send_json(404, {"error": "Image not found"})
                res = sam_predict_points(in_path, points or [], input_dir, save_mask=save_mask, granularity=granularity)
                return self.send_json(200, res)
            except Exception as e:
                return self.send_json(500, {"error": str(e)})

        if path == "/api/upload-mask":
            try:
                import numpy as np
                from PIL import Image

                body = self.read_json_body()
                image_name = (body.get("filename") or "").strip()
                data_url = body.get("data_url", "")
                in_path = safe_resolve(input_dir, image_name)
                if not in_path or not in_path.exists():
                    return self.send_json(404, {"error": "Source image not found"})
                W, H = get_image_size(in_path)
                _, b64 = data_url.split(",", 1) if "," in data_url else ("", data_url)
                raw = base64.b64decode(b64)
                ov = Image.open(io.BytesIO(raw)).convert("RGBA").resize((W, H), Image.BILINEAR)
                alpha = np.array(ov)[..., 3]
                mask_bool = alpha > 16
                ys, xs = np.where(mask_bool)
                if len(xs) == 0:
                    return self.send_json(200, {"empty": True})
                x1, y1, x2, y2 = int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())
                norm_box = [round(x1 / W, 4), round(y1 / H, 4), round(x2 / W, 4), round(y2 / H, 4)]
                mask_filename = f"_brush_mask_{int(time.time() * 1000)}.png"
                m_img = Image.fromarray((mask_bool.astype(np.uint8) * 255), mode="L").convert("RGB")
                m_img.save(input_dir / mask_filename, format="PNG")
                return self.send_json(
                    200,
                    {
                        "empty": False,
                        "mask_filename": mask_filename,
                        "bbox": norm_box,
                        "box_w": x2 - x1,
                        "box_h": y2 - y1,
                    },
                )
            except Exception as e:
                return self.send_json(500, {"error": str(e)})

        if path == "/api/edit":
            try:
                body = self.read_json_body()
                image_name = (body.get("filename") or "").strip()
                ref2_name = (body.get("ref2_filename") or "").strip()
                ref3_name = (body.get("ref3_filename") or "").strip()
                mask_name = (body.get("mask_filename") or "").strip()
                pose_3d_mode = bool(body.get("pose_3d_mode", False) or body.get("gaze_lock", False))
                target_mp = float(body.get("megapixels", 0) or 0)
                bbox = body.get("bbox")  # optional [x1, y1, x2, y2] normalized 0..1
                prompt = (body.get("prompt") or "").strip()
                if not image_name:
                    return self.send_json(400, {"error": "Source image is required"})
                if not prompt:
                    return self.send_json(400, {"error": "Edit instruction is required"})

                in_path = safe_resolve(input_dir, image_name)
                if not in_path or not in_path.exists():
                    out_path = safe_resolve(output_dir, image_name)
                    if out_path and out_path.exists():
                        input_dir.mkdir(parents=True, exist_ok=True)
                        in_path = input_dir / out_path.name
                        shutil.copy2(out_path, in_path)
                    else:
                        return self.send_json(404, {"error": "Source image not found"})

                w32, h32 = normalize_image_for_edit(in_path)
                edit_source_name = in_path.name
                if target_mp > 0:
                    from PIL import Image
                    target_px = max(0.5, min(8.5, target_mp)) * 1_000_000
                    aspect = w32 / max(1, h32)
                    th = max(256, int(round(((target_px / aspect) ** 0.5) / 32)) * 32)
                    tw = max(256, int(round((th * aspect) / 32)) * 32)
                    if tw != w32 or th != h32:
                        scaled_name = f"_scaled_{tw}x{th}_{in_path.name}"
                        scaled_path = input_dir / scaled_name
                        with Image.open(in_path) as im:
                            im.convert("RGB").resize((tw, th), Image.Resampling.LANCZOS).save(scaled_path)
                        edit_source_name = scaled_name
                        w32, h32 = tw, th
                if ref2_name:
                    r2_path = safe_resolve(input_dir, ref2_name)
                    if r2_path and r2_path.exists():
                        normalize_image_for_edit(r2_path)
                if ref3_name:
                    r3_path = safe_resolve(input_dir, ref3_name)
                    if r3_path and r3_path.exists():
                        normalize_image_for_edit(r3_path)

                # If user selected a region (bbox or SAM mask), build mask PNG + inject region guidance
                final_mask = ""
                if mask_name:
                    mp = safe_resolve(input_dir, mask_name)
                    if mp and mp.exists():
                        final_mask = mp.name
                elif isinstance(bbox, list) and len(bbox) == 4:
                    final_mask = f"_box_mask_{int(time.time() * 1000)}.png"
                    create_box_mask_png(w32, h32, [float(v) for v in bbox], input_dir / final_mask)

                effective_prompt = prompt
                if isinstance(bbox, list) and len(bbox) == 4:
                    bx1, by1, bx2, by2 = [int(round(float(v) * 100)) for v in bbox]
                    effective_prompt = (
                        f"{prompt} "
                        f"(Apply this change ONLY inside the selected bounding box region from x={bx1}%..{bx2}%, y={by1}%..{by2}%; "
                        f"keep everything outside that region completely unchanged.)"
                    )

                if pose_3d_mode:
                    ref_mapping = []
                    if ref2_name and ref3_name:
                        ref_mapping.append(
                            "Replace the main 3D mannequin in image 1 with the exact person from image 2, "
                            "and replace the additional 3D mannequin in image 1 with the exact person from image 3."
                        )
                    elif ref2_name:
                        ref_mapping.append(
                            "Replace the 3D mannequin in image 1 with the exact person from image 2."
                        )
                    else:
                        ref_mapping.append(
                            "Replace the 3D mannequin(s) in image 1 with realistic human subject(s)."
                        )
                    effective_prompt = (
                        "Transform the 3D mannequin composition in image 1 into a candid, realistic still photograph. "
                        "Strictly preserve the EXACT camera angle, elevation, lens perspective, distance, full-body framing, "
                        "screen positions, body scales, and poses of every mannequin from image 1 (do NOT zoom in or re-frame). "
                        + " ".join(ref_mapping)
                        + " CRITICAL GAZE RULE: Do NOT look at the camera and zero eye contact with the camera unless explicitly requested; "
                        "keep every person's head level and facing the exact head and body direction of their 3D mannequin in image 1. "
                        "Remove all 3D grid lines, floor rings, HUD text, and minimap overlays completely. "
                        f"Camera, Pose & Scene Description: {effective_prompt}"
                    )

                magic = bool(body.get("magic_prompt", True))
                snapback = False if pose_3d_mode else bool(body.get("snapback", True))
                raw_seed = str(body.get("seed", "")).strip()
                seed = int(raw_seed) if raw_seed.isdigit() else random.randint(1, 2**31 - 1)

                wf = build_edit_workflow(
                    edit_source_name,
                    effective_prompt,
                    w32,
                    h32,
                    seed,
                    magic,
                    snapback,
                    ref2_filename=ref2_name,
                    ref3_filename=ref3_name,
                    mask_filename=final_mask,
                )
                res = comfy_post("/prompt", {"prompt": wf})
                return self.send_json(200, {"prompt_id": res["prompt_id"], "width": w32, "height": h32, "seed": seed})
            except Exception as e:
                return self.send_json(500, {"error": str(e)})

        if path == "/api/save-composite":
            try:
                from PIL import Image

                body = self.read_json_body()
                data_url = body.get("data_url", "")
                _, b64 = data_url.split(",", 1) if "," in data_url else ("", data_url)
                raw = base64.b64decode(b64)
                with Image.open(io.BytesIO(raw)) as verify_im:
                    verify_im.verify()
                output_dir.mkdir(parents=True, exist_ok=True)
                out_name = f"ideogram_studio_text_{int(time.time() * 1000)}_{uuid.uuid4().hex[:6]}.png"
                dst = output_dir / out_name
                dst.write_bytes(raw)
                w, h = get_image_size(dst)
                return self.send_json(
                    200,
                    {
                        "filename": out_name,
                        "width": w,
                        "height": h,
                        "url": f"/api/image?type=output&name={urllib.parse.quote(out_name)}",
                        "download_url": f"/api/image?type=output&name={urllib.parse.quote(out_name)}&download=1",
                    },
                )
            except Exception as e:
                return self.send_json(400, {"error": str(e)})

        if path == "/api/upload-voice":
            try:
                body = self.read_json_body()
                data_url = body.get("data_url", "")
                orig_name = (body.get("filename") or "voice.wav").strip()
                _, b64 = data_url.split(",", 1) if "," in data_url else ("", data_url)
                raw = base64.b64decode(b64)
                input_dir.mkdir(parents=True, exist_ok=True)
                ext = pathlib.Path(orig_name).suffix.lower()
                if ext not in (".wav", ".mp3", ".m4a", ".ogg", ".flac", ".mp4", ".mov", ".webm"):
                    return self.send_json(400, {"error": "Unsupported audio/video format"})
                tmp_in = input_dir / f"_tmp_voice_{uuid.uuid4().hex[:8]}{ext}"
                out_name = f"voice_ref_{int(time.time() * 1000)}_{uuid.uuid4().hex[:6]}.wav"
                out_wav = input_dir / out_name
                tmp_in.write_bytes(raw)
                try:
                    # Try skipping initial 0.4s silence; fallback to 0.0s for very short clips
                    cmd = ["ffmpeg", "-y", "-v", "error", "-i", str(tmp_in), "-ss", "0.4", "-t", "3.0", "-vn", "-acodec", "pcm_s16le", "-ar", "32000", "-ac", "1", str(out_wav)]
                    r = subprocess.run(cmd, capture_output=True)
                    if r.returncode != 0 or not out_wav.exists() or out_wav.stat().st_size < 10000:
                        cmd2 = ["ffmpeg", "-y", "-v", "error", "-i", str(tmp_in), "-t", "3.0", "-vn", "-acodec", "pcm_s16le", "-ar", "32000", "-ac", "1", str(out_wav)]
                        r2 = subprocess.run(cmd2, capture_output=True)
                        if r2.returncode != 0 or not out_wav.exists():
                            raise RuntimeError("ffmpeg failed to extract 3s audio")
                finally:
                    tmp_in.unlink(missing_ok=True)
                return self.send_json(200, {"filename": out_name, "label": orig_name})
            except Exception as e:
                return self.send_json(400, {"error": str(e)})

        if path == "/api/video-generate":
            try:
                body = self.read_json_body()
                in_name = (body.get("input_filename") or "").strip()
                voice_name = (body.get("voice_filename") or "").strip()
                prompt = (body.get("prompt") or "").strip()
                dialogue = (body.get("dialogue") or "").strip()
                duration = max(2, min(15, int(body.get("duration", 5))))
                res_tier = str(body.get("resolution", "720p")).lower()
                clean_vlog = bool(body.get("clean_vlog", True))
                seed = body.get("seed")
                seed = int(seed) if seed not in (None, "", 0) else random.randint(1, 2**31 - 1)

                src_path = safe_resolve(input_dir, in_name)
                if not src_path or not src_path.exists():
                    return self.send_json(400, {"error": "Source image not found in input/"})
                if voice_name:
                    vp = safe_resolve(input_dir, voice_name)
                    if not vp or not vp.exists():
                        voice_name = ""

                # Match source aspect ratio, rounded to 32px
                sw, sh = get_image_size(src_path)
                if sw <= 0 or sh <= 0:
                    sw, sh = 768, 1152
                short_side = 736 if res_tier == "720p" else 480
                if sw <= sh:
                    vw = short_side
                    vh = max(256, int(round((short_side * sh / sw) / 32)) * 32)
                else:
                    vh = short_side
                    vw = max(256, int(round((short_side * sw / sh) / 32)) * 32)
                # Cap max dimension safely for 16GB VRAM
                max_dim = 1280 if res_tier == "720p" else 864
                if max(vw, vh) > max_dim:
                    scale = max_dim / max(vw, vh)
                    vw = max(256, int(round((vw * scale) / 32)) * 32)
                    vh = max(256, int(round((vh * scale) / 32)) * 32)

                # Build clean MiniMax-H3 Ref2VA prompt with optional Clean Vlog tone + slow emotional Korean dialogue
                base_motion = prompt or "The person in <Picture 1> keeps her exact face, hair, outfit, and room, looking naturally at the camera with gentle breathing and warm expression."
                if clean_vlog:
                    full_prompt = (
                        "subject_definitions:\n"
                        "<Picture 1> is the exact opening frame.\n\n"
                        "summary:\n"
                        f"One continuous {duration}-second clean handheld smartphone vlog POV video.\n\n"
                        "detailed_description:\n"
                        "Preserve the exact bright, clean ivory-neutral smartphone camera tone, diffused frontal lighting, natural deep depth of field, and clean digital video clarity of <Picture 1>. "
                        "Never shift dark, yellow, or add film grain. Fixed steady eye-level vlog camera, no cuts, no captions, no background music. "
                        + base_motion
                    )
                else:
                    full_prompt = base_motion
                if voice_name:
                    full_prompt += " <Audio 1> guides ONLY her natural speaking timbre, gentle breathy intonation, and emotional vocal warmth; ignore its original words."
                if dialogue:
                    full_prompt += (
                        " Start with a quiet natural breath for 0.6 seconds, then speak VERY SLOWLY, warmly, and emotionally in natural intimate Korean "
                        f'with a gentle pause and sincere feeling (do NOT rush the words): "{dialogue}" '
                        "Natural realistic lip-sync, subtle micro-expressions, lingering warm gaze at the end, clear close-mic voice."
                    )

                # Pick installed models cleanly with fallbacks
                _, _, models_dir, _, _ = get_paths()
                diff_dir = models_dir / "diffusion_models"
                lora_dir = models_dir / "loras"
                te_dir = models_dir / "text_encoders"
                vae_dir = models_dir / "vae"

                clip_name = "qwen3vl_32b_minimax_h3_int8_convrot.safetensors"
                vvae_name = "minimax_h3_video_vae_fp16.safetensors"

                # Free Ideogram 4.6 from 16GB VRAM cleanly before loading MiniMax-H3
                try:
                    comfy_post("/free", {"unload_models": True, "free_memory": True}, timeout=10.0)
                except Exception:
                    pass

                # Single-pass Native 720p Singularity v2 + comfy kitchen attention + DenoTextEncoderUnload + VRAM_Debug + FP16 Video VAE + Audio VAE + crf 15
                frames = align_h3_frames(duration)
                s2_unet = "Minimax-h3_Singularity_ref2va_v2_int8.safetensors"
                s2_lora = "minimax_h3_dmd_8step_turbo.safetensors"
                s2_clip = (
                    "qwen3vl_32b_minimax_h3_int8_convrot.safetensors"
                    if (te_dir / "qwen3vl_32b_minimax_h3_int8_convrot.safetensors").exists()
                    else clip_name
                )
                s2_vae = (
                    "minimax_h3_video_vae_fp16.safetensors"
                    if (vae_dir / "minimax_h3_video_vae_fp16.safetensors").exists()
                    else vvae_name
                )
                wf = {
                    "1": {"class_type": "LoadImage", "inputs": {"image": in_name}},
                    "127": {"class_type": "UNETLoader", "inputs": {"unet_name": s2_unet, "weight_dtype": "default"}},
                    "191": {"class_type": "ModelAttentionBackend", "inputs": {"model": ["127", 0], "attention": "comfy kitchen attention"}},
                    "192": {"class_type": "LoraLoaderModelOnly", "inputs": {"model": ["191", 0], "lora_name": s2_lora, "strength_model": 1.0}},
                    "193": {"class_type": "MiniMaxH3SigmaShift", "inputs": {"model": ["192", 0], "shift_video": 12.0, "shift_audio": 3.0}},
                    "128": {"class_type": "CLIPLoader", "inputs": {"clip_name": s2_clip, "type": "minimax", "device": "default"}},
                    "119": {"class_type": "VAELoader", "inputs": {"vae_name": s2_vae}},
                    "120": {"class_type": "VAELoader", "inputs": {"vae_name": "minimax_h3_audio_vae_fp32.safetensors"}},
                    "141": {
                        "class_type": "MiniMaxH3ReferenceToVideo",
                        "inputs": {
                            "clip": ["128", 0],
                            "vae": ["119", 0],
                            "audio_vae": ["120", 0],
                            "prompt": full_prompt,
                            "width": vw,
                            "height": vh,
                            "length": frames,
                            "ref_image_size": "match",
                            "ref_images.ref_image_0": ["1", 0],
                        },
                    },
                    "195": {"class_type": "DenoTextEncoderUnload", "inputs": {"positive_conditioning": ["141", 0], "text_encoder": ["128", 0]}},
                    "126": {"class_type": "BasicGuider", "inputs": {"model": ["193", 0], "conditioning": ["195", 0]}},
                    "185": {"class_type": "BasicScheduler", "inputs": {"model": ["193", 0], "scheduler": "simple", "steps": 8, "denoise": 1.0}},
                    "184": {"class_type": "KSamplerSelect", "inputs": {"sampler_name": "euler"}},
                    "129": {"class_type": "RandomNoise", "inputs": {"noise_seed": seed}},
                    "125": {
                        "class_type": "SamplerCustomAdvanced",
                        "inputs": {"noise": ["129", 0], "guider": ["126", 0], "sampler": ["184", 0], "sigmas": ["185", 0], "latent_image": ["141", 1]},
                    },
                    "15": {"class_type": "LTXVSeparateAVLatent", "inputs": {"av_latent": ["125", 1]}},
                    "204": {"class_type": "VRAM_Debug", "inputs": {"any_input": ["15", 0], "empty_cache": True, "gc_collect": True, "unload_all_models": True}},
                    "122": {
                        "class_type": "VAEDecodeTiled",
                        "inputs": {"samples": ["204", 0], "vae": ["119", 0], "tile_size": 512, "overlap": 64, "temporal_size": 64, "temporal_overlap": 8},
                    },
                    "121": {"class_type": "VAEDecodeAudio", "inputs": {"samples": ["15", 1], "vae": ["120", 0]}},
                    "144": {
                        "class_type": "VHS_VideoCombine",
                        "inputs": {
                            "images": ["122", 0],
                            "audio": ["121", 0],
                            "frame_rate": 24.0,
                            "loop_count": 0,
                            "filename_prefix": "ideogram_studio_s2_native",
                            "format": "video/h264-mp4",
                            "pingpong": False,
                            "save_output": True,
                            "pix_fmt": "yuv420p",
                            "crf": 15,
                            "save_metadata": True,
                            "trim_to_audio": False,
                        },
                    },
                }
                if voice_name:
                    wf["74"] = {"class_type": "LoadAudio", "inputs": {"audio": voice_name}}
                    wf["141"]["inputs"]["ref_audios.ref_audio_0"] = ["74", 0]
                res = comfy_post("/prompt", {"prompt": wf})
                return self.send_json(
                    200,
                    {"prompt_id": res["prompt_id"], "width": vw, "height": vh, "frames": frames, "seed": seed, "unet": s2_unet},
                )

            except Exception as e:
                return self.send_json(500, {"error": str(e)})

        if path == "/api/open-folder":
            try:
                open_folder_cross_platform(output_dir)
                return self.send_json(200, {"ok": True})
            except Exception as e:
                return self.send_json(500, {"error": str(e)})

        self.send_error(404, "Not found")


if __name__ == "__main__":
    server = ThreadingHTTPServer((HOST, PORT), StudioHandler)
    print(f"Ideogram 4.6 Local Studio running at http://{HOST}:{PORT}", flush=True)
    server.serve_forever()
