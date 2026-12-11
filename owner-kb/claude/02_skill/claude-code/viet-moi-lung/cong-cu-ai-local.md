# viet-moi-lung · CÔNG CỤ AI CHẠY MÁY (cài 2026-11-12, Việt duyệt "gói A" trừ MoGe-2)

Báo cáo chọn công cụ: `G:\Duc Viet\setup\CLAUDE\notes\J_cong-cu-90-kkasnoreal.md`. Mọi thứ nằm trong `G:\Duc Viet\setup\CLAUDE`. License đều cho dùng thương mại.

## 0. Luật máy (đọc trước)
- **Smart App Control chặn bản PyTorch CUDA** (`torch_cuda.dll` không ký, log Code Integrity 12/11). Không tắt bảo mật. Có 2 đường chạy:
  - **CPU torch** (`venv-vision`, `venv-da3`): chậm hơn nhưng đủ cho clip 5–15 s.
  - **GPU qua ONNX Runtime DirectML** (`onnxruntime-directml`, DLL Microsoft ký): RVM, BiRefNet (transformers.js).
- `venv-depth` (Video Depth Anything) giờ **không chạy GPU được** vì bị chặn torch CUDA. Cần thì cài torch CPU vào đó.
- **Các thứ khác bị chặn:**
  - `pycolmap` (đã gỡ). DA3 dùng module rỗng thay thế, đã có sẵn trong script.
  - File `.exe` do pip tạo, ví dụ `scenedetect.exe`. Gọi qua Python API thay vì exe.
- Python: `-I` bỏ qua biến `PYTHON*` → mọi script tự `sys.stdout.reconfigure(encoding='utf-8')`.
- **Model trên HF:**
  - Đặt `HF_HUB_OFFLINE=1` khi đã tải xong. Transformers sẽ gọi API discussions của HF và bị 403 nếu repo chỉ có `.bin`.
  - PhoWhisper đã đổi sẵn sang safetensors ở `models\phowhisper-large`.
- Cúp điện từng làm hỏng file PNG đang ghi. Chạy lại thì kiểm bằng `hh_check.py` và xoá file hỏng trước khi `--skip-existing`.

## 1. Môi trường + model
| Thứ | Ở đâu | Ghi chú |
|---|---|---|
| `venv-vision` | `setup\CLAUDE\venv-vision` (CPython 3.12 portable + venv) | torch 2.15 CPU, mediapipe 1.2.3, scenedetect 0.7.3, onnxruntime-directml 1.24.4, sam2 (src `repos\facebookresearch__sam2`, không build CUDA ext), beat_this (src `repos\CPJKU__beat_this`), stable-ts 2.19.1, **transformers < 5 (4.57)** |
| `venv-da3` | `setup\CLAUDE\venv-da3` | torch CPU, numpy < 2, Depth Anything 3 (src `repos\ByteDance-Seed__Depth-Anything-3`, không cài xformers/open3d/gsplat) |
| Model | `setup\CLAUDE\models\` | `sam2\sam2.1_hiera_{small,base_plus}.pt` · `rvm\rvm_{mobilenetv3,resnet50}_fp32.onnx` · `mediapipe\face_landmarker.task` · `phowhisper-large\` (safetensors 5.9 GB) · DA3-SMALL/BASE trong `cache\hf` (Apache; **cấm dùng LARGE/GIANT** vì CC BY-NC) |
| troika-three-text 0.53.1 | npm ở xưởng thử | Chữ SDF 3D uốn trụ trong Remotion `<ThreeCanvas>` |

## 2. Lệnh (script ở `setup\CLAUDE\scripts\`)
| Việc | Lệnh | Tốc độ đo 12/11 |
|---|---|---|
| Head pose 3D từng frame | `venv-vision python -I mp_head_pose.py <jpg dir> <pose.json> 24` → yaw/pitch/roll (đã lọc One-Euro), cx, cy, top_y, chin_y, eye_dist | 361 frame ≈ 13 s (CPU) |
| Mask người liền mạch | `python -I sam2_video.py <dir 00000.jpg…> <out> "x,y;x,y" small` (chấm dương lên đầu + ngực ở frame đầu) | **3.5 s/frame** CPU (8 s footage ≈ 11 phút) |
| Alpha tóc mềm | `python -I rvm_onnx.py <jpg dir> <out> resnet50 0.25` | 192 frame 1664×1248 = **31 s** (GPU DirectML) |
| Gộp lớp người | `python -I matte_combine.py <jpg> <sam2> <rvm> <out p#####.png>` (RVM × cổng SAM2 nới 31 px) | nhanh |
| Beat + phách mạnh | `python -I beat_this_run.py <audio> <beats.json>` (ffmpeg → WAV → module wave) | bài 50 s ≈ vài giây |
| Đo vết cắt | Python API: `scenedetect.detect(path, ContentDetector())` | — |
| Mốc từng từ tiếng Việt | `HF_HUB_OFFLINE=1 python -I phowhisper_words.py <audio> <out.json> --model "G:\Duc Viet\setup\CLAUDE\models\phowhisper-large" [--script "lời đúng"]` | transcribe 15 s ≈ 75 s · align 4 s ≈ 30 s |
| Độ sâu + camera + mặt phẳng | `venv-da3 python -I -W ignore da3_plane.py <jpg dir> <out.json> "x0,y0,x1,y1" "0,60,120,180"` | 4 frame ≈ 36 s CPU |
| Render cảnh test Remotion | xưởng thử: `node scripts/lab_render.mjs <lab> bundle \| stills <Comp> … \| video <Comp> out.mp4` (entry `src/lab/<lab>/entry.tsx`, public = `scratchpad/<lab>/pub`) | 8 s ≈ 22 s |

## 3. Kết quả 5 test (12/11, footage HYBRID1, up Drive "magentX motion", bản HQ ở `xuong-thu\xuat\test_20261112_*`)
1. **Chữ uốn trụ bám đầu** (`src/lab/test12/TestBamDau.tsx`):
   - Vòng chữ troika (`curveRadius = −R`) đặt tại đỉnh đầu theo MediaPipe:
     - bán kính 1.85 × khoảng 2 mắt;
     - nghiêng 13° + 0.55 × pitch;
     - quay theo yaw và roll;
     - cúi đầu thì nâng vòng lên, để chữ nằm trên tóc chứ không xuống mặt.
   - Tách trước/sau bằng **tấm chắn chỉ ghi độ sâu** đặt ở trục vòng:
     - lượt sau dùng `depthFunc: GreaterDepth`, nằm dưới lớp người;
     - lượt trước nằm trên lớp người.
   - Xem từng frame không thấy giật.
2. **Tách nền:** SAM 2.1 + RVM nháy viền ít hơn BiRefNet **~24%** (|Δalpha| 0.052 so với 0.069). Ảnh tĩnh nhìn gần như nhau.
   - SAM2 hay bỏ sót vật cầm tay (điện thoại ở ngực). RVM bắt được, nhưng cổng SAM2 lại cắt bớt bàn phím/tai nghe.
   - Cần giữ vật cầm tay thì thêm chấm SAM2 lên vật.
3. **Cắt theo phách mạnh:** beat_this đo nhạc MV 142.9 BPM, 1 ô nhịp = 1.69 s, đúng nhịp 1.6–2.4 s/cảnh của kkasnoreal.
   - ContentDetector bắt đủ 4/4 vết cắt, lệch ≤1 frame do flash.
   - AdaptiveDetector báo nhầm 1 lần và sót 1 lần. **Dùng ContentDetector.**
4. **Chữ hiện đúng từng từ:**
   - PhoWhisper nghe tiếng Việt rất chuẩn. Chỗ có tiếng Anh ("comment cut") thì nghe thành "chỉ có mình cắt".
   - **Có kịch bản thì luôn dùng `--script` (align)**: ra đúng chữ, mốc sát giọng.
   - So với mốc whisper.cpp cũ: lệch tới 5 frame ở "mà", "nên", "thành". Cần Việt nghe để chốt bên nào đúng.
5. **Chữ trên tường (DA3):**
   - DA3 đo tường gần như song song mặt ảnh (0.2°), camera gần như đứng yên (xoay ≤ 0.64°). Footage HYBRID1 vì vậy không cần track camera.
   - Chữ = màu chữ × độ sáng footage, nên ăn vệt nắng cửa sổ; thêm bóng đổ chữ khối; bị tay che bằng lớp người.
   - Chữ trắng trên mảng tường sáng bị chìm → phải có bóng đổ.

## 4. Lỗi đã gặp → sửa
| Lỗi | Sửa |
|---|---|
| troika treo `delayRender` | (1) nạp từng font lần lượt bằng `preloadFont`; (2) **không gọi `sync()` lần 2** sau khi chỉ đổi `curveRadius`, vì troika không gọi callback khi không cần dàn chữ lại |
| Frame đầu Three sai vị trí | Dàn chữ và đo xong (`getReady`) rồi mới gắn `<ThreeCanvas>`; `continueRender` trong `useEffect` sau khi đã gắn |
| stable-ts gọi `use_flash_attention_2` | Tự dựng `transformers.pipeline` rồi truyền `pipeline=` vào `load_hf_whisper` |
| PhoWhisper chỉ có `.bin` | Đổi sang safetensors (bỏ `proj_out.weight` vì trọng số dùng chung với embed) |
| torchaudio mới không đọc WAV | ffmpeg → WAV 22.05 kHz → module `wave` → `Audio2Beats` |
| `dl.fbaipublicfiles.com` lỗi SSL trust | Không tắt kiểm SSL; tải checkpoint SAM 2.1 từ HF `facebook/sam2.1-hiera-*` |
| Mảng tham số PowerShell `@('-an')` hỏng khi splat 1 phần tử | Viết tham số thẳng vào lệnh |
