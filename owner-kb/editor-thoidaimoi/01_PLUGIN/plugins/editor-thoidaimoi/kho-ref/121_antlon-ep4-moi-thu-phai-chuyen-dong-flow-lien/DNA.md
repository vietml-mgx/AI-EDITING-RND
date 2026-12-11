# 121 · @ant.lon — "How to Edit Talking Head Videos, EP. 4": mọi chữ, đồ hoạ phải có chuyển động, chuyển cảnh liền dòng chảy

- **Nguồn:** file `G:\Duc Viet\MagentX\Cá nhân Việt\VIỆT MỎI LƯNG\5_12\ref.mp4` (Việt gửi 07/12, cho dự án mới). Đây là reel IG `DXrrL01DOZp` (28/04, 68K view, caption "Comment 'PRO'…"); kho riêng ant.lon: `REF@ANTLON\` (transcript cũ cùng mã). Tác giả: Antonio Loncarevic (@ant.lon).
- **Loại:** tutorial talking-head tự minh hoạ (dạy 1 kỹ thuật bằng chính kỹ thuật đó) · **Thời lượng:** 39,9 s · **Khung:** 9:16, 720×1280, 25 fps · âm −14,5 LUFS, đỉnh −0,8 dBFS.
- **Tag:** antlon · tutorial-tu-minh-hoa · talking-head-mg · he-chu-4-tang · chu-tung-tu-sans-trang · serif-nghieng-nhan · trang-mau-full-khung · xanh-dien-cobalt · nen-mau-noise · warp-thu-ve-the · the-truot-trai-vao-phai · doi-nen-hoa-tan · chia-doi-screenrec-nguoi · montage-bang-chung · b-roll-glitch-datamosh · chu-minh-hoa-dung-nghia · tieu-de-series-sau-dau · chu-khong-lo-sau-nguoi · chu-chrome-gradient · nhay-bat-chu · punch-in-cau-chot · flash-hong-light-leak · cat-dau-cau · cta-comment-tu-khoa · bts-timeline-khoe-edit · timeline-premiere
- **Tờ frame** (cùng thư mục): `sheet-tong-0-20s.jpg`, `sheet-tong-20-40s.jpg` (mỗi 0,5 s) · `sheet-A…K` (từng frame hoặc cách 2–6 frame ở đoạn chính) · `am-thanh-spectrogram-vach-cat.png` (phổ âm + vạch cắt + vạch từ) · `_whisper-tung-tu.json` (mốc từng từ).
- File làm việc (frame, wav, script đo): `D:\viet-work\5_12\ref\`.

---

## 0. Tóm 1 câu
Mỗi câu thoại là một cảnh. Câu nói tới đâu thì hình làm đúng điều đó tới đấy: nói "appear" thì thẻ bật ra, nói "chuyển từ cảnh này sang cảnh sau" thì khung đang nói thu thành thẻ rồi trượt sang cảnh sau, nói "chữ trơn" thì hiện chữ trơn, nói "flow liên tục" thì chữ trôi liên tục. Đoạn kết quả dùng đúng kỹ thuật vừa dạy, nên video **tự chứng minh** bài học.

## 1. Cấu trúc kịch bản → cấu trúc hình (FLOW DỰNG)
11 câu, 7 khối. Vết cắt đổi khối **rơi đúng âm đầu của câu** (sai lệch 0–3 frame, đo bằng Whisper).

| # | Giây | Lời (rút gọn) | Hình | Vai trò |
|---|---|---|---|---|
| 1 | 0,00–3,20 | "This is the single best advice I could give to any video editor…" | A-roll. Vào bằng **zoom-out + blur** khoảng 8 frame. Chữ theo từng từ: dòng sans nhỏ trên đầu ("This is the…") → **serif nghiêng to trên đầu** cho từ đắt (single · best · advice) + sans nhỏ ở ngực (I could · give · to) → **sans đậm xanh cobalt ở ngực** (any · video · editor; "editor" loé trắng rồi về xanh). **Punch-out** ở f51 (2,04 s, chữ "any") | Hook, pattern interrupt, lời hứa |
| 2 | 3,20–4,92 | "…trying to level up their edits." | **Montage 6 shot, mỗi shot 7–11 frame (0,28–0,44 s)**, toàn bộ là reel cũ của chính anh: thẻ "If you want to stay relevant" trên trắng → thẻ 3D nghiêng "FAST" trên xanh → lưới portfolio "your portfolio" → B-roll studio → B-roll Dubai "$150.000+ /year" | Bằng chứng / outcome hook: khoe tay nghề trong 1,7 s |
| 3 | 4,92–7,96 | "Welcome back to How to Edit Talking Head Videos, Episode 4." | A-roll + **tiêu đề series** (L2): *Talking Head* serif nghiêng trên + **VIDEOS** sans hoa khổng lồ, **đầu người che chữ E** (chữ sau người), "EP. 4" nhỏ canh phải. Vào blur → nét + nảy scale khoảng 5 frame | Nhận diện series (người xem cũ biết ngay) |
| 4 | 7,96–9,76 | "Any graphic or text element should never just appear," | **B-roll glitch / datamosh** RGB nhoè (xanh lá, đỏ, cyan) đổi mỗi 2–8 frame. **Đúng 1 từ ở giữa khung**, xen kẽ sans đậm (Any · graphic · or) và serif nghiêng (text · element · should · never · just) | Phát biểu luật, năng lượng cao |
| 5 | 9,76–12,08 | "…appear, it should all have movement." | Đen tuyền → **thẻ profile IG bật lên** (nhỏ + blur → nét, 4 frame) đúng chữ "appear." → thẻ mờ tắt → **nền trắng ngà #F1F1F1**, thẻ vào lại bằng blur → nét + bóng đổ mềm, trôi nhẹ ("have · movement.") | **Minh hoạ đúng nghĩa từ** |
| 6 | 12,08–15,24 | "And the same goes for transitioning from one scene to the next one." | A-roll full khung → **warp thu về thẻ** (lens distortion phồng, mép khung cong, f302–316, khoảng 0,55 s) → thẻ bo góc trôi chậm và thu dần trên nền trắng → **trượt sang trái, tăng tốc + motion blur** (13,5→14,04) → nền **hoà tan trắng → xanh** trong 6 frame (14,08–14,32) → **thẻ mới (B-roll đen trắng) trượt từ phải vào, chậm dần** về giữa (14,24–14,72), chữ "next one." | Lời nói "chuyển cảnh" = chính cú chuyển cảnh |
| 7 | 15,24–18,80 | "So let's spice up this simple and plain text on screen right here." | Nền trắng; **PiP A-roll nhỏ bo góc** ở giữa-dưới (vào bằng blur); icon mũi tên (logo Finecut) tự vẽ; chữ **sans nhỏ màu xanh, đổi tại chỗ không có chuyển động** = mẫu "trước" cố ý trơn. Ở 17,0 s nền hoà tan sang xanh (4 frame), chữ thành trắng | Hiện trạng "trước" (problem) |
| 8 | 18,80–27,84 | "First, create a nested sequence… Keyframe the first text layer from the center to the left side. And keyframe the second… from the right side to the center." | **Chia đôi: trên khoảng 37 % là screen recording Premiere** (timeline nest → hộp đặt tên "Text 1" → keyframe → preview chữ trượt trên trắng/xanh + thẻ đường cong keyframe → Effect Controls), **dưới khoảng 63 % là A-roll**. A-roll vào bằng blur → nét. Phụ đề sans trắng nhỏ từng từ ở ngực. Screen rec đổi cảnh theo từng câu lệnh | Các bước (how-to) |
| 9 | 27,84–31,36 | "That way your video feels more dynamic and you create a continuous flow." | Full khung trắng, **từng từ to ở giữa**: sans đậm xanh (That · way · your · video) → serif nghiêng xanh (feels · more · dynamic) → "dynamic" **trượt ra trái** (giữa → trái) đúng lúc nền hoà tan sang xanh → chữ trắng **trượt từ phải vào giữa** (you · created · a · continuous · flow.) | **Kết quả "sau"**: dùng đúng kỹ thuật vừa dạy (chữ 1 giữa → trái, chữ 2 phải → giữa) |
| 10 | 31,36–31,56 | (khoảng nghỉ) | **Flash light leak hồng tím** 5 frame, xanh → hồng → A-roll | Đổi khối sang CTA |
| 11 | 31,56–39,92 | "If you want to go deeper into my full editing process for short form videos, simply comment the word PRO under this video and I'll directly send you a link with more details." | A-roll, phụ đề từng từ (cỡ đổi theo nhấn: "want", "deeper" to hơn). **Punch-in** ở 32,84 ("full editing") + cụm **"full editing process"** sans đậm, từng từ hiện dần (từ chưa nói thì xám) + dòng phụ serif nghiêng nhỏ đổi theo lời (short-form videos · simply · comment · the word). **Punch-out** ở 36,12 đúng chữ "PRO": **'PRO' khổng lồ chrome gradient trắng → xám sau đầu**, bật bằng nhấp nháy 4–5 frame (đặc / mờ / đặc), giữ tới hết, phụ đề chạy tiếp dưới cằm | CTA lead magnet (từ khoá → DM) |

**Tỉ lệ thời lượng:** hook + bằng chứng 12 % · tiêu đề 8 % · luật + minh hoạ 18 % · "trước" 9 % · cách làm 23 % · "sau" 9 % · CTA 21 %.
**Logic flow:** hứa → chứng minh mình đủ trình → gọi tên series → phát biểu luật → minh hoạ luật bằng hình → cho xem "trước" → dạy từng bước → cho xem "sau" (thoả mãn) → CTA. Đây là khuôn "Pinpoint the problem → Offer the solution → Show the transformation" của anh, ép trong 40 s.

## 2. DNA hình
1. **Nền / không gian: chỉ 3 thế giới, luân phiên.**
   - **A-roll tối:** phòng tối, 1 key mềm, đèn practical trắng hậu cảnh, màn hình có waveform xanh, grade teal trầm, da ấm (rất gần 099/107 của Việt).
   - **Trắng ngà #F1F1F1 có noise.**
   - **Xanh cobalt điện #2532E9 có noise.**
   - Trong timeline Premiere (thấy rõ trong screen rec), 2 nền là 2 lớp tên **"Off White + Noise"** và **"Blue + Noise"**: color matte + noise, không phải màu phẳng.
   - Đen tuyền #000 chỉ xuất hiện 1 lần, 1,2 s ("appear").
2. **Camera:**
   - A-roll quay 1 máy, cố định. Nhấn bằng **punch-in/out** (cắt đổi cỡ) đúng từ chốt: f51 "any" (out), 32,84 "full editing" (in), 36,12 "PRO" (out).
   - Không camera move giả.
   - Chuyển động nằm ở **khung hình** (thu về thẻ, trượt, warp) chứ không ở máy quay.
3. **Chữ (hệ 4 tầng của ref 118, đúng nguyên bản):**
   - **(a) Phụ đề từng từ:** sans trắng nhỏ (khoảng 2,5–3 % H), đặt ở ngực/cằm (y khoảng 54–57 %), 1–2 từ mỗi lần, đổi đúng onset từ. Từ nhấn to hơn khoảng 2× (want, deeper, editor).
   - **(b) Serif nghiêng tương phản cao** (kiểu Editorial / Instrument Serif), to (khoảng 7–9 % H), cho từ cảm xúc / từ đắt, đặt trên đầu hoặc giữa khung.
   - **(c) Sans đậm khít** (kiểu Neue Haas / Helvetica Now Display Bold, tracking âm), dùng cho cụm khoá ("full editing process", "VIDEOS") hoặc từ màu xanh.
   - **(d) Chữ khổng lồ sau đầu:** 'PRO' condensed đậm, gradient chrome trắng → xám, ngoặc đơn cong, chiếm 13–55 % H, đầu che chân chữ.
   - Chữ thường là chính; HOA chỉ cho tiêu đề (VIDEOS) và từ khoá CTA ('PRO').
4. **Chữ vào / ra:**
   - Vào: **blur → nét + opacity** 2–4 frame (gần như mọi chữ), có khi kèm scale nhẹ. Từ chưa nói thì **xám mờ**, nói tới thì sáng ("full editing process", "editor").
   - Ra: cắt cứng ở từ kế, hoặc **trượt ngang có motion blur** (khối 9). Chữ khổng lồ bật bằng **flicker**.
   - **Không bao giờ có chữ "đứng chết" xuất hiện trơn**, trừ mẫu "trước" ở khối 7, cố ý trơn.
5. **Bố cục:**
   - A-roll: chữ trên đầu (10–33 % H) hoặc ở ngực (50–57 % H), không đè mặt. Riêng chữ sau đầu thì bị đầu che.
   - Full khung màu: 1 từ ở giữa (47–53 % H).
   - Demo: PiP nhỏ ở giữa-dưới + chữ nhỏ phía trên + icon.
   - Chia đôi: screen rec trên 37 %, người dưới 63 %.
6. **Đồ hoạ phụ:**
   - Thẻ bo góc lớn (khoảng 8 % cạnh) + bóng đổ mềm trên nền trắng.
   - Thẻ profile IG thật của anh.
   - Icon logo vẽ nét.
   - Thẻ "đường cong keyframe" (graph editor thu nhỏ) nằm cạnh chữ demo.
   - B-roll glitch datamosh.
   - Light leak hồng tím.
7. **Màu:**
   - Trắng + **1 accent xanh cobalt** (#2532E9 nền, chữ khoảng #2C33E6).
   - Chữ trên xanh = trắng; chữ trên trắng = xanh.
   - Hồng tím chỉ 5 frame (flash).
   - B-roll đen trắng khi đặt trên nền xanh (thẻ "next one").
8. **Texture:**
   - Noise trên nền màu.
   - Motion blur ở mọi chuyển động nhanh.
   - Blur chuyển tiêu điểm khi vào.
   - Lens distortion khi thu thẻ.
   - Không glow, trừ 'PRO' hơi sáng và "Talking Head" hơi nhoè.

## 3. Ngữ pháp chuyển cảnh (đo từng frame)
| Kiểu | Ở đâu | Số đo |
|---|---|---|
| Zoom-out + blur vào (chữ ký của anh: scale 160 → 100, Gaussian 25 → 0, lens −50 → 0) | f0–8 đầu video | khoảng 8 frame, diff giảm dần 15,8 → 5 |
| Cắt montage cực nhanh | 3,20–4,92 | 6 shot, 7–11 frame/shot |
| Glitch / datamosh (B-roll nhiễu làm "cảnh chuyển") | 7,96–9,76 | đổi texture mỗi 2–8 frame, từ đổi theo lời |
| Đen → thẻ pop (scale nhỏ → đủ + blur) | 10,00 | 4 frame |
| Thẻ mờ tắt → nền trắng, thẻ blur vào lại | 10,80–11,20 | khoảng 6 frame |
| **Warp thu A-roll về thẻ** (lens distortion phồng, scale 100 → khoảng 60 %, bo góc tăng, bóng đổ hiện) | 12,08–12,64 | khoảng 14 frame, ease-out (nhanh đầu) |
| **Thẻ trượt ra trái (tăng tốc) → nền hoà tan trắng → xanh → thẻ mới trượt từ phải vào (chậm dần)** | 13,5–14,72 | ra khoảng 14 frame ease-in + motion blur; hoà nền 6 frame; vào khoảng 12 frame ease-out; **cùng chiều ←**, nên mắt thấy liền (luật DẠNG 2) |
| Cắt sang trang trắng + PiP blur vào | 15,24 | cắt cứng đúng "So" |
| Nền hoà tan trắng → xanh (giữ nguyên bố cục) | 17,00 và 29,44 | 4–6 frame |
| Cắt sang chia đôi, nửa người blur → nét | 18,80 | khoảng 4 frame |
| Chữ 1 giữa → trái, chữ 2 phải → giữa, kèm đổi nền | 29,2–29,8 | chính là kỹ thuật bài dạy |
| Flash light leak hồng | 31,36–31,52 | 5 frame |
| Punch-in / punch-out đúng từ chốt | 2,04 · 32,84 · 36,12 | cắt cứng 1 frame |
| Chữ khổng lồ nhấp nháy bật lên | 36,12–36,28 | đặc / mờ / đặc / mờ / đặc trong khoảng 5 frame |

**Nhịp:** khoảng 25 lần đổi hình lớn trong 40 s, trung bình 1,6 s/lần. Chữ đổi theo từng từ (khoảng 0,15–0,4 s). Năng lượng hình (diff/frame) cao ở 3–5 s (montage), 8–11 s (glitch + thẻ), 12–15 s (chuyển thẻ), 27–32 s (kết quả + flash). Thấp, cho thở, ở phần chia đôi dạy bước (18–27 s) và cuối CTA (37–40 s).

## 4. DNA âm thanh
- **Giọng là chính:** −14,5 LUFS tổng, LRA 1,7 LU (nén chặt, đều).
  - Khoảng nghỉ giữa câu bị siết còn 0,15–0,40 s; chỉ trước khối CTA có nghỉ 0,4 s cho flash.
  - Mid band lúc nói cao hơn lúc nghỉ khoảng 10 dB, nên nhạc nằm dưới giọng khoảng −10 dB.
- **Nhạc nền:**
  - Pad/bass kéo dài, đổi hợp âm khoảng mỗi 1,6 s (beat_this đo khoảng 75 BPM, nhiều khả năng 150 BPM nửa nhịp, ô nhịp khoảng 1,6 s; dưới giọng nên chưa chắc).
  - Không có trống nổi.
  - **Sáng (nhiều treble) ở hook 0–8 s và CTA 31–35 s; tối, gần như cắt treble ở phần dạy 10–25 s** (dải 6–11 kHz lúc nghỉ chỉ khoảng 0–15 dB so với 30–40 dB ở hook). Nghĩa là nhạc được low-pass / đổi đoạn để nhường chỗ khi đang giảng.
- **SFX thưa mà nặng:** chỉ ở các cú đổi khối lớn, không đặt SFX theo từng chữ.
  - **Riser / swell** 6,5 → 7,96 (vào glitch).
  - **Boom trầm** khoảng 10,6–11 (đen → trắng).
  - **Whoosh trầm mạnh** 14,0–14,4 (thẻ trượt + đổi nền).
  - **Impact** 27,84 (vào màn kết quả).
  - **Whoosh** 29,44 (chữ trượt + đổi nền).
  - Tick nhỏ 31,22–31,36 (flash).
  - Có thể có hit nhẹ 36,1 ('PRO').
  - Montage 3,2–4,9 không có hit lớn: để giọng kéo.
- Giống gu SFX Việt đã đo ngày 13/11 (thưa mà nặng, boom trầm ngang giọng, whoosh −18 dB).

## 5. Luật rút ra để dùng lại
1. **1 câu = 1 cảnh, cắt ở âm đầu câu** (±2 frame). Đổi "thế giới" (A-roll / trắng / xanh / chia đôi / B-roll) theo vai của câu: hứa, chứng minh, luật, trước, cách làm, sau, CTA.
2. **Chữ minh hoạ đúng nghĩa**: động từ trong lời (appear, transition, simple, flow) được *diễn* bằng chuyển động.
3. **Không có gì "chỉ hiện ra"**: mọi chữ / thẻ vào bằng blur → nét 2–4 frame; vật ra thì trượt tiếp hướng cũ, cảnh sau vào cùng hướng.
4. **Chuyển cảnh liền dòng chảy** = vật cảnh trước ra theo hướng X (tăng tốc), cảnh sau vào từ phía ngược lại theo cùng hướng X (chậm dần), nền hoà tan ở giữa.
5. **Bảng màu cực hẹp**: tối điện ảnh + trắng ngà + 1 accent điện, nền màu luôn có noise.
6. **Font 2 họ**: sans đậm khít + serif nghiêng, đổi họ để nhấn nhịp đọc.
7. **Punch-in/out chỉ ở từ chốt** (3 lần / 40 s).
8. **Tutorial = trước → bước → sau**, và "sau" phải chính là hiệu ứng của bài.
9. **Âm thanh:** siết khoảng nghỉ, nhạc tối đi khi giảng và sáng lên ở hook/CTA, SFX chỉ ở 5–6 cú đổi khối.

## 6. Làm lại (AE / Remotion / CapCut)
- **AE (Việt có AE 2027, đã quen pipeline `after-effects-pipeline`):**
  - Nest từng khối chữ thành precomp.
  - Keyframe Position (giữa → trái, phải → giữa) bằng ease kiểu Easy Ease mạnh, bật Motion Blur shutter 180.
  - Nền = solid + Noise (khoảng 8–12 %, không màu).
  - Thu thẻ = Transform scale + CC Lens / Optics Compensation + mask bo góc + Drop Shadow.
  - Flash = light leak overlay Screen 5 frame.
  - 'PRO' sau đầu cần matte người (RVM đã có).
- **Remotion:** có sẵn `MatchCutTest` (khớp tốc độ dB = dA·M/N), hệ chữ 4 tầng (`_HE-CHU-ANTLON_ap-dung-VML.md`), kit thẻ.
- **Khác luật nhà Việt cần hỏi khi brief:**
  - font của ref là sans đậm + serif nghiêng, còn nhà Việt là **Futura Regular + Playfair Display, chữ thường** (Việt chốt: không tự thêm font);
  - accent xanh cobalt vs mint #00F7A9 MagentX;
  - flash hồng tím (ngoài palette).

## 6b. Đo lại từng frame (08/12, Việt bảo "phân tích kỹ lại đoạn nâng cấp chữ + thành quả")
Số đo: `D:\viet-work\5_12\ref\measure_full.tsv` (script `measure_text.py`, frame 15–32 s ở `ref\f2\`). x tính theo % chiều ngang khung, cỡ theo % chiều cao 1280.

**Bài học thật của tập này: "nâng cấp chữ" = KHÔNG thêm hiệu ứng.** Cùng một câu, cùng kiểu đổi từ tại chỗ. Chỉ khác ở 3 điểm:
- cả dòng có chuyển động (keyframe vị trí + ease);
- chữ to hơn;
- nền đổi thế giới đúng chỗ tách câu.

**A. "Trước" (15,24–18,80) — cố ý trơn, cố ý nhỏ.**
- Nền trắng ngà + noise. Lúc vào, trắng loé 253 rồi về 241 trong 8 frame.
- Thẻ PiP người nhỏ, bo góc lớn, giữa-dưới, rộng khoảng 40 % W, y 58–78 %. Icon logo nét tự vẽ trong 8 frame (y khoảng 38 %).
- Chữ: 1 từ / cụm 2 từ mỗi lần, sans đậm cỡ khoảng 2 % H, giữa khung, ngay trên thẻ. Đổi tại chỗ đúng onset, **vị trí đứng yên tuyệt đối** (x không đổi suốt 3,5 s).
- Câu bị tách 2 nửa bằng nền:
  - "So let's spice up this simple and plain" ở nền trắng, chữ xanh;
  - đúng chữ "text" (17,00), nền hoà tan trắng → xanh trong 6 frame, giữ bố cục, chữ thành trắng: "text on screen right here."
- Ra: 5 frame cuối, chữ và icon nhoè rộng ra (blur out), rồi cắt.

**B. Tutorial (18,80–27,84) — demo trên CHÍNH câu "trước".**
- Chia đôi: screen rec trên 37 % (crop sát chỗ đang thao tác: timeline → hộp đặt tên "Text 1" → đặt keyframe → Effect Controls), người dưới 63 %, phụ đề trắng nhỏ từng từ ở ngực.
- Khi nói "keyframe the first text layer from the center to the left side" (23,1–24,4), preview là đúng bố cục "trước" (nền trắng, câu "So let's spice up this simple plain" đổi từ tại chỗ), nhưng **cả dòng giờ trôi trái và tăng tốc**: x 0,49 → 0,46 → 0,44 → 0,41 → 0,36 → 0,23 → 0,10. Dưới chữ có **thẻ đồ thị tốc độ** tối nhỏ: đường cong bằng rồi dựng lên (ease-in).
- Khi nói "…from the right side to the center" (26,3–27,8), nền xanh, "text on screen right here." **lao từ phải vào rồi chậm dần** về giữa. Thẻ đồ thị lúc này là đường dốc đứng rồi nằm phẳng (ease-out).
- Người xem được thấy chữ trơn ban nãy biến thành chữ động **trước** màn thành quả.

**C. Thành quả (27,84–31,36) — câu kế tiếp, full khung, chỉ chữ + nền.**
- **1 từ mỗi lần, đúng tâm khung (y 50,0 %)**, đổi tại chỗ đúng onset. Từ đầu cụm vào bằng scale khoảng 118 → 100 % + blur trong 4 frame. Các từ sau cắt thẳng (từ nhấn mờ → rõ 4 frame).
- **Cụm 1** "That way your video feels more dynamic" (nền ngà, chữ xanh):
  - sans đậm cho từ thường, serif nghiêng cho "feels more dynamic";
  - cỡ chữ khoảng 9 % H, rộng 22–37 % W.
- **Cụm 1 KHÔNG đứng yên:** vừa hiện là bắt đầu trôi trái và tăng tốc suốt 1,64 s. Tâm x theo thời gian: 0,50 → 0,48 (0,5 s) → 0,44 (0,7 s) → 0,40 (0,9 s) → 0,36 (1,1 s) → 0,26 (1,4 s) → 0,16 (1,56 s) → ra khỏi mép trái. Đường cong x ≈ u^2,4 (ease-in, **keyframe ở đoạn kết thúc**); tốc độ cuối khoảng 2 % W/frame, có motion blur.
- **Đổi nền** trắng → xanh: 6 frame (29,44–29,64), bắt đầu khi chữ 1 sắp ra hết.
- **Cụm 2** "you created a continuous flow." (chữ trắng):
  - từ nối "you / created / a" rất nhỏ (cỡ khoảng 2,8 % H), từ chốt "continuous / flow." to gấp khoảng 2 lần (khoảng 5,5 % H);
  - "continuous" hiện mờ rồi rõ trong 4 frame.
- **Cụm 2 lao từ ngoài mép phải vào** (x 0,98 ở 29,56) rồi chậm dần kiểu hàm mũ (sau mỗi khoảng 0,2 s còn khoảng 0,63 quãng): 0,82 (0,2 s) → 0,70 (0,44 s) → 0,62 (0,68 s) → 0,58 → 0,55 (1,04 s) → 0,53 → 0,51 (1,44 s) → 0,50 (1,64 s). Đây là **keyframe ở đoạn mở đầu**, ease-out dài.
- **Khớp chuyển động:** 2 cụm cùng hướng ←. Tốc độ ra của cụm 1 (khoảng 2 % W/f) gần bằng tốc độ vào của cụm 2 (khoảng 3 % W/f) → mắt thấy 1 dòng chảy.
- **Giữ:** "flow." đứng giữa khoảng 0,2 s → flash light leak 5 frame → A-roll.
- **Không có:** bóng đổ, glow, vòng, chấm, chữ nền, camera 3D, nghiêng. Chuyển động duy nhất là trượt ngang + đổi nền.

**D. Áp vào video Việt (5_12):**

| Khối | ant.lon | Video Việt |
|---|---|---|
| "trước" | 15,24–18,80 | 21,34–24,10 "hãy cùng mình nâng cấp dòng chữ xuất hiện đơn giản / trên màn hình này nhé" (tách nền ở "trên" 23,06) |
| tutorial | 18,80–27,84 | 24,10–36,60 (khoảng đen, toàn MG UI CapCut) |
| thành quả | 27,84–31,36 | câu tương đương là 44,48–48,46 "thì video của bạn sẽ trở nên dynamic hơn / tạo được flow liền mạch và không bị ngắt quãng" (FINE CUT đang để A-roll). Khoảng đen MG3 41,0–44,6 "làm tương tự cho các element khác nhau / với các hướng khác nhau" nằm ngay trước. |

## 7. Dùng khi nào
Tutorial / mẹo dựng ngắn 30–45 s cho kênh Việt mỏi lưng; video "dạy 1 kỹ thuật" có màn trước–sau; series có số tập; CTA comment từ khoá lấy tài liệu (AIMM).
