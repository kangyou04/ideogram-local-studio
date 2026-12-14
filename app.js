const I18N = {
  ko: {
    tabGenerate: "이미지 생성",
    tabEdit: "정밀 편집",
    tabGallery: "갤러리",
    tabSetup: "초기 설정",
    openSetup: "초기 설정 열기 →",
    statusOnline: (gpu, v) => `로컬 무료 · ${gpu} (v${v})`,
    statusOffline: "ComfyUI 연결 끊김 (8188)",
    statusErr: "로컬 서버 연결 오류",
    bannerMissing: (n, total) => `모델 설치 필요 (${n}/${total} 완료) — 초기 설정에서 HF 토큰 1번 입력으로 자동 설치할 수 있습니다.`,
    promptLabel: "프롬프트",
    genPlaceholder: "만들고 싶은 장면을 자유롭게 적어보세요... (Ctrl+Enter 실행)",
    ratioLabel: "비율",
    resLabel: "해상도",
    resHint: "16GB VRAM 기준",
    res1Sub: "~35초",
    res2Sub: "추천",
    magicTitle: "Magic Prompt 자동 확장",
    magicSub: "짧은 문장도 디테일하게 자동 보강",
    editMagicSub: "편집 지시를 구조화된 캡션으로 보강",
    snapTitle: "Snapback 원본 보존",
    snapSub: "수정하지 않은 영역 픽셀 그대로 유지",
    seedLabel: "시드 (Seed)",
    seedHint: "비우면 매번 랜덤",
    seedPlaceholder: "랜덤 (숫자 입력 시 고정)",
    btnGenerate: "이미지 생성하기",
    btnCancel: "⏹️ 작업 중단",
    btnSave: "저장",
    btnToEdit: "이 사진 바로 편집 →",
    btnUploadOwn: "내 사진 올리기",
    genPreviewTitle: "생성 미리보기",
    genPreviewSub: "프롬프트를 입력하고 생성 버튼을 눌러주세요",
    genLoading: "로컬 GPU로 이미지 생성 중...",
    genEmptyTitle: "바로 이미지를 만들어 보세요",
    genEmptyDesc: "왼쪽에 프롬프트를 입력하고 생성 버튼을 누르면 로컬에서 무료로 생성됩니다.",
    srcLabel: "내 사진 올리기 (원본)",
    srcHint: "클릭 · 드래그 · Ctrl+V",
    dropTitle: "여기를 눌러 내 사진을 올려주세요",
    dropSub: "드래그 & 드롭 또는 Ctrl+V 붙여넣기 지원 (자동 32배수 보정)",
    ref2Add: "+ 참고 이미지 2 추가 (옷/스타일 합성용 · 선택)",
    ref3Add: "+ 참고 이미지 3 추가 (2인 구도 · 인물 2용 · 선택)",
    pose3dTitle: "3D 구도 참조 모드 (3D 카메라 연동)",
    pose3dSub: "3D 프롬프트만 붙여넣어도 구도·각도·시선 자동 일치",
    editResLabel: "출력 해상도",
    editResHint: "와이드 구도는 4 MP 추천",
    editResOrig: "원본",
    editPromptLabel: "바꿀 내용 (한 번에 1가지 추천)",
    editPlaceholder: "예: Change her black turtleneck to vivid crimson red (#9E1426). Keep everything else unchanged.",
    btnEdit: "정밀 편집 실행",
    btnMp4: "비교 영상(MP4)",
    btnContinue: "이어서 편집",
    modeView: "보기",
    modeBox: "박스",
    modeSam: "AI 객체",
    modeBrush: "브러시",
    modeText: "텍스트",
    btnTextAdd: "텍스트 추가",
    btnTextShadow: "그림자",
    btnTextExport: "텍스트 합쳐서 저장",
    hintText: "클릭: 선택 · 드래그: 이동 · 더블클릭: 바로 입력 · 우하단 핸들: 크기 조절",
    defaultText: "텍스트를 입력하세요",
    toastTextSaved: "텍스트가 합성된 원본 고해상도 PNG 저장 완료!",
    tabVideo: "영상 생성",
    btnToVideo: "영상 만들기",
    vidSrcLabel: "시작 이미지 (원본)",
    vidDropTitle: "생성한 사진 또는 내 사진을 올려주세요",
    vidDropSub: "클릭 · 드래그 또는 생성/편집 탭에서 바로 이동",
    vidPromptLabel: "움직임 · 카메라 연출",
    vidDialogueLabel: "대사 (한국어 음성 + 립싱크 동시 생성)",
    vidDialogueHint: "선택",
    vidModelLabel: "모델 (8스텝 터보)",
    vidDurLabel: "길이",
    vidResLabel: "해상도",
    btnVideoGen: "영상 생성하기 (H3)",
    vidPreviewTitle: "영상 미리보기 (MiniMax-H3)",
    vidPreviewSub: "이미지에서 음성·립싱크 포함 MP4를 로컬 생성합니다",
    btnSaveMp4: "MP4 저장",
    vidLoading: "MiniMax-H3 로컬 영상·음성 생성 중...",
    vidEmptyTitle: "이미지를 바로 영상으로 만들어 보세요",
    vidEmptyDesc: "생성/편집한 사진에서 영상 만들기를 누르거나, 왼쪽에 사진을 올리고 대사·움직임을 입력하세요.",
    brushPaint: "칠하기",
    brushErase: "지우개",
    btnSamUndo: "점 되돌리기",
    btnClearRegion: "✕ 해제",
    hintView: "휠: 확대/축소 · 더블클릭: 100%",
    hintBox: "사진 위에서 드래그해 수정할 영역을 그리세요",
    hintSam: "좌클릭: +포함 · 우클릭: −제외 (여러 점으로 정밀 보정)",
    hintBrush: "드래그해 마스크 칠하기/지우기 (SAM 선택 후 미세 보정 가능)",
    hintSamLoading: "SAM ViT-B AI 객체 분석 중...",
    regionSelected: (w, h, mode) => `${mode === "sam" ? "AI 객체" : mode === "brush" ? "브러시" : "박스"} · ${w} × ${h}`,
    editPreviewTitle: "정밀 편집 미리보기",
    editPreviewSub: "내 사진을 올리고 바꿀 내용을 입력하세요",
    editLoading: "로컬 GPU로 정밀 편집 중...",
    editEmptyTitle: "편집할 내 사진을 올려주세요",
    editEmptyDesc: "여기에 사진을 드래그하거나, Ctrl+V 붙여넣기 또는 상단 [내 사진 올리기]를 누르세요.",
    tagBefore: "Before (원본)",
    tagAfter: "After (편집)",
    timelineLabel: "편집 히스토리",
    timelineEmpty: "편집을 실행하면 단계별 기록이 여기에 쌓입니다",
    stepOrigin: "원본",
    stepN: (n, txt) => `${n}차 · ${txt}`,
    galleryTitle: "로컬 갤러리",
    galleryDesc: "ComfyUI/output 폴더의 최신 이미지가 자동으로 표시됩니다.",
    filterIdeogram: "Ideogram만",
    filterAll: "전체 보기",
    btnRefresh: "새로고침",
    btnOpenFolder: "폴더 열기",
    cardEdit: "편집",
    cardSave: "저장",
    galleryEmpty: "표시할 이미지가 없습니다.",
    setupTitle: "원클릭 초기 설정 (노드 없이 시작하기)",
    setupDesc: "Hugging Face 라이선스 동의 후 Read 토큰만 입력하면 필요한 모델 4종(18.7 GB)을 자동으로 받아 배치합니다.",
    step1Title: "1단계 · Hugging Face 라이선스 동의 & 토큰 입력",
    step1Desc: '모델 페이지에서 "Agree and access repository"를 누른 뒤 Read 토큰(hf_...)을 붙여넣고 자동 다운로드를 시작하세요.',
    btnOpenLicense: "1. 모델 라이선스 동의 열기",
    btnOpenToken: "2. HF Read 토큰 발급 열기",
    btnDownloadModels: "🚀 모델 4종 자동 다운로드",
    step2Title: "2단계 · ComfyUI 로컬 경로 설정",
    step2Desc: "ComfyUI가 다른 폴더나 포트에 있다면 여기서 경로를 변경하세요.",
    comfyRootLabel: "ComfyUI 폴더 경로",
    comfyUrlLabel: "ComfyUI 서버 주소",
    btnSaveConfig: "저장 & 재확인",
    badgeReady: (n, t) => `✅ 준비 완료 (${n}/${t})`,
    badgeNeed: (n, t) => `⚠️ 설치 필요 (${n}/${t})`,
    modelOk: (gb) => `✅ 설치됨 (${gb} GB)`,
    modelMiss: (gb) => `미설치 (${gb} GB)`,
    toastSeedRandom: "랜덤 시드로 설정되었습니다",
    toastNeedPrompt: "프롬프트를 입력해 주세요",
    toastNeedSrc: "먼저 편집할 원본 이미지를 올려주세요",
    toastGenDone: (s) => `생성 완료! (${s}초)`,
    toastEditDone: (s) => `정밀 편집 완료! (${s}초)`,
    toastCancelled: "작업을 중단했습니다",
    toastContinue: "방금 결과를 새 원본으로 올렸습니다. 다음 수정 사항을 입력하세요!",
    toastStepLoaded: (l) => `"${l}" 단계를 원본으로 불러왔습니다`,
    toastUploaded: "내 사진이 편집 원본으로 올라갔습니다!",
    toastRef2Loaded: "참고 이미지 2가 추가되었습니다!",
    toastRef3Loaded: "참고 이미지 3이 추가되었습니다!",
    toastDeleted: "이미지를 삭제했습니다",
    toastMp4Start: "60fps Before/After 영상 생성 중...",
    toastMp4Done: (tag) => `비교 영상(${tag} MP4) 다운로드 시작!`,
    toastConfigSaved: "설정이 저장되었습니다",
    toastDlStart: "모델 자동 다운로드를 시작했습니다!",
    toastDlDone: "모든 모델(4/4) 설치가 완료되었습니다!",
    elapsed: (s, w, h) => `${s}초 경과 · ${w}×${h}`,
    compareTitle: "Before / After 비교",
    compareSub: (s) => `${s}초 완료 · 가운데 선을 좌우로 드래그하세요`,
    chips: [
      { label: "+ 옷 레드로 변경", prompt: "Change her black turtleneck sweater to a vivid saturated ruby crimson red (#9E1426, midtone #8B0D1D) fine-knit turtleneck sweater. Keep her face, hair, pose, lighting, and background completely unchanged." },
      { label: "+ 아이보리 니트", prompt: "Change her outfit to a soft ivory cashmere knit sweater. Keep her face, hair, pose, lighting, and background completely unchanged." },
      { label: "+ 파리 카페 배경", prompt: "Change the background to a warm sunlit Parisian cafe window with soft bokeh. Keep her face, hair, pose, and outfit completely unchanged." },
      { label: "+ 골드 귀걸이", prompt: "Add delicate thin gold hoop earrings. Keep her face, hair, outfit, lighting, and background completely unchanged." },
      { label: "+ 이미지2 옷 입히기", prompt: "Put the outfit from image 2 onto the person in image 1, matching lighting and fit naturally. Keep the person's face, hair, pose, and background from image 1 unchanged." },
    ],
  },

  en: {
    tabGenerate: "Generate",
    tabEdit: "Precise Edit",
    tabGallery: "Gallery",
    tabSetup: "Setup",
    openSetup: "Open Setup →",
    statusOnline: (gpu, v) => `Local Free · ${gpu} (v${v})`,
    statusOffline: "ComfyUI Disconnected (8188)",
    statusErr: "Local server error",
    bannerMissing: (n, total) => `Models missing (${n}/${total} ready) — Paste your HF token in Setup to download automatically.`,
    promptLabel: "Prompt",
    genPlaceholder: "Describe the image you want to create... (Ctrl+Enter to run)",
    ratioLabel: "Aspect Ratio",
    resLabel: "Resolution",
    resHint: "16GB VRAM tuned",
    res1Sub: "~35s",
    res2Sub: "Best",
    magicTitle: "Magic Prompt",
    magicSub: "Auto-expand short prompts into rich captions",
    editMagicSub: "Expand edit instructions for higher fidelity",
    snapTitle: "Snapback Preservation",
    snapSub: "Keep untouched pixels identical to original",
    seedLabel: "Seed",
    seedHint: "Leave empty for random",
    seedPlaceholder: "Random (enter number to lock)",
    btnGenerate: "Generate Image",
    btnCancel: "⏹️ Stop",
    btnSave: "Save",
    btnToEdit: "Edit This Image →",
    btnUploadOwn: "Upload My Photo",
    genPreviewTitle: "Preview",
    genPreviewSub: "Enter a prompt and click Generate",
    genLoading: "Generating on local GPU...",
    genEmptyTitle: "Ready to create",
    genEmptyDesc: "Write a prompt on the left and hit Generate — 100% local and free.",
    srcLabel: "Your Photo (Source)",
    srcHint: "Click · Drop · Ctrl+V",
    dropTitle: "Click or drop your photo here",
    dropSub: "Drag & drop or Ctrl+V paste supported (auto 32px aligned)",
    ref2Add: "+ Add Reference Image 2 (outfit/style transfer · optional)",
    ref3Add: "+ Add Reference Image 3 (2-person composition · optional)",
    pose3dTitle: "3D Composition Mode (3D Camera Sync)",
    pose3dSub: "Paste 3D prompt as-is to lock angle, pose & gaze",
    editResLabel: "Output Resolution",
    editResHint: "4 MP recommended for wide shots",
    editResOrig: "Original",
    editPromptLabel: "What to change (1 edit per turn works best)",
    editPlaceholder: "e.g. Change her black turtleneck to vivid crimson red (#9E1426). Keep everything else unchanged.",
    btnEdit: "Run Precise Edit",
    btnMp4: "Export Swipe MP4",
    btnContinue: "Continue Editing",
    modeView: "View",
    modeBox: "Box",
    modeSam: "AI Object",
    modeBrush: "Brush",
    modeText: "Text",
    btnTextAdd: "Add Text",
    btnTextShadow: "Shadow",
    btnTextExport: "Flatten & Save PNG",
    hintText: "Click: Select · Drag: Move · Double-click: Edit · Corner handle: Resize",
    defaultText: "Double-click to edit",
    toastTextSaved: "Full-res PNG with text saved!",
    tabVideo: "Video",
    btnToVideo: "Make Video",
    vidSrcLabel: "Start Image",
    vidDropTitle: "Upload or send an image from Generate/Edit",
    vidDropSub: "Click, drag & drop, or 1-click from Generate/Edit",
    vidPromptLabel: "Motion & Camera Direction",
    vidDialogueLabel: "Spoken Dialogue (Audio + Lip-Sync)",
    vidDialogueHint: "Optional",
    vidModelLabel: "Model (8-Step Turbo)",
    vidDurLabel: "Duration",
    vidResLabel: "Resolution",
    btnVideoGen: "Generate Video (H3)",
    vidPreviewTitle: "Video Preview (MiniMax-H3)",
    vidPreviewSub: "Generate local MP4 with synced audio & lip-sync",
    btnSaveMp4: "Save MP4",
    vidLoading: "Generating video & audio on local GPU...",
    vidEmptyTitle: "Turn your image into a talking video",
    vidEmptyDesc: "Click Make Video on any generated image, or drop an image on the left and enter motion & dialogue.",
    brushPaint: "Paint",
    brushErase: "Erase",
    btnSamUndo: "Undo Point",
    btnClearRegion: "✕ Clear",
    hintView: "Wheel: Zoom · Double-click: Reset 100%",
    hintBox: "Drag on the photo to select a bounding box region",
    hintSam: "Left-click: +Include · Right-click: −Exclude (multi-point precision)",
    hintBrush: "Paint or erase mask strokes freely (refines SAM mask too)",
    hintSamLoading: "Analyzing object with SAM ViT-B...",
    regionSelected: (w, h, mode) => `${mode === "sam" ? "AI Object" : mode === "brush" ? "Brush" : "Box"} · ${w} × ${h}`,
    editPreviewTitle: "Precise Edit",
    editPreviewSub: "Upload a photo and describe one change",
    editLoading: "Editing on local GPU...",
    editEmptyTitle: "Upload your photo to edit",
    editEmptyDesc: "Drop any photo here, paste with Ctrl+V, or click Upload My Photo above.",
    tagBefore: "Before",
    tagAfter: "After",
    timelineLabel: "Edit History",
    timelineEmpty: "Your multi-turn edit chain will appear here",
    stepOrigin: "Original",
    stepN: (n, txt) => `Step ${n} · ${txt}`,
    galleryTitle: "Local Gallery",
    galleryDesc: "Automatically synced with your ComfyUI/output folder.",
    filterIdeogram: "Ideogram Only",
    filterAll: "All Files",
    btnRefresh: "Refresh",
    btnOpenFolder: "Open Folder",
    cardEdit: "Edit",
    cardSave: "Save",
    galleryEmpty: "No images to display.",
    setupTitle: "One-Click Local Setup (Zero Nodes)",
    setupDesc: "Accept the Hugging Face license, paste your Read token, and download all 4 model files (18.7 GB) straight into ComfyUI.",
    step1Title: "Step 1 · Accept License & Download Models",
    step1Desc: 'Click "Agree and access repository" on Hugging Face, paste your Read token (hf_...), and hit Download.',
    btnOpenLicense: "1. Open HF License Page",
    btnOpenToken: "2. Create HF Read Token",
    btnDownloadModels: "🚀 Download All 4 Models",
    step2Title: "Step 2 · ComfyUI Local Paths",
    step2Desc: "Adjust if your ComfyUI folder or port is in a custom location.",
    comfyRootLabel: "ComfyUI Folder Path",
    comfyUrlLabel: "ComfyUI Server URL",
    btnSaveConfig: "Save & Check",
    badgeReady: (n, t) => `✅ All Ready (${n}/${t})`,
    badgeNeed: (n, t) => `⚠️ Setup Needed (${n}/${t})`,
    modelOk: (gb) => `✅ Installed (${gb} GB)`,
    modelMiss: (gb) => `Missing (${gb} GB)`,
    toastSeedRandom: "Seed reset to random",
    toastNeedPrompt: "Please enter a prompt",
    toastNeedSrc: "Please upload or select a source image first",
    toastGenDone: (s) => `Generated in ${s}s`,
    toastEditDone: (s) => `Edit finished in ${s}s`,
    toastCancelled: "Job stopped",
    toastContinue: "Loaded result as new source — describe your next edit!",
    toastStepLoaded: (l) => `Loaded "${l}" as source`,
    toastUploaded: "Photo uploaded and ready to edit!",
    toastRef2Loaded: "Reference image 2 added!",
    toastRef3Loaded: "Reference image 3 added!",
    toastDeleted: "Image deleted",
    toastMp4Start: "Rendering 60fps Before/After MP4...",
    toastMp4Done: (tag) => `MP4 (${tag}) download started!`,
    toastConfigSaved: "Settings saved",
    toastDlStart: "Model download started!",
    toastDlDone: "All 4 models installed!",
    elapsed: (s, w, h) => `${s}s elapsed · ${w}×${h}`,
    compareTitle: "Before / After",
    compareSub: (s) => `Done in ${s}s · Drag slider to compare`,
    chips: [
      { label: "+ Crimson Red Top", prompt: "Change her black turtleneck sweater to a vivid saturated ruby crimson red (#9E1426, midtone #8B0D1D) fine-knit turtleneck sweater. Keep her face, hair, pose, lighting, and background completely unchanged." },
      { label: "+ Ivory Knit", prompt: "Change her outfit to a soft ivory cashmere knit sweater. Keep her face, hair, pose, lighting, and background completely unchanged." },
      { label: "+ Paris Cafe BG", prompt: "Change the background to a warm sunlit Parisian cafe window with soft bokeh. Keep her face, hair, pose, and outfit completely unchanged." },
      { label: "+ Gold Hoops", prompt: "Add delicate thin gold hoop earrings. Keep her face, hair, outfit, lighting, and background completely unchanged." },
      { label: "+ Transfer Outfit (Img 2)", prompt: "Put the outfit from image 2 onto the person in image 1, matching lighting and fit naturally. Keep the person's face, hair, pose, and background from image 1 unchanged." },
    ],
  },

  ja: {
    tabGenerate: "画像生成",
    tabEdit: "精密編集",
    tabGallery: "ギャラリー",
    tabSetup: "初期設定",
    openSetup: "初期設定を開く →",
    statusOnline: (gpu, v) => `ローカル無料 · ${gpu} (v${v})`,
    statusOffline: "ComfyUI 未接続 (8188)",
    statusErr: "ローカルサーバーエラー",
    bannerMissing: (n, total) => `モデル未導入 (${n}/${total}) — 初期設定でHFトークンを入力すると自動ダウンロードできます。`,
    promptLabel: "プロンプト",
    genPlaceholder: "生成したいイメージを自由に入力してください... (Ctrl+Enter で実行)",
    ratioLabel: "アスペクト比",
    resLabel: "解像度",
    resHint: "16GB VRAM 目安",
    res1Sub: "約35秒",
    res2Sub: "推奨",
    magicTitle: "Magic Prompt 自動拡張",
    magicSub: "短い指示も高精細なプロンプトへ自動補強",
    editMagicSub: "編集指示を構造化キャプションに最適化",
    snapTitle: "Snapback 原画保持",
    snapSub: "変更していない領域を元のまま綺麗に維持",
    seedLabel: "シード (Seed)",
    seedHint: "空欄で毎回ランダム",
    seedPlaceholder: "ランダム（数値入力で固定）",
    btnGenerate: "画像を生成",
    btnCancel: "⏹️ 停止",
    btnSave: "保存",
    btnToEdit: "この画像をそのまま編集 →",
    btnUploadOwn: "自分の写真を追加",
    genPreviewTitle: "プレビュー",
    genPreviewSub: "プロンプトを入力して生成ボタンを押してください",
    genLoading: "ローカルGPUで生成中...",
    genEmptyTitle: "まずは1枚作ってみましょう",
    genEmptyDesc: "左にプロンプトを入力して生成を押すと、ローカル環境で無料生成されます。",
    srcLabel: "自分の写真（元画像）",
    srcHint: "クリック · ドロップ · Ctrl+V",
    dropTitle: "ここをクリックして写真を選択",
    dropSub: "ドラッグ&ドロップ / Ctrl+V 貼り付け対応（自動で32倍数に調整）",
    ref2Add: "+ 参考画像2を追加（衣装・スタイル合成用 · 任意）",
    ref3Add: "+ 参考画像3を追加（2人構図・2人目用 · 任意）",
    pose3dTitle: "3D構図参照モード（3Dカメラ連携）",
    pose3dSub: "3Dプロンプトを貼るだけで構図・角度・視線を自動一致",
    editResLabel: "出力解像度",
    editResHint: "ワイド構図は4 MP推奨",
    editResOrig: "元サイズ",
    editPromptLabel: "変更内容（1回に1か所ずつが最も正確）",
    editPlaceholder: "例: Change her black turtleneck to vivid crimson red (#9E1426). Keep everything else unchanged.",
    btnEdit: "精密編集を実行",
    btnMp4: "比較動画(MP4)",
    btnContinue: "続けて編集",
    modeView: "表示",
    modeBox: "ボックス",
    modeSam: "AI選択",
    modeBrush: "ブラシ",
    modeText: "テキスト",
    btnTextAdd: "テキスト追加",
    btnTextShadow: "影",
    btnTextExport: "テキスト合成して保存",
    hintText: "クリック: 選択 · ドラッグ: 移動 · ダブルクリック: 編集 · 右下ハンドル: 拡大縮小",
    defaultText: "ダブルクリックで編集",
    toastTextSaved: "テキスト合成済みPNGを保存しました！",
    tabVideo: "動画生成",
    btnToVideo: "動画を作成",
    vidSrcLabel: "開始画像",
    vidDropTitle: "画像をアップロードまたは生成タブから送信",
    vidDropSub: "クリック・ドラッグまたはワンクリック連携",
    vidPromptLabel: "動き・カメラ演出",
    vidDialogueLabel: "セリフ（音声＋リップシンク同時生成）",
    vidDialogueHint: "任意",
    vidModelLabel: "モデル（8ステップ高速）",
    vidDurLabel: "長さ",
    vidResLabel: "解像度",
    btnVideoGen: "動画を生成 (H3)",
    vidPreviewTitle: "動画プレビュー (MiniMax-H3)",
    vidPreviewSub: "音声・リップシンク付きMP4をローカル生成します",
    btnSaveMp4: "MP4保存",
    vidLoading: "MiniMax-H3で動画・音声を生成中...",
    vidEmptyTitle: "画像をそのまま動画にしてみましょう",
    vidEmptyDesc: "生成・編集した画像から「動画を作成」を押すか、左側に画像をドロップしてください。",
    brushPaint: "塗る",
    brushErase: "消しゴム",
    btnSamUndo: "1点戻す",
    btnClearRegion: "✕ 解除",
    hintView: "ホイール: ズーム · ダブルクリック: 100%",
    hintBox: "画像上をドラッグして編集したい領域を指定してください",
    hintSam: "左クリック: +追加 · 右クリック: −除外（複数点で精密調整）",
    hintBrush: "ドラッグでマスクを塗りつぶし・消去（SAM選択の微調整にも）",
    hintSamLoading: "SAM ViT-B でオブジェクト解析中...",
    regionSelected: (w, h, mode) => `${mode === "sam" ? "AI選択" : mode === "brush" ? "ブラシ" : "ボックス"} · ${w} × ${h}`,
    editPreviewTitle: "精密編集プレビュー",
    editPreviewSub: "元画像を選んで変更内容を入力してください",
    editLoading: "ローカルGPUで精密編集中...",
    editEmptyTitle: "編集する写真を読み込んでください",
    editEmptyDesc: "ここにドロップ、Ctrl+V貼り付け、または上のボタンから写真を選べます。",
    tagBefore: "Before (元画像)",
    tagAfter: "After (編集後)",
    timelineLabel: "編集履歴",
    timelineEmpty: "編集を実行するとステップ履歴がここに並びます",
    stepOrigin: "元画像",
    stepN: (n, txt) => `${n}回目 · ${txt}`,
    galleryTitle: "ローカルギャラリー",
    galleryDesc: "ComfyUI/output フォルダの最新画像を自動表示します。",
    filterIdeogram: "Ideogramのみ",
    filterAll: "すべて表示",
    btnRefresh: "更新",
    btnOpenFolder: "フォルダを開く",
    cardEdit: "編集",
    cardSave: "保存",
    galleryEmpty: "表示できる画像がありません。",
    setupTitle: "ワンクリック初期設定（ノード操作不要）",
    setupDesc: "Hugging Faceの規約に同意しReadトークンを入力するだけで、必須モデル4種(18.7 GB)を自動配置します。",
    step1Title: "ステップ1 · ライセンス同意とモデル自動取得",
    step1Desc: 'モデルページで「Agree and access repository」をクリック後、Readトークン(hf_...)を貼り付けて開始してください。',
    btnOpenLicense: "1. HFライセンス同意ページ",
    btnOpenToken: "2. HF Readトークン作成",
    btnDownloadModels: "🚀 モデル4種を自動ダウンロード",
    step2Title: "ステップ2 · ComfyUI パス設定",
    step2Desc: "ComfyUIのインストール先やポートが異なる場合はここで変更できます。",
    comfyRootLabel: "ComfyUI フォルダパス",
    comfyUrlLabel: "ComfyUI サーバーURL",
    btnSaveConfig: "保存して再確認",
    badgeReady: (n, t) => `✅ 準備完了 (${n}/${t})`,
    badgeNeed: (n, t) => `⚠️ セットアップ必要 (${n}/${t})`,
    modelOk: (gb) => `✅ 導入済み (${gb} GB)`,
    modelMiss: (gb) => `未導入 (${gb} GB)`,
    toastSeedRandom: "シードをランダムに戻しました",
    toastNeedPrompt: "プロンプトを入力してください",
    toastNeedSrc: "先に元画像を選択してください",
    toastGenDone: (s) => `生成完了！（${s}秒）`,
    toastEditDone: (s) => `精密編集完了！（${s}秒）`,
    toastCancelled: "処理を中断しました",
    toastContinue: "編集結果を新しい元画像にセットしました。次の指示を入力してください！",
    toastStepLoaded: (l) => `「${l}」を元画像に読み込みました`,
    toastUploaded: "写真を読み込みました！そのまま編集できます",
    toastRef2Loaded: "参考画像2を追加しました！",
    toastRef3Loaded: "参考画像3を追加しました！",
    toastDeleted: "画像を削除しました",
    toastMp4Start: "60fps Before/After 動画を書き出し中...",
    toastMp4Done: (tag) => `比較動画(${tag} MP4)のダウンロードを開始しました！`,
    toastConfigSaved: "設定を保存しました",
    toastDlStart: "モデルの自動ダウンロードを開始しました！",
    toastDlDone: "全4モデルのインストールが完了しました！",
    elapsed: (s, w, h) => `${s}秒経過 · ${w}×${h}`,
    compareTitle: "Before / After 比較",
    compareSub: (s) => `${s}秒で完了 · 中央のラインを左右にドラッグ`,
    chips: [
      { label: "+ 赤ニットに変更", prompt: "Change her black turtleneck sweater to a vivid saturated ruby crimson red (#9E1426, midtone #8B0D1D) fine-knit turtleneck sweater. Keep her face, hair, pose, lighting, and background completely unchanged." },
      { label: "+ アイボリーニット", prompt: "Change her outfit to a soft ivory cashmere knit sweater. Keep her face, hair, pose, lighting, and background completely unchanged." },
      { label: "+ パリのカフェ背景", prompt: "Change the background to a warm sunlit Parisian cafe window with soft bokeh. Keep her face, hair, pose, and outfit completely unchanged." },
      { label: "+ ゴールドピアス", prompt: "Add delicate thin gold hoop earrings. Keep her face, hair, outfit, lighting, and background completely unchanged." },
      { label: "+ 画像2の服を着せる", prompt: "Put the outfit from image 2 onto the person in image 1, matching lighting and fit naturally. Keep the person's face, hair, pose, and background from image 1 unchanged." },
    ],
  },

  zh: {
    tabGenerate: "图像生成",
    tabEdit: "精准编辑",
    tabGallery: "图库",
    tabSetup: "初始配置",
    openSetup: "打开配置 →",
    statusOnline: (gpu, v) => `本地免费 · ${gpu} (v${v})`,
    statusOffline: "ComfyUI 未连接 (8188)",
    statusErr: "本地服务连接异常",
    bannerMissing: (n, total) => `缺少模型文件 (${n}/${total}) — 在初始配置中填入 HF Token 即可一键自动下载。`,
    promptLabel: "提示词",
    genPlaceholder: "输入你想生成的画面描述... (Ctrl+Enter 执行)",
    ratioLabel: "画面比例",
    resLabel: "分辨率",
    resHint: "16GB 显存参考",
    res1Sub: "约35秒",
    res2Sub: "推荐",
    magicTitle: "Magic Prompt 智能扩写",
    magicSub: "自动将简短描述扩充为高精度提示词",
    editMagicSub: "将修改指令优化为结构化编辑提示",
    snapTitle: "Snapback 原图锁定",
    snapSub: "未修改区域保持原图像素零失真",
    seedLabel: "随机种子 (Seed)",
    seedHint: "留空则每次随机",
    seedPlaceholder: "随机（输入数字可锁定）",
    btnGenerate: "一键生成",
    btnCancel: "⏹️ 停止生成",
    btnSave: "保存",
    btnToEdit: "直接编辑此图 →",
    btnUploadOwn: "上传本地照片",
    genPreviewTitle: "生成预览",
    genPreviewSub: "输入提示词后点击一键生成",
    genLoading: "本地 GPU 正在生成...",
    genEmptyTitle: "开始本地创作",
    genEmptyDesc: "在左侧输入提示词并点击生成，全程本地免费运行。",
    srcLabel: "上传本地照片（原图）",
    srcHint: "点击 · 拖拽 · Ctrl+V",
    dropTitle: "点击或拖入你的照片",
    dropSub: "支持拖拽或 Ctrl+V 直接粘贴（自动适配 32 倍数尺寸）",
    ref2Add: "+ 添加参考图 2（换装 / 风格迁移 · 可选）",
    ref3Add: "+ 添加参考图 3（双人构图 · 第2人物 · 可选）",
    pose3dTitle: "3D 构图参考模式（3D 相机联动）",
    pose3dSub: "直接粘贴 3D 提示词即可自动锁定构图、角度与视线",
    editResLabel: "输出分辨率",
    editResHint: "广角远景推荐 4 MP",
    editResOrig: "原尺寸",
    editPromptLabel: "修改内容（建议每次只改 1 处）",
    editPlaceholder: "例：Change her black turtleneck to vivid crimson red (#9E1426). Keep everything else unchanged.",
    btnEdit: "执行精准编辑",
    btnMp4: "导出对比视频(MP4)",
    btnContinue: "继续多轮编辑",
    modeView: "浏览",
    modeBox: "框选",
    modeSam: "AI 选物体",
    modeBrush: "画笔",
    modeText: "文字",
    btnTextAdd: "添加文字",
    btnTextShadow: "阴影",
    btnTextExport: "合成文字并保存",
    hintText: "点击选中 · 拖拽移动 · 双击直接编辑 · 拖右下角缩放字号",
    defaultText: "双击输入文字",
    toastTextSaved: "已保存含文字的高清PNG！",
    tabVideo: "视频生成",
    btnToVideo: "生成视频",
    vidSrcLabel: "起始图片",
    vidDropTitle: "上传图片或从生成/编辑页一键导入",
    vidDropSub: "点击、拖拽或一键流转",
    vidPromptLabel: "动作与镜头描述",
    vidDialogueLabel: "台词（同步生成语音与口型）",
    vidDialogueHint: "可选",
    vidModelLabel: "模型（8步加速）",
    vidDurLabel: "时长",
    vidResLabel: "分辨率",
    btnVideoGen: "生成视频 (H3)",
    vidPreviewTitle: "视频预览 (MiniMax-H3)",
    vidPreviewSub: "本地生成带语音与口型同步的 MP4 视频",
    btnSaveMp4: "保存 MP4",
    vidLoading: "正在本地生成视频与音频...",
    vidEmptyTitle: "立即将图片转为有声视频",
    vidEmptyDesc: "点击生成/编辑页的“生成视频”，或在左侧拖入图片并输入台词与动作。",
    brushPaint: "涂抹",
    brushErase: "橡皮擦",
    btnSamUndo: "撤销选点",
    btnClearRegion: "✕ 清除",
    hintView: "滚轮缩放 · 双击还原 100%",
    hintBox: "在照片上拖拽画框，精准限定修改范围",
    hintSam: "左键: +包含区域 · 右键: −排除区域（支持多点精细微调）",
    hintBrush: "拖拽涂抹/擦除蒙版（可在 AI 选区基础上精细修边）",
    hintSamLoading: "SAM ViT-B 正在分析物体...",
    regionSelected: (w, h, mode) => `${mode === "sam" ? "AI 选区" : mode === "brush" ? "画笔" : "框选"} · ${w} × ${h}`,
    editPreviewTitle: "精准编辑预览",
    editPreviewSub: "上传原图并输入想要修改的细节",
    editLoading: "本地 GPU 正在精准编辑...",
    editEmptyTitle: "请上传要编辑的照片",
    editEmptyDesc: "可直接拖入照片、按 Ctrl+V 粘贴，或点击上方“上传本地照片”。",
    tagBefore: "Before (原图)",
    tagAfter: "After (编辑后)",
    timelineLabel: "编辑历史",
    timelineEmpty: "每次编辑完成后，多轮记录会按顺序显示在这里",
    stepOrigin: "原图",
    stepN: (n, txt) => `第${n}步 · ${txt}`,
    galleryTitle: "本地图库",
    galleryDesc: "自动读取 ComfyUI/output 目录中的最新作品。",
    filterIdeogram: "仅 Ideogram",
    filterAll: "全部图片",
    btnRefresh: "刷新",
    btnOpenFolder: "打开文件夹",
    cardEdit: "编辑",
    cardSave: "保存",
    galleryEmpty: "暂无可显示的图片。",
    setupTitle: "一键初始配置（告别繁琐节点）",
    setupDesc: "同意 Hugging Face 协议并填入 Read Token，即可自动下载并放置全部 4 个模型文件 (18.7 GB)。",
    step1Title: "第 1 步 · 同意协议并自动下载模型",
    step1Desc: '先在模型页点击 "Agree and access repository"，再粘贴 Read Token (hf_...) 一键下载。',
    btnOpenLicense: "1. 打开模型协议页",
    btnOpenToken: "2. 获取 HF Read Token",
    btnDownloadModels: "🚀 一键下载全部 4 个模型",
    step2Title: "第 2 步 · ComfyUI 本地路径设置",
    step2Desc: "如果你的 ComfyUI 安装在其他目录或端口，可在此修改。",
    comfyRootLabel: "ComfyUI 文件夹路径",
    comfyUrlLabel: "ComfyUI 服务地址",
    btnSaveConfig: "保存并重新检测",
    badgeReady: (n, t) => `✅ 已就绪 (${n}/${t})`,
    badgeNeed: (n, t) => `⚠️ 需安装模型 (${n}/${t})`,
    modelOk: (gb) => `✅ 已安装 (${gb} GB)`,
    modelMiss: (gb) => `未安装 (${gb} GB)`,
    toastSeedRandom: "已重置为随机种子",
    toastNeedPrompt: "请输入提示词",
    toastNeedSrc: "请先上传或选择要编辑的原图",
    toastGenDone: (s) => `生成完成！（耗时 ${s} 秒）`,
    toastEditDone: (s) => `编辑完成！（耗时 ${s} 秒）`,
    toastCancelled: "已停止当前任务",
    toastContinue: "已将结果设为新原图，请输入下一步修改内容！",
    toastStepLoaded: (l) => `已切换“${l}”为当前原图`,
    toastUploaded: "本地照片已加载，可以直接编辑！",
    toastRef2Loaded: "参考图 2 已添加！",
    toastRef3Loaded: "参考图 3 已添加！",
    toastDeleted: "已删除图片",
    toastMp4Start: "正在生成 60fps 滑动对比视频...",
    toastMp4Done: (tag) => `对比视频 (${tag} MP4) 开始下载！`,
    toastConfigSaved: "配置已保存",
    toastDlStart: "已开始自动下载模型！",
    toastDlDone: "全部 4 个模型安装完成！",
    elapsed: (s, w, h) => `已耗时 ${s} 秒 · ${w}×${h}`,
    compareTitle: "Before / After 滑动对比",
    compareSub: (s) => `${s} 秒完成 · 左右拖动分割线对比细节`,
    chips: [
      { label: "+ 换绯红针织衫", prompt: "Change her black turtleneck sweater to a vivid saturated ruby crimson red (#9E1426, midtone #8B0D1D) fine-knit turtleneck sweater. Keep her face, hair, pose, lighting, and background completely unchanged." },
      { label: "+ 换米白羊绒衫", prompt: "Change her outfit to a soft ivory cashmere knit sweater. Keep her face, hair, pose, lighting, and background completely unchanged." },
      { label: "+ 换巴黎咖啡馆", prompt: "Change the background to a warm sunlit Parisian cafe window with soft bokeh. Keep her face, hair, pose, and outfit completely unchanged." },
      { label: "+ 添加金色耳环", prompt: "Add delicate thin gold hoop earrings. Keep her face, hair, outfit, lighting, and background completely unchanged." },
      { label: "+ 换上参考图2服装", prompt: "Put the outfit from image 2 onto the person in image 1, matching lighting and fit naturally. Keep the person's face, hair, pose, and background from image 1 unchanged." },
    ],
  },
};

const state = {
  lang: localStorage.getItem("ideogram_studio_lang") || "ko",
  activeTab: "generate",
  ratio: "2:3",
  megapixels: 2,
  genMagic: true,
  editMagic: true,
  snapback: true,
  editPose3d: false,
  editMp: 0,
  galleryFilter: "ideogram",
  lastGenerated: null,
  editSource: null,
  editRef2: null,
  editRef3: null,
  editResult: null,
  editHistory: [],
  selectMode: "view",   // "view" | "box" | "sam" | "brush"
  selectedBbox: null,   // [x1, y1, x2, y2] normalized 0..1
  selectedMask: "",     // saved mask filename in ComfyUI/input
  selectedKind: "",     // "box" | "sam" | "brush"
  samEmbeddedFor: "",
  samPoints: [],        // [{x, y, label: 1|0}]
  samGranularity: 0,
  lastSamPt: null,
  brushKind: "paint",   // "paint" | "erase"
  brushSize: 36,
  brushDirty: false,
  textLayers: [],       // [{id, text, x, y, size, font, color, bold, shadow}]
  selectedTextId: null,
  videoSource: null,
  videoVoice: null,
  videoResult: null,
  vidPreset: "singularity_v2_native",
  vidDuration: 5,
  vidRes: "720p",
  genCleanVlog: false,
  vidCleanVlog: true,
  busy: false,
  cancelRequested: false,
  lastStatus: null,
  lastSetup: null,
};

function t(key, ...args) {
  const dict = I18N[state.lang] || I18N.ko;
  const val = dict[key];
  return typeof val === "function" ? val(...args) : val ?? key;
}

function applyLanguage(lang) {
  if (!I18N[lang]) lang = "ko";
  state.lang = lang;
  localStorage.setItem("ideogram_studio_lang", lang);
  document.documentElement.lang = lang;

  document.querySelectorAll(".lang-btn").forEach((b) =>
    b.classList.toggle("active", b.dataset.lang === lang)
  );
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    const v = t(k);
    if (typeof v === "string") el.textContent = v;
  });

  document.getElementById("gen-prompt").placeholder = t("genPlaceholder");
  document.getElementById("gen-seed").placeholder = t("seedPlaceholder");
  document.getElementById("edit-prompt").placeholder = t("editPlaceholder");
  document.getElementById("edit-seed").placeholder = t("seedPlaceholder");

  const chipsEl = document.getElementById("edit-chips");
  chipsEl.innerHTML = (I18N[lang].chips || [])
    .map((c, idx) => `<button class="chip" data-idx="${idx}">${c.label}</button>`)
    .join("");
  chipsEl.querySelectorAll(".chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const c = I18N[state.lang].chips[Number(btn.dataset.idx)];
      if (c) {
        document.getElementById("edit-prompt").value = c.prompt;
        localStorage.setItem("ideogram_edit_prompt", c.prompt);
      }
    });
  });

  if (state.lastStatus) renderStatus(state.lastStatus);
  if (state.lastSetup) renderSetupStatus(state.lastSetup);
  renderTimeline();
  if (typeof updateModeHint === "function") updateModeHint();
}

document.querySelectorAll(".lang-btn").forEach((b) =>
  b.addEventListener("click", () => applyLanguage(b.dataset.lang))
);

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function switchTab(name) {
  state.activeTab = name;
  document.querySelectorAll(".nav-tab").forEach((b) =>
    b.classList.toggle("active", b.dataset.tab === name)
  );
  document.querySelectorAll(".view").forEach((v) =>
    v.classList.toggle("active", v.id === "view-" + name)
  );
  if (name === "gallery") loadGallery();
  if (name === "setup") loadSetupStatus();
}

document.querySelectorAll(".nav-tab").forEach((btn) =>
  btn.addEventListener("click", () => switchTab(btn.dataset.tab))
);
document.getElementById("btn-banner-setup").addEventListener("click", () => switchTab("setup"));

// Restore saved prompts
const genPromptEl = document.getElementById("gen-prompt");
const editPromptEl = document.getElementById("edit-prompt");
genPromptEl.value = localStorage.getItem("ideogram_gen_prompt") || "";
editPromptEl.value = localStorage.getItem("ideogram_edit_prompt") || "";
genPromptEl.addEventListener("input", () => localStorage.setItem("ideogram_gen_prompt", genPromptEl.value));
editPromptEl.addEventListener("input", () => localStorage.setItem("ideogram_edit_prompt", editPromptEl.value));

// Ctrl + Enter shortcuts
genPromptEl.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    e.preventDefault();
    document.getElementById("btn-generate").click();
  }
});
editPromptEl.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    e.preventDefault();
    document.getElementById("btn-edit").click();
  }
});

// Global Ctrl+V clipboard image paste into Edit tab!
window.addEventListener("paste", (e) => {
  const items = e.clipboardData?.items || [];
  for (const item of items) {
    if (item.type && item.type.startsWith("image/")) {
      const file = item.getAsFile();
      if (file) {
        e.preventDefault();
        switchTab("edit");
        uploadFileForEdit(file, false);
        return;
      }
    }
  }
});

function updateMpPixelLabels() {
  const [rw, rh] = (state.ratio || "2:3").split(":").map(Number);
  document.querySelectorAll("#mp-group .pill-px").forEach((el) => {
    const mp = Number(el.dataset.pxFor);
    const h = Math.sqrt(mp * 1_000_000 * (rh / rw));
    const w = h * (rw / rh);
    const cw = Math.max(256, Math.round(w / 32) * 32);
    const ch = Math.max(256, Math.round(h / 32) * 32);
    el.textContent = `${cw}×${ch}`;
  });
}

// Pills & Toggles
document.querySelectorAll("#ratio-group .pill").forEach((p) => {
  p.addEventListener("click", () => {
    document.querySelectorAll("#ratio-group .pill").forEach((x) => x.classList.remove("active"));
    p.classList.add("active");
    state.ratio = p.dataset.val;
    updateMpPixelLabels();
  });
});
document.querySelectorAll("#mp-group .pill").forEach((p) => {
  p.addEventListener("click", () => {
    document.querySelectorAll("#mp-group .pill").forEach((x) => x.classList.remove("active"));
    p.classList.add("active");
    state.megapixels = Number(p.dataset.val);
  });
});
updateMpPixelLabels();

document.getElementById("gen-magic-toggle").addEventListener("click", function () {
  this.classList.toggle("off");
  state.genMagic = !this.classList.contains("off");
});
document.getElementById("gen-vlog-toggle").addEventListener("click", function () {
  this.classList.toggle("off");
  state.genCleanVlog = !this.classList.contains("off");
});
document.getElementById("vid-vlog-toggle").addEventListener("click", function () {
  this.classList.toggle("off");
  state.vidCleanVlog = !this.classList.contains("off");
});
document.getElementById("edit-magic-toggle").addEventListener("click", function () {
  this.classList.toggle("off");
  state.editMagic = !this.classList.contains("off");
});
document.getElementById("edit-snapback-toggle").addEventListener("click", function () {
  this.classList.toggle("off");
  state.snapback = !this.classList.contains("off");
});
document.getElementById("edit-pose3d-toggle").addEventListener("click", function () {
  this.classList.toggle("off");
  state.editPose3d = !this.classList.contains("off");
  if (state.editPose3d) {
    // Auto-disable Snapback (mannequins must transform) and bump Original -> 4 MP for crisp faces
    const sb = document.getElementById("edit-snapback-toggle");
    if (!sb.classList.contains("off")) {
      sb.classList.add("off");
      state.snapback = false;
    }
    if (state.editMp === 0) {
      document.querySelectorAll("#edit-res-group .pill").forEach((b) => {
        b.classList.toggle("active", b.dataset.val === "4");
      });
      state.editMp = 4;
    }
  }
});
document.querySelectorAll("#edit-res-group .pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#edit-res-group .pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.editMp = parseFloat(btn.dataset.val) || 0;
  });
});
document.getElementById("gen-seed-clear").addEventListener("click", () => {
  document.getElementById("gen-seed").value = "";
  showToast(t("toastSeedRandom"));
});
document.getElementById("edit-seed-clear").addEventListener("click", () => {
  document.getElementById("edit-seed").value = "";
  showToast(t("toastSeedRandom"));
});

// Cancel / Interrupt
async function interruptCurrentJob() {
  state.cancelRequested = true;
  try {
    await fetch("/api/interrupt", { method: "POST" });
  } catch {}
  showToast(t("toastCancelled"));
}
document.getElementById("btn-gen-cancel").addEventListener("click", interruptCurrentJob);
document.getElementById("btn-edit-cancel").addEventListener("click", interruptCurrentJob);

// Status
function renderStatus(d) {
  state.lastStatus = d;
  const pill = document.getElementById("status-pill");
  const txt = document.getElementById("status-text");
  if (d.connected) {
    pill.classList.remove("offline");
    const shortGpu = (d.gpu || "GPU").replace("NVIDIA GeForce ", "");
    txt.textContent = t("statusOnline", shortGpu, d.comfyui_version);
  } else {
    pill.classList.add("offline");
    txt.textContent = t("statusOffline");
  }
}

async function checkStatus() {
  try {
    const r = await fetch("/api/status");
    renderStatus(await r.json());
  } catch {
    const pill = document.getElementById("status-pill");
    pill.classList.add("offline");
    document.getElementById("status-text").textContent = t("statusErr");
  }
}

// Setup Wizard
function renderSetupStatus(d) {
  state.lastSetup = d;
  const banner = document.getElementById("setup-banner");
  if (!d.all_ready) {
    banner.classList.add("show");
    document.getElementById("setup-banner-text").textContent = t("bannerMissing", d.installed_count, d.total_count);
  } else {
    banner.classList.remove("show");
  }

  const badge = document.getElementById("setup-ready-badge");
  badge.className = d.all_ready ? "badge-ok" : "badge-miss";
  badge.textContent = d.all_ready
    ? t("badgeReady", d.installed_count, d.total_count)
    : t("badgeNeed", d.installed_count, d.total_count);

  const list = document.getElementById("setup-model-list");
  list.innerHTML = (d.models || [])
    .map(
      (m) => `
    <div class="model-row">
      <div>
        <strong>${m.label}</strong>
        <div style="font-size:11px; color:var(--muted);">${m.repo_path}</div>
      </div>
      <span class="${m.installed ? "badge-ok" : "badge-miss"}">
        ${m.installed ? t("modelOk", m.actual_gb) : t("modelMiss", m.expected_gb)}
      </span>
    </div>`
    )
    .join("");

  document.getElementById("cfg-comfy-root").value = d.comfy_root || "";
  document.getElementById("cfg-comfy-url").value = d.comfy_url || "";

  if (d.packs) {
    const s2 = document.getElementById("pack-s2-status");
    if (s2 && d.packs.video_s2) {
      s2.className = d.packs.video_s2.ready ? "badge-ok" : "badge-miss";
      s2.textContent = d.packs.video_s2.ready ? "설치됨 (64.5 GB)" : "64.5 GB · 선택";
    }
  }
}

async function loadSetupStatus() {
  try {
    const r = await fetch("/api/setup-status");
    renderSetupStatus(await r.json());
  } catch {}
}

document.getElementById("btn-save-config").addEventListener("click", async () => {
  const comfy_root = document.getElementById("cfg-comfy-root").value.trim();
  const comfy_url = document.getElementById("cfg-comfy-url").value.trim();
  const r = await fetch("/api/setup/config", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ comfy_root, comfy_url }),
  });
  const d = await r.json();
  if (r.ok) {
    renderSetupStatus(d);
    checkStatus();
    loadGallery();
    showToast(t("toastConfigSaved"));
  } else {
    showToast("Error: " + (d.error || ""));
  }
});

let dlPollTimer = null;
async function pollDownload() {
  const box = document.getElementById("setup-dl-box");
  const bar = document.getElementById("setup-dl-bar");
  const msg = document.getElementById("setup-dl-msg");
  const btn = document.getElementById("btn-start-download");

  const r = await fetch("/api/setup/download-status");
  const d = await r.json();
  box.style.display = "flex";
  const pct = Math.round(((d.completed_files?.length || 0) / (d.total_files || 4)) * 100);
  bar.style.width = (d.running ? Math.max(8, pct) : d.done ? 100 : pct) + "%";
  msg.textContent = d.message || "";

  if (d.running) {
    btn.disabled = true;
    dlPollTimer = setTimeout(pollDownload, 2000);
  } else {
    btn.disabled = false;
    loadSetupStatus();
    if (d.done) showToast(t("toastDlDone"));
    if (d.error) showToast("Error: " + d.error);
  }
}

document.getElementById("btn-start-download").addEventListener("click", async () => {
  const hf_token = document.getElementById("setup-hf-token").value.trim();
  const packs = ["pack-ideogram", "pack-video-s2"]
    .map((id) => document.getElementById(id))
    .filter((el) => el && el.checked)
    .map((el) => el.value);
  if (!packs.length) return showToast("다운로드할 팩을 최소 1개 선택하세요.");
  const r = await fetch("/api/setup/download", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ hf_token, packs }),
  });
  const d = await r.json();
  if (!r.ok) return showToast("Error: " + (d.error || ""));
  showToast(t("toastDlStart"));
  clearTimeout(dlPollTimer);
  pollDownload();
});

async function pollJob(promptId, onTick) {
  const t0 = Date.now();
  state.cancelRequested = false;
  while (true) {
    const sec = Math.floor((Date.now() - t0) / 1000);
    onTick(sec);
    await new Promise((res) => setTimeout(res, 1500));
    const r = await fetch(`/api/job/${promptId}`);
    const d = await r.json();
    if (d.state === "done") {
      return { images: d.images || [], videos: d.videos || [], elapsed: ((Date.now() - t0) / 1000).toFixed(1) };
    }
    if (d.state === "cancelled" || state.cancelRequested) {
      return { cancelled: true, images: [], videos: [], elapsed: ((Date.now() - t0) / 1000).toFixed(1) };
    }
    if (d.state === "error") {
      throw new Error(d.error || JSON.stringify(d.messages || "ComfyUI error").slice(0, 300));
    }
  }
}

// GENERATE
document.getElementById("btn-generate").addEventListener("click", async () => {
  if (state.busy) return;
  const prompt = genPromptEl.value.trim();
  if (!prompt) return showToast(t("toastNeedPrompt"));

  const btn = document.getElementById("btn-generate");
  const loading = document.getElementById("gen-loading");
  const timerEl = document.getElementById("gen-loading-timer");

  state.busy = true;
  btn.disabled = true;
  loading.classList.add("show");

  try {
    const r = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt,
        aspect_ratio: state.ratio,
        megapixels: state.megapixels,
        magic_prompt: state.genMagic,
        clean_vlog: state.genCleanVlog,
        seed: document.getElementById("gen-seed").value.trim(),
      }),
    });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || "Request failed");

    const { images, elapsed, cancelled } = await pollJob(d.prompt_id, (sec) => {
      timerEl.textContent = t("elapsed", sec, d.width, d.height);
    });
    if (cancelled) return;
    if (!images.length) throw new Error("No output image");

    const img = images[0];
    state.lastGenerated = img;
    document.getElementById("gen-empty").style.display = "none";
    document.getElementById("gen-preview-wrap").style.display = "flex";
    document.getElementById("gen-preview-img").src = img.url + "&t=" + Date.now();
    document.getElementById("gen-meta-title").textContent = img.filename;
    document.getElementById("gen-meta-sub").textContent = `${d.width} × ${d.height} · Seed ${d.seed} · ${elapsed}s`;
    document.getElementById("btn-gen-save").disabled = false;
    document.getElementById("btn-gen-to-edit").disabled = false;
    const genToVidBtn = document.getElementById("btn-gen-to-video");
    if (genToVidBtn) genToVidBtn.disabled = false;

    showToast(t("toastGenDone", elapsed));
    loadGallery();
  } catch (err) {
    showToast("Error: " + err.message);
  } finally {
    state.busy = false;
    btn.disabled = false;
    loading.classList.remove("show");
  }
});

document.getElementById("btn-gen-save").addEventListener("click", () => {
  if (state.lastGenerated) window.location.href = state.lastGenerated.url + "&download=1";
});
document.getElementById("btn-gen-to-edit").addEventListener("click", async () => {
  if (!state.lastGenerated) return;
  await loadOutputIntoEdit(state.lastGenerated.filename, true);
  switchTab("edit");
});
document.getElementById("btn-gen-to-video")?.addEventListener("click", async () => {
  if (!state.lastGenerated) return;
  await loadOutputIntoVideo(state.lastGenerated.filename);
  switchTab("video");
});
document.getElementById("btn-edit-to-video")?.addEventListener("click", async () => {
  const src = state.editResult || state.editSource;
  if (!src) return;
  if (src.url && src.url.includes("type=input")) {
    setVideoSourceUI(src);
  } else {
    await loadOutputIntoVideo(src.filename);
  }
  switchTab("video");
});

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// EDIT
function setEditSourceUI(info, resetHistory = true) {
  state.editSource = info;
  state.editResult = null;
  state.textLayers = [];
  state.selectedTextId = null;
  if (typeof renderTextLayers === "function") renderTextLayers();

  const thumb = document.getElementById("edit-thumb");
  thumb.src = info.url + "&t=" + Date.now();
  thumb.style.display = "block";
  document.getElementById("edit-src-name").textContent = info.filename;
  document.getElementById("edit-src-sub").textContent = `${info.width} × ${info.height}`;

  document.getElementById("edit-empty").style.display = "none";
  document.getElementById("compare-wrap").style.display = "none";
  document.getElementById("edit-single-wrap").style.display = "flex";
  document.getElementById("edit-single-img").src = info.url + "&t=" + Date.now();

  document.getElementById("edit-meta-title").textContent = info.filename;
  document.getElementById("edit-meta-sub").textContent = `${info.width} × ${info.height}`;
  document.getElementById("btn-edit-save").disabled = true;
  document.getElementById("btn-edit-continue").disabled = true;
  document.getElementById("btn-edit-mp4").disabled = true;
  const editToVidBtn = document.getElementById("btn-edit-to-video");
  if (editToVidBtn) editToVidBtn.disabled = false;

  if (resetHistory) {
    state.editHistory = [{ label: t("stepOrigin"), filename: info.filename, url: info.url, width: info.width, height: info.height }];
    renderTimeline();
  }
  clearRegionSelection();
  state.samEmbeddedFor = "";
  if (state.selectMode === "sam") preEmbedSam();
}

async function loadOutputIntoEdit(filename, resetHistory = true) {
  const r = await fetch("/api/use-output-for-edit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ filename }),
  });
  const d = await r.json();
  if (!r.ok) return showToast("Error: " + (d.error || ""));
  setEditSourceUI(d, resetHistory);
}

async function uploadFileForEdit(file, slot = "source") {
  const targetSlot = slot === true ? "ref2" : slot === false ? "source" : slot;
  const reader = new FileReader();
  reader.onload = async () => {
    const r = await fetch("/api/upload", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ filename: file.name || "paste.png", data_url: reader.result }),
    });
    const d = await r.json();
    if (!r.ok) return showToast("Error: " + (d.error || ""));
    if (targetSlot === "ref2") {
      state.editRef2 = d;
      const th = document.getElementById("edit-ref2-thumb");
      th.src = d.url + "&t=" + Date.now();
      th.style.display = "block";
      document.getElementById("edit-ref2-label").textContent = `Ref 2: ${d.filename}`;
      document.getElementById("btn-ref2-clear").style.display = "inline-block";
      showToast(t("toastRef2Loaded"));
    } else if (targetSlot === "ref3") {
      state.editRef3 = d;
      const th = document.getElementById("edit-ref3-thumb");
      th.src = d.url + "&t=" + Date.now();
      th.style.display = "block";
      document.getElementById("edit-ref3-label").textContent = `Ref 3: ${d.filename}`;
      document.getElementById("btn-ref3-clear").style.display = "inline-block";
      showToast(t("toastRef3Loaded"));
    } else {
      setEditSourceUI(d, true);
      showToast(t("toastUploaded"));
    }
  };
  reader.readAsDataURL(file);
}

const dropzone = document.getElementById("edit-dropzone");
const editStage = document.getElementById("edit-stage");
const fileInput = document.getElementById("edit-file-input");
dropzone.addEventListener("click", () => fileInput.click());
document.getElementById("btn-edit-upload").addEventListener("click", () => fileInput.click());
fileInput.addEventListener("change", (e) => {
  if (e.target.files?.[0]) uploadFileForEdit(e.target.files[0], false);
  e.target.value = "";
});

// Support drag & drop on BOTH the sidebar dropzone AND the main edit stage!
[dropzone, editStage].forEach((zone) => {
  zone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzone.classList.add("dragover");
  });
  zone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
  zone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.classList.remove("dragover");
    if (e.dataTransfer.files?.[0]) uploadFileForEdit(e.dataTransfer.files[0], false);
  });
});

// Optional Reference Image 2
const ref2Input = document.getElementById("edit-ref2-input");
document.getElementById("edit-ref2-row").addEventListener("click", (e) => {
  if (e.target.id === "btn-ref2-clear") return;
  ref2Input.click();
});
ref2Input.addEventListener("change", (e) => {
  if (e.target.files?.[0]) uploadFileForEdit(e.target.files[0], true);
  e.target.value = "";
});
document.getElementById("btn-ref2-clear").addEventListener("click", (e) => {
  e.stopPropagation();
  state.editRef2 = null;
  document.getElementById("edit-ref2-thumb").style.display = "none";
  document.getElementById("edit-ref2-label").textContent = t("ref2Add");
  document.getElementById("btn-ref2-clear").style.display = "none";
});

// Optional Reference Image 3
const ref3Input = document.getElementById("edit-ref3-input");
document.getElementById("edit-ref3-row").addEventListener("click", (e) => {
  if (e.target.id === "btn-ref3-clear") return;
  ref3Input.click();
});
ref3Input.addEventListener("change", (e) => {
  if (e.target.files?.[0]) uploadFileForEdit(e.target.files[0], "ref3");
  e.target.value = "";
});
document.getElementById("btn-ref3-clear").addEventListener("click", (e) => {
  e.stopPropagation();
  state.editRef3 = null;
  document.getElementById("edit-ref3-thumb").style.display = "none";
  document.getElementById("edit-ref3-label").textContent = t("ref3Add");
  document.getElementById("btn-ref3-clear").style.display = "none";
});

document.getElementById("btn-edit").addEventListener("click", async () => {
  if (state.busy) return;
  if (!state.editSource) return showToast(t("toastNeedSrc"));
  const prompt = editPromptEl.value.trim();
  if (!prompt) return showToast(t("toastNeedPrompt"));

  const btn = document.getElementById("btn-edit");
  const loading = document.getElementById("edit-loading");
  const timerEl = document.getElementById("edit-loading-timer");

  state.busy = true;
  btn.disabled = true;
  loading.classList.add("show");

  try {
    let sendBbox = state.selectedBbox;
    let sendMask = state.selectedMask || "";
    if (state.brushDirty) {
      const mRes = await fetch("/api/upload-mask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          filename: state.editSource.filename,
          data_url: brushCanvas.toDataURL("image/png"),
        }),
      });
      const mData = await mRes.json();
      if (mRes.ok && !mData.empty) {
        sendMask = mData.mask_filename;
        sendBbox = mData.bbox;
        state.selectedMask = sendMask;
        state.selectedBbox = sendBbox;
      }
    }

    const r = await fetch("/api/edit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        filename: state.editSource.filename,
        ref2_filename: state.editRef2?.filename || "",
        ref3_filename: state.editRef3?.filename || "",
        bbox: sendBbox,
        mask_filename: sendMask,
        prompt,
        magic_prompt: state.editMagic,
        snapback: state.snapback,
        pose_3d_mode: state.editPose3d,
        megapixels: state.editMp,
        seed: document.getElementById("edit-seed").value.trim(),
      }),
    });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || "Edit failed");

    const { images, elapsed, cancelled } = await pollJob(d.prompt_id, (sec) => {
      timerEl.textContent = t("elapsed", sec, d.width, d.height);
    });
    if (cancelled) return;
    if (!images.length) throw new Error("No edited image");

    const img = images[0];
    state.editResult = img;

    document.getElementById("edit-empty").style.display = "none";
    document.getElementById("edit-single-wrap").style.display = "none";
    document.getElementById("compare-wrap").style.display = "inline-block";
    document.getElementById("compare-before").src = state.editSource.url + "&t=" + Date.now();
    document.getElementById("compare-after").src = img.url + "&t=" + Date.now();
    setSliderPercent(50);

    document.getElementById("edit-meta-title").textContent = t("compareTitle");
    document.getElementById("edit-meta-sub").textContent = `${t("compareSub", elapsed)} · Seed ${d.seed}`;
    document.getElementById("btn-edit-save").disabled = false;
    document.getElementById("btn-edit-continue").disabled = false;
    document.getElementById("btn-edit-mp4").disabled = false;

    state.editHistory.push({
      label: t("stepN", state.editHistory.length, prompt.slice(0, 16)),
      filename: img.filename,
      url: img.url,
      width: img.width,
      height: img.height,
    });
    renderTimeline();

    showToast(t("toastEditDone", elapsed));
    loadGallery();
  } catch (err) {
    showToast("Error: " + err.message);
  } finally {
    state.busy = false;
    btn.disabled = false;
    loading.classList.remove("show");
  }
});

document.getElementById("btn-edit-save").addEventListener("click", () => {
  if (state.editResult) window.location.href = state.editResult.url + "&download=1";
});

document.getElementById("btn-edit-mp4").addEventListener("click", async () => {
  if (!state.editSource || !state.editResult) return;
  const btn = document.getElementById("btn-edit-mp4");
  btn.disabled = true;
  showToast(t("toastMp4Start"));
  try {
    const r = await fetch("/api/export-video", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        before_filename: state.editSource.filename,
        before_type: state.editSource.url.includes("type=input") ? "input" : "output",
        after_filename: state.editResult.filename,
      }),
    });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || "Export failed");
    showToast(t("toastMp4Done", d.res_tag || ""));
    window.location.href = d.url;
  } catch (err) {
    showToast("Error: " + err.message);
  } finally {
    btn.disabled = false;
  }
});

document.getElementById("btn-edit-continue").addEventListener("click", async () => {
  if (!state.editResult) return;
  await loadOutputIntoEdit(state.editResult.filename, false);
  editPromptEl.value = "";
  editPromptEl.focus();
  showToast(t("toastContinue"));
});

function renderTimeline() {
  const el = document.getElementById("edit-timeline");
  if (!state.editHistory.length) {
    el.innerHTML = `<span class="timeline-label">${t("timelineLabel")}</span><span style="font-size:11.5px; color:var(--muted);">${t("timelineEmpty")}</span>`;
    return;
  }
  let html = `<span class="timeline-label">${t("timelineLabel")}</span>`;
  state.editHistory.forEach((step, idx) => {
    if (idx > 0) html += `<span class="step-arrow">→</span>`;
    const active = idx === state.editHistory.length - 1 ? "active" : "";
    const safeLabel = escapeHtml(step.label);
    const safeUrl = escapeHtml(step.url);
    html += `
      <div class="step-card ${active}" data-idx="${idx}">
        <img src="${safeUrl}" alt="${safeLabel}" />
        <span>${safeLabel}</span>
      </div>`;
  });
  el.innerHTML = html;
  el.querySelectorAll(".step-card").forEach((card) => {
    card.addEventListener("click", async () => {
      const step = state.editHistory[Number(card.dataset.idx)];
      if (!step) return;
      if (step.url.includes("type=output")) {
        await loadOutputIntoEdit(step.filename, false);
      } else {
        setEditSourceUI(step, false);
      }
      showToast(t("toastStepLoaded", step.label));
    });
  });
}

// Slider
const compareWrap = document.getElementById("compare-wrap");
const compareAfter = document.getElementById("compare-after");
const compareDivider = document.getElementById("compare-divider");
let dragging = false;

function setSliderPercent(pct) {
  pct = Math.max(0, Math.min(100, pct));
  compareAfter.style.clipPath = `inset(0 0 0 ${pct}%)`;
  compareDivider.style.left = pct + "%";
}
function updateSlider(clientX) {
  const rect = compareWrap.getBoundingClientRect();
  if (!rect.width) return;
  setSliderPercent(((clientX - rect.left) / rect.width) * 100);
}
compareWrap.addEventListener("pointerdown", (e) => {
  if (e.button !== 0 || e.shiftKey) return;
  dragging = true;
  compareWrap.setPointerCapture(e.pointerId);
  updateSlider(e.clientX);
});
compareWrap.addEventListener("pointermove", (e) => {
  if (dragging) updateSlider(e.clientX);
});
compareWrap.addEventListener("pointerup", () => {
  dragging = false;
});

// Wheel Zoom & Pan for both Generate and Edit stages
function attachStageZoom(stageId, pillId, getTargets) {
  const stage = document.getElementById(stageId);
  const pill = document.getElementById(pillId);
  if (!stage || !pill) return;
  const valEl = pill.querySelector(".zoom-val");
  let scale = 1;
  let tx = 0;
  let ty = 0;
  let panning = false;
  let startX = 0;
  let startY = 0;

  function apply() {
    if (scale <= 1.001) {
      tx = 0;
      ty = 0;
    }
    const tf = scale === 1 && tx === 0 && ty === 0 ? "" : `translate(${tx}px, ${ty}px) scale(${scale})`;
    getTargets().forEach((el) => {
      if (el) el.style.transform = tf;
    });
    valEl.textContent = `${Math.round(scale * 100)}%`;
  }

  function setScale(next) {
    scale = Math.max(0.4, Math.min(4.0, Math.round(next * 100) / 100));
    apply();
  }

  stage.addEventListener(
    "wheel",
    (e) => {
      const visible = getTargets().some((el) => el && el.style.display !== "none");
      if (!visible) return;
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
      setScale(scale * factor);
    },
    { passive: false }
  );

  // Pan with middle-click, right-click, or Shift+left-drag (and normal left-drag when in view mode & zoomed)
  stage.addEventListener("pointerdown", (e) => {
    const onCompare = e.target.closest("#compare-wrap");
    const selectingOnEdit = stageId === "edit-stage" && state.selectMode !== "view";
    const rightClickSam = stageId === "edit-stage" && state.selectMode === "sam" && e.button === 2;
    const wantsPan =
      !rightClickSam &&
      (e.button === 1 ||
        e.button === 2 ||
        (e.button === 0 && e.shiftKey) ||
        (e.button === 0 && !onCompare && !selectingOnEdit && scale > 1.01));
    if (!wantsPan) return;
    e.preventDefault();
    panning = true;
    startX = e.clientX - tx;
    startY = e.clientY - ty;
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener("pointermove", (e) => {
    if (!panning) return;
    tx = e.clientX - startX;
    ty = e.clientY - startY;
    apply();
  });
  stage.addEventListener("pointerup", () => {
    panning = false;
  });
  stage.addEventListener("contextmenu", (e) => {
    if (scale > 1.01) e.preventDefault();
  });
  stage.addEventListener("dblclick", (e) => {
    if (e.target.closest(".zoom-pill")) return;
    scale = 1;
    tx = 0;
    ty = 0;
    apply();
  });

  pill.addEventListener("click", (e) => {
    const act = e.target.dataset?.z;
    if (act === "+") setScale(scale * 1.25);
    else if (act === "-") setScale(scale / 1.25);
    else if (act === "reset") {
      scale = 1;
      tx = 0;
      ty = 0;
      apply();
    }
  });
}

attachStageZoom("gen-stage", "gen-zoom-pill", () => [document.getElementById("gen-preview-wrap")]);
attachStageZoom("edit-stage", "edit-zoom-pill", () => [
  document.getElementById("edit-single-wrap"),
  document.getElementById("compare-wrap"),
]);

// ==========================================
// Region Selection: Box + Multi-Point SAM ViT-B + Brush/Eraser
// ==========================================
const editSingleWrap = document.getElementById("edit-single-wrap");
const editSingleImg = document.getElementById("edit-single-img");
const samOverlayImg = document.getElementById("sam-overlay-img");
const brushCanvas = document.getElementById("brush-canvas");
const brushCtx = brushCanvas.getContext("2d");
const samPinsEl = document.getElementById("sam-pins");
const selBoxEl = document.getElementById("sel-box");
const selDimPill = document.getElementById("sel-dim-pill");
const regionBadge = document.getElementById("region-badge");
const btnRegionClear = document.getElementById("btn-region-clear");
const btnSamUndo = document.getElementById("btn-sam-undo");
const brushToolsEl = document.getElementById("brush-tools");
const modeHintText = document.getElementById("mode-hint-text");

function updateModeHint(custom) {
  if (custom) {
    modeHintText.textContent = custom;
    return;
  }
  if (state.selectMode === "box") modeHintText.textContent = t("hintBox");
  else if (state.selectMode === "sam") modeHintText.textContent = t("hintSam");
  else if (state.selectMode === "brush") modeHintText.textContent = t("hintBrush");
  else if (state.selectMode === "text") modeHintText.textContent = t("hintText");
  else modeHintText.textContent = t("hintView");
}

function renderSamPins() {
  samPinsEl.innerHTML = state.samPoints
    .map(
      (p) =>
        `<span class="sam-pin ${p.label === 1 ? "pos" : "neg"}" style="left:${p.x * 100}%; top:${p.y * 100}%;">${
          p.label === 1 ? "+" : "−"
        }</span>`
    )
    .join("");
  btnSamUndo.style.display = state.selectMode === "sam" && state.samPoints.length > 0 ? "inline-flex" : "none";
}

function renderSelBox(bbox, isHoverPreview = false) {
  if (!bbox || bbox.length !== 4 || !state.editSource) {
    selBoxEl.style.display = "none";
    return;
  }
  const [x1, y1, x2, y2] = bbox;
  selBoxEl.style.display = "block";
  selBoxEl.classList.toggle("hover-preview", isHoverPreview);
  selBoxEl.style.left = `${x1 * 100}%`;
  selBoxEl.style.top = `${y1 * 100}%`;
  selBoxEl.style.width = `${Math.max(0.5, (x2 - x1) * 100)}%`;
  selBoxEl.style.height = `${Math.max(0.5, (y2 - y1) * 100)}%`;

  const pw = Math.round((x2 - x1) * (state.editSource.width || 1000));
  const ph = Math.round((y2 - y1) * (state.editSource.height || 1000));
  selDimPill.textContent = `${pw} × ${ph}`;
}

function updateRegionBadge() {
  if ((!state.selectedBbox && !state.brushDirty) || !state.editSource) {
    regionBadge.classList.remove("show");
    btnRegionClear.style.display = "none";
    return;
  }
  if (state.selectedBbox) {
    const [x1, y1, x2, y2] = state.selectedBbox;
    const pw = Math.round((x2 - x1) * state.editSource.width);
    const ph = Math.round((y2 - y1) * state.editSource.height);
    regionBadge.textContent = t("regionSelected", pw, ph, state.selectedKind);
  } else {
    regionBadge.textContent = t("regionSelected", state.editSource.width, state.editSource.height, "brush");
  }
  regionBadge.classList.add("show");
  btnRegionClear.style.display = "inline-flex";
}

function initBrushCanvas(copyFromSam = false) {
  if (!state.editSource) return;
  const cw = Math.min(768, state.editSource.width || 768);
  const ch = Math.max(1, Math.round((state.editSource.height || 768) * (cw / (state.editSource.width || 768))));
  if (brushCanvas.width !== cw || brushCanvas.height !== ch) {
    brushCanvas.width = cw;
    brushCanvas.height = ch;
  }
  if (copyFromSam && samOverlayImg.src && samOverlayImg.style.display !== "none") {
    brushCtx.clearRect(0, 0, cw, ch);
    brushCtx.drawImage(samOverlayImg, 0, 0, cw, ch);
    samOverlayImg.style.display = "none";
    state.brushDirty = true;
    state.selectedKind = "brush";
    updateRegionBadge();
  }
}

function clearRegionSelection() {
  state.selectedBbox = null;
  state.selectedMask = "";
  state.selectedKind = "";
  state.samPoints = [];
  state.lastSamPt = null;
  state.samGranularity = 0;
  state.brushDirty = false;
  selBoxEl.style.display = "none";
  samOverlayImg.style.display = "none";
  samOverlayImg.src = "";
  brushCtx.clearRect(0, 0, brushCanvas.width, brushCanvas.height);
  renderSamPins();
  updateRegionBadge();
}

btnRegionClear.addEventListener("click", clearRegionSelection);

async function preEmbedSam() {
  if (!state.editSource) return;
  if (state.samEmbeddedFor === state.editSource.filename) return;
  updateModeHint(t("hintSamLoading"));
  try {
    const r = await fetch("/api/sam/embed", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ filename: state.editSource.filename }),
    });
    if (r.ok) state.samEmbeddedFor = state.editSource.filename;
  } catch {}
  updateModeHint();
}

function setSelectMode(mode) {
  const prev = state.selectMode;
  state.selectMode = mode;
  document.querySelectorAll("#select-mode-group .mode-btn").forEach((b) =>
    b.classList.toggle("active", b.dataset.mode === mode)
  );
  editSingleWrap.classList.toggle("mode-box", mode === "box");
  editSingleWrap.classList.toggle("mode-sam", mode === "sam");
  editSingleWrap.classList.toggle("mode-brush", mode === "brush");
  brushToolsEl.classList.toggle("show", mode === "brush");
  document.getElementById("text-tools").classList.toggle("show", mode === "text");

  if (mode !== "view" && state.editSource) {
    document.getElementById("compare-wrap").style.display = "none";
    editSingleWrap.style.display = "flex";
  }
  if (mode === "sam" && state.editSource) {
    brushCanvas.style.display = "none";
    preEmbedSam();
  } else if (mode === "brush" && state.editSource) {
    brushCanvas.style.display = "block";
    selBoxEl.style.display = "none";
    initBrushCanvas(prev === "sam" && state.samPoints.length > 0 && !state.brushDirty);
  } else if (mode === "box" || mode === "text") {
    brushCanvas.style.display = "none";
    if (mode === "text" && state.editSource && state.textLayers.length === 0) {
      addTextLayer();
    }
  }
  renderTextLayers();
  renderSamPins();
  updateModeHint();
}

document.querySelectorAll("#select-mode-group .mode-btn").forEach((b) =>
  b.addEventListener("click", () => setSelectMode(b.dataset.mode))
);

document.querySelectorAll("#brush-kind-group .mode-btn").forEach((b) => {
  b.addEventListener("click", () => {
    document.querySelectorAll("#brush-kind-group .mode-btn").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    state.brushKind = b.dataset.bkind;
  });
});

const brushSizeInput = document.getElementById("brush-size");
const brushSizeVal = document.getElementById("brush-size-val");
brushSizeInput.addEventListener("input", () => {
  state.brushSize = Number(brushSizeInput.value);
  brushSizeVal.textContent = `${state.brushSize}px`;
});

function getNormCoords(e) {
  const rect = editSingleImg.getBoundingClientRect();
  if (!rect.width || !rect.height) return null;
  const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
  return { x, y };
}

function paintBrushAt(pt, isStart = false) {
  if (!brushCanvas.width) initBrushCanvas(false);
  const cx = pt.x * brushCanvas.width;
  const cy = pt.y * brushCanvas.height;
  const radius = (state.brushSize / 2) * (brushCanvas.width / Math.max(200, editSingleImg.clientWidth));
  brushCtx.save();
  brushCtx.lineCap = "round";
  brushCtx.lineJoin = "round";
  brushCtx.lineWidth = radius * 2;
  if (state.brushKind === "erase") {
    brushCtx.globalCompositeOperation = "destination-out";
    brushCtx.strokeStyle = "rgba(0,0,0,1)";
    brushCtx.fillStyle = "rgba(0,0,0,1)";
  } else {
    brushCtx.globalCompositeOperation = "source-over";
    brushCtx.strokeStyle = "rgba(20, 220, 200, 0.48)";
    brushCtx.fillStyle = "rgba(20, 220, 200, 0.48)";
  }
  if (isStart || !lastBrushPt) {
    brushCtx.beginPath();
    brushCtx.arc(cx, cy, radius, 0, Math.PI * 2);
    brushCtx.fill();
  } else {
    brushCtx.beginPath();
    brushCtx.moveTo(lastBrushPt.cx, lastBrushPt.cy);
    brushCtx.lineTo(cx, cy);
    brushCtx.stroke();
  }
  brushCtx.restore();
  lastBrushPt = { cx, cy };
  state.brushDirty = true;
  state.selectedKind = "brush";
  updateRegionBadge();
}

let boxDrawing = false;
let boxStart = null;
let brushDrawing = false;
let lastBrushPt = null;

editSingleWrap.addEventListener("pointerdown", (e) => {
  if (e.shiftKey || !state.editSource) return;
  if (e.button === 0 && state.selectMode === "box") {
    const pt = getNormCoords(e);
    if (!pt) return;
    e.preventDefault();
    boxDrawing = true;
    boxStart = pt;
    samOverlayImg.style.display = "none";
    state.selectedMask = "";
    state.samPoints = [];
    state.brushDirty = false;
    renderSamPins();
    editSingleWrap.setPointerCapture(e.pointerId);
    renderSelBox([pt.x, pt.y, pt.x + 0.005, pt.y + 0.005], false);
  } else if (e.button === 0 && state.selectMode === "brush") {
    const pt = getNormCoords(e);
    if (!pt) return;
    e.preventDefault();
    brushDrawing = true;
    lastBrushPt = null;
    editSingleWrap.setPointerCapture(e.pointerId);
    paintBrushAt(pt, true);
  }
});

editSingleWrap.addEventListener("pointermove", (e) => {
  if (boxDrawing && boxStart) {
    const pt = getNormCoords(e);
    if (!pt) return;
    renderSelBox([Math.min(boxStart.x, pt.x), Math.min(boxStart.y, pt.y), Math.max(boxStart.x, pt.x), Math.max(boxStart.y, pt.y)], false);
    return;
  }
  if (brushDrawing) {
    const pt = getNormCoords(e);
    if (pt) paintBrushAt(pt, false);
    return;
  }
  // SAM Hover preview ONLY when no points are locked yet
  if (state.selectMode === "sam" && state.editSource && state.samPoints.length === 0 && state.samEmbeddedFor === state.editSource.filename) {
    const pt = getNormCoords(e);
    if (pt) triggerSamHover(pt.x, pt.y);
  }
});

editSingleWrap.addEventListener("pointerup", (e) => {
  if (boxDrawing && boxStart) {
    boxDrawing = false;
    const pt = getNormCoords(e);
    if (pt) {
      const x1 = Math.min(boxStart.x, pt.x);
      const y1 = Math.min(boxStart.y, pt.y);
      const x2 = Math.max(boxStart.x, pt.x);
      const y2 = Math.max(boxStart.y, pt.y);
      if (x2 - x1 > 0.015 && y2 - y1 > 0.015) {
        state.selectedBbox = [Number(x1.toFixed(4)), Number(y1.toFixed(4)), Number(x2.toFixed(4)), Number(y2.toFixed(4))];
        state.selectedKind = "box";
        state.selectedMask = "";
        renderSelBox(state.selectedBbox, false);
        updateRegionBadge();
      } else {
        clearRegionSelection();
      }
    }
    boxStart = null;
  }
  if (brushDrawing) {
    brushDrawing = false;
    lastBrushPt = null;
  }
});

editSingleWrap.addEventListener("pointerleave", () => {
  if (state.selectMode === "sam" && state.samPoints.length === 0) {
    selBoxEl.style.display = "none";
    samOverlayImg.style.display = "none";
  }
});

let samInFlight = false;
let samLastTime = 0;
async function triggerSamHover(nx, ny) {
  const now = Date.now();
  if (samInFlight || now - samLastTime < 220) return;
  samInFlight = true;
  samLastTime = now;
  try {
    const r = await fetch("/api/sam/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ filename: state.editSource.filename, points: [{ x: nx, y: ny, label: 1 }], save_mask: false, granularity: 0 }),
    });
    const d = await r.json();
    if (r.ok && d.found && state.selectMode === "sam" && state.samPoints.length === 0) {
      samOverlayImg.src = d.overlay_url;
      samOverlayImg.style.display = "block";
      renderSelBox(d.bbox, true);
    }
  } catch {}
  finally {
    samInFlight = false;
  }
}

async function runSamFromPoints() {
  if (!state.editSource || !state.samPoints.length) {
    clearRegionSelection();
    return;
  }
  renderSamPins();
  updateModeHint(t("hintSamLoading"));
  try {
    const r = await fetch("/api/sam/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        filename: state.editSource.filename,
        points: state.samPoints,
        save_mask: true,
        granularity: state.samGranularity,
      }),
    });
    const d = await r.json();
    if (r.ok && d.found) {
      state.samEmbeddedFor = state.editSource.filename;
      state.selectedBbox = d.bbox;
      state.selectedMask = d.mask_filename;
      state.selectedKind = "sam";
      state.brushDirty = false;
      samOverlayImg.src = d.overlay_url;
      samOverlayImg.style.display = "block";
      renderSelBox(d.bbox, false);
      updateRegionBadge();
    }
  } catch (err) {
    showToast("SAM Error: " + err.message);
  } finally {
    updateModeHint();
  }
}

// Left-click = +Include point, Right-click = -Exclude point in SAM mode!
editSingleWrap.addEventListener("click", (e) => {
  if (state.selectMode !== "sam" || !state.editSource || e.shiftKey) return;
  const pt = getNormCoords(e);
  if (!pt) return;
  state.samPoints.push({ x: Number(pt.x.toFixed(4)), y: Number(pt.y.toFixed(4)), label: 1 });
  runSamFromPoints();
});

editSingleWrap.addEventListener("contextmenu", (e) => {
  if (state.selectMode !== "sam" || !state.editSource) return;
  e.preventDefault();
  e.stopPropagation();
  const pt = getNormCoords(e);
  if (!pt) return;
  state.samPoints.push({ x: Number(pt.x.toFixed(4)), y: Number(pt.y.toFixed(4)), label: 0 });
  runSamFromPoints();
});

btnSamUndo.addEventListener("click", () => {
  if (!state.samPoints.length) return;
  state.samPoints.pop();
  runSamFromPoints();
});

// ==========================================
// Canva-Style Live Text Layers
// ==========================================
const textLayerHost = document.getElementById("text-layer-host");
const textFontEl = document.getElementById("text-font");
const textSizeEl = document.getElementById("text-size");
const textColorEl = document.getElementById("text-color");
const btnTextBold = document.getElementById("btn-text-bold");
const btnTextShadow = document.getElementById("btn-text-shadow");

function getSelectedTextLayer() {
  return state.textLayers.find((l) => l.id === state.selectedTextId) || null;
}

function syncTextControls() {
  const layer = getSelectedTextLayer();
  if (!layer) return;
  textFontEl.value = layer.font;
  textSizeEl.value = Math.round(layer.size);
  textColorEl.value = layer.color;
  btnTextBold.style.borderColor = layer.bold ? "#14b8a6" : "";
  btnTextShadow.style.borderColor = layer.shadow ? "#14b8a6" : "";
}

function addTextLayer() {
  if (!state.editSource) return showToast(t("toastNeedSrc"));
  const id = "tl_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
  const offset = (state.textLayers.length % 4) * 0.08;
  const layer = {
    id,
    text: t("defaultText"),
    x: 0.12,
    y: Math.min(0.82, 0.72 - offset),
    size: Math.max(48, Math.round((state.editSource.width || 1000) * 0.065)),
    font: textFontEl.value,
    color: textColorEl.value || "#ffffff",
    bold: true,
    shadow: true,
  };
  state.textLayers.push(layer);
  state.selectedTextId = id;
  syncTextControls();
  renderTextLayers();
}

function renderTextLayers() {
  if (!textLayerHost) return;
  const imgW = state.editSource?.width || editSingleImg.naturalWidth || 1000;
  const dispW = editSingleImg.clientWidth || 500;
  const scaleRatio = dispW / imgW;

  textLayerHost.innerHTML = "";
  state.textLayers.forEach((layer) => {
    const div = document.createElement("div");
    div.className = "text-layer" + (layer.id === state.selectedTextId && state.selectMode === "text" ? " selected" : "");
    div.dataset.id = layer.id;
    div.style.left = `${layer.x * 100}%`;
    div.style.top = `${layer.y * 100}%`;
    div.style.fontFamily = layer.font;
    div.style.fontSize = `${Math.max(10, layer.size * scaleRatio)}px`;
    div.style.color = layer.color;
    div.style.fontWeight = layer.bold ? "800" : "400";
    div.style.textShadow = layer.shadow ? "0 3px 14px rgba(0,0,0,0.65)" : "none";

    const span = document.createElement("span");
    span.className = "tl-content";
    span.textContent = layer.text;
    div.appendChild(span);

    ["tl", "tr", "bl", "br"].forEach((pos) => {
      const h = document.createElement("span");
      h.className = `tl-handle ${pos}`;
      h.dataset.handle = pos;
      div.appendChild(h);
    });
    const dim = document.createElement("span");
    dim.className = "tl-dim";
    div.appendChild(dim);

    textLayerHost.appendChild(div);

    // Real pixel W x H badge (just like Canva/Figma)
    const r = div.getBoundingClientRect();
    const realW = Math.round(r.width / Math.max(0.05, scaleRatio));
    const realH = Math.round(r.height / Math.max(0.05, scaleRatio));
    dim.textContent = `${realW} × ${realH}`;

    // Drag to move or drag BR handle to resize
    div.addEventListener("pointerdown", (e) => {
      if (div.classList.contains("editing")) return;
      e.stopPropagation();
      state.selectedTextId = layer.id;
      if (state.selectMode !== "text") setSelectMode("text");
      syncTextControls();

      const imgRect = editSingleImg.getBoundingClientRect();
      if (!imgRect.width || !imgRect.height) return;

      // Resize from bottom-right corner (zoom-aware)
      if (e.target.dataset?.handle === "br") {
        e.preventDefault();
        const startX = e.clientX;
        const startSize = layer.size;
        const effScale = imgRect.width / Math.max(1, imgW);
        const onMove = (ev) => {
          const dx = ev.clientX - startX;
          layer.size = Math.max(14, Math.min(280, Math.round(startSize + dx / Math.max(0.15, effScale) * 0.35)));
          textSizeEl.value = layer.size;
          renderTextLayers();
        };
        const onUp = () => {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
        };
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
        return;
      }

      // Move layer
      const startX = e.clientX;
      const startY = e.clientY;
      const origX = layer.x;
      const origY = layer.y;
      let moved = false;
      const onMove = (ev) => {
        const dx = (ev.clientX - startX) / imgRect.width;
        const dy = (ev.clientY - startY) / imgRect.height;
        if (Math.abs(dx) > 0.002 || Math.abs(dy) > 0.002) moved = true;
        layer.x = Math.max(-0.1, Math.min(0.95, origX + dx));
        layer.y = Math.max(-0.05, Math.min(0.95, origY + dy));
        div.style.left = `${layer.x * 100}%`;
        div.style.top = `${layer.y * 100}%`;
      };
      const onUp = () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        if (moved) renderTextLayers();
        else renderTextLayers();
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    });

    // Double-click to edit inline right on the image!
    div.addEventListener("dblclick", (e) => {
      e.stopPropagation();
      div.classList.add("editing");
      span.contentEditable = "true";
      span.focus();
      const range = document.createRange();
      range.selectNodeContents(span);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);

      const finish = () => {
        span.contentEditable = "false";
        div.classList.remove("editing");
        layer.text = span.innerText.trim() || "Text";
        renderTextLayers();
      };
      span.addEventListener("blur", finish, { once: true });
      span.addEventListener("keydown", (ev) => {
        if (ev.key === "Escape") {
          ev.preventDefault();
          span.blur();
        }
      });
    });
  });
}

document.getElementById("btn-text-add").addEventListener("click", addTextLayer);
textFontEl.addEventListener("change", () => {
  const l = getSelectedTextLayer();
  if (l) { l.font = textFontEl.value; renderTextLayers(); }
});
textSizeEl.addEventListener("input", () => {
  const l = getSelectedTextLayer();
  if (l) { l.size = Math.max(14, Math.min(280, Number(textSizeEl.value) || 48)); renderTextLayers(); }
});
textColorEl.addEventListener("input", () => {
  const l = getSelectedTextLayer();
  if (l) { l.color = textColorEl.value; renderTextLayers(); }
});
btnTextBold.addEventListener("click", () => {
  const l = getSelectedTextLayer();
  if (l) { l.bold = !l.bold; syncTextControls(); renderTextLayers(); }
});
btnTextShadow.addEventListener("click", () => {
  const l = getSelectedTextLayer();
  if (l) { l.shadow = !l.shadow; syncTextControls(); renderTextLayers(); }
});
document.getElementById("btn-text-del").addEventListener("click", () => {
  if (!state.selectedTextId) return;
  state.textLayers = state.textLayers.filter((l) => l.id !== state.selectedTextId);
  state.selectedTextId = state.textLayers[state.textLayers.length - 1]?.id || null;
  syncTextControls();
  renderTextLayers();
});

// Deselect text layer when clicking bare image in text mode
editSingleImg.addEventListener("click", () => {
  if (state.selectMode === "text") {
    state.selectedTextId = null;
    renderTextLayers();
  }
});

// Resize listener keeps preview text sizes accurate
window.addEventListener("resize", () => {
  if (state.textLayers.length) renderTextLayers();
});
editSingleImg.addEventListener("load", () => {
  if (state.textLayers.length) renderTextLayers();
});

// Keyboard shortcuts: Delete selected text layer, Escape to deselect / close lightbox
window.addEventListener("keydown", (e) => {
  const tag = (document.activeElement?.tagName || "").toLowerCase();
  const isTyping = tag === "input" || tag === "textarea" || document.activeElement?.isContentEditable;
  if (e.key === "Escape") {
    if (lightbox.classList.contains("show")) {
      lightbox.classList.remove("show");
      return;
    }
    if (!isTyping && state.selectedTextId) {
      state.selectedTextId = null;
      renderTextLayers();
    }
  } else if ((e.key === "Delete" || e.key === "Backspace") && !isTyping && state.selectMode === "text" && state.selectedTextId) {
    e.preventDefault();
    state.textLayers = state.textLayers.filter((l) => l.id !== state.selectedTextId);
    state.selectedTextId = state.textLayers[state.textLayers.length - 1]?.id || null;
    syncTextControls();
    renderTextLayers();
  }
});

// Flatten full-resolution source image + all live text layers -> Save PNG
document.getElementById("btn-text-export").addEventListener("click", async () => {
  if (!state.editSource) return showToast(t("toastNeedSrc"));
  if (!state.textLayers.length) return showToast(t("hintText"));
  const btn = document.getElementById("btn-text-export");
  btn.disabled = true;
  try {
    const img = new Image();
    img.crossOrigin = "anonymous";
    await new Promise((res, rej) => {
      img.onload = res;
      img.onerror = rej;
      img.src = state.editSource.url + "&t=" + Date.now();
    });
    const W = img.naturalWidth;
    const H = img.naturalHeight;
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const ctx = c.getContext("2d");
    ctx.drawImage(img, 0, 0, W, H);

    state.textLayers.forEach((layer) => {
      ctx.save();
      ctx.font = `${layer.bold ? "800" : "400"} ${layer.size}px ${layer.font}`;
      ctx.fillStyle = layer.color;
      ctx.textBaseline = "top";
      if (layer.shadow) {
        ctx.shadowColor = "rgba(0,0,0,0.65)";
        ctx.shadowBlur = Math.max(8, layer.size * 0.22);
        ctx.shadowOffsetY = Math.max(2, layer.size * 0.05);
      }
      const x = layer.x * W + 8;
      const y = layer.y * H + 4;
      const lines = String(layer.text || "").split("\n");
      lines.forEach((line, i) => {
        ctx.fillText(line, x, y + i * layer.size * 1.15);
      });
      ctx.restore();
    });

    const dataUrl = c.toDataURL("image/png");
    const r = await fetch("/api/save-composite", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data_url: dataUrl }),
    });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || "Save failed");
    showToast(t("toastTextSaved"));
    loadGallery();
    window.location.href = d.download_url;
  } catch (err) {
    showToast("Error: " + err.message);
  } finally {
    btn.disabled = false;
  }
});

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
lightbox.addEventListener("click", () => lightbox.classList.remove("show"));
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") lightbox.classList.remove("show");
});

// Gallery
document.querySelectorAll("#gallery-filter .filter-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#gallery-filter .filter-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.galleryFilter = btn.dataset.filter;
    loadGallery();
  });
});

async function loadGallery() {
  try {
    const r = await fetch(`/api/gallery?filter=${encodeURIComponent(state.galleryFilter)}`);
    const d = await r.json();
    const items = d.items || [];
    document.getElementById("gallery-count").textContent = `(${items.length})`;

    const grid = document.getElementById("gallery-grid");
    if (!items.length) {
      grid.innerHTML = `<p style="color:var(--muted);">${t("galleryEmpty")}</p>`;
      return;
    }

    if (!state.lastGenerated && items.length) {
      const latest = items[0];
      state.lastGenerated = latest;
      document.getElementById("gen-empty").style.display = "none";
      document.getElementById("gen-preview-wrap").style.display = "flex";
      document.getElementById("gen-preview-img").src = latest.url;
      document.getElementById("gen-meta-title").textContent = latest.filename;
      document.getElementById("gen-meta-sub").textContent = `${latest.width} × ${latest.height} · ${latest.size_mb} MB`;
      document.getElementById("btn-gen-save").disabled = false;
      document.getElementById("btn-gen-to-edit").disabled = false;
      const genToVidBtn = document.getElementById("btn-gen-to-video");
    if (genToVidBtn) genToVidBtn.disabled = false;
    }

    grid.innerHTML = items
      .map((it) => {
        const safeName = escapeHtml(it.filename);
        const safeUrl = escapeHtml(it.url);
        const safeTag = escapeHtml(it.res_tag);
        return `
      <div class="g-card">
        <span class="g-tag">${safeTag}</span>
        <img src="${safeUrl}" loading="lazy" alt="${safeName}" class="g-zoom-img" data-url="${safeUrl}" />
        <div class="g-card-body">
          <div class="g-card-title" title="${safeName}">${safeName}</div>
          <div class="g-card-meta">${it.width}×${it.height} · ${it.size_mb} MB</div>
          <div class="g-card-actions">
            <button class="btn-accent-outline g-edit-btn" data-name="${safeName}">${t("cardEdit")}</button>
            <button class="btn-secondary g-save-btn" data-url="${safeUrl}">${t("cardSave")}</button>
            <button class="btn-secondary g-del-btn" data-name="${safeName}" title="Delete"><svg class="ico ico-sm" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg></button>
          </div>
        </div>
      </div>`;
      })
      .join("");

    grid.querySelectorAll(".g-zoom-img").forEach((im) => {
      im.addEventListener("click", () => {
        lightboxImg.src = im.dataset.url;
        lightbox.classList.add("show");
      });
    });
    grid.querySelectorAll(".g-edit-btn").forEach((b) => {
      b.addEventListener("click", async () => {
        await loadOutputIntoEdit(b.dataset.name, true);
        switchTab("edit");
      });
    });
    grid.querySelectorAll(".g-save-btn").forEach((b) => {
      b.addEventListener("click", () => {
        window.location.href = b.dataset.url + "&download=1";
      });
    });
    grid.querySelectorAll(".g-del-btn").forEach((b) => {
      b.addEventListener("click", async () => {
        const res = await fetch(`/api/image?name=${encodeURIComponent(b.dataset.name)}`, { method: "DELETE" });
        if (res.ok) {
          showToast(t("toastDeleted"));
          loadGallery();
        }
      });
    });
  } catch (e) {
    showToast("Error: " + e.message);
  }
}

document.getElementById("btn-gallery-refresh").addEventListener("click", loadGallery);
document.getElementById("btn-open-folder").addEventListener("click", () => {
  fetch("/api/open-folder", { method: "POST" });
});

// ==========================================
// VIDEO TAB (MiniMax-H3 Ref2VA Image -> Video + Audio)
// ==========================================
function setVideoSourceUI(info) {
  state.videoSource = info;
  const thumb = document.getElementById("vid-thumb");
  thumb.src = info.url + "&t=" + Date.now();
  thumb.style.display = "block";
  document.getElementById("vid-src-name").textContent = info.filename;
  document.getElementById("vid-src-sub").textContent = `${info.width || ""} × ${info.height || ""}`;
}

async function loadOutputIntoVideo(filename) {
  const r = await fetch("/api/use-output-for-edit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ filename }),
  });
  const d = await r.json();
  if (!r.ok) return showToast("Error: " + (d.error || "failed"));
  setVideoSourceUI(d);
}

const vidDrop = document.getElementById("vid-dropzone");
const vidFileInput = document.getElementById("vid-file-input");
vidDrop.addEventListener("click", () => vidFileInput.click());
vidDrop.addEventListener("dragover", (e) => { e.preventDefault(); vidDrop.classList.add("dragover"); });
vidDrop.addEventListener("dragleave", () => vidDrop.classList.remove("dragover"));
vidDrop.addEventListener("drop", async (e) => {
  e.preventDefault();
  vidDrop.classList.remove("dragover");
  const f = e.dataTransfer?.files?.[0];
  if (f) await uploadVideoImageFile(f);
});
vidFileInput.addEventListener("change", async () => {
  if (vidFileInput.files?.[0]) await uploadVideoImageFile(vidFileInput.files[0]);
  vidFileInput.value = "";
});

async function uploadVideoImageFile(file) {
  const reader = new FileReader();
  const dataUrl = await new Promise((res, rej) => {
    reader.onload = () => res(reader.result);
    reader.onerror = rej;
    reader.readAsDataURL(file);
  });
  const r = await fetch("/api/upload-image", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ filename: file.name || "video_src.png", data_url: dataUrl }),
  });
  const d = await r.json();
  if (!r.ok) return showToast("Error: " + (d.error || "upload failed"));
  setVideoSourceUI(d);
}

document.querySelectorAll("#vid-preset-group .pill").forEach((p) => {
  p.addEventListener("click", () => {
    document.querySelectorAll("#vid-preset-group .pill").forEach((x) => x.classList.remove("active"));
    p.classList.add("active");
    state.vidPreset = p.dataset.val;
  });
});
document.querySelectorAll("#vid-dur-group .pill").forEach((p) => {
  p.addEventListener("click", () => {
    document.querySelectorAll("#vid-dur-group .pill").forEach((x) => x.classList.remove("active"));
    p.classList.add("active");
    state.vidDuration = Number(p.dataset.val);
  });
});
document.querySelectorAll("#vid-res-group .pill").forEach((p) => {
  p.addEventListener("click", () => {
    document.querySelectorAll("#vid-res-group .pill").forEach((x) => x.classList.remove("active"));
    p.classList.add("active");
    state.vidRes = p.dataset.val;
  });
});
document.getElementById("vid-seed-clear").addEventListener("click", () => {
  document.getElementById("vid-seed").value = "";
});
document.getElementById("btn-vid-cancel").addEventListener("click", async () => {
  state.cancelRequested = true;
  await fetch("/api/interrupt", { method: "POST" }).catch(() => {});
});
document.getElementById("btn-vid-save").addEventListener("click", () => {
  if (state.videoResult) window.location.href = state.videoResult.download_url;
});

const vidVoiceRow = document.getElementById("vid-voice-row");
const vidVoiceInput = document.getElementById("vid-voice-input");
const vidVoiceLabel = document.getElementById("vid-voice-label");
const btnVoiceClear = document.getElementById("btn-voice-clear");

vidVoiceRow.addEventListener("click", (e) => {
  if (e.target.closest("#btn-voice-clear")) return;
  vidVoiceInput.click();
});
btnVoiceClear.addEventListener("click", (e) => {
  e.stopPropagation();
  state.videoVoice = null;
  vidVoiceLabel.textContent = "+ 3초 음색 참조 추가 (WAV · MP3 · MP4 자동 추출)";
  btnVoiceClear.style.display = "none";
});
vidVoiceInput.addEventListener("change", async () => {
  const f = vidVoiceInput.files?.[0];
  vidVoiceInput.value = "";
  if (!f) return;
  vidVoiceLabel.textContent = "3초 음색 추출 중...";
  try {
    const reader = new FileReader();
    const dataUrl = await new Promise((res, rej) => {
      reader.onload = () => res(reader.result);
      reader.onerror = rej;
      reader.readAsDataURL(f);
    });
    const r = await fetch("/api/upload-voice", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ filename: f.name, data_url: dataUrl }),
    });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || "Voice upload failed");
    state.videoVoice = d;
    vidVoiceLabel.textContent = `음색 적용됨 (3초): ${d.label}`;
    btnVoiceClear.style.display = "inline-flex";
    showToast("3초 음색 WAV 자동 추출 완료!");
  } catch (err) {
    state.videoVoice = null;
    vidVoiceLabel.textContent = "+ 3초 음색 참조 추가 (WAV · MP3 · MP4 자동 추출)";
    showToast("Error: " + err.message);
  }
});

document.getElementById("btn-video-generate").addEventListener("click", async () => {
  if (state.busy) return;
  if (!state.videoSource) return showToast(t("toastNeedSrc"));

  state.busy = true;
  const btn = document.getElementById("btn-video-generate");
  const loading = document.getElementById("vid-loading");
  const timerEl = document.getElementById("vid-loading-timer");
  btn.disabled = true;
  loading.classList.add("show");

  try {
    const r = await fetch("/api/video-generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        input_filename: state.videoSource.filename,
        voice_filename: state.videoVoice ? state.videoVoice.filename : "",
        prompt: document.getElementById("vid-prompt").value.trim(),
        dialogue: document.getElementById("vid-dialogue").value.trim(),
        duration: state.vidDuration,
        resolution: state.vidRes,
        preset: state.vidPreset,
        clean_vlog: state.vidCleanVlog,
        seed: document.getElementById("vid-seed").value.trim(),
      }),
    });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || "Video request failed");

    const { videos, elapsed, cancelled } = await pollJob(d.prompt_id, (sec) => {
      timerEl.textContent = `${sec}s · ${d.width}×${d.height} · ${d.frames}f`;
    });
    if (cancelled) return;
    if (!videos || !videos.length) throw new Error("No output video");

    const vid = videos[0];
    state.videoResult = vid;
    document.getElementById("vid-empty").style.display = "none";
    const player = document.getElementById("vid-player");
    player.src = vid.url + "&t=" + Date.now();
    player.style.display = "block";
    player.play().catch(() => {});
    document.getElementById("vid-meta-title").textContent = vid.filename;
    document.getElementById("vid-meta-sub").textContent = `${d.width} × ${d.height} · ${d.frames}f · ${elapsed}s`;
    document.getElementById("btn-vid-save").disabled = false;
    showToast(`MP4 완료 (${elapsed}s)`);
  } catch (err) {
    showToast("Error: " + err.message);
  } finally {
    state.busy = false;
    btn.disabled = false;
    loading.classList.remove("show");
  }
});

applyLanguage(state.lang);
checkStatus();
setInterval(checkStatus, 10000);
loadSetupStatus();
loadGallery();
