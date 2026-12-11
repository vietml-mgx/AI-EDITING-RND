# KHÔNG COPY ĐƯỢC BẠN · v2 — đặc tả chung (mọi agent dựng cảnh ĐỌC HẾT file này trước khi code)

Promo 60 s khoá **AI MEDIA MASTERY** (MagentX), làm theo ~90 % DNA ref 068 (EarnEdits "They copied your product… but they can't copy you").
Bản v1 nằm ở `src/lab/khoa/` (kit.tsx, A.tsx, B.tsx, C.tsx) — **chỉ để tham khảo/copy ý, KHÔNG sửa**. Bản v2 viết mới trong `src/lab/khoa2/`.

## 1. Việt chê v1 gì (nguyên văn) → v2 phải sửa đúng các điểm này
> "toàn thể t thấy ok, nhưng 3D chưa đẹp và chưa có chiều sâu lắm, và t muốn m dùng font futura […] làm cho t bất ngờ hơn nữa đi, so sánh với ref để xem m còn thiếu gì và làm chưa tốt những gì, sửa lại cho t. làm cả bản dọc và ngang luôn nhé"
> (trước đó) "ko nhất thiết phải bám sát màu của magentx, tự sáng tạo màu và làm nó đa dạng hơn như ref, nhớ là rõ về texture và phải có chiều sâu và mềm mại"

Gu Việt: ghét **khựng / đứng chết** (mọi thứ vào nhanh rồi TRÔI TIẾP, không bao giờ dừng hẳn); thích chiều sâu (tiền cảnh mờ, hậu cảnh mờ, bóng mềm), texture thật (gỗ, giấy, hạt), ánh sáng có hướng, camera hữu cơ; "đỉnh như làm trong After Effects".
Đợt so sánh ref ↔ v1 chấm v1 chỉ giống ref 35–72 % tuỳ cảnh. Kết quả chi tiết cho cảnh của bạn: `qa/khoa2/brief/<agent>.md`.

## 2. Luật cứng
- **Remotion deterministic**: mọi giá trị là hàm của `useCurrentFrame()`. CẤM `Math.random`, `Date.now`, `setTimeout` cho animation, CSS animation/transition, `useFrame`, clock. Ngẫu nhiên → `rnd(i, k)` trong kit. Cập nhật theo frame trong three (camera, vẽ lại canvas, target đèn) làm trong `useLayoutEffect` hoặc ngay trong render.
- **Không dừng hẳn**: sau mỗi chuyển động vào phải còn trôi (scale +0.1–0.25 %/frame, hoặc dịch 0.3–1 px/frame, hoặc đèn/bóng/bụi trôi). Không quá 12 frame mà toàn khung không có chuyển động có chủ ý. Mỗi phách (18.4 frame) tối đa 1 sự kiện chính.
- **Easing**: import từ `src/motion/easing.ts` (LAND vào, IN_OUT A→B, EXIT ra…) và `src/motion/motion2.tsx` (`IN_OUT_80` cú camera mạnh, `POP_OVER_8` pop vọt 8 % một nhịp, `DirBlur` nhoè theo trục khi whip). Không linear (trừ gõ chữ/đếm số), không spring mặc định, không nảy/đàn hồi nhiều nhịp (ngoại lệ duy nhất được phép: menu "lắc đầu" từ chối ở S5 và con lắc của vật treo ở S11).
- **Font**: `FUT` = SFU Futura (400 / 700 / 900, có nghiêng) cho MỌI chữ. Không dùng Anton, Fraunces, Be Vietnam Pro. Ngoại lệ duy nhất: `MONO` (JetBrains Mono) cho số đồng hồ LED, nhãn "máy đánh chữ" trên clapper và nhãn kỹ thuật nhỏ (`BẢN SAO 02`, HUD). Futura **không có** ký tự mũi tên/✓/⌁/☰ → dùng `<Arrow/>`, `<Check/>` trong kit hoặc tự vẽ SVG. Không ép ngang chữ dưới `scaleX(0.85)`. Line-height ≥ 1.25 (dấu tiếng Việt chồng: Ũ Ứ Ể Ắ Ờ Ử Ọ). Tiêu đề kiểu poster: Futura Heavy viết hoa, letter-spacing −0.02em.
- **Nội dung**: tiếng Việt có dấu, giữ đúng câu chữ ở mục 6. KHÔNG bịa số liệu, lượt thích, giá, lịch, link, tên miền, tên người. Tên cấp độ chỉ hiện bằng **badge PNG** có sẵn, không tự gõ lại bằng chữ. Không tải gì từ mạng, không cài gói mới.
- **Hai khung**: mỗi cảnh phải đẹp ở cả **1080×1920 (dọc)** và **1920×1080 (ngang)**. `const {VW, VH, land, L} = useFmt()`; gom số bố cục vào MỘT bảng đầu component: `const lay = L({…số dọc}, {…số ngang})`. Khung ngang KHÔNG được là "bản dọc dán vào giữa": xếp lại trái–phải (vật chính lệch 1/3, chữ nằm cạnh vật), nền/vật phụ lấp hai bên, camera trôi ngang, fov/khoảng cách đổi. Không hở nền, không chữ tràn/cắt.
- **Vùng an toàn**: thứ mang thông tin (câu chốt, CTA, logo, tên cấp độ) — khung dọc nằm trong x 100–940, y 220–1500; khung ngang cách mép trái/phải ≥ 96 px, trên/dưới ≥ 54 px, tránh góc dưới phải.
- **Cảnh có VẬT THỂ thì có phối cảnh + lệch nét; cảnh đồ hoạ sáng (S7, S8, S9, S10, S12) PHẲNG như ref (0° nghiêng)** — chiều sâu của nhóm này đến từ bóng mềm nhiều lớp, mốc nổi, vật tiền cảnh mờ, zoom/trượt.
- **File**: chỉ sửa/tạo file thuộc phần mình (mục 5). Không sửa `kit.tsx`, `kit3d.tsx`, `SPEC.md`, file của agent khác, `src/Root.tsx`, bất cứ thứ gì ngoài `G:\Duc Viet\setup\CLAUDE\xuong-thu`. Cần thêm tiện ích → tự viết trong file của mình.
- Không đụng tới CapCut, không cài phần mềm, không tắt/đổi cấu hình bảo mật Windows, không xoá file ngoài thư mục soát của mình.

## 3. Bộ công cụ
### `src/lab/khoa2/kit.tsx` (2D) — ĐỌC file này
`WW=1080, WH=1920` (thế giới), `BAR=73.47` frame/ô nhịp, `BEAT`, `B(k)`; `FUT`, `MONO`, `MINT`; `c01, P(f,a,b,ease), mix, flo(f, chuKỳGiây, pha), typed(text,f,start,cps), rnd(i,k), IN3, OUT3`; `useFmt()`; `<Cam x y s rx ry rz persp blur>` (camera 2.5D; con đặt bằng toạ độ thế giới 1080×1920, tâm thế giới tự căn vào tâm khung thật); `abs(x,y,w,h)`, `ctr(dx,dy,w,h)` (đặt theo tâm); `<Vig>`, `<Caret>`, `<Star4>`, `<Arrow>`, `<Check>`, `<Dust>` (bokeh DOM), `<Leak>` (vệt sáng mềm). `<Grain>` đã phủ toàn phim ở file ghép — cảnh KHÔNG tự thêm.
> `<Cam s=1>` khung ngang thấy vùng thế giới x ∈ [−420, 1500], y ∈ [420, 1500] (tức dx ∈ ±960, dy ∈ ±540 quanh tâm). Khung dọc: x ∈ [0,1080], y ∈ [0,1920]. Nền phải phủ đủ cả hai, kể cả khi xoay/zoom nhỏ. Đừng đặt `filter`/`overflow:hidden`/`opacity` lên phần tử cha đang `preserve-3d` (làm phẳng 3D).

### `src/lab/khoa2/kit3d.tsx` (three.js thật, đã chạy thử tốt ở cả 2 khung) — ĐỌC file này
- `<Stage3D bg fov shadows env envRot fog shadowType>`: ThreeCanvas theo khung thật + môi trường phản chiếu (RoomEnvironment → PMREM). `env` 0.2–0.35 là vừa. Bóng mặc định `'percentage'` (PCF mềm). **Mỗi cảnh tối đa 1 Stage3D.**
- `<CamRig pos look fov roll>`: đặt camera theo frame (truyền mảng số đã tính từ frame). `fitDist(nửaRộng, nửaCao, fov, VW/VH)` tính khoảng lùi cho vừa khung dọc/ngang.
- `<Fx focus range bokeh bloom thr vig tone res ms>`: DOF thật (focus = khoảng cách camera→vật nét), bloom, vignette, tone mapping ACES, MSAA 4. Đặt làm con CUỐI của Stage3D, đúng 1 cái.
- Đèn: `<KeyLight pos target intensity color size soft>`; `<WindowLight pos target intensity angle cols rows bar soft>` (spot + gobo khung cửa sổ → vệt nắng/bóng đố cửa thật đổ lên cả bàn lẫn vật; intensity ~150–250 ở cách 10–12 đơn vị; dịch `pos` theo frame cho bóng nắng trôi). Đèn điểm/spot dùng đơn vị vật lý: cường độ cỡ 3 × d².
- Texture canvas: `useFonts()` (true khi font sẵn sàng — LUÔN đưa vào deps trước khi vẽ chữ), `useCanvasTex(w,h,draw,deps)` (vẽ lại theo frame được), `font(weight, px, family?, italic?)`, `textWidth(text, cssFont)`, `useImageTex('aimm/…png')`, `woodCanvas(base, dark, seed, w, h, rings)`, `paperCanvas(base, seed, w, h, grain)`, `vnoise/fbm`, `texFrom(canvas, repeat)`. Chữ trên canvas: bước dòng ≥ 1.3 × cỡ chữ, fit bằng `measureText`.
- `<TextPlane lines height align glow position rotation>`: chữ nằm TRONG không gian (bị vật che, chịu DOF + ánh sáng).
- Khối: `useRoundedBox(w,h,d,r,seg)` (bán kính ≤ nửa cạnh ngắn nhất), `slabGeometry(w,h,r,depth)` (tấm bo góc, UV 0..1 mặt trước), `<Ground>` (mặt nhận bóng), `<ContactBlob>` (bóng tiếp xúc: kích thước ≤ 1.15 × vật, opacity ≤ 0.3), `<Dust3D>` (hạt nhỏ, đặt ngoài vùng nét → bokeh).
- Ngoài kit: `src/motion/brandX.ts` → `xGeometry(size, depth, bevel)` (chữ X MagentX 3 mảnh, khối 3D); `src/motion/three-kit.tsx`; `src/motion/camera3d.ts` (`projector` chiếu điểm 3D ra px để ghim chữ DOM sắc nét lên vật 3D).
- Bài học đã đo: `ambientLight` 0.1–0.2; cảnh ấm dùng nắng `#ffd9a8` + fill lạnh rất yếu; màn hình phát sáng `emissiveIntensity` ≤ 0.25; vật kim loại/kính dùng `meshPhysicalMaterial` (metalness, roughness, clearcoat) — KHÔNG dùng `transmission`; vật `castShadow`, mặt bàn `receiveShadow`. Vật `transparent` không ghi depth → chữ/hình cắt dùng `alphaTest`. Luôn có **tiền cảnh mờ + hậu cảnh mờ** và hạt bụi. Chữ nhỏ cần sắc tuyệt đối (câu chốt) → DOM ghim bằng `projector`, hoặc đặt đúng mặt phẳng nét.
- KHÔNG dùng `TTFLoader`/`TextGeometry` (tải mạng). Chữ khối = nhiều lớp TextPlane xếp lùi, hoặc DOM.
- Đọc thêm: `qa/khoa2/brief/_chung.md` (bẫy kỹ thuật three + Remotion, nguyên tắc khung ngang).

### Soát hình (bắt buộc, làm nhiều vòng, cả 2 khung)
```
cd "G:\Duc Viet\setup\CLAUDE\xuong-thu"
npx tsc --noEmit -p .          # file của mình phải sạch lỗi (lỗi ở file agent khác: bỏ qua, đừng sửa)
node scripts/soat.mjs src/lab/khoa2/entry-<agent>.tsx S05,S05L 0-146:12 qa/khoa2/<agent> --scale 0.5
```
→ `qa/khoa2/<agent>/S05/_sheet.jpg` + từng `fNNNN.jpg` (thứ tự frame in ở console). **Tự Read ảnh để xem**, so với `qa/KhongCopyDuoc/cmp/ref-sXX.jpg`, sửa, render lại. Soát riêng frame đầu (0, 1, 2) và frame cuối cảnh (mối nối), và frame giữa mỗi chuyển động. Mỗi lệnh soat ≤ 16 frame; không chạy 2 lệnh soat cùng lúc. Cần soi chi tiết: `--scale 1` với 1–2 frame.
Kiểm chuyển động (1 lần khi gần xong mỗi cảnh, khung dọc):
```
npx remotion render src/lab/khoa2/entry-<agent>.tsx S05 qa/khoa2/<agent>/S05.mp4 --concurrency=2 --log=error
& "G:\Duc Viet\setup\CLAUDE\tools\python\cpython-3.12.16-windows-x86_64-none\python.exe" "G:\Duc Viet\setup\CLAUDE\scripts\soat_chuyen_dong.py" qa/khoa2/<agent>/S05.mp4 qa/khoa2/<agent>/S05_soat
```
→ in % đứng yên (mục tiêu ≤ 10 %), % có năng lượng (≥ 50 %), cảnh báo DEAD (không được có).
Tờ so sánh có sẵn: `qa/KhongCopyDuoc/cmp/ref-s01…s13.jpg, ref-s14a.jpg, ref-s14b.jpg` (REF, mỗi tờ 10 frame, nhãn = giây) và `mine-sXX.jpg` (bản v1).

## 4. Nhịp & thứ tự cảnh (KHÔNG đổi thời lượng — cắt đúng ô nhịp nhạc 98 BPM)
| Cảnh | Bắt đầu (frame toàn phim) | Dài (frame) | Ref | Cách dựng v2 |
|---|---|---|---|---|
| S1 chồng poster/thẻ giấy | 0 | 73 | ref-s01 | **three thật** |
| S2 playlist nghiêng 3D | 73 | 74 | ref-s02 | DOM 2.5D nhiều tầng (translateZ) + DOF theo dải |
| S3 nút neon | 147 | 73 | ref-s03 | DOM + bloom 2 lớp |
| S4 bài đăng MXH | 220 | 74 | ref-s04 | DOM 2.5D |
| S5 điện thoại trên bàn gỗ | 294 | 147 | ref-s05 | **three thật** |
| S6 đồng hồ + sách, bàn tối | 441 | 73 | ref-s06 | **three thật** |
| S7 app ghi chú | 514 | 74 | ref-s07 | DOM phẳng |
| S8 thẻ 3 mốc | 588 | 147 | ref-s08 | DOM phẳng |
| S9 chữ + sao 4 cánh | 735 | 73 | ref-s09 | DOM phẳng |
| S10 tường chữ | 808 | 37 | ref-s10 | DOM phẳng |
| S11 vật treo 3D + chữ khổng lồ | 845 | 110 | ref-s11 | **three thật** |
| S12 câu trên nền trắng | 955 | 37 | ref-s12 | DOM phẳng |
| S13 ô soạn bài + thẻ lửa | 992 | 110 | ref-s13 | DOM + lửa shader |
| S14 khoá học: logo → bay 3D qua 4 cổng cấp độ → tổng kết | 1102 | 441 | (không có ref) | **three thật** + DOM cho logo/HUD/câu |
| S15 khung ngắm + clapper + CTA | 1543 | 257 | ref-s14a, ref-s14b | DOM 2.5D nhiều tầng |
Trong mỗi cảnh `useCurrentFrame()` chạy từ 0. Phách: 18.37 frame; ô nhịp: 73.47 frame. Cú nhấn hình (pop, punch-in, đập) rơi đúng phách/ô nhịp tính từ đầu cảnh (đầu mỗi cảnh trùng đầu ô nhịp; riêng S11 và S13 bắt đầu ở GIỮA ô nhịp → phách mạnh của chúng ở frame 37 và 110).

## 5. Phân công file (mỗi agent CHỈ sửa file của mình)
| Agent | File cảnh | File đăng ký soát | Cảnh | Composition soát (dọc / ngang) |
|---|---|---|---|---|
| o1 | `s01_s02.tsx` | `entry-o1.tsx` | S1, S2 | S01/S01L, S02/S02L, nối: J01-02/J01-02L |
| o2 | `s03_s04.tsx` | `entry-o2.tsx` | S3, S4 | S03/S03L, S04/S04L, J03-04/J03-04L |
| o3 | `s05.tsx` | `entry-o3.tsx` | S5 | S05/S05L |
| o4 | `s06_s07.tsx` | `entry-o4.tsx` | S6, S7 | S06/S06L, S07/S07L, J06-07/J06-07L |
| o5 | `s08_s09_s12.tsx` | `entry-o5.tsx` | S8, S9, S12 | S08/S08L, S09/S09L, S12/S12L, J08-09/J08-09L |
| o6 | `s10_s11.tsx` | `entry-o6.tsx` | S10, S11 | S10/S10L, S11/S11L, J10-11/J10-11L |
| o7 | `s13.tsx` | `entry-o7.tsx` | S13 | S13/S13L |
| o8 | `s14.tsx` | `entry-o8.tsx` | S14 | S14/S14L |
| o9 | `s15.tsx` | `entry-o9.tsx` | S15 | S15/S15L |
- File cảnh hiện là khuôn rỗng (component trả null): viết đè toàn bộ, GIỮ đúng tên export (`S1`, `S2`…) và không nhận props. File entry đã đủ, chỉ sửa khi cần thêm composition phụ.
- Được tạo file phụ cùng tiền tố (vd `s05_phone.tsx`, `s14_gates.tsx`) và asset trong `public/khoa2/<agent>/`. Thư mục soát: `qa/khoa2/<agent>/`.
- Hướng dẫn riêng: `qa/khoa2/brief/<agent>.md` (so sánh ref ↔ v1 từng cảnh của bạn, kế hoạch 3D, bố cục khung ngang) — ĐỌC HẾT; số liệu trong đó theo v1 nên là gợi ý, **SPEC này thắng khi mâu thuẫn**. Kho ý tưởng đầy đủ: `qa/khoa2/brief/_y-tuong.md` (chỉ làm ý được chọn ở mục 7).
- Ưu tiên: **P1** giống ref hơn + đẹp/có chiều sâu + không đứng chết + đúng cả 2 khung → **P2** khoảnh khắc bất ngờ được giao ở mục 7 → **P3** thêm thắt. Không làm P2 nếu P1 chưa đạt. Thà ít mà đẹp, chắc.

## 6. Câu chữ (giữ đúng, có dấu)
- **S1** poster: `HỌ CŨNG` / `CÓ AI` / `NHƯ BẠN` (Futura hoa, có thứ bậc: dòng `CÓ AI` nặng và lớn nhất). Chữ nhỏ trên poster: `Cùng công cụ. Cùng prompt. Cùng model.` Bản photo: nhãn mono `BẢN SAO 02` … `BẢN SAO 05`. Từ `BẠN` phải đọc trọn (không bị băng dán che quá 15 % bề rộng) từ lúc hiện tới frame 58.
- **S2** bìa album + tiêu đề: `Gu` · dòng phụ `MagentX · danh sách phát` · cột `#  Tiêu đề` · bài: `Cứ để họ copy`, `Prompt của bạn`, `Công cụ của bạn`, `Bảng màu của bạn`, `Cả font của bạn`, `Cả trend bạn bắt`, `Cả caption của bạn` · nghệ sĩ mỗi dòng: `AI Media Mastery`.
- **S3** nút: `Cứ` · `để` · `HỌ` · `COPY` · `PROMPT` + các nút mũi tên/viên thuốc trơn. Phím: `Ctrl` `C`.
- **S4** bài đăng của KẺ SAO CHÉP: tên tài khoản `họ` (avatar xám vô danh, không tick xanh). Phím `Ctrl` `V`. Caption gõ: `ĐÓNG GÓI LẠI ý tưởng của bạn, như thể của họ` · dòng xám `Xem tất cả bình luận`. Chỉ icon tim/bình luận/chia sẻ; KHÔNG số đếm, KHÔNG ngày tháng.
- **S5** màn khoá: `Thứ Bảy` · `11:54` · sticker `KHÔNG.` / `MÌNH` / `THẮNG.` · thông báo: app `MagentX`, nội dung `Gu của bạn là của bạn.` · bong bóng xanh: `Nhưng họ không copy được bạn` · menu: `Sao chép` | `Tra cứu` | `Chia sẻ` → báo đỏ `Không thể sao chép`.
- **S6** `Họ` / `không` / `lấy được` · đồng hồ LED đỏ chạy `00:02` → `02:00`.
- **S7** giờ `02:00` · tiêu đề `Ý tưởng` · gõ: `Thứ bạn bật dậy lúc 2 giờ sáng để ghi lại.`
- **S8** 3 dòng gõ: `Họ không giả được năng lượng của bạn` / `Họ không giả được câu chuyện của bạn` / `Họ không có tầm nhìn của bạn`.
- **S9** `Công cụ thì copy được` → `Nhưng gu thì không` (gạch lượn mint dưới `không`, 3 sao 4 cánh mint).
- **S10** tường chữ lặp 3 cụm: `Cứ` · `để họ` · `sao chép` (cột giữa tô lục đậm `#0d5a2b`).
- **S11** `Bạn sẽ tiếp tục` → khối chữ khổng lồ: `SÁNG TẠO` / `CỨ ĐỂ HỌ` / `NHÌN` (dòng cuối vàng `#ffd60a`; chữ ref là heavy bè ngang → Futura Heavy KHÔNG ép).
- **S12** `Bạn cứ đi tiếp.` (FUT 700, đen `#0a0a0a` trên trắng, từng cụm: `Bạn cứ` → `đi` → `tiếp.`)
- **S13** gõ: `Họ có thể bắt kịp tính năng` · caption trên thẻ lửa: `NHƯNG SẼ KHÔNG` → `BAO GIỜ BẮT KỊP` · chữ lớn: `LỬA`. Avatar ô soạn bài: chữ X MagentX (`src/motion/BrandXSvg.tsx`), không dùng chữ `e`.
- **S14** nhãn `KHOÁ HỌC` · logo `aimm/logo-cauvong-trang.png` (1203×730, logo nhiều màu chữ trắng → chỉ đặt trên nền tối) · câu `Học thứ họ không copy được.` · tờ photo trắng: `BẢN SAO 01` · 4 thẻ cấp độ: nhãn `CẤP ĐỘ 01 / 04` … `04 / 04` + badge `aimm/lv1-foundation.png` (1600×310), `aimm/lv2-creator-commerce.png` (1600×439), `aimm/lv3-production.png` (1600×670), `aimm/lv4-manifesto.png` (1600×583) — badge chữ sáng nền trong suốt nên chỉ đặt trên nền màu đậm · HUD `LỘ TRÌNH · 01/04` · tổng kết `4 cấp độ.` / `Một lộ trình.`
- **S15** nhãn đỏ gõ máy chữ `Dân làm content` · ô slate (Futura Oblique mực xanh `#1d3a8a`): PROD. `BẠN` · SCENE `01` · TAKE `01` · ĐẠO DIỄN: `bạn` · MÁY QUAY: `AI` · BẢN SAO: `0` · dòng gõ `đều ở AI MEDIA MASTERY` · con dấu đỏ `BẢN GỐC` · end card: logo khoá `aimm/logo-cauvong-trang.png` + CTA `Đăng ký ngay` + `bắt đầu từ cấp độ 01` + logo `brand/magentx-logo.png` (1450×350) · UI máy quay: `SLO-MO  VIDEO  PHOTO  PORTRAIT  PANO`.
- Bảng màu theo ref, đa dạng theo cảnh (KHÔNG ép màu MagentX): S1 tường teal-đen sần + cam `#E8571F` + băng vàng-đen · S2 đen xám + trắng + nút lục · S3 đen/teal tối + neon lục `#39ff6a` / đỏ `#ff2a3c` / cam `#ff6a1a` · S4 trắng · S5 gỗ sáng ấm + nắng · S6 nâu đen + đèn ấm + LED đỏ · S7 trắng + vàng `#f3b62a` · S8 xám nhạt `#ececec` + lam `#1492ff` · S9 xám nhạt + mint/lục · S10 xám trắng + lục đậm · S11 teal tối + trắng/vàng · S12 trắng · S13 teal tối + lửa cam + chữ lam `#3fd4ff` · S14 mỗi cấp độ một vùng màu: LV1 cam `#ef5f26`, LV2 lam `#2f66ff`, LV3 lục `#16a35c`, LV4 hồng `#d1367a`, nền chung tím mận `#190f22` · S15 than đen + giấy kem `#efe7d3` + sọc lam/đỏ/vàng/lục + đỏ `#c0271c`.

## 7. Mối nối giữa các cảnh + khoảnh khắc bất ngờ được CHỌN
"Vệt chủ đề" xuyên phim: **máy copy chạy được với ĐỒ VẬT (S1 poster bị photo, S3→S4 Ctrl+C/V) → bị từ chối khi đụng tới CON NGƯỜI (S5) → ra giấy trắng khi copy KHOÁ HỌC (S14) → đóng dấu BẢN GỐC (S15).** Giữ các vết cắt cứng tối↔sáng đúng ô nhịp của ref làm xương sống; cắt cứng nghĩa là cắt khi CẢ HAI phía đang chuyển động, không frame trống.
Mối nối khác file phải đúng số dưới đây (hai agent không nói chuyện được với nhau):

| Nối | Kiểu | Cuối cảnh trước | Đầu cảnh sau |
|---|---|---|---|
| S1→S2 (o1) | whip cùng hướng, băng vàng làm cầu | S1: ~12 frame cuối lao theo một hướng + nhoè theo hướng đó, băng vàng phình phủ ≥ 40 % khung ở 2 frame cuối | S2: vào tiếp đúng hướng đó, chậm dần (khung ngang: whip ngang) |
| **S2→S3 (o1→o2)** | **bấm Play → nút neon** | S2 ~f55: nút Play bị bấm (lún 0.86 → 1.12, ripple). f60–73: camera duỗi thẳng và lao vào nút. **Frame cuối S2: khung chỉ còn nền đen `#000` + MỘT hình tròn đặc màu `#00F7A9`, tâm đúng tâm khung, đường kính 620 px (cả 2 khung), bên trong tam giác play màu `#04211c` cao 200 px.** | **S3 f0: nền đen + hình tròn đường kính 620 px tâm khung, màu `#00F7A9`; f0–5 màu ngả `#39ff6a` và tam giác tan thành chữ `Cứ` (FUT 900, `#06250f`); f0–14 hình tròn co về cỡ/vị trí nút trong bảng nút khi máy lùi ra (ease-out, nhanh nhất ở f0).** |
| S3→S4 (o2) | Ctrl+C → CẮT CỨNG → Ctrl+V | S3 ~f50–73: vùng chọn nét đứt "kiến bò" quanh bảng nút, phím `Ctrl` `C` lún, bảng nút chớp | S4 f0: bài đăng của `họ` hiện nhỏ (như ref), ô ảnh trống viền nét đứt; f4–6 phím `Ctrl` `V`; f8–16 ảnh bảng nút "dán" vào; rồi đẩy mạnh vào caption đang gõ như ref |
| S4→S5 (o2→o3) | cắt cứng trắng→gỗ ấm | (S4 kết khi đang trôi) | (S5 mở khi máy đang trôi vào) |
| S5→S6 (o3→o4) | cắt cứng sáng→tối | — | — |
| S6→S7 (o4) | cắt cứng + khớp số `02:00` | S6 ~f60–73: đẩy thẳng vào đồng hồ, dãy LED `02:00` lớn ra giữa khung | S7 f0: nền trắng, dãy `02:00` đúng chỗ, đúng cỡ (f0–1 còn đỏ, f2–5 ngả đen), rồi lùi nhanh: dãy số co về thành giờ trên thanh trạng thái |
| **S7→S8 (o4→o5)** | co về thẻ | **Frame cuối S7: toàn khung phẳng màu `#ececec`, không còn gì khác** (giao diện ghi chú co nhỏ + mờ về tâm trong ~12 frame cuối trong lúc nền đổi trắng → `#ececec`) | **S8 f0: nền `#ececec`, thẻ trắng đang lớn dần từ tâm (scale 0.6 → …, nhanh nhất ở f0)** |
| S8→S9 (o5) | cùng hướng dọc | thẻ lao lên khỏi khung | chữ S9 vào từ dưới, chậm dần |
| **S9→S10 (o5→o6)** | zoom xuyên | **S9 f42–73: camera tăng tốc đẩy vào chữ `không` (ease-in, zoom ×3, nhanh nhất ở frame cuối), nền `#ececec`** | **S10 f0: tường chữ đang lao về phía máy (scale 0.74 → 1.12, ease-out, nhanh nhất ở f0), nền `#e2e2e2`** |
| S10→S11 (o6) | cắt cứng sáng→tối (như ref) | tường chữ vẫn đang zoom | S11 f0: vật treo đang đung đưa, máy đang trôi |
| S11→S12 (o6→o5) | cắt cứng tối→trắng | — | — |
| **S12→S13 (o5→o7)** | trắng sập thành con trỏ | (S12 kết bình thường, nền trắng `#fff`) | **S13 f0–5: một khối trắng phủ kín khung sập nhanh về thanh dọc mảnh = con trỏ gõ của ô soạn bài (85 % diện tích trắng biến mất sau 2 frame); f6–8 con trỏ nháy; f8 bắt đầu gõ** |
| **S13→S14 (o7→o8)** | vạch sáng → đèn photocopy | **Frame cuối S13: nền đen + MỘT vạch sáng trắng nằm ngang, dày 6 px, dài hết bề ngang khung, đúng giữa chiều cao khung, có quầng sáng** | **S14 f0: đúng vạch đó; f0–6 vạch dày lên thành thanh đèn máy photocopy (trắng, quầng lục nhạt) và bắt đầu quét** |
| **S14→S15 (o8→o9)** | bấm chụp | **S14: 3 frame cuối phủ trắng dần 0 → 100 % (chớp màn trập)** | **S15 f0: trắng 100 % → 0 trong 4 frame; khung ngắm máy quay đã có sẵn; clapper đang vào nét** |

Khoảnh khắc bất ngờ theo agent (P2; mô tả đầy đủ trong `qa/khoa2/brief/_y-tuong.md`, tìm theo tên trong ngoặc kép):
- **o1 · S1** — "Bản photo của chính tấm poster": thanh đèn photocopy quét qua poster (~f4–20), các bản sao xám của CHÍNH tấm poster tuôn ra thành chồng thẻ quanh nó, mỗi bản hỏng một kiểu (lệch giấy, quá đậm mực, nhạt 45 %, sọc ngang), nhãn `BẢN SAO 02…05`. (Vì vậy thẻ phụ là bản photo của poster, không cần 6 tờ in khác nhau như ref.) **S2 cuối** — bấm Play (bảng trên).
- **o2 · S3→S4** — "Khoanh vùng kiến bò … Ctrl+C … Ctrl+V dán vào bài đăng của người khác" (gọn: vùng chọn + 2 phím, không nhãn file).
- **o3 · S5** — **đỉnh của cả phim, f92–147: "Hệ điều hành từ chối"** — bôi đen chữ `bạn` trong bong bóng → menu `Sao chép | Tra cứu | Chia sẻ` → nhấn `Sao chép` → menu lắc đầu → `Không thể sao chép`; gạch đỏ dưới `bạn`. Câu chốt phải đọc TRỌN, sắc nét ở cả 2 khung.
- **o4 · S6→S7** — "Match cut đồng hồ" (bảng trên). P3: "đèn pha xe quét qua rèm" ở S6.
- **o5** — không có ý riêng: tập trung độ mềm, độ nét, nhịp gõ thật (đo chữ bằng `textWidth`), không đoạn đứng.
- **o6 · S11** — "Chữ S11 thành biển treo thật": chữ nằm TRONG không gian 3D (vật treo đi trước và sau chữ, đổ bóng lên chữ, đèn rọi quét đúng `NHÌN`) + "Đồ treo chính là đồ của các cảnh trước": poster cam `HỌ CŨNG CÓ AI NHƯ BẠN`, điện thoại màn khoá, đồng hồ LED đỏ `02:00`, clapper kem sọc màu (đúng kiểu clapper cảnh cuối), đĩa CD, và chữ X MagentX mint là vật nét chính — tự dựng các vật này dạng tấm/khối đơn giản có texture canvas (không import file agent khác). P3 (chỉ khi mọi thứ đã đẹp): "Bản gốc phá tường bản sao".
- **o7 · S13** — trắng sập thành con trỏ (bảng trên) + lửa "sống" bằng shader (fbm có thớ, tàn lửa), chữ `LỬA` có lòng chữ là lửa đảo màu. P3: 2 thẻ `lửa - Copy (1)` / `(2)` xám đứng hình bị lửa thật đốt.
- **o8 · S14** — mở: "Máy photocopy chịu thua" (vạch sáng thành đèn quét qua logo khoá; tờ giấy chạy ra TRẮNG TRƠN, nhãn `BẢN SAO 01`), gọn trong ~76 frame đầu. Thân (MỘT concept, three thật): **hành lang 4 cổng sáng** — sàn tối nhám-bóng nhận vũng sáng màu thật; 4 khung cổng dày phát sáng theo màu cấp độ đặt dọc trục −z; trong mỗi cổng treo một thẻ cấp độ dày (badge PNG trên nền màu, mép bắt bloom); máy bay tới từng cổng đúng đầu ô nhịp (frame 74, 147, 220, 294 của cảnh), đứng đọc ≥ 45 frame (vẫn trôi), rồi thẻ lật lên và máy lao qua cổng sang vùng màu kế tiếp (màu đèn + sương đổi theo cấp độ). Bỏ hẳn vạch đường kem + lưới chấm kiểu synthwave của v1. Chốt (~f340–410): **cú lùi ngược xuyên cả 4 cổng** lộ trọn 4 khung sáng lồng nhau trong phối cảnh + chữ `4 cấp độ.` / `Một lộ trình.`; rồi chớp màn trập.
- **o9 · S15** — "Con dấu đỏ BẢN GỐC nện xuống cùng nhịp đập clapper" (f147) + ô slate điền tay; 4 thẻ phim cấp độ rơi xuống bảng đúng phách. End card có logo khoá AI MEDIA MASTERY. P3: "Cú lùi cuối" (khung ngắm hoá ra là màn hình điện thoại trên bàn 2 giờ sáng, đồng hồ nhảy `02:01`).
