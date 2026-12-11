# 049 · Teal kính — thành phố chip, macro chất lỏng, ánh sáng nằm trong vật

- **Nguồn:** https://www.pinterest.com/pin/127578601937376268/ · MotionDesigners.Pro "Motion inspiration - Sber" (tác phẩm studio làm cho Sber) · ghim bởi /motiondesignerspro/ · xem ngày 2026-11-11 · Pinterest — tự tìm vòng 2 (gu Việt)
- **Loại:** brand / product 3D không chữ, 6 shot · **Thời lượng:** 17.5s · **Khung:** 9:16 (720×1280)
- **Look:** **L01** (đúng bảng màu MagentX: nền đen teal + khối teal/mint tự phát sáng; lấp chỗ "còn thiếu khúc xạ kính" của L01)
- **Tag:** toi, teal, kinh-mo, vat-tu-phat-sang, macro, dof, chat-long-trong-kinh, caustic, hat-lap-lanh, cat-deu-2s, whip-vat, khoi-3d, khong-chu
- **Tờ frame:** `sheet-tong.png` (30 frame) · `sheet-cat-6-vet.png` (6 vết cắt: 4 frame trước | 4 frame sau) · `sheet-day-8.9-13.8s.png` (mỗi 0.27s: nắp kính → hành lang vây kính → whip)

## DNA (cái làm nên chất của ref — giữ ≥80% khi làm lại)
1. **Nền / không gian:** không có "nền" — khung luôn là cảnh 3D: thành phố khối chip/hộp đen bóng nhìn từ trên xuống, khe giữa các khối toả teal. Đen teal #010506 / #041718 / #042727 chiếm ~45% khung, vùng sáng #047974 / #036A65, highlight bạc-mint #56ABA5 / #66B6AC. Không chỗ nào đen tuyệt đối; xa thì bạc dần về teal (haze).
2. **Ánh sáng nằm trong vật:** khối hero = hộp vỏ đen bóng, lõi **kính dày phát sáng teal** từ trong ra (emissive) → vùng sáng loang mềm, không cạnh cứng. Nắp kính có **vân chấm / caustic trượt** khi camera đi (8.9–10.5s) — texture sống do ánh sáng, không phải grain. Tấm kính cuối (13.3–17.4s) có **hạt lấp lánh li ti** trong lòng kính + vân gân dọc.
3. **Macro chất lỏng (6.6–8.8s):** cận mép hộp kính, bên trong là chất lỏng teal gợn sóng trôi ngang; chỉ mép kính nét, chất lỏng nhoè.
4. **Camera:** mỗi shot một chuyển động đơn, chậm: hạ dọc **28–42 px/s** (0.5–4.4s), trượt chéo 40–85 px/s, shot ngắn tới ~140 px/s; **không dừng trước cắt**. Shot cuối xoay chậm quanh tấm kính 14–42 px/s rồi tối dần.
5. **DOF:** một dải nét. Ước lượng @1080: khối tiền cảnh 30–50 px, khối xa 10–20 px + haze teal; macro chỉ ~15% khung nét.
6. **Nhịp:** cắt cứng **đều ~2.2s**: 4.39 · 6.59 · 8.79 · 10.73; 10.5s nắp kính nhấc lên trượt ra (ease-in) và **cắt khi đang tăng tốc**; 12.95–13.3s thanh kính nhỏ nghiêng, **lao vào camera** (whip bằng vật) → cận tấm kính lớn.
7. **Chữ:** không có. Nếu thêm: sans trắng nhỏ + glow mint khẽ, đặt trên vùng tối ở 1/4 trên khung.
8. **Màu:** #010506 · #041718 · #042727 · #053736 · teal #047974 / #0B796B · mint bạc #56ABA5 / #66B6AC · lõi cháy sáng ~#3FF0D0 (ước lượng).

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0.0–4.39 | thành phố khối chip nhìn từ trên, camera hạ dần 28–42 px/s, khe khối toả teal |
| 4.39–6.59 | cận khối hero: vỏ đen + lõi kính teal phát sáng, trượt chéo chậm |
| 6.59–8.79 | macro mép hộp kính, chất lỏng teal gợn trôi bên trong |
| 8.79–10.73 | nắp kính dày, vân caustic trượt theo camera; 10.5 nắp nhấc, trượt ra, cắt giữa chuyển động |
| 10.73–13.3 | hành lang vây kính trong suốt, thanh kính nhỏ lơ lửng trôi; 12.95 thanh nghiêng, lao vào camera |
| 13.3–17.5 | cận tấm kính lớn có hạt lấp lánh, xoay chậm, tối dần |

## Vì sao mềm, có chiều sâu
- Nguồn sáng ở trong vật → mọi vùng sáng có gradient loang, không viền cứng.
- Shot nào cũng **đang chạy khi vào và chưa dừng khi ra** → cắt đều 2.2s mà không khựng.
- Texture = caustic + hạt lấp lánh đổi theo góc camera; haze teal làm lớp xa lùi lại.

## Làm lại trong Remotion
- Cảnh gần nhất: `Camera3D` (three). Khối = `RoundedBox` vỏ `MeshStandardMaterial {color #050b0c, roughness .25, metalness .6}` + lõi `MeshPhysicalMaterial {transmission .8, thickness 2, roughness .15, color #0aa89a, emissive #00F7A9 ~0.5}`; nắp kính có `normalMap` lưới chấm (CanvasTexture) để ra vân caustic khi camera đi; haze = `fog` #041718.
- DOF tách lớp bằng `cocBlur`, `max` 40–50 px cho khối gần (cao hơn trần 26 hiện tại).
- Macro chất lỏng: plane shader nhiễu trôi (hoặc video chất lỏng làm texture) đặt sau tấm kính `transmission`.
- Hạt lấp lánh: `Points` 200–400 hạt 1–2 px trong khối kính, opacity = `seed(i)` × sin chu kỳ 1–3s.
- Chuyển cảnh: cắt mỗi ~66 frame (2.2s @30) khi camera đang đi; cú cuối: vật lao vào camera (scale ×6–10 bằng `EXPO_IN` + blur tăng) rồi cắt.
- Bản MagentX: thay hộp chip bằng **chữ X MagentX khối kính teal** (bản 3D ở xưởng thử `brandX.ts`); thành phố khối = các khối module khoá học.
- Khác VIỆT POP: không chữ, glow lõi là DNA — hợp luật vì glow có lý do (vật tự sáng).

## Dùng khi nào
Intro/brand MagentX, hook "bên trong công nghệ AI", B-roll 3D cho video AI, nền cho thẻ chữ / CTA.
