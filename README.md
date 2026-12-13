# Ideogram 4.6 Local Studio (Unofficial)

A clean, zero-node local desktop studio UI for **Ideogram 4.6 Dev** running on your own **ComfyUI** instance.
Built for 1-click creation, multi-turn surgical image editing, and 4K local generation — completely free on your own GPU.

> **Disclaimer:** This is an unofficial open-source UI client (Apache-2.0) and is **not affiliated with or endorsed by Ideogram AI**. No model weights are included in this repository. Each user accepts the official license on Hugging Face and downloads the weights directly to their own machine.

## Key Features
- **4 Native Languages:** Korean (`한`), English (`EN`), Japanese (`日`), Simplified Chinese (`中`) — switch anytime in the top bar.
- **1-Click Setup Wizard (`⚙️ Setup`):** Auto-detects missing models, links to the Hugging Face license gate & Read token page, and downloads all 4 `int8_convrot` model files (18.7 GB) straight into your `ComfyUI/models/` folders.
- **Text-to-Image (`✨ Generate`):** Aspect ratios (`1:1`, `2:3`, `3:4`, `4:5`, `16:9`), 4 resolution tiers (`1 MP`, `2 MP`, `4 MP / 2K+`, `8 MP / 4K`), Magic Prompt toggle, Seed lock, `Ctrl+Enter` shortcut, and instant Cancel (`⏹️`).
- **Multi-Turn Precise Edit (`🪄 Precise Edit`):**
  - Upload your own photo via **Click, Drag & Drop, or `Ctrl+V` clipboard paste** (auto-resized cleanly to 32px multiples — works with any phone/web image).
  - Optional **2nd Reference Image** for multi-image outfit/style transfer.
  - Interactive **Before / After comparison slider**, **Snapback** pixel preservation, **Continue Editing** multi-turn timeline, and **1-Click 60fps Swipe MP4 Export** (with auto `2MP / 2K+ / 4K` badge for X/SNS).
- **Local Gallery (`🖼️ Gallery`):** Filter (`Ideogram Only` / `All`), full-size preview, 1-click Send to Edit, download, and delete.

## Requirements
- **GPU:** NVIDIA 16GB VRAM recommended (runs up to native 4K / 8 MP on RTX 5060 Ti 16GB; 8–12GB GPUs work at 1–2 MP)
- **RAM:** 32GB recommended / **Disk:** ~25–30GB free (ComfyUI + 18.7GB models)
- **ComfyUI:** `v0.48.1` or newer
- **Optional:** `ffmpeg` on PATH for 1-click 60fps Before/After MP4 export

## Quick Start
1. Install or update **ComfyUI** (`v0.48.1+`).
2. Run `start.bat` (Windows) or `python server.py` (macOS/Linux).
3. Open `http://127.0.0.1:8789` → go to **`⚙️ Setup`** → accept the license on Hugging Face (`ideogram-ai/Ideogram-4.6-dev-Comfy`), paste your Read token, and click **Download All 4 Models**.
4. Start generating & editing with zero node graphs!

## Benchmarks (RTX 5060 Ti 16GB, `int8_convrot`, 12 steps)
| Resolution | Pixels | Text-to-Image | Precise Edit |
| :--- | :--- | :--- | :--- |
| **2 MP** | `1184 × 1760` | ~65s | ~46s |
| **2K+ (4 MP)** | `1632 × 2464` | ~79s | ~111s |
| **4K (8 MP)** | `2304 × 3456` | ~4m 15s | ~5m 21s |

## License
- **Studio UI Code:** Apache-2.0 (`LICENSE`)
- **Model Weights:** Governed by the [Ideogram 4.6 Non-Commercial Model Agreement](https://ideogram.ai/legal/ideogram-4-6-non-commercial-model-agreement/) (free for personal use and businesses under $1M annual revenue; no hosted API/service resale).
