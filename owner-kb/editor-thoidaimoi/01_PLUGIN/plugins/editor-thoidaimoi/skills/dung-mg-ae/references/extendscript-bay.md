# Bẫy ExtendScript / After Effects đã gặp (AE 2025–2027, Windows)

## Chạy script
- **Mở AE trước** rồi mới gửi `AfterFX.exe -r <file.jsx>`. Gửi `-r` khi AE chưa lên hẳn thì có thể bật bản AE thứ 2, hoặc AE tự thoát mà script không chạy. `ae-run.ps1` lo việc này: chỉ giữ 1 AfterFX, chờ cửa sổ chính.
- Gửi qua một **launcher** chứa `try { $.evalFile(...) } catch(e) { ghi lỗi ra file }`. Cách này bắt được cả lỗi cú pháp, không bật hộp thoại.
- Đường dẫn có dấu tiếng Việt: trong launcher viết ký tự bằng `\uXXXX` (ae-run.ps1 tự làm).
- Hộp thoại `#32770` (cảnh báo, lỗi) chặn script. `ae-run.ps1` tự đóng và in nội dung hộp thoại ra.
- Không gọi `AfterFX -r` trong lúc `aerender` đang chạy.
- `app.newProject()` khi project hiện tại chưa lưu sẽ bật hộp thoại và treo. Lưu hoặc đóng trước bằng `app.project.close(CloseOptions.SAVE_CHANGES)`.
- AE giữ nhiều RAM sau render dài: tắt AE giữa các lượt render lớn.
- Chuỗi tiếng Việt để trong file JSON (đọc UTF-8), không viết thẳng trong .jsx.

## Cú pháp ES3
- Không có `let`/`const`, arrow function, template string hay `Array.prototype.map/forEach` (phải tự viết vòng `for`).
- Từ khoá làm tên key phải đặt trong ngoặc kép: `{"in": 1}`.
- **Hoisting:** hàm cùng tên ở hai file được `$.evalFile` sẽ ghi đè nhau. Kit mới đặt tên có tiền tố (`KF.`).

## Thuộc tính và keyframe
- `setValue` trên property đã có key: lỗi hoặc mất key. Phải dùng `setValueAtTime`.
- `prop.value` trả giá trị **ở thời điểm hiện tại của comp**. Lấy giá trị tại t bằng `valueAtTime(t, true)`.
- Position và Scale của layer luôn có 3 phần tử. Viết 2 phần tử sẽ ra NaN và `KeyframeEase` báo lỗi. Dùng `.slice(0)` rồi sửa.
- Ease: property spatial dùng mảng 1 phần tử, Scale dùng 3 (xem keyframe-easing.md §7).
- Thêm effect, mask, group hay trim mới làm **tham chiếu property cũ mất hiệu lực** ("Object is invalid"). Lấy lại theo tên hoặc đường dẫn mỗi lần dùng.
- Gắn parent bằng script tính theo giá trị của cha **tại thời điểm hiện tại**. Nên **gắn con trước, đặt key cho cha sau**.
- Opacity của null cha không truyền xuống con. Cụm cần mờ chung thì precomp.
- Null làm camera: đặt Anchor = Position để scale quanh đúng tâm muốn đẩy vào.
- Xoá hết key Time Remap thì AE tắt time remap. Muốn reset thì giữ lại key đầu.

## Chữ
- Font không có trên máy thì AE âm thầm thay bằng Times. Luôn log `textDocument.font` sau khi tạo chữ, và kiểm `app.fonts.getFontsByPostScriptName(n)`.
- Chữ hiện từng từ bằng keyframe (không expression):
  - Cách 1: mỗi từ một layer riêng, key `vao` theo mốc lời.
  - Cách 2: một Text Animator Range Selector "Based On: Words", đặt key cho Start/Offset ở từng mốc lời (Hold giữa các mốc, hoặc ease ngắn).

## 3D và render
- Renderer: Classic 3D = `"ADBE Advanced 3d"` (có DOF và motion blur layer); `"ADBE Calder"` = Advanced 3D mới, không có motion blur layer.
- Layer 2D nằm giữa các layer 3D sẽ tách nhóm 3D.
- Soát frame: `comp.resolutionFactor=[2,2]; comp.saveFrameToPng(t, File)`. File có thể được ghi trễ vài chục giây, nên chờ đủ số file.
- Layer `guideLayer = true` không hiện trong `saveFrameToPng` và không có trong bản render.
- Render final: `aerender -project X.aep -comp "TÊN" -RStemplate "Best Settings" -OMtemplate "High Quality" -output Y.mov`. Cần alpha thì dùng `"High Quality with Alpha"`.

## Shape
- Trong shape layer, **nhóm đầu danh sách nằm trên cùng**. `addProperty` thêm vào cuối, nên phải `moveTo` để sắp lại.
- Shape layer mới nằm ở tâm comp: vẽ path bằng toạ độ tuyệt đối thì đặt position về [0,0].
