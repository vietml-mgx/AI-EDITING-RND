# Research: Claude điều khiển After Effects (agent con, kiểm 2026-11-13)
[V] = có nguồn, [INF] = suy luận, UNVERIFIED = chưa xác nhận.

## 1. Adobe chính thức
- [V] Chưa có MCP chính thức dùng được cho AE. MAX 2026-11-10: preview "local MCP integrations" cho agent bên thứ 3 sửa file gốc PS/AI/PR/AE; private beta "early 2027"; chưa có demo AE. https://news.adobe.com/news/2026/11/adobe-powers-new-era-of-creativity · https://thepostflow.com/post-production/software-plugins/adobe-mcp/
- [V] "AI Assistant" (Adobe Creative Agent) trong AE đang beta, chạy trong app, không gọi từ ngoài.
- [V] Connector Adobe cho Claude (2026-04-28, 50+ tool) = tính năng cloud/Express, không sửa project AE.
- [V] UXP cho AE: public beta quanh MAX 2026, GA kèm hybrid plugin Q2 2027; CEP tắt mặc định 12/2028. https://developer.adobe.com/uxp/migration-center/ — tài liệu UXP AE còn "beta", chưa nói keyframe/render queue. https://developer.adobe.com/after-effects/uxp/
- [INF] Bản 26.x hiện tại: ExtendScript (.jsx) vẫn là lớp tự động hoá chạy được.

## 2. MCP cộng đồng (đều không chính thức, MIT trừ IMT Apache-2.0)
| Repo | Sao | Commit cuối | Cách nối | Ghi chú |
|---|---|---|---|---|
| Dakkshin/after-effects-mcp | 888 | 2026-04-01 | panel ScriptUI poll lệnh | chạy JS tuỳ ý không xác thực, chép file vào thư mục cài AE; ít cập nhật |
| a-y-ibrahim/after-effects-mcp (fork) | 29 | 2026-08-15 | panel + hộp thư file | ~57 tool: xem frame, contact sheet, effect, preset, precompose, render queue, aerender; execute-script tuỳ ý |
| **kumoproductions/mcp-aftereffects** | 176 | 2026-10-16 (v0.3.2) | IPC file + startup script | layer, property, keyframe, effect, mask, text, shape, expression, backup, render frame; **script tuỳ ý TẮT mặc định, có chế độ chỉ đọc + allow-list** |
| Immersive-Media-Technologies/aftereffects-mcp | 3 | 2026-11-06 | `AfterFX.exe -r` + hộp thư file | 2 tool bọc ~200 thao tác, 1 undo group/lần, dry run; quá mới |
- [V] Tất cả cần bật "Allow Scripts to Write Files and Access Network". kumo + IMT cảnh báo tên project/đường dẫn/expression gửi lên nhà cung cấp AI.

## 3. Không MCP (dòng lệnh)
- [V] `AfterFX.exe -r "C:\path\script.jsx"` (file) / `-s "<code>"` (chuỗi) chạy vào **instance AE đang mở**; nếu AE chưa mở thì mở cả giao diện; `-noui` chập chờn; `AfterFX.com` hợp chạy nền + lấy mã trả về. https://ae-scripting.docsforadobe.dev/introduction/overview
- [V] `aerender -project p.aep -comp "Comp" -output out.mov [-RStemplate "Best Settings" -OMtemplate "<tên>"]`; thiếu `-comp` thì các cờ template/output bị bỏ qua.
- [V] ProRes xuất native trên Windows từ AE 16.0.1 (12/2018); template "High Quality with Alpha" = ProRes 4444 từ 22.0. [INF] `-OMtemplate "High Quality with Alpha"` → ProRes 4444 alpha (chưa test).
- [V] Preference: Edit > Preferences > Scripting & Expressions > "Allow Scripts To Write Files And Access Network" (mặc định tắt).

## 4. Script điều khiển được gì
- [V] Easing: `setTemporalEaseAtKey` (KeyframeEase speed + influence), `setInterpolationTypeAtKey`, tiếp tuyến không gian. Expression: được nếu `canSetExpression`. Motion blur, 3D layer, shutter angle, renderer; `setTrackMatte()` (≥23.0). Shape: Rect roundness, Trim Paths, Repeater, Round Corners, Gradient Fill, Merge/Offset Paths (matchName). Text: setValue TextDocument; `characterRange()` từ 24.3. Effect thêm theo matchName (kể cả bên thứ 3; matchName Deep Glow UNVERIFIED → đọc từ layer đã gắn).
- [INF] Text animator/range selector thêm bằng addProperty; camera, DOF, render queue có API chuẩn.
- Khó/không: Roto Brush, UI plugin tuỳ biến; **không "thấy" graph editor** → phải render frame/contact sheet để soát.

## 5. Giá
- [V] US$22.99/tháng (năm, trả tháng). Trang vn_vi ghi US$9.19/tháng gồm VAT nhưng FAQ cùng trang ghi 22.99 → kiểm lúc thanh toán. Dùng thử 7 ngày (tự gia hạn nếu không huỷ). 6/2026 Adobe huỷ gói của user VN mua qua đại lý giá rẻ.

## 6. Thay thế
- Cavalry: có JS API nhưng CLI không còn ở 2.7+ (render CLI từng cần Enterprise). Jitter: "Jitter MCP" beta, **chưa export**. Lottie Creator: có MCP từ 2026-04 (ra dotLottie). Rive: MCP chính thức trong editor (Early Access).

## Kết luận agent
1. Đường chắc nhất hôm nay: Claude tự viết .jsx → `AfterFX.exe -r` vào AE đang mở → `aerender -comp … -OMtemplate "High Quality with Alpha"`.
2. Nếu muốn MCP: kumoproductions/mcp-aftereffects (an toàn nhất).
3. Mọi đường đều cần bật quyền script ghi file/mạng.
4. Không xem được graph editor → vòng render frame/contact sheet → soát → sửa; điều khiển chuột bằng ảnh chụp chỉ dự phòng.
5. MCP chính thức Adobe (private beta đầu 2027) + UXP AE (GA Q2 2027): chưa dựa vào.
