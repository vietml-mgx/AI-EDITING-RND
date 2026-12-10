# 09 — Project Analysis (Phase 6)

**Trạng thái: CHỜ FILE.** Chưa có file .aep/.aepx nào trong Download Vault → chưa phân tích project nào. Không có nhận định nào trong file này là TESTED.

## Định dạng file TYPE LAB đọc được
| Định dạng | Khả năng | Ghi chú |
|---|---|---|
| **.aepx** (XML) | Đọc trực tiếp toàn bộ: comp, layer, thứ tự, in/out, keyframe, text animator, range selector, mask, track matte, expression, effect match-name, font PostScript name | **Ưu tiên.** AE: File › Save As › Save a Copy As XML |
| **.aep** (nhị phân RIFX) | Có thể trích tên comp/layer, chuỗi expression, tên font/effect bằng parser tự viết — **chưa TESTED**, độ đầy đủ thấp hơn AEPX | Dùng khi không mở được AE |
| .ffx (preset) | Chỉ trích được chuỗi; nên áp preset lên text layer rồi lưu AEPX | |
| Ảnh chụp | Fallback: timeline (bật hiển thị keyframe, phím **U** / **UU**), Effect Controls, Graph Editor, Composition Settings | |

## Checklist phân tích cho mỗi project
1. **Cấu trúc:** cây Project panel, comp chính / comp con (pre-comp), kích thước, fps, thời lượng.
2. **Layer:** loại (text/shape/solid/null/adjustment/footage), parent, blend mode, track matte, 3D.
3. **Keyframe:** thuộc tính được animate, thời điểm, nội suy (linear/bezier/hold), speed/influence.
4. **Text animator:** property trong animator, Range Selector (Units, Based On, Mode, Shape, Ease High/Low, Randomize Order, Random Seed), Wiggly/Expression Selector.
5. **Mask / Matte / Expression:** mask path & feather, alpha/luma matte, toàn bộ expression (copy nguyên văn).
6. **Phụ thuộc:** font (PostScript name), effect bên thứ ba (match-name), footage thiếu.
7. **Giải thích:** animation hoạt động thế nào (bằng lời + sơ đồ thời gian).
8. **Tùy chỉnh được:** Essential Properties / controller / slider.
9. **Tái tạo không phụ thuộc template:** recipe từng bước + so sánh với [06](06-text-animation-library.md).

## Mẫu ghi chép (copy cho mỗi project)
```
### <Tên project> — <link Envato>
- File: <đường dẫn> · Định dạng: aep/aepx · AE version lưu: …
- Comp chính: … (w×h, fps, duration)
- Pre-comps: …
- Font: … (VERIFIED từ file)
- Plugin/Effect: …
- Kỹ thuật chính: …
- Range Selector settings: …
- Expressions: …
- Recipe tái tạo: …
- Mức liên quan @ant.lon (D1–D13): …
- Nhãn: TESTED nếu đã dựng lại
```
