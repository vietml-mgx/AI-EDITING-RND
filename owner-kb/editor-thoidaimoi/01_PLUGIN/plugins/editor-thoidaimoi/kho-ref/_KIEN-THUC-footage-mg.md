# Kiến thức: kết hợp footage thật với MG / B-roll (half B-roll)

Tổng hợp từ ref 003, 007, 010 (johnbucog), 011 (sam.john.creates), 012 — học ngày 2026-11-09.

## 7 cách ghép, từ nhẹ tới nặng

| # | Cách | Ref | Khi nào dùng | Làm ở đâu |
|---|---|---|---|---|
| 1 | **Chữ rải theo lời quanh người** — từ/cụm hiện đúng lúc nói, đặt vào khoảng trống quanh đầu/vai, nhiều cỡ, 1 màu nhấn | 010 | Talking-head muốn "đắt" hơn caption | Remotion xuất `.mov` premult → đè trong CapCut |
| 2 | **Chữ sau người** — chữ khổng lồ nằm giữa nền và người (người che một phần chữ) | 010 | Hook, từ khoá chốt, shot người đứng yên/nhảy | Cần matte người (CapCut Remove BG / AI) → ghép 3 lớp |
| 3 | **Overlay thông tin bán trong suốt** — bản đồ halftone, thẻ UI kính mờ, comment, bảng số liệu nằm cạnh người, footage vẫn thấy | 010, 007 | Kể nơi chốn, bằng chứng, social proof | `.mov` premult đè lên |
| 4 | **PiP — ô ảnh nhỏ trong khung** — chèn 1–2 shot khác (cận tay, chi tiết) viền mảnh, cạnh người đang nói | 010 | Minh hoạ điều đang nói mà không cắt khỏi người | Remotion (cần clip) hoặc CapCut |
| 5 | **Khung chia ô / half B-roll** — shot người lớn 60–66% + dải 2–3 ô B-roll; layout đổi theo beat; khe đen 6px; HUD góc | 011 | Recap, montage, BTS, nhiều B-roll | Remotion cảnh `ChiaO` → MP4 full khung |
| 6 | **Split footage + màn hình** — nửa footage, nửa giao diện phần mềm/quy trình | 003 | Khoe quy trình, dạy công cụ | Remotion/CapCut |
| 7 | **Title card đặc xen giữa footage** — cắt sang nền màu đặc + chữ khổng lồ 0.5–1s rồi về footage | 010, 018 | Nhấn ý/nhịp mạnh, chia chương | Remotion MP4 ngắn |
| 8 | **Thẻ ảnh nổi + mũi tên** — 2–3 frame/ảnh viền trắng nổi cạnh người nói, mũi tên vẽ dần nối thẻ, nhãn đỏ to | 017 | Giải thích quy trình A → B (first/last frame, trước/sau) | `.mov` premult |
| 9 | **Chữ trên mặt phẳng thật** — chữ nằm theo phối cảnh sàn/thảm/bàn trong shot top-down | 017 | CTA, tên thương hiệu trong cảnh | `.mov` premult, khớp góc bằng frame thật |
| 10 | **Mặt tròn PiP trên quay màn hình** — talking-head trong vòng tròn góc trên, màn hình full | 018 | Tutorial phần mềm | Remotion hoặc CapCut |

## Luật chung rút ra
1. **Footage phải đẹp sẵn** (ánh sáng, grade); MG chỉ thêm 1 lớp ý nghĩa, không chữa footage xấu.
2. **1 màu nhấn duy nhất** cho MG trên footage (xanh hoàng gia, đỏ, hoặc ACCENT của Việt) + trắng. Footage giữ màu thật.
3. **MG né mặt, dùng khoảng trống của bố cục quay** → khi quay nên chừa headroom/khoảng bên. Luôn soát bằng frame A-roll thật (`npm run xuat -- ghep`).
4. **Chữ theo lời từng từ**, không hiện trước khi nói (neo theo từ — luật cứng của xưởng).
5. **Nhịp:** đổi shot 1–2s, layout chia ô đổi đúng beat nhạc; title card đặc ≤1s.
6. **Khung gốc:** johnbucog và sam.john.creates đăng **4:3 ngang** (1440×1080) chứ không phải 9:16 → khung rộng cho chữ rải và chia ô. Với 9:16 của Việt: chia ô theo chiều dọc (ô lớn trên 60% + dải dưới), chữ rải ở headroom và hai bên vai.
7. **HUD/dấu máy** (tên kênh, địa điểm, ngày, "shot on") ở góc ô → cảm giác tư liệu chuyên nghiệp, rẻ mà hiệu quả.

## Việc cần chuẩn bị khi Việt muốn làm kiểu này
- Footage gốc (không phải bản đã dựng) đặt vào `public/footage/` hoặc chỉ đường dẫn.
- Word timing (SRT/transcript có timing) cho chữ theo lời.
- Matte người (video alpha) nếu làm chữ sau người.
- Frame A-roll tại chỗ đặt MG để soát né mặt.

---

## Vòng 3 · talking-head + MG (2026-11-11)

**Nguồn:** 10 ref mới **058–067** (Pinterest, tìm theo "talking head motion graphics", "talking head editing captions", "text behind person", "split screen talking head b-roll", "AI explainer talking head", "podcast clip captions", "youtube shorts editing style", "lower third minimal" + "more like this" của 059 và 058). Xem ~450 thumbnail, ~22 tờ 30 frame, giữ 10 creator khác nhau. Bỏ: before/after của editor (video lồng mockup), caption meme rẻ, tutorial CapCut. **Không tìm thấy creator Việt** cho mảng này trên Pinterest (truy vấn tiếng Việt gần như trống).
Đo bằng kit `hoc-ref-kit.js` trên bản pin 720×1280 (061: 640×1137), quy ra **px @1080 ngang**; khung giờ tính ở 30 fps. Là **khoảng tham khảo**.

### V3.1 Sáu hệ phụ đề (chọn 1 hệ / video, không trộn)
| Hệ | Ref | Cỡ @1080 | Vị trí | Hợp với |
|---|---|---|---|---|
| **1 dòng tích luỹ** 1–3 từ, đủ cụm thì xoá | 058, 062 | 80–100 px grotesk đậm | ngực y 45–50% / dưới cằm 74–77% / màn UI 77% | dạy công cụ, kiến thức nhanh |
| **Cột từng từ** (1 từ / dòng, leading 0.80–0.85, từ cuối ×1.4) | 059 | nối ~45 px, chốt ~65 px | giữa ngực y 50–70%; trên B-roll: cột trái x 10%, từ y 20% | câu quote / mindset |
| **3 tầng so le**: nối nhỏ trên-phải · khoá to giữa · phụ nhỏ dưới-trái | 064 (+ biến thể podcast 3 tầng) | nối 44–48 · khoá ~100 (~60% bề ngang) | y 52–62%, luôn dưới cằm | brand, dịch vụ, ads sang — **mặc định MagentX** |
| **Khối trái nhiều cỡ** trong 1 câu | 065 | 45 / 70 / 130 px | x 8%, y 60–68% (lệch khỏi mặt) | founder, agency, AI |
| **Chữ rải quanh đầu** (zig-zag, 1 từ / vị trí, cắt theo từ) | 063 (+ 010) | ~5% cao, regular; từ khoá bold | khoảng tối quanh đầu, đường đọc Z | phỏng vấn, câu hỏi, testimonial |
| **Phụ đề nhỏ + 1 màu từ khoá** | 060, 067 | 44–50 px đậm | ngực y 60–67% | ý kiến, tutorial — để MG khác làm nhân vật |

**Luật chung rút ra (9/10 ref):**
1. **Vào = "ma → đặc"**: từ mới hiện ở 35–45% opacity (hoặc blur 6 px) rồi 100% trong **2–4 frame**; từ dài tô trắng **trái → phải 4–6 frame** (059, 062). **Không trượt, không scale, không nảy** — 0/10 ref dùng bounce / overshoot cho phụ đề. POP-IN 108% của VIỆT POP chỉ còn hợp hook POP-HERO, không hợp phụ đề chạy suốt.
2. **Ra = cắt** cả cụm khi sang ý (không fade dài).
3. **Từ khoá 1 màu**: mint nhạt #D4EDD1 (064), hổ phách #E09A3E (067), vàng (060); hoặc đổi **cỡ / độ đậm** thay màu (059, 065). Không ref nào dùng >1 màu nhấn.
4. **Vùng chữ**: dải ngực **y 45–67%** là chính; khối trên-trái y 8–30% cho hook (060) / câu hỏi (063). Không ref nào đặt phụ đề trong **20% đáy** (UI TikTok/Reels) — trùng `safe` trong `viet.config.json`.
5. **Nhãn chương serif italic** chồng sát trên từ khoá sans (058) = cặp tạp chí rẻ mà sang.

### V3.2 MG tương tác với người nói — 8 cách + số đo
| Cách | Ref | Số đo |
|---|---|---|
| **Chia đôi UI trên / người dưới** | 058 | UI 62% · ô người 38% bo 2 góc trên 90–110 px · **đầu trồi khỏi mép ô ~10% cao** (matte) |
| **Thẻ xếp dọc kiểu gallery** | 061 | 2 thẻ rộng 50% (x 25–75%), y 8.5–44.5% & 51–87%, khe 6.6%, góc vuông, nền trắng |
| **Thẻ mép mềm trên đen** | 059 | bo ~65 px, feather ~20 px, kích thước đổi theo shot (90×71%, ngang thấp, hẹp dọc) |
| **Footage thu thành thẻ** | 061, 062 | 062: 4 frame → 92% + bo 43 px + bóng (y 15, blur 30, 20%) · 061: 0.6s `IN_OUT` → 55%, bo 0 → 40 px, rồi collage 12 thẻ bung |
| **Thẻ morph thành UI** | 062 | thẻ co bẹp → pill xanh → bong bóng iMessage trong **4 frame** |
| **Vật / icon nổi cạnh đầu** | 060, 065, 063 | icon 3D vào 1.6× → 1 trong **10 frame**, đậu dải trên 10–15% · pill 3D cách **0.5s** · ô logo thả từ mép trên 4–6 frame, **nấp sau đầu** · ảnh xếp tầng mỗi 0.5–0.6s |
| **Chữ / số khổng lồ cùng khung người** | 060, 066 | "1" cao ~25% đè nửa dưới mặt · "$15M" cao ~20%, 75% opacity, tràn mép, trôi −10% bề ngang / 1.5s |
| **Lower third** | 061, 063 | bảng 4 hàng hoa ~30 px tracking +8% (cột x 5/41/50%, hàng cách 5.8%) · "Meet / Tên" + elip bút tự vẽ **8 frame** |

**Chiều sâu trên talking-head = 3 lớp rẻ:** nền footage → MG → **người cắt nền** (058, 065) · hoặc ánh sáng thật sau đầu (067 halo) · hoặc thẻ mép mềm trên đen (059). Không ref nào dùng DOF giả trên mặt người.

### V3.3 Nhịp punch-in (đo bằng bán kính vòng sáng 067 + so khung)
| Kiểu | Số | Ref |
|---|---|---|
| **Bậc thang hook** | 1.0 → **1.35 → 1.6 → 1.9×**, mỗi bậc ~1s, cắt đúng nhịp câu, rồi đổi góc (B-cam) và về wide | 067 |
| **Push-in chậm giữa cắt** | ~**4%/s** liên tục (1.0 → 1.33 trong 8s), về wide ở cắt sau | 067 (060 hook ~5%/s) |
| **Punch nhấn** | ~1.7× trong ~0.4s cho câu chốt | 067 |
| **Punch theo chương** | medium (ô chia đôi) ↔ mặt full ~2× ở đầu mỗi mục | 058 |
| **Punch đúng frame chữ hỏi** | wide → 1.25× tại onset từ đầu | 063 |
| **Punch-out nhường chỗ icon** | −25% trong 4 frame khi icon vào | 060 |
| Nhịp shot TB | 058 2.1s · 059 ~2.5s · 060 1.5s · 062 1.4s · 063 2.0s · 064 2.5s · 066 2.5s · 061 5s · 067 5.2s · 065 6–10s talking + chương MG 3–5s | |
→ Luật: **mỗi lần đổi scale phải có lý do** (câu mới, câu chốt, chữ / icon vào); giữa các cắt cho footage "thở" bằng push-in 3–5%/s thay vì đứng chết (gu Việt 3.3).

### V3.4 Chuyển người nói ↔ cảnh chèn
1. **Cắt cứng** là chủ đạo (cả 10 ref) — mềm nhờ **nền chung** (đen 059, trắng 061/062) hoặc phụ đề neo cùng vị trí qua cắt (058, 064).
2. **Light leak cam ấm 4–6 frame** (060 ×4, 066) · **flash trắng 1 frame** (060, 066).
3. **Vật tiền cảnh quét qua ống kính** (060 tay/camera, 066 màn điện thoại) · **vật thật làm wipe** (061 mép chụp đèn).
4. **Iris thu thành chấm → đường kẻ mọc nhánh** dẫn vào chương MG (065) — DẠNG 1 trong lòng talking-head.
5. **Footage thu thành thẻ → morph / bay đi có nhoè** (061, 062).
6. **Whip blur** giữa 2 nền màu (065 xanh → vàng).

### V3.5 Texture / grade
- Ấm low-key + practical bokeh (059, 063, 067) · nắng tự nhiên mềm (058, 060, 064) · canvas trắng / be sạch (058, 061, 062).
- Texture không đến từ grain mà từ: **bóng lá gobo** trên trang sáng (058), **mép feather** của thẻ (059), macro vật liệu (061 đèn, vải), light leak (060, 066), halo đèn thật (067).
- Mọi ref giữ **màu da thật**; MG chỉ 1 màu nhấn + trắng/đen (khớp luật 2 phía trên).

### V3.6 Ghi chú CapCut-ready — cái gì xuất `.mov` ProRes trong suốt, cái gì làm thẳng trong CapCut
| Việc | Làm ở đâu | Ghi chú |
|---|---|---|
| Punch-in bậc thang, push-in chậm, punch nhấn, punch-out | **CapCut** (cắt + keyframe Scale) | luật cứng 8: không camera move giả trong MG |
| Cắt cứng, flash trắng 1 frame, light leak, whip có sẵn | **CapCut** (solid trắng / overlay Screen) | rẻ, không cần render |
| Thẻ bo mép mềm trên đen (059), 2 thẻ xếp dọc trên trắng (061) | **CapCut** (canvas màu + mask Rectangle round + feather, Position/Scale) | Remotion chỉ khi cần thu thẻ / collage động |
| Phụ đề **ma → đặc**, cột từng từ, 3 tầng, khối trái nhiều cỡ, chữ rải quanh đầu | **Remotion `.mov` premult** (`alpha`) | cần neo theo từ + reveal 2–4 frame; auto caption CapCut chỉ đủ cho hệ "phụ đề nhỏ + 1 màu" |
| Lower third bảng, elip bút tự vẽ, icon / pill 3D, số khổng lồ trôi, ô logo | **Remotion `.mov` premult** | đặt track trên A-roll, Blend Normal, Scale 100% |
| **Lớp sau đầu** (ô logo 065, đầu trồi 058, chữ sau người) | `.mov` premult + **CapCut Remove BG** trên bản A-roll nhân đôi | thứ tự track: A-roll → MG.mov → người cắt nền (mask chỉ phần cần trồi) |
| **Khung có lỗ** (trang UI chia đôi 058, khung thẻ có viền) | **Remotion `.mov` premult có vùng trong suốt** cho ô người | A-roll đặt **dưới** file MG trong CapCut, scale cho mặt vào ô — Việt không phải gửi footage |
| Footage thu thành thẻ / morph pill (062), iris → nhánh → carousel (065), lưới sequencer (066), collage bung (061) | **Remotion MP4 full khung** | cần clip trong `public/footage/` (footage biến hình nên không tách lớp được) |
| End card wordmark (064) | Remotion MP4 hoặc CapCut solid #022A32 + logo | |

### V3.7 Checklist talking-head + MG (soát trước khi đưa Việt)
- [ ] Chọn **1 hệ phụ đề** (V3.1), 1 màu nhấn; phụ đề không vào 20% đáy, không đè mắt–miệng.
- [ ] Từ vào ma → đặc 2–4 frame, không nảy; ra = cắt theo cụm.
- [ ] Mỗi punch-in / punch-out gắn với câu, chữ hoặc icon; giữa cắt có push-in 3–5%/s hoặc lớp MG còn trôi (không frame chết).
- [ ] MG có ít nhất 1 tương tác với người (né đầu, nấp sau đầu, trồi khỏi khung, đậu cạnh đầu) — không dán phẳng giữa khung.
- [ ] Chương MG chen giữa ≤ 5s, vào/ra bằng 1 trong 6 cách V3.4, quay về đúng người nói.
- [ ] Ghi rõ cho Việt: file nào `.mov` (track trên A-roll), file nào MP4 full, chỗ nào cần Remove BG, chỗ nào Việt tự punch-in trong CapCut.

### V3.8 Chọn ref vòng 3 theo việc MagentX
- **Talking-head dịch vụ / brand MagentX:** 064 (phụ đề 3 tầng mint nhạt + #022A32) → mặc định.
- **Dạy công cụ AI (Higgsfield, Kling, Claude):** 058 (chia đôi màn hình) · 060 (icon 3D + macro màn hình) · 065 (chương MG công cụ + clip AI).
- **Testimonial học viên / phỏng vấn:** 061 (lower third bảng Tên // Nghề // Kết quả) · 063 (câu hỏi rải quanh đầu).
- **Mindset / ý kiến / hook không cần MG nặng:** 059 (thẻ trên đen + cột chữ) · 067 (punch-in bậc thang).
- **Kiến thức ngắn sáng:** 062. **Phân tích case / creator:** 066.
