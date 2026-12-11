# Hướng dẫn cài bộ não sang máy / tài khoản Claude khác

Cài theo thứ tự. Việt không cần đọc code — đưa file này cho Claude ở máy mới và bảo "cài theo HUONG-DAN-CAI.md", Claude tự làm, chỉ hỏi Việt những gì cần quyết.

> Luật của Việt vẫn giữ ở máy mới: cài phần mềm phải hỏi trước, chỉ cài trong một thư mục riêng; không xuất file khi chưa hỏi; project CapCut chỉ đọc trừ khi gọi skill dựng.

## Bước 0 — Chọn đường dẫn ở máy mới
Ghi lại 5 đường dẫn, Claude sẽ thay vào các chỗ đánh dấu ở [BAN-DO-DUONG-DAN.md](BAN-DO-DUONG-DAN.md) mục 3:
1. `<KHO_DRAFT>` — thư mục lưu draft CapCut (CapCut → Cài đặt → Vị trí lưu draft)
2. `<PRESET>` — thư mục My Preset của CapCut (có thể trỏ vào `07_asset/preset-capcut`)
3. `<LAM_VIEC>` — thư mục làm việc của Claude Code (máy cũ: `G:\Duc Viet\CLAUDE CODE`)
4. `<SETUP>` — thư mục cài công cụ (máy cũ: `G:\Duc Viet\setup\CLAUDE`)
5. `<MAGENTX>` — thư mục dự án / asset MagentX

## Bước 1 — Skill Claude Code
| Skill | Chép vào | Gọi bằng |
|---|---|---|
| [viet-moi-lung](02_skill/claude-code/viet-moi-lung/SKILL.md) | `%USERPROFILE%\.claude\skills\viet-moi-lung\` (dùng ở mọi dự án) | `/viet-moi-lung` |
| [viet-typo-capcut](02_skill/claude-code/viet-typo-capcut/SKILL.md) | `<LAM_VIEC>\.claude\skills\` | `/viet-typo-capcut <project>` |
| [viet-roughcut-capcut](02_skill/claude-code/viet-roughcut-capcut/SKILL.md) | `<LAM_VIEC>\.claude\skills\` | `/viet-roughcut-capcut <project>` |
| [testi-byviet](02_skill/claude-code/testi-byviet/SKILL.md) | `<LAM_VIEC>\.claude\skills\` | `/testi-byviet <project>` |
| [remotion-*](02_skill/remotion) (13 skill bên thứ 3) | `<xưởng viet-motion>\.claude\skills\` — hoặc cài mới: `npx skills add remotion-dev/skills` | `/remotion-best-practices` |

Sau khi chép: sửa 3 đường dẫn cứng trong script (bảng 3 của bản đồ đường dẫn).

## Bước 2 — Skill claude.ai (13 skill Việt tải lên)
Ở [02_skill/claude-ai/](02_skill/claude-ai): director-byviet, multi-angle-byviet, color-grade-byviet, suno-prompting-byviet, higgsfield-acting-skill, higgsfield-fight-scene, higgsfield-prompt-engine, higgsfield-timed-prompts, cinematic-ai-video-prompting, character-sheet-prompt, shotlist-builder, anamorphic-look, kinetic-captions.
- Tài khoản claude.ai khác: nén từng thư mục skill thành .zip rồi tải lên ở mục Skills trong cài đặt claude.ai. `color-grade-byviet` và `director-byviet` có sẵn file `.skill` gốc ở [_goc-file-skill](02_skill/claude-ai/_goc-file-skill).
- Cùng tài khoản: skill tự đồng bộ, không cần làm gì.

## Bước 3 — Memory
Claude Code đọc memory ở `%USERPROFILE%\.claude\projects\<tên mã hoá>\memory\`. Tên mã hoá = đường dẫn thư mục làm việc, thay `:` `\` và dấu cách bằng `-` (vd `G:\Duc Viet\CLAUDE CODE` → `G--Duc-Viet-CLAUDE-CODE`).
| Bộ memory | Chép vào memory của thư mục |
|---|---|
| [03_memory/CLAUDE-CODE](03_memory/CLAUDE-CODE/MEMORY.md) (15 file — CapCut) | `<LAM_VIEC>` |
| [03_memory/CLAUDE-CODE-viet-motion](03_memory/CLAUDE-CODE-viet-motion/MEMORY.md) (32 file — motion, dự án) | `<LAM_VIEC>\viet-motion` |
| [03_memory/CLAUDE-CONTENT](03_memory/CLAUDE-CONTENT/MEMORY.md) (2 file — content) | thư mục làm content |

Nếu dùng đường dẫn khác máy cũ, nhờ Claude rà các file memory và thay đường dẫn theo bản đồ.

## Bước 4 — Luật (CLAUDE.md) và quyền
- `<LAM_VIEC>\CLAUDE.md` ← [01_luat/CLAUDE-CODE/CLAUDE.md](01_luat/CLAUDE-CODE/CLAUDE.md) (luật CapCut chỉ đọc, giai đoạn học / dựng typo). Sửa đường dẫn kho draft + preset.
- Xưởng viet-motion: [01_luat/viet-motion/CLAUDE.md](01_luat/viet-motion/CLAUDE.md) + `viet.config.json`.
- Quyền Claude Code: tham khảo [01_luat/CLAUDE-CODE/.claude/settings.json](01_luat/CLAUDE-CODE/.claude/settings.json) và [settings.new.json](01_luat/CLAUDE-CODE/work/settings.new.json) (chặn ghi thư viện preset, mở ghi kho draft cho skill dựng) — đường dẫn bên trong là của máy cũ, phải sửa.
- Hoặc dùng luôn [CLAUDE.md](CLAUDE.md) ở gốc bộ não (luật chung, không gắn ổ đĩa).

## Bước 5 — Kết nối (MCP / connector)
- **Blender MCP**: [01_luat/viet-motion-ngoai/.mcp.json](01_luat/viet-motion-ngoai/.mcp.json) — cần Python + gói `mcp-for-blender` 2.2.7 (module `blender_mcp`), Blender mở addon cổng 9876; giữ `DISABLE_TELEMETRY=true`, `BLENDER_MCP_SAFE_MODE=1`.
- **Higgsfield** (gen ảnh/video): custom connector `https://mcp.higgsfield.ai/mcp` trên claude.ai. Luật: mọi lần gen phải báo model, prompt, credit và chờ Việt duyệt.
- **Claude in Chrome** (đọc Drive, Instagram, TikTok trong Chrome đã đăng nhập), **Google Drive** "magentX motion" để up bản xem điện thoại.

## Bước 6 — Phần mềm (hỏi Việt trước khi cài)
Phiên bản chuẩn ở [06_xuong/runtime-manifest/versions.txt](06_xuong/runtime-manifest/versions.txt):
- CapCut desktop 9.7.1.4203, Node 26.13, ffmpeg 9.0.2 (Gyan.FFmpeg qua winget), capcut-cli 0.33.1, After Effects 2027, Blender 5.3 portable.
- Python: uv 0.13.7 + CPython 3.12.16 portable; gói theo `pip-*.txt`; model theo [README runtime](06_xuong/runtime-manifest/README.md).
- Xưởng Remotion: chép `06_xuong/viet-motion` ra thư mục làm việc rồi `npm ci` (có `package-lock.json`); tương tự `06_xuong/xuong-thu`.
- Font: cài từ [07_asset/font](07_asset/README.md) (SFU Futura Regular là font chính).

## Bước 7 — Kiểm tra
1. Mở Claude Code ở `<LAM_VIEC>`, gõ `/viet-moi-lung` → skill hiện ra.
2. Hỏi "gu chữ của Việt là gì" → Claude trả lời đúng Futura Regular + Playfair, chữ thường (đọc từ memory/skill).
3. Thử `/viet-typo-capcut` trên một project CapCut test (đóng CapCut trước) → có timeline "TYPO" mới, có backup + rollback.
