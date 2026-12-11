---
title: Hệ chữ nhà (house type system) + chuẩn bị dựng lại 2 recipe
lab: TYPE LAB
date: 2026-12-11
category: typography
software: [After Effects 2027 (27.0x78) — chỉ viết script, NOT RUN; Premiere Pro; CapCut — chỉ tài liệu]
technique: house type system (SFU Futura Regular + Playfair Display, lowercase) · Random Flicker Reveal · caption 1 từ + color-pop + slide-up · font thay thế miễn phí có tiếng Việt · preset miễn phí
difficulty: intermediate
application: [short-form 9:16, talking-head, tutorial reel, ads Facebook 9:16]
status: submitted
evidence_level: L1
revision: 3 (lần giao 3 — thêm phần C, D, E sau khi web_search chạy lại)
---

# Vòng R&D 01 — TYPE LAB — bài nộp THE DIRECTOR

> **REPLICATE: NOT PERFORMED (owner: no AE)** — chỉ đạo owner 2026-12-11 03:04. Hai script trong `recipes/` là **NOT RUN**. Không có kết quả L3 nào trong bài này. Không gọi Surehand, không mở cửa sổ Adobe, không tạo lock file.
> `evidence_level: L1` là mức chung của bài (phần chắt lọc dựa trên ghi chú owner). Lần giao 3 **nâng 4 kỹ thuật lên L2** nhờ nguồn web độc lập (xem §3.4). Mức riêng ghi từng dòng.

## Lần giao 3 — tóm tắt thay đổi (2026-12-11)
- **Giữ nguyên** phần A (hệ chữ nhà, đối chiếu R&D 001) và B (2 script NOT RUN, TEST-PLAN). Không xoá gì.
- **Thêm C** [web-collection.md](web-collection.md): 50 truy vấn `web_search` (provider parallel-free — **chạy được**), ≈50 lượt fetch/browser, **≈95 URL mới**, kiểm chéo 4 kỹ thuật của R&D 001.
- **Thêm D** [font-thay-the.md](font-thay-the.md): font miễn phí thay SFU Futura / Playfair, **kiểm subset tiếng Việt** từ kho chính thức Google Fonts.
- **Thêm E** [presets-da-tai.md](presets-da-tai.md): **6 preset tải về + 1 link template CapCut** vào `09_PRESETS`, có README + license + dòng trong `_DANH-SACH-PRESET.md`.

**Trạng thái pipeline:** DISCOVER ✅ (kho owner + R&D 001 + web rộng ở lần 3) · COLLECT ✅ (6 preset + 1 link vào `09_PRESETS`; raw search/fetch trong `notes/`) · ANALYZE ✅ · **REPLICATE: NOT PERFORMED (owner: no AE)** · DOCUMENT ✅ · REPORT ✅ (file này) · PUBLISH: chờ DIRECTOR và owner.

## Các file của bài nộp
| File | Nội dung |
|---|---|
| [he-chu-nha.md](he-chu-nha.md) | **Phần A.** Hệ chữ nhà cho team: font, cỡ, vị trí, màu, caption, đã chốt / còn mở |
| [doi-chieu-rnd001.md](doi-chieu-rnd001.md) | **Phần A.** Bảng 3 cột đối chiếu với R&D 001 + 3 chỗ không khớp |
| [recipes/TL01_random-flicker-reveal.jsx](recipes/TL01_random-flicker-reveal.jsx) | **Phần B.** Script recipe 1 — NOT RUN |
| [recipes/TL02_caption-1word-colorpop-slideup.jsx](recipes/TL02_caption-1word-colorpop-slideup.jsx) | **Phần B.** Script recipe 2 — NOT RUN |
| [recipes/TEST-PLAN.md](recipes/TEST-PLAN.md) | **Phần B.** Kế hoạch test: các bước làm tay, frame render, frame tham chiếu, tiêu chí đạt |
| [web-collection.md](web-collection.md) | **Phần C.** ≈95 URL theo 9 chủ đề, mỗi kỹ thuật có kết luận kiểm chéo + mức |
| [font-thay-the.md](font-thay-the.md) | **Phần D.** Font thay thế miễn phí + license + tiếng Việt |
| [presets-da-tai.md](presets-da-tai.md) | **Phần E.** Preset đã tải / không tải và lý do |
| recipes/TL01_run-spec.NOT-RUN.json, TL02_run-spec.NOT-RUN.json | Spec cho `mcp-call.mjs` (script + contact sheet + save) — NOT RUN |
| [sources.md](sources.md) · [assets-manifest.md](assets-manifest.md) · [notes/working-notes.md](notes/working-notes.md) | Log nguồn · asset · ghi chú làm việc |
| `notes/web-search-raw-batch1..4.json`, `notes/web-fetch-batch1..2.json`, `notes/google-fonts-metadata.json`, `notes/fonts-fetch-2.json`, `notes/presets-fetch-1.json` | Kết quả thô (để kiểm lại) |

## Kết quả thử công cụ
**Lần giao 3 (2026-12-11, sau 03:13):** `web_search` **CHẠY** (provider `parallel-free`, 50 truy vấn, 0 lỗi) · `web_fetch` chạy (vài trang 403/404/400: mdn.co.jp, photofocus, facebook.com/business, helpx create-styles-for-captions) · `browser` chạy: mở tab riêng label `typelab-presets` (Mixkit, FreeVisuals), **đã đóng**; không đăng nhập; không vào Instagram · After Effects / Surehand / agent-desktop: **không đụng** (owner).

**Lần giao 2 (2026-12-11 khoảng 02:53–03:10 GMT+7) — giữ để đối chiếu:**
| Công cụ | Kết quả |
|---|---|
| `web_search` | **LỖI.** Gọi 1 lần, query "After Effects text animator range selector random order flicker reveal". Trả về `kind: error · provider: duckduckgo · error: provider_error · message: "Search failed. Check this search provider's configuration and connection, or choose another provider."` Provider báo về vẫn là **duckduckgo**, không phải parallel-free. Không thử lại, không tìm cách vượt chặn. |
| `web_fetch` | **CHẠY.** Lấy được 5 trang công khai của After Effects Scripting Guide (ae-scripting.docsforadobe.dev), HTTP 200. 1 URL tự đoán sai trả 404. |
| `browser` | **CHẠY.** `status`: running, Chromium (Edge), profile `openclaw` của agent. `open` 1 trang docs công khai thành công, đã đóng tab. Không dùng Chrome / tài khoản của owner, không vào Instagram. |
| After Effects · Surehand · agent-desktop | **KHÔNG ĐỤNG** theo lệnh DIRECTOR. Không gọi MCP `surehandAe`, không tạo lock file, không bấm cửa sổ Adobe. |

---

## 1. Research objective
**A.** Chắt lọc kiến thức chữ sẵn có của owner thành "Hệ chữ nhà" mà team editor làm theo được, và đối chiếu với bài R&D 001 của chính lab.
**B.** Chuẩn bị (không chạy) việc dựng lại 2 recipe trong After Effects: (1) Random Flicker Reveal, (2) caption 1 từ + color-pop 2–3 frame + slide-up: script hoàn chỉnh + kế hoạch test.
**C.** Thu thập web rộng: tài liệu chính thức + tutorial về AE text animator/range selector, Premiere Essential Graphics/caption, CapCut text; tìm nguồn kiểm chéo cho 4 kỹ thuật R&D 001 (random flicker, text behind subject, color-pop, serif italic accent) để nâng mức.
**D.** Font miễn phí gần SFU Futura và Playfair Display, ghi license.
**E.** Tải preset chữ/caption miễn phí hợp pháp hợp style @ant.lon vào `09_PRESETS`.
**Ngoài phạm vi (theo đề bài):** tự động hoá caption (PIPELINE), motion không phải chữ (MOTION).

## 2. Sources
Log đầy đủ, gồm cả file đã mở nhưng không dùng: [sources.md](sources.md). Tóm tắt:
- **Kho của owner, bản `D:\claude` (xuất 2026-11-16), chỉ đọc:** `BO-NAO.md` (§0, §A3, §A6, §B3, §B7, §B8) · `05_kho-ref\REF@ANTLON\_KIEN-THUC-ANTLON.md`, `_HE-CHU-ANTLON_ap-dung-VML.md` · `02_skill\claude-ai\kinetic-captions\SKILL.md` + `references\style-guide.md`, `analyze-reference.md` · `02_skill\claude-code\viet-typo-capcut\SKILL.md` + `reference\style-guide.md`, `plan-format.md` · `02_skill\claude-code\viet-moi-lung\curve-text-bam-khong-gian.md`, `hook-chu-3d-quanh-dau.md`, `style-nha-cong-sinh.md` · `04_kien-thuc\notes-capcut\text_presets_v1.md`, `yt_typo_research.md`, `ig_style_research.md` (đọc khoảng 2/3), `cau_hoi_sang_mai.md` · `03_memory\…\font-chi-futura-regular.md`, `feedback-typo-font-layout-minimal.md`, `style-nha-cong-sinh.md`.
- **Kho `D:\EDITOR-THOIDAIMOI` (2026-12-08):** chỉ đọc `…\dung-mg-ae\references\extendscript-bay.md` để viết script. Bản đồ không chỉ file chữ nào ở kho này cho TYPE LAB, nên **toàn bộ phần chắt lọc lấy từ bản `D:\claude`** (cũ hơn 3 tuần).
- **R&D 001 của lab:** `research\2026-12-11_antlon-creator-typography\` (README, 02, 04, 05, 06, 2 recipe) + xem lại 4 dense strip trong `frames\`.
- **Mẫu cách viết script:** `D:\r&d OpenClaw\EDITING LAB\06_PIPELINE\2026-12-11_ae-surehand-smoke-test\RUN-LOG.md` và `tools\*.json`, `mcp-call.mjs` (chỉ đọc).
- **Web (công khai, truy cập 2026-12-11):** After Effects Scripting Guide — `/matchnames/layer/textlayer/`, `/matchnames/effects/firstparty/`, `/text/fontsobject/`, `/text/fontobject/`, `/layer/avlayer/`.
- **Web (lần giao 3, truy cập 2026-12-11):** ≈95 URL, chia 9 nhóm trong [web-collection.md](web-collection.md) (C1 AE text animator · C2 random flicker · C3 caption 1 từ/color-pop · C4 text behind subject · C5 serif italic · C6 cỡ chữ & safe zone · C7 Premiere · C8 CapCut · C9 preset) + nguồn font trong [font-thay-the.md](font-thay-the.md) §D5. Nguồn chính thức đã đọc: Adobe helpx (AE Animating text; Premiere Single Word captions; Premiere Object Masking), CapCut (text behind person), BBC Subtitle Guidelines, kho Google Fonts (METADATA.pb, 33 font), Mixkit license.
- Nguồn bị loại: vfxdownload.com, aedownload.com (lậu). Fetch lỗi: mdn.co.jp (403), photofocus (404), facebook.com/business (400), helpx create-styles-for-captions (404).
- Không đọc `D:\claude\_RIENG-TU`, không đọc `08_hoi-thoai`, không copy asset.

## 3. Technical explanation

### 3.1 Phần A — Hệ chữ nhà (chi tiết: [he-chu-nha.md](he-chu-nha.md))

**ĐÃ QUAN SÁT (đọc trong file của owner):**
| # | Phát hiện | Mức |
|---|---|---|
| A1 | Owner đã **chốt** cặp font: SFU Futura Regular (12/11) + Playfair Display làm font nhấn (13/11), viết thường toàn bộ, không thêm font thứ 3. | L1 (quyết định có ghi ngày) |
| A2 | Hệ đo owner rút từ 56 reel @ant.lon: 2 cỡ, nhỏ : to ≈ 1 : 4 (dòng dẫn 2,5–3 % H, từ chính 10–13 % H); phụ đề 1 từ ≈ 2 % H ở y 55–62 %; từ nhấn 2,5–3×; 10 lockup L1–L10 có vị trí theo %. | L1 (owner) |
| A3 | Bản địa hoá tiếng Việt: chồng dòng chỉ 5–10 % (creator gốc 15–25 %); số dùng Futura vì "0" của Playfair giống "o". | L1 (owner) |
| A4 | Màu: trắng + 1 màu nhấn mỗi cụm; brand #022A32 / #00F7A9. Nhưng trong kho có **3 màu nhấn** ở 3 thời điểm (#F4C70F, #2BD378, #00F7A9) và owner chưa ghi màu nào cho loại video nào. | L1 (quan sát trong kho) |
| A5 | Có **2 hệ chữ cùng tồn tại**: hệ A "POUND" trong CapCut (08–09/11: một font, vàng, chữ phụ 60 % chữ chính, cụm 4–5 từ, lò xo) và hệ B "style nhà cộng sinh" (13/11: hai font, 1 : 4, lockup, phụ đề 1 từ). Luật của owner: bản mới nhất thắng. Phạm vi còn lại của hệ A chưa được ghi. | L1 (quan sát trong kho) |
| A6 | Luật đã chốt: không đè mặt (08/11); safe zone ads Facebook y 240–1680 (08/11); chữ vào xong mới ra, cụm ≥ 1,9 s (09/11); glow lan ít, grain nhẹ chỉ trên chữ (12/11). | L1 (quyết định có ghi ngày) |
| A7 | Owner tự ghi còn mở 10 câu (O-1…O-10): Futura Bold cho tầng to? Playfair đứng hay nghiêng? hộp mint hay teal? tải Playfair? SF Pro / Bricolage thành chuẩn? cài font cho AE?… | L1 (owner tự ghi là mở) |
| A8 | Trong tài khoản Windows của agent **không có** font nào tên chứa "Futura" hay "Playfair" (đọc registry Fonts, không mở AE). | L1 (một lần đọc registry; chưa kiểm bằng `app.fonts`) |

**SUY ĐOÁN (TYPE LAB, L0):**
- Mọi con số px trong `he-chu-nha.md` là phép nhân % × 1920; owner không ghi "% H" đo theo cap height hay hộp chữ.
- Luật ≥ 1,9 s áp cho cụm 4–5 từ, không áp được cho phụ đề 1 từ (owner chưa ghi luật riêng).
- Quy đổi tracking −0,02 / −0,03 em sang After Effects = −20 / −30.

### 3.2 Phần A — Đối chiếu với R&D 001 (chi tiết + bảng 3 cột 16 dòng: [doi-chieu-rnd001.md](doi-chieu-rnd001.md))

| Trùng với kiến thức owner đã có | Owner biết sâu hơn R&D 001 | R&D 001 thêm điều mới |
|---|---|---|
| Hai font hai vai (sans thông tin / serif cảm xúc) | Luật 2 cỡ 1 : 4, xếp chéo, chồng dòng, 10 lockup có số đo % | Random Flicker Reveal bằng text animator (L2) |
| Phụ đề 1 từ ở ngực (55–62 % ↔ 57–65 %) | Thông số creator tự nói: Squeeze, Bounce, Glow từng từ, crop khi trượt lên, luật "chữ không tự nhiên hiện ra" (owner có transcript 56 reel; R&D 001 không nghe tiếng) | Color-pop khi vào đo theo frame: 3 bước màu trong ≈ 4 frame (L2) |
| Từ nhấn 2,5–3× | Bản địa hoá tiếng Việt (dấu, số, bẫy font AE) | Hex đọc trên màn hình: #000057, #5938D2, #4900FF (L1); màu theo nghĩa |
| Một màu nhấn, xanh điện | Luật đọc + vùng an toàn đã chốt, công cụ quét mặt | Nhịp đổi từ 3–9 frame / từ (L2) |
| Chữ khổng lồ sau đầu + matte | Triển khai thật: skill CapCut, template Remotion, hook 3D v14 | Focus hierarchy danh sách: wipe màu 12–27 frame, mục cũ xám + blur (L1) |
| Nhãn hộp trên đoạn quay màn hình | Số đo hộp nhãn, opacity chữ sau đầu | Defocus nền khi title vào; gradient trong lúc trượt (L1) |
| Trượt lên so le 4 frame | Cách làm (crop, shutter 180) | 5 creator tương đồng + 20 template Envato |
| Phần lớn chữ dựng trong Premiere | | |

**Hai điểm đề xuất nâng L1 → L2** (nguồn của owner + quan sát frame độc lập của R&D 001 khớp nhau; vẫn là cùng một creator; DIRECTOR quyết định): (a) phụ đề 1 từ nằm ở y ≈ 55–62 %; (b) trượt lên so le 4 frame.

**Ba chỗ không khớp:**
- **K-1.** R&D 001 ghi phụ đề 1 từ là "hard cut"; owner ghi lời creator "chữ không bao giờ tự nhiên hiện ra". Xem lại 3 dense strip của chính R&D 001 hôm nay: chữ nhỏ có một trạng thái vào ngắn (mờ hoặc có màu, không quá 1 mẫu = 2–5 frame); không thấy dịch chuyển vị trí. → Câu "hard cut" của R&D 001 **quá mạnh, cần đính chính**. Mức của quan sát lại: L1.
- **K-2.** Cỡ phụ đề: owner ≈ 2 % H, R&D 001 cap height ≈ 3–4 % H. Xem lại strip: có **hai bậc cỡ** (nhỏ ≈ 2 % H; từ đơn to ≈ 6–8 % H). Số của owner sát hơn. Quan sát bằng mắt, sai số lớn: L1; diễn giải "R&D 001 gộp hai bậc": L0.
- **K-3.** Vùng trên cùng: owner đặt L9 ở y 8–12 %; R&D 001 ghi tránh 250 px trên (L0). Chưa bên nào có nguồn chính thức.

### 3.3 Phần B — Hai recipe (chi tiết: [recipes/TEST-PLAN.md](recipes/TEST-PLAN.md))

**Recipe 1 — Random Flicker Reveal.** Nguyên lý (L2 từ R&D 001): animator Opacity = 0 % làm mọi ký tự trong vùng chọn biến mất; Start chạy 0 → 100 % thu vùng chọn về rỗng nên chữ hiện dần; Randomize Order làm thứ tự hiện ngẫu nhiên; **Random Seed đổi theo thời gian** làm thứ tự bị xáo lại mỗi frame, nên ký tự đã hiện có thể tắt lại → nhấp nháy. Bằng chứng frame: chữ "e" có ở 1.62 s và mất ở 1.73 s trong strip R09 (ĐÃ QUAN SÁT hôm nay).

**Recipe 2 — Caption 1 từ + color-pop + slide-up.** Là **bản ghép**: color-pop theo số đo R&D 001 (L2); slide-up theo ghi chú tutorial của owner (L1) và gu keyframe của owner (vào 2–4 frame, trôi 10–30 px/s, ra 3–5 frame). Vì K-1 chưa ngã ngũ, script dựng 3 biến thể để so: A hard cut · B slide-up + fade · C slide-up có crop (alpha matte).

**Mức bằng chứng của script:** logic đã chạy khô với After Effects giả (mock) → không phải bằng chứng về After Effects. Match name đã thấy trong tài liệu: L1. Match name `ADBE Text Randomize Order` và thứ tự tham số Glow: **L0** (viết theo trí nhớ; không có trên trang tài liệu đã đọc). Script có đường lui và tự in danh sách property thật.

### 3.4 Phần C — Kiểm chéo 4 kỹ thuật của R&D 001 (chi tiết: [web-collection.md](web-collection.md))

| Kỹ thuật | Trước (R&D 001 / lần 2) | Nguồn độc lập mới (đã đọc) | Đề xuất mức mới | Ghi chú |
|---|---|---|---|---|
| **Random Flicker Reveal** (Opacity 0 % + Start 0→100 % + Randomize Order + Random Seed keyframe) | L2 (frame + 1 nguồn) | Creative COW / Andy Ford (F1); webcre8tor JP (F2: 2 s, seed 0→30, Glow radius 800); Skillshare / Megan Friesth "Flicker In" (W8, transcript); Adobe helpx định nghĩa Randomize Order/Seed (W1) | **L2 vững** (≥ 3 nguồn + tài liệu chính thức) | Chưa L3. 3 cách thay thế: Wiggly selector (Woodpunch), Expression selector (FreeVisuals), Hold keyframe cả layer (Kambada). |
| **Text behind subject** (nền → chữ → chủ thể tách) | L1–L2 | Adobe Premiere Object Mask (T2, helpx 2026-11-10); CapCut chính thức (T6: compound clip / Overlay + Remove background); AEJuice (T5, Roto Brush); Peachpit (T11, snippet) | **L2** cho nguyên lý; cách làm trong Premiere/CapCut **L1** (chính thức) | Premiere v26.5 cải thiện Object Mask; Intel Mac/AMD cũ dùng model cũ. |
| **Color-pop / active word** (Fill Color animator theo từ) | L2 (frame) | Flexile (K1: Based On **Words**, Shape **Square**, Smoothness **0 %**); PremiumBeat (K2: animate End 0→100) ; Adobe helpx (W1) | **L2** cho cơ chế Fill Color theo Words | "3 bước màu trong ≈ 4 frame" vẫn chỉ có frame R&D 001 (L2 frame, không tutorial nào mô tả). |
| **Serif italic accent** (sans thông tin + serif nghiêng cho 1–2 từ) | L1 | vargHQ (S1: Instrument Serif/Playfair/Fraunces, 5 % H, crossfade 3 frame, italic chỉ 1–2 từ); Versely "Editorial" (S2: Instrument Serif + Inter); Creative Bloq / blog về serif trở lại (snippet) | **L2** cho nguyên lý | Hai nguồn **ngược nhau** về từ nào đổi kiểu → không có luật chuẩn; O-2 vẫn của owner. |

**Phát hiện mới khác:**
- **Premiere có sẵn phụ đề 1 từ** (Captions > Layout = Single Word, helpx 2026-08-18) → hệ chữ nhà làm được trong Premiere không cần plugin cho phần "1 từ"; active-word highlight thì chưa có tài liệu Adobe (K10) — **L1**.
- **Cỡ phụ đề:** BBC (Z1) yêu cầu line height **3,9–4,5 % H** cho 9:16 ⇒ cỡ chữ ≈ 3,3–3,8 % H. Phụ đề 1 từ của owner ≈ 2 % H **nhỏ hơn chuẩn** (SUY ĐOÁN tính toán, L1) → K-2 nghiêng về số của R&D 001 nếu ưu tiên đọc được; nghiêng về owner nếu ưu tiên giống creator. Câu hỏi **TL-5**.
- **Vùng trên cùng (K-3):** Meta Reels **ads** chừa 14 % trên = 269 px (Z2, trích Meta Ads Guide qua Koldflux; chưa đọc trực tiếp trang Meta) → lockup L9 (y 8–12 %) rơi vào vùng nên trống khi chạy ads (L1). Phụ đề y 55–62 % nằm trong vùng an toàn (35 % dưới → mép 1248 px) (L1).
- **Match name cho script:** `ADBE Text Randomize Order` và `ADBE Text Range Type2` có trong file .aep/.ffx thật (E1, E2) → **L0 → L1**; `ADBE Text Expressible Selector`, `ADBE Text Wiggly Selector` cũng thấy. Thứ tự tham số `ADBE Glo2` vẫn L0.

### 3.5 Phần D — Font thay thế (chi tiết: [font-thay-the.md](font-thay-the.md))
| # | Phát hiện | Mức |
|---|---|---|
| D-1 | **Playfair Display = OFL**, có **tiếng Việt**, có italic thật (Google Fonts METADATA + repo tác giả + CSS API) | **L2** (nâng từ L1 ghi chú owner) |
| D-2 | **Jost** — free gần Futura nhất (fontpair + learnui) — **KHÔNG có subset tiếng Việt** trên Google Fonts (METADATA + CSS API) → không dùng cho câu có dấu | **L2** |
| D-3 | Thay Futura cho tiếng Việt: **League Spartan** (close match theo fontpair, có tiếng Việt), **Questrial** (similar feel, có tiếng Việt, 1 weight), **Josefin Sans** (có tiếng Việt) — đều OFL | L1 (subset đã kiểm; độ giống theo 1–2 nguồn; chưa render) |
| D-4 | Serif "hot" **Instrument Serif, DM Serif Display, Bodoni Moda không có tiếng Việt**; serif có tiếng Việt + italic: Playfair/Playfair 2, Fraunces, Noto Serif Display, Cormorant Garamond, Libre Bodoni | L1–L2 (METADATA) |

### 3.6 Phần E — Preset miễn phí (chi tiết: [presets-da-tai.md](presets-da-tai.md))
6 preset + 1 link đã vào `D:\r&d OpenClaw\EDITING LAB\09_PRESETS\`: 2 flicker AE (Woodpunch .aep, FreeVisuals .ffx — **hợp style cao**), 2 Mixkit AE title, 2 Mixkit Premiere MOGRT, 1 link template CapCut "Text behind subject". License ghi trong README từng folder. Không mở trong phần mềm.

## 4. Evidence
- Trích dẫn theo file + mục trong `he-chu-nha.md` và `doi-chieu-rnd001.md` (mã nguồn [BN], [HC], [FONT]… giải thích ở đầu `he-chu-nha.md`).
- Frame xem lại hôm nay (file sẵn có của R&D 001, không tạo frame mới): `research\2026-12-11_antlon-creator-typography\frames\dense_Dfz1IqqsJka_a.jpg`, `dense_Dfz1IqqsJka_b.jpg`, `dense_Dfux6HHMNtg_b.jpg`, `dense_DW4RO3nDZOB_a.jpg`. Bảng đếm ký tự theo từng ô: TEST-PLAN §4.4. Bảng trạng thái màu theo ô: TEST-PLAN §5.4.
- Kiểm script: không ký tự ngoài ASCII; không cú pháp ngoài ES3; biên dịch được; chạy khô với mock trả `status: "built"`, keyframe đọc lại đúng bảng trong TEST-PLAN §4.2 và §5.2. Chi tiết: [notes/working-notes.md](notes/working-notes.md).
- Registry font của tài khoản agent: `notes/working-notes.md`.
- **Lần 3:** kết quả thô web trong `notes/*.json` (search + fetch); METADATA Google Fonts trong `notes/google-fonts-metadata.json`; chuỗi match name đọc từ .aep/.ffx đã tải (lệnh PowerShell đọc ASCII, không mở AE) ghi trong [presets-da-tai.md](presets-da-tai.md) và `notes/working-notes.md`; SHA-256 từng file trong README của folder preset.
- **Không có** render, contact sheet, hay `.aep` tự dựng. Thư mục Vault `D:\r&d OpenClaw\EDITING LAB\01_TYPE-LAB\2026-12-11_cycle01-type-system\` đã tạo sẵn và đang **trống**.

## 5. Reproduction instructions
- **Làm tay trong After Effects (không cần script):** TEST-PLAN §4.2 (recipe 1, 7 bước) và §5.2 (recipe 2, 7 bước), có giá trị cụ thể theo frame và "kết quả đúng trông thế nào" ở §4.5 / §5.5.
- **Chạy script:** TEST-PLAN §1 (điều kiện) → §2 (lệnh) → §4.3 / §5.3 (frame render) → §4.5 / §5.5 (tiêu chí F-1…F-11, R-1…R-13) → §6 (hồ sơ để lên L3).
- **Làm tay không cần AE (lần 3):** Random Flicker theo công thức đã kiểm chéo — xem TEST-PLAN §4.2; giá trị tham chiếu độc lập: Opacity 0 %, Start 0→100 % trong 2 s (60 frame @30 fps), Random Seed 0→30, Glow radius tuỳ nền (F2). Color-pop theo từ: Fill Color animator, Based On = Words, Shape = Square, Smoothness = 0 % (K1). Text behind subject: Premiere Object Mask (T2) hoặc CapCut Remove background (T6).
- **REPLICATE: NOT PERFORMED (owner: no AE).** Thiếu gì để chạy khi owner cho phép: (1) owner bỏ lệnh cấm AE; (2) font nhà hoặc font thay thế (League Spartan / Playfair Display) cài trong tài khoản agent; (3) lock file AE theo §5c.

## 6. Software & plugin requirements
| Thành phần | Loại | Ghi chú |
|---|---|---|
| After Effects 2027 | trả phí (Adobe) | đã cài trên máy; đêm nay không dùng được |
| Surehand MCP 1.4.1 + `mcp-call.mjs` | công cụ nội bộ | chỉ công bố test trên AE 2025 / 2026 |
| Effect dùng trong script: Fill, Glow | có sẵn trong AE | không plugin ngoài |
| SFU Futura Regular | **thương mại** (theo AGENTS.md §12) | chưa có trong tài khoản agent; TYPE LAB không copy |
| Playfair Display | OFL theo ghi chú của owner (L1, lab chưa tự kiểm) | chưa có trong tài khoản agent |
| Font dự phòng trong script: Inter, Georgia, Arial, Times New Roman | có sẵn / đã cài | kết quả dùng font dự phòng không được ký là style nhà |
| Font thay thế miễn phí (đề xuất, chưa cài) | **OFL** (Google Fonts) | League Spartan, Questrial, Josefin Sans (tiếng Việt); Jost (chỉ tiếng Anh); Playfair / Fraunces / Noto Serif Display (serif có tiếng Việt) |
| Premiere Pro (Single Word captions, Object Mask) | trả phí (Adobe) | tính năng chính thức; Object Mask cải thiện ở v26.5 |
| CapCut (Remove background, captions) | miễn phí / có gói trả phí | text behind person chính thức |
| Preset đã tải (09_PRESETS) | Mixkit Free License / free theo trang tác giả | xem presets-da-tai.md |
| Envato | — | không dùng asset Envato nào trong vòng này |

## 7. Practical applications
| | Nên dùng | Không nên dùng |
|---|---|---|
| Hệ chữ nhà (hệ B) | talking-head kênh Việt Mỏi Lưng / MagentX / AIMM; cần cảm giác editorial sạch | khi dự án đã có hệ chữ riêng được owner duyệt (TRAM 2, BẬT ĐÈN): hỏi lại, không tự thống nhất |
| Hệ A (POUND CapCut) | làm trong CapCut bằng skill typo, ads Facebook 9:16 có auto caption | chưa rõ phạm vi hiện tại (câu hỏi TL-1) |
| Random Flicker Reveal | title 1–3 từ ở hook / đầu tutorial, nền tối | phụ đề thân bài; dòng dài; nền sáng |
| Caption 1 từ + color-pop | lời nói nhanh, color-pop chỉ cho từ nhấn | câu có thuật ngữ dài; video chậm, cảm xúc; khi mặt nằm ở y 55–62 % |
| Slide-up cho từng từ | từ đứng ≥ 6 frame | từ ngắn hơn 4 frame nếu test R-6 không đạt |
| Premiere Single Word captions | cần phụ đề 1 từ nhanh, có transcript tự động | cần highlight từ đang nói trong câu (Premiere gốc chưa có) |
| Text behind subject (Object Mask / Remove background) | chủ thể tách rõ khỏi nền, chữ to sau đầu ở hook | tóc bay, nền cùng màu áo, chuyển động nhanh (mask hỏng) |
| Jost thay Futura | chữ tiếng Anh | **mọi câu tiếng Việt có dấu** |

## 8. Limitations & unresolved questions
1. **Không có L3.** After Effects không dùng được; mọi script là NOT RUN. Mock chỉ kiểm logic JavaScript.
2. (Lần 2: `web_search` lỗi.) **Lần 3 đã khắc phục**: có nguồn độc lập cho 4 kỹ thuật, license Playfair từ nguồn gốc. Còn thiếu: trang Meta Ads Guide gốc (fetch 400 → dùng bản trích Koldflux); safe zone TikTok chưa đọc; Adobe Learn "text behind subject" không trích được nội dung; ≈60 % URL trong web-collection chỉ đọc snippet; chưa xem video YouTube nào (chỉ ghi link).
2b. Font thay thế **chưa render thử dấu tiếng Việt**; độ giống Futura của League Spartan/Questrial dựa trên 1–2 trang so sánh.
2c. Preset đã tải **chưa mở trong phần mềm**; cấu trúc đọc từ chuỗi trong file; giá trị keyframe chưa biết.
3. Phần chắt lọc lấy từ bản `D:\claude` ngày 2026-11-16. Owner có thể đã chốt thêm sau ngày đó (chính `BO-NAO.md` ghi rõ điều này). Chưa đối chiếu với `D:\EDITOR-THOIDAIMOI` vì bản đồ không chỉ file chữ ở đó.
4. `ig_style_research.md` (34 571 ký tự) mới đọc khoảng 2/3; `CLAUDE HỌC.md`, `hybrid tutorial-copy.md`, `capcut-format.md`, `intake-and-brief.md`, thư mục `templates\`, `examples\`, `sheets\`, `transcript\` **chưa đọc**. Các giá trị từ `CLAUDE HỌC.md` trong bài lấy gián tiếp qua `BO-NAO.md` và style-guide.
5. Quan sát lại frame (K-1, K-2) làm bằng mắt trên contact sheet nén, ô 200×356 px, một người xem. Chưa đo pixel.
6. Hai màu nhấn và ba biến thể caption **chưa được owner chọn**; TYPE LAB không tự chọn.
7. Match name `ADBE Text Randomize Order`, chỉ số tham số Glow, hành vi `setTrackMatte` / `inPoint` trên AE 2027: chưa kiểm (TEST-PLAN §3).
8. Chưa xét: chữ trên footage thật, tương phản nền sáng, xuất video, đọc trên điện thoại thật.
9. Bài này không tạo frame grab mới và không tải file nào.

### Câu hỏi gửi owner (qua DIRECTOR)
O-1…O-10 là câu owner tự ghi; TL-1…TL-4 là câu lab thêm (lần 2); **TL-5** (lần 3): phụ đề 1 từ giữ ≈ 2 % H như creator hay nâng lên ≈ 3,3–3,8 % H theo chuẩn BBC 9:16? **TL-6** (lần 3): team editor có license SFU Futura không, hay dùng font thay thế (League Spartan / Questrial cho tiếng Việt)? Danh sách đầy đủ: `he-chu-nha.md` §9.2–§9.3. Bốn câu chặn việc dựng thử nhiều nhất: **O-2** (Playfair đứng hay nghiêng), **O-7** (cài font cho AE), **TL-1** (hệ A và màu nhấn nào cho kênh nào), **TL-2** (luật thời gian cho phụ đề 1 từ).

### Leads / unverified (L0)
- "Glow từng từ: Color Replace, 4 keyframe" trong ghi chú của owner có thể chính là cách creator tạo color-pop.
- Dòng 2 của Random Flicker có thể chỉ dài 20 frame thay vì 24.
- Smoothness mặc định 100 % của Range Selector có thể là lý do vài ký tự hiện "mờ" trong strip tham chiếu.

## 9. Handoffs (qua THE DIRECTOR)
- **DIRECTOR:** (1) ghi đính chính K-1 và K-2 vào R&D 001 (lab không tự sửa file đã duyệt); (2) quyết định 2 điểm đề xuất L1 → L2 (lần 2) và **4 kỹ thuật đề xuất L2** (§3.4) + Playfair OFL L2; (3) chuyển owner các câu O-2, O-7, TL-1, TL-2, **TL-5, TL-6**; (4) `web_search` đã chạy ở lần 3 (provider parallel-free) — đóng việc báo lỗi cũ; (5) dọn bản sao `mixkit-626.zip` trong thư mục tải tạm của browser nếu cần.
- **PIPELINE ENGINEER:** (0) **lần 3:** render thử dấu tiếng Việt cho League Spartan / Questrial / Josefin Sans / Playfair Display (chuỗi ở font-thay-the.md §D4); lead: Captions Gen (plugin caption free), rizzytoday/ae-captions (GitHub), OpenMontage PR #1017 (subset tiếng Việt cho Remotion); (1) cài font nhà vào tài khoản agent theo đường được phép, rồi xác nhận bằng `app.fonts`; (2) khi AE chạy lại: xác nhận match name `ADBE Text Randomize Order` và thứ tự tham số `ADBE Glo2` trên AE 2027; (3) `mcp-call.mjs` không dừng khi một lệnh lỗi — cân nhắc thêm tuỳ chọn dừng; (4) tự động hoá caption từng từ từ transcript vẫn thuộc PIPELINE, lab không làm.
- **MOTION LAB:** gu keyframe của owner (vào 2–4 frame, trôi 10–30 px/s, ra 3–5 frame) được dùng làm giá trị trong TL02 biến thể B / C; nếu MOTION LAB dựng lại và chỉnh con số thì báo để TYPE LAB cập nhật.
- **CUT LAB:** phần kịch bản và hook stacking trong `_KIEN-THUC-ANTLON.md` (mục A, B) không thuộc TYPE LAB; luật "mỗi cụm ≥ 1,9 s" và "nói nhanh → 1 cụm / 2,5 s" ảnh hưởng tới nhịp cắt.
- **SOUND LAB:** luật "không SFX cho từng chữ, SFX chỉ ở điểm cắt" nằm trong style-guide chữ của owner.
- **RADAR (lần 3):** lead kinetic type: style "ohneis" (S6), Versely/vargHQ caption styles, IG reel C4sZRJcuxsD, DUSTwrOEgUo (chưa xem). **RADAR:** kho của owner đã có ref chữ từ justdodani, Joel Van Beek, Barsolmedia, Zache Seno, SHANE, Fxskillz, Matt Loui, Zeven 7, Patrik Key, BeTheCut (trong `ig_style_research.md`, `yt_typo_research.md`) — thêm vào danh sách "đã có" để không báo trùng.
