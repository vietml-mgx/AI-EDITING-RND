# I · Nhạc nền + SFX cho pipeline Claude + Remotion (MagentX) — nghiên cứu 2026-11-11

> Phạm vi: video ngắn 9:16 (ads/promo 10–60 s) cho **MagentX (công ty)** → mọi kết luận tính theo **quyền thương mại cho doanh nghiệp, chạy quảng cáo trả tiền**.
> Chỉ nghiên cứu: **chưa tải, chưa cài gì**. Số liệu lấy ngày 11/11/2026 từ trang chính thức (repo, model card, trang giá, điều khoản). Chỗ nào chỉ có nguồn thứ ba hoặc là ước tính thì ghi rõ "(ước)" / "(nguồn thứ ba)".
> Không phải tư vấn pháp lý; điều khoản đổi liên tục → kiểm lại trang license ngay trước mỗi chiến dịch.

---

## TÓM TẮT NHANH (đọc 1 phút)

1. **Model local nên thử (nếu có chỗ ổ đĩa): ACE-Step 1.5** (MIT cho cả code lẫn weights, tác giả công bố train trên dữ liệu có license/royalty-free/tổng hợp, có hướng dẫn chính thức cho GPU 6–8 GB, có REST API localhost để agent gọi, điều khiển được BPM/key/nhịp/độ dài/cấu trúc, `[Instrumental]`).
2. **Ổ G đang thiếu chỗ:** G còn 38,3 GB, ngưỡng an toàn 25 GB → chỉ dư **13,3 GB**. ACE-Step cần **~12–15 GB khi chạy ổn định, cao hơn trong lúc giải nén** → **phải giải phóng ≥ 8 GB trên G trước** (hoặc Việt đổi ngưỡng). Chưa có chỗ thì chưa cài.
3. **Không cài:** MusicGen (weights CC-BY-NC), YuE/YuE2 (weights CC BY-NC, công ty phải xin; cần 24 GB), SongGeneration/SongBloom của Tencent (repo 404, license không rõ), InspireMusic (weights "chỉ nghiên cứu"), HeartMuLa (license tốt nhưng ~15 GB VRAM bf16, chạy 8 GB chưa kiểm chứng). Stable Audio 3: **để sau** (Medium cần Flash-Attention 2 trên Windows; license Community bắt **đăng ký + ghi "Powered by Stability AI" + doanh thu < 1 triệu USD/năm**).
4. **Nhạc miễn phí dùng được cho ads của công ty, mọi nền tảng:** **Pixabay Music** + **Mixkit** (không cần ghi công, dùng thương mại) → **Việt tải tay** (Pixabay cấm bot/tải hàng loạt, không có API nhạc), agent chỉ quản lý thư viện local đã có giấy tờ license.
5. **SFX:** **Sonniss GDC bundle** (royalty-free, thương mại kể cả quảng cáo, không cần ghi công; cấm phân phối lại và cấm train AI) + **Freesound chỉ lấy CC0** + Mixkit SFX. API Freesound **dùng thương mại phải thoả thuận với UPF** → an toàn nhất là tải tay CC0.
6. **Thư viện "theo nền tảng" chỉ đúng nền tảng đó:** TikTok Commercial Music Library + **CapCut "Commercial sounds" chỉ được đăng lên CapCut/TikTok/TikTok for Business**; Meta Sound Collection chỉ trên sản phẩm Meta; YouTube Audio Library chỉ an toàn trên YouTube. **Một âm thanh CapCut tab "Sounds" (phi thương mại) lẫn vào là cả video thành phi thương mại.**
7. **Khi nào dùng Suno:** cần **lời hát / jingle có tên thương hiệu / lời tiếng Việt**, hoặc ads "hero" mà nhạc local chưa đạt. Phải ở gói **Pro ($10/tháng, $8 nếu trả năm) hoặc Premier ($30/$24)**, **tải bài trong lúc đang đăng ký** (Pro 20 bài/tháng, Premier 60). Suno **không có API công khai** (chỉ chương trình đối tác 07/2026). Dùng skill `suno-prompting-byviet`.
8. **Trả phí hợp tự động hoá nhất:** **Epidemic Sound** có **MCP connector trong danh mục Claude** (tìm theo mood/BPM/key, cắt độ dài giữ build/drop) — cần gói Business cho ads công ty. Artlist MCP chỉ tìm, tải vẫn phải làm tay.
9. **Kỹ thuật:** chọn BPM sao cho 1 phách = số frame nguyên ở 30 fps (90/100/120/150 BPM), cắt theo **downbeat** (đã có `nhip.py`), nối bằng `acrossfade` 40–80 ms tại downbeat, kết bằng "button" trên downbeat; duck nhạc dưới VO **−8 đến −12 dB** (ffmpeg `sidechaincompress` hoặc đường volume theo timestamp whisper trong Remotion); mix cuối **−14 LUFS integrated, true peak ≤ −1 dBTP** (loudnorm 2 lượt). ffmpeg 9.0.2 trên máy đã có đủ filter.
10. **Pháp lý:** lưu bằng chứng license cho **từng file** (nguồn, phiên bản license, ngày, gói tài khoản, ảnh chụp/PDF); không bao giờ đăng ký Content ID nhạc stock/AI; nhạc AI thuần thường **không được bảo hộ bản quyền** (luật VN và Mỹ cần tác giả là người) → đối thủ dùng lại được.

---

## 0. Bối cảnh máy và ràng buộc (đo/đọc ngày 11/11/2026)

| Mục | Giá trị | Ảnh hưởng |
|---|---|---|
| GPU | RTX 3060 Ti **8 GB** (driver 610.88) | Chỉ model có chế độ 8 GB chính thức; XL/large loại |
| RAM | 32 GB | Đủ cho CPU offload |
| Ổ G | còn **38,3 GB**, ngưỡng `Check-Space` 25 GB → dư **13,3 GB** | Ràng buộc lớn nhất (mục 4.1) |
| Ổ C | còn 90,8 GB (ngưỡng 15) | Không dùng: mọi thứ Claude cài phải nằm trong `G:\Duc Viet\setup\CLAUDE` |
| Python | CPython 3.12.16 portable (librosa 1.0, numba, scipy, soundfile) | Có sẵn phân tích beat; **venv do uv tạo bị Smart App Control chặn** (`_GAC-LAI.md` #1) → ưu tiên gói có `python_embedded` (python.org, có chữ ký) |
| ffmpeg | 9.0.2 full build (winget) | Có `sidechaincompress`, `loudnorm`, `ebur128`, `acrossfade`, `adelay`, `amix`, `afade`, `atrim`, `apad` |
| Script | `scripts\nhip.py` (tempo, beats, downbeats, onsets, năng lượng theo frame) | Dùng lại cho chọn/cắt nhạc |
| Remotion | `<Audio>` từ `@remotion/media` (`trimBefore`, `volume` theo frame, `loop`, `from`) | Duck/SFX làm được trong composition |
| Luật xưởng | Âm thanh làm **cuối**, đặt ở **CapCut**; xưởng xuất kèm danh sách cue (notes D/E) | Pipeline giao WAV + cue list, không ghi vào project CapCut |

---

## 1. Model tạo nhạc chạy LOCAL

### 1.1 Bảng so sánh

Ký hiệu cột "MagentX dùng thương mại": ✅ được · ⚠️ được có điều kiện · ❌ không.

| Model | Repo · ⭐ · cập nhật gần nhất | License code / weights | MagentX dùng thương mại | VRAM · vừa 8 GB? | Dung lượng | Tốc độ | Lời / không lời | Điều khiển | Cài trên Windows |
|---|---|---|---|---|---|---|---|---|---|
| **ACE-Step 1.5** (DiT 2B turbo/sft/base + LM 0.6B/1.7B/4B; XL 4B DiT ra 02/04/2026) | [ace-step/ACE-Step-1.5](https://github.com/ace-step/ACE-Step-1.5) · 14,6k · tin mới nhất 2026-04-02 (XL) | MIT / MIT | ✅ MIT; model card: train trên nhạc có license + royalty-free/public domain + tổng hợp MIDI→audio (**tác giả tự công bố**, không có kiểm toán độc lập, không bồi hoàn) | Tiêu đề "< 4 GB". Bảng chính thức: **6–8 GB → DiT 2B turbo + LM 0.6B, backend `pt`**; ≤ 6 GB → tắt LM, INT8 + offload toàn phần. XL ❌ (≥ 12 GB có offload) | Repo chính 10,09 GB = turbo 4,79 + LM 1.7B 3,76 + Qwen3-Embedding 1,21 + VAE 0,34. **Cấu hình 8 GB: bỏ LM 1.7B → 6,34 GB; thêm LM 0.6B (1,37 GB) → 7,71 GB** + môi trường Python | A100 < 2 s/bài, RTX 3090 < 10 s/bài (paper). 3060 Ti có offload: **chưa có số đo** (ước 10–60 s cho clip 30–60 s) | Có lời (50+ ngôn ngữ, **tiếng Việt chưa được nêu**) + `[Instrumental]` | `bpm` 30–300, `key_scale`, `time_signature`, `audio_duration` 10–600 s, tag cấu trúc ([Intro] [Build] [Drop] [Outro] [Fade Out]…), repaint 3–90 s, cover, audio tham chiếu, seed, batch ≤ 8 (8 GB: 2), LoRA | **Gói portable 7z có `python_embedded`** + `start_api_server.bat` / `start_gradio_ui.bat`; hoặc `uv sync`. Cần CUDA 12.8. REST API `127.0.0.1:8001`. → **Dễ–Trung bình** |
| ACE-Step v1 (3.5B, 05/2025) | [ace-step/ACE-Step](https://github.com/ace-step/ACE-Step) | Apache-2.0 | ✅ | ~8 GB có offload (nguồn thứ ba) | — | — | Có lời | Tag + lời | Đã bị 1.5 thay → bỏ qua |
| **Stable Audio 3** (Small-Music 433M, Small-SFX 433M, Medium 1.4B; Large 2.7B chỉ qua API) — ra 20/05/2026 | [Stability-AI/stable-audio-3](https://github.com/Stability-AI/stable-audio-3) · 862 | MIT / **Stability AI Community License** (+ Gemma ToU cho T5Gemma) | ⚠️ chỉ khi **doanh thu MagentX + công ty liên kết < 1.000.000 USD/năm**, **đăng ký với Stability**, **ghi "Powered by Stability AI"** ở web/trang giới thiệu/tài liệu. Dữ liệu train: 806k bản AudioSparx có license + 473k bản Freesound CC0/CC-BY/Sampling+ | Đỉnh VRAM (đo trên H200): Small 1,7–2,4 GB (chạy CPU được); Medium 5,1–6,5 GB → vừa 8 GB **nhưng bắt buộc Flash-Attention 2** | Small ~1 GB, Medium ~3–6 GB (ước; chưa có số chính thức). Weights **gated** (đăng nhập HF + đồng ý) | H200: Small 0,46 s/30 s; Medium 0,65 s/30 s. Máy thường: chưa có số | Không lời (nhạc + SFX) | Prompt chữ (ghi BPM trong prompt, vd "120 BPM"), độ dài theo giây (Small ≤ 120 s, Medium ≤ 380 s), inpaint nhiều đoạn, nối tiếp, audio-to-audio, LoRA | `uv sync` (torch 2.7.1 cu126); repo không nói Windows; flash-attn Windows chỉ có wheel cộng đồng (không chữ ký → rủi ro Smart App Control) → **Khó (Medium), TB (Small CPU)** |
| Stable Audio Open 1.0 (2024) / Open Small (341M, 05/2025) | [Stability-AI/stable-audio-tools](https://github.com/Stability-AI/stable-audio-tools) · 3,9k | MIT / Community License | ⚠️ như trên | 1.0 vừa 8 GB fp16 (ước) | — | — | Không lời, tối đa 47 s (1.0) / 11 s (Small) | Prompt + BPM | Đã bị SA3 thay → bỏ qua |
| MusicGen / AudioCraft (Meta) | [facebookresearch/audiocraft](https://github.com/facebookresearch/audiocraft) · 23,8k · ít cập nhật | MIT / **CC-BY-NC 4.0** | ❌ **cấm thương mại** | small/medium vừa 8 GB (ước) | — | — | Không lời, 32 kHz | Prompt, giai điệu mẫu (melody), JASCO (hợp âm/trống) | Yêu cầu Python 3.9 + torch 2.1 (cũ) → khó với Py 3.12 |
| YuE / YuE2 | [multimodal-art-projection/YuE](https://github.com/multimodal-art-projection/YuE) · 13,4k · 2026-10-06 | Apache-2.0 / **CC BY-NC 4.0 + quyền riêng cho cá nhân/creator**; **công ty phải liên hệ mua license** | ❌ (MagentX là công ty) | Chính thức: Linux, 24 GB. Bản lượng tử exllamav2 (cộng đồng) ~8 GB nhưng **2–2,5 giờ cho 2 bài 40–50 s** (nguồn thứ ba) | — | Rất chậm trên 8 GB | Chủ yếu bài hát có lời; instrumental qua skill từ 25/09/2026 | Genre tag + lời, cover zero-shot | Chỉ qua công cụ cộng đồng (Pinokio, YuE-UI) → Khó |
| DiffRhythm v1.2 / DiffRhythm 2 | [ASLP-lab/DiffRhythm](https://github.com/ASLP-lab/DiffRhythm) · 2,4k · v1.2 2025-05-09; DR2 (paper 10/2025, HF `ASLP-lab/DiffRhythm2`) | Apache-2.0 / Apache-2.0 | ✅ về license; dữ liệu train không công bố rõ | **Tối thiểu 8 GB với `--chunked`** (sát nút) | — | "Rất nhanh" (không có số) | Bài có lời + chế độ instrumental | Lời dạng LRC + style prompt hoặc audio tham chiếu; 95 s (base) / 285 s (full); DR2 tới 210 s | Python 3.10 + **eSpeak NG** + biến môi trường + reboot → TB–Khó |
| HeartMuLa 3B (01/2026) | [HeartMuLa/heartlib](https://github.com/HeartMuLa/heartlib) · 3,8k · 2026-09-16 | Apache-2.0 / Apache-2.0 (từ 20/01/2026) | ✅ về license | bf16 ~15 GB; `--lazy_load` 6–8 GB (chưa kiểm chứng); RTF ≈ 1 | — | Bằng thời lượng bài | Thiên về bài có lời | Tag + [Intro]/[Chorus], tối đa 240 s | Không có hướng dẫn Windows → Khó |
| SongGeneration / LeVo 2 (Tencent) | `tencent-ailab/SongGeneration` — **404 khi kiểm 11/11/2026** | License riêng, các nguồn mâu thuẫn | ❌ (không xác minh được) | base 10 GB, large/v2-large 22 GB | — | — | `--bgm` instrumental | — | Loại |
| SongBloom (Tencent, NeurIPS 2025) | `tencent-ailab/SongBloom` — **404**; một mirror HF nói tác giả đã xoá (08/2026) | "other" | ❌ | — | — | — | Có lời | Cần 10 s audio mẫu | Loại |
| InspireMusic (Alibaba) | chuyển về `QwenAudio/FunMusic`; roadmap cuối 02/2025 | Apache-2.0 / **"chỉ cho mục đích nghiên cứu"** | ❌ | Không nêu | — | — | Không lời, 30 s (bản Long vài phút) | Prompt | flash-attn 2.6 + pynini (conda), Linux → Loại |
| Magenta RealTime 2 (Google) | [magenta/magenta-realtime](https://github.com/magenta/magenta-realtime) · 1,9k | Apache-2.0 / chưa xác minh cho v2 | ⚠️ kiểm license weights | Real-time chỉ Apple Silicon; NVIDIA chạy offline | — | — | Không lời, kiểu "jam" | Prompt style | Không nói Windows; hợp nhạc sống hơn ads → bỏ |
| acestep.cpp (port GGML của ACE-Step 1.5) | [ace-step/acestep.cpp](https://github.com/ace-step/acestep.cpp) · 14 | chưa rõ | — | Không nêu | GGUF Q8: DiT 2,4 GB + encoder 0,75 + VAE 0,32 (+ LM) → **~4–5 GB** | — | Như ACE-Step | Như ACE-Step + server WebUI | Binary Windows host trên trang cá nhân, không chữ ký → **Smart App Control gần như chắc chặn**; còn non → chỉ dự phòng |

### 1.2 Vì sao chọn ACE-Step 1.5 (và không chọn cái khác)

- **License sạch nhất cho công ty:** MIT cả code lẫn weights, không trần doanh thu, không bắt ghi "Powered by", không giới hạn số nhân sự. Stable Audio 3 có dữ liệu train minh bạch hơn (AudioSparx + Freesound) nhưng license Community kéo theo đăng ký + dòng ghi công + trần 1 triệu USD.
- **Hợp 8 GB có tài liệu chính thức** (bảng GPU tier: 6–8 GB → turbo + LM 0.6B `pt`; ≤ 6 GB → tắt LM). YuE/HeartMuLa/SongGeneration đều cần ≥ 10–24 GB.
- **Điều khiển đúng thứ pipeline cần:** BPM, key, nhịp, độ dài tới từng giây, tag cấu trúc, `[Instrumental]`, repaint đoạn kết, seed cố định → tạo nhạc **đúng độ dài video và đúng lưới beat** ngay từ đầu, khỏi cắt nhiều.
- **Có REST API** (`POST /release_task` → `POST /query_result` → `GET /v1/audio`) + khoá API tuỳ chọn (`ACESTEP_API_KEY`) → Claude gọi được từ script, không cần UI.
- **Rủi ro còn lại:** chất lượng chỉ là tác giả tự đánh giá ("vượt phần lớn model thương mại" trên metric phổ biến) → **phải nghe thử**; dữ liệu train không kiểm toán độc lập; tiếng Việt chưa được xác nhận (với nhạc nền không lời thì không ảnh hưởng).

---

## 2. Dịch vụ AI nhạc ONLINE

| Dịch vụ | Giá (tham khảo 11/2026) | Quyền thương mại | Công ty (MagentX) dùng được? | API cho agent | Lưu ý |
|---|---|---|---|---|---|
| **Suno** | Free 0; **Pro $10/tháng ($8 nếu trả năm)**, 2.500 credit, **20 lượt tải/tháng**; **Premier $30 ($24 trả năm)**, 10.000 credit, 60 lượt tải, có Suno Studio | Free: không. Pro/Premier: có, **chỉ cho bài đã tải hợp lệ trong lúc đang đăng ký** (điều khoản hiệu lực 03/09/2026). Suno chuyển cho người trả phí quyền của Suno trên output | Có (không thấy giới hạn số nhân sự) | **Không có API công khai**; 01/07/2026 mở chương trình đối tác chọn lọc. "Suno API" bán ngoài là **không chính thức** → không dùng | 11/2025 Suno–Warner hoà giải, sẽ ra model "có license"; v5.x dự kiến bị khai tử, điều khoản cho model mới có thể khác. Nhạc 100% AI không được bảo hộ bản quyền theo chính tài liệu Suno |
| Udio | — | Sau khi hoà giải với UMG (cuối 10/2025) **tắt tải về**; nền tảng mới "vườn kín", điều khoản chưa công bố | ❌ cho ads (không tải ra được) | Không | Bài tạo trên model cũ: không chắc dùng thương mại được |
| **ElevenLabs Music** (v2 05/2026) | Starter $6, Creator $22, Pro $99, **Scale $299**, **Business $990**/tháng; ~900 credit/phút nhạc | Train trên dữ liệu có license (Merlin, Kobalt). Gói trả phí không cần ghi công; mọi gói trừ Enterprise **loại trừ film, TV, radio, game studio** | **Free/Starter/Creator/Pro = "chỉ cá nhân"**; công ty < 10 người → **Scale**; < 50 người → **Business** | Có (ElevenAPI) | Đắt cho công ty; cấm tên nghệ sĩ/bài hát trong prompt |
| Stable Audio (stableaudio.com; model Large API) | Nguồn thứ ba: Solo ~$12, Session ~$30, Producer ~$90, Studio ~$199/tháng (đổi 08/2026) | Gói trả phí có dòng "commercial license"; free = phi thương mại | Kiểm trang giá | Large qua API Stability | Model mở chạy local: xem mục 1 |
| Mubert (Render) | Các nguồn mâu thuẫn: ~$11,69–$14 / ~$32–$39 / ~$149–$199 | Gói Creator có thể bị ghi "non-commercial"; ads cần gói cao hơn (Pro/Business) | Business | API (giá liên hệ; có nguồn nói từ ~$49/tháng — chưa kiểm chứng) | Không cấp Content ID |
| Soundraw | ~$11–17/tháng (Creator) | Creator được nói là gồm nền nhạc cho ads/social; Artist cho phát hành DSP | Kiểm điều khoản | Gói API giá liên hệ | Nguồn thứ ba mâu thuẫn về "vĩnh viễn sau khi huỷ" |
| Beatoven.ai | ~$7–20/tháng, tính theo phút | Gói trả phí có license thương mại (nguồn nói vĩnh viễn) | Kiểm điều khoản | API theo yêu cầu (có cả SFX, model Maestro) | Giá/điều khoản các nguồn mâu thuẫn |

Kết luận online: **chỉ Suno Pro đáng giữ làm "đường thứ hai"** (rẻ, chất lượng cao, có lời tiếng Việt). ElevenLabs bị giới hạn "cá nhân" ở gói rẻ; Udio không tải được; Mubert/Soundraw/Beatoven không hơn thư viện miễn phí + ACE-Step cho nhạc nền 10–60 s.

---

## 3. Thư viện royalty-free

### 3.1 Nhạc

| Thư viện | License | Ads của công ty, mọi nền tảng? | Ghi công | API / link ổn định cho agent | Ghi chú |
|---|---|---|---|---|---|
| **Pixabay Music** | Pixabay Content License: thương mại & phi thương mại, sửa/ghép thoải mái | ✅ (khi nằm trong tác phẩm mới — không bán/phân phối file âm thanh trơn) | Không cần | ❌ **API chỉ có ảnh + video**; điều khoản **cấm bot, tải hàng loạt, cào dữ liệu** → **Việt tải tay** | Một số tác giả tự đăng ký Content ID → có thể bị claim trên YouTube; lưu **giấy chứng nhận license** (Pixabay cấp) để khiếu nại |
| **Mixkit** | Stock Music Free License | ✅ (các nguồn nói gồm ads online; hàng "Restricted" thì chỉ phi thương mại) | Không cần | ❌ không có API → tải tay | Trang license chính thức chỉ hiện tên license, phải mở từng trang "View License" để lưu bản |
| YouTube Audio Library | License riêng của YouTube (+ một số bài CC BY) | ⚠️ **Chỉ an toàn trên YouTube** (trang trợ giúp chỉ nói "copyright-safe" + bảo vệ Content ID trên YouTube; không cấp quyền nền tảng khác) | Bài CC: ghi trong mô tả | ❌ trong YouTube Studio, cần đăng nhập | **Không dùng cho ads Meta/TikTok** |
| Free Music Archive | Theo từng bài (nhiều CC BY-NC/ND) | ⚠️ chỉ bài CC0/CC BY; bỏ NC, bỏ ND (ghép vào video = phái sinh) | CC BY phải ghi | Không tìm thấy tài liệu API chính thức hiện hành → tải tay | Dùng bộ lọc License trên web |
| Uppbeat | Free: mỗi lần tải có mã credit phải dán vào mô tả | ❌ gói Free; ads/khách hàng cần gói **Business** (~$28–32/tháng, nguồn thứ ba) | Free bắt buộc | ❌ | |
| Incompetech (Kevin MacLeod) | Miễn phí CC BY (phải ghi công) hoặc **Standard License trả phí** (không ghi công; trang ghi rõ dùng cho quảng cáo radio/TV) | ✅ nếu ghi công đúng / hoặc mua Standard | CC: bắt buộc | Link MP3 trực tiếp ổn định nhiều năm | Ads 9:16 khó chèn ghi công → nếu dùng thì mua Standard |
| TikTok Commercial Music Library | License của TikTok | ⚠️ **Chỉ trên TikTok** (kể cả ads tự phục vụ; chiến dịch Reservation phải xin) | Không | Trong TikTok | Cùng creative chạy Meta/YouTube → không được |
| **CapCut "Commercial sounds"** | CapCut Materials License (cập nhật 25/07/2023) | ⚠️ **Chỉ đăng lên CapCut, TikTok, TikTok for Business** | Không | Trong CapCut | Tab "Sounds" thường = **phi thương mại**; **trộn 1 asset phi thương mại → cả video chỉ được dùng cá nhân** |
| Meta Sound Collection | Điều khoản Sound Collection (16/03/2022) | ⚠️ **Chỉ trong nội dung đăng trên sản phẩm Meta**; trợ giúp Instagram nói dùng được cho ads | Không | Trong Meta | Không dùng tách khỏi sản phẩm Meta |
| Epidemic Sound (trả phí) | Gói Creator/Pro (cá nhân), **Business/Business Plus/Enterprise (công ty)** | ✅ theo gói; ads trả tiền của công ty → Business trở lên (giá nguồn thứ ba ~$10–100/tháng, kiểm lại) | Không | ✅ **MCP connector trong danh mục Claude (31/08/2026)**: tìm theo mood/BPM/genre/key/nhạc tham chiếu, **cắt độ dài giữ build/drop**, stems; tải cần gói trả phí. Có cả **API** (tầng free cho dev; production theo hợp đồng đối tác) | Hợp tự động hoá nhất trong các thư viện |
| Artlist (trả phí) | Creator Pro / Social Creator / Enterprise | ✅ (Artlist nói license phủ thương mại mọi nền tảng; công ty lớn → Enterprise) | Không | MCP (`mcp.artlist.io/mcp`): **chỉ tìm**, tải vẫn làm trên artlist.io; API Enterprise | Notes D: video ref dùng Artlist MCP |

### 3.2 SFX

| Nguồn | License | Ads công ty | Ghi công | Agent tự lấy được? | Ghi chú |
|---|---|---|---|---|---|
| **Sonniss GDC Game Audio Bundle** (2015–2024 + 2026; ~207 GB cho 2015–2024) | Royalty-free, thương mại, **trọn đời, không giới hạn dự án**; FAQ nêu rõ video YouTube kiếm tiền và **quảng cáo** | ✅ | Không | Link ZIP trực tiếp ổn định (`downloads.sonniss.com`) + torrent chính thức | **Cấm phân phối lại dạng SFX** (kể cả đã sửa), **cấm train AI**. Có bảng track list (Google Sheets) → chọn đúng phần, không tải hết |
| **Freesound** | Theo từng file: **CC0** (tự do), CC BY 4.0 (ghi công), CC BY-NC 4.0 (cấm thương mại), Sampling+ (cũ; **cấm quảng cáo**) | ✅ CC0; CC BY nếu ghi công; ❌ NC & Sampling+ | Theo file | API v2: token cho tìm + preview; **OAuth2 cho file gốc**; 60 req/phút, 2.000/ngày. **Điều khoản API: dùng thương mại thoả thuận riêng với UPF** | An toàn nhất: Việt tải tay CC0 qua web, agent quản lý local. Raw sound có thể dính Content ID |
| Mixkit SFX | Sound Effects Free License | ✅ | Không | Tải tay | |
| Pixabay SFX | Pixabay Content License | ✅ | Không | Tải tay (cấm bot) | |
| Openverse (tìm kiếm CC) | Tổng hợp nhiều nguồn CC | Theo từng file | Theo file | Có API tìm audio | Chỉ dùng để khám phá; license lấy từ nguồn gốc |
| Tự tổng hợp bằng code | Của mình | ✅ | Không | ✅ | Notes A/D: click, whoosh, thump tổng hợp → không rủi ro pháp lý, hợp UI/motion |
| Stable Audio 3 Small-SFX (local, CPU) | Community License | ⚠️ (điều kiện mục 1) | "Powered by Stability AI" | ✅ | Để dành khi cần SFX "lạ" không có trong thư viện |
| BBC Sound Effects (RemArc) | **Phi thương mại** | ❌ | — | — | Không dùng cho ads |

### 3.3 Kết luận thư viện

- **Agent không nên tự tải từ web** (Pixabay cấm bot, Mixkit/FMA/YouTube không có API, Freesound API thương mại cần thoả thuận). Cách bền: **Việt tải tay 1 lần → thư viện local có catalog + bằng chứng license → agent tự chọn/cắt/mix**.
- Nguồn tự động hoá hợp lệ: **ACE-Step local**, **Sonniss** (link trực tiếp, tải 1 lần), **Epidemic MCP/API** (nếu mua).

---

## 4. ĐỀ XUẤT

### 4.1 Model local: cài **ACE-Step 1.5** — chỉ khi có chỗ ổ đĩa

**Tính dung lượng (G còn 38,3 GB; ngưỡng 25 GB → dư 13,3 GB):**

| Thành phần | Dung lượng | Ghi chú |
|---|---|---|
| `acestep-v15-turbo` (DiT 2B) | 4,79 GB | bắt buộc |
| `Qwen3-Embedding-0.6B` (text encoder) | 1,21 GB | bắt buộc |
| `vae` | 0,34 GB | bắt buộc |
| `acestep-5Hz-lm-0.6B` | 1,37 GB | tuỳ chọn (bật "thinking"/lập kế hoạch cấu trúc) |
| ~~`acestep-5Hz-lm-1.7B`~~ | ~~3,76 GB~~ | **không tải** (dành cho 12–16 GB) — mặc định tự tải kèm, phải chặn |
| Gói portable đã giải nén (`python_embedded` + torch CUDA 12.8 + code) | **~5–7 GB (ước — README không ghi)** | |
| File `ACE-Step-1.5.7z` | **chưa rõ (ước 3–5 GB)**, chỉ tạm thời | xoá ngay sau khi giải nén |
| **Tổng ổn định** | **~11,5–14 GB** | vượt hoặc sát mức dư 13,3 GB |
| **Đỉnh lúc cài** | **~15–19 GB** | **vượt** |

→ **Điều kiện tiên quyết:** Việt giải phóng **≥ 8 GB trên G** (để G ≥ ~46 GB trước khi cài) hoặc chốt ngưỡng mới. Không có thì **không cài**, dùng thư viện + Suno (mục 4.3).

**Kế hoạch cài chính xác (chưa chạy — chờ Việt duyệt):**

```
G:\Duc Viet\setup\CLAUDE\
  tools\ace-step\          ← giải nén ACE-Step-1.5.7z (python_embedded, code, .bat)
  models\ace-step\         ← ACESTEP_CHECKPOINTS_DIR: acestep-v15-turbo\  vae\  Qwen3-Embedding-0.6B\  [acestep-5Hz-lm-0.6B\]
  cache\hf\                ← HF_HOME (đã có trong env.ps1)
  scripts\nhac_ace.py      ← client REST: gửi brief → chờ → tải WAV (Claude viết)
  scripts\cat_nhac.py      ← cắt/nối theo downbeat (mục 5.6)
  scripts\tron_am.ps1      ← duck + SFX + loudnorm bằng ffmpeg (mục 5.7–5.9)
```

1. `. "G:\Duc Viet\setup\CLAUDE\env.ps1"; Check-Space 19` → phải qua (G ≥ 44 GB). Không qua → **dừng**.
2. Tải **duy nhất** link `ACE-Step-1.5.7z` ghi trong README GitHub chính thức (`files.acemusic.ai`; README cảnh báo có domain giả). Đặt ở `tools\ace-step\_tai\`. Có SHA256 thì so; quét Defender (`Start-MpScan -ScanType CustomScan -ScanPath ...`).
3. Giải nén vào `tools\ace-step\` (thử `tar -xf` có sẵn của Windows 11 — libarchive đọc được .7z, **kiểm khi cài**; không được thì hỏi Việt trước khi cài 7-Zip) → **xoá file .7z**.
4. Tạo `.env` trong `tools\ace-step\`: `ACESTEP_CHECKPOINTS_DIR=G:\Duc Viet\setup\CLAUDE\models\ace-step`, host `127.0.0.1`, cổng 8001, `ACESTEP_API_KEY=<chuỗi ngẫu nhiên>`; tắt tự cập nhật nếu có tuỳ chọn; backend LM `pt` (vLLM không dùng trên Windows).
5. Tải model **có chọn lọc** (không để tự tải gói 10 GB kèm LM 1.7B):
   `python_embedded\python.exe -c "from huggingface_hub import snapshot_download as s; s('ACE-Step/Ace-Step1.5', allow_patterns=['acestep-v15-turbo/*','vae/*','Qwen3-Embedding-0.6B/*'], local_dir=r'G:\Duc Viet\setup\CLAUDE\models\ace-step')"`
   (gọi qua `python.exe` có chữ ký thay vì `hf.exe`/`huggingface-cli.exe` — các launcher .exe do pip sinh ra không có chữ ký, dễ bị Smart App Control chặn; README còn có `acestep-download --model …`). Kiểm tên thư mục model mà code mong đợi trước khi tải. LM 0.6B: tải sau (`ACE-Step/acestep-5Hz-lm-0.6B`), chỉ khi nghe thử thấy bản không-LM thiếu cấu trúc.
6. Chạy `start_api_server.bat` → `GET /health` → **benchmark**: clip 30 s và 60 s, `[Instrumental]`, turbo 8 step, batch 1 → ghi thời gian + đỉnh VRAM (`nvidia-smi --query-gpu=memory.used --format=csv -lms 500`) vào notes này.
7. **Nghe thử go/no-go:** 10 brief MagentX × 2 seed → Việt chấm. < 50% dùng được → gỡ (xoá `tools\ace-step` + `models\ace-step`), quay về thư viện + Suno.
8. Cập nhật `README.md` (bảng thư mục) + `_TONG-KET.md`.

**Điều kiện dừng:** Smart App Control chặn `python.exe`/DLL của gói → **dừng, báo Việt, không tắt SAC**. Server không bind 127.0.0.1 → dừng.

**Gỡ:** xoá `tools\ace-step` và `models\ace-step` là sạch (không đụng registry, không ghi ra ngoài `G:\Duc Viet\setup\CLAUDE`).

**Stable Audio 3:** chưa cài. Xem lại khi (a) MagentX xác nhận doanh thu < 1 triệu USD/năm và chấp nhận đăng ký + dòng "Powered by Stability AI", và (b) cần SFX tạo mới (Small-SFX chạy CPU, ~1 GB).

### 4.2 Thư viện miễn phí cho việc thương mại

1. **Nhạc:** Pixabay Music + Mixkit Music → Việt tải tay **bộ khởi đầu 40–60 bài**, chia theo mood MagentX (minimal tech / tự tin / cảm hứng / ấm / dồn nhịp / ambient dưới VO), ưu tiên **instrumental**, có bài 90/100/120 BPM. Mỗi bài kèm bằng chứng license.
2. **SFX:** Sonniss GDC (chọn vài phần theo track list, giới hạn 2–5 GB vì ổ G) + Freesound CC0 + Mixkit SFX. Bộ khởi đầu ~150–300 file: whoosh ×20, impact/hit/boom ×15, riser ×10 (dài 2/4/8 phách), click/tick/pop UI ×20, gõ phím ×5, sparkle/shimmer ×10, swipe/giấy/foley ×10, sub-drop ×5, reverse cymbal ×5.
3. **Theo nền tảng** (chỉ khi creative chạy **duy nhất** nền tảng đó): TikTok CML / CapCut Commercial (chỉ TikTok/CapCut); Meta Sound Collection (chỉ Meta).
4. **Nếu có ngân sách:** Epidemic Sound Business + MCP connector → agent tìm theo BPM/key/mood và cắt độ dài tự động; thay được phần lớn bước 5.3–5.6.

Catalog (`catalog.json`) — trường tối thiểu:

```json
{ "file": "nhac/pixabay_minimal-tech_120.mp3", "nguon": "pixabay", "url": "...", "license": "Pixabay Content License",
  "bang_chung": "license/pixabay_minimal-tech_120.pdf", "ngay_tai": "2026-11-12", "nen_tang": ["all"], "ghi_cong": null,
  "bpm": 120.0, "key": "A minor", "dai_s": 142.3, "co_loi": false, "mood": ["minimal", "tu-tin"],
  "nang_luong_bar": [0.31, 0.35, ...], "lufs": -13.2 }
```

SFX thêm `loai`, `dai_ms`, **`dinh_ms`** (vị trí đỉnh tính từ đầu file — đặt SFX theo đỉnh, không theo đầu file; notes A/E).
Vị trí thư viện: **Việt chỉ định** (luật xuất file) — gợi ý `G:\Duc Viet\MagentX\Am-thanh\` hoặc `G:\Duc Viet\setup\CLAUDE\thu-vien-am\` (tính vào hạn mức ổ G).

### 4.3 Khi nào dùng Suno

| Dùng Suno | Không cần Suno |
|---|---|
| Cần **lời hát**, jingle có tên MagentX/khoá học, **lời tiếng Việt** | Nhạc nền không lời dưới VO (thư viện / ACE-Step đủ) |
| Ads "hero" nhạc là nhân vật chính (MV, brand film) và ACE-Step chưa đạt | Ads 10–30 s cần đúng BPM/độ dài nhanh |
| Cần nhiều biến thể cùng chủ đề cho A/B test (2.500 credit/tháng) | Creative chạy đa nền tảng mà không muốn lo điều khoản đổi |

Quy tắc khi dùng: gói **Pro/Premier đang hoạt động lúc tạo VÀ lúc tải**; mỗi lần tải trừ hạn mức (Pro 20/tháng); lưu link bài + prompt + ngày + hoá đơn gói; không ghi tên nghệ sĩ/bài hát có thật trong prompt; không đăng ký Content ID/không phát hành lên Spotify; **đọc lại suno.com/terms trước mỗi chiến dịch** (model "có license" sắp thay v5.x). Viết prompt bằng skill **`suno-prompting-byviet`** (khoá BPM + bar map để cắt khớp timecode), rồi đưa qua đúng pipeline cắt/mix bên dưới.

### 4.4 Không dùng cho ads MagentX

MusicGen/AudioCraft (CC-BY-NC) · YuE/YuE2 (CC BY-NC với công ty) · InspireMusic (chỉ nghiên cứu) · SongGeneration/SongBloom (repo mất, license không rõ) · Udio (không tải được) · YouTube Audio Library ngoài YouTube · Uppbeat Free · Freesound CC BY-NC & Sampling+ · CC BY-ND (bất kỳ nguồn) · BBC SFX · nhạc tab "Sounds" của CapCut · "Suno API" không chính thức.

---

## 5. QUY TRÌNH "BRIEF → NHẠC" (từng bước)

### 5.1 Phiếu brief âm thanh (hỏi gọn 1 lần)

| Trường | Ví dụ | Vì sao |
|---|---|---|
| Nền tảng chạy | TikTok + Meta + YouTube | Lọc license (mục 3) |
| Độ dài video / có co giãn ±1 s? | 30 s, co được | Chọn số bar tròn |
| fps | 30 (`viet.config.json`) | Lưới frame |
| Có VO? file VO + timestamp từ whisper | có | Duck |
| Mood (3 tính từ) | tối giản · tự tin · premium | Prompt/tìm thư viện |
| Đường năng lượng | hook mạnh 0–2 s → giữ dưới VO → bung ở reveal 22 s → CTA "button" 28 s | Chọn/tạo cấu trúc |
| BPM mong muốn / bài tham chiếu | 100–120 | Lưới beat |
| Mốc bắt buộc rơi đúng beat | logo 22,0 s; CTA 28,0 s | Đặt downbeat |
| Lời hát? | không | Thư viện/ACE-Step vs Suno |
| Ngân sách / nguồn được phép | free + Suno Pro | Cây quyết định |

Gu âm thanh MagentX (đề xuất, chờ Việt chốt — khớp brand nền #022A32, tối giản kiểu Apple): electronic tối giản, sub bass ấm, pluck/pad sạch, hi-hat gọn, 95–120 BPM; tránh EDM drop rẻ tiền, tránh âm sắc game/cartoon (notes B).

### 5.2 Chọn BPM theo khung hình (30 fps)

Công thức: `frame/phách = 1800 / BPM`, `frame/bar (4/4) = 7200 / BPM`, `giây/bar = 240 / BPM`.

| BPM | frame/phách | frame/bar | giây/bar | Ghi chú |
|---|---|---|---|---|
| 60 | 30 | 120 | 4,000 | chậm, cảm xúc |
| 75 | 24 | 96 | 3,200 | |
| 80 | 22,5 | 90 | 3,000 | bar nguyên frame |
| 90 | **20** | 80 | 2,667 | ✓ |
| 100 | **18** | 72 | 2,400 | ✓ |
| 120 | **15** | 60 | 2,000 | ✓ dễ tính nhất |
| 128 | 14,06 | 56,25 | 1,875 | ✗ trôi dần — tránh nếu cắt hình theo beat |
| 144 | 12,5 | 50 | 1,667 | bar nguyên frame |
| 150 | **12** | 48 | 1,600 | ✓ |

Độ dài nhạc: `n_bar = round(L × BPM / 240)`, `L_nhạc = n_bar × 240 / BPM` (+ đuôi 0,5–1,5 s). Ví dụ 30 s @ 120 BPM = 15 bar → dùng **16 bar = 32 s**, kết "button" ở đầu bar 16 (31,0 s… chỉnh video theo nhạc, không ngược lại). Đổi cảnh ở **đầu bar** (luật xưởng: 1 bar = 240/BPM giây).

### 5.3 Cây quyết định nguồn

1. Cần lời / jingle / lời Việt → **Suno Pro** (4.3).
2. Không lời → tìm trong **catalog local** (lọc `nen_tang` hợp lệ, `co_loi=false`, BPM ±4 hoặc ×2/÷2, mood).
3. Không có bài đủ điểm → **ACE-Step** (nếu đã cài) tạo 2–4 ứng viên đúng BPM/độ dài.
4. Vẫn không đạt / ads hero → Suno instrumental hoặc Epidemic (nếu có gói).

### 5.4 Tạo bằng ACE-Step (payload mẫu cho `POST /release_task`)

```json
{
  "prompt": "minimal premium tech, warm deep sub bass, soft analog synth plucks, crisp tight hi-hats, airy pads, confident and calm, clean modern mix",
  "lyrics": "[Instrumental]\n[Intro - minimal pulse]\n[Build - rising]\n[Drop - confident]\n[Outro - clean button ending]",
  "audio_duration": 33,
  "bpm": 120,
  "key_scale": "A minor",
  "time_signature": 4,
  "inference_steps": 8,
  "batch_size": 2,
  "use_random_seed": false,
  "seed": 1234,
  "thinking": false,
  "audio_format": "wav"
}
```

Sau đó `POST /query_result {"task_id_list": ["<id>"]}` tới khi `status` = 1 → lấy `file` → `GET /v1/audio?path=<url-encoded>`. Lưu kèm `.json` (payload + seed + phiên bản model + ngày) cạnh file WAV. Đoạn kết chưa gọn → dùng `task_type` repaint trên 4–6 s cuối (tên tham số vùng repaint: kiểm `docs/en/API.md` khi cài). Tutorial: BPM 60–180, nhịp 4/4, độ dài 30–60 s là vùng ổn định nhất; không ghi tên nghệ sĩ.

### 5.5 Phân tích + chấm điểm ứng viên (librosa, đã có)

Chạy `scripts\nhip.py <bai.wav> <bai.json> 30` cho từng ứng viên, rồi chấm:

| Tiêu chí | Cách đo | Ngưỡng gợi ý |
|---|---|---|
| Khớp BPM | `|tempo − mục_tiêu|` (cho phép ×2/÷2) | ≤ 2 BPM (ACE-Step) / ≤ 4 BPM (thư viện, sẽ kéo bằng `playbackRate` ≤ 3%) |
| Vào nhanh | onset mạnh đầu tiên | < 0,5 s (ads không có intro dài) |
| Đường năng lượng | RMS trung bình mỗi bar so với đường brief (tương quan) | ≥ 0,6 |
| Có điểm kết tự nhiên | downbeat cuối còn đuôi ≥ 0,5 s rồi tắt dần | có |
| Không lời dưới VO | metadata `co_loi`; nghi ngờ → Việt nghe | false |
| Dải động | `ebur128` LRA | 4–10 LU |

Lấy top 2 → (nếu cần) Việt nghe 10 giây mỗi bài.

### 5.6 Cắt khớp độ dài, kết trên downbeat

Thứ tự ưu tiên:

1. **Tạo đúng độ dài** (ACE-Step `audio_duration` = n_bar × 240/BPM + đuôi) → chỉ cần cắt đuôi.
2. **Back-time:** chọn downbeat kết `e` của bài (sau nó có đuôi tự nhiên); điểm bắt đầu `o = e − T_hit` (T_hit = thời điểm "button" trong video). Nếu `o` trùng (±50 ms) một downbeat → cắt 1 nhát, đẹp nhất. Nếu không → fade-in 30–80 ms (chấp nhận được khi 1–2 s đầu có VO/hook che).
3. **Nối bỏ k bar giữa bài** (giữ hook đầu + đoạn kết thật): tìm cặp downbeat (a, b = a + k bar) mà bar quanh a và quanh b giống nhau nhất về hoà âm (chroma) → nối bằng crossfade đẳng công suất 40–80 ms **căn giữa downbeat**.

Phác thảo (chưa chạy, dùng JSON của `nhip.py`):

```python
# cat_nhac.py — phác thảo
import json, numpy as np, librosa
def bar_vec(C, t, t0, t1):
    m = (t >= t0) & (t < t1); v = C[:, m].mean(axis=1)
    return v / (np.linalg.norm(v) + 1e-9)
def tim_moi_noi(path, beats_json, k_bar, giu_dau_s=4.0):
    y, sr = librosa.load(path, sr=22050, mono=True)
    db = np.array(json.load(open(beats_json, encoding="utf-8"))["downbeats"])
    C = librosa.feature.chroma_cqt(y=y, sr=sr, hop_length=512)
    t = librosa.frames_to_time(np.arange(C.shape[1]), sr=sr, hop_length=512)
    best = None
    for i in range(1, len(db) - k_bar - 1):
        a, b = db[i], db[i + k_bar]
        if a < giu_dau_s: continue                       # không cắt vào hook
        s = (bar_vec(C, t, db[i-1], a) @ bar_vec(C, t, db[i+k_bar-1], b)     # bar trước mối nối
           + bar_vec(C, t, a, db[i+1]) @ bar_vec(C, t, b, db[i+k_bar+1]))    # bar sau mối nối
        if best is None or s > best[0]: best = (s / 2, a, b)
    return best   # (độ giống 0..1, a, b): giữ [0, a] + [b, hết]; < 0,85 → đổi k hoặc đổi bài
```

Thực thi bằng ffmpeg (a, b tính bằng giây; d = 0,06):

```powershell
ffmpeg -i nhac.wav -filter_complex "[0:a]atrim=0:$($a+0.03),asetpts=PTS-STARTPTS[h];[0:a]atrim=start=$($b-0.03),asetpts=PTS-STARTPTS[t];[h][t]acrossfade=d=0.06:c1=qsin:c2=qsin[o]" -map "[o]" -c:a pcm_s24le nhac_noi.wav
# cắt đúng độ dài L, fade-out ngắn chỉ để dọn đuôi (đuôi tự nhiên đã tắt dần)
ffmpeg -i nhac_noi.wav -af "atrim=0:$L,afade=t=out:st=$($L-0.4):d=0.4" -c:a pcm_s24le nhac_fit.wav
```

Quy tắc tai nghe: không fade-out dài kiểu "radio" cho ads — kết bằng **hit/"button" trên downbeat + đuôi 0,5–1,5 s**; logo/CTA rơi đúng downbeat đó. Kéo tempo bằng `playbackRate`/`atempo` chỉ ≤ 3% (hơn sẽ nghe ra).

### 5.7 Duck nhạc dưới VO

Mức gợi ý (khớp notes B/E): nhạc nền dưới VO hệ số **0,3–0,4** (≈ −8 đến −10 dB so với lúc không có VO; tổng cách VO ~10–14 dB); attack 80–150 ms, release 300–450 ms; đoạn không VO (hook không lời, outro) nhạc lên lại.

**Cách A — ffmpeg sidechain (nhanh, tự động):**

```powershell
ffmpeg -i nhac_fit.wav -i vo.wav -filter_complex "[0:a]aresample=48000[m];[1:a]aresample=48000,asplit=2[vo][key];[m][key]sidechaincompress=threshold=0.03:ratio=6:attack=30:release=350:makeup=1:detection=rms[duck];[duck][vo]amix=inputs=2:normalize=0:duration=longest[mix]" -map "[mix]" -c:a pcm_s24le mix.wav
```

`threshold` phụ thuộc mức VO → đo VO trước (`ebur128`) rồi chỉnh; nghe thử chỗ VO ngắt câu (nhạc không được "thở" giật).

**Cách B — đường volume theo timestamp whisper (chính xác, deterministic; hợp Remotion và hợp giao CapCut):**

```tsx
import { Audio } from "@remotion/media";
import { interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import vo from "../../briefs/vo_doan.json"; // [{ "s": 0.42, "e": 2.95 }, ...] gộp từ whisper (khoảng nghỉ < 0,35 s thì nối)

const DUCK_DB = -9, ATT = 0.12, REL = 0.4;
const heSoDuck = (t: number) => {
  let db = 0;
  for (const { s, e } of vo) {
    db = Math.min(db, interpolate(t, [s - ATT, s, e, e + REL], [0, DUCK_DB, DUCK_DB, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  }
  return Math.pow(10, db / 20);
};
export const NhacNen: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return <Audio src={staticFile("am/nhac_fit.wav")} volume={0.45 * heSoDuck(f / fps)} />;
};
```

Volume trong Remotion đổi theo từng frame (33 ms ở 30 fps) → giữ ramp ≥ 3 frame để không lộ bậc. Giao CapCut: render riêng `nhac_duck.wav` (đã duck) đặt từ 00:00:00 trên track nhạc, Việt khỏi keyframe tay.

### 5.8 Lớp SFX khớp chuyển cảnh

| Loại | Đặt ở đâu | Mức | Mẹo |
|---|---|---|---|
| Whoosh | cú cắt / camera lướt | dưới VO thấp; high-pass 150–200 Hz | **đỉnh** rơi đúng frame cắt (≈ 1 frame sau hình; dịch file sớm `dinh_ms`, notes E `SOUND_LEAD_F = 4`) |
| Impact / hit / sub-drop | logo, reveal, chữ chốt — **trên downbeat** | cao hơn nền 3–6 dB tại đỉnh | 1 lần cho mỗi cao trào |
| Riser | 1–2 bar trước drop/reveal | tăng dần, **cắt cứng đúng frame impact** | độ dài riser = số phách × 1800/BPM frame |
| Click / tick / pop | chữ bật, UI, con trỏ | nhỏ (0,2–0,35) | luân phiên 2–3 take; chuỗi dày: xen 2 sample, giảm 0,40 → 0,25 (notes B "chống súng máy") |
| Sparkle / shimmer | ánh sáng, glow chữ chốt | nhỏ | hiếm |
| Foley thật | hành động thật (gõ phím, giấy) | tự nhiên | âm sắc thật, không cartoon |

Luật: SFX chỉ khi **có nguyên nhân trên hình**; không cùng một whoosh cho mọi cut (notes E BANNED); tối đa ~1 SFX nổi bật mỗi 0,5 s; không chồng > 2 SFX một lúc; làm âm **sau khi khoá hình**, hình đổi → dò lại cả bảng.

Bảng cue trung tâm (Remotion, theo notes B — không viết frame tuyệt đối):

```tsx
const LEAD = (ms: number) => Math.round((ms / 1000) * 30);
const SFX = [
  { from: SHOTS.reveal.from, src: "sfx/impact_03.wav", vol: 0.55, dinhMs: 20 },   // logo trên downbeat
  { from: SHOTS.cut2.from,   src: "sfx/whoosh_07.wav", vol: 0.35, dinhMs: 130 },  // cắt 2
];
// <Sequence from={s.from - LEAD(s.dinhMs)}><Audio src={staticFile(s.src)} volume={s.vol} /></Sequence>
```

Giao CapCut: xuất thêm `cue.csv` (timecode mm:ss:ff, file, mức dB, lý do) — đúng luật "xưởng xuất danh sách cue, Việt đặt trong CapCut".

### 5.9 Loudness cuối (−14 LUFS, ≤ −1 dBTP)

YouTube chuẩn hoá quanh −14 LUFS; TikTok/Instagram/Facebook không công bố chuẩn chính thức → **−14 LUFS integrated, true peak ≤ −1 dBTP** là quy ước an toàn đang dùng ở notes A/D/E. Mức tham khảo khi mix: VO short-term ≈ −14 đến −12 LUFS; nhạc dưới VO thấp hơn VO 10–14 dB; LRA 5–9 LU (điện thoại).

```powershell
# Lượt 1: đo (JSON in ra stderr)
ffmpeg -hide_banner -i mix.wav -af "loudnorm=I=-14:TP=-1.0:LRA=9:print_format=json" -f null -
# Lượt 2: áp số đo (thay các giá trị measured_* và offset); loudnorm nâng mẫu nội bộ → aresample về 48 kHz
ffmpeg -i mix.wav -af "loudnorm=I=-14:TP=-1.0:LRA=9:measured_I=-17.8:measured_TP=-3.1:measured_LRA=6.2:measured_thresh=-28.1:offset=0.3:linear=true:print_format=summary,aresample=48000" -c:a pcm_s24le mix_14.wav
# Kiểm
ffmpeg -hide_banner -nostats -i mix_14.wav -af ebur128=peak=true -f null -
# Ghép vào video Remotion (không encode lại hình)
ffmpeg -i video.mp4 -i mix_14.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -shortest video_final.mp4
```

Khi âm thanh mix trong CapCut: Claude chỉ **đo** file Việt xuất (`ebur128`, chỉ đọc MP4) rồi báo "tăng/giảm X dB".

### 5.10 Giao file

`nhac_fit.wav` (48 kHz/24-bit, đúng độ dài, bắt đầu 00:00:00) · `nhac_duck.wav` (nếu có VO) · `sfx_bed.wav` hoặc `cue.csv` · `beats.json` (để cắt hình theo beat) · `license_<video>.json` (danh sách mọi asset + bằng chứng, mục 6).

---

## 6. CHECKLIST PHÁP LÝ (mỗi video)

**Mỗi file nhạc/SFX**
- [ ] Ghi đủ: nguồn, URL, tên + phiên bản license, ngày tải, tài khoản/gói lúc tải; lưu PDF/ảnh chụp trang license (Pixabay: giấy chứng nhận; Sonniss: file license; Suno: hoá đơn gói + link bài).
- [ ] License cho phép: **thương mại**, **quảng cáo trả tiền**, **đúng nền tảng chạy ads**, **làm cho khách hàng** (nếu MagentX làm hộ khách), vẫn hiệu lực sau khi huỷ gói?
- [ ] Không NC (CC BY-NC, Sampling+), không ND (ghép vào video là phái sinh).
- [ ] CC BY → có câu ghi công theo đúng mẫu (tên, tác giả, link, license) ở caption/trang đích; ads không chèn được → đổi bài hoặc mua license không ghi công.
- [ ] Không dùng tách rời: không gửi file nhạc/SFX gốc cho khách, không đưa vào pack/template bán lại (Pixabay, Mixkit, Sonniss).
- [ ] Nền tảng-riêng: TikTok CML/CapCut Commercial **chỉ TikTok/CapCut**; Meta Sound Collection **chỉ Meta**; YouTube Audio Library **chỉ YouTube**. Không có asset CapCut tab "Sounds" trong video thương mại.

**Nhạc AI**
- [ ] License model cho công ty dùng thương mại: ACE-Step MIT ✅ · Stable Audio Community: doanh thu < 1 triệu USD/năm + đăng ký + "Powered by Stability AI" · CC-BY-NC (MusicGen, YuE) ❌.
- [ ] Dịch vụ online: đúng gói trả phí lúc tạo **và** lúc tải (Suno); gói hợp quy mô công ty (ElevenLabs: Scale/Business).
- [ ] Lưu prompt, seed, model + phiên bản, ngày, ảnh chụp điều khoản tại thời điểm tạo.
- [ ] Prompt không có tên nghệ sĩ, tên bài, lời bài hát người khác; không giả giọng người thật.
- [ ] Nghe soát: giai điệu/hook giống bài nổi tiếng → bỏ.
- [ ] Hiểu rằng nhạc 100% AI **khó/không được bảo hộ** (luật VN yêu cầu tác giả là cá nhân sáng tạo trực tiếp; Mỹ tương tự) → không độc quyền, người khác dùng lại được.
- [ ] Kiểm nhãn "nội dung AI" nếu nền tảng yêu cầu.

**Content ID / khiếu nại**
- [ ] Không bao giờ đăng ký Content ID / Rights Manager cho nhạc stock hay nhạc AI.
- [ ] Bị claim → khiếu nại kèm bằng chứng license (lý do lưu hồ sơ ở trên).

**Kho & công cụ**
- [ ] Pixabay: không bot, không tải hàng loạt. Freesound API dùng cho công ty → thoả thuận với UPF (hoặc tải tay). Sonniss: không phân phối lại, không train AI.
- [ ] Không dùng nhạc Việt/quốc tế đang phổ biến (kể cả "vài giây") khi chưa có license đồng bộ (sync) từ chủ quyền.

---

## 7. Cần Việt quyết

1. **Ổ G:** giải phóng ≥ 8 GB (hoặc đổi ngưỡng 25 GB) để thử ACE-Step 1.5? Hay chưa cài, chỉ dùng thư viện + Suno?
2. **Quy mô MagentX:** số nhân sự và doanh thu năm (< 1 triệu USD?) → quyết định Stable Audio (Community License) và ElevenLabs (Scale < 10 người / Business < 50 người).
3. **Ads chạy nền tảng nào** (TikTok riêng / Meta / YouTube / đa nền tảng)? Có làm ads cho **khách hàng** không?
4. **Thư viện âm** (nhạc + SFX + catalog + license) đặt ở folder nào?
5. Đã có gói trả phí nào (Suno, Epidemic, Artlist)? Có muốn bật **Epidemic MCP** (cần gói Business) không?
6. Mix âm cuối ở **CapCut** (như hiện tại, xưởng giao WAV + cue) hay để Remotion xuất luôn bản có tiếng?
7. Gu âm thanh MagentX ở mục 5.1 (electronic tối giản, 95–120 BPM, không EDM rẻ, không âm sắc game) — đúng ý chưa?

---

## 8. Nguồn (truy cập 11/11/2026)

**Model local**
- ACE-Step 1.5: https://github.com/ace-step/ACE-Step-1.5 · GPU tier: https://github.com/ace-step/ACE-Step-1.5/blob/main/docs/en/GPU_COMPATIBILITY.md · Cài đặt: https://github.com/ace-step/ACE-Step-1.5/blob/main/docs/en/INSTALL.md · API: https://github.com/ace-step/ACE-Step-1.5/blob/main/docs/en/API.md · Tutorial: https://github.com/ace-step/ACE-Step-1.5/blob/main/docs/en/Tutorial.md · Model card: https://huggingface.co/ACE-Step/Ace-Step1.5 · Dung lượng file: https://huggingface.co/api/models/ACE-Step/Ace-Step1.5/tree/main?recursive=true , https://huggingface.co/api/models/ACE-Step/acestep-5Hz-lm-0.6B/tree/main?recursive=true · Paper: https://arxiv.org/abs/2602.00744 · XL card: https://huggingface.co/ace-step/acestep-v15-xl-base
- acestep.cpp: https://github.com/ace-step/acestep.cpp
- Stable Audio 3: https://stability.ai/news-updates/meet-stable-audio-3-the-model-family-built-for-artistic-experimentation-with-open-weight-models · https://github.com/Stability-AI/stable-audio-3 · https://huggingface.co/stabilityai/stable-audio-3-medium · hướng dẫn local (nguồn thứ ba): https://aivideosensei.com/guides/stable-audio-3-local-setup
- Stability Community License: https://stability.ai/community-license-agreement · https://stability.ai/license
- stable-audio-tools: https://github.com/Stability-AI/stable-audio-tools · Stable Audio Open Small: https://huggingface.co/stabilityai/stable-audio-open-small
- AudioCraft/MusicGen: https://github.com/facebookresearch/audiocraft
- YuE: https://github.com/multimodal-art-projection/YuE · đánh giá 8 GB (nguồn thứ ba): https://www.tomsguide.com/ai/ive-been-using-this-free-ai-song-maker-to-create-tracks-and-the-quality-is-surprisingly-good
- DiffRhythm: https://github.com/ASLP-lab/DiffRhythm · DiffRhythm 2: https://huggingface.co/ASLP-lab/DiffRhythm2/blob/main/README.md , https://arxiv.org/pdf/2510.22950
- HeartMuLa: https://github.com/HeartMuLa/heartlib · VRAM (nguồn thứ ba): https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/media/media-heartmula
- SongGeneration 2 (nguồn thứ ba): https://gaga.art/blog/songgeneration-2/ · SongBloom mirror: https://huggingface.co/rtikw/SongBloom
- InspireMusic: https://github.com/FunAudioLLM/InspireMusic
- Magenta RealTime: https://github.com/magenta/magenta-realtime
- Tổng quan 2026 (nguồn thứ ba): https://medium.com/@aitoolscan/ace-step-1-5-vs-heartmula-the-state-of-local-ai-music-generation-in-2026-c37cb86351bf · https://www.spheron.network/blog/deploy-open-source-ai-music-generation-gpu-cloud-2026/

**Online**
- Suno giá: https://suno.com/pricing · quyền theo gói (nguồn thứ ba, cập nhật 28/10/2026): https://dynamoi.com/learn/ai-music-distribution/suno-commercial-rights-explained · API đối tác: https://www.digitalmusicnews.com/2026/07/03/suno-is-opening-an-api-partner-program/ , https://musicbusinessworldwide.com/suno-explores-developer-api-seeking-apps-that-unlock-experiences-generative-music-makes-possible-for-the-first-time
- Udio: https://www.digitalmusicnews.com/2025/11/03/umg-udio-vexing-questions-swirl/ · https://dynamoi.com/learn/ai-music-distribution/suno-vs-udio-for-commercial-distribution.html.md
- ElevenLabs Music: https://elevenlabs.io/music-terms · https://elevenlabs.io/pricing
- Stable Audio giá (nguồn thứ ba): https://costbench.com/software/ai-music-generators/stable-audio/ · https://costbench.com/changelog/stable-audio-price-increase-2026-08/
- Mubert (nguồn thứ ba): https://jackrighteous.com/ja/blogs/music-creation-process-guide/mubert-ai-review-licensing-limits-and-best-uses-for-creators · https://costbench.com/software/ai-music-generators/mubert/
- Soundraw (nguồn thứ ba): https://toolradar.com/tools/soundraw/pricing · https://costbench.com/software/ai-music-generators/soundraw/
- Beatoven (nguồn thứ ba): https://www.soundverse.ai/soundverse-vs-beatoven-ai · https://costbench.com/software/ai-music-apis/beatoven-ai/

**Thư viện**
- Pixabay: https://pixabay.com/service/terms/ · https://pixabay.com/service/license-summary/ · API: https://pixabay.com/api/docs/
- Mixkit: https://mixkit.co/license/ · https://mixkit.co/free-stock-music/
- YouTube Audio Library: https://support.google.com/youtube/answer/3376882
- Free Music Archive: https://freemusicarchive.org/faq/
- Uppbeat: https://uppbeat.io/pricing · https://licenseorg.com/guide/music-audio/uppbeat
- Incompetech: https://incompetech.com/music/royalty-free/licenses/
- Freesound: https://freesound.org/help/faq/ · API: https://freesound.org/docs/api/overview.html · Điều khoản API: https://freesound.org/help/tos_api/
- Sonniss GDC: https://sonniss.com/gameaudiogdc
- Epidemic Sound MCP: https://www.epidemicsound.com/tools/mcp/ · thông cáo: https://corporate.epidemicsound.com/press-and-media/press-releases/2026/epidemic-sound-launches-mcp-connector-in-claudes-directory/ · API: https://developers.epidemicsound.com/docs/
- Artlist MCP: https://help.artlist.io/hc/en-us/articles/38948588333469-Artlist-MCP-Connect-Claude-ChatGPT-and-VS-Code-to-Artlist · API: https://developer.artlist.io/
- CapCut Materials License: https://www.capcut.com/material-license-agreement
- Meta Sound Collection: https://www.facebook.com/sound/collection/terms · https://musicbusinessworldwide.com/meta-offers-royalty-free-music-library-to-instagram-reels-advertisers
- TikTok CML (nguồn thứ ba): https://www.foximusic.com/blog/commercial-music-licensing-tiktok-guide/ · https://www.soundstripe.com/blogs/tiktok-music-licensing-rules

**Kiến thức nội bộ đã dùng lại:** notes A (SFX đặt theo đỉnh đo được, loudnorm −14), notes B (từ vựng SFX promo, mức BGM 0,34 / SFX 0,2–0,6, chống "súng máy", bảng SFX trung tâm), notes D (âm thanh làm cuối, thư viện SFX riêng, Artlist/Epidemic MCP), notes E (#31 không cùng 1 whoosh, #34 `SOUND_LEAD_F = 4`, duck 0,3–0,4, −14 LUFS/−1 dBTP), `scripts\nhip.py`, skill Remotion `audio.md`.
