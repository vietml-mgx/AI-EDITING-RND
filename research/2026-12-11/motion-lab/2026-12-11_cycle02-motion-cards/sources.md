# sources.md — MOTION LAB lượt 2 (2026-12-11)

Ngày truy cập mọi URL: **2026-12-11**. Mức: L1 = 1 nguồn; L2 = ≥ 2 nguồn độc lập khớp hoặc nguồn + đo/đọc file. Bản text các trang đọc ở lượt này: `notes/web_batch1.md`, `notes/web_batch2.md`, `notes/web_batch3_autozoom.md`. Nguồn lượt 1 (339 dòng) vẫn ở `../2026-12-11_cycle01-keyframe-taste/sources.md`.

## A. Đo/đọc trực tiếp của lab (lượt này)
| # | Đối tượng | Cách | Kết quả chính | Mức |
|---|---|---|---|---|
| A1 | `09_PRESETS\02_Premiere-Pro\Zoom Transition - Transition - Mixkit 131\extracted\mixkit-131.prproj` | gzip → XML 114 MB, regex `<Keyframes>` | key Scale/Lens Distortion/Brightness (notes/template-structure-report.md §2) | L2 |
| A2 | `...\Zoom Bounce - Transition - Mixkit 209\extracted\mixkit-209.prproj` | như trên | key nảy 230/194/203/199/200 | L2 |
| A3 | `mixkit-209-preview.mp4`, `mixkit-131-preview.mp4` | ffmpeg Topaz 8.1, `-c:v h264_cuvid`, tblend+signalstats; tile 6×6 | năng lượng theo frame (notes/energy_*.txt), contact sheet frames/ | L2 (đo proxy) |
| A4 | 5 file .aep Mixkit 578/579/600/608/609 | đọc byte ISO-8859-1, regex match name / chuỗi | tên hiệu ứng, Ease and Wizz inExpo, Card Wipe, CC Glass (notes/aep_strings_*.txt) | L1 (chỉ cấu trúc) |
| A5 | `Swipe Transition.drp` (746) | ZipFile → project.xml | FPS 24; timeline trong FieldsBlob không đọc được | L1 |

## B. Web (mới ở lượt 2)
| # | URL | Tiêu đề / tác giả | Ngày đăng | Dùng cho | Mức |
|---|---|---|---|---|---|
| B1 | https://launchscene.app/benchmarks | Launchscene: 11 066 launch video | dữ liệu 2026-12-10 | median 66 s, 25 scene, 2 s/scene, 13 cut/phút (PySceneDetect, ~90 % chính xác), kinetic type 82 %, 3D mockup 63 %, UI zoom 53 %, cursor demo 52 %, morph 43 %, masking 40 %, parallax 36 %, 120 BPM | L1 (bộ dữ liệu máy đo) |
| B2 | https://launchscene.app/motion-design-launch-video-examples | Launchscene: 2 611 launch thuần motion design | 2026-12-10 | median 47 s, 19 scene; kinetic type 89 %, 3D mockup 71 %, UI zoom 56 % | L1 |
| B3 | https://cutsheet.studio/insights/pacing | Cutsheet: pacing 64 phim | dữ liệu 2026-12-04 | 88,1 s, 26 shot × 3,2 s, 17,9 cut/phút, hook 2,3 s, product 7,7 s, logo 30,6 s, 51/59 kết bằng card giữ 4,2 s; cắt theo hành động không theo phách (47 % vs 45 % ngẫu nhiên) | L1 |
| B4 | https://cutsheet.studio/insights/50-launch-films | Cutsheet: 64 phim, 1 603 shot | 2026-12-04 | phim AI: hook 4,8 s vs 1,8 s; screen-led median 51,5 s | L1 |
| B5 | https://cutsheet.studio/launch-videos/linear-releases-launch-video-2026 | Cutsheet: Linear Releases | phim 2026-04 | 7 shot/30 s, 12 cut/phút, shot TB 4,3 s, palette #050505–#3a3a3a, DOF nông 65 %, logo 26,5 s | L1 (khớp Diffs → L2 cho "trôi chậm + cắt cứng") |
| B6 | https://impractical.ai/launch-videos/linear-linear-releases | Impractical: Linear Releases (12 frame mẫu) | review 11/11 | panel nghiêng, đường hội tụ | L1 |
| B7 | https://cutsheet.studio/remotion-templates | Cutsheet: beat list JSON (fps 30, from, durationInFrames, easing) | — | mẫu schema shot cho AI agent | L1 |
| B8 | https://60fps.design/llms.txt | 60fps: thư viện 2 150 shot UI, MCP trả "motion anatomy + timing" | — | lead công cụ (trả phí: MCP $29/tháng) | L1 |
| B9 | https://60fps.design/glossary | 60fps glossary 85 thuật ngữ | 2026-12-09 | từ vựng (morph, grow, fade…) — không có số | L1 |
| B10 | https://www.arsacre.com/ , https://www.arsacre.com/launch-videos | Arsacre (Ali) — lead @arsacre5 | trang 2026-12-09 | dịch vụ SaaS/launch 2D/3D; triết lý "bỏ thao tác cơ bản, tập trung hình ảnh đậm" | L1 |
| B11 | https://www.arsacreacademy.com/ | Arsacre Academy | 2026-07-01 | 80 % AE / 20 % Blender; "flat to filmic" compositing; khoá trả phí | L1 |
| B12 | https://www.instagram.com/arsacre5 | IG @arsacre5 (snippet tìm kiếm: 28,3K follower) | — | chưa mở reel | L0 |
| B13 | https://trydemotion.com/blog/after-effects-advanced-techniques | DEmotion (Harsh Kapoor): Apple-style animations in AE | 2026-04-24, cập nhật 2026-12-04 | morph 12 fr; con 80/180/300/420 ms; text offset 20 px; Box Blur 15–20 px; nền #F5F5F7; bo 24–32 px | L1 |
| B14 | https://videly.io/blog/motion-graphics-examples | Videly: 9 kỹ thuật SaaS | 2026-10-01 | 1 tiêu điểm; wide ~1 s trước zoom; cursor cong, tới trước click; lỗi zoom mọi beat | L1 |
| B15 | https://wangruofeng007.com/blog/2026-09/recordly-auto-zoom-cursor-telemetry/ | Phân tích mã Recordly (AGPL-3.0) | 2026-09-30 | 33 ms; dwell 450–2600 ms; cụm ≤ 2500 ms; đệm 500 ms; tilt ≤ 10° | L1 |
| B16 | https://github.com/pythonlearner1025/Screen-Studio-Effects | README (không license — không tải code) | — | lò xo focused/smooth/default/snappy/drag; vùng an toàn 70 %; lookahead 1 s | L1 |
| B17 | https://getdolly.app/blog/auto-zoom-explained | Dolly | 2026-10 | ~2× mặc định; cursor vẽ lại; quay màn không có shutter → cần blur; 9:16 cắt vùng | L1 |
| B18 | https://cubix.design/resources/how-does-screen-studio-auto-zoom-work | Cubix | — | quay full 4K + metadata, camera ảo | L1 |
| B19 | https://screen.studio/guide/auto-zoom | Screen Studio guide | — | auto zoom theo click; không click → không zoom | L1 |

## C. Web (đã có ở lượt 1, dùng lại trong thẻ)
- https://carbondesignsystem.com/elements/motion/overview/ (cột After Effects) · https://github.com/material-components/material-web/blob/main/tokens/versions/latest/sass/_md-sys-motion.scss · https://raw.githubusercontent.com/microsoft/fluentui/master/packages/tokens/src/global/curves.ts · https://raw.githubusercontent.com/microsoft/fluentui/master/packages/tokens/src/global/durations.ts · https://learn.microsoft.com/en-us/windows/apps/design/motion/timing-and-easing · https://www.nngroup.com/articles/animation-duration/ · https://github.com/emilkowalski/skills/blob/main/skills/review-animations/STANDARDS.md · https://brainy.ink/paper/spring-animation-bounce · https://developer.apple.com/videos/play/wwdc2023/10158 · https://developer.apple.com/videos/play/wwdc2025/219 · https://developer.apple.com/design/human-interface-guidelines/motion · https://github.com/wilsonwu-ai/apple-demo-video · https://tenzen.studio/blog/smooth-zoom-pan-screen-recording · https://zoomcap.live/blog/how-to-zoom-in-on-a-screen-recording · https://screen.studio/guide/animations · https://cutsheet.studio/launch-videos/linear-diffs-launch-video-2026 · https://impractical.ai/launch-videos/linear-pulse · https://www.frame24.app/blog/how-linear-makes-launch-videos · https://dreamchaser.me/post.php?slug=saas-ui-animation-after-effects · https://trydemotion.com/blog/cursor-click-animation-after-effects · https://www.toolsformotion.com/liquid-glass · https://helpx.adobe.com/after-effects/desktop/animate-in-after-effects/speed-between-keyframes/speed.html
- Template: https://mixkit.co/free-premiere-pro-templates/zoom-transition-131/ · https://mixkit.co/free-premiere-pro-templates/zoom-bounce-transition-209/ · https://mixkit.co/free-after-effects-templates/zoom-in-and-up-578/ · https://mixkit.co/free-after-effects-templates/simple-swipe-transition-579/ · https://mixkit.co/free-after-effects-templates/upwards-swipe-transition-with-motion-blur-600/ · https://mixkit.co/free-after-effects-templates/liquid-shape-transition-608/ · https://mixkit.co/free-after-effects-templates/grid-grow-transition-609/ · https://mixkit.co/free-davinci-resolve-templates/motion-blur-swipe-transition-746/

## D. Ghi chú owner (chỉ đọc, L1)
- D:/claude/03_memory/CLAUDE-CODE-viet-motion/keyframe-gu-viet.md · D:/claude/05_kho-ref/_KIEN-THUC-gu-viet-chieu-sau-mem.md · D:/claude/05_kho-ref/_GU-MG-SAAS.md · D:/claude/01_luat/viet-motion/CLAUDE.md · D:/EDITOR-THOIDAIMOI/02_KIEN-THUC/HIEU4_uiux-motion-digest.md · D:/EDITOR-THOIDAIMOI/…/dung-mg-ae/SKILL.md, references/keyframe-easing.md, references/qc.md (đường dẫn đầy đủ ở recipes/01 lượt 1).
- RADAR: C:/Users/V2-M4/RND-EDITING/radar/research/2026-12-11_cycle01-creator-watchlist/README.md (tín hiệu 2, 73 điểm) và watchlist.md.

## E. Mẫu chuyển động lặp lại rút từ kho launch (deepen C) — có số
1. **Kỹ thuật phổ biến** (Launchscene, 11 066 phim, máy gắn nhãn): kinetic type 82 % › 3D mockup 63 % › UI zoom 53 % › cursor demo 52 % › morph 43 % › masking 40 % › parallax 36 % › particles 31 %. Phim thuần motion design (2 611): 89 / 71 / 56 %. → UI zoom + cursor là "ngữ pháp mặc định" của launch SaaS. L1.
2. **Nhịp cắt**: 13 cut/phút (máy, 11 066 phim) vs 17,9 (người chấm, 64 phim); Linear 12. Screen-led median 51,5 s. L1.
3. **Cấu trúc**: hook 2,3 s, sản phẩm 7,7 s, logo ~30 s, 51/59 kết bằng card giữ 4,2 s, CTA ở 89 % thời lượng. L1.
4. **Cắt theo hành động, không theo phách**: 47 % cut trong ±120 ms phách so với 45 % ngẫu nhiên (59 phim có nhạc). → AI không nên ép cắt vào phách mặc định. L1 → handoff CUT LAB.
5. **Linear**: 1 cú camera/shot, cắt cứng, DOF nông, xám + 1 màu, logo ở 85–90 % thời lượng (2 phim). L2.
