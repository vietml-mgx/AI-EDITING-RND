# H · Giọng đọc tiếng Việt (TTS) cho MagentX — nghiên cứu 2026-11-11

> **Chỉ nghiên cứu, chưa tải / cài / chạy gì.** Số sao, ngày cập nhật, license, dung lượng lấy trực tiếp từ GitHub API, Hugging Face API, PyPI và trang chính thức ngày 2026-11-11.
> **Điểm chất lượng (1–5) là ước lượng tổng hợp** từ model card, benchmark bên thứ ba và báo cáo cộng đồng — CHƯA nghe thử trên máy Việt. Phải nghe mù (mục 3.6) trước khi chốt giọng cho ads.
> Máy: Windows 11, RTX 3060 Ti 8 GB, 32 GB RAM, i5-12400F (6 nhân P, có AVX-VNNI). Ngân sách đĩa cho TTS: 6–8 GB, mọi thứ nằm trong `G:\Duc Viet\setup\CLAUDE`.

---

## 0. Kết luận nhanh

1. **Local chính: VieNeu-TTS v3 Turbo** (pnnbao97) — Apache-2.0 cả code lẫn weights, train từ đầu (không kế thừa license NC), 23 giọng preset Bắc/Trung/Nam **được phép dùng thương mại**, 48 kHz, clone giọng từ 3–8 s. Chạy **CPU không cần PyTorch** (ONNX, ~1 GB đĩa), GPU chỉ là tuỳ chọn.
2. **Local phụ (tuỳ chọn, nặng): VoxCPM2** (OpenBMB) — Apache-2.0, 30 ngôn ngữ có tiếng Việt, 48 kHz, "voice design" bằng mô tả chữ. Cần ~5–8 GB VRAM (sát trần 3060 Ti) và ~9–10 GB đĩa kèm PyTorch → **vượt ngân sách**, chỉ cài khi Việt duyệt nới.
3. **Local siêu nhẹ: Piper `vi_VN-vais1000-medium`** — 60 MB, CPU, dataset CC BY 4.0 (dùng thương mại được, ghi nguồn). Chất lượng thấp hơn hẳn → dùng làm giọng nháp (scratch VO) để dựng nhịp trước.
4. **Phần lớn model tiếng Việt "xịn" trên Hugging Face là NON-COMMERCIAL** (F5-TTS-Vietnamese, viXTTS, OmniVoice, valtec, VietTTS, MMS…) → KHÔNG dùng cho quảng cáo MagentX. Vài repo **gắn nhãn thương mại nhưng gốc là NC** (ZaloPay F5, Vira-TTS, KhanhTTS/g-omnivoice) → bẫy license.
5. **Fallback online tốt nhất: Google Cloud TTS Chirp 3 HD (vi-VN)** — miễn phí 1 triệu ký tự/tháng (~1.000 phút đọc), sau đó 30 USD/1 triệu ký tự. Cần diễn cảm kiểu quảng cáo hoặc clone giọng có hợp đồng: **ElevenLabs** (v3/v4/Flash v2.5 có tiếng Việt), gói Creator 22 USD/tháng.
6. **edge-tts** (giọng HoaiMy/NamMinh miễn phí) dùng endpoint không chính thức của Edge → không có giấy phép thương mại; bản hợp pháp của đúng 2 giọng này là **Azure AI Speech** (15 USD/1 triệu ký tự, miễn phí 0,5 triệu/tháng).
7. **Phụ đề theo từng từ:** đơn giản nhất là thả WAV vào CapCut → auto caption (đúng quy trình `/viet-typo-capcut` hiện có). Tự động hoá: faster-whisper (MIT) `word_timestamps=True`. Tránh WhisperX cho ads vì model căn chỉnh tiếng Việt mặc định là CC BY-NC.
8. **Chuẩn hoá chữ:** `sea-g2p` (có sẵn trong VieNeu) + `vietnormalizer` (MIT) cho số, ngày, tiền, đơn vị, viết tắt; cộng một "từ điển thương hiệu" do Việt chốt (MagentX, AI Media Mastery…).

---

## 1. Bảng so sánh

Ký hiệu: Win = độ khó cài trên Windows (Dễ / TB / Khó). VRAM/đĩa có chữ "ước" là ước lượng, không có số chính thức.

| # | Tên | Loại | License code / weights | Thương mại? | CL 1–5 | Clone giọng | VRAM | Đĩa (model) | Win |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **VieNeu-TTS v3 Turbo** | Local CPU/GPU | Apache-2.0 / Apache-2.0 (codec MOSS-Nano Apache-2.0) | **CÓ** | 4 | 3–8 s, không cần lời thoại | 0 (CPU) · ~1,1 GB (GPU) | ~0,6–0,9 GB | Dễ |
| 2 | **VoxCPM2** (OpenBMB) | Local GPU | Apache-2.0 / Apache-2.0 | **CÓ** (dữ liệu train không công bố) | 3,5–4 (chưa kiểm tiếng Việt) | clip ngắn; + lời thoại = "ultimate" | ~5–8 GB (sát trần) | 4,7 GB | TB–Khó |
| 3 | **Piper vi_VN-vais1000-medium** | Local CPU | GPL-3.0 (piper1) / dataset VAIS-1000 CC BY 4.0 | **CÓ** (ghi nguồn) | 2,5 | Không | 0 | 60 MB | Dễ |
| 4 | NVIDIA Magpie TTS Multilingual 357M | Local GPU | NeMo Apache-2.0 / NVIDIA Open Model License | CÓ (theo NVIDIA OML) | 3 (CER vi 0,59%) | Không (NVIDIA đã gỡ) | ~2–3 GB (ước) | 1,4 GB | Khó (NeMo chỉ Linux) |
| 5 | F5-TTS-Vietnamese-ViVoice (hynt) | Local GPU | MIT / CC BY-NC-SA 4.0 | KHÔNG | 4 | 5–12 s + lời thoại | ~3–4 GB (ước) | 5,1 GB | TB |
| 6 | EraX-Smile F5 (erax-ai) | Local GPU | MIT / CC BY-NC 4.0 (gated) | KHÔNG | 4 | như F5 | ~3–4 GB (ước) | 5–6 GB | TB |
| 7 | ZaloPay `vietnamese-tts` (F5) | Local GPU | — / **nhãn CC BY 4.0 nhưng gốc F5 = CC BY-NC**, có dữ liệu YouTube | RỦI RO | 3,5 | như F5 | ~3–4 GB (ước) | 5,0 GB | TB |
| 8 | viXTTS (capleaf / thinhlpg) | Local GPU | MPL-2.0 / Coqui CPML (Coqui đã đóng cửa, không mua được license) | KHÔNG | 3 | ~6 s | ~3–4 GB (ước) | 1,8 GB | TB |
| 9 | OmniVoice (k2-fsa) | Local GPU | Apache-2.0 / CC BY-NC (do Emilia) | KHÔNG | 4 | 3–10 s | ~3–4 GB (ước) | 3,0 GB | TB |
| 10 | KhanhTTS-OmniVoice · g-omnivoice | Local GPU | **nhãn Apache-2.0 nhưng gốc OmniVoice CC BY-NC** + tokenizer Higgs Audio 2 (license Boson) | RỦI RO | 4 (WER vi 2,6–3,8%) | 3–10 s | ~3–4 GB (ước) | 3,0 GB | TB |
| 11 | valtec-tts / v-tts (tronghieuit) | Local CPU | CC BY-NC 4.0 | KHÔNG | 3 | 3–10 s | 0 | ~0,1–0,3 GB | Dễ–TB |
| 12 | VietTTS (dangvansam) | Local GPU | Apache-2.0 / CC BY-NC | KHÔNG | 3 | có | ? | 2,2 GB | Khó (chỉ Linux) |
| 13 | VietVoice-TTS (nguyenvulebinh) | Local ONNX | MIT / nhãn MIT, model card trống, dữ liệu không công bố (nhiều khả năng gốc F5) | RỦI RO | 3,5 | có + lời thoại | ? | 1,4 GB | TB |
| 14 | Vira-TTS (dolly-vn) | Local GPU | nhãn Apache/MIT mâu thuẫn; **gốc MiraTTS/Spark-TTS = CC BY-NC-SA** | KHÔNG | 3 | 3–12 s | ? | 1,2 GB | TB |
| 15 | Viterbox (dolly-vn, Chatterbox finetune) | Local GPU | CC BY-NC 4.0 | KHÔNG | 3 | có | ~4 GB (ước) | 3,0 GB | TB |
| 16 | MeloTTS-Vietnamese (nmcuong) | Local CPU/GPU | MIT / nhãn MIT, dữ liệu InfoRe (license không rõ) | RỦI RO | 2,5–3 | Không | 0–1 GB | 1,1 GB | Khó |
| 17 | MMS-TTS vie (Meta) | Local CPU | CC BY-NC 4.0 | KHÔNG | 2 | Không | 0 | 0,27 GB | Dễ |
| 18 | ZipVoice-Vietnamese-2500h | Local | CC BY-NC-SA 4.0 | KHÔNG | ? | có | ? | 0,46 GB | TB |
| 19 | Fish Audio S2 Pro / S1-mini | Local GPU | Fish Audio Research License / CC BY-NC-SA | KHÔNG | ? (vi ở nhóm "khác") | có | > 8 GB (5B tham số) | 10 GB | Khó |
| 20 | Bark · CosyVoice 3 · Qwen3-TTS · Kokoro · Chatterbox · IndexTTS2 · VibeVoice | — | — | — | **không hỗ trợ tiếng Việt** | — | — | — | — |
| 21 | edge-tts (vi-VN-HoaiMy / NamMinh) | Online miễn phí (không chính thức) | LGPL-3.0 (code) / dịch vụ Microsoft | KHÔNG (không có giấy phép) | 3,5 | Không | — | — | Dễ |
| 22 | Azure AI Speech (cùng 2 giọng trên + HD) | Online trả phí | — | **CÓ** | 3,5–4 | Personal Voice (phải được duyệt) | — | — | Dễ |
| 23 | Google Cloud TTS Chirp 3 HD (vi-VN) | Online trả phí | — | **CÓ** | 4 | Instant custom voice (phải được duyệt) | — | — | Dễ |
| 24 | Gemini TTS (Google) | Online trả phí | — | **CÓ** (gói trả phí) | 4 | Không | — | — | Dễ |
| 25 | ElevenLabs (v3 / v4 / Flash v2.5) | Online trả phí | — | **CÓ** từ gói Starter | 4–4,5 | IVC 1–2 phút audio; PVC ≥ 30 phút | — | — | Dễ |
| 26 | FPT.AI · Viettel AI · Zalo AI · Vbee | Online VN trả phí | — | CÓ theo hợp đồng | 3,5–4 | Vbee có clone | — | — | Dễ |

---

## 2. Chi tiết từng ứng viên

### 2.1 Nhóm dùng được cho quảng cáo (license cho phép thương mại)

#### VieNeu-TTS v3 Turbo — ĐỀ XUẤT SỐ 1
- **Repo:** github.com/pnnbao97/VieNeu-TTS — 3.187 sao, push gần nhất 2026-11-10, rất tích cực. PyPI `vieneu` 3.8.4 (2026-11-10, Python ≥ 3.10; repo dùng 3.12). Model: `pnnbao-ump/VieNeu-TTS-v3-Turbo` (cập nhật 2026-09-23).
- **License:** code Apache-2.0; weights Apache-2.0; model card ghi rõ: kiến trúc riêng, **train từ đầu** (~10.000 giờ Anh–Việt), không phải finetune hay distill model khác. Codec `OpenMOSS-Team/MOSS-Audio-Tokenizer-Nano` cũng Apache-2.0. Card nói người nói của các giọng preset **đã đồng ý** cho AI train và audio tạo từ giọng preset **dùng được cho nội dung thương mại, có kiếm tiền**. Clone giọng người khác: phải có quyền dùng giọng đó.
  - Lưu ý: bản PyPI cũ ghi `VieNeu-TTS-0.3B` là CC BY-NC; HF hiện gắn Apache-2.0. Chỉ dùng v3 Turbo cho ads.
  - **v4 là bản đóng** (chỉ qua API vieneu.io) — không phải mã nguồn mở.
- **Chất lượng:** tiếng Việt bản ngữ, 48 kHz, 23 giọng preset (mặc định Minh Quân; có Mai Anh, Ngọc Huyền, Thục Đoan, Quang Sơn, Đức Trí…, đủ ba miền). Benchmark bên thứ ba (g-group-ai-lab, tập test tiếng Việt riêng): **WER 5,51%, SIM 0,778, MOS 7,57** — đọc đúng chữ khá tốt, nhưng độ giống giọng khi clone thấp hơn họ OmniVoice (SIM 0,89). Chưa có MOS độc lập.
- **Clone:** clip 3–8 s, tự khử nhiễu và cắt ≤ 8 s (`denoise=True`), không bắt buộc lời thoại. `add_voice()` lưu giọng để dùng lại.
- **Tốc độ** (tác giả đo trên RTX 3060 12 GB + Core i5 thế hệ 12, 6 nhân P — gần y hệt máy Việt): CPU fp32 RTF 0,55–0,62 (1 phút audio ≈ 35 s); CPU int8 RTF 0,35–0,37 (cần AVX-VNNI, i5-12400F có); GPU 1 câu RTF 0,10; GPU batch 30 câu RTF 0,011–0,02. VRAM đỉnh ~1,1 GB ở 16 luồng.
- **Đĩa:** chỉ tải file cần dùng: ONNX fp32 (`onnx_update/`, ~450 MB) hoặc int8 (`onnx_int8/`, ~160 MB) + speaker encoder 27 MB + denoiser 41 MB + codec ONNX 84 MB. Đường GPU thêm `update/model.safetensors` 236 MB + codec 84 MB. Tổng thực tế ~0,6–0,9 GB (cả repo 2 GB nhưng không tải hết).
- **Phụ thuộc:** bản mặc định **không cần PyTorch**: onnxruntime ≥ 1.20, sea-g2p (Rust, có wheel Windows, không cần espeak-ng), soundfile, soxr, librosa ≥ 0.11, gradio ≥ 5.49, tokenizers, kaldi-native-fbank. GPU: `torch==2.8.0` + `torchaudio==2.8.0` bản cu128, `transformers==4.57.6`. Không cần ffmpeg.
- **Điều khiển:** `temperature` (0,8 ổn định nhất), `top_k` 25, `max_chars` 256/chunk. Cảm xúc: thẻ `[cười]`, `[thở dài]`, `[hắng giọng]` (thử nghiệm); chất giọng/cảm xúc chủ yếu lấy từ giọng preset/clip mẫu (`style` bị bỏ qua ở Turbo). **Turbo không có tham số tốc độ** → chỉnh bằng ffmpeg `atempo` hoặc speed trong CapCut. Ngắt nghỉ: tự chèn theo dấu câu; muốn nghỉ dài thì đọc từng câu rồi ghép thêm khoảng lặng. Không có SSML.
- **Song ngữ:** v3 Turbo đọc được câu chêm tiếng Anh (bản Nano thì yếu). sea-g2p chuẩn hoá số, tiền, công thức, email và đánh dấu `<en>…</en>` cho từ tiếng Anh.
- **Lỗi đã biết:** chunk ≤ 3 tiếng có thể "nói thêm" (lib tự sinh lại tối đa N lần); int8 trên CPU không có VNNI bị méo; lần gọi GPU đầu chậm thêm ~0,5 s; `apply_watermark=True` chỉ có tác dụng khi cài thêm `vieneu[watermark]` (Resemble Perth).
- **Web UI:** console script `vieneu-web.exe` là launcher .exe (Smart App Control có thể chặn) → chạy `python -c "from apps.gradio_main import main; main()"`.

#### VoxCPM2 (OpenBMB) — ĐỀ XUẤT SỐ 2 (có điều kiện)
- **Repo:** github.com/OpenBMB/VoxCPM — 42.200 sao, push 2026-11-09. PyPI `voxcpm` 2.0.3 (Python 3.10 đến dưới 3.13). Model `openbmb/VoxCPM2` (2B tham số; `model.safetensors` 4,37 GB + `audiovae.pth` 0,36 GB).
- **License:** Apache-2.0, card ghi "free for commercial use". Không công bố nguồn dữ liệu (2 triệu giờ) → rủi ro nhỏ nhưng nên biết.
- **Tiếng Việt:** có trong 30 ngôn ngữ. Benchmark Minimax-MLS tiếng Việt: **WER 3,307%, SIM 80,6** (Minimax thương mại 0,88%). Chưa có review độc lập tiếng Việt.
- **Tính năng:** 48 kHz; voice design bằng mô tả trong ngoặc đầu câu (giới tính, tuổi, cảm xúc, tốc độ); clone bằng clip ngắn, thêm lời thoại để giống nhất. Điều chỉnh `cfg_value`, `inference_timesteps`. Không có SSML, không có tham số tốc độ riêng (nói trong ngoặc). Kết quả voice design dao động giữa các lần chạy (nên sinh 1–3 lần).
- **Phần cứng:** card ghi ~8 GB VRAM; ước tính bên thứ ba ~5 GB ở fp16 cho batch 1. Trên 3060 Ti 8 GB (Windows chiếm một phần VRAM) là **sát trần**, có thể OOM → `load_denoiser=False` tiết kiệm ~0,5 GB. RTF ~0,30 trên RTX 4090 → trên 3060 Ti ước ~0,8–1,2.
- **Phụ thuộc nặng:** torch ≥ 2.5, torchcodec (trên Windows cần **FFmpeg bản shared DLL**; ffmpeg winget hiện có là bản static nên có thể lỗi import), funasr, modelscope, datasets, gradio 6. Windows: không có hướng dẫn chính thức.

#### Piper `vi_VN-vais1000-medium` — ĐỀ XUẤT SỐ 3 (siêu nhẹ, giọng nháp)
- **Repo:** github.com/OHF-Voice/piper1-gpl — 6.236 sao, push 2026-11-09 (repo cũ rhasspy/piper 11.322 sao, đã archive). PyPI `piper-tts` 1.8.0 (wheel Windows 32 MB, **đã nhúng espeak-ng**, không cần cài riêng). Giọng: `rhasspy/piper-voices` → `vi/vi_VN/vais1000/medium/` (60 MB ONNX).
- **License:** engine GPL-3.0 (ảnh hưởng việc phân phối phần mềm, không ảnh hưởng file audio tạo ra); giọng vais1000 finetune từ lessac, dataset **VAIS-1000 CC BY 4.0** → dùng thương mại được, cần ghi nguồn. Hai giọng Việt còn lại: `25hours_single-low` (InfoRe, **license không rõ**) và `vivos-x_low` (VIVOS **CC BY-NC-SA**) → không dùng cho ads.
- **Chất lượng:** VITS cỡ medium, 22,05 kHz, 1 giọng — rõ chữ nhưng "máy", ngữ điệu phẳng. Hợp để làm giọng nháp dựng nhịp, đọc thông báo; không hợp làm giọng ads chính.
- **Điều khiển:** `SynthesisConfig(length_scale=…)` (>1 = chậm), `noise_scale`, `noise_w_scale`, `volume`. Không có cảm xúc, không SSML. Số và chữ tiếng Anh do espeak-ng đọc theo luật → nên chuẩn hoá trước bằng `vietnormalizer`.
- **Tốc độ:** rất nhanh trên CPU (nhanh hơn thời gian thực nhiều lần); `use_cuda=True` cần `onnxruntime-gpu` (không cần thiết).

#### NVIDIA Magpie TTS Multilingual 357M — để theo dõi, chưa nên cài
- HF `nvidia/magpie_tts_multilingual_357m` (cập nhật 2026-10-15). License **NVIDIA Open Model License**, card ghi "ready for commercial use". 12 ngôn ngữ có `vi`; CER tiếng Việt 0,59% (bản v2607). 22,05 kHz, có chuẩn hoá văn bản tích hợp (số, viết tắt) cho tiếng Việt.
- Hạn chế: **đã gỡ tính năng clone**; 5 giọng có tên tiếng Anh (Aria, Jason, Leo, Sofia, John Van Stan) — giọng Việt nói bằng các giọng này có thể lơ lớ; cần NeMo 25.11 (chính thức Linux) → cài trên Windows khó. Có bản ONNX cộng đồng `OpenVoiceOS/phoonnx-magpie-tts` nhưng chưa kiểm.

### 2.2 Nhóm chỉ dùng thử nội bộ (weights NON-COMMERCIAL) — KHÔNG dùng cho ads
- **F5-TTS-Vietnamese** — code: github.com/nguyenthienhy/F5-TTS-Vietnamese (MIT, 175 sao, push 2025-04-23); weights `hynt/F5-TTS-Vietnamese-ViVoice` (**CC BY-NC-SA 4.0**, 1.000 giờ: viVoice + VLSP 2021/22/23; `model_last.pt` 5,1 GB; cập nhật 2026-09-27). Cộng đồng VN đánh giá clone giọng tốt nhất nhóm mở. 24 kHz, cần clip mẫu + lời thoại khớp, có `--speed`. Dữ liệu train viết thường → phải chuẩn hoá số trước. Gốc F5-TTS (SWivid, 15.556 sao, MIT code) có weights **CC BY-NC 4.0 do dữ liệu Emilia** → mọi bản finetune F5 đều thừa hưởng NC. `hynt/F5-TTS-Vietnamese-100h` còn gated, chỉ cấp cho email tổ chức.
- **EraX-Smile (UnixSex / Female) F5** — `erax-ai/…`, CC BY-NC 4.0, gated thủ công.
- **viXTTS** — model `capleaf/viXTTS` (1,8 GB, cập nhật 2024-04), demo github.com/thinhlpg/vixtts-demo (MPL-2.0, 517 sao, push 2025-04). XTTS-v2 mở rộng tokenizer tiếng Việt, train trên viVoice. License **Coqui CPML: chỉ phi thương mại, kể cả output**; Coqui đã đóng cửa (đầu 2024) nên không còn chỗ mua license thương mại. Lỗi đã biết: câu dưới 10 từ cho kết quả thất thường, có tiếng lạ ở cuối.
- **OmniVoice** — github.com/k2-fsa/OmniVoice (16.478 sao, push 2026-11-09). Code Apache-2.0 nhưng **weights CC BY-NC** (card ghi rõ do dữ liệu Emilia). 600+ ngôn ngữ có `vi`, 24 kHz, clone 3–10 s, có `speed`, `duration`, thẻ `[laughter]`, `[sigh]`. Benchmark tiếng Việt (g-group): WER 7,12%, SIM 0,892.
- **valtec-tts / v-tts** (github.com/tronghieuit/v-tts, 387 sao, push 2026-07-23): 74,8M tham số, CPU RTF ~0,24–0,48, 5 giọng Bắc/Nam + clone 3–10 s. **CC BY-NC 4.0**, thương mại phải xin phép bằng văn bản.
- **VietTTS** (github.com/dangvansam/viet-tts, 89 sao, push 2025-12): code Apache-2.0, **weights CC BY-NC** (dữ liệu "in-the-wild"); 24 giọng, API tương thích OpenAI; **chỉ Linux/Docker**.
- **MMS-TTS vie** (Meta, `facebook/mms-tts-vie`): VITS 16 kHz, CC BY-NC 4.0, chất lượng thấp.
- **Viterbox** (`dolly-vn/viterbox`, finetune Chatterbox): CC BY-NC 4.0. **ZipVoice-Vietnamese-2500h**: CC BY-NC-SA 4.0.
- **Fish Audio S2 Pro** (fishaudio/fish-speech, 33.664 sao): Fish Audio Research License (thương mại phải mua riêng), 5B tham số, 10 GB, tiếng Việt chỉ ở nhóm "ngôn ngữ khác". S1-mini: CC BY-NC-SA, không có tiếng Việt.

### 2.3 Bẫy license (nhãn cho phép nhưng gốc không cho)
| Model | Nhãn | Vì sao rủi ro |
|---|---|---|
| `zalopay/vietnamese-tts` | CC BY 4.0 | Finetune từ `SWivid/F5-TTS` (weights CC BY-NC) + 200 giờ có dữ liệu YouTube. Người finetune không thể "nâng" license NC thành CC BY. |
| `kjanh/KhanhTTS-OmniVoice`, `g-group-ai-lab/g-omnivoice` | Apache-2.0 | Gốc `k2-fsa/OmniVoice` là CC BY-NC; tokenizer âm thanh lấy từ Higgs Audio 2 (Boson Community License riêng). |
| `dolly-vn/Vira-TTS` | Apache-2.0 (metadata) / MIT (README) | Finetune từ MiraTTS → Spark-TTS, cả hai **CC BY-NC-SA 4.0**. |
| `nguyenvulebinh/VietVoice-TTS` | MIT | Model card trống, không công bố dữ liệu; tham số (cross-fade, seed) giống F5-TTS → có thể thừa hưởng NC. Chưa xác minh. |
| `nmcuong/MeloTTS-Vietnamese` | MIT | Train trên InfoRe 25 giờ — license dataset không rõ. |
| Piper `vi_VN-25hours_single-low`, `vi_VN-vivos-x_low` | (repo MIT) | Dataset InfoRe (không rõ) và VIVOS (CC BY-NC-SA). |

### 2.4 Không hỗ trợ tiếng Việt (đã kiểm danh sách ngôn ngữ)
Bark (13 ngôn ngữ, không có vi) · Fun-CosyVoice 3 (9 ngôn ngữ) · Qwen3-TTS (10 ngôn ngữ) · Kokoro-82M · Chatterbox Multilingual (23 ngôn ngữ, không có vi) · IndexTTS-2 (en/zh) · VibeVoice (en/zh) · Supertonic 2 (en/ko/es/pt/fr) · VoxCPM 1.5 (en/zh).

### 2.5 Online / trả phí
| Dịch vụ | Tiếng Việt | Giá (2026-11) | Điều khiển | Timestamp từng từ | Ghi chú |
|---|---|---|---|---|---|
| **Google Cloud TTS – Chirp 3 HD** | vi-VN (GA) | Miễn phí 0–1 triệu ký tự/tháng, sau đó **30 USD/1 triệu ký tự** | speaking rate, thẻ pause dạng markup; không SSML đầy đủ | không (Chirp 3 HD) | Giọng mới, tự nhiên; 24 kHz |
| Google Standard / WaveNet | vi-VN | 4 triệu miễn phí, sau đó 4 USD/1 triệu | SSML đầy đủ | có (SSML `<mark>`) | Giọng cũ, rẻ |
| Google Neural2 | — | 1 triệu miễn phí, 16 USD/1 triệu | | | |
| Google Instant custom voice | cần kiểm vi | 60 USD/1 triệu, phải được Google duyệt | | | Clone có kiểm soát |
| **Gemini TTS** (3.8 Flash, preview) | vi-VN | 0,50 USD/1 triệu token chữ + **9 USD/1 triệu token audio** đến 31/12/2026 (từ 1/1/2027: 1 + 18 USD). 25 token/giây → ~0,014 USD/phút | Điều khiển giọng, cảm xúc, nhịp bằng câu lệnh tự nhiên | không | Rẻ, diễn cảm; độ đồng đều giọng giữa các lần cần kiểm |
| **Azure AI Speech** | vi-VN-HoaiMyNeural, NamMinhNeural | Neural 15 USD/1 triệu; Neural HD 22 USD/1 triệu; F0 miễn phí 0,5 triệu/tháng; Personal Voice 24 USD/1 triệu (phải được duyệt) | SSML đầy đủ (break, prosody) | có (word boundary) | Bản hợp pháp của giọng edge-tts; xuất được 48 kHz |
| **ElevenLabs** | Có ở v3, v4, v4 Turbo, Flash v2.5 (**không** có ở Multilingual v2) | Free 10k credit (không thương mại) · Starter 6 USD/30k · **Creator 22 USD/121k** (+ Professional clone) · Pro 99 USD/600k · Scale 299 USD/1,8 triệu. ~1 credit/ký tự ≈ 1.000 credit/phút | speed 0,7–1,2; stability/style; `<break>` (Flash v2.5); audio tags (v3/v4) | có (endpoint with-timestamps, mức ký tự) | Bản quyền thương mại chỉ với audio tạo khi đang trả phí |
| **edge-tts** (rany2/edge-tts 12.506 sao, v7.3.1, LGPL-3.0) | HoaiMy, NamMinh | Miễn phí | `--rate`, `--volume`, `--pitch`; **đã bỏ SSML tuỳ chỉnh** | có (`boundary="WordBoundary"`; mặc định là SentenceBoundary) | Endpoint Read Aloud không chính thức, không có giấy phép thương mại; Microsoft đã siết (token chống lạm dụng, chặn IP datacenter); MP3 24 kHz **48 kbps** (bitrate thấp cho ads) |
| FPT.AI TTS | ~7–9 giọng 3 miền (banmai, leminh, lannhi…) | Không công bố, liên hệ / xem console | speed −3…+3 | ? | Chuẩn hoá số tiếng Việt tốt |
| Viettel AI TTS | nhiều giọng 3 miền | Không công bố | speed | ? | |
| Zalo AI TTS | 4 giọng | API `api.zalo.ai/v1/tts/synthesize`; web miễn phí 500 ký tự/lượt; giá API không rõ | speed | ? | Ít cập nhật |
| Vbee AIVoice | 700+ giọng, mạnh tiếng Việt, có clone | App Store: ~6,49 USD/tháng (Standard), ~15,49 USD/tháng (VIP); API báo giá riêng | | ? | Kiểm điều khoản thương mại tại policy.vbee.vn |
| VieNeu v4 API (vieneu.io) | bản đóng của VieNeu | chưa thấy bảng giá | | | Cùng tác giả, clone sát hơn v3 |

---

## 3. Top 3 local cho máy này + kế hoạch cài từng bước

### 3.1 Ngân sách đĩa
| Gói | Nội dung | Đĩa ước tính | Cần duyệt? |
|---|---|---|---|
| **A — bắt buộc, không PyTorch** | Python riêng cho TTS + VieNeu (CPU/ONNX) + Piper + vietnormalizer + edge-tts (chỉ thử nội bộ) + faster-whisper và model large-v3-turbo (phụ đề) | **~3,2 GB** (Python 0,15 · thư viện ~0,8 · VieNeu ~0,7 · Piper 0,1 · faster-whisper turbo 1,5) | Gói đầu tiên |
| **B — tăng tốc GPU** | `torch 2.8.0+cu128` + `torchaudio` (wheel 3,22 GB, cài xong ~5 GB) + transformers + weights GPU của VieNeu (~0,3 GB) | **+~5,3 GB** → tổng ~8,5 GB | Chỉ khi CPU quá chậm (thực tế CPU int8 ~0,35 RTF đã đủ cho ads 30–90 s) |
| **C — VoxCPM2** | Cần gói B + model 4,7 GB + funasr/modelscope/datasets (~0,5 GB) | **+~5,2 GB** → tổng ~13–14 GB | **Vượt ngân sách**, Việt phải duyệt nới |

> Cài torch nên dùng `--no-cache` để cache uv không giữ thêm bản wheel 3,2 GB.

### 3.2 Bước 0 — Kiểm tra (chỉ đọc)
```powershell
. "G:\Duc Viet\setup\CLAUDE\env.ps1"
Check-Space 4          # Gói A cần ~3,2 GB; ngưỡng G ≥ 25 GB, C ≥ 15 GB
nvidia-smi             # chỉ cần cho Gói B: driver ≥ 570 cho cu128 (driver cũ hơn → dùng index cu126)
```

### 3.3 Bước 1 — Python riêng cho TTS (tách khỏi Python librosa/Blender đang dùng)
Smart App Control chặn launcher `python.exe` của venv uv, nên dùng **interpreter gốc thứ hai** và cài thẳng vào nó.
```powershell
. "G:\Duc Viet\setup\CLAUDE\env.ps1"
$env:UV_PYTHON_INSTALL_DIR = "$CLAUDE_SETUP\tools\python-tts"
$env:UV_PYTHON_BIN_DIR     = "$CLAUDE_SETUP\tools\python-tts\bin"
uv python install 3.12
$PYTTS = (Get-ChildItem "$CLAUDE_SETUP\tools\python-tts" -Recurse -Depth 2 -Filter python.exe | Where-Object { $_.DirectoryName -notlike '*\bin' } | Select-Object -First 1).FullName
& $PYTTS -c "import sys; print(sys.version)"
```
Phương án dự phòng: dùng luôn `$PY` có sẵn (rủi ro xung đột numpy/onnxruntime với bộ librosa/opencv).

Biến môi trường mỗi phiên TTS (nên gom vào một file `tts-env.ps1` khi được duyệt):
```powershell
$env:HF_HOME = "$CLAUDE_SETUP\cache\hf"            # env.ps1 đã đặt sẵn; nhắc lại cho chắc
$env:HF_HUB_DISABLE_TELEMETRY = "1"
$env:HF_HUB_DISABLE_SYMLINKS_WARNING = "1"         # Windows không có symlink → HF chép file, không sao
$env:GRADIO_ANALYTICS_ENABLED = "False"
$env:TORCH_HOME = "$CLAUDE_SETUP\cache\torch"
$env:MODELSCOPE_CACHE = "$CLAUDE_SETUP\cache\modelscope"   # chỉ cho VoxCPM2
$env:TMP = "$CLAUDE_SETUP\cache\tmp"; $env:TEMP = $env:TMP   # giải nén wheel lớn trên ổ G
```

### 3.4 Bước 2 — Gói A (CPU, không PyTorch)
```powershell
uv pip install --python $PYTTS "vieneu==3.8.4" "piper-tts==1.8.0" "vietnormalizer==0.2.3" "faster-whisper==1.2.1" "edge-tts==7.3.1"
# Nếu uv báo "externally managed": thêm --break-system-packages (Python này chỉ dành cho TTS)

# Kiểm tra Smart App Control có chặn DLL native nào không (sea-g2p là Rust, ít người dùng):
& $PYTTS -c "import onnxruntime, sea_g2p, vieneu, piper, ctranslate2, faster_whisper, vietnormalizer; print('OK')"
# Nếu lỗi "An Application Control policy has blocked this file" → DỪNG, báo Việt (không tắt SAC khi chưa được phép)

# Tải giọng Piper (60 MB) vào thư mục model riêng:
& $PYTTS -m piper.download_voices vi_VN-vais1000-medium --data-dir "$CLAUDE_SETUP\models\piper"
```
Model sẽ tự tải vào `HF_HOME` ở lần chạy đầu:
| Repo Hugging Face | Dùng cho | Tải về |
|---|---|---|
| `pnnbao-ump/VieNeu-TTS-v3-Turbo` (`onnx_update/` hoặc `onnx_int8/` + speaker_encoder + denoiser) | VieNeu CPU | ~0,25–0,55 GB |
| `OpenMOSS-Team/MOSS-Audio-Tokenizer-Nano-ONNX` | codec VieNeu | 84 MB |
| `rhasspy/piper-voices` → `vi/vi_VN/vais1000/medium/*` | Piper | 60 MB |
| `dropbox-dash/faster-whisper-large-v3-turbo` (alias `large-v3-turbo`, MIT) | phụ đề | 1,51 GB |

### 3.5 Bước 3 — Thử (mã Python tối thiểu)

**VieNeu (giọng chính):** lưu ở `G:\Duc Viet\setup\CLAUDE\scripts\tts_vieneu.py`, chạy `& $PYTTS "G:\Duc Viet\setup\CLAUDE\scripts\tts_vieneu.py"`.
```python
import os
os.environ.setdefault("HF_HOME", r"G:\Duc Viet\setup\CLAUDE\cache\hf")
os.environ.setdefault("HF_HUB_DISABLE_TELEMETRY", "1")
os.environ.setdefault("GRADIO_ANALYTICS_ENABLED", "False")
from vieneu import Vieneu

OUT = r"G:\Duc Viet\setup\CLAUDE\xuong-thu\tts"
os.makedirs(OUT, exist_ok=True)

# Không có torch CUDA -> tự chạy ONNX trên CPU. precision="int8" nhanh ~3x (i5-12400F có AVX-VNNI); fp32 = chất lượng tối đa
tts = Vieneu(mode="v3turbo", precision="fp32")
print(tts.list_preset_voices())                       # 23 giọng Bắc/Trung/Nam

text = "Chào bạn! Đây là bản đọc thử cho quảng cáo khoá AI Media Mastery của MagentX."
audio = tts.infer(text, voice="Minh Quân")            # numpy float32, 48 kHz mono
tts.save(audio, os.path.join(OUT, "vieneu_minh-quan.wav"))

# Clone giọng — CHỈ khi chủ giọng đã đồng ý bằng văn bản (mục 7.2). Clip sạch 3–8 s:
# tts.add_voice("Giong_A", r"G:\...\giong_A_8s.wav")
# tts.save(tts.infer(text, voice="Giong_A"), os.path.join(OUT, "vieneu_giong-A.wav"))
```
Chỉnh tốc độ sau khi tạo (giữ cao độ): `ffmpeg -i in.wav -filter:a "atempo=1.08" -ar 48000 out.wav`.

**Piper (giọng nháp):**
```python
import wave
from piper import PiperVoice, SynthesisConfig
from vietnormalizer import VietnameseNormalizer

text = VietnameseNormalizer().normalize("Ưu đãi 1.990.000đ đến hết 20/11, giảm 30%.")
voice = PiperVoice.load(r"G:\Duc Viet\setup\CLAUDE\models\piper\vi_VN-vais1000-medium.onnx")
with wave.open(r"G:\Duc Viet\setup\CLAUDE\xuong-thu\tts\piper_nhap.wav", "wb") as f:
    voice.synthesize_wav(text, f, syn_config=SynthesisConfig(length_scale=1.05))
```

**VoxCPM2 (chỉ sau khi duyệt Gói B + C):**
```powershell
uv pip install --python $PYTTS --no-cache torch==2.8.0 torchaudio==2.8.0 --index-url https://download.pytorch.org/whl/cu128
uv pip install --python $PYTTS "vieneu[cuda]==3.8.4" "transformers==4.57.6"   # Gói B: VieNeu chạy GPU
uv pip install --python $PYTTS "voxcpm==2.0.3"                                  # Gói C
```
```python
import os
os.environ.setdefault("HF_HOME", r"G:\Duc Viet\setup\CLAUDE\cache\hf")
import soundfile as sf
from voxcpm import VoxCPM

model = VoxCPM.from_pretrained("openbmb/VoxCPM2", load_denoiser=False)   # bỏ denoiser để tiết kiệm VRAM
wav = model.generate(
    text="(young Vietnamese male, energetic advertising tone, slightly fast)Chào bạn! Khoá AI Media Mastery đã mở đăng ký.",
    cfg_value=2.0, inference_timesteps=10)
sf.write(r"G:\Duc Viet\setup\CLAUDE\xuong-thu\tts\voxcpm2.wav", wav, model.tts_model.sample_rate)  # 48 kHz
# Clone (có đồng ý): model.generate(text=..., prompt_wav_path=ref, prompt_text="lời trong clip", reference_wav_path=ref)
```
Nếu `import torchcodec` lỗi trên Windows → cần FFmpeg bản "shared" (DLL) trong `tools\` + thêm vào PATH của phiên; hỏi Việt trước khi tải.

### 3.6 Bước 4 — Nghe mù trước khi chốt
- Bộ câu thử (gồm bẫy chuẩn hoá): "Ưu đãi 1.990.000đ đến 23h59 ngày 20/11/2026." · "Học viên tăng 300% đơn hàng nhờ Facebook Ads và TikTok Shop." · "MagentX — AI Media Mastery, level 1 đến level 4." · "Ngà, ngã, ngả, ngạ, nga — giữ đúng thanh." · "Bấm nút đăng ký ngay bên dưới nhé!" · một câu cực ngắn: "Đúng vậy."
- Sinh mỗi câu với 4–6 giọng VieNeu (cả ba miền) + Piper + 1 giọng online (Chirp 3 HD) → đặt tên file ngẫu nhiên → Việt chấm 1–5 (tự nhiên, đúng thanh, đúng số, hợp ads). Ghi kết quả vào notes này.
- Chốt 2–3 giọng "thương hiệu" và cách đọc tên riêng (mục 4.3).

---

## 4. Chuẩn hoá văn bản tiếng Việt (số, ngày, viết tắt → chữ)

### 4.1 Công cụ
| Công cụ | License | Làm được | Ghi chú |
|---|---|---|---|
| **sea-g2p** (pnnbao97, 119 sao, v0.10.0 2026-09) | Apache-2.0 | 17 bước chuẩn hoá tiếng Việt: số (4.200,5), tiền ($), đơn vị, công thức, email, đánh dấu `<en>` cho từ tiếng Anh | Có sẵn trong VieNeu; wheel Windows, không cần espeak. `from sea_g2p import Normalizer; Normalizer(lang="vi").normalize([...])` |
| **vietnormalizer** (nghimestudio, 113 sao, v0.2.3 2026-02) | MIT | Số, ngày/giờ, khoảng ngày, tiền VND/USD, %, năm, số thứ tự, số điện thoại, đơn vị (120km/h), viết tắt (từ điển), **phiên âm từ tiếng Anh** (container → công-tê-nơ), xoá emoji/URL | ~0,6 ms/câu; trả về chữ thường. **Mặc định "AI" → "trí tuệ nhân tạo"** → phải tự thay trước các từ thương hiệu |
| soe-vinorm (vinhdq842) | MIT (theo PyPI) | Chuẩn hoá bằng CRF + ONNX | Ghim `onnxruntime<1.20` và `numpy<2` → **xung đột với VieNeu** (cần onnxruntime ≥ 1.20); không cài chung |
| vinorm (2020) | "AILAB" (không rõ) | NSW tiếng Việt | Cũ, ít bảo trì; không khuyến nghị |
| underthesea (1.816 sao, Apache-2.0) | Apache-2.0 | Tách từ, chuẩn hoá Unicode / vị trí dấu thanh (hoà/hòa) | Dùng nếu cần đồng bộ dấu |
| vietnam_number | GPL-3.0 | Số ↔ chữ | Chỉ cần nếu muốn đọc số kiểu văn nói |
| num2words `lang="vi"` | LGPL | Số → chữ | Đơn giản |

### 4.2 Quy tắc dùng
- **VieNeu (song ngữ):** KHÔNG chạy vietnormalizer toàn văn (nó phiên âm tiếng Anh ra kiểu Việt, làm hỏng phần tiếng Anh VieNeu đọc được). Chỉ thay từ điển thương hiệu + để sea-g2p tự xử lý số/ngày.
- **Piper / model chỉ đọc tiếng Việt (F5, XTTS…):** chạy vietnormalizer toàn văn.
- Luôn chuẩn hoá Unicode về NFC (`unicodedata.normalize("NFC", s)`) — chữ copy từ Facebook/Docs hay lẫn NFD.

### 4.3 Từ điển thương hiệu (Việt chốt cách đọc, ví dụ minh hoạ)
```python
BRAND = {
    "MagentX": "Ma-gien-ích",          # ví dụ — Việt nghe thử và chốt
    "AI Media Mastery": "Ây Ai Mi-đi-a Mát-tơ-ri",
    "TikTok": "Tíc Tóc",
}
def chuan_hoa(s: str) -> str:
    for k, v in BRAND.items():
        s = s.replace(k, v)
    return s
```

---

## 5. Timestamp từng từ cho phụ đề

| Cách | License | Độ chính xác | Cài trên Windows | Dùng khi |
|---|---|---|---|---|
| **CapCut auto caption** | — | tốt cho tiếng Việt | đã có | Mặc định: thả WAV vào project → auto caption → `/viet-typo-capcut` lấy timing như quy trình hiện tại |
| **faster-whisper** (SYSTRAN, 26.650 sao, v1.2.1) + `large-v3-turbo` | MIT / MIT | ±0,1–0,2 s mỗi từ | Dễ (CTranslate2, không cần torch; CPU int8 được) | Cần JSON từng từ cho Remotion (`viet-motion`) |
| PhoWhisper (VinAI, 266 sao) | BSD-3-Clause | nhận dạng tiếng Việt tốt hơn Whisper gốc | phải chuyển sang CTranslate2 (cần transformers + torch) | Khi Whisper nghe sai nhiều |
| stable-ts `model.align(audio, text, language="vi")` | MIT | căn chỉnh theo đúng kịch bản | TB (cần torch) | **Repo đã archive 2026-05** |
| Montreal Forced Aligner 3.4.3 + `vietnamese_mfa` | MIT / CC BY 4.0 | chính xác nhất (forced alignment với kịch bản) | Khó (conda/micromamba + Kaldi, ~1–2 GB) | Chỉ khi cần độ chính xác cấp âm tiết |
| WhisperX 3.8.6 | BSD-2 / **model căn chỉnh tiếng Việt mặc định `nguyenvulebinh/wav2vec2-base-vi-vlsp2020` = CC BY-NC 4.0** | tốt | Khó (torch 2.8, pyannote 4) | Không dùng cho ads (bẫy NC) |
| ctc-forced-aligner | BSD-2 / model MMS CC BY-NC | tốt | TB | Không dùng cho ads |
| Có sẵn từ dịch vụ | — | chính xác | — | edge-tts / Azure (word boundary), ElevenLabs (with-timestamps), Google Standard/WaveNet (SSML mark) |

**Mẹo:** vì đã có kịch bản, sinh audio **từng câu** (biết chính xác mốc câu), rồi dùng faster-whisper lấy mốc từng từ trong câu; thay chữ Whisper nghe được bằng chữ trong kịch bản (so khớp bằng `difflib`) để tên riêng luôn đúng chính tả.

```python
import json
from faster_whisper import WhisperModel
m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")   # có Gói B: device="cuda", compute_type="float16"
segs, info = m.transcribe(r"G:\Duc Viet\setup\CLAUDE\xuong-thu\tts\vieneu_minh-quan.wav",
                          language="vi", word_timestamps=True)
caps = [{"text": " " + w.word.strip(), "startMs": int(w.start * 1000), "endMs": int(w.end * 1000),
         "timestampMs": int((w.start + w.end) * 500), "confidence": round(w.probability, 3)}
        for s in segs for w in s.words]                                  # khớp kiểu Caption của @remotion/captions
json.dump(caps, open(r"G:\Duc Viet\setup\CLAUDE\xuong-thu\tts\captions.json", "w", encoding="utf-8"),
          ensure_ascii=False, indent=1)
```
Dùng GPU cho faster-whisper cần DLL cuBLAS 12 + cuDNN 9; nếu đã có Gói B thì trỏ tới `torch\lib` bằng `os.add_dll_directory(...)` trước khi import.

---

## 6. Fallback online / trả phí và chi phí

Quy đổi: tiếng Việt đọc quảng cáo ≈ **1.000 ký tự/phút** (ước).

| Dịch vụ | Chi phí 1 phút | Miễn phí/tháng | Khi nào dùng |
|---|---|---|---|
| **Google Chirp 3 HD** (vi-VN) | ~0,03 USD | 1 triệu ký tự (~1.000 phút) | **Fallback chính**: hợp pháp, rẻ, giọng tự nhiên; khối lượng ads của MagentX gần như nằm trọn trong mức miễn phí |
| Gemini 3.8 Flash TTS | ~0,014 USD (2027: ~0,027) | — | Cần giọng diễn cảm điều khiển bằng câu lệnh |
| Azure Neural (HoaiMy/NamMinh) | ~0,015 USD (HD ~0,022) | 0,5 triệu ký tự (~500 phút) | Thích đúng giọng edge-tts nhưng cần hợp pháp; cần SSML + word boundary |
| **ElevenLabs** Creator | ~0,18 USD (22 USD/121 phút) | — | Ads cần cảm xúc mạnh, clone giọng có hợp đồng (Professional Voice Clone xác minh chủ giọng) |
| FPT.AI / Viettel AI / Vbee | báo giá riêng (Vbee app ~6,5–15,5 USD/tháng) | thường có dùng thử | Muốn giọng "đài" Việt, nhiều vùng miền, hoá đơn VAT trong nước |
| edge-tts | 0 | — | **Chỉ nghe thử nội bộ**, không đưa vào ads |

Thiết lập Google (khi Việt duyệt): tạo project GCP + bật Text-to-Speech API + billing (có thẻ) + service account JSON để trong `G:\Duc Viet\setup\CLAUDE\secrets\` (không commit, không gửi đi đâu). Lưu ý dữ liệu kịch bản sẽ được gửi lên máy chủ nước ngoài.

---

## 7. Rủi ro

### 7.1 Bẫy license
- **License weights quyết định, không phải license code.** Code MIT/Apache nhưng weights CC BY-NC / CPML / Research License = không dùng cho ads (F5-TTS và mọi finetune, viXTTS, OmniVoice, Fish, MMS, valtec, VietTTS).
- **Finetune không "rửa" được license gốc:** ZaloPay F5 (CC BY), KhanhTTS/g-omnivoice (Apache), Vira-TTS (Apache/MIT) đều kế thừa NC từ model gốc.
- **CPML (XTTS/viXTTS):** cấm cả output dùng cho hoạt động tạo doanh thu; Coqui đã đóng cửa nên không mua được license.
- **Dataset:** VIVOS = CC BY-NC-SA; InfoRe = không rõ; viVoice = cào YouTube; Emilia = CC BY-NC. Model train trên các bộ này thừa hưởng rủi ro.
- **Piper:** engine GPL-3.0 chỉ ràng buộc việc phân phối phần mềm; audio tạo ra từ giọng vais1000 dùng được nhưng nên ghi nguồn "VAIS-1000 (CC BY 4.0)" trong hồ sơ dự án.
- **Dịch vụ:** ElevenLabs gói Free không có quyền thương mại, và quyền chỉ áp dụng cho audio tạo trong thời gian đang trả phí; edge-tts không có giấy phép; kiểm điều khoản Vbee/FPT/Viettel trước khi dùng cho khách.
- **Model căn chỉnh phụ đề:** WhisperX (tiếng Việt) và ctc-forced-aligner mặc định dùng model NC.

### 7.2 Clone giọng — chỉ clone khi chủ giọng đồng ý
- Chỉ clone giọng khi **chính chủ đồng ý bằng văn bản** (nêu rõ: dùng cho thương hiệu nào, kênh nào, thời hạn, có trả phí không, quyền rút lại). Lưu bản đồng ý cùng clip mẫu. Không clone người nổi tiếng, KOL, học viên, khách hàng khi chưa có giấy đồng ý; không dùng giọng clone để giả lời chứng thực (testimonial) của người thật.
- **Luật Trí tuệ nhân tạo 134/2025/QH15** (hiệu lực 01/3/2026) + Nghị định 142/2026/NĐ-CP (hiệu lực 01/5/2026, Điều 18): nội dung AI tạo/chỉnh sửa có thể gây nhầm lẫn về tính xác thực của nhân vật phải **thông báo / gắn nhãn rõ ràng**; cấm xoá hoặc làm sai lệch nhãn. Giọng clone của người thật trong ads → nên ghi "Giọng đọc AI" ở mô tả/phụ đề.
- **Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15** (hiệu lực 01/01/2026) + Nghị định 356/2025/NĐ-CP: dữ liệu sinh trắc học thuộc nhóm nhạy cảm; giọng nói dùng để nhận diện người rất có thể bị coi là dữ liệu cá nhân → cần đồng ý, lưu trữ an toàn, xoá khi hết mục đích. (Chưa thấy điều khoản nêu riêng "giọng nói" — cần luật sư xác nhận nếu làm cho khách hàng.)
- Bật watermark ẩn (`vieneu[watermark]`, Resemble Perth) cho audio clone để chứng minh nguồn gốc khi cần.

### 7.3 Kỹ thuật
- **Smart App Control:** có thể chặn DLL native ít phổ biến (sea-g2p, piper espeakbridge, ctranslate2) và các launcher `.exe` trong `Scripts\` (`vieneu-web.exe`, `edge-tts.exe`) → luôn gọi bằng `& $PYTTS -m …` hoặc `-c`, và kiểm import ngay sau khi cài.
- **VRAM 8 GB:** VoxCPM2 sát trần; tắt các app ăn VRAM (trình duyệt, CapCut, Blender) khi chạy. VieNeu GPU chỉ ~1,1 GB.
- **Đĩa:** torch cu128 ~5 GB sau cài + 3,2 GB trong cache nếu không dùng `--no-cache`. Dọn: `uv cache clean`.
- **Chất lượng chưa kiểm chứng:** mọi điểm 1–5 ở trên là ước lượng; benchmark tiếng Việt duy nhất có số là của bên thứ ba (g-group-ai-lab) và của OpenBMB (VoxCPM2) — đều tự công bố.
- **Mẫu âm:** VieNeu/VoxCPM2 48 kHz khớp video; Piper 22,05 kHz, F5/XTTS/OmniVoice 24 kHz → chuyển `-ar 48000` trước khi đưa vào CapCut.
- **Riêng tư:** dịch vụ online nhận toàn bộ kịch bản (và clip giọng nếu clone) → không gửi kịch bản/thông tin khách hàng nhạy cảm.

---

## 8. Nguồn (truy cập 2026-11-11)
- VieNeu-TTS: https://github.com/pnnbao97/VieNeu-TTS · https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo · https://pypi.org/project/vieneu/ · https://github.com/pnnbao97/sea-g2p
- VoxCPM2: https://github.com/OpenBMB/VoxCPM · https://huggingface.co/openbmb/VoxCPM2
- Piper: https://github.com/OHF-Voice/piper1-gpl · https://huggingface.co/rhasspy/piper-voices/tree/main/vi/vi_VN
- Magpie: https://huggingface.co/nvidia/magpie_tts_multilingual_357m
- F5-TTS: https://github.com/SWivid/F5-TTS · https://github.com/nguyenthienhy/F5-TTS-Vietnamese · https://huggingface.co/hynt/F5-TTS-Vietnamese-ViVoice · https://huggingface.co/zalopay/vietnamese-tts
- viXTTS: https://huggingface.co/capleaf/viXTTS · https://github.com/thinhlpg/vixtts-demo
- OmniVoice: https://github.com/k2-fsa/OmniVoice · https://huggingface.co/k2-fsa/OmniVoice · https://huggingface.co/g-group-ai-lab/g-omnivoice (bảng benchmark tiếng Việt)
- valtec/v-tts: https://github.com/tronghieuit/v-tts · VietTTS: https://huggingface.co/dangvansam/viet-tts · VietVoice-TTS: https://github.com/nguyenvulebinh/VietVoice-TTS · Vira-TTS: https://huggingface.co/dolly-vn/Vira-TTS · MiraTTS: https://huggingface.co/YatharthS/MiraTTS
- Fish S2 Pro: https://huggingface.co/fishaudio/s2-pro · CosyVoice: https://github.com/FunAudioLLM/CosyVoice · Qwen3-TTS: https://github.com/QwenLM/Qwen3-TTS
- edge-tts: https://github.com/rany2/edge-tts · Microsoft Q&A về thương mại: https://learn.microsoft.com/en-us/answers/questions/2088770/are-opensource-edge-tts-free-for-commercial-use
- Google TTS giá: https://cloud.google.com/text-to-speech/pricing · Chirp 3 HD: https://docs.cloud.google.com/text-to-speech/docs/chirp3-hd
- Azure giá: https://azure.microsoft.com/pricing/details/speech/ (đối chiếu Azure Retail Prices API)
- ElevenLabs: https://elevenlabs.io/pricing · https://elevenlabs.io/docs/models
- FPT.AI: https://fpt.ai/convert-text-speech-easily-fptai-text-speech · Viettel AI: https://viettelai.vn/en · Vbee: https://vbee.vn/bang-gia
- Chuẩn hoá: https://github.com/nghimestudio/vietnormalizer · https://pypi.org/project/soe-vinorm/ · https://github.com/v-nhandt21/Vinorm · https://github.com/undertheseanlp/underthesea
- Phụ đề: https://github.com/SYSTRAN/faster-whisper · https://github.com/m-bain/whisperX · https://github.com/MontrealCorpusTools/Montreal-Forced-Aligner · https://mfa-models.readthedocs.io/en/latest/acoustic/Vietnamese/Vietnamese%20MFA%20acoustic%20model%20v3_0_0.html · https://github.com/VinAIResearch/PhoWhisper
- Pháp lý: https://luatminhkhue.vn/quy-dinh-bat-buoc-gan-nhan-minh-bach-cho-noi-dung-tao-bang-ai-tu-1-3-2026.aspx · https://apolatlegal.com/vi/laws/luat-tri-tue-nhan-tao-2025-so-134-2025-qh15/ · https://gvlawyers.com.vn/wp-content/uploads/2025/09/VN_Legal-alert-_Law-on-PDP-2025.pdf
