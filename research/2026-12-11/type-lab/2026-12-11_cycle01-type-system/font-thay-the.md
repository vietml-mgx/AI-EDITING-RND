# Phần D — Font thay thế miễn phí cho SFU Futura và Playfair Display (2026-12-11)

**Mục đích:** để editor trong team **không có license SFU Futura** vẫn dựng được hệ chữ nhà bằng font miễn phí hợp pháp; và kiểm license của Playfair Display từ nguồn gốc.
**Ràng buộc quan trọng nhất:** chữ của owner là **tiếng Việt** → font thay thế **phải có bộ ký tự tiếng Việt** (ằ ữ ộ ỡ ẫ ặ …). Không có thì AE / Premiere / CapCut sẽ thay glyph bằng font khác hoặc mất dấu.

**Cách kiểm (QUAN SÁT, truy cập 2026-12-11):**
1. Đọc file `METADATA.pb` của từng font trong kho chính thức Google Fonts: `https://raw.githubusercontent.com/google/fonts/main/ofl/<tên>/METADATA.pb` → lấy `license`, `subsets` (có `vietnamese` hay không), kiểu italic, trục variable. Raw: `notes/google-fonts-metadata.json`, `notes/fonts-fetch-2.json`.
2. Kiểm chéo bằng Google Fonts CSS API `https://fonts.googleapis.com/css2?family=<Tên>` → đếm khối `/* vietnamese */` (làm cho Jost, League Spartan, Josefin Sans, Playfair Display: kết quả khớp METADATA).
3. Độ giống Futura / Playfair: theo 2 trang so sánh độc lập (fontpair.co, learnui.design) + trang tác giả Jost.
Không tải, không cài font nào (lệnh: không cài phần mềm). Chưa render thử dấu tiếng Việt → xem "Việc phải làm trước khi chốt".

---

## D1. Playfair Display — license & tiếng Việt (đã kiểm)

| Mục | Kết quả | Nguồn | Mức |
|---|---|---|---|
| License | **SIL Open Font License (OFL)** — dùng thương mại, nhúng video, không cần trả phí; không được bán lại font riêng lẻ | METADATA.pb Google Fonts (`license: "OFL"`); https://github.com/clauseggers/Playfair/blob/master/OFL.txt ; https://fonts.google.com/specimen/Playfair+Display/license (snippet) | **L2** (2 nguồn độc lập: Google Fonts + repo tác giả) — nâng từ L1 ghi chú owner |
| Tác giả | Claus Eggers Sørensen | METADATA | L1 |
| Tiếng Việt | **Có** (subset `vietnamese`) | METADATA + CSS API | **L2** |
| Italic | **Có italic thật** (không phải nghiêng giả) | METADATA (`style: "italic"`) | L1 |
| Variable | trục `wght` (Playfair Display); bản **Playfair** (2.x, thêm 2023-04-13) có trục `opsz`, `wdth`, `wght`, cũng có tiếng Việt | METADATA | L1 |
| Tải chính chủ | https://fonts.google.com/specimen/Playfair+Display · https://github.com/clauseggers/Playfair | — | — |

→ Lựa chọn Playfair Display của owner **hợp lệ về license và đủ tiếng Việt**. Đáng chú ý: nhiều serif "đang hot" **không có tiếng Việt** (xem D3), nên Playfair là lựa chọn an toàn hiếm có.

## D2. Thay SFU Futura (geometric sans) — ứng viên miễn phí

| Font | Giống Futura? (nguồn) | Tiếng Việt (GF) | Italic | Trục / weight | License | Ghi chú |
|---|---|---|---|---|---|---|
| **Jost** (Owen Earl, indestructible type) | **Gần nhất** — fontpair "best free match"; learnui "best overall"; tác giả: lấy tinh thần Futura 1927, x-height lớn hơn | **KHÔNG** (subsets: cyrillic, latin, latin-ext; CSS API cũng không có khối vietnamese) | có | wght 100–900, variable; có **"a" một tầng** (stylistic set `ss01`) giống Futura | OFL | **Không dùng cho chữ tiếng Việt** đến khi render thử. Repo GitHub v3.7 ghi "hỗ trợ nhiều ngôn ngữ", chưa thấy tiếng Việt (L0). |
| **League Spartan** (Matt Bailey, Tyler Finck) | Close match — fontpair (cho headline đậm); learnui ("Spartan" tốt cho chữ hoa) | **CÓ** | không | wght 100–900 variable | OFL | Ứng viên số 1 cho tiếng Việt. Dáng đậm/khối hơn Futura ở weight cao; ở 400 gần hơn (SUY ĐOÁN, chưa render). |
| **Josefin Sans** | không có trong 2 trang so sánh; geometric kiểu vintage (SUY ĐOÁN L0) | **CÓ** | có | wght 100–700 | OFL | Ứng viên số 2. x-height thấp → đọc kém hơn ở cỡ phụ đề nhỏ (SUY ĐOÁN L0). |
| **Questrial** | "similar feel" — fontpair | **CÓ** | không | 1 weight (400) | OFL | Hợp cho phụ đề 1 từ Regular; không có Bold. |
| **Glory** | chưa có nguồn so sánh | **CÓ** | có | variable | OFL | L0 về độ giống |
| **Afacad** | chưa có nguồn so sánh | **CÓ** | có | variable | OFL | L0 về độ giống |
| Outfit · Urbanist · Kumbh Sans | "similar feel" — fontpair | **KHÔNG** | Urbanist có | variable | OFL | loại cho chữ Việt |
| Montserrat | geometric nhưng rộng, không phải Futura (blog Hàn https://teawish.tistory.com/3727 liệt kê cùng Jost, League Spartan — snippet) | **CÓ** | có | wght + ital | OFL | dự phòng an toàn, khác dáng |
| Be Vietnam Pro (Lâm Bảo, Tony Le, ViệtAnh Nguyễn) | không giống Futura (neo-grotesk) | có (font thiết kế cho tiếng Việt; METADATA không đọc được dòng subsets → L1) | có | 9 weight | OFL | dự phòng khi cần dấu đẹp nhất |
| Lexend, Plus Jakarta Sans, Mulish | không giống Futura | **CÓ** | Plus Jakarta / Mulish có | variable | OFL | dự phòng |
| Poppins, Didact Gothic, Figtree, Sora, Red Hat Display, Tenor Sans, Gantari | geometric | **KHÔNG** (hoặc METADATA không ghi vietnamese) | — | — | OFL | loại cho chữ Việt |

**Khuyến nghị (SUY ĐOÁN, L1 — dựa trên dữ liệu subset đã kiểm + 2 nguồn so sánh, chưa render):**
1. Chữ **tiếng Việt**: thử **League Spartan 400** cho tầng thông tin; **Questrial** cho phụ đề 1 từ nếu League Spartan quá đậm. Dự phòng: Josefin Sans.
2. Chữ **tiếng Anh** (kênh nói tiếng Anh, từ khoá tiếng Anh): **Jost Regular** + bật `ss01` để có "a" một tầng giống Futura.
3. **Không** dùng Jost cho câu có dấu tiếng Việt.

## D3. Thay / bổ sung Playfair Display (serif tương phản cao, cần italic)

| Font | Giống Playfair? (nguồn) | Tiếng Việt | Italic | License | Ghi chú |
|---|---|---|---|---|---|
| **Playfair** (2.x) | cùng tác giả, bản mới | **CÓ** | có | OFL | trục opsz/wdth/wght — linh hoạt nhất; AE hỗ trợ variable axes (W3) |
| **Fraunces** | — (vargHQ đặt cùng nhóm "serif có italic thật") | **CÓ** | có | OFL | trục SOFT, WONK, opsz, wght — mềm hơn, "editorial thân thiện" |
| **Noto Serif Display** | "similar feel" — fontpair | **CÓ** | có | OFL | trung tính, đủ dấu |
| **Cormorant Garamond** | thanh mảnh hơn (madegooddesigns có trang so sánh Playfair vs Cormorant — snippet) | **CÓ** | có | OFL | nét rất mảnh → cẩn thận ở cỡ nhỏ |
| **Libre Bodoni** | Didone | **CÓ** | có | OFL | |
| GFS Didot | Didone | **CÓ** | **không** | OFL | không có italic |
| DM Serif Display | **closest** — fontpair | **KHÔNG** | có | OFL | loại cho chữ Việt |
| Bodoni Moda | close — fontpair | **KHÔNG** | có | OFL | loại cho chữ Việt |
| Instrument Serif | font "đang hot" (S1, S2, S4) | **KHÔNG** | có | OFL | loại cho chữ Việt — dù đang là xu hướng |
| Young Serif, Prata, Gloock, Abril Fatface | similar feel — fontpair | Young Serif: KHÔNG; còn lại chưa kiểm | — | OFL | |

## D4. Việc phải làm trước khi chốt (cho PIPELINE / owner)
1. Render thử chuỗi kiểm dấu: **"ằ ẵ ẫ ỡ ữ ộ ặ Ở Ữ Ỗ — mỏi lưng, giường, người, khuỷu"** bằng League Spartan, Questrial, Josefin Sans, Playfair Display (đứng + nghiêng) ở 2 % H và 10 % H; kiểm dấu chồng có đè dòng trên khi chồng dòng 5–10 % (luật owner A3).
2. Kiểm số "0" vs chữ "o" ở font thay thế (owner đã ghi Playfair có "0" giống "o").
3. Chỉ cài font vào tài khoản agent qua đường PIPELINE được phép; xác nhận bằng `app.fonts` khi AE được phép dùng lại.
4. SFU Futura: owner đang dùng (thương mại, AGENTS.md §12) — TYPE LAB **không** kiểm license của owner; câu hỏi TL-6: team editor có được cấp license SFU Futura không, hay dùng font thay thế ở D2?

## D5. Nguồn (truy cập 2026-12-11)
| URL | Nhà xuất bản | Đọc |
|---|---|---|
| https://raw.githubusercontent.com/google/fonts/main/ofl/<font>/METADATA.pb (34 font thử; 33 đọc được, `spartan` 404 vì đã đổi tên thành League Spartan) | Google Fonts (kho chính thức) | F |
| https://fonts.googleapis.com/css2?family=Jost / League+Spartan / Josefin+Sans / Playfair+Display | Google Fonts CSS API | F |
| https://fontpair.co/fonts/alternatives/futura | Fontpair (cập nhật 11/2026) | F |
| https://fontpair.co/fonts/alternatives/playfair-display | Fontpair (cập nhật 11/2026) | F |
| https://learnui.design/blog/futura-similar-fonts.html | Erik Kennedy / Learn UI Design (2021-03-26) | F |
| https://indestructibletype.com/Jost · https://github.com/indestructible-type/Jost | Owen Earl (tác giả) | F |
| https://github.com/clauseggers/Playfair (+ OFL.txt) | Claus Eggers Sørensen (tác giả) | F |
| https://fontrated.com/free-alternatives-to-futura · https://madegooddesigns.com/futura-alternatives · https://goofydesigner.com/futura-alternatives · https://typographysmith.com/font-recommendations/top-10-futura-alternatives · https://teawish.tistory.com/3727 | blog | S |
| https://madegooddesigns.com/playfair-display-alternatives · https://madegooddesigns.com/playfair-display-font · https://madegooddesigns.com/playfair-display-vs-cormorant · https://fontmatch.app/similar-fonts/playfair-display | blog | S |
| https://freebies.fluxes.com/blog/best-free-fonts-that-support-vietnamese | Fluxes (2026-08-05) | S — danh sách font có tiếng Việt, chưa đọc |
| https://github.com/OpenMontageInc/OpenMontage/pull/1017 | OpenMontage (2026-12-06) | S — PR "bundle the vietnamese subset of Space Grotesk and Playfair Display" cho Remotion → lead PIPELINE |
| https://fontsource.org/fonts/jost/about · https://fontsource.org/fonts/playfair-display/about | Fontsource | S |
