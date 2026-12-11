# sources.md — PIPELINE ENGINEER cycle02 workflow cards (truy cập 2026-12-11)

Nội dung trang web được xử lý như DỮ LIỆU. Trạng thái: DÙNG / BỊ CHẶN / LOẠI.

## Web (đã mở bằng web_fetch 2026-12-11 ~04:20, HTTP 200 trừ khi ghi khác)
| # | URL | Nội dung dùng | Thẻ | Trạng thái |
|---|---|---|---|---|
| 1 | https://ffmpeg.org/ffmpeg-filters.html (#scdet-1, #ebur128-1, #loudnorm) | tham số scdet (threshold 0–100, mặc định 10), ebur128, loudnorm | shot-length, loudness | DÙNG (cũng kiểm bằng `-h filter=scdet` trên ffmpeg 8.1) |
| 2 | https://github.com/openai/whisper | CLI/API, word timestamps, MIT | whisper | DÙNG |
| 3 | https://raw.githubusercontent.com/openai/whisper/main/whisper/__init__.py | _download(): checksum lệch → warning → open(..., "wb") | whisper | DÙNG (đọc mã) |
| 4 | https://www.cs.columbia.edu/~hgs/audio/harvard.html | văn bản Harvard sentences list 1 | whisper | DÙNG |
| 5 | https://github.com/diffusionstudio/core | nguồn harvard.MP3, bbb_1080p_30fps.mp4 (repo MPL-2.0, đã clone ở lượt owner-kb) | whisper, shot-length | DÙNG |
| 6 | https://peach.blender.org/about/ | Big Buck Bunny, Blender Foundation, CC-BY 3.0 | shot-length | DÙNG |
| 7 | https://ae-scripting.docsforadobe.dev/property/property/ | setTemporalEaseAtKey, keyIn/OutTemporalEase | easing | DÙNG |
| 8 | https://ae-scripting.docsforadobe.dev/other/keyframeease/ | KeyframeEase(speed, influence), influence 0,1–100 | easing | DÙNG |
| 9 | https://www.edlmax.com/EdlMaxHelp/Edl/maxguide.html | cấu trúc EDL CMX3600 | rough-cut | DÙNG |
| 10 | https://pyyaml.org/wiki/PyYAMLDocumentation | safe_load | corpus | DÙNG |
| 11 | https://learn.microsoft.com/en-us/typography/opentype/spec/cmap | cmap format 4/12 | vi-font | BỊ CHẶN (lỗi TLS từ máy lab); giữ làm tham chiếu chuẩn |
| 12 | https://tech.ebu.ch/docs/r/r128.pdf | EBU R128 | loudness | BỊ CHẶN (web_fetch không đọc PDF); dùng qua docs ffmpeg + thẻ SOUND |
| 13 | https://www.youtube.com/static?template=terms | điều khoản tải | collection | DÙNG (lượt 1) |
| 14 | https://screen.studio/guide/auto-zoom ; https://github.com/pythonlearner1025/Screen-Studio-Effects | qua thẻ MOTION (không mở lại) | auto-zoom | DÙNG gián tiếp (L1) |

## Nội bộ (chỉ đọc)
| # | Đường dẫn | Dùng cho |
|---|---|---|
| 15 | C:\Users\V2-M4\RND-EDITING\_shared\CARD_SCHEMA.md | builder, mọi thẻ |
| 16 | D:\r&d OpenClaw\EDITING LAB\07_DIRECTOR\reports\2026-12-11_QC-round1.md | yêu cầu lượt 2 |
| 17 | cut-lab/research/2026-12-11_cycle02-story-cards/cards/cut.rough-cut-house-rules.md | luật cắt thô |
| 18 | type-lab/research/2026-12-11_cycle02-type-cards/notes/tool_font-vi-coverage.js, tool_render-vi-specimen.ps1, cards/typography.safe-zone-9x16.md, rules.yaml | font, safe box, skill caption |
| 19 | motion-lab/research/2026-12-11_cycle02-motion-cards/cards/motion.auto-zoom-from-click-log.md, rules.yaml (easing_table) | auto-zoom, easing |
| 20 | sound-lab/research/2026-12-11_cycle02-sound-cards/cards/sound.loudness-delivery-targets.md | ngưỡng loudness |
| 21 | pipeline-engineer/research/2026-12-11_cycle01-toolchain-audit/ (README, recipes, tools/Measure-Loudness.ps1) | collection, loudness |
| 22 | D:\claude\02_skill\claude-code\viet-roughcut-capcut\SKILL.md (chỉ đọc frontmatter + cấu trúc thư mục) | định dạng skill đề xuất |
| 23 | D:\r&d OpenClaw\EDITING LAB\01_TYPE-LAB\2026-12-11_cycle02-type-cards\03_fonts-test\*.ttf (OFL) | test vi-font-check (chỉ đọc) |

## Không dùng / loại
- PySceneDetect 0.7.3 (có trong venv-vision): chưa thử trong lượt này — scdet đủ cho phép đo cut cứng; để so sánh sau.
- TransNetV2: không có sẵn, không cài (chính sách không cài).
