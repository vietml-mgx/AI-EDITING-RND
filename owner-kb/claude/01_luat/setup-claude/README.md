# G:\Duc Viet\setup\CLAUDE — mọi thứ Claude cài (Việt chốt 2026-11-10)

Mọi phần mềm, thư viện, cache Claude cài đều nằm trong thư mục này. Xoá thư mục = gỡ sạch.
Ngưỡng an toàn ổ cứng: G còn ≥ 25 GB, C còn ≥ 15 GB (hàm `Check-Space` trong `env.ps1`).

| Thư mục | Là gì | Nguồn |
|---|---|---|
| `env.ps1` | Nạp môi trường cô lập (uv, cache, Python). Dùng: `. "G:\Duc Viet\setup\CLAUDE\env.ps1"` | Claude viết |
| `tools\uv` | uv 0.13.7 (quản lý Python) | github.com/astral-sh/uv (bản chính thức) |
| `tools\python` | CPython 3.12.16 portable + librosa 1.0, mcp-for-blender 2.2.7 | uv / PyPI |
| `tools\python-tts` | CPython 3.12 riêng cho giọng đọc: VieNeu-TTS 3.8.4 (CPU/ONNX, Apache-2.0) + vietnormalizer. Model ở `cache\hf` (~1 GB). Script `scripts\tts_vieneu.py` | uv / PyPI / Hugging Face (2026-11-11) |
| (trong `tools\python`) | + torch 2.15 CPU + demucs 4.1 (tách giọng hát khỏi nhạc), opencv | PyPI (2026-11-11) |
| `scripts\` | `nhip.py` (beat/năng lượng) · `soat_chuyen_dong.py` (đo chuyển động) · `tts_vieneu.py` · `do_vien_logo.py` · `blender_brand_x.py` · `blender_x_logo.py` | Claude viết |
| `tools\blender` | Blender 5.3.0 portable (có chữ ký số hợp lệ). Cấu hình + addon trong `tools\blender\portable` | download.blender.org |
| `repos\` | Mã nguồn các repo trong video "10 GitHub Repos to 10x Your AI Motion Graphics" (chỉ để đọc, không chạy) | GitHub (zip) |
| `xuong-thu\` | Bản copy xưởng viet-motion để thử gói npm mới (xưởng chính không bị đụng) | copy từ xưởng chính |
| `notes\` | Bản chắt kiến thức từng repo | Claude viết |
| `cache\` | cache uv / npm / numba / Hugging Face | tự sinh |
| `venv-vision\` | (2026-11-12, Việt duyệt gói A) torch 2.15 CPU + SAM 2.1 (repos\facebookresearch__sam2, Apache) + MediaPipe 1.2.3 (Apache) + PySceneDetect 0.7.3 (BSD-3) + onnxruntime-directml 1.24.4 (MIT, GPU qua DirectML) + beat_this (repos\CPJKU__beat_this, MIT) + stable-ts 2.19.1 (MIT) + transformers 4.57 | PyPI / GitHub zip / pytorch.org CPU |
| `venv-da3\` | (2026-11-12) torch CPU + Depth Anything 3 core (repos\ByteDance-Seed__Depth-Anything-3; chỉ dùng weights DA3-SMALL/BASE = Apache) | PyPI / GitHub zip |
| `models\` | sam2 (HF facebook/sam2.1-hiera-small, base-plus) · rvm ONNX (GitHub release PeterL1n, GPL-3.0 code) · mediapipe face_landmarker.task (Google, Apache) · phowhisper-large (HF vinai, BSD-3, đổi sang safetensors 5.9 GB) | HF / GitHub / Google storage |
| `scripts\` (thêm 12/11) | `mp_head_pose.py` · `sam2_video.py` · `rvm_onnx.py` · `matte_combine.py` · `beat_this_run.py` · `phowhisper_words.py` · `da3_plane.py` · `test_*.py` (dựng 5 đoạn test) | Claude viết |
| `xuong-thu` (thêm 12/11) | npm `troika-three-text` 0.53.1 (MIT) · `scripts\lab_render.mjs` · `src\lab\test12\` | npm |

**Cách dùng + kết quả test:** skill `viet-moi-lung` file `cong-cu-ai-local.md`. **Smart App Control chặn PyTorch CUDA** → mọi model torch chạy CPU; GPU chỉ qua ONNX Runtime DirectML.

## Blender MCP
- Đăng ký ở `G:\Duc Viet\CLAUDE CODE\viet-motion\.mcp.json` (chỉ có hiệu lực khi mở Claude Code trong thư mục đó; lần đầu Claude Code sẽ hỏi Việt có cho bật server "blender" không).
- `DISABLE_TELEMETRY=true` (không gửi dữ liệu dùng), `BLENDER_MCP_SAFE_MODE=1` (chặn script đọc/ghi file lạ, chạy chương trình, truy cập mạng).
- Dùng: mở `tools\blender\blender.exe` → addon tự bật server cổng 9876 → trong Claude Code gõ yêu cầu dựng cảnh 3D.
- Các dịch vụ tạo 3D trả phí (Hyper3D, Tripo, Meshy, Sketchfab…) cần tài khoản/API key → KHÔNG bật.

## Đã gác lại (để Việt tự quyết)
- Xem `notes\_GAC-LAI.md`.
