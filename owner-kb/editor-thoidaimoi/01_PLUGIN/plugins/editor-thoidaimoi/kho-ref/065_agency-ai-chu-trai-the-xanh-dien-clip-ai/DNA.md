# 065 · Agency AI: chữ trái nhiều cỡ + ô logo app sau đầu + chương MG xanh điện (iris → nhánh công cụ → thẻ clip AI)

- **Nguồn:** https://www.pinterest.com/pin/1150458667315849699/ · /WHYCGI/ · "How AI tools revolutionize brand storytelling 🚀 CGI | AI | Kling | Sora | Comfy UI" · xem ngày 2026-11-11 · Pinterest — tự tìm vòng 3 (talking-head + MG)
- **Loại:** talking-head founder agency AI/CGI + chương MG giới thiệu công cụ + showcase clip AI · **Thời lượng:** 76.9s · **Khung:** 9:16 (720×1280)
- **Look:** **L08** Xanh hoàng gia + trắng (bản ultramarine đêm #010167)
- **Tag:** talking-head-mg, chu-trai-nhieu-co, chu-ma-thanh-dac, o-logo-sau-dau, chu-sau-nguoi, iris-thu-cham, duong-ve-nhanh, carousel-the, the-clip-ai, thanh-highlight-quet, the-phong-to, whip-blur, nen-xanh-dien, cong-cu-ai, showcase
- **Tờ frame:** `sheet-tong.png` (30 frame cả clip)

## DNA (giữ ≥80% khi làm lại)
1. **Chữ trái nhiều cỡ trong 1 khối:** canh trái x ≈ 8%, khối ở y ≈ 60–68% (ngực, lệch trái khỏi mặt); trong cùng câu trộn **từ nối nhỏ regular** (~45 px @1080: "been", "some of the most"), **cụm đậm vừa** (~70 px: "diving into", "inspiring") và **từ khoá ~2× to** (~130 px: "AI"); khối tối đa 2–3 dòng rồi xoá làm lại.
2. **Từ vào = ma → đặc:** từ mới hiện xám ~40% rồi trắng trong **2 frame**; không trượt, không nảy. Có lúc **thanh highlight xanh điện quét dưới** một cụm nhỏ (trái → phải ~6 frame).
3. **Ô logo app sau đầu:** ô vuông trắng bo góc (~20% bề ngang) mang logo công cụ (ChatGPT, …, "Pitch") **thả xuống từ mép trên** trong ~4–6 frame, nằm ở dải trên 0–25% và **một phần nấp sau đầu người** (cần matte) → chiều sâu 3 lớp: nền – ô logo – người – chữ. Giữ ~2.4s rồi cắt mất.
4. **Chương MG xanh điện (DẠNG 1 liền mạch):** khung người **co thành iris tròn → chấm** trên nền ultramarine #010167 (tâm) → #02014F (mép); từ chấm **một đường trắng hairline tự vẽ** lên rồi ngang, mọc **nhánh có nhãn** (Runway · Kling · Sora · Comfy UI) với **thẻ clip AI bo góc (~25% bề ngang) xếp hàng ngang**, máy trượt sang phải ~1 thẻ / 0.6s; kết bằng **whip blur** sang nền vàng nhạt có thẻ Pika.
5. **Thẻ phóng to:** trên nền xanh, thẻ clip AI lớn dần **10% → 70% bề ngang trong ~0.8s** (`EXPO_OUT`), chữ "At WHY CGI," đè lệch trái.
6. **Footage:** phòng sáng, cây/tượng trắng, áo đen, mic podcast; framing tĩnh với push-in số rất chậm. Talking-head giữ dài 6–10s rồi mới sang chương MG.
7. **Nhịp:** 7 cắt + 5 đoạn chuyển động / 76.9s — chậm, chương MG 3–5s chen giữa.
8. **Màu:** ultramarine #010167 / #02014F · trắng · vàng nhạt nền Pika · đỏ–hồng cảnh glitch 50s (thẻ đỏ phát sáng, tránh nếu làm bản MagentX).

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0–2 | logo agency cam bay qua, talking-head |
| 2.0–5.7 | "been diving into some of the most inspiring AI tools and creations" + 3 ô logo sau đầu |
| 5.7–11.6 | talking-head, chữ trái |
| 11.6–15.3 | iris → chấm → đường nhánh + carousel thẻ Runway / Kling / Sora / Comfy UI |
| 15.4–18.6 | whip → nền vàng, thẻ Pika |
| 26.7–29.2 | chuyển xanh, "CREATIVE Outlook" vòng tròn + "talents." |
| 37.6–38.2 | thanh xanh quét dưới "across all kinds of industries" |
| 38.3–47.7 | thẻ clip AI phóng to trên xanh + "At WHY CGI," |
| 50–53 | cảnh thẻ đỏ phát sáng glitch "AI is" |
| 55–76.9 | talking-head + 1 cảnh AI (người trước sân bóng), logo kết |

## Làm lại trong Remotion / CapCut
- Chữ trái nhiều cỡ: Remotion `.mov` premult, `PopWords` đổi luật vào (ma → đặc 2 frame, không POP), cỡ 45 / 70 / 130 px; neo theo từ.
- Ô logo sau đầu: `.mov` premult đặt **giữa** A-roll và lớp người cắt nền (CapCut Remove BG trên bản nhân đôi) — thứ tự track: A-roll → MG.mov → người.
- Chương xanh: Remotion MP4 full khung — iris = `clipPath: circle(r)` thu `IN_OUT` 8 frame; đường nhánh = SVG `strokeDashoffset` `WRITE`; carousel = translateX hằng tốc + `EXPO_OUT` mỗi bước (V2.3). Clip AI Việt gen đặt trong `public/footage/`.
- Bản MagentX: ultramarine → teal #022A32 (+ mint hairline), thẻ clip = phim AI MagentX; logo tiles = Higgsfield / Kling / Seedance / Claude.

## Dùng khi nào
Founder / agency AI kể quy trình, "những công cụ AI chúng tôi dùng", showcase phim AI giữa talking-head, giới thiệu khoá học AI Media Mastery theo chương.
