# Nhật ký chấm chéo — intro "Editor Thời Đại Mới"

Khung hình chấm nằm ở vault tải về (không đưa lên repo): `07_DIRECTOR/2026-12-11_intro-editor-thoi-dai-moi/review-r1 … review-r4`.

## Điểm

| Vòng | Lab | Scene 3 | Scene 4 | Scene 5 | END | Tổng |
|---|---|---|---|---|---|---|
| 1 | CUT | 7,5 | 6,5 | 7,5 | 8 | 7,3 |
| 1 | MOTION | 7 | 6,5 | 7 | 7,5 | 7 |
| 1 | TYPE | 7 | 8 | 7,5 | 7,5 | 7,5 |
| 2 | CUT | 8 | 8 | 8,5 | 8,5 | 8,2 |
| 2 | MOTION | 8 | 8 | 8,5 | 8 | 8 |
| 2 | TYPE | 8 | 9 | 8,5 | 8,5 | 8,5 |
| 3 | CUT | 9 | 8,5 | 9 | 9 | 8,9 |
| 3 | MOTION | 9 | 9 | 9 | 9 | 9 |
| 3 | TYPE | 9 | 9 | 9 | 9 | 9 |
| 4 | CUT (chỉ Scene 4) | (9) | 9 | (9) | (9) | 9,0 |

## Vòng 1 → lỗi chính và cách sửa
- Scene 3: "Gặp" giãn chữ thành ba ký tự rời và méo ở khung trung gian → tracking 0→12, vào bằng opacity + trượt. Sọc nền tranh với chữ → vignette navy. Khối chật dọc → thu vòng tròn (scale 436→341), thu bảng tên (74 %). Chữ bảng tên ló sát mép khi bảng đang mở → chữ vào trễ hơn bảng.
- Scene 4: pill co liên tục lúc đang đọc, click lệch tâm, ripple tối và tràn, cả câu gõ màu tím, con trỏ dính theo pill → giảm zoom, kéo dài cảnh 2,2→2,9 s, đặt lại điểm đáp, ripple tím nhạt, đuôi màu chỉ ở từ đang gõ, con trỏ mờ sau click.
- Scene 5: giây đầu trống, thẻ phóng từ ~10 %, nhãn chưa sáng giống nhãn đã sáng, nhãn nhỏ → thẻ vào sớm bằng fade + scale 84→100 %, nhãn 58 %→100 %, tăng cỡ nhãn.
- END: "editor" dính "thời", serif nhoè vì blur, tương phản thấp trên quầng tím, rule mờ, tagline không gióng theo điểm nối → nới khe 18 px, chữ nét + halo ở bản sao, nền navy lót, rule 6 px 80 %, gióng tagline.
- Nền: quầng tím nhảy góc theo chu kỳ ~2 s → làm chậm (vòng 2 làm gần như đứng yên).

## Vòng 2 → lỗi chặn và cách sửa
- Scene 3: "Gặp" dính bảng tên sau khi bảng nở → nâng "Gặp" 40 px, hạ bảng 14 px, opacity 94 %.
- Scene 4: không thấy con trỏ đi tới nút; không có nhịp dừng trước khi bấm; pill chồng lên panel Scene 5 → điểm xuất phát gần hơn, tới nút 2,06 s, pill tắt 2,70–2,92 s.
- Scene 5: nhãn dài sát mép thẻ; trạng thái sáng đủ giữ quá ngắn → thẻ rộng 1016, nhãn 96 pt tracking −20; nhịp 0,6 / 1,2 / 1,8 s, sáng đủ từ 2,4 s.
- END: khối elip có banding ở khung chuyển cảnh; tagline hụt mép phải; nền navy lộ vệt → tắt hai lớp light sweep, tracking 485 và dời tagline, nền navy opacity 40 % blur 260.

### Ba điểm Director không sửa (kiểm lại thấy không khớp hình)
- (a) Khe "editor"–"thời" bị cho là hẹp hơn khe giữa các từ serif. Đo lại: rộng hơn. Vòng 3: TYPE đo 54 px so với 31–35 px; MOTION và CUT ước 75–80 px so với 45–50 px. Không sửa.
- (b) Nhãn thẻ 1 "nhấp nháy". Keyframe giữ 58 % tới khi thẻ sáng; TYPE đo độ sáng 164/255 ở cả hai khung. Không sửa.
- (c) Dấu của "ờ" bị glow nuốt. Là nét vẽ của font serif nghiêng (cùng kiểu với dấu sắc của "mới"). Không sửa.

## Vòng 3 → lỗi chặn cuối
- Scene 4 (CUT): con trỏ che đầu mũi tên trên nút, nhịp nghỉ 4 frame sát ngưỡng → điểm đáp dời xuống-phải (+46,+42 so với tâm nút, hệ comp 4K), tới nút 1,98 s, nghỉ 6 frame.

## Góp ý tuỳ chọn còn mở (chưa làm)
- Giữ màu tím cho "dân chuyên" trong đoạn giữ của Scene 4; nút lún 90–92 % cho cú bấm rõ hơn; con trỏ mờ cùng nhịp với pill.
- Panel Scene 5 về 0° ở trạng thái sáng đủ.
- END: kéo mép trái rule ra 6–8 px cho thẳng mép chữ "e"; chọn một màu cố định cho "LAB"; kiểm tra lưới nền có rung khi phát không.
- Cả ba lab đề nghị xem bản render chuyển động một lần trước khi chốt.
