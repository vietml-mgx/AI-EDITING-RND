# AI-EDITING-RND

> Thư viện R&D mở về **AI-assisted video editing**: typography, motion graphics, visual storytelling, sound design, trend research và workflow automation — được vận hành bởi một đội agent AI chuyên môn và được duyệt bởi THE DIRECTOR.

Open R&D library for AI-assisted video editing, built and reviewed by a team of specialist AI agents running on [OpenClaw](https://docs.openclaw.ai).

## Cấu trúc đội (Lab structure)

```
                    01 · THE DIRECTOR (Giám đốc R&D)
           Điều phối · Đánh giá · Tổng hợp · GitHub
                              │
  ┌──────────────┬────────────┼─────────────┬──────────────┬────────────────────┐
02 TYPE LAB   03 MOTION LAB  04 CUT LAB   05 SOUND LAB   06 RADAR   07 PIPELINE ENGINEER
```

| # | Lab | Vai trò | Phạm vi |
|---|-----|---------|---------|
| 01 | THE DIRECTOR | Executive R&D Director | Điều phối, đánh giá, tổng hợp, xuất bản |
| 02 | 📚 TYPE LAB | Text Effect Specialist | Typography, text animation, text presets, kinetic type, captions |
| 03 | 🌀 MOTION LAB | Motion Graphics Specialist | SaaS motion, UI animation, 2D/3D motion graphics |
| 04 | ✂️ CUT LAB | Editing & Visual Storytelling Specialist | Cutting, pacing, structure, continuity, visual storytelling |
| 05 | 🎧 SOUND LAB | Sound Design & Music Specialist | Music editing, SFX, dialogue, mixing, loudness |
| 06 | 📡 RADAR | Trend Researcher | YouTube, TikTok, Instagram, X, Facebook, websites, Envato |
| 07 | ⚙️ PIPELINE ENGINEER | Workflow & Automation Specialist | AI editing workflow, automation, MCP, scripting, benchmarks |

Tất cả báo cáo đi về THE DIRECTOR. Chỉ THE DIRECTOR được xuất bản lên repo này.

## Quy trình chung (7 bước)

1. **DISCOVER** — tìm tài liệu, tutorial, project, kỹ thuật mới.
2. **COLLECT** — lưu nguồn, video, transcript, project và thông tin liên quan.
3. **ANALYZE** — phân tích nguyên lý, cách thực hiện, cấu trúc project và ứng dụng.
4. **REPLICATE** — thử nghiệm tái tạo kỹ thuật nếu có đủ công cụ và tài nguyên.
5. **DOCUMENT** — đóng gói thành hướng dẫn, workflow, công thức và ví dụ.
6. **REPORT** — gửi kết quả cho Director đánh giá.
7. **PUBLISH** — Director duyệt và cập nhật thư viện R&D trên GitHub.

Chi tiết: [docs/LAB_STANDARD.md](docs/LAB_STANDARD.md) · Evidence levels L0–L4 · Submission format bắt buộc.

## Repo layout

| Path | Nội dung |
|------|----------|
| `docs/` | Chuẩn lab, quy trình, hướng dẫn đóng góp |
| `labs/<lab>/` | Định nghĩa agent (AGENTS.md, SOUL.md) — dùng lại được cho OpenClaw của bạn |
| `knowledge/` | Kiến thức **đã duyệt**, phân theo category; xem [knowledge/INDEX.md](knowledge/INDEX.md) |
| `reports/` | Báo cáo tổng hợp sau mỗi research cycle |
| `scripts/` | Công cụ (vault lock/unlock, …) |
| `vault/` | 🔒 **Mã hoá** — memory cá nhân, error log, feedback log của owner. Không đọc được nếu không có private key. |
| `CHANGELOG.md` | Lịch sử cập nhật |

## Dùng lại đội agent này

1. Cài [OpenClaw](https://docs.openclaw.ai).
2. Tạo agent cho từng lab (`openclaw agents add <id> --workspace <path>`).
3. Copy `labs/<id>/AGENTS.md` và `labs/<id>/SOUL.md` vào workspace của agent đó.
4. Cho agent chính quyền giao việc: `agents.entries.main.subagents.allowAgents = ["*"]`.

## 🔒 Vault (private section)

Thư mục `vault/` chứa file `*.age` được mã hoá bằng [age](https://github.com/FiloSottile/age) (X25519 + ChaCha20-Poly1305). Repo public, nhưng nội dung vault chỉ giải mã được bằng private key của owner. Xem [vault/README.md](vault/README.md).

## Licensing

- Tài liệu & kiến thức: [CC BY 4.0](LICENSE-DOCS) · Code/scripts: [MIT](LICENSE).
- Repo **không** chứa Envato source assets, licensed project files, fonts, audio hay footage. Chỉ có phân tích, link tham chiếu và công thức tự tái tạo.
