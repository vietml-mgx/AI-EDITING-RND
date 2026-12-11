# viet-moi-lung · HOOK TALKING-HEAD · CHỮ 3D QUANH ĐẦU (HYBRID1, chốt v14 ngày 2026-11-12)

Dùng khi brief là **hook chữ trên footage thật người nói** (Việt hoặc người khác), ref kiểu 069 @kkasnoreal: chữ uốn cung quanh đầu, bay vòng ra sau người, nhiều cánh tay cầm đồ vật, loé viền tóc.

- **Bản mẫu:** `G:\Duc Viet\setup\CLAUDE\xuong-thu\src\lab\hybrid\HybridHook.tsx`, composition `HybridHook` (1664×1248 = 4:3, 24 fps, 193 frame), props `{layer, nen, soft}`.
- **Thành phẩm đã chốt:** `G:\Duc Viet\MagentX\Cá nhân Việt\VIỆT MỎI LƯNG\10_11\HYBRID-1\hybrid hook\HYBRID1_hook_v14_CHOT_4x3_HQ.mp4`. Bản xem điện thoại nằm ở Drive "magentX motion" → "scene chốt".
- **Footage nguồn:** `...\10_11\HYBRID1 DONE.mp4` (Việt relight trên Higgsfield, có tiếng). Xuất ra đúng folder Việt chỉ định cho dự án ("hybrid hook").

## 1. Gu Việt đã chốt qua demo16 → v14
- **Bố cục:**
  - Mỗi cụm câu là **1 dòng liền uốn cung**, không rải từng từ (bản rải từ bị chê 2 lần "layout chưa ưng").
  - Thứ tự: hào quang trên đầu → cung ôm ngực → 1 cụm chốt vàng to. Cảnh cận thì 1 cụm nhỏ cạnh miệng.
  - Chữ đặt **quanh đầu**, không đẩy ra sát 2 mép.
  - **Chữ không bao giờ đè mặt**, kể cả frame giữa chuyển động.
- **Font:**
  - **Viết thường toàn bộ.** Chữ trắng dùng Futura **Regular**, từ nhấn vàng `#F4C70F` dùng Futura **Bold**.
  - Viền gaussian blur nhẹ. **Chữ vàng glow mạnh hơn chữ trắng.**
- **Animation phải 3D**, không chỉ 2D bay ngang người: từ nấp sau đầu/thân rồi quay vòng ra (bị người che thật), bay từ dưới camera lên, từ xa vào gần.
- **Loé:**
  - Là **quầng glow toả rộng ở viền tóc/vai**. Nét mảnh đều thì bị chê "giống stroke".
  - **Không lên da/mặt** ("t ko muốn hiệu ứng glow bị dính vào da").
  - Cường độ đã giảm 50% ở v14 ("cú loé hơi quá").
- **Tay ghép sau thân:**
  - Tối hơn thân, tối dần về gốc.
  - Có bóng thân đổ lên tay, bóng tay trên đổ xuống tay dưới.
  - Tay cầm kéo nằm trên tay cầm bàn phím.
- **Không động màu/nền footage**: Việt tự grade. Bản v10 đổi màu bị chê "ghê quá".
- **Cắt cứng.** Luôn để nhân vật **nói hết câu** rồi mới cắt.
- **Quy trình duyệt:**
  - Duyệt **bố cục chữ trước** (tờ ảnh + video nháp), rồi mới sửa phần khác.
  - Tự soi ref, liệt kê lỗi **đánh số** để Việt chọn ("sửa 1 + 2 + 3…").
  - Hỏi qua hộp chọn trên điện thoại.

## 2. Chuẩn bị footage (script ở `G:\Duc Viet\setup\CLAUDE\scripts\`, Python dùng `venv-depth\Scripts\python.exe -I`)
1. ffmpeg trích PNG ra **ổ C** (`scratchpad\hh_pub\footage\hybrid-hook\hook\h####.png`, `cta\c####.png`). Ổ G từng lỗi ghi: chép lên G thì kiểm hash/giải mã (`hh_check.py`).
2. **Matte người:** `node tach-nen-gpu.mjs <in> <out>`. Script dùng BiRefNet qua transformers.js, chạy GPU DirectML, không gửi ảnh ra ngoài.
3. **Mốc từng từ:** whisper.cpp → hằng `HOOK`, `C.*` trong TSX. Từ không bao giờ hiện trước khi nói.
4. **Tay ghép:**
   - `hh_pick.py` chọn frame nét nhất mỗi shot cầm đồ vật.
   - `hook_tay.py` cắt 4 cánh tay + lớp người RGBA + `dau.json` (đầu theo frame, dò từ matte).
   - `hook_tay_obj.py` tách đồ vật khỏi bàn tay, để chỉ đồ vật tan bụi còn tay ở lại.
   - `hh_shift_arm.py` dời 1 tay.
5. **Nền sạch:** `hook_bgclean.py` (normalized convolution loại trừ người), tránh quầng tối của tóc/áo loang ra nền.
6. **Độ sâu (khi cần):** `depth_hook.py`, dùng Video Depth Anything Small (Apache-2.0).
7. **Gom:** `hh_prep.py all <pub_C> <mattes> <json_out>` ra `dau.json`, `tay.json`, `assets.json` để TSX import.

## 3. Hệ chữ `Ring3` (cốt lõi)
- `headAt(f)` → tâm đầu và cỡ đầu `hw`. Mọi kích thước nhân `k = hw/287` nên chữ co giãn theo đầu khi punch-in. Phối cảnh `PERSP 1100`.
- **Một cụm câu = 1 `Ring3`:**
  - Dòng chữ nằm trên cung tròn bán kính `R` (SVG `textPath`), canh giữa cung.
  - Cung nằm trên **1 mặt phẳng 3D** (`rx/ry/rz`) neo vào đầu + lệch `o=[x,y,z]` (đơn vị × k).
  - `side: 'top'` = hào quang trên đầu, `'bot'` = cung ôm ngực / cụm chốt.
- **Mỗi từ là 1 mặt phẳng 3D riêng** (path id `${id}-${i}`), có entrance riêng (`u` = 1 → 0 khi đáp):

  | Entrance | Độ dài | Chuyển động |
  |---|---|---|
  | `orbit` | 10f | Quay quanh trục Y `±96°·u`. Từ càng gần tâm càng thụt sâu (`dz −380u`) và thấp (`dy 170u`) → **từ sau đầu vòng ra** |
  | `rise` | 9f | **Từ dưới camera bay lên, từ gần vào**: `dy 340u`, `dz 430u`, nghiêng `rx −58u` |
  | `spin` | 9f | Xoay `105°·u` quanh Y + `dz 240u` (cụm chốt to) |

  - Ra = chạy ngược entrance, so le 0.5f mỗi từ, khoảng 7f.
- **Trước/sau người:**
  - Tính `z` của từ sau khi xoay camera. Từ đang ở sau (`orbit`, `u>0.1`, `zp<−40`) vẽ ở **pass sau**, bị mask `person ∪ arm` che thật.
  - Còn lại vẽ pass trước.
- **Blur theo độ sâu:** `min(9, |zp|·0.011) + u·5` (mờ → nét khi đáp).
- **Từ vàng:** pop 1.15 → 1 trong 8f.
- **Tuỳ chọn:** `sweep` (vệt sáng chạy dọc cung tại frame cho trước), `arrow` (mũi tên sau từ cuối, nhún nhẹ).
- **Bố cục đã duyệt** (đơn vị × k):
  - **Hook:**
    - "đây là": `T3` vòng từ sau đầu ra, size 56, canh phải.
    - Halo: `orbit`, o[0,−178,−30], R 700, top, size 102, rx 18, rz 6, có `sweep`. Chữ: **bốn cách** (vàng) để cắt video.
    - Cung ngực: `rise`, o[0,345,60], R 950, bot, size 100, rx 24. Chữ: mà mọi editor nên.
    - Chốt: `orbit`, o[10,548,120], R 1500, bot, size 138, rx 18, ry −16, rz −6. Chữ: **thành thạo** (vàng).
  - **CTA:**
    - Halo R 600–640 + cung `rise` R 900: nhận **tài liệu** (vàng) kỹ thuật này.
    - Halo "comment" + `spin` **"cut"** (vàng) size 190, R 1300 + `rise` "ở bên dưới" kèm `arrow`.
    - Halo "mình gửi ngay cho bạn".
- **Luật né mặt:** halo dùng R lớn (600–700) và nghiêng `rz` để cung không chạm mặt. Từng có "bốn" đè miệng → đổi R 700, rz 6.
- **Hai halo nối nhau** (CTA) không được hiện cùng lúc: cụm cũ ra trước, cụm mới vào sau ≥1.5f. Halo hình móng ngựa thì làm phẳng (R 600/640).

## 4. Glow + ánh sáng
```ts
const GLOW = {
  w: {e: 1.0, sh: '0 0 6px rgba(255,248,232,.42), 0 0 20px rgba(255,244,222,.2), 0 3px 12px rgba(0,0,0,.36)'},
  y: {e: 1.0, sh: '0 0 3px rgba(255,238,160,.9), 0 0 13px rgba(244,199,15,.85), 0 0 38px rgba(244,199,15,.55), 0 0 85px rgba(244,172,15,.3), 0 3px 12px rgba(0,0,0,.24)'},
}; // + filter blur(e) ở viền chữ
```
- **`RimFlash` (loé viền tóc):**
  - 2 bản ảnh người có `drop-shadow` vàng-cam 7 / 22 / 58 / 120 px, đặt trong `maskOut([person])`, nên **chỉ toả ra ngoài viền, không dính da**.
  - Thêm lõi dải tóc `rim/h####.png` quét theo cung 172°.
  - Mask ellipse quanh đầu.
  - Cường độ `rimAmt(f)` có `GAIN = 0.5`.
- **`ArmFlash`:**
  - Chớp vàng ngắn khi tay mọc, bám đúng transform của tay (3 bản trễ nhau).
  - Vẽ trong **1 lớp FX `mix-blend-mode: screen`**, render 1 lần cho camera chính. Vàng bán trong suốt phẳng thì bị ngả olive và để lại bóng ma.
- **Motion blur camera:**
  - `tcams` tối đa 12 mẫu.
  - Chữ chỉ cộng `plus-lighter` khi có >3 mẫu.
  - Lớp FX chỉ render 1 lần. Cộng sáng chia qua nhiều mẫu gây vạch banding ở vòng glow.

## 5. Tay ghép sau thân (kiểu "nhiều cánh tay" của 069)
- `ARM_ORDER = [0,1,2,3]` (tay kéo trên tay bàn phím). Tay có filter `brightness(0.93) saturate(0.95)`.
- **Vẽ xong mỗi tay thì vẽ ngay `ArmShadeOne`** (mask = tay trừ đồ vật). Gồm:
  - tối dần về gốc: radial từ `pivot`, đi từ .5 xuống .08;
  - bóng thân đổ lên tay: 2 lớp, blur 8 và 34;
  - bóng tay trên đổ xuống tay dưới: `OVER = {0:1, 2:3}`.
- **Đồ vật tan thành hạt:** `Particles`, mỗi hạt sống 14–21f, tản rộng, vài hạt ở tiền cảnh.

## 6. Render + giao
- Bundle 1 lần rồi render nhiều lần (public để trên C):
  - `node scripts/hh_render.mjs bundle`
  - `node scripts/hh_render.mjs stills "0,10,20-40:5" <outDir> [--scale 0.5]`
  - `node scripts/hh_render.mjs video <out> [--png true --codec h264 --crf 10 --abr 320k | --prores 4444 --alpha]`
- **Tờ soát:** `scratchpad\sheet.py <dir> <out.jpg> [cols] [tile_w]` (cv2).
- **Bản HQ:** PNG frame → h264 crf 10 + AAC 320k (~16.6 Mbps), đặt tên `HYBRID1_hook_vNN_CHOT_4x3_HQ.mp4`.
- **Bản Drive (<10 MB):** 2-pass libx264 `-preset veryslow -tune film`, ~9.4 Mbps.
- **Bộ tách lớp** (khi Việt cần tự grade):
  - footage + tay: ProRes 422 HQ, có tiếng;
  - chữ: ProRes 4444 alpha;
  - chữ nền đen;
  - MP4 xem trước.
- **Cảnh Việt chốt** → up Drive "magentX motion" → **"scene chốt"** (id `1Q-zpsIpA76fvqeO_13CYPLkSlSo0blsD`). Cách up: `mo-rong-2026-11.md` mục 2.12.

## 7. Lỗi đã gặp → cách sửa
| Lỗi | Sửa |
|---|---|
| Glow viền tóc mảnh "giống stroke" | Bloom silhouette nhiều tầng 7–120 px trong `maskOut(person)` |
| Flash vàng phẳng: olive + bóng ma | Lớp `screen`, bám transform tay, chớp ngắn |
| Vạch banding vòng glow | Giới hạn mẫu blur camera, FX render 1 lần |
| Bóng tay dưới lem lên tay trên | Vẽ bóng ngay sau từng tay, trừ mask đồ vật |
| 2 halo CTA chồng nhau | Lệch thời gian ra/vào, làm phẳng halo |
| "bốn" đè miệng | Tăng R, nghiêng rz |
| Nền có quầng tối quanh tóc | `hook_bgclean.py` |
| Ổ G lỗi CRC | Trung gian để C, kiểm giải mã khi chép lên G |

## 8. Còn thiếu so với @kkasnoreal (hướng nâng cấp)
- **Chữ minh hoạ đúng nghĩa**, vd chữ "cắt" bị cắt đôi đúng lúc nói, CINEMA đổi thành AI tại chỗ.
- **End card ký tên** ("DIRECTED BY …" / MagentX).
- **Matte:** BiRefNet chạy từng frame nên tóc hơi nháy. Cần video matting có bộ nhớ thời gian.
- **Đầu:** mới ước từ matte, chưa có head pose 3D, nên vòng chữ chưa xoay theo đầu.
- **Camera solve:** chưa có, nên chữ chưa dính không gian khi máy di chuyển → cách làm đã học ở `curve-text-bam-khong-gian.md` (ref 119), chưa test.
- **Loé quét theo khối mặt:** ref có, nhưng hook này Việt cấm lên da. Dự án khác thì hỏi.
- Repo/MCP đề xuất để lấp các chỗ trên: báo cáo research ngày 2026-11-12 `G:\Duc Viet\setup\CLAUDE\notes\J_cong-cu-90-kkasnoreal.md`. Món nào đã cài thì xem `setup\CLAUDE\README.md`.
