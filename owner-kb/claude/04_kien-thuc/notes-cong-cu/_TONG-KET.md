# Tổng kết đêm 2026-11-10 → 11 · học repo + video motion cho MagentX

## 1. Bảng repo (11 repo trong video "10 GitHub Repos…" + repo nhắc trong 8 video liên quan)
| Repo | Làm được gì | Dùng cho MagentX khi nào | Kết luận | Demo |
|---|---|---|---|---|
| lemomo-ai/lemo-opuscar (MIT) | 66 style phim/motion có STYLE.md + mã demo | chọn look nhanh theo brief; 10 style ★ hợp MagentX (dark-keynote, glass-product, hologram-hud hue 190 = nền MagentX, swiss tối, caption-news 9:16…) | **GIỮ** làm kho công thức (đã chắt vào notes A + skill); không cài plugin | 06 keynote |
| mrdoob/three.js (MIT) | 3D trên web | đã có trong xưởng (0.187) | **ĐÃ CÓ** | 02, 04 |
| patch-gg/pixelfx (MIT) | 244 hiệu ứng pixel art (nổ, thời tiết, phép, UI, chuyển cảnh) | hook retro/gaming, explainer vui, chuyển cảnh pixel | **GIỮ** (vendor lõi + vài effect vào xưởng thử) | 05 arcade |
| ahujasid/mcp-for-blender (MIT) | Claude điều khiển Blender | logo/sản phẩm 3D thật, cảnh 3D phức tạp | **ĐÃ CÀI** Blender 5.3 portable + MCP (telemetry tắt, safe mode) | 01 X thương hiệu |
| yihui-dev/awesome-opus5-5-videos (MIT) | 703 prompt video | tham khảo cấu trúc prompt | **HỌC** pattern (notes A mục 4) | — |
| joeseesun/opus-video-prompts (không LICENSE) | 18 prompt + 9 "tech route" | chỉ học pattern | **HỌC**, không chép | — |
| JohnHeibel/ClaudeAnimationBase (MIT) | hệ nhân vật vẽ tay: 5 view, 31 cảm xúc, acting | explainer có nhân vật/mascot | **HỌC** hệ diễn xuất; KHÔNG dùng mascot Clawd | 08 bot |
| pmndrs/react-three-rapier (MIT) | vật lý cho R3F | — | **KHÔNG dùng để render** (không deterministic); thay bằng bake `@dimforge/rapier3d-compat` | 02 X phá tường |
| pmndrs/react-postprocessing (MIT) | glow/bloom, DOF, vignette… | chiều sâu + ánh sáng thật cho cảnh 3D | **DÙNG ĐƯỢC** sau khi sửa lỗi khung trắng (`PostFxSync`); tránh `<Noise>`/Glitch (random) | 04, 02 |
| librosa/librosa (ISC) | phân tích nhạc | cắt theo beat, chuyển động theo âm lượng | **ĐÃ CÀI** (Python portable) + script `nhip.py` | 03 nhịp thật |
| Vincentwei1021/video-shotcraft (Apache-2.0) | 124 công thức promo/launch + luật nhịp | ads khoá học, promo app/dịch vụ, testimonial | **GIỮ** làm kho công thức (13 ★ beat-by-beat ở notes B) | 07 promo |
| heygen-com/hyperframes (Apache-2.0) | khung HTML+GSAP → video (cùng kiểu Remotion), 457 template, bộ luật agent có số liệu | — | **HỌC LUẬT, KHÔNG CÀI** (xưởng đã có đủ; repo có telemetry bật mặc định + hook Claude riêng). 36 mục đáng port: notes E mục 4 | — |
| diffusionstudio/core (MPL-2.0) | engine video trong trình duyệt | — | **BỎ** (chỉ MP4 không alpha, render miễn phí có watermark, API đổi liên tục) | — |
| kumoproductions/mcp-aftereffects (MIT) | Claude điều khiển After Effects (11 tool) | chỉ khi MagentX có AE 2024–2026 | **BỎ** nếu không dùng AE; có AE thì cài khoá chặt (notes E) | — |

## 2. Demo (G:\Duc Viet\setup\CLAUDE\xuong-thu\xuat\, 9:16, màu MagentX)
| File | Kỹ thuật | Dài |
|---|---|---|
| demo_01_blender_x-thuong-hieu_9x16.mp4 | Blender 5.3: chữ X thương hiệu 3 mảnh bay vào ráp, phông cong liền, vệt sáng quét | 5 s |
| demo_02_vat-ly_x-pha-tuong_9x16.mp4 | vật lý thật (Rapier bake) + bloom: X lao xuyên tường khối, logo | 8 s |
| demo_03_librosa_nhip-that_9x16.mp4 | librosa: X nhún theo kick, vòng vạch lịch sử năng lượng, đổi nền theo ô nhịp (có nhạc MV) | 8.3 s |
| demo_04_postfx_anh-sang-that_9x16.mp4 | bloom + rack focus DOF + vignette + grain theo frame | 7 s |
| demo_05_pixelfx_arcade_9x16.mp4 | pixel art: aurora, implosion, plasma, X pixel khối đùn, chữ pixel có dấu | 6 s |
| demo_06_opuscar_keynote-magentx_9x16.mp4 | style Dark Tech Keynote: light reveal, gõ prompt, số scramble khoá | 8 s |
| demo_07_shotcraft_promo-aimm_9x16.mp4 | ShotCraft ★1+★2+★4+★13 với **element thật khoá AI MEDIA MASTERY** (`G:\Duc Viet\MagentX\Typo`): bumper (anh Hiếu → team → học viên), logo thật zoom từ "AI MEDIA", lộ trình 4 cấp độ LV1–LV4, lockup logo cầu vồng + CTA. (Bản cũ chữ tự gõ `promo-mastery` bỏ) | 10 s |
| demo_08_nhan-vat_bot-don-viec_9x16.mp4 | hệ diễn xuất nhân vật (take, squint, jump, emote, reads) | 10 s |
| + xưởng chính `xuat\08_magentx-mv_9x16_v2.mp4` | MV MagentX thay chữ X tự chế bằng X thương hiệu chuẩn (bản cũ giữ nguyên) | 51.6 s |

**Đã up lên Drive** (thư mục "magentX motion": drive.google.com/drive/folders/1PnXhwFxIgXyXwVD2XosltxCj52mhWBVv — link Việt gửi có ký tự "ó", đúng là "os"): 8 demo + `08_magentx-mv_9x16_v2_xem-dien-thoai.mp4` (bản MV 720×1280, 8.5 MB để xem điện thoại; bản gốc 1080×1920 63 MB ở `xuat\`). Bản copy để up: `xuat\demo-dem-2026-11-11\` của xưởng chính.

## 3. Đã cài (tất cả trong G:\Duc Viet\setup\CLAUDE — xem README.md)
uv 0.13.7 · Python 3.12.16 portable (librosa, opencv-headless, mcp-for-blender) · Blender 5.3.0 portable (+ addon MCP trong `portable\`) · xưởng thử + gói npm (postprocessing, rapier) · repo đọc · cache. Ổ G còn ~38 GB (ngưỡng 25 GB).
Ghi ra ngoài thư mục (không phải phần mềm): `G:\Duc Viet\CLAUDE CODE\viet-motion\.mcp.json` (đăng ký Blender MCP), skill viet-motion (`SKILL.md` mục 3f + file `mo-rong-2026-11.md`), bộ nhớ Claude, xưởng chính: `src\motion\BrandXSvg.tsx`, `public\brand\magentx-x.poly.json`, `src\mv\MvMagentX.tsx` (đổi X), refs 035–038 + L17.

## 4. Cần Việt quyết
1. Đưa gói `@react-three/postprocessing` + `postprocessing` + `@dimforge/rapier3d-compat` (và các component `postfx.tsx`, `physics.ts`, `brandX.ts`, vendor pixelfx) từ xưởng thử sang **xưởng chính**? (hiện chỉ có ở xưởng thử)
2. Mascot MagentX gốc (notes B mục 3.8 đề xuất "X" có mắt) — có muốn làm không? Demo 08 chỉ là bot trung tính để minh hoạ kỹ thuật.
3. Bật Blender MCP: lần tới mở Claude Code trong `viet-motion`, Claude Code sẽ hỏi có cho server "blender" chạy không → chọn cho phép; mở `tools\blender\blender.exe` trước.
4. Câu hỏi từ notes D mục 4.7: vòng "contact sheet + chấm điểm ≥ 8" bắt buộc trước render full? · thư viện SFX riêng? · font tiếng Việt chính thức (display + phụ)?
5. Mục gác lại: `_GAC-LAI.md`.
