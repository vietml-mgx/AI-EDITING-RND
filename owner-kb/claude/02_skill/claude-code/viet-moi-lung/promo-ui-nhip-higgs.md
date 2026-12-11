# Promo MG UI + footage thật · "nhịp Higgs" (16:9) — học từ AIMM HỎI THĂM HỌC VIÊN (14–15/11/2026)

**Đọc khi:** brief promo / ads có UI (chat, thẻ video, pill, con trỏ, sticker) xen footage thật (bài học viên, video AI), ref kiểu **Higgsfield Ads Studio** hoặc **FLOW (DaVinci × Claude)**; hoặc khi Việt / sếp chê "**chậm, lỏ, chưa đã, chưa cuốn**".
**Dự án mẫu:** `G:\Duc Viet\MagentX\TEST ANIMATION\1411\AIMM_HOI-THAM\` (BRIEF.md, 01_REF tờ soi, 05_SCRIPT, QC\…). Code `xuong-thu\src\lab\hoitham\V3Full.tsx` (bản đã chạy), kit dùng lại `xuong-thu\src\lab\kit\nhipHiggs.tsx`.

## 1. Gu Việt + sếp rút ra (theo thứ tự bị chê → sửa)
| Bị chê | Bệnh thật | Sửa (đã được duyệt) |
|---|---|---|
| "đoạn prompt > result… không đúng sự thật lắm" | bịa prompt, số, tên | **Không bịa**: phiếu dự án thật → thành phẩm của chính dự án đó; tên dự án thật (khớp file theo độ dài clip); số lấy từ web magentx.ai. Chưa rõ tên → hỏi, không đoán. |
| nền "nhìn bị AI quá" | gradient tự chế | tone nền + UI theo **web của brand** (magentx.ai: trắng ngà lạnh #F6F9F8 ↔ trời xanh = video trời thật Pexels, Việt duyệt link trước khi tải). Vai màu: **mint #00F7A9 = MagentX, đỏ #EE254F = học viên / kết quả / cảm xúc**. |
| "giây 10–11 bị khựng im" | tự chèn khoảng lặng trước drop | nhạc chạy liền vào drop, không tự chèn câm. |
| "giật giật fps" | `<Video>` trình duyệt tua lệch; clip AI 24 fps xuất 30 fps | mọi footage = **chuỗi JPEG**, comp **24 fps** (mục 5a). |
| "3D camera mạnh quá" | nghiêng ~50° sát mặt phẳng | "3D mạnh" của Việt = nghiêng **30–37°**, roll nhẹ. |
| "UI khựng khựng, nhanh rồi đứng yên" | ease về vận tốc 0 rồi chết | đuôi dài OUT5/SINE + `idle()` trôi liên tục; máy nhiều điểm dừng = trôi đều + cú lướt GLIDE chồng lên (`chanWin`). |
| "keyframe chưa mượt" | 24 fps không nhoè = nhảy khung | **motion blur thật** `Sub` (8 mẫu; 20 mẫu ở cú cực nhanh). |
| sếp: "tông màu ôke nhưng chưa đã… animation hơi chậm vs lỏ… Higg nó làm cuốn, flow hay ghê" | **mượt nhưng THƯA**: 0,3–0,6 cú chuyển động/giây, 30–70 % khung gần đứng | **mật độ ~2 cú/giây** (mục 2–4): mỗi phách 1 sự kiện, video trong thẻ cắt theo phách, punch theo phách, glow + hạt mỗi lần biến hoá, intro nhạc rút còn 3 bar (~7 s tới drop). |
| tiếng "ting" cú bấm | SFX game | click chuột thật `ui-desk-pointer-press-01` + `ui-light-tick-01` lót trầm. |

Việt khen: **transform** của Higgs ("visual effect kiểu transform khá hay") → đã dựng (mục 4c). Sếp duyệt nét bằng **bản test ~15 s đầu** trước khi làm cả clip — cách giao này đỡ tốn render, nên đề xuất mặc định khi đổi nét.

## 2. DNA "nét Higgs" (ref Higgsfield Ads Studio · Ad Multiplier, FB reel 927058276865677, 62,8 s; tờ soi `01_REF\ref2_higgsfield-ad-multiplier\soi-day-1511\`)
- **~2 cú chuyển động/giây** ở đoạn MG; mỗi cú **vào 1–3 khung, hãm 2–5 khung**; 1–15 % khung gần đứng.
- **Video TRONG thẻ cắt theo phách / nửa phách** (0,3–0,5 s) → khung UI gần yên mà mắt vẫn có hình mới (rẻ nhất, hiệu quả nhất).
- **Máy punch-in theo phách** (giật 2–3 khung rồi hãm), không trôi đều.
- Mỗi lần biến hoá (click, nhân bản, đổi thẻ) có **glow bùng + hạt bokeh**.
- **TRANSFORM** (15,4–16,4 s): bấm → vật hoá **khối màu phát sáng** (4 khung) → **tan thành hạt** → hạt **tụ thành thẻ mới viền glow** → lộ nội dung.
- Footage ↔ thẻ liền mạch: footage full khung **co thành thẻ trong 3 khung** (41,7 s); thẻ to **60–90 % khung**; đổi cặp bằng **whip 3–4 khung**.
- Chất liệu: nền trắng ngà ánh hồng, thẻ video 3D nghiêng bay vòng, sticker in nghiêng ("Ref video" / "Result"), pill + con trỏ, tường thẻ mờ, thẻ số liệu UI.

## 3. DNA FLOW (DaVinci Resolve × Claude, 25 s 25 fps; tờ `01_REF\ref3_flow-davinci-claude\`)
- Nền navy tối + quầng xanh; logo chrome có vệt sáng chạy.
- Đoạn UI: **máy LUÔN chạy** (2,1 cú/giây, p10 = 3,1, **0 % khung đứng**), rất sát chữ + **DoF** (dòng đang gõ nét, còn lại mờ), lia theo dòng đang gõ; dropdown bật + tick đúng phách.
- Transform kiểu 2: bấm nút "EDIT THE VIDEO ✦" → nút sáng rực → **bùng ô pixel / voxel phát sáng phủ khung** → hoá cảnh timeline.
- Chữ chạy: "From Raw Footage" → "To Final Result" → "In Just Seconds"; tường thẻ dọc 3D trôi trong không gian tối; kết logo + "available now".
- Đã áp: DoF + máy "thở" cho chat. Chưa áp (đề xuất): bùng pixel ở cú bấm CTA cuối, chữ chạy "Từ dự án → Thành phẩm", tường thẻ 3D trôi sâu.

## 4. Công thức dựng (kit `nhipHiggs.tsx`)
### 4a. Bảng hàm
| Hàm | Dùng khi |
|---|---|
| `SNAP` bezier(0.2,0.7,0.1,1) | mọi cú vào "nét Higgs" (đỉnh tốc 1–3 khung đầu) |
| `GLIDE` / `PULL` / `RISE` / `OUT5` / `SINE` | lướt máy êm / lùi máy khỏi thẻ / phần tử bay vào / đuôi dài |
| `evCh(v0, [[khung, đích, n]…], drift)` | kênh máy theo sự kiện (px, py, log-scale, rx, ry, rz) — mỗi phách 1 sự kiện |
| `kick(g, f, tau)` | punch theo phách: `scale = 1 + Σ a·kick` (a 0,035–0,06; câu chốt 0,12) |
| `chanWin(win, start, drift, targets, bump, exit, total)` | máy đi qua nhiều điểm mà không bao giờ dừng |
| `idle` / `pop` / `slap` | phần tử đã đứng vẫn trôi / nảy vào / sticker đập |
| `Burst` | glow bùng + lõi trắng + bokeh. **Trên footage: color trắng + `pc` màu nhấn** (màu đặc phủ footage trông bẩn) |
| `morph(g, fClick)` + `Dust` | transform (mục 4c) |
| `Flash` | loé toàn khung 4–5 khung ở drop / cú bung (o 0,55–0,7) |
| `makeSeq(SEQN)` → `src`, `cutAt`, `Seq` | footage chuỗi JPEG; `cutAt` = video trong thẻ cắt theo danh sách khung |
| `Sub` + `MBlur` | motion blur thật / nhoè hướng khi whip (`bx = min(70, tốc độ·0,1)`) |
| `ringProj` | chiếu tâm thẻ trên vòng 3D nghiêng ra màn hình → cho 1 thẻ rời vòng bay vào máy như lớp 2D |
| `makeBeats(BEATS, fps)` → `tAt`, `F` | mốc theo bar / phách (`F(8, 2.5)` = giữa phách 2–3 của bar 8) |

### 4b. Chat theo phách (0 → drop)
- **Mỗi phách 1 sự kiện**: 3 tin MagentX ở phách 2-3-4 → "…" đang gõ 1 phách → tin học viên → album 3 ô video → … → câu chốt (punch). Mỗi dòng pop 7–8 khung.
- Máy: mọi kênh = `evCh` lướt tới dòng mới nhất (6–16 khung) + **"thở"** liên tục (`px += 22·sin(1.3t)`, `py += 16·sin(1.1t+1)`, `ry += 2.2°·sin(0.9t+2)`, `rz += 0.8°·sin(0.8t)`, scale ±3,5 %) + `kick` mỗi tin. Không có thở thì 31 % khung chết, có thì 16 %.
- **DoF**: `blur = min(3.2, max(0, |y dòng − FOCUS| − 40)/70)` px, FOCUS = `evCh` kéo nét 6 khung tới dòng mới; tắt khi dive.
- Ô album: mỗi ô `cutAt` 4–5 shot thật **cùng dự án**, cắt theo phách / nửa phách.
- Burst mint sau album, Burst đỏ to sau câu chốt; sticker slap; quầng mint / đỏ trôi sau UI (đỏ đậm dần tới câu chốt).
- Cuối: **dive** vào ô video giữa (13 khung, log-scale tới ~8,8 theo `d^2.4`, xoay về 0) → cắt full khung đúng shot đó (match). `Sub` 20 mẫu ở dive.
- Phần tử của cảnh sau vào **sớm 2 khung** so với cú cắt (không có khung gần trống).

### 4c. Drop → vòng thẻ → thẻ lao vào máy
- Drop: shot full khung đập vào (scale 1,22 → 1,08 SNAP 6 khung) + `Flash` 4 khung; punch phách 2.
- Phách 3: máy lùi (`PULL` 22 khung) → thẻ co lại, **cả vòng BUNG từ tâm** (translateZ 0,25R → R, SNAP 9 khung, lệch `i % 7` khung) + Burst trắng hạt mint + Flash; **mọi thẻ chạy video lặp** (lặp = 1 cú cắt trong thẻ).
- Vòng V3: R 1050, phối cảnh 1500, nghiêng 10°, thẻ 440×248 (thẻ trước ~545 px) — to gấp ~1,5 bản cũ; quay 16 → 75°/s trong 1 s; `ROT_FIX` căn thẻ đích đứng chính diện đúng khung bay.
- Tiêu đề **đập từng từ** (1,45 → 1, blur 14 → 0, SNAP 6 khung, cách 3 khung) + chấm đỏ slap.
- Thẻ đích **rời vòng thành lớp 2D** (bay trong không gian vòng thì rơi khỏi đáy khung): từ `ringProj` tới tâm, scale `exp(log(W·1.35/(cw·k))·IN3(t))` (đỉnh tốc đúng cú cắt), viền glow đỏ tăng dần, Burst đỏ phía sau.

### 4d. TRANSFORM dự án → thành phẩm (cặp thẻ)
- Thẻ dự án (phiếu vé) rơi vào từ scale 1,9 + blur (SNAP 8 khung); con trỏ đi cong `INOUT` tới nút, nhấn có dip.
- Click = `morph(g, click)`: khối mint phủ phiếu (`fill·(1 − melt)`) → `Dust` 80 hạt cong từ phiếu sang ô thành phẩm → khung nét đứt "THÀNH PHẨM" chờ sẵn → thẻ thành phẩm bay ra từ chỗ phiếu (rotateY 16 → −15°, scale 0,4 → 1) phủ gradient mint → đỏ rồi tan theo `reveal`, viền đỏ glow, Burst đỏ ở click + 14, sticker "Thành phẩm" click + 15.
- Video thành phẩm = `cutAt` nhiều shot **của chính dự án đó**.
- Thời lượng: cặp có transform cần ~3 phách (transform ~23 khung @24); cặp tiếp theo 1 phách, whip vào SNAP 6 khung / ra IN3 4 khung + `MBlur`.

## 5. Pipeline (lệnh đã chạy được trên máy Việt)
### 5a. Footage
- Cắt shot `05_SCRIPT\v2_shots.py` → `pub\shots\Sxx.mp4`; chuỗi JPEG `v2_seq.py` → `pub\seqs\<tên>\0000.jpg` + `v2seq.ts` (`SEQN`).
- Clip AI 24 fps xuất 30 fps (lặp 1/5 khung) → `decimate=cycle=5`. Shot gốc ~16–18 fps → `mpdecimate,minterpolate=fps=24:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1` (soi không méo).
- Cần chậm: `v2_slow.py` (nội suy minterpolate, **không nội suy qua vết cắt trong shot**). Đo giật `v2_jitter.py`, đo khựng `v2_muot.py`.
- Dự án mới: copy script cần dùng sang `05_SCRIPT` của dự án đó.

### 5b. Nhạc
- Prompt theo skill **suno-prompting-byviet**; Việt gen trên Suno của Việt (gói Free = v6-mini → chỉ dựng nháp, trước khi chạy ads Việt nâng Pro gen lại v6).
- Phách: `setup\CLAUDE\scripts\beat_this_run.py`. Suno lệch BPM so với prompt → dùng **phách đo từng cái**, không lưới đều.
- Ghép theo vạch downbeat: `v3_ghep.py` (PLAN = danh sách bar nguồn) → wav + `luoi.json` (phách theo giờ VIDEO) → `v3_data.py` → `v3data.ts` (DAI + BEATS).
- **Mẹo rút intro:** đánh số bar lệch +OFS (intro 3 bar = bar 3–5, drop = bar 6) → mọi mốc `F(bar, phách)` cũ từ drop trở đi vẫn đúng, chỉ dời giờ.
- `librosa` có lúc bị SAC chặn (`llvmlite.dll`) → script ghép chỉ dùng numpy + soundfile (`$PY` có soundfile, không có PIL; `venv-depth` có PIL / cv2, không có librosa; luôn `-X utf8`).

### 5c. SFX (thư viện `G:\Duc Viet\SFX`) — mẫu `05_SCRIPT\v3_sfx.py`
- Hàm `P(t, tên, dB, dur, fin, fout, end_at)`: whoosh đặt bằng `end_at = giây cú cắt` (đuôi whoosh chạm cắt); sự kiện tính theo **khung** của comp (`F(bar, phách)`, FPS 24).
- Mức đã nghe ổn: plop tin −11 · tick thẻ −16 … −19 · gõ phím −30 · ping −12 · mention ping −9 · light thump −15 … −22 · heavy thump (drop) −12 · whoosh −11 … −17 · magic transform −16 … −21 · shimmer hạt −23.
- Bộ tên hay dùng: `ui-classic-chat-plop-01`, `ui-card-tick-01`, `ui-keys-typing-01.wav`, `ui-chat-ping-01`, `ui-chat-mention-ping-01`, `ui-desk-pointer-press-01` (onset ≈ 0,05 s → đặt sớm 0,05), `magic-quick-transform-01`, `magic-sparkle-magic-shimmer-01`, `magic-brief-twinkle-01`, `impact-light-film-thump-01/02/03.wav`, `impact-heavy-film-thump-01.wav`, `whoosh-lens-rush-01/02`, `whoosh-quick-swing-01`, `whoosh-air-wosh-01`, `whoosh-light-glide-fast-02.wav`, `whoosh-snappy-rush-01`, `whoosh-quick-pass-01`, `whoosh-firm-glide-brief-02.wav`.
- Trộn: `v2_mix.py <nhac> <sfx> <out>` (limiter −1 dBFS) → ffmpeg `loudnorm=I=-14:TP=-1:LRA=11` (nháp 1 lượt; final 2 lượt).

### 5d. Render (SAC chặn `remotion.exe` + `ffprobe.exe` của Remotion)
- **Không** dùng `OffthreadVideo`, `<Audio>`, `renderMedia`. Footage = `makeSeq().Seq`; tiếng ghép bằng ffmpeg hệ thống.
- `node scripts\seq_render.mjs bundle --entry src\lab\<du-an>\entry.tsx --work C:\Users\ceomg\viet-work\<du-an>` (public = `<work>\pub`).
- Soát trước: `… stills <Comp> "0,40,80-200:20" <dir> --work …`. Rồi `… jpgseq <Comp> <dir> [a-b] --work … --concurrency 3`.
- **Chạy foreground** (render nền bị ngắt khi thiếu RAM, nhất là lúc AE mở). Thiếu đoạn thì render lại đúng `a-b` vào thư mục khác rồi gộp.
- Tên khung `element-<số>.jpeg`, số chữ số = độ dài số khung cuối (< 1000 khung → `%03d`, ≥ 1000 → `%04d`).
- Ghép:
  ```
  ffmpeg -y -framerate 24 -i "<dir>\element-%03d.jpeg" -i mix.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -c:a aac -b:a 256k -shortest -movflags +faststart X_1080p.mp4
  ffmpeg -y -i X_1080p.mp4 -vf scale=960:540:flags=lanczos -c:v libx264 -b:v 2500k -maxrate 3000k -bufsize 5000k -c:a aac -b:a 160k -movflags +faststart X_xem-540p.mp4
  ProRes 4444 (final): pngseq → ffmpeg -framerate 24 -i element-%03d.png -c:v prores_ks -profile:v 4444 -pix_fmt yuva444p10le -vendor apl0 X.mov   (%03d / %04d như trên)
  ```
- Thời gian: 1395 khung không motion blur ≈ 2 phút; có `Sub` 8–20 mẫu ≈ 5–6 phút. Lỗi "No target with given id" cuối lượt: vô hại.

## 6. Đo nhịp (bắt buộc trước khi giao) — `setup\CLAUDE\scripts\`
- Ref: mở trang trong Chrome, dán `nangluong_ref.js`, `await __NL(a, b)` từng đoạn ≤ 20 s (không tải video về; chỉ seek, không chờ rAF vì tab nền bị bóp ~1 fps).
- Bản dựng: `& $PY -I -X utf8 nangluong.py <video.mp4> "a-b,c-d"` → `ev_s`, `dead`, `rise`, `decay`, cột `higgs` ĐẠT / CHƯA (ev_s ≥ 1,8 và dead ≤ 15 %). Cùng thước với bản Chrome (đã kiểm tỉ lệ 1,003).
- Đoạn máy chạy liên tục (vòng quay) thì rise / decay ra số lớn: bình thường, chỉ xét `ev_s` + `dead`.
- Kết quả mẫu: chat 0,34 → 1,94 · vòng 0,41 → 1,83 · cặp 0,61 → 2,44 cú/giây; chat gần đứng 53 → 16 %.

## 7. Giao QC (luật Việt: mỗi lần 1 thư mục số mới, local + Drive)
1. Encode 1080p + bản xem 540p có tiếng.
2. Đo (mục 6), bảng so ref / bản trước.
3. `demosheet.py <dir> <out.jpg> "<tiêu đề>" 6` (venv có PIL) — bản nháp CHỈ giao demo sheet + 540p; chốt rồi mới final 1080p + ProRes.
4. `GHI-CHU.md`: câu feedback gốc → bảng đo ref vs bản cũ → DNA soi được → bản này làm gì (theo giây) → kết quả đo → ref mới (nếu có) → câu hỏi QC đánh số.
5. Làm ở `C:\Users\ceomg\viet-work\<du-an>\` rồi chép vào `QC\<phase>\<n>\` + **so hash** (ổ G từng lỗi ghi). Không để file `.npy` hay rác trong thư mục QC.
6. Drive "magentX motion": tạo cây thư mục khớp `QC\` (New → New folder → bấm 3 lần vào ô tên → gõ → Create; gõ lần đầu có khi không ăn → bấm 3 lần rồi gõ lại), up 540p + sheet + ghi chú (`mo-rong-2026-11.md` mục 2.12), kiểm bằng `get_page_text`, trả lại hook click, đóng tab.
7. Báo Việt: link folder Drive · đổi gì · bảng đo · câu hỏi QC. Chờ duyệt, không làm phần sau.

## 8. Lỗi đã gặp
| Triệu chứng | Nguyên nhân | Sửa |
|---|---|---|
| OffthreadVideo "spawn UNKNOWN" | SAC chặn `remotion.exe` | chuỗi JPEG + `Img` |
| "Error while downloading …wav" khi render | `<Audio>` → ffprobe.exe của Remotion bị SAC chặn | bỏ `<Audio>` khỏi comp, ghép tiếng bằng ffmpeg |
| render nền dừng giữa chừng (283/372) | Claude Code ngắt task khi RAM thấp | foreground, concurrency 2–3, render bù đoạn thiếu; không tự chạy lại task bị ngắt khi Việt chưa bảo |
| thẻ bay rơi khỏi đáy khung | bay trong không gian vòng nghiêng + phối cảnh | lớp 2D riêng từ `ringProj` |
| Burst màu mint trên footage trông bẩn | màu đặc phủ ảnh | bloom trắng + hạt màu (`pc`) |
| transform bị dồn, không kịp đọc | cặp chỉ có 1 phách | cặp transform 3 phách, cặp sau 1 phách |
| khung gần trống ngay sau cú cắt | phần tử vào đúng khung cắt | vào sớm 2 khung |
| chat vẫn 31 % khung chết dù mỗi phách 1 sự kiện | giữa 2 phách máy đứng | máy "thở" + DoF + quầng trôi |
| chữ nhân đôi / bậc thang ở cú lao | 8 mẫu không đủ | `Sub n=20` đúng đoạn đó |
| đo ref trong Chrome ~1 fps | rAF / rVFC bị bóp ở tab nền | seek-only (`nangluong_ref.js`) |
| in mảng số đo bị cắt | output JS giới hạn | tính số ngay trong trang |
| PowerShell ghi đè biến | biến không phân biệt hoa thường (`$r` = `$R`) | đặt tên khác hẳn |
| AE: `SFProDisplay-Bold` ra Times | font map sai trên máy | Heavy / Semibold; kiểm `app.fonts.getFontsByPostScriptName(..)[0].location` |
