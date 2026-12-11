# 054 · Xanh lá đậm SaaS AI — sao 4 cánh quét chuyển cảnh, pill trong vòng gợn

- **Nguồn:** https://www.pinterest.com/pin/766597167868730547/ · /SlabchukovArtem/ · "SaaS Product Promo - Unique Ai Website" · xem ngày 2026-11-11 · Pinterest — tự tìm vòng 2 (gu Việt)
- **Loại:** promo SaaS / chatbot AI · **Thời lượng:** 28.0s · **Khung:** **16:9** (736×414 bản pin)
- **Look:** **L15** (lime năng lượng trên xanh đậm) + glow kiểu L01
- **Tag:** toi, xanh-la, lime, glow, sao-4-canh, vat-lao-vao-camera, chu-mo-net, the-kinh, chong-tang-kinh, pill, vong-gon, morph-pill-the, cung-sang-chan-troi, website-nghieng, gioi-thieu-tinh-nang
- **Tờ frame:** `sheet-tong.png` (30 frame) · `sheet-day-5.5-12.2s.png` (sao quét → "Ai Chatbot" · chồng kính · pill gợn → thẻ)

## DNA (giữ ≥80% khi làm lại)
1. **Nền:** xanh lá rất đậm #011A09 / #02230E / #032B12 / #033517, vignette, sáng nhẹ ở giữa #02441D / #024C22. Cuối clip **cung sáng chân trời** xanh neon #4CF987 cong ở đáy (glow 40–80 px).
2. **Chữ:** sans đậm vừa (kiểu Inter / General Sans 600), trắng, ~6–7% chiều cao khung, giữa; câu ngắn 2–3 từ; hiện **mờ → nét** (blur ~20 → 0 px trong ~0.25s), không trượt.
3. **Sao 4 cánh làm chuyển cảnh:** sao kem/mint nằm **giữa hai chữ như dấu câu** ("to keep ✦ up with", "feature ✦ requests"), xoay khẽ; rồi **phình lao vào camera** (5.7 → 5.95s, ~8 frame) với blur tăng → phủ kín khung → khung sau "Ai Chatbot" từ mờ → nét (5.95 → 6.2s). Wipe bằng vật, không cắt.
4. **UI:** website lime nghiêng 3D dưới cung sáng; **chồng 4–5 tấm kính** theo chiều sâu, viền mint phát sáng, nội dung mờ dần theo tầng; thanh search pill trên cùng.
5. **Pill trong vòng gợn:** "✦ Ask AI" pill mint trong 2–3 viền pill đồng tâm mảnh, viền **lan ra ngoài như sóng** (10.9–12.0s), rồi pill **morph thành thẻ kính lớn** (12.2s).
6. **Camera:** drift 22–45 px/s gần như cả clip; cú chuyển lớn ~200 px/s (12.6 · 15.0s) luôn kèm nhoè.
7. **Nhịp:** cắt mềm 5.92 · 7.37 · 10.68 · 12.12 · 24.94 + ~10 cụm chuyển bằng chuyển động; mỗi beat chữ 1–1.5s.
8. **Màu:** #011A09 · #02230E · #032B12 · #033517 · #02441D · lime #C8FB48 · mint neon #4CF987 · mint nhạt #D2FBE2 · trắng #F7FCF6.

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0–1.9 | "Your AI Platform" mờ → nét giữa nền xanh đậm |
| 2.0–5.5 | "to keep ✦ up with" · "feature ✦ requests" — sao làm dấu câu, xoay khẽ |
| 5.6–6.2 | sao phình lao vào camera phủ khung → "Ai Chatbot" |
| 7.4–8.6 | website lime nghiêng dưới cung sáng |
| 8.7–10.6 | chồng tấm kính + search pill |
| 10.9–12.2 | pill "Ask AI" trong vòng gợn → morph thành thẻ kính |
| 12.5–17.3 | thẻ kính chat "Hello! How can I help you today?", nghiêng 3D |
| 18.3–22.1 | "Structured Knowledge" · thẻ lime xếp tầng |
| 23–28 | "Motion Ai" · "SaaS Promo" + cung sáng chân trời |

## Làm lại trong Remotion
- Sao 4 cánh = SVG path; wipe: scale 1 → 30 bằng `EXPO_IN` 8 frame + blur 0 → 40 px, cảnh sau vào từ frame cuối bằng blur 20 → 0 (`EXPO_OUT` 8 frame).
- Chồng kính: 4–5 div cùng cỡ, z cách đều, opacity 1 → .35 và blur 0 → 6 px theo tầng, `box-shadow: 0 0 24px rgba(76,249,135,.5)`.
- Vòng gợn: 3 pill viền 1.5 px, scale 1 → 1.6 + opacity .6 → 0, lệch 8 frame, lặp.
- Cung sáng chân trời: ellipse lớn viền 6 px mint + blur 30, chồng lớp blur 80 opacity .4.
- Bản MagentX: xanh lá → teal #022A32, lime → mint #00F7A9 (đổi gần như nguyên vẹn). Khung 16:9 → 9:16: xem `_KIEN-THUC-khung-doc-ngang.md` (chữ giữ giữa, chồng kính dựng dọc).

## Dùng khi nào
Promo công cụ AI / khoá học AI, giới thiệu chatbot / agent, CTA "Hỏi AI", explainer tính năng (YouTube ngang hoặc chuyển dọc).
