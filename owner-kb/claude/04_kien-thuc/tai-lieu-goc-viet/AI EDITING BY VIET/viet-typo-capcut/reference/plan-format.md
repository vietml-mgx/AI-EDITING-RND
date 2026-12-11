# plan.json — định dạng (v2)

Thời gian tính bằng **giây trên timeline nguồn** (lấy từ `read_captions.js`). Toạ độ px từ **tâm khung**, **y dương = xuống**.

```json
{
  "name": "TYPO - <tên video>",            // tên tab timeline mới (tự thêm (2), (3) nếu trùng)
  "seed": 11,                               // random tái tạo được
  "presets": { "main": "main", "sec": "sec" },  // mặc định; có thể là tên preset trong My Preset
  "clusters": [
    {
      "main": { "text": "đức việt", "at": 0.40,
                "preset": "RANDOM POUND UP",  // tuỳ chọn, ghi đè presets.main
                "textColor": "#F4C70F",       // tuỳ chọn: đổi màu chữ của preset
                "colorChange": true,          // tuỳ chọn: chính trắng→vàng. Mẫu chuẩn: bỏ trống = random ~1/3; My Preset: chỉ khi ghi true
                "glow": true,                 // chỉ mẫu chuẩn main
                "speed": 1.7,                 // tuỳ chọn; mặc định: mẫu chuẩn giữ của nó, My Preset chính 1.7 / phụ 1.0
                "scale": 3.3 },               // tuỳ chọn; mặc định tự tính để em ≈ 16.5% cạnh ngắn (178 px trên 1080)
      "secondary": [
        { "text": "test typo", "at": 0.00, "slot": "TL", "preset": "SLIDE POUND RIGHT", "colorChange": false }
      ],
      "anchor": [0, 0],                     // tuỳ chọn: dời tâm chữ chính
      "end": 2.30                           // tuỳ chọn
    }
  ]
}
```
(JSON thật không có comment — xem `examples/test_plan.json`.)

## Script tự tính
- **Cỡ:** từ cỡ chữ thật bên trong preset (size × scale chữ × canvas compound) → scale ngoài để em chính ≈ 16.5%, phụ ≈ 8.25%
  cạnh ngắn của khung; tỉ lệ chính/phụ ≥ 1.6; thu nhỏ nếu chữ rộng quá 85% (chính) / 80% (phụ) bề ngang.
- **Vị trí chữ phụ:** TL TC TR BL BC BR quanh chữ chính; hàng trên chồng 0.2 em(phụ), hàng dưới chỉ chạm; góc bám mép,
  thụt 0.15 em(chính); 2 chữ phụ → 1 trên + 1 dưới; random không lặp vị trí cụm liền trước. Bù vị trí nghỉ của chữ trong preset.
- **Thời gian:** cụm kết thúc khi cụm sau xuất hiện + 0.417 s (cụm trước vừa fade thì cụm sau vào); giữ tối thiểu 0.8 s,
  tối đa 3 s sau mảnh cuối; cụm cuối giữ 2 s. Fade Out luôn kết thúc đúng cuối clip.
- **WARN:** > 5 chữ/cụm, ngoài safe zone 3:4, bị kẹp lề, preset ngắn hơn thời lượng cần, không thấy caption.
