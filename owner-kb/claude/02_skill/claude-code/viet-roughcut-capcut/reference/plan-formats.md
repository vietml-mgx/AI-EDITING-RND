# Định dạng plan

## 1. cutplan.json (build_roughcut.js)
Thời gian = **giây trên timeline nguồn** (timeline chứa clip thô + caption, như analyze_cut.js in ra ở cột `tl`).
```json
{
  "name": "CẮT THÔ",
  "remove": [[12.0, 13.2], [40.0, 42.5]],     // đoạn bỏ: nói lại, vấp, từ đệm, lan man
  "keepOnly": [[0, 90]],                       // tuỳ chọn: chỉ lấy các khoảng này (vd. Việt chỉ định đoạn)
  "zoom": { "tight": 1.18, "hook": 3.0, "cta": 4.0, "faceShift": 0.2,
            "mode": "alternate",               // "alternate" (mặc định) | "none"
            "tightRanges": [[0, 3.0]] },       // tuỳ chọn: tự chỉ định đoạn chặt (giây trên BẢN CẮT)
  "captions": true                             // chép caption đã căn lại sang bản cắt (mặc định true)
}
```
(JSON thật không có comment.) Đầu ra trong staging: `cuts.json` (tl ↔ giây bản cắt, chặt/rộng), `program_words.json`.

## 2. Plan MG (build_typo.js của viet-typo-capcut, chạy `--source "<tab CẮT THÔ>"` → timeline MG = bản sao bản cắt + MG)
Giống plan typo (`viet-typo-capcut/reference/plan-format.md`), thêm:
```json
{
  "name": "MG",
  "mg": true,                                   // mọi cụm có nền
  "bg": { "preset": "MAGENTX_BACK_1" },          // nền mặc định
  "textColors": { "main": "#141414", "sec": "#3C3C3C" },
  "clusters": [
    { "main": { "text": "3 bước", "at": 4.4 }, "secondary": [ { "text": "chỉ cần", "at": 4.0 } ], "end": 7.4 },
    { "main": { "text": "tự hào", "at": 9.6, "textColor": "#F4C70F" }, "bg": "<preset MG khác nếu có>" }
  ]
}
```
- Thời gian = giây trên **bản cắt** (từ `program_words.json`). Nên ghi `end` cho từng cảnh MG (cảnh MG không nối liền nhau).
- Cụm có `"bg": false` = không nền (chỉ chữ) dù `mg: true`.
