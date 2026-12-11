# 062 · Trắng kiểu iOS: footage thu thành thẻ nổi có bóng, morph thành bong bóng tin nhắn, chữ 1 từ to

- **Nguồn:** https://www.pinterest.com/pin/559994534937149739/ · /dgeltmaker/ (bác sĩ, kênh Gitel Care) · "There is no secret ingredient" · xem ngày 2026-11-11 · Pinterest — tự tìm vòng 3 (talking-head + MG). Cùng kênh: pin 559994534938310741 ("Weight loss magic?").
- **Loại:** talking-head kiến thức (sức khoẻ) xen thẻ chữ trắng + UI iOS · **Thời lượng:** 29.6s · **Khung:** 9:16 (720×1280)
- **Look:** **L02** Trắng tối giản (bản iOS / talking-head)
- **Tag:** talking-head-mg, nen-trang, thu-ve-the, the-noi-bong-do, morph-the-thanh-pill, bubble-chat, toggle-ios, nut-kinh-3d, chu-1-tu-to, chu-ma-thanh-dac, to-mau-trai-phai, doan-van-mo, whip-doc, sang
- **Tờ frame:** `sheet-tong.png` (30 frame cả clip)

## DNA (giữ ≥80% khi làm lại)
1. **Nền:** trắng #FFFFFF tuyệt đối cho mọi cảnh MG; footage người (phòng khám sáng, áo xanh navy) full khung xen kẽ.
2. **Footage ↔ thẻ:** người full khung **co thành thẻ nổi ~92% bề ngang** trong ~4 frame (0.13s), bo ~4% bề ngang (≈ 43 px @1080), **bóng đổ mềm** (lệch y ~15 px, blur ~30 px, 20%), nghiêng 3D nhẹ (rotateY 3–5°). Ra: thẻ **lao xuống chéo có motion blur dọc** (0.6–0.73s), hoặc **co bẹp thành pill xanh → bong bóng iMessage** trong 4 frame (5.03 → 5.17s) — footage "biến hình" thành UI.
3. **Chữ trên footage = 1 từ to:** grotesk đậm trắng ~100 px @1080 ("There" ≈ 50% bề ngang), **giữa khung y ≈ 50%** (ngực / dưới cằm), đổi theo từng từ nói; cụm 2 từ ("There is") thì từ mới hiện **xám → trắng 2–3 frame**. Từ khoá dài ("consistency") **tô màu chạy trái → phải ~0.5s**.
4. **Thẻ chữ trắng (MG xen):** đen đậm "Don't try to be" + **công tắc iOS xanh #34C759 bật/tắt**; nút kính 3D aqua "Be consistent." (vào có nhoè chuyển động); pill đen "that's okay"; navy rất đậm (~#1A12A0) "The / goal is / Results" kèm confetti nhỏ; **đoạn văn khổng lồ mờ cuộn qua** (texture chữ, 0.8–1.0s).
5. **Kết:** nền gradient navy–tím + mock profile Instagram (avatar tròn + nút Follow) — CTA follow.
6. **Nhịp:** 11 cắt + 11 đoạn chuyển động / 29.6s → ~1.4s/beat, xen footage ↔ thẻ trắng liên tục; mỗi cảnh MG 0.6–1.2s.
7. **Tránh khi làm lại:** chữ "perfect" cầu vồng neon + sticker (26.5s) — rẻ, không hợp gu Việt.
8. **Màu:** trắng · đen #111 · xanh iMessage ~#1E9BF0 · xanh lá iOS #34C759 · aqua kính ~#5FE3EC · navy #1A12A0 · hồng chữ tay ~#F07AC8.

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0.0–0.33 | "There" / "There is" trên footage |
| 0.27–0.73 | footage co thành thẻ có bóng, "No" → thẻ lao xuống nhoè |
| 0.8–1.6 | đoạn văn khổng lồ mờ cuộn |
| 2.1 | "in your weight loss" nhỏ giữa trắng |
| 3.1–5.0 | footage → thẻ, "about" / "consistency" tô trái→phải |
| 5.03–6.5 | thẻ co bẹp → bong bóng iMessage xanh |
| 7.2 | "Don't try to be" + công tắc iOS |
| 8.2–12.6 | thẻ footage nổi, chữ 1 từ |
| 13.3–16.3 | "me" · nút kính aqua · pill đen |
| 20.4–22.4 | "The / goal is / Results" navy + confetti |
| 28.5–29.6 | CTA profile IG |

## Làm lại trong Remotion / CapCut
- **Remotion là chính** (nhiều morph): footage `<OffthreadVideo>` trong div; co thẻ = scale 1 → 0.92 + `borderRadius` 0 → 43 px + `box-shadow` trong 4 frame `EXPO_OUT`; morph pill = animate `height` + `borderRadius` + `background` từ video → #1E9BF0 (crossfade 3 frame) — xuất MP4 full khung.
- CapCut làm được bản rẻ: keyframe Scale 100 → 92% + mask round corner + Shadow; nền trắng = canvas trắng.
- Chữ 1 từ: `PopHero` nhưng **tắt overshoot** — ma → đặc 3 frame (luật vòng 3). Công tắc / nút kính: component SVG + CSS (vật thể UI là "vật dẫn" đúng gu 054).
- Bản MagentX: trắng → kem lạnh #F3F5F4 hoặc teal tối; xanh iOS → mint #00F7A9; navy chữ → teal #022A32.

## Dùng khi nào
Talking-head kiến thức ngắn (mẹo, sai lầm, "đừng làm X"), bác sĩ/chuyên gia, video giáo dục; khi muốn **sáng, sạch, kiểu Apple/iOS** và xen nhiều cảnh chữ mà vẫn liền nhờ footage biến thành UI.
