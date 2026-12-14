# Ideogram 4.6 Local Studio (비공식 · 이미지 전용)

<p align="center">
  <a href="./README.md">English</a> ·
  <strong>한국어</strong> ·
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.zh-CN.md">简体中文</a>
</p>

로컬 PC의 **ComfyUI** 위에서 복잡한 노드 연결 없이 **Ideogram 4.6 Dev** 이미지 생성·정밀 편집을 원클릭으로 실행하는 무료 오픈소스 스튜디오 UI입니다.

> **면책 조항:** 본 프로젝트는 **비공식 오픈소스 UI 클라이언트(Apache-2.0)**이며 Ideogram AI와 제휴·보증 관계가 없습니다. **모델 가중치(`.safetensors`)는 이 저장소에 포함되어 있지 않습니다.** 사용자는 본인의 Hugging Face 계정으로 공식 라이선스에 동의한 뒤 직접 모델 파일을 다운로드해 로컬에서 실행합니다.

---

## 주요 기능

- **4개국어 네이티브 UI:** 한국어(`한`) · English(`EN`) · 日本語(`日`) · 中文(`中`) 상단 원클릭 전환
- **텍스트 → 이미지 생성 (`✨ 이미지 생성`):**
  - 비율(`1:1`, `2:3`, `3:4`, `4:5`, `16:9`), 해상도(`1 MP`, `2 MP · 추천`, `4 MP · 2K+`, `8 MP · 4K`), Magic Prompt 자동 확장, 시드 고정, `Ctrl+Enter` 생성
- **멀티턴 정밀 편집 (`🪄 정밀 편집`):**
  - **최대 3장 동시 참조:** 원본 이미지(또는 3D 구도 이미지) + 참고 이미지 2 + 참고 이미지 3 동시 입력 지원
  - **영역 지정 도구:** 박스(Box) · 공식 SAM ViT-B 다중 포인트(AI 객체) · 브러시/지우개 · 실시간 텍스트 레이어
  - **3D 구도 참조 모드 (3D 카메라 연동):** 3D 마네킹 구도 이미지 + 인물 레퍼런스를 넣을 때 각도·포즈·시선 유지 자동 적용
  - **출력 해상도 선택 (`원본` / `2 MP` / `4 MP · 2K+` / `8 MP · 4K`):** 작은 입력 이미지도 고해상도로 출력 가능
  - **Before/After 비교 슬라이더**, **Snapback 원본 보존**, **이어서 편집(멀티턴)**, **60fps 비교 MP4 내보내기**
- **원클릭 초기 설정 (`⚙️ 초기 설정`):** ComfyUI 경로 자동 감지 + Hugging Face 토큰으로 모델 4종(`18.7 GB`) 자동 다운로드
- **로컬 갤러리 (`🖼️ 갤러리`):** 생성 이미지 미리보기, 정밀 편집 바로 보내기, 다운로드, 삭제

---

## 권장 사양

- **GPU:** NVIDIA **16GB VRAM 권장** (RTX 5060 Ti 16GB 기준 4K / 8 MP 네이티브 생성 가능 · 8~12GB GPU는 1~2 MP 권장)
- **RAM:** 32GB 권장 / **디스크 여유 공간:** 약 25~30GB (ComfyUI + Ideogram 4.6 모델 18.7GB)
- **ComfyUI:** **`v0.48.1` 이상** 필수
- **선택:** `ffmpeg` (Before/After 비교 MP4 내보내기 사용 시)

---

## 설치 및 실행 방법

### 1단계 · ComfyUI 설치 및 실행
1. [ComfyUI 공식 저장소](https://github.com/comfyanonymous/ComfyUI)에서 Windows Portable(또는 최신 `v0.48.1+`)을 설치합니다.
2. ComfyUI를 먼저 실행해 `http://127.0.0.1:8188`이 열려 있는 상태로 둡니다.

### 2단계 · 이 프로그램 다운로드 및 실행
- **간편 다운로드 (권장):** 우측 [**Releases**](https://github.com/kangyou04/ideogram-local-studio/releases) 페이지에서 최신 `ZIP` 파일을 내려받아 압축 해제 *(또는 상단 `Code` → `Download ZIP`)*
- **Git 클론:**
  ```bash
  git clone https://github.com/kangyou04/ideogram-local-studio.git
  cd ideogram-local-studio
  ```
- **실행:**
  - **Windows:** `start.bat` 더블클릭
  - **macOS / Linux:** `python server.py`
- 브라우저에서 **`http://127.0.0.1:8789`** 접속

---

## Hugging Face 모델 다운로드 안내 (필수)

Ideogram 4.6 Dev 공식 ComfyUI 모델은 **Gated Repository(라이선스 동의 필요)**입니다.

### 방법 A · 앱 내 1클릭 자동 다운로드 (추천)
1. **Hugging Face 계정 로그인 & 라이선스 동의**
   - [ideogram-ai/Ideogram-4.6-dev-Comfy](https://huggingface.co/ideogram-ai/Ideogram-4.6-dev-Comfy)에 접속해 로그인 후 **"Agree and access repository"** 클릭
2. **Read 토큰 발급**
   - [Hugging Face Access Tokens](https://huggingface.co/settings/tokens)에서 **Create new token** → **`Read`** 선택 → `hf_...` 토큰 복사
3. **앱에서 자동 다운로드**
   - `http://127.0.0.1:8789` → **`⚙️ 초기 설정`** 탭 → `hf_...` 토큰 입력 → **`모델 4종 자동 다운로드`** 클릭

### 방법 B · 수동 다운로드
[ideogram-ai/Ideogram-4.6-dev-Comfy · Files 탭](https://huggingface.co/ideogram-ai/Ideogram-4.6-dev-Comfy/tree/main)에서 아래 4개 파일을 받아 `ComfyUI/models/` 하위 폴더에 직접 배치합니다.

| 용도 | 파일명 | 용량 | 배치할 ComfyUI 폴더 |
| :--- | :--- | ---: | :--- |
| **DiT 메인 모델 (int8)** | `ideogram_4.6_int8_convrot.safetensors` | 8.93 GB | `ComfyUI/models/diffusion_models/` |
| **텍스트 인코더 (Qwen3-VL 8B)** | `qwen3vl_8b_int8_convrot.safetensors` | 8.71 GB | `ComfyUI/models/text_encoders/` |
| **Magic Prompt LoRA** | `qwen3vl_8b_ideogram_4.6_magic_prompt_lora_bf16.safetensors` | 0.78 GB | `ComfyUI/models/loras/` |
| **VAE** | `flux2-vae.safetensors` | 0.31 GB | `ComfyUI/models/vae/` |

> **합계:** 약 **18.73 GB** (`⚙️ 초기 설정`에서 `✅ 준비 완료 (4/4)`가 뜨면 바로 사용 가능)

---

## 실측 벤치마크 (RTX 5060 Ti 16GB · `int8_convrot` · 12 steps)

| 해상도 | 픽셀 크기 | 텍스트→이미지 | 정밀 편집 |
| :--- | :--- | ---: | ---: |
| **2 MP (추천)** | `1184 × 1760` | ~65s | ~46s |
| **2K+ (4 MP)** | `1632 × 2464` | ~79s | ~111s |
| **4K (8 MP)** | `2304 × 3456` | ~4m 15s | ~5m 21s |

---

## 라이선스

- **Studio UI 코드:** Apache-2.0 (`LICENSE`)
- **Ideogram 4.6 Dev 모델 가중치:** [Ideogram 4.6 Non-Commercial Model Agreement](https://ideogram.ai/legal/ideogram-4-6-non-commercial-model-agreement/) 준수 (비상업 및 연 매출 100만 달러 미만 상업적 이용 무료 · 호스팅 API/서비스 재판매 불가)
