# PUSH-PLAN — Đưa kho kiến thức owner lên repo private AI-EDITING-RND

- Ngày: 2026-12-11 · Người lập: PIPELINE ENGINEER · Trạng thái: **ĐỀ XUẤT, chờ owner duyệt**. Chưa commit, chưa push, chưa đụng vào `C:\Users\V2-M4\RND-EDITING\AI-EDITING-RND`.
- Nguồn số liệu: INVENTORY.md (cùng thư mục) và `tools/data/*.csv`.
- Bản sạch đã chuẩn bị: `C:\Users\V2-M4\RND-EDITING\_staging\owner-kb\` (1.911 file, 18,63 MB, kèm `_MANIFEST-STAGING.csv` có SHA-256 từng file và `README.md`).

## 1. Cấu trúc đề xuất trong AI-EDITING-RND

```
AI-EDITING-RND/
├── owner-kb/
│   ├── README.md                      ← nguồn, ngày xuất, quy tắc (copy từ _staging/owner-kb/README.md)
│   ├── _MANIFEST-STAGING.csv          ← danh sách chính xác + SHA-256
│   ├── claude/                        ← nhóm A từ D:\claude (bản xuất 2026-11-16)
│   └── editor-thoidaimoi/             ← nhóm A từ D:\EDITOR-THOIDAIMOI (2026-12-08, mới hơn)
├── repos/                             ← git submodule (shallow), KHÔNG copy code bên thứ ba
│   ├── README.md                      ← bảng repo + license (lấy từ §4 file này)
│   └── <owner>__<repo>/               ← submodule
└── .gitmodules
```

Lý do:
- **owner-kb/** giữ nguyên cấu trúc gốc của 2 thư mục để mọi đường dẫn trong ghi chú (`BAN-DO.md`, `BAN-DO-DUONG-DAN.md`, `OWNER_KNOWLEDGE_MAP.md`) vẫn tra được.
- **repos/** dùng submodule: repo của mình chỉ lưu URL + commit (vài trăm byte/repo), giữ nguyên license và lịch sử của tác giả, không phân phối lại code. Repo lớn (hyperframes 577 MB) cũng không làm nặng AI-EDITING-RND vì chỉ tải khi ai đó chạy `git submodule update`.
- Repo tự viết của owner: **không tìm thấy repo git nào của owner** trong 2 thư mục. Code tự viết (`06_xuong`, `04_CAI-DAT\scripts`, `xuong-thu\src`, skill, script AE) đi thẳng vào owner-kb/ như file thường.

Lệnh cho Director (CHỈ chạy sau khi owner duyệt; tôi không chạy):
```powershell
$env:PATH='C:\Users\V2-M4\tools\git\cmd;'+$env:PATH
cd C:\Users\V2-M4\RND-EDITING\AI-EDITING-RND
robocopy C:\Users\V2-M4\RND-EDITING\_staging\owner-kb owner-kb /E /XO      # copy, không xoá gì
git submodule add --depth 1 https://github.com/<owner>/<repo>.git repos/<owner>__<repo>
git config -f .gitmodules submodule.repos/<owner>__<repo>.shallow true
```

## 2. Sẽ đưa lên (nhóm A) — 1.911 file, 18,63 MB

Danh sách chính xác từng file + SHA-256: `_staging\owner-kb\_MANIFEST-STAGING.csv`. Theo thư mục:

| Thư mục trong owner-kb/ | Số file | MB |
|---|---:|---:|
| claude/ | 6 | 0.09 |
| claude/_cong-cu/ | 4 | 0.02 |
| claude/_LUU-TRU/ | 1 | 0.00 |
| claude/_LUU-TRU/skill-da-xoa/ | 3 | 0.03 |
| claude/01_luat/CLAUDE-CODE/ | 4 | 0.02 |
| claude/01_luat/setup-claude/ | 2 | 0.00 |
| claude/01_luat/user-claude/ | 1 | 0.00 |
| claude/01_luat/viet-motion/ | 5 | 0.03 |
| claude/01_luat/viet-motion-ngoai/ | 3 | 0.00 |
| claude/01_luat/xuong-thu/ | 4 | 0.02 |
| claude/02_skill/claude-ai/ | 65 | 0.57 |
| claude/02_skill/claude-code/ | 63 | 0.47 |
| claude/04_kien-thuc/drive-claude-knowledge/ | 2 | 0.09 |
| claude/04_kien-thuc/notes-capcut/ | 10 | 0.14 |
| claude/04_kien-thuc/notes-cong-cu/ | 13 | 0.49 |
| claude/04_kien-thuc/tai-lieu-goc-viet/ | 101 | 1.00 |
| claude/05_kho-ref/ | 169 | 1.56 |
| claude/06_xuong/capcut-tools/ | 4 | 0.01 |
| claude/06_xuong/kit-ae/ | 616 | 5.01 |
| claude/06_xuong/runtime-manifest/ | 13 | 0.01 |
| claude/06_xuong/setup-claude/ | 34 | 0.12 |
| claude/06_xuong/viet-motion/ | 53 | 0.53 |
| claude/06_xuong/viet-motion-ngoai/ | 3 | 0.03 |
| claude/06_xuong/xuong-thu/ | 194 | 2.16 |
| claude/07_asset/ | 1 | 0.00 |
| editor-thoidaimoi/ | 1 | 0.00 |
| editor-thoidaimoi/00_HUONG-DAN/ | 2 | 0.02 |
| editor-thoidaimoi/01_PLUGIN/.claude-plugin/ | 1 | 0.00 |
| editor-thoidaimoi/01_PLUGIN/plugins/ | 15 | 0.06 |
| editor-thoidaimoi/01_PLUGIN/plugins/editor-thoidaimoi/kho-ref/ | 181 | 1.80 |
| editor-thoidaimoi/02_KIEN-THUC/ | 1 | 0.01 |
| editor-thoidaimoi/02_KIEN-THUC/notes-capcut/ | 10 | 0.14 |
| editor-thoidaimoi/03_SETTING/ | 1 | 0.00 |
| editor-thoidaimoi/03_SETTING/claude-user/ | 2 | 0.00 |
| editor-thoidaimoi/03_SETTING/du-an-CLAUDE-CODE/ | 2 | 0.01 |
| editor-thoidaimoi/03_SETTING/xuong-viet-motion/ | 1 | 0.01 |
| editor-thoidaimoi/04_CAI-DAT/ | 2 | 0.00 |
| editor-thoidaimoi/04_CAI-DAT/ae-plugins/ | 2 | 0.00 |
| editor-thoidaimoi/04_CAI-DAT/notes/ | 15 | 0.51 |
| editor-thoidaimoi/04_CAI-DAT/scripts/ | 81 | 0.33 |
| editor-thoidaimoi/04_CAI-DAT/xuong-thu/ | 217 | 3.32 |
| editor-thoidaimoi/05_DONG-GOI/ | 3 | 0.01 |

Nội dung chính: `BO-NAO.md`, `CLAUDE.md`, `00_DOC-TRUOC.md`, bản đồ đường dẫn; luật (`01_luat`); skill Claude Code + claude.ai của owner (trừ higgsfield-*); ghi chú công cụ A–J, CapCut, tài liệu gốc; **DNA dạng chữ của 119/122 ref** (không kèm ảnh); code xưởng Remotion, kit AE (jsx/py/ps1), script cài đặt, plugin `editor-thoidaimoi` (skill `dung-mg-ae`, `kho-ref`), ghi chú cài đặt.

Lưu ý trùng lặp: `kho-ref` dạng chữ và `notes-capcut` có ở cả 2 cây (D:\claude bản 16/11, EDITOR bản 08/12). Đề xuất giữ cả hai để truy nguồn; nếu muốn gọn thì chỉ giữ bản EDITOR (mới hơn) — owner quyết.

## 3. Bị loại (nhóm C) và lý do

| Đường dẫn gốc | Lý do | Số file | MB |
|---|---|---:|---:|
| D:\claude\02_skill\claude-ai | File nén (trùng nội dung hoặc gói asset/cài đặt) | 2 | 0.07 |
| D:\claude\02_skill\claude-ai | Font (nhiều font thương mại: SFU Futura, SF Pro) — không phát hành lại | 4 | 0.57 |
| D:\claude\04_kien-thuc\tai-lieu-goc-viet | File nén (trùng nội dung hoặc gói asset/cài đặt) | 6 | 0.29 |
| D:\claude\04_kien-thuc\tai-lieu-goc-viet | Font (nhiều font thương mại: SFU Futura, SF Pro) — không phát hành lại | 1 | 0.16 |
| D:\claude\06_xuong\kit-ae | Bundle JS đã build (webpack) — chứa code thư viện bên thứ ba, tạo lại được | 25 | 4.88 |
| D:\claude\06_xuong\setup-claude | Font (nhiều font thương mại: SFU Futura, SF Pro) — không phát hành lại | 1 | 0.07 |
| D:\claude\06_xuong\viet-motion | Audio/SFX (asset có license/nguồn không rõ) | 1 | 8.44 |
| D:\claude\06_xuong\viet-motion | Font (nhiều font thương mại: SFU Futura, SF Pro) — không phát hành lại | 16 | 8.27 |
| D:\claude\07_asset\font | Asset thương mại/có license (font SFU Futura, SF Pro; SFX; preset CapCut) | 85 | 26.47 |
| D:\claude\07_asset\logo-magentx | File > 50 MB | 1 | 91.20 |
| D:\claude\07_asset\preset-capcut | Asset thương mại/có license (font SFU Futura, SF Pro; SFX; preset CapCut) | 60 | 45.34 |
| D:\claude\07_asset\sfx | Asset thương mại/có license (font SFU Futura, SF Pro; SFX; preset CapCut) | 2405 | 817.35 |
| D:\claude\MANIFEST.csv\MANIFEST.csv | Chứa 311 dòng tên/hash file trong _RIENG-TU — tạo manifest mới cho bản sạch | 1 | 1.25 |
| D:\EDITOR-THOIDAIMOI\02_KIEN-THUC\kho-ref | Junction (đường tắt) — trùng, không đi theo | 1 | 0.00 |
| D:\EDITOR-THOIDAIMOI\04_CAI-DAT\ae-plugins | Plugin/preset/project AE bên thứ ba (.aex/.ffx/.zip/.aep/.pdf) | 22 | 26.59 |
| D:\EDITOR-THOIDAIMOI\04_CAI-DAT\cache | Runtime cài đặt: Python/Blender/uv/npm, venv, cache, model AI | 48362 | 14,321.41 |
| D:\EDITOR-THOIDAIMOI\04_CAI-DAT\fonts | Font (nhiều font thương mại: SFU Futura, SF Pro) — không phát hành lại | 1 | 0.07 |
| D:\EDITOR-THOIDAIMOI\04_CAI-DAT\models | Runtime cài đặt: Python/Blender/uv/npm, venv, cache, model AI | 17 | 8,038.66 |
| D:\EDITOR-THOIDAIMOI\04_CAI-DAT\scripts | Thư mục phụ thuộc/cache tạo lại được | 1 | 0.01 |
| D:\EDITOR-THOIDAIMOI\04_CAI-DAT\surehand | Bản build MCP bên thứ ba (Surehand) | 2 | 3.48 |
| D:\EDITOR-THOIDAIMOI\04_CAI-DAT\tools | Junction (đường tắt) — trùng, không đi theo | 2 | 0.00 |
| D:\EDITOR-THOIDAIMOI\04_CAI-DAT\tools | Runtime cài đặt: Python/Blender/uv/npm, venv, cache, model AI | 53006 | 2,778.56 |
| D:\EDITOR-THOIDAIMOI\04_CAI-DAT\venv-da3 | Runtime cài đặt: Python/Blender/uv/npm, venv, cache, model AI | 35768 | 1,249.81 |
| D:\EDITOR-THOIDAIMOI\04_CAI-DAT\venv-depth | Runtime cài đặt: Python/Blender/uv/npm, venv, cache, model AI | 18940 | 4,732.06 |
| D:\EDITOR-THOIDAIMOI\04_CAI-DAT\venv-vision | Runtime cài đặt: Python/Blender/uv/npm, venv, cache, model AI | 37072 | 1,367.08 |
| D:\EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu | Audio/SFX (asset có license/nguồn không rõ) | 13 | 45.10 |
| D:\EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu | Font (nhiều font thương mại: SFU Futura, SF Pro) — không phát hành lại | 16 | 8.27 |
| D:\EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu | Xưởng thử: node_modules / video xuất / ảnh soát QA / file tạm (không phải kiến thức, rất nặng) | 23945 | 8,446.90 |
| D:\EDITOR-THOIDAIMOI\06_PHAT-HANH | Bản zip phát hành đã đóng gói (trùng nội dung, >50 MB) | 1 | 157.95 |
| D:\EDITOR-THOIDAIMOI\04_CAI-DAT\repos | Repo bên thứ ba (zip giải nén) → thay bằng submodule (§4) | 37.003 | 1.568,36 |
| D:\claude\_RIENG-TU | Riêng tư — không mở, không đếm, không đưa | — | — |

Ghi chú: 8 file `.skill` (zip) trong `02_skill\claude-ai\_goc-file-skill` và `tai-lieu-goc-viet` là bản nén trùng với skill dạng thư mục đã có. Font trong code xưởng (`viet-motion\public\fonts`, `xuong-thu\public\fonts`) gồm SFU Futura → loại; người clone cần tự cài font (danh sách font có trong `fonts.ts` / NOTICE.md).

## 4. Repo bên thứ ba

Bản clone tham khảo (depth 1, ẩn danh, LFS tắt) ở `D:\r&d OpenClaw\EDITING LAB\06_PIPELINE\2026-12-11_owner-kb-repos\` — mỗi repo có `_MANIFEST.md`; tổng hợp ở `README.md` và `_clone-log.csv` của thư mục đó. License đọc từ file LICENSE trên GitHub (raw.githubusercontent.com qua web_fetch, 2026-12-11).

### 4a. 27 repo có bản zip trong 04_CAI-DAT\repos → đề xuất submodule (25 đã clone, 2 chỉ ghi link)

| # | Repo | Mô tả (GitHub) | License | Trạng thái | Commit (HEAD, depth 1) | MB |
|---:|---|---|---|---|---|---:|
| 1 | [aedev-tools/adobe-agent-skills](https://github.com/aedev-tools/adobe-agent-skills) | AI agent skills for Adobe After Effects automation — describe what you want, and we'll generate and execute the code. | Apache-2.0 | ĐÃ CLONE | `00f131ee5481` main · 2026-03-02 | 2.5 |
| 2 | [ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) | Community plugin to control Blender 3D with any LLM of your choice. Not affiliated with the official Blender Foundation. | GPL-3.0 | ĐÃ CLONE | `7bb410676253` main · 2026-12-08 | 3.1 |
| 3 | [berlinify/motion-lab](https://github.com/berlinify/motion-lab) | A lab for making videos in code. It holds three rendering pipelines that share one package.json, plus a set of Claude Code skills for analyzing, trans | KHÔNG CÓ FILE LICENSE | ĐÃ CLONE | `06daab8f3cd9` main · 2026-10-25 | 3 |
| 4 | [ByteDance-Seed/Depth-Anything-3](https://github.com/ByteDance-Seed/Depth-Anything-3) | Depth Anything 3 | Apache-2.0 | ĐÃ CLONE | `3d835ec1a580` main · 2026-07-27 | 23.9 |
| 5 | [CPJKU/beat_this](https://github.com/CPJKU/beat_this) | Accurate and general beat tracker | MIT | ĐÃ CLONE | `b95c8ab0c58c` main · 2026-05-28 | 6.1 |
| 6 | [DepthAnything/Video-Depth-Anything](https://github.com/DepthAnything/Video-Depth-Anything) | [CVPR 2025 Highlight] Video Depth Anything: Consistent Depth Estimation for Super-Long Videos | Apache-2.0 | ĐÃ CLONE | `4f5ae23172ba` main · 2025-10-07 | 7.7 |
| 7 | [diffusionstudio/core](https://github.com/diffusionstudio/core) | A fast, browser based video compositing engine powered by WebCodecs | MPL-2.0 (README: bỏ watermark cần key trả phí) | ĐÃ CLONE | `4e784a7136b3` main · 2025-11-18 | 8.4 |
| 8 | [facebookresearch/sam2](https://github.com/facebookresearch/sam2) | The repository provides code for running inference with the Meta Segment Anything Model 2 (SAM 2), links for downloading the trained model checkpoints | Apache-2.0 | ĐÃ CLONE | `2b90b9f5ceec` main · 2024-12-15 | 61.6 |
| 9 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | Open-source AI video editor: edit your own footage, or create and remake any video with Claude Code, Codex or the free Studio app. Write HTML, render  | Apache-2.0 | KHÔNG CLONE: GitHub báo 577 MB (>500 MB). Bản zip đã có ở D:\EDITOR-THOIDAIMOI\04_CAI-DAT\repos | — | — |
| 10 | [iart-ai/motion-skills](https://github.com/iart-ai/motion-skills) | 56 open-source skills that teach your AI coding agent to make motion graphics, animation & video — kinetic typography, data-viz, explainers, TikTok/Re | MIT | ĐÃ CLONE | `eaa73411fc29` master · 2026-12-08 | 2.1 |
| 11 | [joeseesun/opus-video-prompts](https://github.com/joeseesun/opus-video-prompts) | Claude Opus 5.5 用代码生成视频：全网案例与可直接复制的提示词 / Copy-ready prompts & 54 cases of Opus 5.5 code-rendered videos | KHÔNG CÓ FILE LICENSE | ĐÃ CLONE | `7977c807781d` main · 2026-09-27 | 0.1 |
| 12 | [JohnHeibel/ClaudeAnimationBase](https://github.com/JohnHeibel/ClaudeAnimationBase) | A starter kit for animating hand-painted cartoons with Claude: p5.js + p5.brush, the Clawd character, 31 acted emotions and a guide for the model | MIT | ĐÃ CLONE | `0ac8bf2b3194` main · 2026-09-24 | 7.5 |
| 13 | [kumoproductions/mcp-aftereffects](https://github.com/kumoproductions/mcp-aftereffects) | TypeScript MCP server for Adobe After Effects (Windows & macOS) — project/comp/layer introspection, atomic undo-grouped operations, JSON project expor | MIT | ĐÃ CLONE | `73fea51220c9` main · 2026-10-16 | 1.5 |
| 14 | [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | A toolbox of film styles made in code for Claude Code: 99 ready to use, and your own. Each style is a style prompt plus a demo film made entirely in c | Custom (file LICENSE riêng của LemoLab; GitHub ghi NOASSERTION) — đọc kỹ trước khi dùng | ĐÃ CLONE | `439b98af08b0` main · 2026-11-26 | 136.4 |
| 15 | [LobzyJay/motion-design-with-claude-and-codex](https://github.com/LobzyJay/motion-design-with-claude-and-codex) | Claude Code & ChatGpt skills for motion designers in Blender and After Effects | MIT | ĐÃ CLONE | `a4d48c55ccb5` main · 2026-09-23 | 4.5 |
| 16 | [iart-ai/motion-design-skills](https://github.com/iart-ai/motion-design-skills) |  | MIT | ĐÃ CLONE | `1af52293e16d` main · 2026-12-08 | 4.2 |
| 17 | [mylxsw/cinematic-video-skill](https://github.com/mylxsw/cinematic-video-skill) |  | MIT | ĐÃ CLONE | `0fbcccc997f5` main · 2026-09-28 | 0.2 |
| 18 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) |  | MIT | ĐÃ CLONE | `95b29e8302d4` main · 2026-12-10 | 22.8 |
| 19 | [nexu-io/openmotion](https://github.com/nexu-io/openmotion) |  | Apache-2.0 | ĐÃ CLONE | `0fc1347f94b6` main · 2026-12-10 | 232.4 |
| 20 | [patch-gg/pixelfx](https://github.com/patch-gg/pixelfx) |  | MIT | ĐÃ CLONE | `5294518ce7c7` main · 2026-11-12 | 13.6 |
| 21 | [pmndrs/react-postprocessing](https://github.com/pmndrs/react-postprocessing) |  | MIT | ĐÃ CLONE | `e07ef9a890c8` master · 2026-10-21 | 1 |
| 22 | [pmndrs/react-three-rapier](https://github.com/pmndrs/react-three-rapier) |  | MIT | ĐÃ CLONE | `ae5c3fede5ca` main · 2025-11-03 | 1 |
| 23 | [sarpstar/cinecode](https://github.com/sarpstar/cinecode) |  | MIT | ĐÃ CLONE | `610a8504f834` main · 2026-12-08 | 15.2 |
| 24 | [Vincentwei1021/mg-styles-15](https://github.com/Vincentwei1021/mg-styles-15) |  | MIT | KHÔNG CLONE: bản local 572,6 MB (>500 MB); API GitHub bị giới hạn tần suất nên chưa đo được trên GitHub | — | — |
| 25 | [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) |  | Apache-2.0 | ĐÃ CLONE | `24243efc76d8` main · 2026-12-09 | 52.8 |
| 26 | [VisualxIntelligence/motion-tools-and-skills](https://github.com/VisualxIntelligence/motion-tools-and-skills) |  | MIT | ĐÃ CLONE | `70be7dda517b` main · 2026-12-10 | 83.9 |
| 27 | [yihui-dev/awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) |  | MIT | ĐÃ CLONE | `92aee2f586ac` main · 2026-10-13 | 1.6 |

### 4b. 5 repo ghi chú owner khuyên đọc → đã clone, đề xuất submodule

| # | Repo | Vì sao clone | License | Commit | MB |
|---:|---|---|---|---|---:|
| 1 | [heygen-com/hyperframes-launches](https://github.com/heygen-com/hyperframes-launches) | Mã nguồn phim launch mà ghi chú E_repos §5 gọi là “ref có code” tốt nhất | Apache-2.0 | `d7ac35069d74` · 2026-09-26 | 7 |
| 2 | [diffusionstudio/launch-video](https://github.com/diffusionstudio/launch-video) | Nguồn nhóm ease trong easing.ts của xưởng (E_repos §5) | MIT | `b96492eccbc6` · 2026-08-10 | 50.6 |
| 3 | [diffusionstudio/examples](https://github.com/diffusionstudio/examples) | Số liệu 6 preset caption (E_repos §5) | MIT | `4666b5cc4ff9` · 2025-04-18 | 36.6 |
| 4 | [RoXsaita/capcut-skills](https://github.com/RoXsaita/capcut-skills) | Code được vendor vào xưởng viet-motion (01_luat\viet-motion\NOTICE.md, LICENSE-capcut-skills.txt) | MIT | `fc5088122460` · 2026-11-14 | 0.4 |
| 5 | [remotion-dev/skills](https://github.com/remotion-dev/skills) | Nguồn của 13 skill Remotion trong D:\claude\02_skill\remotion | KHÔNG CÓ FILE LICENSE | `95b307d6c8b2` · 2026-12-07 | 0.9 |

### 4c. 80 repo khác được nhắc trong ghi chú → CHỈ GHI LINK (không clone)

Lý do không clone: phần lớn là model/công cụ AI (TTS, ASR, nhạc, depth, upscaler) — chỉ cần biết tên + license, code không phải kiến thức dựng. Lọc bỏ link phụ thuộc (trong `package-lock.json`, bundle JS, file OFL của font). Danh sách này nên vào `repos/README.md` dạng bảng link.

| # | Repo | License | Số file nhắc | Nhắc lần đầu ở |
|---:|---|---|---:|---|
| 1 | [acamposuribe/p5.brush](https://github.com/acamposuribe/p5.brush) | MIT | 4 | `claude\04_kien-thuc\notes-cong-cu\A_styles-prompts.md` |
| 2 | [ace-step/ACE-Step](https://github.com/ace-step/ACE-Step) | Apache-2.0 | 2 | `claude\04_kien-thuc\notes-cong-cu\I_nhac-sfx.md` |
| 3 | [ace-step/ACE-Step-1.5](https://github.com/ace-step/ACE-Step-1.5) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\I_nhac-sfx.md` |
| 4 | [ace-step/acestep.cpp](https://github.com/ace-step/acestep.cpp) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\I_nhac-sfx.md` |
| 5 | [Arman-Luthra/aftr](https://github.com/Arman-Luthra/aftr) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\J_cong-cu-90-kkasnoreal.md` |
| 6 | [ASLP-lab/DiffRhythm](https://github.com/ASLP-lab/DiffRhythm) | Apache-2.0 | 2 | `claude\04_kien-thuc\notes-cong-cu\I_nhac-sfx.md` |
| 7 | [astral-sh/uv](https://github.com/astral-sh/uv) | MIT hoặc Apache-2.0 (file LICENSE-MIT/LICENSE-APACHE) | 3 | `claude\01_luat\setup-claude\README.md` |
| 8 | [beast-ofcourse/awesome-motion-graphics](https://github.com/beast-ofcourse/awesome-motion-graphics) | MIT | 1 | `claude\08_hoi-thoai\CLAUDE-CODE-viet-motion\2026-11-09_1533_d2ddeb26_Viet-motion-tren-Windows.md` |
| 9 | [Breakthrough/PySceneDetect](https://github.com/Breakthrough/PySceneDetect) | BSD-3-Clause | 2 | `claude\04_kien-thuc\notes-cong-cu\J_cong-cu-90-kkasnoreal.md` |
| 10 | [ConformLabs/surehand-mcp](https://github.com/ConformLabs/surehand-mcp) | MIT | 1 | `EDITOR-THOIDAIMOI\00_HUONG-DAN\HUONG-DAN-SU-DUNG.md` |
| 11 | [dangvansam/viet-tts](https://github.com/dangvansam/viet-tts) | Apache-2.0 | 2 | `claude\04_kien-thuc\notes-cong-cu\H_giong-doc-tieng-viet.md` |
| 12 | [dingyi/whatships-submissions](https://github.com/dingyi/whatships-submissions) | KHÔNG CÓ FILE LICENSE | 2 | `claude\04_kien-thuc\notes-cong-cu\D_videos-lien-quan.md` |
| 13 | [dogfuntom/Awesome-Palette-Choice](https://github.com/dogfuntom/Awesome-Palette-Choice) | Unlicense | 1 | `claude\08_hoi-thoai\CLAUDE-CODE-viet-motion\2026-11-09_1533_d2ddeb26_Viet-motion-tren-Windows.md` |
| 14 | [dylantarre/animation-principles](https://github.com/dylantarre/animation-principles) | MIT | 1 | `claude\08_hoi-thoai\CLAUDE-CODE-viet-motion\2026-11-09_1533_d2ddeb26_Viet-motion-tren-Windows.md` |
| 15 | [elevenlabs/elevenlabs-mcp](https://github.com/elevenlabs/elevenlabs-mcp) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\D_videos-lien-quan.md` |
| 16 | [facebookresearch/audiocraft](https://github.com/facebookresearch/audiocraft) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\I_nhac-sfx.md` |
| 17 | [facebookresearch/demucs](https://github.com/facebookresearch/demucs) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\B_promo-character.md` |
| 18 | [FunAudioLLM/CosyVoice](https://github.com/FunAudioLLM/CosyVoice) | Apache-2.0 | 2 | `claude\04_kien-thuc\notes-cong-cu\H_giong-doc-tieng-viet.md` |
| 19 | [FunAudioLLM/InspireMusic](https://github.com/FunAudioLLM/InspireMusic) | Apache-2.0 | 2 | `claude\04_kien-thuc\notes-cong-cu\I_nhac-sfx.md` |
| 20 | [Galbaz1/video-research-mcp](https://github.com/Galbaz1/video-research-mcp) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\J_cong-cu-90-kkasnoreal.md` |
| 21 | [google/fonts](https://github.com/google/fonts) | Theo từng font (OFL/Apache/UFL) | 7 | `claude\01_luat\viet-motion\NOTICE.md` |
| 22 | [GuanYixuan/pyJianYingDraft](https://github.com/GuanYixuan/pyJianYingDraft) | Apache-2.0 | 2 | `claude\04_kien-thuc\notes-cong-cu\B_promo-character.md` |
| 23 | [HeartMuLa/heartlib](https://github.com/HeartMuLa/heartlib) | Apache-2.0 | 2 | `claude\04_kien-thuc\notes-cong-cu\I_nhac-sfx.md` |
| 24 | [hzwer/Practical-RIFE](https://github.com/hzwer/Practical-RIFE) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\J_cong-cu-90-kkasnoreal.md` |
| 25 | [ishuagrawal/particle-beach](https://github.com/ishuagrawal/particle-beach) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\A_styles-prompts.md` |
| 26 | [JohnHeibel/PDoomVideo](https://github.com/JohnHeibel/PDoomVideo) | KHÔNG CÓ FILE LICENSE | 4 | `claude\04_kien-thuc\notes-cong-cu\A_styles-prompts.md` |
| 27 | [k2-fsa/OmniVoice](https://github.com/k2-fsa/OmniVoice) | Apache-2.0 | 2 | `claude\04_kien-thuc\notes-cong-cu\H_giong-doc-tieng-viet.md` |
| 28 | [k2-fsa/sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) | Apache-2.0 | 2 | `claude\04_kien-thuc\notes-cong-cu\E_repos-tu-video.md` |
| 29 | [kapishdima/soundcn](https://github.com/kapishdima/soundcn) | MIT | 2 | `claude\02_skill\remotion\remotion-best-practices\remotion-markup\sfx.md` |
| 30 | [kylezantos/design-motion-principles](https://github.com/kylezantos/design-motion-principles) | MIT | 1 | `claude\08_hoi-thoai\CLAUDE-CODE-viet-motion\2026-11-09_1533_d2ddeb26_Viet-motion-tren-Windows.md` |
| 31 | [lemomo-ai/lemo-wake](https://github.com/lemomo-ai/lemo-wake) | CC BY-NC (không thương mại) | 2 | `claude\04_kien-thuc\notes-cong-cu\A_styles-prompts.md` |
| 32 | [m-bain/whisperX](https://github.com/m-bain/whisperX) | BSD-2-Clause | 2 | `claude\04_kien-thuc\notes-cong-cu\H_giong-doc-tieng-viet.md` |
| 33 | [magenta/magenta-realtime](https://github.com/magenta/magenta-realtime) | Apache-2.0 | 2 | `claude\04_kien-thuc\notes-cong-cu\I_nhac-sfx.md` |
| 34 | [meodai/poline](https://github.com/meodai/poline) | MIT | 6 | `claude\01_luat\viet-motion\NOTICE.md` |
| 35 | [microsoft/MoGe](https://github.com/microsoft/MoGe) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\J_cong-cu-90-kkasnoreal.md` |
| 36 | [microsoft/playwright](https://github.com/microsoft/playwright) | Apache-2.0 | 2 | `claude\04_kien-thuc\notes-cong-cu\D_videos-lien-quan.md` |
| 37 | [MontrealCorpusTools/Montreal-Forced-Aligner](https://github.com/MontrealCorpusTools/Montreal-Forced-Aligner) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\H_giong-doc-tieng-viet.md` |
| 38 | [multimodal-art-projection/YuE](https://github.com/multimodal-art-projection/YuE) | Apache-2.0 | 2 | `claude\04_kien-thuc\notes-cong-cu\I_nhac-sfx.md` |
| 39 | [N8python/n8ao](https://github.com/N8python/n8ao) | CC0 | 2 | `claude\04_kien-thuc\notes-cong-cu\C_pixelfx-rapier-postfx.md` |
| 40 | [nghimestudio/vietnormalizer](https://github.com/nghimestudio/vietnormalizer) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\H_giong-doc-tieng-viet.md` |
| 41 | [nguyenthienhy/F5-TTS-Vietnamese](https://github.com/nguyenthienhy/F5-TTS-Vietnamese) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\H_giong-doc-tieng-viet.md` |
| 42 | [nguyenvulebinh/VietVoice-TTS](https://github.com/nguyenvulebinh/VietVoice-TTS) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\H_giong-doc-tieng-viet.md` |
| 43 | [numz/ComfyUI-SeedVR2_VideoUpscaler](https://github.com/numz/ComfyUI-SeedVR2_VideoUpscaler) | Apache-2.0 | 2 | `claude\04_kien-thuc\notes-cong-cu\J_cong-cu-90-kkasnoreal.md` |
| 44 | [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) | GPL-3.0 | 2 | `claude\04_kien-thuc\notes-cong-cu\H_giong-doc-tieng-viet.md` |
| 45 | [openai/whisper](https://github.com/openai/whisper) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\D_videos-lien-quan.md` |
| 46 | [OpenBMB/VoxCPM](https://github.com/OpenBMB/VoxCPM) | Apache-2.0 | 2 | `claude\04_kien-thuc\notes-cong-cu\H_giong-doc-tieng-viet.md` |
| 47 | [opusvideo/awesome-claude-video](https://github.com/opusvideo/awesome-claude-video) | KHÔNG CÓ FILE LICENSE | 2 | `claude\04_kien-thuc\notes-cong-cu\A_styles-prompts.md` |
| 48 | [PeterL1n/RobustVideoMatting](https://github.com/PeterL1n/RobustVideoMatting) | GPL-3.0 | 2 | `claude\04_kien-thuc\notes-cong-cu\J_cong-cu-90-kkasnoreal.md` |
| 49 | [pmndrs/drei](https://github.com/pmndrs/drei) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\C_pixelfx-rapier-postfx.md` |
| 50 | [pmndrs/maath](https://github.com/pmndrs/maath) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\C_pixelfx-rapier-postfx.md` |
| 51 | [pmndrs/postprocessing](https://github.com/pmndrs/postprocessing) | zlib | 2 | `claude\04_kien-thuc\notes-cong-cu\C_pixelfx-rapier-postfx.md` |
| 52 | [pnnbao97/sea-g2p](https://github.com/pnnbao97/sea-g2p) | Apache-2.0 | 2 | `claude\04_kien-thuc\notes-cong-cu\H_giong-doc-tieng-viet.md` |
| 53 | [pnnbao97/VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS) | Apache-2.0 | 2 | `claude\04_kien-thuc\notes-cong-cu\H_giong-doc-tieng-viet.md` |
| 54 | [protectwise/troika](https://github.com/protectwise/troika) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\J_cong-cu-90-kkasnoreal.md` |
| 55 | [QwenLM/Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) | Apache-2.0 | 2 | `claude\04_kien-thuc\notes-cong-cu\H_giong-doc-tieng-viet.md` |
| 56 | [rany2/edge-tts](https://github.com/rany2/edge-tts) | Hỗn hợp (MIT cho srt.py, phần còn lại license khác — đọc file) | 4 | `claude\04_kien-thuc\notes-cong-cu\A_styles-prompts.md` |
| 57 | [rehan-remade/hollow-crown](https://github.com/rehan-remade/hollow-crown) | MIT | 6 | `claude\04_kien-thuc\notes-cong-cu\C_pixelfx-rapier-postfx.md` |
| 58 | [remotion-dev/remotion](https://github.com/remotion-dev/remotion) | Remotion License (custom; công ty ≥4 người cần Company License) | 9 | `claude\02_skill\remotion\remotion-best-practices\remotion-markup\html-in-canvas.md` |
| 59 | [remotion-dev/template-next-app-dir-tailwind](https://github.com/remotion-dev/template-next-app-dir-tailwind) | KHÔNG CÓ FILE LICENSE | 2 | `claude\02_skill\remotion\remotion-best-practices\remotion-saas\framework.md` |
| 60 | [remotion-dev/template-react-router](https://github.com/remotion-dev/template-react-router) | KHÔNG CÓ FILE LICENSE | 2 | `claude\02_skill\remotion\remotion-best-practices\remotion-saas\framework.md` |
| 61 | [remotion-dev/template-render-server](https://github.com/remotion-dev/template-render-server) | KHÔNG CÓ FILE LICENSE | 4 | `claude\02_skill\remotion\remotion-best-practices\remotion-saas\framework.md` |
| 62 | [remotion-dev/template-vercel](https://github.com/remotion-dev/template-vercel) | KHÔNG CÓ FILE LICENSE | 2 | `claude\02_skill\remotion\remotion-best-practices\remotion-saas\framework.md` |
| 63 | [riba2534/claude-opus-5-5-demo](https://github.com/riba2534/claude-opus-5-5-demo) | KHÔNG CÓ FILE LICENSE | 2 | `claude\04_kien-thuc\notes-cong-cu\A_styles-prompts.md` |
| 64 | [sgossner/VCSL](https://github.com/sgossner/VCSL) | CC0 | 2 | `claude\04_kien-thuc\notes-cong-cu\A_styles-prompts.md` |
| 65 | [sgossner/VSCO-2-CE](https://github.com/sgossner/VSCO-2-CE) | CC0 | 2 | `claude\04_kien-thuc\notes-cong-cu\A_styles-prompts.md` |
| 66 | [shikijs/shiki-magic-move](https://github.com/shikijs/shiki-magic-move) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\E_repos-tu-video.md` |
| 67 | [Stability-AI/stable-audio-3](https://github.com/Stability-AI/stable-audio-3) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\I_nhac-sfx.md` |
| 68 | [Stability-AI/stable-audio-tools](https://github.com/Stability-AI/stable-audio-tools) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\I_nhac-sfx.md` |
| 69 | [SWivid/F5-TTS](https://github.com/SWivid/F5-TTS) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\H_giong-doc-tieng-viet.md` |
| 70 | [SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\H_giong-doc-tieng-viet.md` |
| 71 | [thewh1teagle/kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\A_styles-prompts.md` |
| 72 | [thinhlpg/vixtts-demo](https://github.com/thinhlpg/vixtts-demo) | MPL-2.0 | 2 | `claude\04_kien-thuc\notes-cong-cu\H_giong-doc-tieng-viet.md` |
| 73 | [tronghieuit/v-tts](https://github.com/tronghieuit/v-tts) | CC BY-NC 4.0 (không thương mại) | 2 | `claude\04_kien-thuc\notes-cong-cu\H_giong-doc-tieng-viet.md` |
| 74 | [undertheseanlp/underthesea](https://github.com/undertheseanlp/underthesea) | Apache-2.0 | 2 | `claude\04_kien-thuc\notes-cong-cu\H_giong-doc-tieng-viet.md` |
| 75 | [v-nhandt21/Vinorm](https://github.com/v-nhandt21/Vinorm) | MIT | 2 | `claude\04_kien-thuc\notes-cong-cu\H_giong-doc-tieng-viet.md` |
| 76 | [Vanilagy/mediabunny](https://github.com/Vanilagy/mediabunny) | MPL-2.0 | 4 | `claude\04_kien-thuc\notes-cong-cu\E_repos-tu-video.md` |
| 77 | [vibe-motion/sound](https://github.com/vibe-motion/sound) | KHÔNG CÓ FILE LICENSE | 2 | `claude\04_kien-thuc\notes-cong-cu\B_promo-character.md` |
| 78 | [VinAIResearch/PhoWhisper](https://github.com/VinAIResearch/PhoWhisper) | BSD-3-Clause | 2 | `claude\04_kien-thuc\notes-cong-cu\H_giong-doc-tieng-viet.md` |
| 79 | [Vincentwei1021/video-talkcraft](https://github.com/Vincentwei1021/video-talkcraft) | Source-available (Required Notice, không phải OSI) — đọc tay | 2 | `claude\04_kien-thuc\notes-cong-cu\B_promo-character.md` |
| 80 | [WinterArc21/Battle-of-Austerlitz-Film](https://github.com/WinterArc21/Battle-of-Austerlitz-Film) | KHÔNG CÓ FILE LICENSE | 2 | `claude\04_kien-thuc\notes-cong-cu\A_styles-prompts.md` |

Cảnh báo license: **GPL-3.0** (ahujasid/mcp-for-blender, PeterL1n/RobustVideoMatting, OHF-Voice/piper1-gpl), **CC BY-NC** (lemomo-ai/lemo-wake, tronghieuit/v-tts — cấm thương mại), **không có file LICENSE** (berlinify/motion-lab, joeseesun/opus-video-prompts, remotion-dev/skills và các template Remotion, opusvideo/awesome-claude-video, dingyi/whatships-submissions, JohnHeibel/PDoomVideo, riba2534/claude-opus-5-5-demo, vibe-motion/sound, WinterArc21/Battle-of-Austerlitz-Film → mặc định "giữ mọi quyền"; submodule chỉ trỏ link nên không phân phối lại, nhưng không được copy code). Remotion: công ty ≥ 4 người cần Company License.

## 5. Cần OWNER QUYẾT (nhóm B — không copy vào staging, chỉ liệt kê)

| Đường dẫn gốc | Vì sao cần quyết | Số file | MB |
|---|---|---:|---:|
| D:\claude\_log | Log máy (robocopy, báo cáo quét) — chứa đường dẫn máy; đề xuất không đưa | 9 | 1.03 |
| D:\claude\02_skill\claude-ai | Skill ghi phương pháp của người khác (Tigran/Victor) — 00_DOC-TRUOC bảo hỏi quyền trước khi chia sẻ | 59 | 0.42 |
| D:\claude\02_skill\claude-code | Ảnh (chụp màn hình, ảnh người, footage mẫu) — owner quyết | 2 | 0.00 |
| D:\claude\02_skill\remotion | Skill Remotion (bên thứ ba, chép từ remotion-dev/skills — repo không có file LICENSE) — nên dẫn link | 291 | 2.25 |
| D:\claude\03_memory\CLAUDE-CODE | Memory cá nhân của Claude (03_memory) | 16 | 0.03 |
| D:\claude\03_memory\CLAUDE-CODE-viet-motion | Memory cá nhân của Claude (03_memory) | 32 | 0.21 |
| D:\claude\03_memory\CLAUDE-CONTENT | Memory cá nhân của Claude (03_memory) | 2 | 0.00 |
| D:\claude\04_kien-thuc\content | Dữ liệu/chiến lược kênh, analytics IG/TikTok (04_kien-thuc\content) | 10 | 0.18 |
| D:\claude\04_kien-thuc\notes-capcut | Ảnh (chụp màn hình, ảnh người, footage mẫu) — owner quyết | 12 | 6.14 |
| D:\claude\04_kien-thuc\tai-lieu-goc-viet | Ảnh (chụp màn hình, ảnh người, footage mẫu) — owner quyết | 3 | 0.55 |
| D:\claude\04_kien-thuc\tai-lieu-goc-viet | PDF tài liệu (có thể là tài liệu mua/của người khác) | 4 | 24.83 |
| D:\claude\05_kho-ref | Frame sheet / ảnh / clip chụp từ reel của creator khác — bản quyền | 426 | 124.65 |
| D:\claude\05_kho-ref | Transcript reel của creator khác — bản quyền | 113 | 0.17 |
| D:\claude\06_xuong\capcut-tools | Draft CapCut thử nghiệm (JSON lớn, chứa đường dẫn máy/media) | 2373 | 49.46 |
| D:\claude\06_xuong\viet-motion | Ảnh (chụp màn hình, ảnh người, footage mẫu) — owner quyết | 9 | 8.31 |
| D:\claude\06_xuong\xuong-thu | File project nhị phân (.blend/.aep) — owner quyết | 5 | 1.53 |
| D:\claude\07_asset\logo-magentx | Logo/intro thương hiệu MagentX — owner quyết | 16 | 7.64 |
| D:\claude\08_hoi-thoai | Trích hội thoại owner + Claude (08_hoi-thoai) | 1 | 0.00 |
| D:\claude\08_hoi-thoai\CLAUDE-CODE | Trích hội thoại owner + Claude (08_hoi-thoai) | 5 | 0.45 |
| D:\claude\08_hoi-thoai\CLAUDE-CODE-viet-motion | Trích hội thoại owner + Claude (08_hoi-thoai) | 3 | 1.89 |
| D:\claude\08_hoi-thoai\CLAUDE-CONTENT | Trích hội thoại owner + Claude (08_hoi-thoai) | 1 | 0.04 |
| D:\EDITOR-THOIDAIMOI\_log | Log máy (robocopy, báo cáo quét) — chứa đường dẫn máy; đề xuất không đưa | 3 | 0.00 |
| D:\EDITOR-THOIDAIMOI\01_PLUGIN\plugins\editor-thoidaimoi\kho-ref | Frame sheet / ảnh / clip chụp từ reel của creator khác — bản quyền | 587 | 166.88 |
| D:\EDITOR-THOIDAIMOI\01_PLUGIN\plugins\editor-thoidaimoi\kho-ref | Transcript reel của creator khác — bản quyền | 113 | 0.17 |
| D:\EDITOR-THOIDAIMOI\02_KIEN-THUC\notes-capcut | Ảnh (chụp màn hình, ảnh người, footage mẫu) — owner quyết | 12 | 6.14 |
| D:\EDITOR-THOIDAIMOI\03_SETTING\memory | Memory cá nhân của Claude (bản sao 03_SETTING\memory) | 48 | 0.34 |
| D:\EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu | Ảnh (chụp màn hình, ảnh người, footage mẫu) — owner quyết | 973 | 2,444.67 |
| D:\EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu | File project nhị phân (.blend/.aep) — owner quyết | 5 | 1.53 |
| D:\EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu | Video — owner quyết | 1 | 22.59 |
| D:\claude\04_kien-thuc\notes-capcut\CLAUDE HỌC.md (+2 bản sao) | Chứa email gmail cá nhân ở dòng 399 | 3 | ~0,1 |

Đề xuất mặc định của PIPELINE ENGINEER (owner có thể đổi):
1. **Memory (03_memory, 03_SETTING\memory) và hội thoại (08_hoi-thoai)**: KHÔNG đưa. Là nhật ký làm việc, có email cá nhân và đường dẫn máy; kiến thức chính đã được chắt vào BO-NAO.md và skill.
2. **Ảnh frame sheet + transcript reel của creator khác (kho-ref, ~1.013 ảnh, 226 transcript)**: KHÔNG đưa (bản quyền). DNA dạng chữ đã đưa (nhóm A) và trỏ link reel gốc.
3. **Dữ liệu kênh/analytics (content\)**: owner quyết; repo private nên rủi ro thấp, nhưng là dữ liệu kinh doanh.
4. **Skill higgsfield-*** (phương pháp Tigran/Victor): KHÔNG đưa nếu chưa hỏi quyền (theo chính ghi chú 00_DOC-TRUOC).
5. **Skill Remotion (291 file)**: KHÔNG copy; thay bằng submodule `remotion-dev/skills` (đã clone, commit `95b307d6c8b2`).
6. **xuong-thu\public\footage (958 ảnh, 2,44 GB)** + 1 video 22,6 MB: KHÔNG đưa (quá nặng cho Git; nếu cần thì Git LFS hoặc giữ ở Download Vault).
7. **Ảnh notes-capcut (12 ảnh/bản), ảnh người trong viet-motion\public\mv, logo MagentX (16 file, 7,6 MB), 5 file .blend, 4 PDF (24,8 MB)**: owner quyết từng nhóm.
8. **Draft CapCut thử nghiệm (2.373 JSON, 49 MB)**: KHÔNG đưa (dữ liệu tạm, chứa đường dẫn media máy cũ).
9. **_log**: KHÔNG đưa.
10. **CLAUDE HỌC.md (3 bản)**: đưa lên sau khi che email ở dòng 399 — owner xác nhận.

## 6. Quyết định khác cần owner

- **Đường dẫn chứa tên tài khoản Windows cũ** (`C:\Users\c***\…`): 469 lần trong 338 file nhóm A. Lựa chọn: (a) giữ nguyên (repo private, không phải bí mật); (b) thay bằng `%USERPROFILE%` trước khi push (tôi có thể viết script thay thế có dry-run, chỉ chạy trên staging, không đụng bản gốc).
- **Giữ cả 2 cây hay chỉ bản mới** (xem §2 trùng lặp).
- **Có thêm Git LFS cho ảnh không** (nếu owner muốn đưa ảnh của chính mình).
- Có muốn submodule cho cả nhóm §4c không (đề xuất: không, chỉ bảng link).

## 7. Tổng dung lượng nếu duyệt theo đề xuất mặc định

- owner-kb/: **1.911 file, 18,63 MB** (+3 file CLAUDE HỌC.md sau khi che email).
- repos/: 32 submodule (27 §4a + 5 §4b) → chỉ thêm `.gitmodules` + 32 gitlink (< 10 KB). Nếu người clone chạy `git submodule update --depth 1`: ~1,0 GB (trong đó hyperframes ~577 MB, mg-styles-15 ~570 MB chưa đo trên GitHub).

## 8. Kiểm tra trước khi push (checklist cho Director)

1. Chạy lại `tools/scan.ps1` trên thư mục staging cuối cùng — mong đợi 0 hit loại token/key/cookie.
2. So số file với `_MANIFEST-STAGING.csv` (1.911 dòng).
3. `git lfs`/file >50 MB: không có file nào >1 MB trong owner-kb (lớn nhất ~0,6 MB).
4. Không có thư mục `_RIENG-TU`, `03_memory`, `08_hoi-thoai`, `07_asset\font|sfx|preset-capcut` trong staging.
