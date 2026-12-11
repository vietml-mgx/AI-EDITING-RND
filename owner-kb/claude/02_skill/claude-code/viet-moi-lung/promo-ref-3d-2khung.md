# viet-motion · PROMO THEO REF · 3D THẬT · 2 KHUNG (học 2026-11-11, video "Không copy được bạn", ref 068)

Dùng khi Việt gửi 1 ref và nói kiểu: "làm giống 90% ref", "nội dung về khoá học, tự nghĩ kịch bản", "lấy beat trong SUNO", "độ dài 1 phút", "3D đẹp, có chiều sâu", "làm cả bản dọc và ngang", "up lên drive".
Mẫu hoàn chỉnh đã giao: Drive "magentX motion" → `demo_12_khong-copy-duoc-v2_aimm-60s_9x16.mp4` + `_16x9.mp4` (v1 DOM: `demo_11_…`).

## 1. Quy trình (đã chạy trọn, v2 từ góp ý → Drive ≈ 2.5 giờ; render 2 khung ≈ 7 phút)
1. **Xem ref thật** (SKILL mục 2). Link `pin.it` có thể chuyển sang `/pin/<id>/feedback/…` — vẫn có `<video>`. Tờ frame: `__K.grid(ts, 5, 248)` 10 frame/cảnh rồi `computer screenshot` + `save_to_disk` **KHÔNG truyền `scale`** (có `scale` thì file lưu cũng nhỏ theo, soi không được). Dò cắt: quét 0.1 s, đỉnh |ΔRGB| > ~100 là cắt cứng. Lưu `refs\<STT>_<ten>\hd-sXX.jpg` (mỗi cảnh 1 tờ) + `DNA.md` + dòng `INDEX.md`.
2. **Nhạc** (khi Việt nói "lấy beat trong SUNO, pick bất kỳ"): `G:\Duc Viet\MagentX\SUNO\*.m4a`. ffprobe thời lượng (file "Bouncy Trap Groove.m4a" hỏng moov → dùng bản "(1)"), chọn bài dài hơn video, ffmpeg → wav vào `public\music\`, `scripts\nhip.py` (SKILL 3f) → downbeats. Nhạc vào tại 1 downbeat (`trimBefore`), cắt cảnh ở bội số ô nhịp `B(k)`, cảnh ngắn = nửa ô. Fade nhạc 8 f đầu / 40 f cuối; loudnorm −14 LUFS sau render.
3. **Kịch bản**: giữ cấu trúc câu + nhịp ref, đổi sang thông điệp khoá học (ref "they copied your product… can't copy you" → "Họ cũng có AI như bạn… Học thứ họ không copy được"). Không bịa số liệu/link/giá; tên cấp độ chỉ hiện bằng badge PNG `public\aimm\lv1…lv4` (logo khoá `aimm\logo-cauvong-trang.png` chỉ đặt trên nền tối).
4. **v1 nhanh** (DOM 2.5D, ~1 giờ) → render → up Drive → Việt góp ý. Kết quả lần này: "toàn thể ok, nhưng 3D chưa đẹp và chưa có chiều sâu" → v2.
5. **So sánh ref ↔ bản mình theo từng cảnh** (bắt buộc khi Việt bảo "so sánh với ref xem còn thiếu gì"): tờ `qa\<Canh>\cmp\ref-sXX.jpg` (10 frame ref) cạnh `mine-sXX.jpg` (10 frame bản mình: `ffmpeg -i v.mp4 -vf "select='eq(n\,A)+eq(n\,B)…',scale=432:768,drawtext=…,tile=5x2" -fps_mode passthrough -frames:v 1`; ffmpeg 9 không còn `-vsync`). Mỗi cảnh: % giống, ref làm gì, thiếu gì, kém gì, cách sửa có số, cảnh nào lên three thật. v1 chấm 35–72 %: yếu nhất là cảnh có VẬT THỂ dựng bằng div phẳng.
6. **Dựng v2** bằng bộ kit `khoa2` (mục 2): cảnh có vật thể → three thật; cảnh đồ hoạ sáng (UI ghi chú, thẻ, chữ, tường chữ) → DOM PHẲNG như ref. Mỗi cảnh 1 component chạy cả 2 khung. Đặc tả chung viết vào `SPEC.md` (luật, câu chữ từng cảnh, **hợp đồng mối nối** = mô tả frame cuối/đầu bằng số) — copy `khoa2\SPEC.md` làm khuôn.
7. **Soát**: `node scripts/soat.mjs <entry> <Comp,CompL> <frames> <outDir> --scale 0.5` (bundle 1 lần, nhiều frame + nhiều composition, ra `_sheet.jpg`; frames dạng `0,10,20-140:12`) → tự Read ảnh → sửa. Gần xong: render mp4 + `soat_chuyen_dong.py` (đứng yên ≤ 10 %, không DEAD).
8. **Render 2 khung TUẦN TỰ**: `& "G:\Duc Viet\setup\CLAUDE\xuong-thu\scripts\render-2khung.ps1" -Doc <CompDọc> -Ngang <CompNgang> -Ten demo_XX_<ten>` → render, loudnorm −14, bản 720p ~8 MB vào `xuat\demo-dem-2026-11-11\` xưởng chính → up Drive (`mo-rong-2026-11.md` mục 2.12). **Không render 2 composition 3D song song** (mất WebGL context: `TypeError Cannot read properties of null (reading 'alpha')`).
9. **Báo Việt**: tên file trên Drive, đã sửa gì so với bản trước, chỗ còn yếu (trung thực), **bảng mốc giây cho SFX** (whip, gõ phím, thông báo, đập, màn trập) vì không tự nghe kiểm được.

## 2. Bộ kit v2 — xưởng thử `G:\Duc Viet\setup\CLAUDE\xuong-thu\src\lab\khoa2\` (dùng lại cho mọi video sau)
- **`kit.tsx` (2D, 2 khung)**: `useFmt()` → `{VW, VH, land, L(dọc, ngang)}`; `<Cam x y s rx ry rz persp blur>` đặt con theo **thế giới 1080×1920** và tự căn tâm vào khung thật (khung ngang ở s=1 thấy x ∈ [−420,1500], y ∈ [420,1500]); `ctr(dx,dy,w,h)`; `P, mix, flo, typed, rnd, B(k), BAR=73.47`; `FUT`, `MONO`; `<Arrow>`, `<Check>`, `<Star4>`, `<Dust>`, `<Leak>`, `<Vig>`, `<Caret>`.
- **`kit3d.tsx` (three thật)**: `<Stage3D bg fov env fog shadowType>` (1 ThreeCanvas/cảnh, `dpr={1}`, môi trường phản chiếu RoomEnvironment→PMREM không cần HDR, bóng `'percentage'`) · `<CamRig pos look fov roll>` · `<Fx focus range bokeh bloom thr vig tone ms>` (DOF thật + Bloom + Vignette + **ToneMapping ACES** + MSAA 4 + `PostFxSync`; đặt con cuối) · `<KeyLight>` · `<WindowLight>` (spot + gobo khung cửa sổ → vệt nắng/bóng đố cửa thật trên bàn và vật) · `useFonts()` (chờ `FONTS_READY` của `src\fonts.ts`) · `useCanvasTex(w,h,draw,deps)` (màn hình điện thoại, đồng hồ, chữ gõ vẽ lại theo frame) · `<TextPlane>` (chữ nằm trong không gian, chịu DOF) · `woodCanvas` (vân gỗ fbm có vòng năm) · `paperCanvas` · `slabGeometry` (tấm bo góc UV 0..1) · `useRoundedBox` · `<ContactBlob>` · `<Dust3D>` · `fitDist` · `textWidth`.
- **Mẫu cảnh** (copy cấu trúc): three thật — `s01_scene.tsx` (poster giấy + bản photocopy + đèn quét), `s05.tsx` (+`s05_lock`, `s05_ui`: điện thoại trên bàn gỗ, nắng cửa sổ, màn khoá canvas, menu UI DOM ghim), `s06_s07.tsx` (đồng hồ LED + sách + match cut `02:00`), `s11_scene/s11_props.tsx` (vật treo dây xoắn + chữ khổng lồ trong không gian), `s14_world.tsx` (hành lang 4 cổng sáng, sàn nhận vũng màu, cú lùi ngược), `s13_fire.tsx` (lửa fragment shader + chữ có lòng là lửa); DOM — `s03_s04.tsx` (nút neon bloom + vùng chọn kiến bò + Ctrl C/V), `s08_s09_s12.tsx` (UI phẳng, gõ chữ, camera bám con trỏ bằng bề rộng đo thật), `s15.tsx` (+`s15_parts`: clapper 2.5D nhiều tầng translateZ, con dấu, end card).
- **Ghép**: `src\lab\KhongCopyDuoc2.tsx` — mảng `CUTS` theo ô nhịp, `<Sequence>` mỗi cảnh, lớp `Finish` (hạt 2 lớp screen + multiply đổi seed theo frame), rung tay toàn khung ±1.5 px, nhạc. Đăng ký 2 composition cùng component: `KhongCopyDuocV2` (1080×1920) + `KhongCopyDuocV2Ngang` (1920×1080).
- Mỗi người/nhóm cảnh có file `entry-<x>.tsx` riêng (registerRoot chỉ cảnh của mình + composition nối `J01-02`) để soát nhanh không phải bundle cả phim. **Id composition không được có `_`** (chỉ a-z, 0-9, `-`).

## 3. Bài học 3D (đã đo trên still)
- Vì sao 3D v1 "chưa đẹp": vật là div phẳng (không độ dày/mép/mặt bên), ánh sáng là gradient không đổ lên vật, DOF giả theo khối, không texture, cảnh three duy nhất thiếu environment (kim loại ra đen) + thiếu tone mapping (`EffectComposer` của @react-three/postprocessing ép `NoToneMapping` → vùng sáng cháy trắng).
- Số đèn ổn: `ambientLight` 0.1–0.2; env 0.2–0.35; nắng `#ffd9a8` spot 150–250 ở cách 10–12 đơn vị (đơn vị vật lý: cỡ 3·d²); fill lạnh rất yếu; màn hình `emissiveIntensity` ≤ 0.25; Bloom ngưỡng ≥ 0.95. Kim loại/kính: `meshPhysicalMaterial` (metalness, roughness, clearcoat), KHÔNG `transmission`.
- Luôn có: tiền cảnh mờ + hậu cảnh mờ (DOF), bóng tiếp xúc (blob ≤ 1.15× vật, opacity ≤ 0.3), hạt bụi nhỏ (r 0.008–0.015) ngoài vùng nét, vân bề mặt (gỗ/giấy/tường sần).
- three 0.187: `PCFSoftShadowMap` đã bị gỡ → `shadows="percentage"`. `TTFLoader` import opentype từ CDN → **không dùng**; chữ 3D = `TextPlane` xếp lớp hoặc DOM ghim bằng `projector` (`src\motion\camera3d.ts`). Vật `transparent` không ghi depth → dùng `alphaTest`. Cập nhật theo frame trong `useLayoutEffect` (ThreeCanvas chỉ `advance()` 1 lần/frame). Font trên canvas phải chờ `FONTS_READY` (không thì dính font mặc định).
- Câu chốt nhỏ cần sắc (vd bong bóng tin nhắn) → DOM ghim theo phép chiếu hoặc đặt đúng mặt phẳng nét; không để DOF làm mờ.

## 4. Hai khung dọc + ngang
- Một component, hai composition; mọi số bố cục gom 1 bảng đầu component `const lay = L({…dọc}, {…ngang})`.
- Ngang **không** dán bản dọc vào giữa: vật chính lệch 1/3, chữ nằm CẠNH vật, camera trôi ngang (pan x ×1.6–2, ry giảm ~40 %), cảnh three đổi fov/khoảng cách bằng `fitDist`. Hai cảnh vốn là dải ngang trong ref (nút neon, ô tìm kiếm + lửa) → khung dọc giữ băng đen trên/dưới như ref, khung ngang cho tràn khung.
- Vùng an toàn: dọc x 100–940, y 220–1500; ngang cách mép trái/phải ≥ 96 px, trên/dưới ≥ 54 px, tránh góc dưới phải.

## 5. Font Futura
- Việt yêu cầu dùng **SFU Futura** (Việt để sẵn ở `public\fonts\SFUFutura*.TTF` cả 2 xưởng): 400 / 700 / 900 + nghiêng, đủ dấu tiếng Việt, **thiếu mũi tên → ← ↑ ↓ và ✓** → vẽ SVG (`<Arrow>`, `<Check>`). Nạp: `src\fonts.ts` (family `'SFU Futura'`). Không ép ngang dưới `scaleX(0.85)`, line-height ≥ 1.25. Ngoại lệ mono (JetBrains Mono): số đồng hồ LED, nhãn máy đánh chữ, nhãn kỹ thuật nhỏ.

## 6. Làm nhanh bằng nhiều agent (video nhiều cảnh, Việt cần gấp — chỉ khi Việt cho phép dùng nhiều agent)
- Chia theo nhóm cảnh liền nhau; mỗi agent: 1 file cảnh + 1 `entry-<x>.tsx` + `qa\…\brief\<x>.md` (kết quả so sánh của đúng cảnh đó) + đọc chung `SPEC.md`, `kit.tsx`, `kit3d.tsx`. Cấm sửa file người khác. Hợp đồng mối nối viết bằng số trong SPEC.
- Agent workflow không nhận tin nhắn → muốn báo hạn chót thì in thông báo trong output của `soat.mjs` (agent nào cũng chạy), rồi đúng giờ `TaskStop` workflow và ghép từ file trên đĩa (`tsc` sạch là ghép được). Nhớ xoá thông báo khỏi `soat.mjs` sau đó.
- Lần này: 9 agent dựng ~65 phút → chốt → soát ghép 27 frame × 2 khung → render 2 khung 7 phút → Drive. Việt hỏi "dự kiến bao lâu, bao nhiêu %": trả lời bằng bảng bước + phút còn lại, kèm phương án gửi bản thô sớm.

## 7. Lỗi đã gặp (Windows / PowerShell 5.1)
- Script `.ps1` chứa tiếng Việt lưu UTF-8 **không BOM** → PowerShell 5.1 đọc sai, lỗi cú pháp. Script `.ps1` viết ASCII hoặc lưu UTF-8 có BOM.
- `Remove-Item` / ghi đè trong `xuat\` của xưởng chính: không xoá file cũ khi chưa hỏi; đặt tên mới (`demo_12_…v2`).
- `file_upload` của Chrome chỉ nhận file trong thư mục làm việc của phiên và < 10 MB → bản 720p 1050 kbps (60 s ≈ 8.3 MB) trong `viet-motion\viet-motion\xuat\demo-dem-2026-11-11\`.

## 8. Gu Việt chốt thêm (2026-11-11)
- Theo ref: "ko nhất thiết phải bám sát màu của magentx, tự sáng tạo màu và làm nó đa dạng hơn như ref, nhớ là rõ về texture và phải có chiều sâu và mềm mại" → mỗi cảnh một thế giới màu + chất liệu như ref, không ép teal/mint.
- v1 "toàn thể ok, nhưng 3D chưa đẹp và chưa có chiều sâu lắm" → dồn công three thật cho cảnh có vật thể; "làm cho t bất ngờ hơn nữa" → 1 mạch ý xuyên phim (lần này: mạch "copy" — photocopy poster → Ctrl C/V → "Không thể sao chép" khi copy con người → con dấu BẢN GỐC), tối đa 1 ý bất ngờ/cảnh, ~5 ý/phim.
- Muốn **cả bản dọc lẫn ngang**, up Drive xem trên điện thoại; khi gấp ("t cần trong 1 giờ") thì chốt và giao đúng hạn, ghi rõ phần chưa kịp soát.
- (Chưa có phản hồi của Việt về v2 — khi có thì ghi vào đây.)
