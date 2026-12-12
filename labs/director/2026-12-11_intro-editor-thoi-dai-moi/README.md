---
id: director.intro-editor-thoi-dai-moi.cross-review
type: project-log
date: 2026-12-12
software: After Effects (qua Surehand MCP HTTP)
engine_chosen_by_owner: After Effects
comp: 1920x1080, 25 fps, 18,5 s
evidence_level: L3 (dựng thật trong project, chấm chéo trên khung hình render)
status: đạt 9/10 ở cả ba lab trên khung hình tĩnh; chưa xem bản render chuyển động
---

# Intro "Editor Thời Đại Mới" — dựng lại 4 cảnh và chấm chéo đến 9/10

## Mục tiêu
Việt yêu cầu sửa Scene 3, 4, 5 và END của intro (template SaaS, navy + tím), rồi cho ba lab chấm chéo tới khi mỗi lab cho từ 9/10.

Yêu cầu cố định của Việt:
- Scene 3: chân dung tròn lớn, mặt nằm giữa; bảng tên bên dưới; chữ "Gặp" nhỏ phía trên bảng tên.
- Scene 4: giữ độ tròn của pill, không có mặt trên pill, con trỏ sạch và mượt.
- Scene 5: UI gọn, dễ hiểu; không kicker, không eyebrow, không đánh số.
- END: "editor thời đại mới" trên một dòng, giữ nguyên cỡ chữ; "thời đại mới" gradient tím có glow nhẹ; bố cục thú vị hơn kiểu xếp chồng căn giữa.
- Dấu tiếng Việt đúng, không bị cắt. Tổng thời lượng 18,5 s.

## Kết quả chấm

| Lab | Vòng 1 | Vòng 2 | Vòng 3 | Vòng 4 |
|---|---|---|---|---|
| MOTION LAB | 7 | 8 | 9 | – |
| TYPE LAB | 7,5 | 8,5 | 9 | – |
| CUT LAB | 7,3 | 8,2 | 8,9 | 9,0 (chấm lại riêng Scene 4) |

Giới hạn: các lab chấm trên khung hình tĩnh 960 px (một khung 1920 px cho END). Easing, độ mượt, motion blur và chỗ nối cảnh khi phát chưa được đánh giá. Chưa render video.

## Quy trình đã dùng
1. Render 27–40 khung PNG theo mốc thời gian trong từng cảnh, đặt tên `NN_<cảnh>_t<giây>.png`.
2. Giao ba lab chấm song song, chỉ đọc; mỗi lab một trọng tâm (chuyển động / chữ và bố cục / nhịp và kể chuyện).
3. Yêu cầu: điểm từng cảnh, lỗi kèm số file, cách sửa có con số, tách lỗi chặn với góp ý tuỳ chọn.
4. Director kiểm từng nhận xét trên khung hình và trong project trước khi sửa. Nhận xét không khớp thì không sửa mà đưa thành "điểm tranh luận" cho vòng sau.
5. Sửa, lưu, render lại, chấm lại. Lặp tới khi đạt.

## Luật rút ra (máy đọc được)

```yaml
rules:
  - id: intro.label-small-word-tracking
    when: từ ngắn chữ thường (2–4 ký tự) làm nhãn phụ
    do: tracking cuối 0–20; vào bằng opacity + trượt 16–42 px
    dont: giãn tracking rộng hoặc scale từ rất nhỏ (khung trung gian thành glyph méo)
  - id: intro.stack-gap-balance
    when: chân dung -> nhãn nhỏ -> bảng tên xếp dọc
    do: khe nhãn–bảng tên >= 32 px (hệ 1920) ở trạng thái cuối; kiểm tra sau khi bảng tên nở hết
  - id: intro.busy-background-behind-text
    when: nền có sọc/hoạ tiết tương phản cao sau chữ
    do: thêm vignette cùng màu nền, blur lớn, opacity 40–60 % sau cụm chữ
  - id: ui.cursor-click-sequence
    when: con trỏ bấm nút trong UI animation
    do: đi theo đường cong, tới nút rồi đứng yên 5–6 frame, nhấn, nhả; mờ đi trong 4 frame sau ripple
    dont: bấm khi còn đang trôi; để con trỏ dính theo vật thể sau click
  - id: ui.cursor-must-not-hide-icon
    when: nút có ký hiệu (mũi tên)
    do: đặt mũi con trỏ ở góc phần tư dưới-phải của nút để ký hiệu còn đọc được
  - id: ui.click-ripple
    do: ripple màu sáng cùng tông (tím nhạt), tối đa ~130 % đường kính nút, opacity 70 -> 0, không tràn viền trong của khung chứa
  - id: ui.typing-colour-trail
    do: chỉ 3–6 ký tự / một từ đang gõ mang màu nhấn, phần đã gõ về trắng ngay
    dont: tô màu nhấn cả câu đang gõ (tương phản thấp)
  - id: ui.read-hold
    when: một dòng lời hứa hiện bằng typewriter
    do: giữ chữ đứng yên ít nhất ~1 s sau khi gõ xong trước khi có hành động tiếp
  - id: ui.card-entrance
    do: thẻ vào bằng opacity 0 -> 100 + scale 84–88 -> 100 %, so le 2–3 frame, xong trong 0,5 s đầu
    dont: phóng từ scale ~0 (chữ vụn không đọc được ở khung trung gian)
  - id: ui.card-state-uses-label
    do: nhãn thẻ chưa sáng ở 55–60 % opacity, lên 100 % đúng lúc thẻ bật
  - id: ui.sequence-final-hold
    when: chuỗi thẻ sáng lần lượt
    do: trạng thái "sáng đủ" được giữ >= 0,9 s trước khi chuyển cảnh
  - id: ui.label-padding-consistency
    do: nhãn dài nhất còn lề >= 48 px (hệ 1920) mỗi bên trong thẻ; nếu không, nới thẻ trước khi giảm cỡ chữ
  - id: transition.no-double-text
    do: cảnh cũ tắt hẳn trước khi phần tử cảnh mới chạm vào nó; chồng tối đa 2 frame
    dont: để hai lớp chữ bán trong suốt đè nhau
  - id: background.slow-glow
    do: quầng màu nền gần như đứng yên trong một cảnh (chỉ đổi ở điểm cắt)
    dont: để quầng đổi góc theo chu kỳ 1,5–2 s (tranh điểm nhìn với nội dung)
  - id: title.glow-on-duplicate
    when: chữ serif nét mảnh có dấu tiếng Việt cần glow
    do: giữ một lớp chữ nét ở trên; đặt blur/glow ở bản sao bên dưới (blur ~9, opacity ~70 %)
    dont: blur trực tiếp lớp chữ chính (dấu và nét mảnh bị nhoè)
  - id: title.mixed-font-one-line
    when: sans đậm + serif nghiêng trên một dòng
    do: khe giữa hai khối rộng hơn khe giữa các từ serif (~1,6 lần); rule kết thúc ở mép khối sans, tagline bắt đầu ở mép khối serif và kết thúc thẳng mép phải tiêu đề
  - id: template.remove-banding-sweeps
    when: lớp light sweep của template tạo khối elip có banding ở khung chuyển cảnh
    do: tắt lớp đó thay vì cố che
  - id: review.verify-before-fixing
    do: đo lại trên khung độ phân giải đầy đủ hoặc đọc keyframe trước khi sửa theo nhận xét của người chấm
    why: 3 nhận xét vòng 2 không khớp hình (khe "editor"–"thời", nhãn "nhấp nháy", dấu "ờ"); vòng 3 cả ba lab xác nhận không cần sửa
```

## Bài học vận hành (Surehand MCP + After Effects)
- Lưu project ngay sau mỗi lượt sửa, trước khi render. Lần mất kết nối AE lúc 00:44 ngày 12-12 làm mất một lượt sửa chưa lưu.
- Render khung theo lô ~13, dọn bộ nhớ đệm (`ALL_MEMORY_CACHES`) mỗi 7 khung. Không gọi `ALL_CACHES` liên tục trong vòng lặp thử lại.
- Trong `aeRunScript` không nối thẳng mảng vào chuỗi (lỗi "invalid numeric result"); dùng `JSON.stringify` hoặc lấy từng phần tử.
- Hai keyframe trùng thời điểm sẽ gộp làm một; kiểm tra khi đổi mốc thời gian sinh tự động.
- Script sửa nên viết để chạy lại được (kiểm tra trạng thái trước khi đổi).

## Tệp
- `REVIEW-LOG.md` — điểm và lỗi từng vòng.
- `scripts/ae-lib.jsx`, `scripts/ae-dump.jsx` — helper ExtendScript.
- `scripts/s5-ui-builder.jsx` — dựng comp UI ba thẻ của Scene 5.
- `scripts/final-values.jsx` — thông số cuối của Scene 3, 4, END và nền.

Không có trong repo: project .aep, asset của template Envato, ảnh và khung hình có mặt Việt.
