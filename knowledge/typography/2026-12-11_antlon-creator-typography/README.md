---
title: Creator Typography & Text Animation Study — @ant.lon và creator tương đồng
lab: TYPE LAB
date: 2026-12-11
category: typography
software: [Premiere Pro (quan sát trong video nguồn, phiên bản 2026/2027 theo nội dung), After Effects (quan sát trong video nguồn; TYPE LAB chưa dựng thử)]
technique: short-form editorial caption system (word-by-word + serif/sans pairing + text-behind-subject + color-pop + random flicker)
difficulty: intermediate
application: [short-form 9:16, Instagram Reels, YouTube Shorts, creator talking-head, tutorial reels, SaaS promo]
status: approved
evidence_level: L2
---

> **ĐÍNH CHÍNH 2026-12-11 (từ lượt 1–2, Director ghi)** — bản này chưa bị sửa nội dung gốc; đọc kèm:
> - **fps:** CUT LAB đo luồng @ant.lon ở 25 fps (Instagram giữ fps gốc). Mọi số frame trong bài này quy theo 30 fps là SAI; dùng số đã quy đổi lại theo giây @25/@30 trong type-lab\research\2026-12-11_cycle02-type-cards\README.md (vd. flicker randomize 14 → 11 f@25; text flicker 24 → 20 f@25; color-pop "Here's" 3 f@25; caption 1 từ 3–8 f@25).
> - **K-1:** caption không phải "hard cut" — vào gần như cắt, có trạng thái chuyển 2–5 f@25.
> - **K-2:** phụ đề có HAI bậc cỡ (≈2 % và 6–8 % chiều cao khung), không phải một.
> - **Font:** Bebas Neue thiếu 92/178 chữ cái có dấu tiếng Việt (TYPE LAB đo L3) → KHÔNG dùng cho chữ Việt có dấu. Jost cũng thiếu 92/178.
> - **Vùng an toàn trên:** dùng 288 px (hộp an toàn quảng cáo gộp 9:16, L2), không phải ~250 px.

> **DIRECTOR REVIEW — 2026-12-11 — APPROVED (observational study)**
> - Evidence: các mô tả "creator dùng kỹ thuật X" đạt **L1–L2**. Thông số animator/easing/glow ghi "INFERRED" là **L0**. Font chỉ là closest match (**L0**). Chưa có kết quả **L3**: REPLICATE: NOT PERFORMED.
> - Lưu ý về L2: lặp lại nhiều lần trên reel của *cùng một* creator chỉ cho thấy nhất quán trong style của creator đó. Muốn khái quát thành nguyên tắc chung thì cần thêm nguồn độc lập.
> - Không public: frame grab từ Instagram (bản quyền của creator), ảnh cover Envato, script scraping (`notes/tools`). Các file `frames/...` được nhắc tới trong bài chỉ có trong máy local của lab.
> - Điều kiện để lên L3: dựng lại Random Flicker Reveal và Caption System trong AE/Premiere, render để đối chiếu. Phân tích 5 project Envato (Phase 6) sau khi owner tải về.

# R&D 001 — Báo cáo nộp THE DIRECTOR

Chi tiết từng phần nằm trong các file đánh số (xem [00-INDEX.md](00-INDEX.md)). README này là bản submission 9 mục theo LAB STANDARD §4.

**Quy đổi nhãn nội bộ → Evidence level (LAB STANDARD §3):**
| Nhãn trong file 01–10 | Level |
|---|---|
| VERIFIED (trang profile, metadata, thuộc tính Envato, chữ/hex hiển thị) | L1 |
| OBSERVED lặp lại ở ≥2 reel độc lập, hoặc nguồn (tutorial của creator) + frame khớp nhau | L2 |
| OBSERVED ở 1 reel | L1 |
| INFERRED / UNVERIFIED | L0 (chỉ nằm ở "Leads / unverified") |
| TESTED | L3 — **chưa có** |

**Trạng thái pipeline:** DISCOVER ✅ · COLLECT ✅ · ANALYZE ✅ · **REPLICATE: NOT PERFORMED** · DOCUMENT ✅ · REPORT ✅ (file này) · PUBLISH ✅ bởi DIRECTOR (commit 3feb736 — https://github.com/vietml-mgx/AI-EDITING-RND/tree/main/knowledge/typography/2026-12-11_antlon-creator-typography). Không publish: frame Instagram, cover Envato, script trích Envato.

## 1. Research objective
Giải mã hệ typography của creator @ant.lon (Antonio, Official Adobe Partner, founder Fine Cut) trên 3 trục: text layout, typography design, text animation; tìm 5 creator tương đồng; chọn project After Effects trên Envato Elements có kỹ thuật gần nhất để owner tải về, phục vụ phân tích AEP và tái tạo không phụ thuộc template.

## 2. Sources
- Toàn bộ log nguồn (kèm ứng viên bị loại): [sources.md](sources.md).
- **Creator chính:** https://www.instagram.com/ant.lon/ (truy cập 2026-12-11, không đăng nhập) — 12 reel R01–R12, ngày đăng 2025-12-01 → 2026-12-02, thời lượng 16–67s; timecode cụ thể ghi trong [02](02-antlon-style-breakdown.md). https://finecut.io (truy cập 2026-12-11).
- **Creator tương đồng:** @mr.k.videography, @editbymmh, @emax.films, @snipzy.ae, @editlobby (+@suite004) — 10 reel đã xem, link trong [03](03-similar-creators.md).
- **Envato Elements:** 20 item chính + 3 bổ sung, link + thuộc tính trong [07](07-envato-project-collection.md).

## 3. Technical explanation

### Type Breakdown (AGENTS.md §3) — các phần tử chính của @ant.lon
| # | Text element | Font | Color / style | Animator properties | Range selector | Timing | Matte / effects | Level |
|---|---|---|---|---|---|---|---|---|
| 1 | Caption 1 từ (ngực) | unidentified, closest match: Inter Display / SF Pro Display Semibold–Bold | trắng, shadow nhẹ, cap height ≈3–4% chiều cao khung | không thấy animation vào/ra — hard cut | — | 3–9 frame/từ theo âm tiết (@30fps) | — | L2 (R01, R02, R09, R10, R11) |
| 2 | Hero word + từ phụ (nhỏ–lớn–nhỏ) | như #1, hero ≈2.5–4× caption | trắng hoặc màu theo nghĩa (xanh lá/đỏ/xanh) | color-pop: Fill màu → trắng trong 2–3 frame | INFERRED: Fill Color animator, Range 100→0% Hold | 2–6 frame | Glow 1 frame (INFERRED) | L2 (R01 @1.80–2.00s, R09 @0.00–0.13s) |
| 3 | Từ nhấn serif italic | unidentified, closest match: Playfair Display Italic / PP Editorial New Italic / Instrument Serif Italic | trắng hoặc xanh #4900FF | — | — | — | glow khi là title (R09) | L2 (tất cả reel) |
| 4 | Headline sau người (TOP 5, STACK, PRESET, PROJECT, HOOK) | unidentified, closest match: Druk Condensed / Anton (HOOK: display serif condensed) | trắng, chiếm ~90% bề ngang | Scale push chậm (R04) | — | push suốt 2s+ | person matte phía trên + bloom glow | L2 (R02, R04, R06, R10, R11) |
| 5 | Random flicker title ("randomize text flicker") | serif italic + sans | trắng + glow | Opacity 0% | Start 0→100%, Advanced › Randomize Order ON, keyframe Random Seed 0→15 | ≈14 frame ("randomize"), ≈24 frame ("text flicker") | Glow | **L2** (tutorial của creator R09 @4–23s + frame kết quả @1.40–2.62s) |
| 6 | Title stack trượt lên | serif italic / sans / serif italic | gradient xanh–tím → trắng | Position Y + Fill gradient + blur | INFERRED Based On Lines | stagger ≈4 frame/dòng, tổng ≈12 frame | defocus footage nền | L1 (R10 @1.20–1.60s) |
| 7 | List đánh số | serif condensed (tracking âm) | active đỏ, cũ xám + blur | Fill Color wipe trái→phải theo ký tự; mục cũ Blur + Opacity | INFERRED Start 0→100% Based On Characters | wipe 12–27 frame; dịch list ≈20 frame ease-out | — | L1 (R01 @34.6–37.0s) |
| 8 | Số đổi / count-up | sans đậm | đỏ / trắng | blur dissolve; số tăng | — | dissolve ≈6 frame; count ≈15 frame | — | L1 (R01 @10.8–11.2s; R04 @45.5–46.1s) |
| 9 | Text stroke xuyên người | sans đậm | layer trên: Fill off, Stroke Inner | — | — | — | Premiere Object Mask | L1 (tutorial R07) |

**Observed vs inferred:** Cột font, animator/range selector ghi "INFERRED" là suy luận từ frame (L0 cho chính thông số đó). Hàng #5 và #9 là quy trình creator tự trình bày trên UI. Phân tích đầy đủ: [02](02-antlon-style-breakdown.md), [04](04-text-layout-library.md), [05](05-typography-design-library.md), [06](06-text-animation-library.md).

**Phát hiện công cụ (L2):** phần lớn chữ được dựng trong **Premiere Pro** (Essential Graphics, Object Mask, preset Fine Cut — R03, R07, R10, R12), After Effects cho hiệu ứng riêng (R09).

## 4. Evidence
- Frame grab (workspace): `frames/` — 12 contact sheet @ant.lon (1 frame/s), 12 dense strip (0.067–0.3s/frame), 13 contact sheet creator tương đồng. Tên file = ID reel.
- Hex màu đọc trên màn hình: **#000057, #5938D2, #4900FF** (R10 @30s) — L1.
- Thuộc tính Envato + ảnh cover: Download Vault `<DOWNLOAD-VAULT>\01_TYPE-LAB\2026-12-11_antlon-creator-typography\` (07_docs-refs, 04_frames), xem [assets-manifest.md](assets-manifest.md).
- Phương pháp đo: seek video element, vẽ canvas; sai số ±1 frame; nguồn là stream 720p (một số reel trình phát nhận 960×720).

## 5. Reproduction instructions
Recipe chi tiết: [recipes/random-flicker-reveal.md](recipes/random-flicker-reveal.md), [recipes/antlon-caption-system.md](recipes/antlon-caption-system.md), và 15 kỹ thuật trong [06](06-text-animation-library.md).
Tóm tắt Random Flicker (theo tutorial R09, L2):
1. Text layer → Animate › Opacity.
2. Animator 1: Opacity = 0%.
3. Range Selector 1: keyframe Start 0% (f0) → 100% (f14).
4. Range Selector › Advanced: Randomize Order = On.
5. Keyframe Random Seed 0 (f0) → 15 (f14).
6. Thêm Glow (INFERRED, giá trị chưa đo).

**REPLICATE: NOT PERFORMED** — chưa có After Effects chạy được trong phiên agent (không có GUI); cần owner hoặc máy có AE để dựng thử và render đối chiếu.

## 6. Software & plugin requirements
| Thành phần | Loại |
|---|---|
| After Effects CC (text animator, Roto Brush, Glow, Camera Lens Blur) | trả phí (Adobe) |
| Premiere Pro 2026+ (Essential Graphics, Object Mask) | trả phí (Adobe) |
| Font thay thế: Inter, Instrument Serif, Playfair Display, Anton, Bebas Neue | miễn phí (Google Fonts / OFL) |
| 20 template Envato trong [07](07-envato-project-collection.md) | Envato-licensed; tất cả "Required Plugin: None required" (L1) |
| Fine Cut Ultimate Signature Pack (gói của creator) | trả phí, $97 hiển thị trên finecut.io (L1) — không mua |

## 7. Practical applications
**Nên dùng:** talking-head 9:16 có lời nói dày đặc; tutorial ngắn; promo SaaS/creator; hook 0–2s (oversized + color-pop); CTA cuối (headline sau người).
**Không nên:** video cảm xúc chậm/điện ảnh (caption 1 từ làm vụn câu); footage nền sáng không thể tối đi (caption trắng mất tương phản); khi roto chủ thể kém (behind-subject lộ viền); nội dung nhiều thuật ngữ dài cần đọc trọn câu.

## 8. Limitations & unresolved questions
- Instagram xem không đăng nhập: chỉ 12 reel trên lưới; stream nén 720p → glow/blur khó đo chính xác.
- **Font chưa xác định** (mọi tên font là closest match, L0).
- Giá trị easing/glow/blur là ước lượng từ frame; chưa có project gốc.
- Web search chưa cấu hình → chưa quét YouTube/Behance/TikTok/X cho Phase 2.
- Browser tool bị chặn điều hướng giữa phiên → chưa xem preview video Envato; độ tương đồng template là L0.
- Gói Envato có chứa .aep hay không: L0 cho đến khi tải.
- Phase 6 (phân tích AEP/AEPX) chưa làm — chờ owner tải 5 project vào `<DOWNLOAD-VAULT>\01_TYPE-LAB\2026-12-11_antlon-creator-typography\02_projects\`.

### Leads / unverified (L0)
- @arsacre5 (được @snipzy.ae credit) có thể là nguồn phong cách SaaS — chưa mở profile.
- "Stutter look" (R10) có thể là Posterize Time — chưa xác minh.
- Preset trong bin "Fine Cut – Ultimate Signature Pack" (SLIDE UP IN / SLIDE DOWN OUT…) — đọc được một phần.

## 9. Handoffs (qua DIRECTOR)
- **CUT LAB:** nhịp cắt hook "8-3-3-4-5 frame rồi 1 clip dài" (R02, caption của creator — L1) và format POV quay màn hình (R03, R06, R12).
- **SOUND LAB:** quan hệ SFX ↔ chữ hiện (Fine Cut bán "sound effect stacks") — chưa phân tích âm thanh.
- **MOTION LAB:** wipe thanh trắng nghiêng (R10), mockup điện thoại 3D (R08), logo light sweep (R05).
- **PIPELINE ENGINEER:** (a) caption word-by-word tự động từ transcript/SRT (đối chiếu template FXDNZ); (b) script trích frame từ video web bằng canvas → `notes/tools/`; (c) parser AEP/AEPX cho Phase 6; (d) cấu hình web search cho các lab.
- **RADAR:** theo dõi @ant.lon và 5 creator tương đồng cho reel mới.
