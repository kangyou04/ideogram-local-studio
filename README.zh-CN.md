# Ideogram 4.6 Local Studio（非官方 · 图像生成专用版）

<p align="center">
  <a href="./README.md">English</a> ·
  <a href="./README.ko.md">한국어</a> ·
  <a href="./README.ja.md">日本語</a> ·
  <strong>简体中文</strong>
</p>

基于本地 **ComfyUI** 的零节点桌面级开源工作室界面，让您无需连线即可一键使用 **Ideogram 4.6 Dev** 进行本地免费生图与多轮精细编辑。

> **免责声明：** 本项目为**非官方开源 UI 客户端（Apache-2.0）**，与 Ideogram AI 无任何关联或背书。**本仓库不包含任何模型权重（`.safetensors`）。** 用户需使用自己的 Hugging Face 账号同意官方协议后，直接下载模型到本地运行。

---

## 核心功能

- **4 国语言原生界面：** 支持韩语 (`한`)、English (`EN`)、日本語 (`日`)、简体中文 (`中`) 顶部一键切换
- **文生图 (`✨ 生成`):**
  - 比例 (`1:1`, `2:3`, `3:4`, `4:5`, `16:9`)、4 档分辨率 (`1 MP`, `2 MP · 推荐`, `4 MP · 2K+`, `8 MP · 4K`)、Magic Prompt 自动扩写、种子锁定、`Ctrl+Enter` 快捷生成
- **多轮精细编辑 (`🪄 精细编辑`):**
  - **支持最多 3 张参考图同时输入：** 原图（或 3D 构图参考）+ 参考图 2 + 参考图 3 单次生成
  - **精准选区工具：** 框选、官方 SAM ViT-B 多点 AI 抠图、画笔/橡皮擦、实时文字图层
  - **3D 构图参考模式：** 搭配 3D 模型构图与人物参考照时，自动锁定镜头角度、姿势与视线方向
  - **输出分辨率选择 (`原尺寸` / `2 MP` / `4 MP · 2K+` / `8 MP · 4K`):** 低分辨率构图输入也可直接输出高清成品
  - **前后对比滑块**、**Snapback 原图锁定**、**继续编辑（多轮历史）**、**60fps 对比 MP4 导出**
- **一键初始配置 (`⚙️ 设置`):** 自动检测 ComfyUI 路径，填入 Hugging Face Read 令牌即可一键下载全部 4 个模型文件 (`18.7 GB`)
- **本地画廊 (`🖼️ 画廊`):** 预览、一键发送至精细编辑、下载、删除

---

## 配置要求

- **显卡：** 推荐 NVIDIA **16GB 显存**（RTX 5060 Ti 16GB 可原生生成 4K / 8 MP；8~12GB 显存建议使用 1~2 MP）
- **内存：** 推荐 32GB / **硬盘可用空间：** 约 25~30GB（ComfyUI + 18.7GB 模型）
- **ComfyUI：** 必须为 **`v0.48.1` 或更高版本**
- **可选：** `ffmpeg`（用于导出 60fps 前后对比 MP4）

---

## 安装与启动

### 第 1 步 · 安装并启动 ComfyUI
1. 从 [ComfyUI 官方仓库](https://github.com/comfyanonymous/ComfyUI) 安装 `v0.48.1+`（Windows 便携版或标准版）。
2. 先启动 ComfyUI，确保 `http://127.0.0.1:8188` 正常运行。

### 第 2 步 · 下载并运行本程序
- **快捷下载（推荐）：** 前往 [**Releases**](https://github.com/kangyou04/ideogram-local-studio/releases) 页面下载最新 `ZIP` 压缩包并解压 *（或点击 `Code` → `Download ZIP`）*
- **Git 克隆：**
  ```bash
  git clone https://github.com/kangyou04/ideogram-local-studio.git
  cd ideogram-local-studio
  ```
- **运行：**
  - **Windows：** 双击 `start.bat`
  - **macOS / Linux：** `python server.py`
- 浏览器访问 **`http://127.0.0.1:8789`**

---

## Hugging Face 模型下载指南（必看）

Ideogram 4.6 Dev 官方 ComfyUI 模型为 **受限仓库（Gated Repository，需先同意协议）**，按以下步骤约 2 分钟即可完成：

### 方式 A · 应用内一键自动下载（推荐）
1. **登录 Hugging Face 并同意协议**
   - 打开 [ideogram-ai/Ideogram-4.6-dev-Comfy](https://huggingface.co/ideogram-ai/Ideogram-4.6-dev-Comfy) 登录后点击 **"Agree and access repository"**。
2. **创建 Read 访问令牌**
   - 打开 [Hugging Face Access Tokens](https://huggingface.co/settings/tokens) → **Create new token** → 类型选择 **`Read`** → 复制 `hf_...` 令牌。
3. **在工作室中一键下载**
   - 打开 `http://127.0.0.1:8789` → **`⚙️ 设置`** 标签页 → 粘贴 `hf_...` 令牌 → 点击 **自动下载全部 4 个模型**。*（令牌不会保存在代码或配置文件中。）*

### 方式 B · 手动下载放置
前往 [ideogram-ai/Ideogram-4.6-dev-Comfy 的 Files 页面](https://huggingface.co/ideogram-ai/Ideogram-4.6-dev-Comfy/tree/main) 手动下载以下 4 个文件并放入对应的 `ComfyUI/models/` 子目录：

| 用途 | 文件名 | 大小 | 存放的 ComfyUI 目录 |
| :--- | :--- | ---: | :--- |
| **DiT 主模型 (int8)** | `ideogram_4.6_int8_convrot.safetensors` | 8.93 GB | `ComfyUI/models/diffusion_models/` |
| **文本编码器 (Qwen3-VL 8B)** | `qwen3vl_8b_int8_convrot.safetensors` | 8.71 GB | `ComfyUI/models/text_encoders/` |
| **Magic Prompt LoRA** | `qwen3vl_8b_ideogram_4.6_magic_prompt_lora_bf16.safetensors` | 0.78 GB | `ComfyUI/models/loras/` |
| **VAE** | `flux2-vae.safetensors` | 0.31 GB | `ComfyUI/models/vae/` |

> **总计：** 约 **18.73 GB**（全部放入后，在 `⚙️ 设置` 页面看到 `✅ 已就绪 (4/4)` 即可开始使用）

---

## 实测速度参考（RTX 5060 Ti 16GB · `int8_convrot` · 12 步）

| 分辨率 | 像素尺寸 | 文生图 | 精细编辑 |
| :--- | :--- | ---: | ---: |
| **2 MP（推荐）** | `1184 × 1760` | ~65秒 | ~46秒 |
| **2K+ (4 MP)** | `1632 × 2464` | ~79秒 | ~111秒 |
| **4K (8 MP)** | `2304 × 3456` | ~4分15秒 | ~5分21秒 |

---

## 开源许可

- **Studio UI 代码：** Apache-2.0 (`LICENSE`)
- **模型权重：** 遵循 [Ideogram 4.6 Non-Commercial Model Agreement](https://ideogram.ai/legal/ideogram-4-6-non-commercial-model-agreement/)（个人及年营收 100 万美元以下商业用途免费，禁止托管 API 或转售服务）
