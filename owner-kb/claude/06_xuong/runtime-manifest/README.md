# runtime-manifest — cần cài gì để chạy lại xưởng

Bộ não KHÔNG mang theo phần mềm nặng (~42 GB, cài lại được). Thư mục này ghi lại chính xác phiên bản để cài lại. Sinh bởi [`_cong-cu/runtime-manifest.ps1`](../../_cong-cu/runtime-manifest.ps1) (chỉ đọc).

| File | Nội dung |
|---|---|
| [versions.txt](versions.txt) | Windows, Node, npm, ffmpeg, capcut-cli, uv, Blender, CapCut, After Effects |
| `pip-*.txt` | `uv pip freeze` từng môi trường Python: python-chinh (librosa, mcp-for-blender, torch CPU, demucs, opencv), python-tts (VieNeu-TTS), venv-vision (SAM 2.1, MediaPipe, PySceneDetect, onnxruntime-directml, beat_this, stable-ts), venv-da3 (Depth Anything 3). `pip-venv-depth.txt` rỗng: uv không đọc được gói của venv này. |
| `npm-*.txt` | Gói npm top-level của xưởng `viet-motion`, `xuong-thu`, thư mục ngoài |
| [models.csv](models.csv) | Model AI và dung lượng (không copy) |
| [models-viet-motion-tools.csv](models-viet-motion-tools.csv) | whisper.cpp + cache Hugging Face trong `.tools` của xưởng |
| [repos.csv](repos.csv) | 16 repo GitHub đã tải về để đọc (không chạy) |

## Nguồn model (theo `setup\CLAUDE\README.md`)
- **SAM 2.1** hiera-small / base-plus — Hugging Face `facebook/sam2.1-*` (Apache-2.0)
- **RVM** (Robust Video Matting) ONNX mobilenetv3 / resnet50 — GitHub release PeterL1n (code GPL-3.0)
- **MediaPipe** face_landmarker.task — Google (Apache-2.0)
- **PhoWhisper-large** — Hugging Face `vinai/PhoWhisper-large` (BSD-3), đã đổi sang safetensors 5,9 GB
- **Whisper large-v3-turbo** (.pt) — OpenAI
- **Depth Anything 3** — chỉ dùng weights DA3-SMALL/BASE (Apache)
- **VieNeu-TTS** 3.8.4 (Apache-2.0), model ~1 GB trong cache Hugging Face

## Lưu ý máy Windows của Việt
- Smart App Control chặn PyTorch CUDA → model torch chạy CPU; GPU chỉ qua ONNX Runtime DirectML.
- Mọi thứ cài nằm trong một thư mục riêng (`G:\Duc Viet\setup\CLAUDE`, nạp bằng `env.ps1`). Bản copy: [`06_xuong/setup-claude/env.ps1`](../setup-claude/env.ps1).
- Remotion: mọi gói `remotion` / `@remotion/*` phải cùng một version.
