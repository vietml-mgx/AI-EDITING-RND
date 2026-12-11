# Báo cáo cấu trúc 8 template Mixkit (đọc file, KHÔNG mở phần mềm) + đo frame preview

- Lab: MOTION LAB · Lượt 2 · 2026-12-11 · REPLICATE: NOT PERFORMED (owner: no AE). Không mở AE/Premiere/Resolve; chỉ đọc byte của file.
- Template nằm tại `D:\r&d OpenClaw\EDITING LAB\09_PRESETS\` (Mixkit Video Templates Free License). Không copy file nào vào bài nộp.
- Công cụ: PowerShell (.NET GZipStream, ZipFile, regex trên byte ISO-8859-1), ffmpeg 8.1 bản Topaz (`C:\Program Files\Topaz Labs LLC\Topaz Video\ffmpeg.exe`).

## 0. Sửa giả định của PIPELINE / lượt 1 (QUAN TRỌNG)

**ffmpeg Topaz GIẢI MÃ ĐƯỢC H.264 nếu ép decoder GPU `-c:v h264_cuvid` (NVIDIA CUVID).** Decoder mặc định `h264_qsv` lỗi ("Error creating a MFX session: -9"), `h264_amf` lỗi (thiếu amfrt64.dll), nhưng `h264_cuvid` chạy, exit 0, đọc đủ 298 frame của preview 1280×720 59,94 fps. Lệnh đã chạy (L3 cho phép đo công cụ, 2 file):
```
ffmpeg -hide_banner -c:v h264_cuvid -i in.mp4 -vf "scale=320:-2,format=gray,tblend=all_mode=difference,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=energy.txt" -f null -
ffmpeg -c:v h264_cuvid -i in.mp4 -vf "select='between(n\,36\,106)*not(mod(n\,2))',scale=256:-2,tile=6x6:padding=2" -frames:v 1 -fps_mode vfr sheet.png
```
Có `hevc_cuvid`, `vp9`, `av1` (libdav1d) trong danh sách decoder; chỉ h264_cuvid đã thử thật. → **Handoff PIPELINE ENGINEER**: cập nhật hướng dẫn thu thập (H.264 đọc được bằng `-c:v h264_cuvid`).

## 1. Bảng tổng hợp

| ID | Phần mềm / file | Định dạng file đọc được? | Hiệu ứng (match name) | Easing tìm thấy | Plugin cần? |
|---|---|---|---|---|---|
| 578 Zoom In And Up | AE CC 2018 (Windows), `Transition_Shutter.aep` 1,5 MB | RIFX nhị phân: đọc được chuỗi, KHÔNG đọc được giá trị key | Grid, Motion Tile (`ADBE Tile`, Mirror Edges), Offset, Transform (`ADBE Geometry2`, có Shutter Angle), Mesh Warp (`ADBE WRPMESH`), Warp (Arc/Bulge…), Directional Blur (`ADBE Motion Blur`) | expression **Ease and Wizz 2.5.2 "Curvaceous: inExpo"** + "Expo In, then Expo Out" nhúng trong file | Không. Ease and Wizz chỉ là script sinh expression; expression đã nhúng chạy không cần cài |
| 579 Simple Swipe | AE CC 2018 (Windows), `Transition_Slide.aep` | như trên | Grid, Motion Tile, Offset, Directional Blur, Set Matte (`ADBE Set Matte3`); expression `x=thisComp.width/2` | Ease and Wizz inExpo + Expo In/Out | Không |
| 600 Upwards Swipe Motion Blur | AE 2020 (Mac), `Transition_Smooth.aep` | như trên | Grid, Motion Tile, Offset, Directional Blur, Set Matte; `x=thisComp.width` | Ease and Wizz inExpo + Expo In/Out | Không |
| 608 Liquid Shape | AE (không ghi version), `03.AE Transitions.aep` | như trên | Shape layer: Ellipse, Trim Paths, Wiggle Paths, Repeater, Roughen; hiệu ứng Turbulent Displace, Roughen Edges, Fast Box Blur, Matte Choker, Fill, **CC Glass**; layer "Controller" + Pseudo effect "AE Transitions" (main c1/main c2) | không thấy Ease and Wizz | Không (CC Glass là hiệu ứng có sẵn) |
| 609 Grid Grow | AE (không ghi version), `04.AE Transitions.aep` | như trên | **Card Wipe** (`APC CardWipeCam`: Transition Completion, Rows & Columns, Timing Randomness, Flip Axis), Gradient Ramp, Drop Shadow, shape Rectangle; Luma Matte; Pseudo "AE Transitions"; chuỗi "CINEMA 4D" (renderer được ghi trong project) | không thấy | Không (Card Wipe có sẵn) |
| 131 Zoom Transition | Premiere, `mixkit-131.prproj` 3,4 MB | **gzip → XML 114 MB: đọc được giá trị keyframe** | Replicate (`PR.ADBE Replicate`), Mirror ×4, Offset, Transform ×2 (`AE.ADBE Geometry2`), Lens Distortion ×4, Brightness & Contrast ×2 | Bezier số (xem §2) | Không |
| 209 Zoom Bounce | Premiere, `mixkit-209.prproj` | gzip → XML: đọc được | Replicate, Mirror ×4, Offset, Transform ×2, Brightness & Contrast | Bezier số + key nảy (xem §2) | Không |
| 746 Motion Blur Swipe | Resolve, `Swipe Transition.drp` | zip: `project.xml` 1,6 MB, `MediaPool/Master/MpFolder.xml`, `Gallery.xml` | timeline nằm trong `FieldsBlob` nhị phân → không đọc được hiệu ứng; đọc được FPS = 24, `FrameRate MIXED_FRAME_RATE_RESOLVE` | — | Chưa xác định |

Không có file `.mogrt` nào trong 8 template (brief giả định có; thực tế Mixkit giao .aep / .prproj / .drp).

## 2. Keyframe đọc thẳng từ .prproj (L2: giá trị trong file + khớp đo preview)

Đơn vị thời gian Premiere: 254 016 000 000 tick/giây; sequence 29,97 fps (`FrameRate` = 8 475 667 200 tick/frame). Chuỗi key: `tick, giá trị, 5, kiểu nội suy, tốc độ vào, influence vào, tốc độ ra, influence ra`.

Cấu trúc chung (cả 131 và 209): **2 adjustment layer nối ở vết cắt**.
- Nửa RA (clip A): Transform Scale **100 → 110 (frame 9) → 300 (frame 12)**. Key 110→300: influence ra 100 %, tốc độ ra 0,11 × trung bình; influence vào ≈ 0 → tương đương cubic-bezier ≈ (1, 0,11, 1, 1) = **expo-in, tốc độ đỉnh đúng ở frame cắt**. 9 frame đầu chỉ đi 5 % quãng (100→110), 3 frame cuối đi 95 %.
- Nửa VÀO (clip B): Replicate 2×2 + Mirror ×4 để lấp mép khi ảnh nhỏ hơn khung, Transform Scale đi từ 100 → 200 (tức hình hiển thị **50 % → 100 %**, tiếp tục cùng hướng zoom-in qua vết cắt).
  - 131 (mượt): 100 → 195 (frame 12) → 200 (frame 21). Tốc độ ra ở key đầu = 815 đv/giây = **3,4 × trung bình**, influence 16 % → bung ngay frame đầu, đuôi dài (≈ cubic-bezier(0,16, 0,55, 0,59, 0,94)).
  - 209 (nảy): 100 → **230 (f7)** → 194 (f12) → 203 (f16) → 199 (f19) → 200 (f21). Quy ra hiển thị: 50 → **115** → 97 → 101,5 → 99,5 → 100 %. Vượt 15 % giá trị cuối = **30 % quãng đường**; khoảng giữa các đỉnh 5-4-3-2 frame (nảy tắt dần, chu kỳ ngắn dần).
- Brightness & Contrast: Brightness 0 → **+15 ở đúng frame cắt** (key Hold) → 0 sau 21 frame: loé sáng che vết cắt.
- 131 thêm Lens Distortion: Curvature 0 → −70 trong 11 frame trước cắt; −30 → 0 trong 13 frame sau cắt (méo thùng đỉnh ở vết cắt).
- Tổng chuyển cảnh: 12 frame trước cắt + 21 frame sau cắt = **33 frame ≈ 1,1 s @29,97**; tỉ lệ ra:vào = 12:21 ≈ 1:1,75.

## 3. Đo frame preview (ffmpeg, h264_cuvid) — cái gì đo được

File: `mixkit-209-preview.mp4`, `mixkit-131-preview.mp4` (1280×720, khai báo 59,94 fps, 4,99 s).
- **Mỗi frame nội dung lặp 2 lần** (hiệu số frame lẻ = 0,0–0,2) → hình thật 29,97 fps được đóng gói 59,94. Đo theo frame nội dung (c = n/2).
- Đại lượng đo: trung bình hiệu tuyệt đối độ sáng giữa 2 frame liền kề (YAVG của tblend difference, ảnh xám 320 px) = **proxy tốc độ chuyển động**, không phải tốc độ thật (phụ thuộc chi tiết ảnh và blur).
- 209, chuyển cảnh 1: năng lượng tăng dần từ c20 (1,5) → c29 (53,7, vết cắt) = **9–11 frame tăng tốc**; sau cắt giảm từ 33,4 về ≈ 1 tại c51 (**≈ 22 frame**), có 4 điểm trũng (tốc độ gần 0 = điểm đảo chiều nảy) tại c36, c41, c45, c48 → khoảng cách **5-4-3 frame**, khớp đúng nhịp key 7→12→16→19 đọc từ file (5-4-3). Chuyển cảnh 2 (c92–c125): cùng hình.
- 131: tăng từ c18 → cắt c29 (**11 frame**), giảm về nền (nền ≈ 3–5 vì footage tự chuyển động) sau **≈ 17–19 frame**, không có điểm trũng (không nảy).
- Contact sheet: `frames/mixkit-209_f36-106_even_6x6.png`, `frames/mixkit-131_f36-106_even_6x6.png` (36 frame nội dung c18–c53). Nhìn thấy: clip A phóng to + radial blur chỉ rõ ở 2–3 frame cuối trước cắt; clip B vào với radial blur 2–3 frame rồi nét dần.
- Dữ liệu thô: `notes/energy_209.txt`, `notes/energy_131.txt`.

## 4. Kết luận rút ra (đưa vào thẻ)

1. Template zoom chuyển cảnh thương mại đặt **đỉnh tốc độ đúng ở frame cắt**: nửa ra expo-in, nửa vào expo-out, cùng hướng → trùng luật owner "tốc độ cao nhất rơi đúng frame cắt / không ghét cắt, ghét khựng". Mức: **L2** (giá trị trong file + đo preview + luật owner L1).
2. Nửa vào dài hơn nửa ra (21 vs 12 frame). Ngược với UI enter/exit (ra ngắn hơn vào) — vì đây là chuyển cảnh: nửa ra là "dồn", nửa vào là "lắng". L2 cho 2 template; chưa khái quát.
3. Bản "bounce" vượt 30 % quãng → nằm ngoài vùng Apple khuyên (≤ ~9,5 %). Dùng làm **ví dụ phản chứng** cho thẻ overshoot.
4. Cả 3 template AE swipe/zoom dùng **expo** (Ease and Wizz inExpo / Expo In-Out) + Directional Blur + Motion Tile Mirror Edges — công thức chuẩn của transition MG; không cần plugin khi render.
5. Không đọc được keyframe trong .aep bằng chuỗi (dữ liệu nằm trong chunk nhị phân `ldat`/`tdb4`). Muốn đọc phải viết parser RIFX → handoff PIPELINE.
