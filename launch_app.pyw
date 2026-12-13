import json
import os
import pathlib
import subprocess
import sys
import time
import urllib.request

APP_DIR = pathlib.Path(__file__).resolve().parent
CONFIG_FILE = APP_DIR / "config.json"
STUDIO_URL = f"http://127.0.0.1:{os.environ.get('STUDIO_PORT', '8789')}"
CREATE_NO_WINDOW = 0x08000000 if os.name == "nt" else 0


def find_comfy_root() -> pathlib.Path | None:
    candidates = []
    if CONFIG_FILE.exists():
        try:
            cfg = json.loads(CONFIG_FILE.read_text(encoding="utf-8"))
            if cfg.get("comfy_root"):
                candidates.append(pathlib.Path(cfg["comfy_root"]))
        except Exception:
            pass
    if os.environ.get("COMFYUI_ROOT"):
        candidates.append(pathlib.Path(os.environ["COMFYUI_ROOT"]))
    home = pathlib.Path.home()
    candidates.extend([
        APP_DIR.parent / "ComfyUI" / "ComfyUI_windows_portable" / "ComfyUI",
        home / "AI" / "ComfyUI" / "ComfyUI_windows_portable" / "ComfyUI",
        home / "ComfyUI_windows_portable" / "ComfyUI",
        home / "ComfyUI",
        pathlib.Path("C:/ComfyUI_windows_portable/ComfyUI"),
        pathlib.Path("C:/ComfyUI"),
    ])
    for c in candidates:
        if (c / "main.py").exists():
            return c
    return None


def find_python(comfy_root: pathlib.Path | None) -> str:
    if comfy_root:
        portable_py = comfy_root.parent / "python_embeded" / "python.exe"
        if portable_py.exists():
            return str(portable_py)
    return sys.executable or "python"


def get_comfy_url() -> str:
    if CONFIG_FILE.exists():
        try:
            cfg = json.loads(CONFIG_FILE.read_text(encoding="utf-8"))
            if cfg.get("comfy_url"):
                return str(cfg["comfy_url"]).rstrip("/")
        except Exception:
            pass
    return os.environ.get("COMFYUI_URL", "http://127.0.0.1:8188").rstrip("/")


def is_up(url: str, timeout: float = 1.5) -> bool:
    try:
        with urllib.request.urlopen(url, timeout=timeout) as r:
            return r.status == 200
    except Exception:
        return False


def ensure_comfyui(comfy_root: pathlib.Path | None, py_exe: str):
    if is_up(f"{get_comfy_url()}/system_stats"):
        return
    if comfy_root and (comfy_root / "main.py").exists():
        portable_parent = comfy_root.parent
        is_portable = (portable_parent / "python_embeded" / "python.exe").exists()
        cmd = [py_exe, "-s", str(comfy_root / "main.py")]
        if is_portable:
            cmd.append("--windows-standalone-build")
        kwargs = {"cwd": str(portable_parent if is_portable else comfy_root)}
        if os.name == "nt":
            kwargs["creationflags"] = CREATE_NO_WINDOW
        subprocess.Popen(cmd, **kwargs)


def ensure_studio_server(py_exe: str):
    if is_up(f"{STUDIO_URL}/api/status"):
        return
    kwargs = {"cwd": str(APP_DIR)}
    if os.name == "nt":
        kwargs["creationflags"] = CREATE_NO_WINDOW
    subprocess.Popen([py_exe, str(APP_DIR / "server.py")], **kwargs)
    for _ in range(30):
        if is_up(f"{STUDIO_URL}/api/status"):
            return
        time.sleep(0.4)


def open_app_window():
    if os.name == "nt":
        chrome_candidates = [
            pathlib.Path(r"C:\Program Files\Google\Chrome\Application\chrome.exe"),
            pathlib.Path(r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"),
            pathlib.Path(os.environ.get("LOCALAPPDATA", "")) / r"Google\Chrome\Application\chrome.exe",
            pathlib.Path(r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"),
            pathlib.Path(r"C:\Program Files\Microsoft\Edge\Application\msedge.exe"),
        ]
        user_data = APP_DIR / ".app-profile"
        for exe in chrome_candidates:
            if exe.exists():
                subprocess.Popen([
                    str(exe),
                    f"--app={STUDIO_URL}",
                    f"--user-data-dir={user_data}",
                    "--window-size=1380,880",
                    "--no-first-run",
                    "--no-default-browser-check",
                ])
                return
        os.startfile(STUDIO_URL)
    else:
        import webbrowser
        webbrowser.open(STUDIO_URL)


if __name__ == "__main__":
    root = find_comfy_root()
    py = find_python(root)
    ensure_comfyui(root, py)
    ensure_studio_server(py)
    open_app_window()
