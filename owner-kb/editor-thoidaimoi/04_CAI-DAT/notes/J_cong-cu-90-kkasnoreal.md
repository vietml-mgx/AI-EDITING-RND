# Cần thêm gì để đạt 90% style @kkasnoreal — báo cáo research ngày 12/11/2026

Báo cáo chỉ research, **chưa cài gì**. Việt chọn món nào thì mình mới cài, chỉ cài vào `G:\Duc Viet\setup\CLAUDE`. Máy: RTX 3060 Ti 8 GB VRAM, RAM 32 GB, ổ G trống ~181 GB.

Ký hiệu:
- **TM** = license cho dùng thương mại (ads MagentX cần có).
- "(ước)" = số mình tự ước tính.
- "(chưa xác minh)" = chưa kiểm được trên trang gốc.

---

## 1. Tóm tắt 1 phút
- **kkasnoreal thật sự dùng gì:**
  - Studio của anh ấy (Kult Studios, Ý) công bố stack:
    - AI: **Higgsfield** (Seedance, Kling, Nano Banana), ElevenLabs.
    - Dựng: **After Effects, Premiere, Photoshop, DaVinci Resolve, Topaz**.
  - Plugin làm chữ thì không thấy công khai ở đâu.
  - Mình đoán chữ quanh đầu và đi sau người làm bằng AE 3D layer + 3D Camera Tracker + Roto Brush hoặc Object Matte. Đây là suy luận, chưa có nguồn xác nhận.
- **Đã có:** hook HYBRID1 v14 đã đúng *hệ chữ* của kkasnoreal: chữ thường, 1 màu nhấn, cung quanh đầu, vòng ra sau người. Blender MCP đã kết nối, làm được camera tracking, particle và chữ chạy theo đường cong mà không cần cài thêm.
- **Năm chỗ còn thiếu để lên 90%:**
  1. **Footage AI** gen thẳng từ Claude (giờ Việt phải tự gen trên web).
  2. **Matte người ổn định theo thời gian.** BiRefNet chạy từng frame nên tóc nháy.
  3. **Đầu + camera 3D thật**, để vòng chữ xoay theo đầu và chữ dính không gian khi máy cầm tay di chuyển.
  4. **Ánh sáng quét theo khối mặt.** DSINE đã xoá vì cấm TM, chưa có công cụ thay.
  5. **Âm thanh + nhịp:** SFX riêng cho từng cut (whoosh, hit), beat có phân biệt phách mạnh, timing từng từ tiếng Việt chuẩn hơn.

## 2. Thiếu gì → dùng gì
| Chỗ thiếu | Hiện có | Đề xuất | Loại |
|---|---|---|---|
| 1. Footage AI | Connector Higgsfield chỉ đọc | **Higgsfield MCP chính chủ** (gen được) | MCP cloud |
| 2. Matte ổn định | BiRefNet từng frame | **SAM 2.1** (mask theo thời gian) + **RVM** (alpha tóc), giữ BiRefNet cho viền | local |
| 3a. Đầu 3D | Ước từ matte | **MediaPipe Face Landmarker**: ma trận xoay đầu 4×4 + 478 điểm mặt mỗi frame | local, CPU |
| 3b. Camera / không gian | Chưa có | **Blender Motion Tracking** (dùng trước); hụt thì **Depth Anything 3 Small/Base** hoặc **VGGT-1B-Commercial** | có sẵn / local |
| 4. Quét sáng theo mặt | Glow 2D viền tóc | **Mesh mặt MediaPipe → normal pass trong Blender** + **MoGe-2 normal** (cả tóc, vai) | local |
| 5a. SFX theo cut | Chưa có | **ElevenLabs MCP** (đúng thứ kkasnoreal dùng) | MCP cloud |
| 5b. Nhịp | librosa | **beat_this**: beat + phách mạnh (downbeat) | local |
| 5c. Timing tiếng Việt | whisper.cpp | **PhoWhisper-large** + **stable-ts** (khớp kịch bản có sẵn vào giọng) | local |
| Chữ uốn trụ trong Remotion | SVG cung phẳng | **troika-three-text** (`curveRadius` uốn chữ quanh trụ, giữ dấu tiếng Việt) | npm |
| Đếm cut ref | Dò bằng JS trong trình duyệt | **PySceneDetect** | local |
| Upscale / slow-mo footage AI | Chưa có | **SeedVR2-3B**, **RIFE** (đợt 2) | local |

## 3. Các gói để Việt chọn

### GÓI A: cài local, miễn phí, license TM sạch (~10–15 GB, ước)
| # | Món | Làm được gì cho look | License | Máy chạy được? | Rủi ro |
|---|---|---|---|---|---|
| 1 | [SAM 2.1](https://github.com/facebookresearch/sam2) | Mask người liền mạch qua các frame, chữ đi sau người không nháy | Apache-2.0 → TM | Bản small/base+ vừa 8 GB | Thấp (bỏ qua bước build CUDA ext) |
| 2 | [RVM](https://github.com/PeterL1n/RobustVideoMatting) | Alpha tóc mềm, ổn định theo thời gian | GPL-3.0 (chỉ ràng buộc khi phát hành phần mềm, video làm ra không bị ràng buộc) → TM | ONNX, rất nhẹ | Thấp |
| 3 | [MediaPipe Face Landmarker](https://pypi.org/project/mediapipe/) | Halo chữ xoay theo đầu; mesh mặt cho cú quét sáng | Apache-2.0 → TM | CPU, ~26 MB | Rất thấp. Mất bám khi quay gần profile → cần lọc rung |
| 4 | [MoGe-2 normal](https://github.com/microsoft/MoGe) | Normal mặt + tóc + vai, thay DSINE | MIT → TM | ~1.3 GB (ước), vừa 8 GB | Thấp. Phải làm mượt theo thời gian |
| 5 | [Depth Anything 3](https://github.com/ByteDance-Seed/Depth-Anything-3) **Small/Base** | Ra camera + depth từ video, để chữ dính không gian | Apache → TM. **Chỉ bản Small/Base**; Large/Giant cấm TM | ~0.5 GB (ước) | Thấp (cần xformers) |
| 6 | [PhoWhisper-large](https://huggingface.co/vinai/PhoWhisper-large) + [stable-ts](https://pypi.org/project/stable-ts/) | Nghe tiếng Việt chuẩn hơn; khớp kịch bản → mốc từng từ sát giọng | BSD-3 / MIT → TM | ~3 GB (ước) | Thấp |
| 7 | [beat_this](https://github.com/CPJKU/beat_this) | Beat + downbeat để khoá cut 1.6–2.4 s và đặt flash đúng phách | MIT → TM | CPU/GPU | Thấp |
| 8 | [troika-three-text](https://github.com/protectwise/troika) | Chữ 3D nét căng, uốn trụ quanh đầu, có dấu | MIT → TM | Thư viện JS (cài vào xưởng thử) | Rất thấp |
| 9 | [PySceneDetect](https://github.com/Breakthrough/PySceneDetect) | Đo nhịp cut của ref chính xác (chỉ để học, không vào sản phẩm) | BSD-3 | CPU | Rất thấp |
| Đợt 2 | [SeedVR2-3B](https://github.com/numz/ComfyUI-SeedVR2_VideoUpscaler), [Practical-RIFE](https://github.com/hzwer/Practical-RIFE) | Upscale footage AI (ổn định giữa các frame), slow-mo | Apache / MIT → TM | 8 GB với bản GGUF | CLI của SeedVR2 tạo venv bằng uv, sẽ bị SAC chặn → cài kiểu khác |

### GÓI B: MCP cloud (Việt tự đăng nhập, tốn credit/tiền theo lượt)
| Món | Mở khoá gì | Chi phí / license | Ghi chú |
|---|---|---|---|
| **[Higgsfield MCP](https://higgsfield.ai/mcp)** (chính chủ, `mcp.higgsfield.ai`) | Claude gen thẳng **Seedance, Kling, Nano Banana**: đúng nguồn footage của kkasnoreal | Cần gói trả phí (Việt có plan ultra); 1 credit qua MCP = 1 credit trên web | Mình vẫn giữ luật **báo giá + hỏi trước mỗi lần gen**, không tự tiêu credit. Việt tự đăng nhập OAuth |
| **[ElevenLabs MCP](https://elevenlabs.io/docs)** (bản hosted chính chủ) | SFX riêng cho từng cut flash: whoosh, hit, riser | Gói trả phí mới được dùng TM. Dùng trong ads được, cấm bán lại SFX | Clone giọng thì phải có giấy cho phép của chủ giọng |
| **[fal MCP](https://fal.ai/mcp)** | Cloud GPU: **SAM 3.1 video matte**, foley, model video dự phòng | Trả theo lượt; SAM 3 video ~$0.005/16 frame (≈ $0.09 cho 10 s) | Cần API key, Việt tự nhập. **Chỉ cần nếu SAM 2.1 local không đủ** |

### GÓI C: trả phí hoặc phụ thuộc phần mềm (cân nhắc)
- **[KeenTools FaceTracker](https://keentools.io/products/facetracker-for-blender) cho Blender:** track đầu 3D chuẩn nhất, có mesh đầu để che chữ. Công ty phải mua gói Studio **$699/năm**, có trial 15 ngày. Chỉ cần nếu MediaPipe chưa đủ.
- **After Effects + MCP [aftr](https://github.com/Arman-Luthra/aftr):** giống đúng toolchain của kkasnoreal, nhưng cần AE bản quyền.
- **[Epidemic Sound MCP](https://www.epidemicsound.com/a/mcp-service/mcp):** kho 250K SFX + nhạc, cần subscription. Gói nào phủ được ads cho khách thì chưa xác minh.
- **[video-research-mcp](https://github.com/Galbaz1/video-research-mcp):** cho Claude **nghe** được tiếng reel ref qua Gemini. Bù được điểm yếu "không nghe tiếng reel" của báo cáo IG. Video sẽ gửi lên Google, nên chỉ dùng cho ref công khai.
- **yt-dlp:** lưu reel về máy để nghe tiếng. **ToS Instagram cấm thu thập tự động** → mình không khuyên dùng với tài khoản IG của Việt.

## 4. KHÔNG nên cài
| Món | Vì sao |
|---|---|
| MatAnyone 2, VideoMaMa | Cấm TM (S-Lab / CC BY-NC) |
| CoTracker3, π3, MASt3R, Sapiens | Weights cấm TM |
| VGGT bản gốc, DA3 Large/Giant | Cấm TM (chỉ VGGT-1B-**Commercial** và DA3 Small/Base được) |
| MMAudio, ThinkSound | Weights cấm TM |
| Aligner tiếng Việt mặc định của WhisperX | CC BY-NC. Nếu dùng WhisperX phải đổi aligner |
| DiffusionRenderer, Relit-LiVE, LTX-2 | Cần 16–32 GB VRAM, máy có 8 GB |
| DaVinci Resolve MCP | Cần Resolve Studio (bản trả phí) |
| Freesound MCP | API Freesound chỉ free cho mục đích phi thương mại |

## 5. Rủi ro chung + cách mình xử lý
- **Smart App Control:**
  - Chỉ cài bằng pip vào Python portable hoặc `venv-depth`.
  - Không dùng venv do uv tạo, không chạy .exe lạ, không build CUDA extension.
  - Món nào bị chặn thì gác lại, ghi `_GAC-LAI.md`. Không tắt bảo mật.
- **Model phải đăng nhập Hugging Face** (SAM 3, VGGT-Commercial): Việt tự đăng nhập và bấm accept. Mình không nhập tài khoản, key hay mật khẩu nào.
- **MCP cloud:** Việt tự chạy lệnh thêm và tự đăng nhập, ví dụ gõ trong Claude Code:
  `! claude mcp add --transport http --scope user higgsfield https://mcp.higgsfield.ai/mcp`
  Lệnh này lấy từ hướng dẫn bên thứ ba; khi cài mình sẽ đối chiếu với trang Higgsfield.
- **VRAM 8 GB:** chạy từng model một, không chạy song song.
- **Remotion Company License:** MagentX từ 4 người trở lên mà làm ads thì cần kiểm license (remotion.pro/license).

## 6. Cài xong mình sẽ test gì (mỗi món 1 đoạn 5–10 s, up Drive "magentX motion")
1. **SAM 2.1 + RVM:** tách nền lại 5 s đầu HYBRID1, đặt cạnh v14 để so tóc.
2. **MediaPipe:** vòng chữ xoay và nghiêng theo đầu Việt.
3. **MoGe-2 + mesh mặt:** cú quét sáng vàng chạy theo khối mặt như ref 069. Đây là bản thử; hook HYBRID1 đã chốt vẫn không lên da.
4. **Blender tracker / DA3:** chữ nằm trên mặt bàn, đứng yên khi máy di chuyển.
5. **PhoWhisper + stable-ts:** bảng so mốc từng từ với whisper.cpp.
6. **beat_this + ElevenLabs:** 8 s cắt theo phách mạnh + whoosh theo từng flash.

## 7. Toolchain kkasnoreal: nguồn
- [Instagram @kkasnoreal](https://www.instagram.com/kkasnoreal/) · [link.me/kkasnoreal](https://link.me/kkasnoreal) · [Kult Studios](https://kult-studios.com/) (công bố partner Higgsfield + Adobe và stack ở trên) · [Kult Academy (Skool)](https://www.skool.com/kult-studios-5463/about).
- Tutorial cho look "chữ quanh vật / sau người":
  - [chữ xoay quanh vật (AE)](https://aejuice.com/blog/how-to-make-text-spin-around-an-object-in-after-effects)
  - [Roto Brush (Adobe)](https://www.adobe.com/learn/after-effects/web/rotoscope-subject)
  - [Object Matte beta (AE 26.2)](https://community.adobe.com/announcements-532/new-in-beta-object-matte-in-after-effects-1550754)
  - [camera tracking trong Blender](https://all3dp.com/2/blender-camera-tracking-tutorial-easy-steps/)
- Nguồn MCP:
  - [Higgsfield MCP academy](https://higgsfield.ai/academy/how-to-use/generate-ai-videos-from-claude-with-higgsfield-mcp)
  - [fal MCP docs](https://fal.ai/docs/documentation/setting-up/mcp)
  - [fal SAM 3 video](https://fal.ai/models/fal-ai/sam-3/video/llms.txt)
- Research do 2 agent làm qua WebSearch/WebFetch; mình kiểm lại trực tiếp 3 món đầu bảng (Higgsfield MCP, fal MCP, troika). GitHub MCP lỗi kết nối trong phiên này.
