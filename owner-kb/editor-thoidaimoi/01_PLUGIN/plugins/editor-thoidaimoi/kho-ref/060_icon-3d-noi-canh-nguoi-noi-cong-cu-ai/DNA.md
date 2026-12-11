# 060 · Icon / pill 3D bóng nổi cạnh đầu người nói + logo phản chiếu trong kính (tutorial công cụ AI)

- **Nguồn:** https://www.pinterest.com/pin/1103593083717131421/ · đăng bởi /chudu2490/ (nguồn top.toolAI.com, quảng bá Submagic) · "How to Publish Content to All Social Media Platforms in One Click Using AI" · xem ngày 2026-11-11 · Pinterest — tự tìm vòng 3 (talking-head + MG)
- **Loại:** talking-head hướng dẫn công cụ AI + quay macro màn hình + icon 3D · **Thời lượng:** 39.8s · **Khung:** 9:16 (720×1280)
- **Look:** **L28** Phòng ấm tự nhiên + icon/pill 3D bóng + light leak (mới)
- **Tag:** talking-head-mg, icon-3d-canh-dau, pill-3d-xep-chong, counter, logo-phan-chieu-kinh, so-khong-lo-de-mat, punch-out-khi-icon-vao, macro-man-hinh, light-leak, flash-trang, wipe-tien-canh, hook, cta, cong-cu-ai
- **Tờ frame:** `sheet-tong.png` (30 frame cả clip)

## DNA (giữ ≥80% khi làm lại)
1. **Hook 0–2s (đáng học nhất):** cực cận mắt + kính, **logo app phản chiếu trong tròng kính** đổi mỗi 2–3 frame (Facebook → YouTube → TikTok → Instagram), dừng ở Instagram kèm ánh hồng ấm; cụm chữ trên trái "if you're / only / posting on" xếp dòng, từng từ hiện (xám → trắng ~2 frame); rồi **số "1" khổng lồ** (navy gradient, cao ~25% khung) + "platform" (đậm, gradient trắng → xám xanh) vào ở dưới trái, **đè lên nửa dưới mặt**. Footage tự push-in chậm ~10% trong 2s.
2. **Icon app 3D bóng nổi trên đầu:** icon (IG, TikTok, logo app đỏ) **vào to ~1.6× rồi co về chỗ trong ~10 frame (0.33s)**, đậu ở dải trên 10–15% cao, x 25–45%; cạnh nó **counter** "2 → 20 → 20k" trong ~6 frame. Cùng lúc footage **punch-out ~25% trong 4 frame** (mặt nhỏ lại để chừa chỗ) — icon và máy "đổi chỗ" cho nhau.
3. **Pill 3D đỏ bóng "Schedule / Edit / Track":** xoay phối cảnh rotateY ~25°, **mỗi pill cách 0.5s**, chồng dọc trên trái phía trên đầu, nổi lắc rất khẽ; sau đó icon app đỏ đậu bên phải.
4. **Chữ khổng lồ đè thân:** "posting everywhere is very" trắng xếp dòng + "time" đậm khổng lồ gradient xanh xám + "consuming" — chiếm 1/3 dưới, đè lên thân người (người vẫn đọc được mặt).
5. **Phụ đề thường:** nhỏ (~3% cao ≈ 48 px @1080) trắng giữa ngực (y ≈ 60%), **1 từ khoá vàng/hổ phách**; CTA cuối: "comment" serif italic trắng + "PUBLISH" condensed hoa vàng có glow trên nền đèn ấm.
6. **Chèn màn hình:** macro điện thoại cầm tay, màn laptop DOF nông, con trỏ bấm "Publish Now" + zoom; thẻ UI web nổi trước cảnh người ngồi ghế đỏ.
7. **Chuyển cảnh:** 13 cắt + 13 đoạn chuyển động / 39.8s (~1.5s/beat): **light leak cháy vàng ấm 4–6 frame** (7.1 · 11.9 · 16.7 · 22.0s) · **flash trắng 1 frame** (3.30 · 31.15s) · **vật tiền cảnh quét qua ống kính** (14.25s) · cắt cứng.
8. **Màu:** phòng gỗ/kem ánh ngày ấm, da tự nhiên · đỏ app ~#E8382F · vàng từ khoá ~#F5C542 · navy số "1" ~#1B2140 · light leak cam vàng.

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0.0–2.0 | cực cận kính, logo đổi trong tròng, "if you're only posting on" + "1 platform" |
| 2.0–3.3 | "you're killing your growth" đỏ + đường biểu đồ đi xuống, người gõ laptop |
| 3.30 | flash trắng → icon IG to vào + punch-out, counter 20k |
| 5.2–7.0 | icon TikTok + counter "0" |
| 7.1 | light leak → macro điện thoại cuộn feed |
| 11.0–12 | "13k followers" trên điện thoại, light leak |
| 13.7–16.7 | người đứng, "posting everywhere / time consuming" khổng lồ |
| 17.8–27 | macro màn hình, logo app 3D đỏ nổi trên đầu, bấm "Publish Now" |
| 28.0–30 | 3 pill 3D đỏ chồng dần |
| 31.5–36 | thẻ UI nổi trước cảnh ghế đỏ, quay ngoài trời |
| 38.3–39.8 | CTA "comment PUBLISH" vàng glow |

## Làm lại trong Remotion / CapCut
- **Icon / pill 3D:** Remotion `three-kit` (khối bo + `MeshPhysicalMaterial` clearcoat) hoặc PNG 3D (Việt có sẵn icon) + CSS `perspective`; vào = scale 1.6 → 1 bằng `LAND` 10 frame **cộng** drift nổi 10–20 px/s (công thức V2.3). Xuất `.mov` premult, đặt trên A-roll.
- **Punch-out cùng lúc icon vào:** làm trong CapCut (keyframe Scale 125% → 100% trong 4 frame, ease out) — không làm camera move giả trong MG (luật cứng 8).
- **Logo trong kính:** CapCut — mask hình elip theo tròng kính + ảnh logo Blend Screen 60%, đổi ảnh mỗi 2–3 frame (cần footage cực cận đứng yên).
- **Light leak / flash trắng:** CapCut (overlay stock Screen, hoặc solid trắng 1 frame) — rẻ, không cần Remotion.
- Bản MagentX: đỏ → mint #00F7A9 / teal kính (đúng L01), vàng từ khoá → mint; icon = Higgsfield / Kling / Seedance / X MagentX.

## Dùng khi nào
Video dạy công cụ AI / so sánh nền tảng / "đăng 1 lần lên mọi nơi", ads khoá học có số liệu follower, hook mở bằng chi tiết cực cận + số khổng lồ.
