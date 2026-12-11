# BÁO CÁO TỔNG HỢP R&D — đêm 2026-12-11 (2 lượt làm việc)

Người viết: THE DIRECTOR · Gửi: anh Việt (owner) · Trạng thái: **chờ anh duyệt — CHƯA push gì lên GitHub.**

Mục tiêu duy nhất (anh chốt lúc 03:18): **repo AI-EDITING-RND là dữ liệu để AI học edit, để anh train editing agent của anh.** Báo cáo này viết theo mục tiêu đó.

---

## 1. Tóm tắt (đọc 1 phút)

- 6 lab chạy **2 lượt**, mỗi lượt Director **kiểm kê + QC 2 lần**. Hai file QC: `2026-12-11_QC-round1.md`, `2026-12-11_QC-round2.md` (cùng thư mục với báo cáo này).
- Kết quả chính: **81 thẻ kỹ thuật cho AI, 360 luật dạng máy đọc, 206 ví dụ quyết định** — máy kiểm theo chuẩn: **81/81 hợp lệ, 0 lỗi**.
- Mức bằng chứng của 81 thẻ: L3 (đã đo/chạy thật) 9 · L2 (2+ nguồn khớp) 35 · L1 (1 nguồn) 36 · L0 (giả thuyết) 1. Chưa có L4 (chưa dùng trong edit thật của anh).
- Kho kiến thức của anh (D:\claude + D:\EDITOR-THOIDAIMOI) đã được kiểm kê, lọc, quét bí mật: **1.913 file (≈19 MB) sẵn sàng đưa lên**; 30 repo đã clone về máy; đề xuất gắn **32 repo dạng submodule**.
- Không dùng After Effects (theo lệnh anh 03:04). Web search chạy được từ 03:12.
- Cần anh quyết **12 việc** (mục 10) và trả lời **"DUYỆT PUSH"** (toàn bộ hoặc từng phần) thì em mới đẩy lên Git.

## 2. Việc đã làm

| Lượt | Việc | Kết quả |
|---|---|---|
| 1 | 6 lab nghiên cứu + chắt lọc kho kiến thức của anh theo từng mảng | 6 bài nộp, QC 2 lần: đạt làm nền |
| 1 | PIPELINE: kiểm kê công cụ, hướng dẫn thu thập dữ liệu, script đo LUFS | có ffmpeg 8.1 (Topaz), yt-dlp, Whisper sẵn trên máy |
| phụ | PIPELINE: chuẩn bị đưa kho kiến thức của anh lên Git | INVENTORY + PUSH-PLAN, bản sạch ở `_staging\owner-kb` |
| 2 | 6 lab chuyển kiến thức thành **thẻ cho AI** theo chuẩn `CARD_SCHEMA`, sửa điểm yếu QC lượt 1, đào sâu bằng web search | 81 thẻ, 360 luật, 206 ví dụ |
| 2 | PIPELINE: công cụ kiểm + biên dịch corpus, đo nhịp cắt, Whisper, cắt thô từ transcript, kiểm font tiếng Việt, kiểm safe box | tất cả đã chạy thử |
| QC | Director giao sửa định dạng 3 lab, chạy lại bộ kiểm | 81/81 hợp lệ |
| — | Tải preset miễn phí hợp pháp vào `09_PRESETS` (đổi tên dễ nhìn) | 18 preset |

Sự cố trong đêm (đã xử lý): gateway khởi động lại 3 lần làm ngắt lab (đã giao lại); 2 lần nhà cung cấp mô hình dừng lab giữa chừng (đã chạy lại, không mất dữ liệu); After Effects của agent bị kẹt ở cửa sổ cấp phép Adobe trắng (đã tắt, không dùng nữa); Whisper suýt ghi đè model 1,6 GB trong folder của anh — **dừng kịp, file không đổi**, script đã sửa để không bao giờ ghi vào folder của anh.

## 3. Kiến thức mới (những điều quan trọng nhất)

**Cắt / kể chuyện bằng hình (CUT)**
- Luật cắt thô nhà của anh (lead 0,06 s · tail 0,17/0,24 s · cắt lặng ≥ 0,35 s · beat 1,5–4 s) đã thành thẻ, có **chế độ cắt tự nhiên** cho testimonial (anh từng chê bản cắt chặt). L1 — gu của anh.
- "Hook 8-3-3-4-5 frame" của @ant.lon **không phải công thức chung**: reel khác của chính anh ấy dùng 3-3-12, creator khác (@kkasnoreal) mở bằng shot 6,29 s. Đã hạ xuống "riêng của creator". L1–L2.
- Cắt càng nhanh thì chữ càng phải đứng yên ở một chỗ (50–56 % chiều cao). L2, có nghiên cứu Smith & Henderson 2008.
- Rule of Six của Murch, quả bom của Hitchcock, Kuleshov: đã kiểm nguồn gốc (có số trang) → L2.

**Chữ (TYPE)**
- **Bebas Neue và Jost thiếu 92/178 chữ cái có dấu tiếng Việt** (đo thật, L3) → không dùng cho chữ Việt. Font đủ dấu: Be Vietnam Pro, Inter, Montserrat, League Spartan, Questrial, Josefin Sans, Playfair Display (cả nghiêng), Fraunces Italic, Anton…
- @ant.lon dựng ở **25 fps** (RADAR thấy project 2160×3840 @25) → mọi số frame cũ quy theo 30 fps đã được tính lại.
- Hộp an toàn 9:16 khi chạy quảng cáo: x 120–888, y 288–1248 (L2) → lockup chữ ở 8–12 % phía trên sẽ bị giao diện che khi chạy ads.

**Chuyển động (MOTION)**
- Overshoot nên tính theo **% quãng đường**: cú pop 70 → 100 % chỉ nên chạm **102,4 %**, không phải 108 % như ghi chú cũ. L2.
- Zoom transition: đỉnh tốc độ đúng frame cắt; 12 f tăng tốc + 21 f chậm dần (≈33 f @30), lóe sáng +15 ở frame cắt. L2 (đọc thẳng từ file template).
- Smooth zoom màn hình kiểu Screen Studio: 1,5–2×, 12–24 f, tới đích trước cú click 8–15 f, giữ ≥ 2 s. L2.
- Bảng đổi easing cubic-bezier ↔ After Effects khớp bảng chính thức của IBM Carbon. L2.

**Âm thanh (SOUND)**
- **Không nền tảng nào (YouTube, Instagram, TikTok) công bố mức LUFS chính thức.** "−14 LUFS" là số đo của bên thứ ba. L2.
- Cách đưa bản mix lên −14 LUFS mà không vượt −1 dBTP: tăng gain + limiter chạy 4× oversample, trần −1,5 dB → đo ra −14,1 LUFS / −1,48 dBTP (L3, đo thật trên 1 file của anh).
- Duck nhạc bằng sidechain phụ thuộc mức giọng (12,3 dB → 7,0 dB khi giọng nhỏ 6 dB) → phải cân giọng trước khi duck. L3 (tín hiệu tổng hợp).

**Xu hướng / creator (RADAR)**
- Xu hướng mạnh nhất: chữ gắn vào không gian (89/100), Apple-clean / liquid glass (82), **sans + serif nghiêng trong một dòng (81, mới)**.
- @kkasnoreal thật ra do **studio Kult Studios** sản xuất (trang case study chính thức). @editbymmh, @editlobby, @snipzy.ae là đội/agency. @ant.lon, @emax.films tự edit.
- 14 creator mới đáng theo dõi, cao nhất: arsacre5, refinedmotion_, SonduckFilm.
- Số liệu 369 video launch YC: dài trung vị 79 s, 27 cảnh, 83 % dùng kinetic type (nguồn bên thứ ba, L1).

**Công cụ (PIPELINE)**
- Trên máy đã có: ffmpeg 8.1 (Topaz, giải mã H.264 với `-c:v h264_cuvid`), yt-dlp, Whisper + model large-v3-turbo + PhoWhisper, Python 3.12.
- Whisper chạy CPU ≈ thời gian thực (23,5 s audio → 23,5 s), ra mốc từng từ.
- Cắt thô tự động từ transcript theo luật nhà: bỏ ~27–29 % độ dài, xuất EDL.

## 4. Kỹ thuật đã kiểm chứng (L3 — đã chạy/đo thật)

9 thẻ L3, gồm: kiểm dấu tiếng Việt cho font; limiter true-peak có oversample; đo loudness bằng ffmpeg; đo nhịp cắt bằng scdet (8/9 cut đúng, lệch 0 frame ở ngưỡng 5); Whisper transcript mốc từ; cắt thô từ transcript; kiểm safe box 9:16; kiểm + biên dịch corpus. **Lưu ý:** L3 ở đây là "phương pháp/công cụ chạy đúng", chưa phải "đã dùng trong video thật của anh" (L4).

## 5. Ứng dụng thực tế (agent của anh dùng được ngay)

- **Cắt thô talking-head**: transcript (Whisper) → luật cắt nhà → EDL/cut list.
- **Chọn font + caption**: kiểm dấu tiếng Việt, 2 bậc cỡ chữ, vị trí theo hộp an toàn.
- **Motion UI/SaaS**: bảng easing + timing + overshoot có số.
- **Âm thanh**: checklist xuất −14 LUFS / −1 dBTP + công thức SFX theo sự kiện trên hình.
- **Đánh giá bản dựng**: các mục `qc_checks` trong từng thẻ là bộ kiểm tự động cho agent.

## 6. Sản phẩm (đường dẫn)

| Sản phẩm | Ở đâu |
|---|---|
| Corpus đã biên dịch (để train) | `C:\Users\V2-M4\RND-EDITING\_staging\corpus\` — cards-index.json, cards.all.jsonl, rules.all.yaml, examples.all.jsonl, validation-report.md |
| 81 thẻ gốc | `C:\Users\V2-M4\RND-EDITING\<lab>\research\2026-12-11_cycle02-*\cards\` |
| Bài nghiên cứu lượt 1 | `…\<lab>\research\2026-12-11_cycle01-*\` |
| Chuẩn thẻ | `C:\Users\V2-M4\RND-EDITING\_shared\CARD_SCHEMA.md` |
| Kho kiến thức của anh (bản sạch) | `C:\Users\V2-M4\RND-EDITING\_staging\owner-kb\` |
| Kế hoạch đưa kho lên Git | `…\pipeline-engineer\research\2026-12-11_owner-kb-to-git\PUSH-PLAN.md` (+ INVENTORY.md) |
| 30 repo đã clone | `D:\r&d OpenClaw\EDITING LAB\06_PIPELINE\2026-12-11_owner-kb-repos\` |
| Công cụ | `…\pipeline-engineer\research\2026-12-11_cycle02-workflow-cards\tools\` |
| 2 skill mẫu cho agent | `…\2026-12-11_cycle02-workflow-cards\skills-proposal\` (rough-cut-from-transcript, caption-style-house) |
| Preset | `D:\r&d OpenClaw\EDITING LAB\09_PRESETS\` (mục 8) |

## 7. GitHub — đề xuất cấu trúc mới + danh sách push CHÍNH XÁC

### 7a. Cấu trúc đề xuất (cho AI học)

```
AI-EDITING-RND/  (private)
├── README.md                 ← giải thích repo là corpus train AI editing agent, cách dùng
├── agent-skills/             ← skill agent nạp thẳng (SKILL.md + scripts): 2 skill mẫu
├── knowledge/cards/<category>/<id>.md   ← 81 thẻ (cut, story, typography, motion, sound, trend, workflow)
├── rules/rules.all.yaml      ← 360 luật nguyên tử
├── datasets/
│   ├── cards.all.jsonl       ← mỗi thẻ 1 dòng (để train/RAG)
│   └── examples.all.jsonl    ← 206 ví dụ tình huống → quyết định → lý do
├── taste/                    ← gu riêng của anh (lọc từ thẻ rule_type = owner-preference)
├── evals/                    ← (vòng sau) bài kiểm đo agent
├── research/2026-12-11/<lab>/ ← bài nghiên cứu gốc (README, sources) để truy nguồn
├── tools/                    ← build_corpus, shot_lengths, whisper_words, rough_cut, vi-font-check, safe_box, Measure-Loudness
├── owner-kb/claude/ + owner-kb/editor-thoidaimoi/   ← kho kiến thức của anh (đã lọc)
├── repos/                    ← 32 git submodule (chỉ là con trỏ, không copy code người khác)
├── docs/                     ← LAB_STANDARD, CARD_SCHEMA, OWNER_KNOWLEDGE_MAP
└── vault/                    ← memory/log riêng của anh, mã hoá
```

### 7b. Sẽ push nếu anh duyệt toàn bộ

| # | Nội dung | Số lượng | Dung lượng |
|---|---|---|---|
| 1 | Corpus (thẻ, luật, ví dụ, index, báo cáo kiểm) | 81 thẻ + 5 file | ≈ 1 MB |
| 2 | Bài nghiên cứu lượt 1 + 2 của 6 lab (README, sources, recipes, scripts) — **bỏ** ảnh frame, bản sao trang web, file tạm | ≈ 250 file | ≈ 2 MB |
| 3 | Công cụ PIPELINE + 2 skill mẫu | — | < 1 MB |
| 4 | Kho kiến thức của anh — nhóm A | 1.913 file | ≈ 19 MB |
| 5 | 32 repo dạng submodule | 32 con trỏ | < 10 KB |
| 6 | Cập nhật R&D 001 (đính chính 25 fps, Bebas Neue, safe zone) + docs + README mới | — | nhỏ |
| 7 | Vault mã hoá (memory, error log, feedback log đã cập nhật đêm nay) | 3 file .age | nhỏ |

**Tổng ≈ 22 MB.** Không push: preset, file trong Download Vault, ảnh cắt từ reel của creator, nhóm B/C của kho kiến thức, danh sách file trên máy anh + kết quả quét bí mật (95 MB CSV), file tạm.

## 8. Preset đã tải (18, chỉ lưu trên máy, KHÔNG đưa lên Git)

| Folder | Phần mềm | License |
|---|---|---|
| Zoom In And Up - Transition - Mixkit 578 | After Effects | Mixkit Free |
| Upwards Swipe Motion Blur - Transition - Mixkit 600 | After Effects | Mixkit Free |
| Simple Swipe - Transition - Mixkit 579 | After Effects | Mixkit Free |
| Liquid Shape - Transition - Mixkit 608 | After Effects | Mixkit Free |
| Grid Grow - Transition - Mixkit 609 | After Effects | Mixkit Free |
| Flicker Text - Text Animation - Woodpunchs Graphics | After Effects | Free (theo trang tác giả) |
| Flickering Text - Text Animation - FreeVisuals | After Effects | Free cá nhân + thương mại |
| Cinematic Fading Text - Title - Mixkit 626 | After Effects | Mixkit Free |
| Business Drop Heading - Text Animation - Mixkit 737 | After Effects | Mixkit Free |
| Zoom Transition - Transition - Mixkit 131 | Premiere Pro | Mixkit Free |
| Zoom Bounce - Transition - Mixkit 209 | Premiere Pro | Mixkit Free |
| Drop Text Title - Title - Mixkit 240 | Premiere Pro | Mixkit Free |
| Bold Title With A Solid Rhombus - Title - Mixkit 11 | Premiere Pro | Mixkit Free (cần font ObjektivMk2) |
| Text Behind Subject - Template Link - CapCut Juswa19 | CapCut | chỉ link |
| Motion Blur Swipe - Transition - Mixkit 746 | DaVinci Resolve | Mixkit Free |
| Material 3 Motion Tokens - Easing Preset | (token) | Apache-2.0 |
| Carbon Motion Tokens - Easing Preset | (token) | Apache-2.0 |
| Fluent 2 Motion Tokens - Easing Preset | (token) | MIT |

Mixkit: dùng thương mại được, không được bán lại. Hai template Premiere nặng 235 MB và 283 MB vì có stock footage bên trong.

## 9. Vấn đề còn tồn tại

- **Chưa có L4**: chưa thẻ nào được dùng trong video thật của anh. Cần anh gửi 1–2 reel đã xuất vào `07_DIRECTOR\owner-uploads` để SOUND/CUT đo thật.
- **Không vào được Chrome/Instagram đã đăng nhập của anh**: extension OpenClaw báo lỗi "unsafe Windows owner or ACL" vì app cài dạng MSIX trong `C:\Program Files\WindowsApps`. Docs xác nhận đây là chặn có chủ đích, không có cách vòng hợp lệ. Hướng xử lý: anh chạy (chỉ đọc) `openclaw browser extension status --json` và `openclaw browser doctor` rồi gửi em kết quả, hoặc báo lỗi cho OpenClaw.
- **After Effects không dùng** → các thẻ motion/chữ chưa có bản dựng thử (L3 cho motion = 0).
- Một số con số còn mâu thuẫn chưa giải: safe zone YouTube (2 nguồn khác nhau), 2 bản master của anh (−10,5 vs −13,9 LUFS).
- Vài chủ đề có 2–3 thẻ trùng (vd. "nổ rồi thở" ở CUT/SOUND/RADAR) → vòng sau gộp.
- Lab bị nhà cung cấp mô hình dừng 2 lần khi chạy lâu và đọc nhiều trang web → đã chia việc ngắn hơn.

## 10. Cần anh quyết (trả lời ngắn theo số là được)

1. **DUYỆT PUSH**: toàn bộ mục 7b, hay chỉ một số mục (ghi số)?
2. **R&D 001** đã push trước quy định: giữ (em sẽ thêm đính chính) hay gỡ?
3. **Kho kiến thức nhóm B** (không tự đưa lên): memory `03_memory`, hội thoại `08_hoi-thoai`, 1.013 ảnh frame + 226 transcript reel của creator khác, số liệu kênh, skill higgsfield (phương pháp của người khác), 2,44 GB ảnh footage, logo/ảnh người/PDF/.blend/draft CapCut. Em đề xuất: **không** đưa tất cả. Anh đồng ý?
4. Đường dẫn cũ `C:\Users\c***` (469 chỗ): thay bằng `%USERPROFILE%` hay giữ?
5. Giữ cả 2 bản kho ref / notes-capcut (16/11 và 08/12) hay chỉ bản mới?
6. **Âm thanh**: (a) −14 LUFS có áp cho reel nhạc-là-chính như bản 10_11 (−10,5)? (b) trần đỉnh −1,0 hay −1,5 dBTP? (c) nhạc dưới giọng 8–12 hay 10–14 dB? (d) tầng SFX "vừa" bao nhiêu dB?
7. **Chữ**: (a) phụ đề 1 từ giữ ≈ 2 % chiều cao hay nâng lên ≈ 3,3–3,8 % (chuẩn BBC)? (b) giữ 1 từ cho cả thân bài hay đổi sang cụm 2–5 từ sau hook? (c) team có license SFU Futura không? (d) cập nhật luật quảng cáo Facebook theo chuẩn Meta 2026?
8. **Cắt**: mảnh A-roll kẹp giữa 2 B-roll là 0,6 s hay 0,8 s?
9. **Chính sách dữ liệu**: cho phép lab tải **phụ đề / audio** của video công khai (YouTube, reel) chỉ để nghiên cứu nội bộ, không tải video? (điều khoản YouTube cấm tải nếu không được phép)
10. **Cài thêm**: cho cài ffmpeg bản đầy đủ (gyan.dev) không?
11. **Creator dạng studio/agency** có tính là nguồn học không? Có mua/đăng nhập để lấy project file (Fine Cut, SonduckFilm) không?
12. **Mảng AI video** (prompt Higgsfield/Seedance, tạo cảnh AI): mở lab mới hay giao cho lab nào?

## 11. Ưu tiên vòng tới (13/12, 02:00)

1. Đo trên reel thật của anh (nếu anh gửi) → lên L4.
2. Gộp thẻ trùng; viết `evals/` (bài kiểm agent: đưa transcript → so quyết định cắt với luật).
3. CUT đo thêm @editbymmh, @taion_aiwork và reel match cut thật; SOUND đo audio dưới cụm cắt nhanh.
4. RADAR: nếu vào được Instagram của anh → duyệt hết ~130 tài khoản anh follow + reel đã like.
5. Đóng gói thêm skill cho agent từ thẻ L2–L3.
