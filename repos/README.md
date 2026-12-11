# repos/ — repo bên thứ ba (git submodule)

Chỉ lưu con trỏ (URL + commit), không copy code. Tải về khi cần: `git submodule update --init --depth 1 repos/<tên>`.
Đọc LICENSE của từng repo trước khi dùng. Repo **không có LICENSE** = mặc định giữ mọi quyền: chỉ đọc để học, không copy code.

## 4. Repo bên thứ ba

Bản clone tham khảo (depth 1, ẩn danh, LFS tắt) ở `<DOWNLOAD-VAULT>\06_PIPELINE\2026-12-11_owner-kb-repos\` — mỗi repo có `_MANIFEST.md`; tổng hợp ở `README.md` và `_clone-log.csv` của thư mục đó. License đọc từ file LICENSE trên GitHub (raw.githubusercontent.com qua web_fetch, 2026-12-11).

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
