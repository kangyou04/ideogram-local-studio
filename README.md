# Ideogram 4.6 Local Studio (Unofficial · Image Edition)

<p align="center">
  <strong>English</strong> ·
  <a href="./README.ko.md">한국어</a> ·
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.zh-CN.md">简体中文</a>
</p>

A clean, zero-node local desktop studio UI for **Ideogram 4.6 Dev** image generation and multi-turn precise editing on your own **ComfyUI** instance — completely free on your local GPU.

> **Disclaimer:** This is an **unofficial open-source UI client (Apache-2.0)** and is **not affiliated with or endorsed by Ideogram AI**. **No model weights (`.safetensors`) are included in this repository.** Each user accepts the official license on Hugging Face and downloads the model weights directly to their own machine.

---

## Key Features

- **4 Native UI Languages:** Korean (`한`), English (`EN`), Japanese (`日`), and Simplified Chinese (`中`) — switch anytime in the top bar.
- **Text-to-Image (`✨ Generate`):**
  - Aspect ratios (`1:1`, `2:3`, `3:4`, `4:5`, `16:9`), 4 resolution tiers (`1 MP`, `2 MP · Recommended`, `4 MP · 2K+`, `8 MP · 4K`), Magic Prompt auto-expansion, Seed lock, and `Ctrl+Enter` shortcut.
- **Multi-Turn Precise Edit (`🪄 Precise Edit`):**
  - **Up to 3 Simultaneous Reference Images:** Source/composition image + Reference Image 2 + Reference Image 3 in a single pass.
  - **Precision Region Tools:** Box selection, official SAM ViT-B multi-point object segmentation, Brush/Eraser, and live Canva-style text layers.
  - **3D Composition Mode (3D Camera Sync):** Automatically locks angle, pose, and gaze direction when pairing a 3D mannequin composition with character reference photos.
  - **Output Resolution Control (`Original` / `2 MP` / `4 MP · 2K+` / `8 MP · 4K`):** Upscale low-res composition inputs cleanly during generation.
  - **Before/After comparison slider**, **Snapback pixel preservation**, **Continue Editing** timeline, and **60fps swipe MP4 export**.
- **1-Click Setup Wizard (`⚙️ Setup`):** Auto-detects your ComfyUI folder and downloads all 4 official `int8_convrot` model files (`18.7 GB`) using your Hugging Face Read token.
- **Local Gallery (`🖼️ Gallery`):** Preview, send directly to Precise Edit, download, and delete.

---

## Requirements

- **GPU:** NVIDIA **16 GB VRAM recommended** (runs up to native 4K / 8 MP on RTX 5060 Ti 16 GB; 8–12 GB GPUs work at 1–2 MP)
- **RAM:** 32 GB recommended / **Free Disk Space:** ~25–30 GB (ComfyUI + 18.7 GB models)
- **ComfyUI:** **`v0.48.1` or newer** required
- **Optional:** `ffmpeg` on PATH (for 60fps Before/After MP4 export)

---

## Quick Start

### Step 1 · Install & Run ComfyUI
1. Install [ComfyUI](https://github.com/comfyanonymous/ComfyUI) (`v0.48.1+` Windows Portable or standard install).
2. Start ComfyUI first so `http://127.0.0.1:8188` is running.

### Step 2 · Download & Launch This Studio
- **Easy Download (Recommended):** Download the latest ZIP from [**Releases**](https://github.com/kangyou04/ideogram-local-studio/releases) and extract it *(or click `Code` → `Download ZIP`)*.
- **Git Clone:**
  ```bash
  git clone https://github.com/kangyou04/ideogram-local-studio.git
  cd ideogram-local-studio
  ```
- **Run:**
  - **Windows:** Double-click `start.bat`
  - **macOS / Linux:** `python server.py`
- Open **`http://127.0.0.1:8789`** in your browser.

---

## Hugging Face Model Setup (Required)

The official Ideogram 4.6 Dev ComfyUI weights are hosted in a **Gated Repository** on Hugging Face. Setup takes ~2 minutes:

### Option A · 1-Click Auto Download Inside the App (Recommended)
1. **Accept the License on Hugging Face**
   - Open [ideogram-ai/Ideogram-4.6-dev-Comfy](https://huggingface.co/ideogram-ai/Ideogram-4.6-dev-Comfy), sign in, and click **"Agree and access repository"**.
2. **Create a Read Token**
   - Open [Hugging Face Access Tokens](https://huggingface.co/settings/tokens) → **Create new token** → select **`Read`** → copy the `hf_...` token.
3. **Download in Studio**
   - Go to `http://127.0.0.1:8789` → **`⚙️ Setup`** tab → paste your `hf_...` token → click **Download All 4 Models**.
   - All 4 files are automatically placed into the correct `ComfyUI/models/` subfolders. *(Your token is never stored in code or config.)*

### Option B · Manual Download
Download the 4 files from the [Files tab of ideogram-ai/Ideogram-4.6-dev-Comfy](https://huggingface.co/ideogram-ai/Ideogram-4.6-dev-Comfy/tree/main) and place them in your `ComfyUI/models/` directory:

| Role | Filename | Size | Target ComfyUI Folder |
| :--- | :--- | ---: | :--- |
| **DiT Main Model (int8)** | `ideogram_4.6_int8_convrot.safetensors` | 8.93 GB | `ComfyUI/models/diffusion_models/` |
| **Text Encoder (Qwen3-VL 8B)** | `qwen3vl_8b_int8_convrot.safetensors` | 8.71 GB | `ComfyUI/models/text_encoders/` |
| **Magic Prompt LoRA** | `qwen3vl_8b_ideogram_4.6_magic_prompt_lora_bf16.safetensors` | 0.78 GB | `ComfyUI/models/loras/` |
| **VAE** | `flux2-vae.safetensors` | 0.31 GB | `ComfyUI/models/vae/` |

> **Total:** ~**18.73 GB**. Once **`✅ Ready (4/4)`** appears in **`⚙️ Setup`**, you are ready to generate and edit.

---

## Benchmarks (RTX 5060 Ti 16 GB · `int8_convrot` · 12 steps)

| Resolution | Dimensions | Text-to-Image | Precise Edit |
| :--- | :--- | ---: | ---: |
| **2 MP (Recommended)** | `1184 × 1760` | ~65s | ~46s |
| **2K+ (4 MP)** | `1632 × 2464` | ~79s | ~111s |
| **4K (8 MP)** | `2304 × 3456` | ~4m 15s | ~5m 21s |

---

## License

- **Studio UI Code:** Apache-2.0 (`LICENSE`)
- **Model Weights:** Governed by the [Ideogram 4.6 Non-Commercial Model Agreement](https://ideogram.ai/legal/ideogram-4-6-non-commercial-model-agreement/) (free for personal use and businesses under $1M annual revenue; no hosted API/service resale).
