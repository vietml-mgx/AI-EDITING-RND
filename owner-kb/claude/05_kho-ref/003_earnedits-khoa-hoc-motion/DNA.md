# 003 · Quảng cáo khoá học motion (EarnEdits "Beginner Course")

- **Nguồn:** https://www.pinterest.com/pin/1086986060095617784/ · thương hiệu trên hộp: EARNEDITS · xem ngày 2026-11-09
- **Loại:** video quảng bá/bán khoá học 30s, nhiều cảnh MG nối nhau, kết bằng CTA comment · **Khung:** 9:16
- **Tag:** toi, sang, full-khung, vong-xoay-3d (carousel poster), nhan-cam (chữ trong ô màu), serif-italic, script-glow-xanh, duong-ve (nét sáng vẽ mặt nghiêng), luoi, ui-man-hinh, split-footage-ae, cutout-sticker, khung-goc (corner brackets), thanh-search-3d, hop-san-pham-3d, cta, giai-thich, ban-khoa-hoc
- **Tờ frame:** `sheet-tong.jpg` (32 frame), `sheet-chinh.jpg` (3.9 · 8.7 · 17.3 · 21.1 · 28.3s)

## DNA
1. **Cấu trúc:** mỗi 1–2s một "trò" motion khác nhau, như showreel kỹ năng; nối bằng câu nói (voice) chạy suốt, chữ chỉ hiện các cụm chính.
2. **Nền:** xen kẽ đen sâu (đa số) ↔ trắng xám studio sáng (cảnh mở lưới, tường poster, cảnh CTA). Có cảnh xanh lá đậm (hộp quà), cam lửa.
3. **Vòng xoay 3D:** poster/thumbnail xếp trên mặt trụ cong, xoay quanh chữ ở giữa ("How do you come up with these ideas?" / "The Kind of motion"). Hai vòng: trên + dưới chữ, hở ở giữa cho chữ.
4. **Chữ:**
   - Sans mảnh/thường (kiểu Poppins/Inter Light), trắng, giữa khung, chữ hiện **từng từ**.
   - Nhãn: từ trong **ô chữ nhật cam/vàng đặc** ("that · breaks · down"), dòng dưới serif italic nhạt ("Exactly … that").
   - Từ nhấn: **script italic đậm xanh dương glow neon** ("motion") đè lên dòng sans mảnh "The Kind of".
5. **Nét vẽ sáng:** đường line trắng phát sáng tự vẽ thành mặt nghiêng người (line-art), sau chữ.
6. **Footage + UI:** cảnh màn hình (chat AI, prompt dài, lưới ảnh), và **split dọc**: footage AI (ông cụ sửa máy) nửa trên + giao diện After Effects nửa dưới = khoe quy trình.
7. **Ảnh tư liệu:** ảnh retro/đen trắng có **khung góc** (corner brackets) + chú thích viết tay; người cắt nền viền trắng (sticker) + con số to ("Warren Buffet has / 300").
8. **CTA cuối:** nền trắng xám mềm, **thanh search 3D đen** ("The best part" + nút kính lúp cam) rơi xuống có bóng, **hộp sản phẩm 3D** đen–cam bay lên, chữ "Comment 'TUT' and we'll send you the link" hiện theo từ.
9. **Màu:** đen + trắng + **cam #E8892C** (nhãn, nút) + xanh dương neon cho 1 từ.

## Timeline beat (giây)
| t | Chuyện gì |
|---|---|
| 0–1 | đốm lửa cam phát sáng trong tối → khung lưới mảnh |
| 2 | lưới trắng, icon trái tim chrome xanh giữa ô |
| 2.9–4.8 | vòng poster 3D xoay + câu hỏi hiện theo từ |
| 5.8–6.8 | hộp quà xanh mở → bùng sáng cam |
| 7.7–8.7 | nhãn cam "that breaks down" + nét sáng vẽ mặt nghiêng |
| 9.6–11.5 | tường poster trắng (grid ảnh), máy trôi |
| 12.5–15.4 | quay màn hình UI: chat, prompt, lưới ảnh, ảnh xanh lá (green screen) |
| 16.3–19.2 | split: footage AI trên / After Effects dưới |
| 20.1–21.1 | "The Kind of **motion**" script xanh glow + vòng poster |
| 22–23 | ảnh retro khung góc + chú thích tay; sticker người + "300" |
| 24–28.8 | CTA trắng: search bar 3D + hộp khoá học + "Comment TUT" |
| 29.7 | fade đen |

## Làm lại trong Remotion
- Vòng xoay 3D: CSS 3D (`perspective`, mỗi poster `rotateY(i·θ) translateZ(R)`), xoay theo frame; cần ảnh thật trong `public/`.
- Nhãn cam: div nền ACCENT, chữ Be Vietnam Pro 500, từng ô pop lệch 3 frame.
- Script glow: cần font script/italic đậm có dấu tiếng Việt (Fraunces Italic 900 gần nhất) + text-shadow xanh.
- Line-art tự vẽ: SVG path + `strokeDashoffset` + glow.
- Search bar / hộp 3D: CSS 3D đơn giản hoặc ảnh render sẵn.
- Footage + UI split: `<OffthreadVideo>` 2 nửa (cần file quay màn hình thật, không dựng UI giả).

## Dùng khi nào
Video bán khoá học/dịch vụ của MagentX, showreel, giải thích quy trình, CTA "comment để nhận link".
