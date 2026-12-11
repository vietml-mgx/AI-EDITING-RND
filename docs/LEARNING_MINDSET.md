# TƯ DUY HỌC (LEARNING MINDSET) — luật gốc để train AI editing agent của Việt

Nguồn: Việt (owner), 2026-12-11 12:38. Mức: **owner-preference, bắt buộc** — đứng trên mọi luật khác về cách học.

> **Luôn học từ MINDSET và PROJECT. Không học qua hình ảnh.**
> Hình ảnh / video chỉ là cửa vào. Kiến thức thật nằm trong cấu trúc project và lý do đằng sau từng quyết định.

## Quy trình 5 bước cho mỗi ref mới

| Bước | Làm gì | Đầu ra | Không được |
|---|---|---|---|
| 1. XEM REF (1 lượt) | Việt đưa ảnh / video ref. AI xem khung hình **một lượt**: nhịp, bố cục, chữ, chuyển động, âm thanh — ghi lại *cái gì* xảy ra và *khi nào* (timecode, frame @ fps). | ref-notes: danh sách sự kiện có timecode | Không đoán thông số từ hình rồi coi là kiến thức. Số đo từ hình chỉ là giả thuyết (L0–L1). |
| 2. HỌC PROJECT | Tìm và mở project thật làm ra hiệu ứng đó: After Effects (.aep), Premiere (.prproj/.mogrt), template / preset (Envato, Mixkit…). Đọc: cấu trúc comp/precomp, layer, keyframe (giá trị, easing, frame), effect stack, expression, mask/matte, text animator, audio layer. Trả lời **vì sao** người làm dựng như vậy. | project-breakdown: cây layer + bảng keyframe + mindset | Không copy file template vào kho kiến thức (bản quyền). Chỉ ghi cấu trúc, thông số, lý do. |
| 3. DỰNG LẠI TỪ TRỐNG (1 lượt) | Mở **project trống**, tự dựng lại hiệu ứng từ đầu theo breakdown — không dùng lại file template. So kết quả với ref (contact sheet / render) và với project gốc. | project tự dựng + render so sánh + RUN-LOG | Không đánh dấu "đã học" nếu chưa dựng lại được. |
| 4. GHI NHỚ | Đóng gói kỹ thuật thành **thẻ** (CARD_SCHEMA) + luật (rules.yaml) + ví dụ (examples.jsonl), ghi rõ mindset: kỹ thuật này giải quyết vấn đề gì, khi nào dùng, khi nào không. | thẻ kỹ thuật (L3 khi đã dựng lại được) | Không lưu "trông giống" — phải lưu "làm thế nào và vì sao". |
| 5. ÁP DỤNG VÀO DỰ ÁN THẬT CỦA VIỆT | Lần sau gặp dự án thật, agent dùng thẻ → dựng → Việt nhận xét → ghi feedback. | bản dựng thật + feedback | — |

Thẻ đạt **L4** khi đã qua bước 5 và Việt chấp nhận.

## Quy tắc cho AI

1. Thứ tự tin cậy: **project gốc > bản tự dựng lại > tài liệu/tutorial > quan sát khung hình.**
2. Mọi thông số trong thẻ phải ghi nguồn: `project` (đọc từ file), `rebuild` (đo trên bản tự dựng), `doc`, hay `frames` (đo từ hình). Thông số chỉ có nguồn `frames` tối đa L1.
3. Một kỹ thuật chưa có bước 2–3 thì thẻ phải ghi `learning_stage` < 3 và nêu rõ còn thiếu project nào.
4. Học **mindset** trước thông số: mỗi thẻ có câu "người làm muốn khán giả cảm/hiểu gì, và cấu trúc project phục vụ điều đó ra sao".
5. Không bao giờ đưa file template/preset có license vào repo; chỉ đưa breakdown và bản tự dựng (nếu là của mình).

## Trường bổ sung trong frontmatter thẻ (CARD_SCHEMA v2)

```yaml
learning:
  stage: 1|2|3|4|5            # bước cao nhất đã đạt trong quy trình trên
  ref: ["https://... (reel/video ref)"]
  project_source: ["envato:<itemId> | mixkit:<id> | own:<path> | none"]
  rebuild: "path/to/own-rebuild.aep | not-yet"
  mindset: "1–2 câu: mục đích của kỹ thuật và vì sao dựng như vậy"
param_sources: {param_name: project|rebuild|doc|frames}
```
