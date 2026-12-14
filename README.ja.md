# Ideogram 4.6 Local Studio (非公式 · 画像生成専用版)

<p align="center">
  <a href="./README.md">English</a> ·
  <a href="./README.ko.md">한국어</a> ·
  <strong>日本語</strong> ·
  <a href="./README.zh-CN.md">简体中文</a>
</p>

ローカル PC の **ComfyUI** 上で、複雑なノード接続なしに **Ideogram 4.6 Dev** の画像生成・精密編集をワンクリックで実行できる無料オープンソースのスタジオ UI です。

> **免責事項:** 本プロジェクトは**非公式オープンソース UI クライアント (Apache-2.0)** であり、Ideogram AI と提携・承認されたものではありません。**モデルの重みファイル (`.safetensors`) は本リポジトリに含まれていません。** ご自身の Hugging Face アカウントで公式ライセンスに同意のうえ、ローカル環境へ直接ダウンロードしてご利用ください。

---

## 主な機能

- **4言語ネイティブ UI:** 韓国語 (`한`)・English (`EN`)・日本語 (`日`)・中国語 (`中`) を上部バーでワンクリック切替
- **テキスト → 画像生成 (`✨ 画像生成`):**
  - アスペクト比 (`1:1`, `2:3`, `3:4`, `4:5`, `16:9`)、解像度 (`1 MP`, `2 MP · 推奨`, `4 MP · 2K+`, `8 MP · 4K`)、Magic Prompt 自動拡張、シード固定、`Ctrl+Enter` 実行
- **マルチターン精密編集 (`🪄 精密編集`):**
  - **最大3枚の同時参照:** 元画像（または3D構図画像）＋参考画像2＋参考画像3を1パスで同時入力
  - **領域指定ツール:** ボックス選択、公式 SAM ViT-B マルチポイント (AIオブジェクト選択)、ブラシ／消しゴム、リアルタイムテキストレイヤー
  - **3D 構図参照モード:** 3D マネキン構図＋人物リファレンス入力時にカメラ角度・ポーズ・視線を自動維持
  - **出力解像度選択 (`元サイズ` / `2 MP` / `4 MP · 2K+` / `8 MP · 4K`):** 小さい入力画像も高解像度で生成可能
  - **Before/After 比較スライダー**、**Snapback 原画保持**、**続けて編集 (マルチターン)**、**60fps 比較 MP4 書き出し**
- **ワンクリック初期設定 (`⚙️ 初期設定`):** ComfyUI パス自動検出 ＋ Hugging Face トークンで公式モデル4種 (`18.7 GB`) を自動ダウンロード
- **ローカルギャラリー (`🖼️ ギャラリー`):** プレビュー、精密編集へ送信、保存、削除

---

## 推奨環境

- **GPU:** NVIDIA **16GB VRAM 推奨** (RTX 5060 Ti 16GB で 4K / 8 MP ネイティブ生成対応 · 8〜12GB GPU は 1〜2 MP 推奨)
- **RAM:** 32GB 推奨 / **空き容量:** 約 25〜30GB (ComfyUI + モデル 18.7GB)
- **ComfyUI:** **`v0.48.1` 以上**必須
- **任意:** `ffmpeg` (Before/After 比較 MP4 書き出し機能を使用する場合)

---

## インストールと起動方法

### ステップ 1 · ComfyUI の準備
1. [ComfyUI 公式リポジトリ](https://github.com/comfyanonymous/ComfyUI) から `v0.48.1` 以上をインストールします。
2. 先に ComfyUI を起動し、`http://127.0.0.1:8188` が動作している状態にします。

### ステップ 2 · 本スタジオのダウンロードと起動
- **簡単ダウンロード (推奨):** [**Releases**](https://github.com/kangyou04/ideogram-local-studio/releases) から最新 `ZIP` をダウンロードして解凍 *(または `Code` → `Download ZIP`)*
- **Git クローン:**
  ```bash
  git clone https://github.com/kangyou04/ideogram-local-studio.git
  cd ideogram-local-studio
  ```
- **起動:**
  - **Windows:** `start.bat` をダブルクリック
  - **macOS / Linux:** `python server.py`
- ブラウザで **`http://127.0.0.1:8789`** を開きます。

---

## Hugging Face モデルダウンロード手順（必須）

Ideogram 4.6 Dev の公式 ComfyUI モデルは **Gated Repository（ライセンス同意が必要）** です。

### 方法 A · アプリ内ワンクリック自動ダウンロード（推奨）
1. **Hugging Face でライセンス同意**
   - [ideogram-ai/Ideogram-4.6-dev-Comfy](https://huggingface.co/ideogram-ai/Ideogram-4.6-dev-Comfy) を開いてログインし、**"Agree and access repository"** をクリックします。
2. **Read トークンの発行**
   - [Hugging Face Access Tokens](https://huggingface.co/settings/tokens) → **Create new token** → **`Read`** を選択して `hf_...` トークンをコピーします。
3. **アプリから自動ダウンロード**
   - `http://127.0.0.1:8789` → **`⚙️ 初期設定`** タブ → `hf_...` トークンを入力 → **モデル4種を自動ダウンロード** をクリックします。*(トークンはコードや設定ファイルに保存されません。)*

### 方法 B · 手動ダウンロード
[ideogram-ai/Ideogram-4.6-dev-Comfy の Files タブ](https://huggingface.co/ideogram-ai/Ideogram-4.6-dev-Comfy/tree/main) から以下の4ファイルを取得し、`ComfyUI/models/` 配下へ配置します。

| 用途 | ファイル名 | 容量 | 配置先 ComfyUI フォルダ |
| :--- | :--- | ---: | :--- |
| **DiT メインモデル (int8)** | `ideogram_4.6_int8_convrot.safetensors` | 8.93 GB | `ComfyUI/models/diffusion_models/` |
| **テキストエンコーダ (Qwen3-VL 8B)** | `qwen3vl_8b_int8_convrot.safetensors` | 8.71 GB | `ComfyUI/models/text_encoders/` |
| **Magic Prompt LoRA** | `qwen3vl_8b_ideogram_4.6_magic_prompt_lora_bf16.safetensors` | 0.78 GB | `ComfyUI/models/loras/` |
| **VAE** | `flux2-vae.safetensors` | 0.31 GB | `ComfyUI/models/vae/` |

> **合計:** 約 **18.73 GB** (`⚙️ 初期設定` に `✅ 準備完了 (4/4)` と表示されれば利用可能です)

---

## ベンチマーク実測 (RTX 5060 Ti 16GB · `int8_convrot` · 12 steps)

| 解像度 | ピクセルサイズ | テキスト→画像 | 精密編集 |
| :--- | :--- | ---: | ---: |
| **2 MP (推奨)** | `1184 × 1760` | ~65秒 | ~46秒 |
| **2K+ (4 MP)** | `1632 × 2464` | ~79秒 | ~111秒 |
| **4K (8 MP)** | `2304 × 3456` | ~4分15秒 | ~5分21秒 |

---

## ライセンス

- **Studio UI コード:** Apache-2.0 (`LICENSE`)
- **モデル重み:** [Ideogram 4.6 Non-Commercial Model Agreement](https://ideogram.ai/legal/ideogram-4-6-non-commercial-model-agreement/) に準拠（非商用および年商100万ドル未満の商用利用は無料・APIホスティング再販不可）
