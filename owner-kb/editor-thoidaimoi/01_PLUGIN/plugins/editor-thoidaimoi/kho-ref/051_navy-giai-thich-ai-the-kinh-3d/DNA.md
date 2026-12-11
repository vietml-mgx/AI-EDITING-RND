# 051 · Navy đêm — giải thích AI/tài chính bằng thẻ kính 3D + hologram (phụ đề nhỏ trên đầu)

- **Nguồn:** https://www.pinterest.com/pin/1102185708837315269/ · /GatesFX/ · "AI isn't just a trend — it's reshaping global markets." · xem ngày 2026-11-11 · Pinterest — tự tìm vòng 2 (gu Việt). Cùng kênh có nhiều bài cùng khuôn (pin 1102185708840050627, 1102185708845158881, 1102185708843069066).
- **Loại:** explainer theo voice-over: phụ đề nhỏ + cảnh 3D minh hoạ, 2 cắt cứng · **Thời lượng:** 27.6s · **Khung:** 9:16 (720×1280)
- **Look:** **L23** Navy đêm + thẻ kính/hologram (mới)
- **Tag:** toi, navy, explainer, giai-thich, phu-de-tren, the-kinh-3d, holo-3d, the-tweet, dong-xu-xoay, chat-long-phat-sang, hat-quy-dao, vat-vao-tu-duoi, troi-deu-sau-ease, whip-doc, cta
- **Tờ frame:** `sheet-tong.png` (30 frame) · `sheet-day-0.6-9.2s.png` (mỗi 0.45s: não → thẻ "Market" → thẻ tweet → whip)

## DNA (giữ ≥80% khi làm lại)
1. **Nền:** gradient navy từ đỉnh xuống đen: #041336 → #020D24 → #020816 → #020306 (đen chiếm 60–90% khung). Không lưới, không grain thấy được. Sàn phản chiếu tối dưới vật.
2. **Chữ = phụ đề nhỏ cố định trên đầu:** trắng, ~2.5–3% chiều cao, giữa, ở **1/8 trên khung**, đổi theo cụm 1–3 từ theo voice ("The AI boom" · "just hype" · "is moving" · "markets" · "Tech giants" · "are posting"…), cắt/fade nhanh, **không dời** (0 px/s) → lớp neo. Chữ trong cảnh: "Market" condensed đậm trắng trên thẻ kính. Kết: "Share" condensed đậm khổng lồ + "this post" serif italic.
3. **Vật:** não wireframe hologram xanh băng + sàn phản chiếu; **thẻ kính dày** bo góc (viền sáng mảnh, **đốm sáng trôi trong lòng kính** nhoè 40–80 px) mang biểu đồ đường; thẻ tweet nghiêng phối cảnh 3D; đồng xu "$" xoay trong vòng sáng; cột chất lỏng xanh lam phát sáng phun lên với cột sáng mảnh hai bên; hàng bục kính có dải đèn trắng; hạt bụi xoắn ốc quanh quả cầu sáng; đầu robot tròn bóng ở CTA.
4. **Vào từ dưới rồi trôi đều (không về 0):** đo thẻ "Market" (cửa sổ 0.2s): **−309 → −197 → −141 → −84 → −84 → −84 px/s**, rồi tăng tốc ra khỏi khung (4.4s ≈ −250 px/s + lệch ngang). Tức ease-out **cộng** một vận tốc trôi hằng ~84 px/s. Giữa hai cú, cảnh nền 0–19 px/s.
5. **Chiều sâu:** phụ đề (neo, phẳng) · vật 3D giữa khung · đốm sáng nhoè trong thẻ kính · quầng xanh ở đáy. Vật lao qua có motion blur dọc.
6. **Nhịp:** gần như liền mạch — **chỉ 2 cắt cứng** 14.09 · 16.84; còn lại chuyển bằng **đẩy vật cũ lên khỏi khung + vật mới vào từ dưới** (whip dọc 9.15s) hoặc tan vào đen. Một trục chuyển động dọc suốt clip — rất hợp 9:16.
7. **Ánh sáng:** chỉ vật tự phát sáng (cyan / xanh băng), rim lạnh trên thẻ, quầng xanh dưới đáy cảnh.
8. **Màu:** #020306 · #020816 · #020D24 · #041336 · cyan phát sáng ~#41C9F0 → lõi trắng #FCFDFD · xanh tím nhạt trên kính ~#8EA8FF (ước lượng) · chữ trắng.

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0–1.9 | "The AI boom" — não hologram xoay chậm trên sàn phản chiếu |
| 1.9–2.6 | thẻ kính "Market" + biểu đồ lao lên từ dưới (nhoè), chậm dần |
| 2.6–4.4 | thẻ trôi đều lên ~84 px/s, đốm sáng trong kính trượt |
| 4.4–9.0 | thẻ tweet nghiêng 3D, đồng xu "$" xoay trong vòng sáng, đẩy lại gần dần |
| 9.15 | whip dọc → cột chất lỏng xanh phát sáng phun lên, bong bóng kính lơ lửng |
| 14.09 | cắt: hàng bục kính + dải đèn, cột sáng mảnh |
| 16.84 | cắt: hạt bụi xoắn ốc quanh quả cầu xanh |
| 20.9–24 | 2 dòng chữ nhỏ giữa khung tối |
| 24.7–27.6 | "Share / this post" + đầu robot |

## Làm lại trong Remotion
- 2.5D DOM như `HookChieuSau`: phụ đề = lớp cố định ngoài mọi chuyển động (timing theo từ bằng whisper như `MvMagentX`).
- Thẻ kính: div `backdrop-filter: blur(24px)` + `background: rgba(255,255,255,.06)` + viền gradient 1px + 1–2 đốm `radial-gradient` trôi bên trong (sin 3s); hoặc three `MeshPhysicalMaterial transmission`.
- Vào từ dưới: `y = D·EXPO_OUT(f/N) + v0·f/fps` (cộng, không nối), N ≈ 15 frame, v0 = 60–90 px/s; ra bằng `EXPO_IN` + nhoè dọc.
- Hologram: three `EdgesGeometry` / SVG wireframe cyan `additive`, phản chiếu lật dọc opacity .25 blur 4 px.
- Bản MagentX: navy → teal #022A32 → #03161A, cyan → mint #00F7A9; thẻ "Market" → thẻ số liệu học viên / công cụ AI.
- Khác VIỆT POP: phụ đề nhỏ trên đầu, không POP — DNA ref. Khi đè talking-head có thể giữ vật 3D ở nửa dưới và dùng caption POP của Việt; hỏi Việt.

## Dùng khi nào
Explainer AI / tin công nghệ / tài chính theo voice-over, "AI đang thay đổi…", minh hoạ số liệu, video kiến thức không mặt người, CTA share.
