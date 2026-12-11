# working-notes — vòng 01 (2026-12-11)

## Bước pipeline
1 DISCOVER: đọc OWNER_KNOWLEDGE_MAP, kho owner phần TYPE LAB, R&D 001. web_search lỗi nên không có nguồn web mới.
2 COLLECT: không tải gì. Tạo thư mục Vault trống.
3 ANALYZE: he-chu-nha.md, doi-chieu-rnd001.md.
4 REPLICATE: DEFERRED (After Effects không dùng được đêm 2026-12-11). Chỉ viết script + test plan.
5 DOCUMENT: README, TEST-PLAN.
6 REPORT: README.md (status: submitted).

## Thử công cụ (nguyên văn rút gọn)
- web_search → {"kind":"error","provider":"duckduckgo","error":"provider_error","message":"Search failed. Check this search provider's configuration and connection, or choose another provider."}
- web_fetch → 200 cho 5 trang docsforadobe; 404 cho 1 URL đoán sai.
- browser status → enabled, profile openclaw, engine chromium, running, cdpReady, chosenBrowser edge. browser open docs → có title "Text Layer Match Names - After Effects Scripting Guide". Đã close tab.

## Registry font (HKLM + HKCU ...\Windows NT\CurrentVersion\Fonts), lọc Futura|Playfair|Inter|Arial|Segoe UI|Times New Roman
Có: Arial, Segoe UI, Times New Roman, Inter Medium, Inter Regular, Inter SemiBold. Tổng 161 mục. Không có mục nào chứa "Futura" hoặc "Playfair".
Lưu ý: bộ lọc không gồm "Georgia"; Georgia trong script là font dự phòng chưa được kiểm có mặt (nếu thiếu, script rơi xuống Times New Roman Italic và báo rõ).

## Match name: có / không có trên trang tài liệu Text Layer (đọc 2026-12-11)
Có: ADBE Text Properties, ADBE Text Document, ADBE Text Animators, ADBE Text Animator, ADBE Text Selectors, ADBE Text Selector, ADBE Text Percent Start / End / Offset, ADBE Text Range Advanced, ADBE Text Range Units, ADBE Text Selector Mode, ADBE Text Selector Max Amount, ADBE Text Selector Smoothness, ADBE Text Levels Max Ease / Min Ease, ADBE Text Random Seed, ADBE Text Animator Properties, ADBE Text Opacity, ADBE Text Fill Color, ADBE Text Blur, ADBE Text Tracking Amount.
KHÔNG có trên trang: ADBE Text Randomize Order, ADBE Text Range Shape, ADBE Text Range Type2 (Based On). Script chỉ dùng cái đầu tiên, có đường lui theo tên hiển thị.

## Kiểm script (không phải test After Effects)
- TL01: 16 939 ký tự; TL02: 17 930 ký tự. Không ký tự > 126. Không let / const / arrow / template / map / forEach. new Function(...) biên dịch được.
- Mock AE viết tay (font giả: Inter Regular, Georgia Italic, Arial Regular; không có Futura / Playfair):
  - TL01 → status built; houseFontOK false; 2 comp, mỗi comp 3 layer; "randomize": Start [6→0, 20→100], Seed [6→0, 20→15], pos [540, 460.8]; "text flicker": Start [16→0, 40→100], Seed [16→0, 40→25], pos [540, 595.2].
  - TL02 → status built; 6 comp; VI: 8 layer (A, B), 15 layer (C: thêm 7 matte); lastFrameUsed 80; bảng keyframe như TEST-PLAN §5.2; REF: here's 6–12, an 12–16, easy 16–22, way 22–28, pop +0/+2/+4.
- Mock dùng công thức bề rộng chữ giả nên cỡ font sau khi "fit" trong mock (168, 93…) KHÔNG phải số thật.

## Quan sát lại frame R&D 001 (bằng mắt)
Xem TEST-PLAN §4.4, §5.4 và doi-chieu-rnd001.md K-1, K-2.

## Không làm
- Không chạy After Effects, không gọi surehandAe, không agent-desktop, không lock file.
- Không vào Instagram, không dùng tài khoản owner.
- Không sửa file R&D 001 đã duyệt.
- Không push Git.

---
## Lần giao 3 (2026-12-11, sau 03:13) — tiếp tục, không làm lại A/B

### Bước pipeline
1 DISCOVER: 4 đợt web_search (50 truy vấn, provider parallel-free, 0 lỗi) + ≈ 50 lượt fetch/browser.
2 COLLECT: 6 preset + 1 link vào 09_PRESETS (đọc 09_PRESETS\README.md trước). Raw JSON trong notes/.
3 ANALYZE: kiểm chéo 4 kỹ thuật (web-collection.md); font + subset tiếng Việt (font-thay-the.md); đọc chuỗi match name trong file preset.
4 REPLICATE: NOT PERFORMED (owner: no AE).
5 DOCUMENT: web-collection.md, font-thay-the.md, presets-da-tai.md, README cập nhật.
6 REPORT: README status submitted.

### Cách đọc match name trong file preset (không mở AE)
PowerShell: đọc byte file .aep/.ffx (RIFX) → ASCII → regex `ADBE [A-Za-z0-9 ]{3,40}`. Với .aep trong zip: mở ZipArchive, copy entry vào MemoryStream. Kết quả:
- Woodpunch .aep: ADBE Text Selectors; ADBE Text Selector; ADBE Text Range Advanced; **ADBE Text Randomize Order**; ADBE Text Random Seed; ADBE Text Wiggly Selector; ADBE Text Wiggly Max Amount; ADBE Text Wiggly Min Amount; **ADBE Text Range Type2**; ADBE Text Opacity; ADBE Glo2.
- FreeVisuals Flicker.ffx: ADBE Text Expressible Selector; ADBE Text Range Type2; ADBE Text Expressible Amount; ADBE Slider Control; (cùng danh sách đầy đủ property animator: Opacity, Fill/Stroke Color/Hue/Sat/Bright, Tracking, Line Spacing, Blur, Character Offset…)
- Mixkit 11 .mogrt → definition.json: fontEditValue "ObjektivMk2-XBold"; capsule "Title_01 (Bold)". Mixkit 240: capsule "TITLE_2", không ghi font.
Giới hạn: chuỗi có trong file ≠ thứ tự/giá trị; chỉ chứng minh match name tồn tại.

### Mixkit tải thế nào
Nút "Download Free Template" (browser action download) → URL thật `https://assets.mixkit.co/video-templates/<id>/mixkit-<id>.zip`. Sau đó tải thẳng bằng Invoke-WebRequest. Browser download chỉ cho lưu trong thư mục tải tạm của browser (lỗi "Invalid path: must stay within downloads directory" khi trỏ ra D:).

### Google Fonts subset
METADATA.pb raw GitHub + CSS API khớp nhau cho 4 font kiểm chéo. Jost: cyrillic, latin, latin-ext (không vietnamese). League Spartan, Josefin Sans, Playfair Display: có vietnamese.

### Không làm
- Không AE / Surehand / agent-desktop / lock file. Không cài font, không cài Captions Gen. Không đăng nhập CapCut/Gumroad/Studio Blou. Không vào Instagram. Không mở trang lậu. Không sửa file R&D 001.
