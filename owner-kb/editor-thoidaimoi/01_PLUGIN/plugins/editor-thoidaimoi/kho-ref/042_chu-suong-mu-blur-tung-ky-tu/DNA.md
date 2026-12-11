# 042 · Chữ trong sương — blur từng ký tự, vùng nét trôi, đảo sáng/tối

- **Nguồn:** https://www.pinterest.com/pin/943574559441369161/ · ghim bởi /asarukhanova/ (board "灵感") · xem ngày 2026-11-11 · Pinterest — tự tìm (gu Việt: chiều sâu, mềm, texture)
- **Loại:** poster chữ động, loop · **Thời lượng:** 8.0s (vòng 4s × 2) · **Khung:** 4:5 (720×900)
- **Look:** L20 Chữ trong sương (mới)
- **Tag:** chu-khong-lo, grotesk-khit, chu-tran-khung, blur-tung-ky-tu, rack-focus, marquee-cham, dao-sang-toi, xanh-bang, back-light, loop, texture-chu
- **Tờ frame:** `sheet-tong.png` (30 frame) · `sheet-day-0-2.3s.png` (mỗi 0.12s: pha sáng → đảo tối)

## DNA
1. **Khung đầy chữ:** 4 hàng grotesk đậm khít ("N FOG / BRAIN / AIN FO / IN FOG" — câu "BRAIN FOG" lặp lệch), mỗi hàng cao ~22% khung, chữ tràn mép → chữ thành **texture**, đọc được nhờ lặp.
2. **Mỗi ký tự một độ nét riêng:** vài ký tự nét căng, ký tự cạnh đó nhoè 6–20 px@1080; **vùng nét trôi** qua các ký tự như rack focus chạy ngang → cảm giác sương di chuyển bên trong chữ.
3. **Trôi rất chậm:** hàng chữ dời ngang ~20–25 px/s (≈0.8 px/frame ở 30fps, dưới ngưỡng `driftOk`) nhưng không thấy giật vì ký tự đang nhoè; các hàng không cùng tốc độ.
4. **Đảo sáng/tối mỗi ~2s:** pha sáng (nền xanh băng #D9F5FE → #ABD4F5, chữ đen #19191A) ↔ pha tối (nền đen #19191A, chữ trắng-xanh #B9D8E8 có viền sáng ngược). Chuyển trong ~0.35s (1.68 → 2.04s): một lớp xanh thép #7396B5 dày lên như sương rồi lật.
5. **Pha tối có back-light:** mép chữ sáng xanh nhạt như được chiếu từ phía sau, glow nhẹ → chữ có khối.
6. **Không cắt:** chỉ có 2 "đỉnh" thay đổi lớn ở 1.93s và 5.93s là cú đảo màu.
7. **Màu:** xanh băng #D9F5FE / #ABD4F5 / #B2D5EB · xanh thép #7396B5 · đen #19191A.

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0–1.7 | pha sáng, vùng nét chạy qua "BRAIN" |
| 1.7–2.05 | sương xanh dày lên → đảo sang tối |
| 2.05–3.8 | pha tối, chữ trắng-xanh back-light |
| 3.8–4.1 | đảo lại sáng |
| 4.1–8.0 | lặp vòng 2 |

## Làm lại trong Remotion
- Mỗi ký tự 1 `<span>`; `blur = k·|x_kytu − xFocus(t)|` (k ≈ 0.04, trần 20 px), `xFocus(t)` = sin chậm chu kỳ 4–6s + lệch `seed()` theo hàng.
- Font: Be Vietnam Pro 900 hoặc Anton, tracking −3…−5%; tiếng Việt có dấu → chừa leading theo `viet-text.ts` (chữ tràn khung dễ chạm dấu dòng trên).
- Đảo màu: nội suy nền/chữ bằng `colorAt` (poline) trong ~10 frame, thêm lớp blur 30–40 px phủ toàn khung ở giữa cú đảo (sương).
- Sub-pixel drift được vì chữ nhoè; nếu có ký tự nét đứng lâu thì cho cả hàng ≥1 px/frame hoặc chỉ đổi blur.

## Dùng khi nào
Hook chữ cho chủ đề "mơ hồ / rối / mất tập trung / sương mù trong đầu", nền chữ mờ sau talking-head, chuyển chương có từ khoá lặp, poster động.
