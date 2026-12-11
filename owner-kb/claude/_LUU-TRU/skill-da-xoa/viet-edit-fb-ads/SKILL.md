---
name: "viet-edit-fb-ads"
description: "Dựng video quảng cáo Facebook/Instagram hiệu suất theo style Việt (AI MEDIA MASTERY, khách MagentX): hook 3s, module Hook×Body×CTA, 3 biến thể test, safe zone Meta, caption, chính sách, đọc số. Dùng khi edit ads, cutdown, A/B hook."
---

# VIỆT EDIT · FB ADS (v0.1)

Hiệu suất bằng **rõ ràng + tay nghề**, không bằng câu view. AI MEDIA MASTERY định vị ở taste cao: ads phải trông như sản phẩm của người có gu. VIỆT POP, âm thanh, màu, công thức invideo: lấy chuẩn từ skill `viet-edit-talking-head` (load skill đó nếu cần chi tiết). File này chỉ ghi phần riêng của ads.

## 0. Brief (thiếu cái nào thì hỏi gọn trước khi dựng)
- Sản phẩm / offer (giá, quà, hạn), audience, mục tiêu chiến dịch (lead, conversion, awareness, traffic).
- Placement: Reels/Stories 9:16, Feed 4:5, hay cả hai. Thời lượng: 15s / 30s / 45–60s.
- Asset: A-roll, B-roll, screen record, testimonial thật (có đồng ý), logo, nhạc có license.
- Claim đã kiểm chứng: số học viên, kết quả, giải thưởng. Không có trong danh sách thì không lên màn hình.
- Số lượng biến thể cần test và deadline.

## 1. Specs
| Placement | Canvas | Vùng an toàn cho chữ/logo |
|---|---|---|
| Reels / Stories 9:16 | 1080×1920 | Theo hướng dẫn Meta: chừa 14% trên (~270 px), 35% dưới (~670 px), 6% mỗi bên (~65 px) → chữ nằm trong y 270–1250. Kiểm lại bằng preview trong Ads Manager. |
| Feed 4:5 | 1080×1350 | Chữ cách mép ≥ 60 px, tránh góc dưới phải |
| 1:1 | 1080×1080 | Như 4:5 |
- Mặt người khung 9:16: mắt khoảng y 450–700 để chữ có chỗ ở ngực (y 850–1250) mà không đè mặt.
- Sound-off là mặc định: caption luôn bật, CAP ≥ 56 px, tương phản đủ đọc trên điện thoại.
- Xuất: H.264, 1080×1920 (hoặc đúng khung), 30 fps, bitrate cao, AAC 48 kHz; loudness khoảng −14 LUFS, peak ≤ −1 dBTP.

## 2. Cấu trúc module
Dựng thành **block thay được** trên timeline (marker tên block), để ráp biến thể nhanh:
| Block | Thời gian (bản 30s) | Việc |
|---|---|---|
| H · Hook | 0–3s | Dừng ngón tay: hình + chữ + âm cùng lúc |
| P · Problem/Promise | 3–8s | Nói đúng nỗi đau hoặc lời hứa, 1 câu |
| R · Proof | 8–20s | Bằng chứng thật: sản phẩm học viên, behind-the-scenes, demo màn hình, số liệu đã kiểm chứng |
| O · Offer | 20–26s | Cái nhận được, điều kiện, hạn |
| C · CTA | 26–30s | 1 hành động rõ + end card (logo, offer, CTA) 2–3s |
Bản 15s: H 0–3 · P+R 3–11 · C 11–15. Bản 45–60s: thêm 1–2 block R.

## 3. Hook bank (mỗi hook đủ 3 lớp hình + chữ + âm)
- **Kết quả trước:** mở bằng sản phẩm đẹp nhất (khung phim AI hoàn chỉnh) rồi mới nói.
- **Pattern break:** montage ~1 giây 8–3–3–4–5 frame (ant.lon) → A-roll.
- **Claim:** 1 câu khẳng định ngắn + POP-HERO.
- **Before/After trung thực:** cùng một cảnh, trước và sau khi làm đúng cách.
- **Behind-the-scenes:** màn hình timeline/prompt thật đang chạy.
- **Stat:** chỉ dùng số đã kiểm chứng.
Tránh hook hỏi kiểu khẳng định đặc điểm cá nhân người xem (xem §6).

## 4. 3 biến thể test (chuyển thể từ `/trial-reels`)
Cùng body, đổi **lời hứa** chứ không chỉ đổi màu sơn:
- **V1 · Title + karaoke:** câu claim 3 dòng, 1–2 dòng chính to hơn; caption từng từ sáng lên khi nói.
- **V2 · Headline post:** hook viết lại thành headline kiểu bài đăng + avatar/tên; punch-in rơi đúng từ khóa (cách nhau ≥ 1.5s); từ khóa đổi màu ACCENT.
- **V3 · Stat/frame:** một con số hoặc phép so sánh **được nói trong clip** + dòng 3–5 từ; khung hình đặt trong frame.
Đặt tên file: `AMM_<Hook>_<Body>_<CTA>_<khung>_v<số>` (vd. `AMM_H2stat_B1_C1_9x16_v01`). Chạy cùng ngày, cùng ngân sách.

## 5. Luật dựng riêng cho ads
- 10 giây đầu: shot trung bình 1–2s; sau đó được thở. Khoảng 2–3s có một thay đổi thị giác (cut, punch, pop, đổi layout), nhưng mỗi thay đổi có lý do.
- Không cắt giữa từ đang đọc. Caption không nhảy dòng giữa cụm nghĩa.
- Logo/brand xuất hiện trong vài giây đầu (nhỏ, MICRO hoặc trong hình), không chiếm hook.
- Từ lợi ích tô ACCENT, CTA là POP-HERO trong vùng an toàn.
- Ảnh/UI/kết quả là thật. Không nút bấm giả, không giao diện giả.
- Nhạc có license; voice luôn rõ hơn nhạc.

## 6. Chính sách (soát trước khi giao, đối chiếu chính sách Meta hiện hành)
- Không khẳng định hay ngụ ý biết đặc điểm cá nhân người xem ("Bạn đang thất nghiệp?", "Bạn bị…").
- Không hứa thu nhập/kết quả phi thực tế hay đảm bảo. Kết quả học viên phải có thật và ghi rõ là trường hợp cụ thể.
- Before/after không gây hiểu lầm.
- Testimonial và mặt người thật phải có đồng ý.
- Chữ không phủ kín khung.

## 7. Đọc số & vòng lặp
- **Hook rate** = lượt xem 3s / impressions → thấp thì đổi H.
- **Hold rate** = ThruPlay / lượt xem 3s → thấp thì sửa P/R (nhịp, độ rõ).
- **CTR** thấp → sửa O/C (offer, CTA, end card).
- **CPA/CPL** là số cuối cùng.
So với chính lịch sử tài khoản, không so với benchmark chung. Mỗi vòng chỉ đổi một biến.

## 8. QC ads (cộng với QC §8 của `viet-edit-talking-head`)
- [ ] Toàn bộ chữ/logo nằm trong vùng an toàn của placement.
- [ ] Hook đủ 3 lớp; xem tắt tiếng vẫn hiểu.
- [ ] Mọi claim có trong danh sách đã kiểm chứng.
- [ ] Qua checklist chính sách §6.
- [ ] End card đủ: logo, offer, 1 CTA.
- [ ] Mỗi biến thể khác nhau ở lời hứa, nhìn thoáng qua là thấy khác.
- [ ] Tên file đúng quy ước, đúng khung, đúng thời lượng.

## 9. Giao
```
ADS PLAN · <chiến dịch> · <placement> · <thời lượng> · BPM <số / không nhạc>
Ma trận biến thể: H1/H2/H3 × B1 × C1
| Block | TC (mm:ss:ff) | Track | Nguồn | Hành động | Chữ · token | Neo từ | Ghi chú |
```
Kèm: bảng biến thể (lời hứa của từng bản), danh sách file xuất, QC, mục **"Cần Việt xác nhận"** (claim, offer, nhạc, giả định).

invideo: mỗi biến thể là một **branch** (`timeline_history`), block là marker; ráp bằng `nest_clips` hoặc thay block bằng `place_media` mode `replace`. Chi tiết op: §10 skill `viet-edit-talking-head`.