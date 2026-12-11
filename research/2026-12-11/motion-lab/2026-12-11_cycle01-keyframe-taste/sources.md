# Nguồn — vòng R&D 01, keyframe taste (MOTION LAB)

Ngày truy cập mọi nguồn: **2026-12-11**. Nguồn của owner chỉ đọc, giữ nhãn gốc (L1). Nguồn web: công cụ `web_search` (provider parallel-free) + `web_fetch` + `browser` (tab riêng "motion-lab-mixkit", đã đóng).

## 1. Ghi chú của owner (lần giao 1–2, đã đọc)

| Nguồn | Ngày ghi | Phần đã đọc |
|---|---|---|
| `D:\claude\BO-NAO.md` | 16/11/2026 | §0, §B (B1–B8), §A7 |
| `D:\claude\03_memory\CLAUDE-CODE-viet-motion\keyframe-gu-viet.md` | 13–15/11/2026 | toàn bộ |
| `D:\claude\05_kho-ref\_GU-MG-SAAS.md` | 14/11/2026 | toàn bộ |
| `D:\claude\05_kho-ref\_THU-VIEN-LOOK.md` | 10–11/11/2026 | toàn bộ |
| `D:\claude\05_kho-ref\_KIEN-THUC-nguyen-ly-motion.md` | 09/11/2026 | toàn bộ |
| `D:\claude\05_kho-ref\_KIEN-THUC-gu-viet-chieu-sau-mem.md` | 11/11/2026 | đầu file, 3.1–3.4, V2.1–V2.5 |
| `D:\claude\05_kho-ref\_KIEN-THUC-saas-animation-AE.md` | 13/11/2026 | ~65/896 dòng đầu |
| `D:\claude\01_luat\viet-motion\CLAUDE.md` | 09/11/2026 | Luật cứng, VIỆT POP, Gu chuyển động, Luật kỹ thuật |
| `D:\EDITOR-THOIDAIMOI\…\skills\dung-mg-ae\SKILL.md` + `references\keyframe-easing.md`, `extendscript-bay.md`, `qc.md` + `scripts\kf.jsx`, `qc-frames.jsx` | 08/12/2026 | toàn bộ |
| `D:\EDITOR-THOIDAIMOI\02_KIEN-THUC\HIEU4_uiux-motion-digest.md` | 08/12/2026 | toàn bộ |

**Không đọc** (ghi để vòng sau): `INDEX.md`, `_MAU-DNA.md`, `F_motion-craft.md`, `G_transitions-ui-motion.md`, 4 file `_KIEN-THUC-*` còn lại, phần còn lại của `_KIEN-THUC-saas-animation-AE.md`, `audit-keys.jsx`, `ae-run.ps1`, `nangluong.py`. Không đọc `D:\claude\_RIENG-TU` (cấm).

## 2. Tài liệu scripting After Effects (lần giao 2)

| Nguồn | Dùng cho |
|---|---|
| https://ae-scripting.docsforadobe.dev/other/keyframeease/ | KeyframeEase(speed, influence) |
| https://ae-scripting.docsforadobe.dev/item/compitem/ | motionBlur, shutterAngle, samples; không có `saveFrameToPng` |
| https://raw.githubusercontent.com/docsforadobe/after-effects-scripting-guide/master/docs/property/property.md | setTemporalEaseAtKey … |

## 3. Trang web đã ĐỌC ở lần giao 3 (55 mục)

| # | Trang | URL | Tác giả / nền tảng | Ngày đăng | File lưu (`07_docs-refs\web\<tên>_2026-12-11.txt`) | Dùng cho |
|---|---|---|---|---|---|---|
| 1 | Material 3 motion tokens (_md-sys-motion.scss) | https://raw.githubusercontent.com/material-components/material-web/main/tokens/versions/latest/sass/_md-sys-motion.scss | Google, Apache-2.0 | không ghi (v34.0.21) | m3scss | D: duration/easing/spring |
| 2 | Carbon motion tokens.ts | https://raw.githubusercontent.com/carbon-design-system/carbon/main/packages/motion/src/tokens.ts | IBM | không ghi | carbon | D |
| 3 | Carbon Motion overview (có cột After Effects) | https://carbondesignsystem.com/elements/motion/overview/ | IBM | 2026-08-12 (theo kết quả tìm) | carbonov | D: xác nhận công thức influence |
| 4 | Carbon motion.tokens.json | https://raw.githubusercontent.com/carbon-design-system/carbon/main/packages/motion/tokens/motion.tokens.json | IBM, Apache-2.0 | không ghi | (lưu trong 09_PRESETS) | D/F |
| 5 | Fluent curves.ts | https://raw.githubusercontent.com/microsoft/fluentui/master/packages/tokens/src/global/curves.ts | Microsoft, MIT | không ghi | fluentcurves | D |
| 6 | Fluent durations.ts | https://raw.githubusercontent.com/microsoft/fluentui/master/packages/tokens/src/global/durations.ts | Microsoft, MIT | không ghi | fluentdur | D |
| 7 | Timing and easing – Windows apps | https://learn.microsoft.com/en-us/windows/apps/design/motion/timing-and-easing | Microsoft Learn | cập nhật 2026-06-27 | mslearn | D |
| 8 | HIG Motion (JSON tài liệu) | https://developer.apple.com/tutorials/data/design/human-interface-guidelines/motion.json | Apple | không ghi | apple-hig-motion-json | D/E |
| 9 | SwiftUI Animation.default (JSON) | https://developer.apple.com/tutorials/data/documentation/swiftui/animation/default.json | Apple | không ghi | (file tạm của web_fetch) | D: response 0,55, damping 1,0 |
| 10 | SwiftUI spring(duration:bounce:) / smooth / bouncy (JSON) | https://developer.apple.com/tutorials/data/documentation/swiftui/animation/smooth.json | Apple | không ghi | — | D |
| 11 | Executing UX Animations: Duration and Motion Characteristics | https://www.nngroup.com/articles/animation-duration/ | NN/g | 2020-02-09 | nng | D |
| 12 | How fast should your UI animations be? | https://valhead.com/2016/05/05/how-fast-should-your-ui-animations-be/ | Val Head | 2016-05-05 | valhead | D |
| 13 | Graph Editor in After Effects | https://schoolofmotion.com/blog/graph-editor-after-effects | School of Motion | 2019-06-04 | somgraph | D |
| 14 | Apply and control speed changes (Easy Ease = 33,33 %) | https://helpx.adobe.com/after-effects/desktop/animate-in-after-effects/speed-between-keyframes/speed.html | Adobe | 2026-07-02 | adobespeed | D |
| 15 | Composition basics (motion blur settings) | https://helpx.adobe.com/after-effects/desktop/work-with-compositions/composition-settings/composition-basics.html | Adobe | 2026-07-02 | adobecomp | D |
| 16 | Easing in the AE Graph Editor (skill reference) | https://github.com/iart-ai/motion-design-skills/blob/main/skills/animation-principles/references/easing-graph-editor.md | iart-ai | không ghi | iart | D |
| 17 | The Bounce and Overshoot Animation Trick | https://mtmograph.com/blogs/tools/the-bounce-and-overshoot-animation-trick-every-motion-designer-should-know | Mt. Mograph | 2026-04-20 | mtmograph | D |
| 18 | Keyframe Overshoot expression (Dan Ebberts) | https://reelsmart.co/expression-library/keyframe-overshoot | ReelSmart / Dan Ebberts | không ghi | reelsmart | D: biên độ phụ thuộc vận tốc key vào |
| 19 | Spring Animation: Bounce Values | https://brainy.ink/paper/spring-animation-bounce | brainy.ink | 2026-12-07 | brainy_spring | D: bảng bounce → % vượt |
| 20 | Springs and Bounces in Native CSS (linear()) | https://www.joshwcomeau.com/animation/linear-timing-function/ | Josh W. Comeau | không ghi | comeau_linear | D |
| 21 | review-animations/STANDARDS.md | https://github.com/emilkowalski/skills/blob/main/skills/review-animations/STANDARDS.md | Emil Kowalski, MIT | cập nhật 2026-12-10 (repo) | emil_std | D/E |
| 22 | animate/SKILL.md | https://github.com/emilkowalski/skills/blob/main/skills/animate/SKILL.md | Emil Kowalski, MIT | như trên | emil_animate | E |
| 23 | Great Animations | https://emilkowal.ski/ui/great-animations | Emil Kowalski | không ghi | emil_great | E |
| 24 | Stagger choreography (skill) | https://github.com/AgentsORG/design-engineering/blob/main/skills/design-engineering/references/motion/stagger-choreography.md | AgentsORG | không ghi | stagger | D |
| 25 | Material Design 1 – Duration & easing | https://m1.material.io/motion/duration-easing.html | Google | không ghi | m1 | D (không trích được số) |
| 26 | Screen Studio – Auto Zoom | https://screen.studio/guide/auto-zoom | Screen Studio | không ghi | ssauto | E |
| 27 | Screen Studio – Adding & Editing zooms | https://screen.studio/guide/adding-editing-zooms | Screen Studio | không ghi | ssedit | E |
| 28 | Screen Studio – Animations | https://screen.studio/guide/animations | Screen Studio | không ghi | ss_anim | E |
| 29 | Screen Studio – Cursor | https://screen.studio/guide/cursor | Screen Studio | không ghi | ss_cursor | E |
| 30 | Screen Studio – Manual Zoom | https://screen.studio/guide/manual-zoom | Screen Studio | không ghi | ss_manual | E |
| 31 | How Does Screen Studio Auto-Zoom Work? | https://cubix.design/resources/how-does-screen-studio-auto-zoom-work | Cubix (đối thủ, có quảng cáo) | 2026-08-18 | cubix | E |
| 32 | Auto zoom screen recording explained | https://getdolly.app/blog/auto-zoom-explained | Dolly | 2026-10-13 | dolly_autozoom | E |
| 33 | Screen-Studio-Effects README | https://github.com/pythonlearner1025/Screen-Studio-Effects | pythonlearner1025 (không license) | đẩy 2026-07-14 | ss_effects_gh | E |
| 34 | How to Add Smooth Zoom and Pan to Screen Recordings | https://tenzen.studio/blog/smooth-zoom-pan-screen-recording | Tenzen Studio | 2026-08-01 | tenzen | E |
| 35 | How to Zoom In on a Screen Recording | https://zoomcap.live/blog/how-to-zoom-in-on-a-screen-recording | ZoomCap | 2026-09-28 | zoomcap | E |
| 36 | How to Add Auto Zoom to Screen Recordings | https://poindeo.com/blog/how-to-add-auto-zoom-to-screen-recordings | Poindeo | 2026-09-08 | poindeo | E |
| 37 | Linear Pulse – a motion breakdown | https://impractical.ai/launch-videos/linear-pulse | Impractical | không ghi | linear_impr | E |
| 38 | Linear Diffs Launch Video (2026) shot-by-shot | https://cutsheet.studio/launch-videos/linear-diffs-launch-video-2026 | Cutsheet | 2026 | linear_cut | E |
| 39 | How Linear makes its launch videos | https://www.frame24.app/blog/how-linear-makes-launch-videos | Frame24 | 2026-09-20 | linear_frame24 | E |
| 40 | Designing Depth | https://rauno.me/craft/depth | Rauno Freiberg | không ghi | rauno_depth | E |
| 41 | Invisible Details of Interaction Design | https://rauno.me/craft/interaction-design | Rauno Freiberg | 2023-07 | rauno_ix | E |
| 42 | apple-demo-video README (đo 3 phim Apple) | https://github.com/wilsonwu-ai/apple-demo-video | wilsonwu-ai (không license) | đẩy 2026-11-08 | apple_demo | E |
| 43 | Liquid Glass for After Effects | https://www.toolsformotion.com/liquid-glass | ToolsForMotion | không ghi | tfm_glass | E |
| 44 | Liquid Glass effect in After Effects (LiquidGlass Pro) | https://adobebasics.com/blogs/news/liquid-glass-effect-after-effects | adobebasics | 2026-12-01 | adobebasics_glass | E |
| 45 | Apple Style Motion Graphics in After Effects | https://trydemotion.com/blog/after-effects-keyword-settings | DEmotion (Harsh Kapoor) | 2026-04-20, cập nhật 2026-11-07 | demotion_apple | E |
| 46 | Apple Style UI Motion Graphics Tutorial | https://trydemotion.com/blog/apple-style-ui-motion-graphics | DEmotion | không ghi | demotion_apple_ui | E |
| 47 | Animate a Cursor and Click in After Effects | https://trydemotion.com/blog/cursor-click-animation-after-effects | DEmotion | không ghi | demotion_cursor | E |
| 48 | Seamless Zoom Transitions in AE | https://aftereffectscloud.com/2026/08/11/how-to-create-seamless-zoom-transitions-in-adobe-after-effects-zoom-into-one-scene-and-fly-out-of-another | aftereffectscloud | 2026-08-11 | aecloud_zoom | E: zoom 100→500–1200 % trong 10–20 fr, CC Radial Fast Blur 0→50→0 |
| 49 | Apple-Style Motion Graphics in Premiere Pro | https://www.captionplug.com/blog/apple-style-motion-graphics-premiere-pro | Caption Plug | 2026-09-14 | captionplug_apple | E |
| 50 | How to Create SaaS UI Animations in AE | https://dreamchaser.me/post.php?slug=saas-ui-animation-after-effects | Dream Chaser | 2025-03-20 | dreamchaser | E |
| 51 | Exploded UI panels (skill) | https://github.com/vargHQ/skills/blob/main/app-ui-mockups/references/exploded-ui-panels.md | vargHQ | không ghi | varg_exploded | E |
| 52 | ui-perspective-shots README | https://github.com/pritamux/ui-perspective-shots | pritamux | không ghi | pritamux | E |
| 53 | Mixkit item 578 + trang download + License modal (qua browser tab riêng) | https://mixkit.co/free-after-effects-templates/zoom-in-and-up-578/ | Mixkit/Envato | không ghi | — | F |
| 54 | Mixkit listing (zoom, motion blur, transitions AE/Premiere/Resolve, call-outs) | https://mixkit.co/free-after-effects-templates/transitions/ | Mixkit | không ghi | — | F |
| 55 | GitHub API (license) cho 10 repo | https://api.github.com/repos/<owner>/<repo> | GitHub | — | — | F: kiểm license |

## 4. Nhật ký tìm kiếm (56 truy vấn, 398 URL khác nhau trong kết quả)

Mỗi dòng là một kết quả tìm kiếm **chưa chắc đã đọc** (L0 cho đến khi được đọc ở mục 3). Giữ lại để vòng sau và RADAR dùng.

**Truy vấn:** "Material Design 3 motion easing and duration tokens emphasized decelerate cubic-bezier"

- Easing and duration – Material Design 3 — https://m3.material.io/styles/motion/easing-and-duration/tokens-specs
- material-components/material-web/tokens/versions/latest/sass/_md-sys-motion.scss — https://github.com/material-components/material-web/blob/main/tokens/versions/latest/sass/_md-sys-motion.scss
- Easing and duration – Material Design 3 — https://m3.material.io/styles/motion/easing-and-duration/applying-easing-duration
- Speed - Material Design — https://material.io/design/motion/speed
- material-components-web/packages/mdc-tokens/v0_161/_md-sys-motion.scss at master · material-components/materia — https://github.com/material-components/material-components-web/blob/master/packages/mdc-tokens/v0_161/_md-sys-motion.scss
- flutter/flutter/packages/flutter/lib/src/material/motion.dart — https://github.com/flutter/flutter/blob/master/packages/flutter/lib/src/material/motion.dart
- emphasizedDecelerate constant - Easing class - material library - Dart API — https://api.flutter.dev/flutter/material/Easing/emphasizedDecelerate-constant.html
- Motion – Material Design 3 — https://m3.material.io/styles/motion/overview/specs

**Truy vấn:** "Material Design 3 duration tokens short1 medium2 long ms"

- Easing and duration – Material Design 3 — https://m3.material.io/styles/motion/easing-and-duration/tokens-specs
- Durations class - material library - Dart API — https://api.flutter.dev/flutter/material/Durations-class.html
- Easing and duration: Tokens & specs - Motion - Styles / Material Design 3 Guidelines — https://www.getbook.com/en/book/material-design-3/styles/motion/easing-and-duration/tokens-specs
- material-web/tokens/versions/latest/sass/_md-sys-motion.scss at v2.5.0 · material-components/material-web · Gi — https://github.com/material-components/material-web/blob/v2.5.0/tokens/versions/latest/sass/_md-sys-motion.scss
- flutter/packages/packages/material_ui/lib/src/generated/motion_defaults_m3.g.dart — https://github.com/flutter/packages/blob/main/packages/material_ui/lib/src/generated/motion_defaults_m3.g.dart
- compose-skill/skills/compose-expert/references/material3-motion.md at master · aldefy/compose-skill · GitHub — https://github.com/aldefy/compose-skill/blob/master/skills/compose-expert/references/material3-motion.md
- Material Design duration scale — Etesie — https://etesie.com/design/material/motion/use/duration
- medium2 constant - Durations class - material library - Dart API — https://api.flutter.dev/flutter/material/Durations/medium2-constant.html

**Truy vấn:** "Apple Human Interface Guidelines motion"

- Motion / Apple Developer Documentation — https://developer.apple.com/design/human-interface-guidelines/foundations/motion
- Gyroscope and accelerometer / Apple Developer Documentation — https://developer.apple.com/design/human-interface-guidelines/gyro-and-accelerometer
- Motion / Apple Developer Documentation — https://developer.apple.com/design/human-interface-guidelines/motion?changes=_4
- Motion / Apple Developer Documentation — https://developer.apple.com/design/human-interface-guidelines/motion?changes=latest_major
- Animations / Apple Developer Documentation — https://developer.apple.com/documentation/technologyoverviews/animations
- Gestures / Apple Developer Documentation — https://developer.apple.com/design/human-interface-guidelines/gestures
- Designing Fluid Interfaces - WWDC18 - Videos - Apple Developer — https://developer.apple.com/videos/play/wwdc2018/803?time=76 (đăng 2018-06-06)
- Motion / Apple Developer Documentation — https://developer.apple.com/design/human-interface-guidelines/motion?changes=lat_2_6_6_8

**Truy vấn:** "SwiftUI spring animation default response dampingFraction smooth snappy bouncy duration bounce"

- default / Apple Developer Documentation — https://developer.apple.com/documentation/swiftui/animation/default
- spring(response:dampingFraction:blendDuration:) / Apple Developer Documentation — https://developer.apple.com/documentation/SwiftUI/Animation/spring(response:dampingFraction:blendDuration:)
- spring(duration:bounce:blendDuration:) / Apple Developer Documentation — https://developer.apple.com/documentation/SwiftUI/Animation/spring(duration:bounce:blendDuration:)
- spring(response:dampingFraction:blendDuration:) / Apple Developer Documentation — https://developer.apple.com/documentation/swiftui/animation/spring(response:dampingfraction:blendduration:)
- spring(duration:bounce:blendDuration:) / Apple Developer Documentation — https://developer.apple.com/documentation/swiftui/animation/spring(duration:bounce:blendduration:)
- init (duration:bounce:) / Apple Developer Documentation — https://developer.apple.com/documentation/swiftui/spring/init(duration:bounce:)
- Explore SwiftUI animation - WWDC23 - Videos - Apple Developer — https://developer.apple.com/videos/play/wwdc2023/10156/?time=1045 (đăng 2023-06-07)
- How to create a spring animation - a free SwiftUI by Example tutorial — https://www.hackingwithswift.com/quick-start/swiftui/how-to-create-a-spring-animation (đăng 2023-06-16)

**Truy vấn:** "IBM Carbon design system motion productive expressive duration easing cubic-bezier"

- https://carbondesignsystem.com/guidelines/motion/overview — https://carbondesignsystem.com/guidelines/motion/overview (đăng 2026-08-12)
- Carbon Design System — https://carbondesignsystem.com/elements/motion/overview?trk=public_post_comment-text
- Motion - Carbon Design System — https://carbondesignsystem.com/elements/motion/code/
- carbon-design-system/carbon/packages/motion/tokens/motion.tokens.json — https://github.com/carbon-design-system/carbon/blob/main/packages/motion/tokens/motion.tokens.json
- carbon-design-system/carbon/packages/motion/src/tokens.ts — https://github.com/carbon-design-system/carbon/blob/main/packages/motion/src/tokens.ts
- carbon/packages/motion/README.md at main · carbon-design ... — https://github.com/carbon-design-system/carbon/blob/main/packages/motion/README.md
- carbon-design-system/carbon/packages/motion/index.scss — https://github.com/carbon-design-system/carbon/blob/main/packages/motion/index.scss
- Motion — https://www.carbondesignsystem.com/building-blocks/foundations/motion/choreography (đăng 2026-08-12)

**Truy vấn:** "Microsoft Fluent 2 motion duration easing curves"

- Motion - Fluent 2 Design System — https://fluent2.microsoft.design/motion
- Microsoft Fluent 2 motion example: Accelerate · Steal Unfairly — https://www.unfairly.ai/steal/microsoft-fluent-motion-curves
- microsoft/fluentui/packages/react-components/react-motion/library/src/motions/motionTokens.ts — https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-motion/library/src/motions/motionTokens.ts
- microsoft/fluentui/packages/react-components/react-motion/stories/src/Motion/CustomMotion.stories.tsx — https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-motion/stories/src/Motion/CustomMotion.stories.tsx
- Timing and easing - Windows apps / Microsoft Learn — https://learn.microsoft.com/en-us/windows/apps/design/motion/timing-and-easing (đăng 2024-09-18)
- microsoft/fluentui/packages/theme/src/motion/AnimationStyles.ts — https://github.com/microsoft/fluentui/blob/master/packages/theme/src/motion/AnimationStyles.ts
- microsoft/fluentui/packages/theme/src/motion/FluentMotion.ts — https://github.com/microsoft/fluentui/blob/master/packages/theme/src/motion/FluentMotion.ts
- fluentui/packages/tokens/src/global/curves.ts at ... - GitHub — https://github.com/microsoft/fluentui/blob/master/packages/tokens/src/global/curves.ts

**Truy vấn:** "Nielsen Norman Group animation duration UI 100 500 ms"

- Executing UX Animations: Duration and Motion Characteristics - NN/G — https://www.nngroup.com/articles/animation-duration (đăng 2020-02-09)
- How long should a UI animation take? — Code That Moves — https://codethatmoves.com/blog/ui-animation-duration (đăng 2026-07-08)
- Animation Duration UX: 13 Timing Rules With Real Numbers / AI CSS Animations — https://www.aicssanimations.com/guides/ui-animation-duration-guide (đăng 2026-11-01)
- Interface Animation Duration and Easing / Belownil — https://www.belownil.com/en/blog/motion-with-purpose-easing-and-duration (đăng 2026-08-13)
- How fast should your UI animations be? / Val Head — https://valhead.com/2016/05/05/how-fast-should-your-ui-animations-be (đăng 2016-05-05)
- The UX of Animation — Cantina — https://cantina.co/the-ux-of-animation (đăng 2019-06-12)
- Animation principles for UX and UI designers / Ripplix — https://www.ripplix.com/blog/ui-animation-principles (đăng 2026-05-21)
- How long should a UI animation take? — ShotCanvas Blog — https://shotcanvas.app/blog/animation-duration (đăng 2026-10-18)

**Truy vấn:** "School of Motion graph editor speed graph value graph easing influence"

- The MoGraph Secret Weapon: Using the Graph Editor in After Effects — https://schoolofmotion.com/blog/graph-editor-after-effects (đăng 2019-06-04)
- Tutorial: Intro to the Graph Editor in After Effects — https://schoolofmotion.com/blog/intro-to-the-graph-editor-in-after-effects (đăng 2018-01-05)
- 3 Pro Tips for After Effects Beginners — https://schoolofmotion.com/blog/3-pro-tips-after-effects-beginners (đăng 2020-03-13)
- Using the Graph Editor in Cinema 4D — https://schoolofmotion.com/blog/graph-editor-in-cinema-4d (đăng 2018-03-09)
- Animation Bootcamp / School of Motion — https://schoolofmotion.com/courses/animation-bootcamp
- Tutorial: Flow for After Effects Review — https://schoolofmotion.com/blog/flow-after-effects (đăng 2018-01-05)
- Apply and control speed changes in After Effects / After Effects — https://helpx.adobe.com/after-effects/desktop/animate-in-after-effects/speed-between-keyframes/speed.html (đăng 2026-07-02)
- After Effects 101: Basic Keyframe Types — https://schoolofmotion.com/blog/after-effects-keyframe-types (đăng 2018-05-24)

**Truy vấn:** "overshoot easing after effects how much percent motion design article"

- iart-ai/motion-design-skills/skills/animation-principles/references/easing-graph-editor.md — https://github.com/iart-ai/motion-design-skills/blob/main/skills/animation-principles/references/easing-graph-editor.md
- After Effects expression examples / After Effects - Adobe Inc. — https://helpx.adobe.com/au/after-effects/using/expression-examples.html (đăng 2026-07-02)
- Easing in Motion Design: Ease In, Ease Out & Graph Editor — https://motionimo.xyz/blog/easing-in-motion-design (đăng 2026-11-04)
- The Bounce and Overshoot Animation Trick Every Motion Designer Should Know / Mt. Mograph — https://mtmograph.com/blogs/tools/the-bounce-and-overshoot-animation-trick-every-motion-designer-should-know (đăng 2026-04-20)
- How to Create Bounce and Overshoot Expressions in Adobe After Effects – Adobe After Effects — https://aftereffectscloud.com/2026/08/09/how-to-create-bounce-and-overshoot-expressions-in-adobe-after-effects (đăng 2026-08-09)
- Animation TIP - Overshoot in After Effects / Bring Your Own ... — https://bringyourownlaptop.com/courses/animated-infographic-avideo-and-data-visualisation/animation-tip-over-shoot-in-after-effects (đăng 2026-09-18)
- How to animate number counters in after effects / OlafMotion — https://olafmotion.com/tutorials/how-to-animate-number-counters-in-after-effects (đăng 2026-10-30)
- Easing in After Effects: Easy Ease (F9) & Graph Editor / OlafMotion — https://olafmotion.com/tutorials/how-to-use-graph-editor (đăng 2026-02-14)

**Truy vấn:** "Screen Studio auto zoom smooth cursor how it works"

- Auto Zoom / Screen Studio — https://screen.studio/guide/auto-zoom
- Screen.Studio Review - Revolutionize Your Video Content — https://www.bitdoze.com/screen-studio-review (đăng 2023-04-04)
- Screen recorder with automatic zoom / Screen Studio — https://screen.studio/create/screen-recorder-with-automatic-zoom
- Auto zoom screen recording explained — Dolly — https://getdolly.app/blog/auto-zoom-explained (đăng 2026-10-13)
- Instant Zoom / Screen Studio — https://screen.studio/guide/instant-zoom
- How Does Screen Studio Auto-Zoom Work? (Technical Guide) — https://cubix.design/resources/how-does-screen-studio-auto-zoom-work (đăng 2026-08-18)
- Mac screen recorder / Screen Studio — https://screen.studio/create/mac-screen-recorder
- Adding & Editing zooms / Screen Studio — https://screen.studio/guide/adding-editing-zooms

**Truy vấn:** "Apple Liquid Glass design WWDC 2025 motion"

- Meet Liquid Glass - WWDC25 - Videos - Apple Developer — https://developer.apple.com/videos/play/wwdc2025/219?time=1030 (đăng 2025-06-09)
- WWDC25: Meet Liquid Glass / Apple - YouTube — https://www.youtube.com/watch?v=IrGYUq1mklk (đăng 2025-06-09)
- Build a SwiftUI app with the new design - WWDC25 - Videos - Apple Developer — https://developer.apple.com/videos/play/wwdc2025/323?time=1291 (đăng 2025-06-09)
- Platforms State of the Union - WWDC25 - Videos - Apple Developer — https://developer.apple.com/videos/play/wwdc2025/102?time=2623 (đăng 2025-06-09)
- Build a SwiftUI app with the new design - WWDC25 - Videos - Apple Developer — https://developer.apple.com/videos/play/wwdc2025/323 (đăng 2025-06-09)
- Build a UIKit app with the new design - WWDC25 - Videos - Apple Developer — https://developer.apple.com/videos/play/wwdc2025/284/?time=1432 (đăng 2025-06-09)
- Get to know the new design system - WWDC25 - Videos - Apple Developer — https://developer.apple.com/videos/play/wwdc2025/356?time=670 (đăng 2025-06-09)
- Build a UIKit app with the new design - WWDC25 - Videos - Apple Developer — https://developer.apple.com/videos/play/wwdc2025/284/ (đăng 2025-06-09)

**Truy vấn:** "Apple style product video motion graphics breakdown after effects"

- Learn Apple Style Motion Graphics in 20 minutes / After Effects - YouTube — https://www.youtube.com/watch?v=cpQzSKuEAkM (đăng 2026-03-04)
- Apple-Style Motion Graphics in Premiere Pro / Caption Plug — https://www.captionplug.com/blog/apple-style-motion-graphics-premiere-pro (đăng 2026-09-14)
- Apple Style Animation Guide: Create Stunning Apple Motion Graphics (2026) — https://trydemotion.com/blog/apple-style-animation-guide (đăng 2026-04-26)
- How to shoot cinematic tech videos like Apple / Manfrotto — https://www.manfrotto.com/us-en/stories/how-to-shoot-cinematic-tech-videos-like-apple (đăng 2025-09-08)
- How to shoot cinematic tech videos like Apple / Manfrotto — https://www.manfrotto.com/global-en/stories/how-to-shoot-cinematic-tech-videos-like-apple/ (đăng 2025-09-08)
- Apple Style Motion Graphics in After Effects / DEmotion Blog — https://trydemotion.com/blog/after-effects-keyword-settings (đăng 2026-04-20)
- Apple Style UI Motion Graphics Tutorial — 2026 Guide — https://trydemotion.com/blog/apple-style-ui-motion-graphics
- How to Edit Apple Style SAAS Animation in After Effects - YouTube — https://www.youtube.com/watch?v=PwKpspb3q0w (đăng 2025-12-25)

**Truy vấn:** "SaaS product launch video motion design breakdown Linear Stripe"

- Linear Releases Launch Video (2026): Shot-by-Shot Breakdown - Cutsheet — https://cutsheet.studio/launch-videos/linear-releases-launch-video-2026
- Linear Diffs Launch Video (2026): Shot-by-Shot Breakdown — https://cutsheet.studio/launch-videos/linear-diffs-launch-video-2026
- How Linear makes its launch videos — and how to copy it — https://www.frame24.app/blog/how-linear-makes-launch-videos (đăng 2026-09-20)
- SaaS launch video examples: 959 software launches, scene by scene · Launchscene — https://launchscene.app/saas-launch-video-examples
- Linear Pulse Feature Launch — a motion breakdown · Impractical — https://impractical.ai/launch-videos/linear-pulse
- 24 SaaS launch video examples, and what each does well — https://asapmotion.co/guides/saas-launch-video-examples
- Linear Launch Video Breakdown: Hook, Pacing & Motion Design / animatiQ — https://animatiq.ai/launch-directory/linear-1
- 12 Best B2B SaaS Launch Videos (2026) - topuxdesignagencies.com — https://www.topuxdesignagencies.com/blog/best-b2b-saas-launch-videos/ (đăng 2026-11-18)

**Truy vấn:** "free after effects animation presets ffx download license"

- Download 99+ Free Adobe After Effects Presets In 2024 — https://www.freevisuals.net/adobe-after-effects/presets
- 50+ Free Presets For After Effects: Top Animation, Text & Transition Packs — https://cssauthor.com/free-presets-for-after-effects/ (đăng 2025-03-18)
- Free After Effects Animation Presets — https://ask.video/article/after-effects/mpv-free-stuff-after-effects-animation-presets
- After Effects Free Presets — https://www.miracamp.com/learn/after-effects/free-presets (đăng 2025-10-20)
- 10 Free After Effects Type Animation Presets by The Creators - After Effects Presets / Motion Array — https://motionarray.com/after-effects-presets/10-free-after-effects-type-animation-presets-22466
- After Effects Presets Free / Motion Array — https://motionarray.com/after-effects-presets/free
- 30+ Best Free After Effects Presets & Effects in 2026 — Speckyboy — https://speckyboy.com/free-presets-after-effects/ (đăng 2026-09-05)
- 30+ Best Free Presets for After Effects in 2025 / DesignDrizzle / Free Resources for Web Designers, Developers — https://designdrizzle.com/best-free-presets-for-after-effects (đăng 2025-04-22)

**Truy vấn:** "free after effects transition presets download commercial use"

- Free After Effects Transitions Template Downloads / Mixkit — https://mixkit.co/free-after-effects-templates/transitions
- After Effects Glitch Transition / FreeVisuals — http://www.freevisuals.net/item/after-effects-glitch-transition
- 5 Best Free After Effects Transition Packs in 2026 — https://spotlightfx.com/blog/best-free-after-effects-transitions (đăng 2026-06-01)
- 6 Free-To-Download After Effects Transition Packs - EditingCorp — https://www.editingcorp.com/free-to-download-after-effects-transition-packs (đăng 2022-08-03)
- Free Glow Transition Preset / FreeVisuals — https://www.freevisuals.net/item/glow-transition-after-effects
- Free After Effects Transitions • Uppbeat — https://uppbeat.io/motion-graphics/category/after-effects/transitions
- Free After Effects Transitions - Camera, Glitch & Light Leaks — https://spotlightfx.com/free/after-effects-transitions
- Free After Effects Transitions - Camera, Glitch & Light Leaks — https://spotlightfx.com/free/plugins/after-effects-transitions

**Truy vấn:** "Mixkit free after effects templates license"

- Download Free After Effects Templates / Mixkit — https://mixkit.co/free-after-effects-templates
- Mixkit License / Mixkit — https://mixkit.co/license
- Terms / Mixkit — https://mixkit.co/terms/
- Free Video Editing Templates / Mixkit — https://mixkit.co/free-video-templates
- Mixkit - Awesome free assets for your next video project — https://mixkit.co/
- Free After Effects Video Template Downloads / Mixkit — https://mixkit.co/free-after-effects-templates/video
- Mixkit: free to use? License explained - NonCopyrighted — https://noncopyrighted.com/creator/mixkit/ (đăng 2026-09-28)
- Free After Effects After Template Downloads / Mixkit — https://mixkit.co/free-after-effects-templates/discover/after

**Truy vấn:** "Dan Ebberts inertial bounce expression overshoot"

- Keyframe Overshoot - ReelSmart Productions — https://reelsmart.co/expression-library/keyframe-overshoot
- Inertial Bounce expressions suddenly not working! - Adobe After Effects Expressions - Creative COW — https://creativecow.net/forums/thread/inertial-bounce-expressions-suddenly-not-working-2 (đăng 2026-12-01)
- Drop Bounce - ReelSmart Productions — https://reelsmart.co/expression-library/bounce
- Error in line 11 AE Inertial Bounce (Created by Dan Ebberts at motionscript.com) / Community — https://community.adobe.com/questions-529/error-in-line-11-ae-inertial-bounce-created-by-dan-ebberts-at-motionscript-com-62594 (đăng 2017-07-26)
- Expression in Transform effect properties / Community — https://community.adobe.com/questions-529/expression-in-transform-effect-properties-51581 (đăng 2023-05-25)
- Overshoot Bounce Out Expression Needed! - Adobe After Effects Expressions - Creative COW — https://creativecow.net/forums/thread/bounce-out-expression-needed (đăng 2026-12-01)
- motion-design-with-claude-and-codex/skills/aftereffects-motion/references/expressions.md at main · LobzyJay/mo — https://github.com/LobzyJay/motion-design-with-claude-and-codex/blob/main/skills/aftereffects-motion/references/expressions.md
- After Effects Expression Code List and Example — https://blog.motionisland.com/after-effects-expressions-list-and-examples/ (đăng 2021-06-12)

**Truy vấn:** "easings.net easeOutExpo cubic-bezier"

- easings.net/src/easings.yml at master · ai/easings.net · GitHub — https://github.com/ai/easings.net/blob/master/src/easings.yml
- https://raw.githubusercontent.com/ai/easings.net/m... — https://raw.githubusercontent.com/ai/easings.net/master/src/easings.yml
- Out Expo — https://www.easings.dev/out-expo
- easings.net/src/easings/easingsFunctions.ts at master · ai/easings.net · GitHub — https://github.com/ai/easings.net/blob/master/src/easings/easingsFunctions.ts
- Easing Functions Cheat Sheet — https://easings.net/
- easings-css - npm — https://www.npmjs.com/package/easings-css
- easeOutExpo constant - Curves class - animation library - Dart API — https://api.flutter.dev/flutter/animation/Curves/easeOutExpo-constant.html
- A collection of easing functions to use in CSS animations. Functions taken from easings.net · GitHub — https://gist.github.com/tzachyrm/cf83adf77246ec938d1b

**Truy vấn:** "Disney 12 principles of animation applied to UI motion design"

- UI Animation—How to Apply Disney’s 12 Principles of Animation to UI Design / IxDF — https://www.interaction-design.org/literature/article/ui-animation-how-to-apply-disney-s-12-principles-of-animation-to-ui-design (đăng 2022-09-20)
- What Is UI Animation? — updated 2026 / IxDF — https://ixdf.org/literature/topics/ui-animation (đăng 2024-01-22)
- UI Animation—How to Apply Disney’s 12 Principles of Animation to UI Design — https://ixdf.org/literature/article/ui-animation-how-to-apply-disney-s-12-principles-of-animation-to-ui-design (đăng 2022-09-20)
- Applying Disney's basic principles of animation to UI design / Dribbble Design Blog — https://dribbble.com/stories/2020/07/27/disney-principles-of-animation-ui-interactions (đăng 2020-07-27)
- Disney’s 12 principles of animation, exemplified in UX design — https://uxdesign.cc/disneys-12-principles-of-animation-exemplified-in-ux-design-5cc7e3dc3f75 (đăng 2024-04-03)
- How to use Disney’s 12 Motion Principles in Designing Interface Animations / Break Free Graphics — https://www.breakfreegraphics.com/design-blog/how-to-use-disneys-12-motion-principles-in-designing-interface-animations (đăng 2020-08-05)
- What Disney's Classic Animation Principles Could Teach Web ... — https://www.fastcompany.com/3055811/what-disneys-classic-animation-principles-can-teach-us-about-great-web-design (đăng 2016-01-26)
- 如何用最经典的迪士尼动画设计原则赋予 UI 灵性？-腾讯云开发者社区-腾讯云 — https://cloud.tencent.com/developer/article/1676728 (đăng 2020-08-10)

**Truy vấn:** "Vercel Geist motion OR Linear app motion design principles easing"

- Web Interface Guidelines - vercel.com — https://vercel.com/design/guidelines
- Linear vs Vercel: two approaches to minimal motion / DesignMD — https://designmd.co/blog/linear-vs-vercel-motion
- Motion / Apple Developer Documentation — https://developer.apple.com/design/human-interface-guidelines/motion
- Vercel Geist Design System / DesignSystems.one — https://www.designsystems.one/design-systems/vercel-geist (đăng 2026-01-15)
- The Basics of easing / Articles — https://web.dev/articles/the-basics-of-easing
- Spinner — https://vercel.com/geist/spinner
- skill-geist-learning-labs/skills/geist-learning-lab/references/learning-animations.md at main · vercel-labs/sk — https://github.com/vercel-labs/skill-geist-learning-labs/blob/main/skills/geist-learning-lab/references/learning-animations.md
- Motion systems: how the best AI products animate / DesignMD — https://www.designmd.co/blog/motion-systems-how-ai-products-animate

**Truy vấn:** "github after effects ffx animation presets MIT license"

- GitHub - nelsondooley/after-effec — https://github.com/nelsondooley/after-effects-presets (đăng 2019-07-16)
- GitHub - Matoseb/after-effects-go — https://github.com/Matoseb/after-effects-goodies (đăng 2021-04-19)
- GitHub - GuyMicciche/AfterEffects — https://github.com/GuyMicciche/AfterEffects-FFX-Builder
- GitHub - marbou92/FFX-Compatibili — https://github.com/marbou92/FFX-Compatibility-Tool
- GitHub - Monarchix/operator-ae-ex — https://github.com/Monarchix/operator-ae-extension (đăng 2026-06-22)
- GitHub - akshaymalagi1997/My-Proj — https://github.com/akshaymalagi1997/My-Projects
- GitHub - Elguajo/FFX2GIF: Легкове — https://github.com/Elguajo/ffx2gif
- GitHub - rendertom/PseudoEffect: — https://github.com/rendertom/PseudoEffect

**Truy vấn:** "github after effects easing expressions penner license"

- AfterEffects-ScriptPackage/Ease a — https://github.com/DerGrosseDaniel/AfterEffects-ScriptPackage/blob/master/Ease%20and%20wizz/Ease%20and%20wizz.jsx
- GitHub - motiondeveloper/eKeys: � — https://github.com/motiondeveloper/eKeys (đăng 2019-02-12)
- After Effects: Penner Easing Func — https://dev.to/kocreative/after-effects-favourite-expressions-part-2-penner-easing-functions-1kb (đăng 2024-07-12)
- Robert Penner's Easing Functions — https://robertpenner.com/easing/
- GitHub - meszmate/rebound: A free — https://github.com/meszmate/rebound
- GitHub - KyleSullivan321/kurve: F — https://github.com/KyleSullivan321/kurve
- GitHub - soylepanke/ae-expression — https://github.com/soylepanke/ae-expressions
- Interpolation - After Effects Exp — https://ae-expressions.docsforadobe.dev/general/interpolation/ (đăng 2025-01-28)

**Truy vấn:** "github after effects bounce overshoot expression preset ffx"

- GitHub - onderk-motion/AE-Express — https://github.com/onderk-motion/AE-Expressions
- After Effects Animation Expressio — https://gist.github.com/HandsomePhil/0c5b6144a6627d2e7abb9d55c0c5b5ff
- GitHub - soylepanke/ae-expression — https://github.com/soylepanke/ae-expressions
- AE-Expressions/Animation/Overshoo — https://github.com/onderk-motion/AE-Expressions/blob/master/Animation/Overshoot.expr
- Inertial Bounce - After Effects E — https://gist.github.com/animoplex/aafd6a157282351c8dfeea385d969ef2?permalink_comment_id=3997115
- motion-design-with-claude-and-cod — https://github.com/LobzyJay/motion-design-with-claude-and-codex/blob/main/skills/aftereffects-motion/references/expressions.md
- ae-mcp-bridge/skills/after-effect — https://github.com/justajazz/ae-mcp-bridge/blob/main/skills/after-effects-motion/RECIPES.md
- GitHub - ae-scripting/scripting-s — https://github.com/ae-scripting/scripting-snippets

**Truy vấn:** "Mixkit free after effects template smooth zoom transition"

- Free After Effects Zoom Template — https://mixkit.co/free-after-effects-templates/zoom
- Zoom In And Up - Free After Effec — https://mixkit.co/free-after-effects-templates/zoom-in-and-up-578
- Free After Effects Transitions Te — https://mixkit.co/free-after-effects-templates/transitions
- Free After Effects Motion Blur Te — https://mixkit.co/free-after-effects-templates/motion-blur
- Free After Effects Transition Tem — https://mixkit.co/free-after-effects-templates/discover/transition
- Download Free After Effects Templ — https://mixkit.co/free-after-effects-templates
- Free After Effects Project Templa — https://mixkit.co/free-after-effects-templates/project?page=3
- Free After Effects Video Template — https://mixkit.co/free-after-effects-templates/video

**Truy vấn:** "Mixkit free premiere pro transitions mogrt"

- Free Premiere Pro Transitions Tem — https://mixkit.co/free-premiere-pro-templates/transitions?page=4
- Free Video Templates for Premiere — https://mixkit.co/free-premiere-pro-templates
- Free Premiere Pro Transitions Tem — https://mixkit.co/free-premiere-pro-templates/transitions
- Free Premiere Pro Free Transition — https://mixkit.co/free-premiere-pro-templates/discover/free-transitions
- Free Premiere Pro Transition Temp — https://mixkit.co/free-premiere-pro-templates/transition
- Free Premiere Pro Transitions Tem — https://mixkit.co/free-premiere-pro-templates/transitions?page=2
- Free Premiere Pro Mogrt Template — https://mixkit.co/free-premiere-pro-templates/mogrt?page=6
- Free Premiere Pro Mogrt Template — https://mixkit.co/free-premiere-pro-templates/mogrt?page=13

**Truy vấn:** "free DaVinci Resolve transitions macro github"

- GitHub - Siphon880gh/davinci-reso — https://github.com/Siphon880gh/davinci-resolve-scripter (đăng 2024-09-17)
- GitHub - mrJohnHolt/davinci-resol — https://github.com/mrJohnHolt/davinci-resolve-fusion-expressions
- Free DaVinci Resolve Transitions — https://mixkit.co/free-davinci-resolve-templates/transitions
- Seamless Transitions for DaVinci — https://gr44.gumroad.com/l/QTskK
- DaVinci Resolveの無料トランジション7選｜配布元と. — https://studiodive.info/archives/5172 (đăng 2020-03-18)
- GitHub - FusionPixelStudio/Free-D — https://github.com/FusionPixelStudio/Free-Davinci-Resolve-Tools
- GitHub - jdanna/Resolve_Tools_Pub — https://github.com/jdanna/Resolve_Tools_Public
- Blackmagic Forum • View topic - S — https://forum.blackmagicdesign.com/viewtopic.php?f=14&t=173195 (đăng 2022-12-25)

**Truy vấn:** "WWDC23 animate with springs bounce damping fraction duration"

- Animate with springs - WWDC23 - V — https://developer.apple.com/videos/play/wwdc2023/10158 (đăng 2023-06-09)
- Animate with springs - WWDC23 - V — https://developer.apple.com/videos/play/wwdc2023/10158/?time=1017 (đăng 2023-06-09)
- Explore SwiftUI animation - WWDC2 — https://developer.apple.com/videos/play/wwdc2023/10156 (đăng 2023-06-07)
- animate(springDuration:bounce:ini — https://developer.apple.com/documentation/uikit/uiview/animate(springduration:bounce:initialspringvelocity:delay:options:animations:completion:)
- GitHub - GetStream/swiftui-spring — https://github.com/GetStream/swiftui-spring-animations
- Animate with springs - WWDC23 - V — https://developer-mdn.apple.com/videos/play/wwdc2023/10158?time=1049 (đăng 2023-06-09)
- Wind your way through advanced an — https://developer.apple.com/videos/play/wwdc2023/10157 (đăng 2023-06-06)
- Effortless UI Spring Animations: — https://www.kvin.me/posts/effortless-ui-spring-animations (đăng 2024-08-21)

**Truy vấn:** "SwiftUI snappy bounce 0.15 bouncy 0.3 default duration 0.5"

- snappy(duration:extraBounce:) / A — https://developer.apple.com/documentation/swiftui/animation/snappy(duration:extrabounce:)
- Spring Animation: Bounce Values f — https://brainy.ink/paper/spring-animation-bounce (đăng 2026-12-07)
- snappy(duration:extraBounce:) / A — https://developer.apple.com/documentation/swiftui/spring/snappy(duration:extrabounce:)
- anomalyco/rune/demo/motion/swiftu — https://github.com/anomalyco/rune/blob/dev/demo/motion/swiftui.svg
- anomalyco/rune/crates/rune-motion — https://github.com/anomalyco/rune/blob/dev/crates/rune-motion/src/spring.rs
- beagle/plugins/beagle-ios/skills/ — https://github.com/existential-birds/beagle/blob/main/plugins/beagle-ios/skills/ios-animation-implementation/references/swiftui-animations.md
- SwiftUI Animation Curve Visualize — https://obelisk.club/tools/swiftui-animation-curves
- bouncy(duration:extraBounce:) / A — https://developer.apple.com/documentation/swiftui/animation/bouncy(duration:extrabounce:)

**Truy vấn:** "Screen Studio zoom animation speed setting cursor smoothing"

- Animations / Screen Studio <<<END — https://screen.studio/guide/animations
- Instant Zoom / Screen Studio <<<E — https://screen.studio/guide/instant-zoom
- Manual Zoom / Screen Studio <<<EN — https://screen.studio/guide/manual-zoom
- More controls over zoom styles (S — https://hub.screen.studio/p/more-controls-over-zoom-styles-screen-animation-style
- Adding & Editing zooms / Screen S — https://screen.studio/guide/adding-editing-zooms
- Screen.Studio Review - Revolution — https://www.bitdoze.com/screen-studio-review (đăng 2023-04-04)
- Cursor / Screen Studio <<<END_EXT — https://screen.studio/guide/cursor
- Disable smooth mouse movement / S — https://screen.studio/guide/disable-smooth-mouse-movement

**Truy vấn:** "screen studio style zoom after effects tutorial"

- How to create a zoom effect in Af — https://www.storyblocks.com/resources/tutorials/learn-to-create-a-zoom-effect-in-after-effects (đăng 2025-12-17)
- Instant Zoom / Screen Studio <<<E — https://screen.studio/guide/instant-zoom
- Adding & Editing zooms / Screen S — https://screen.studio/guide/adding-editing-zooms
- Manual zoom / Screen Studio <<<EN — https://preview.screen.studio/guide/manual-zoom
- How to Create Seamless Zoom Trans — https://aftereffectscloud.com/2026/08/11/how-to-create-seamless-zoom-transitions-in-adobe-after-effects-zoom-into-one-scene-and-fly-out-of-another (đăng 2026-08-11)
- Pan and Zoom Tools in After Effec — https://blog.nobledesktop.com/learn/after-effects/pan-and-zoom-tool-in-after-effects (đăng 2023-09-28)
- Zoom Though Phone Screen Transiti — https://www.youtube.com/watch?v=LOQuXLf_7sA (đăng 2024-10-26)
- GitHub - pythonlearner1025/Screen — https://github.com/pythonlearner1025/Screen-Studio-Effects

**Truy vấn:** "Apple product video UI animation breakdown frame timing"

- GitHub - wilsonwu-ai/apple-demo-v — https://github.com/wilsonwu-ai/apple-demo-video (đăng 2026-09-10)
- A Breakdown of a 3D Animated Vide — https://handbuiltbrands.com/articles-redirected/a-breakdown-of-a-3d-animated-video-apple-watch-series-4 (đăng 2018-12-11)
- Why Apple Still Launches in 3D, N — https://quincemedia.com/2026/09/10/apple-3d-product-launch-videos/ (đăng 2026-09-10)
- Explore UI animation hitches and — https://developer.apple.com/videos/play/tech-talks/10855 (đăng 2020-12-21)
- Motion / Apple Developer Document — https://developer.apple.com/design/human-interface-guidelines/motion
- Apple-Style UI Animation and Kine — https://anshuman-patel-portfolio.vercel.app/work/product-launch-ui
- Flow: Apple's Animation Secret We — https://graydonpleasants.com/posts/flow-apples-secret-weapon (đăng 2023-08-10)
- Apple app UI animations and inter — https://60fps.design/shots/filter/apple

**Truy vấn:** "liquid glass effect after effects tutorial"

- How to Make a Liquid Glass Effect — https://adobebasics.com/blogs/news/liquid-glass-effect-after-effects (đăng 2026-12-01)
- How to Create Apple Liquid Glass — https://www.youtube.com/watch?v=J9MORPelLZk (đăng 2025-07-14)
- Liquid Glass for After Effects / — https://www.toolsformotion.com/liquid-glass
- Apple-Style Liquid Glass UI Anima — https://www.youtube.com/watch?v=wk6FjUx56gQ (đăng 2025-12-14)
- Как Сделать Эффект Жидкого Стекла — https://www.youtube.com/watch?v=uaHazkf3lsI (đăng 2025-08-07)
- Create a Refracted Glass Effect i — https://www.youtube.com/watch?v=zvdOIpajDMQ (đăng 2021-09-11)
- liquid-glass-for-adobe/aftereffec — https://github.com/CGSudo/liquid-glass-for-adobe/blob/main/aftereffects/README.md
- Liquid Glass - Docs / ToolsForMot — https://www.toolsformotion.com/docs/liquid-glass

**Truy vấn:** "Stripe Sessions product video motion design case study"

- Stripe Sessions 2025 - Borderless — https://bartlomiejotlowski.com/stripe-sessions-2025-borderless-financial-accounts (đăng 2025-06-19)
- STRIPE SESSIONS 2024 - ESTUDI-IMA — https://estudi-image.com/projects/stripe-sessions-2024 (đăng 2024-05-31)
- Stripe Treasury Product Animation — https://bartlomiejotlowski.com/stripe-treasury-product-animation (đăng 2026-09-08)
- Stripe Sessions - My Framer Site — https://www.productofla.com/work/stripe-sessions
- Stripe Sessions 2025 — Martín Aza — https://martinazambuja.com/stripe-sessions-2025
- Stripe / J-Train Studio <<<END_EX — https://jtrain.studio/projects/stripe
- SAAS INTEGRATION EXPLAINER ANIMAT — https://www.sublightagency.com/work/saas-integration-explainer-animation-2-5d
- 16+ Best B2B SaaS Video Examples — https://www.superside.com/blog/saas-video-examples?wtime=%7Bseek_to_second_number%7D (đăng 2025-12-15)

**Truy vấn:** "motion designer article ease out expo cubic-bezier why it feels premium"

- Mango Media / The Science of Easi — https://nonsense-that-works-despite-all-known-laws-of-logic.mango-media.eu/en/blog/the-science-of-easing-in-motion-design (đăng 2026-05-03)
- CSSイージングのお手本 - ease-out, ease-in, — https://ics.media/entry/18730 (đăng 2018-07-10)
- Choosing ease in CSS - ICS MEDIA — https://ics.media/en/entry/18730 (đăng 2026-04-05)
- Easing Curves: The Shape, Not the — https://artofstyleframe.com/blog/easing-curves-motion-design-guide (đăng 2026-09-12)
- CSS Animation Easing, Duration, a — https://www.carmenansio.com/articles/art-of-css-motion/ (đăng 2025-04-26)
- Motion / Carbon Design System <<< — http://www.carbondesignsystem.com/building-blocks/foundations/motion/overview (đăng 2026-08-12)
- frontenddesignbasics/guide/how-to — https://github.com/br9704/frontenddesignbasics/blob/main/guide/how-to/pick-an-ease.md
- Easing Editor: Give Your Animatio — https://lottiefiles.com/blog/working-with-lottie-animations/easing-editor-give-your-animations-the-flow-they-deserve (đăng 2025-11-28)

**Truy vấn:** "Emil Kowalski animations ease-out duration UI"

- Great Animations - Emil Kowalski — https://emilkowal.ski/ui/great-animations
- Building a Hold to Delete Compone — https://emilkowal.ski/ui/building-a-hold-to-delete-component
- skills/skills/animate/SKILL.md at — https://github.com/emilkowalski/skills/blob/main/skills/animate/SKILL.md
- Agents with Taste - Emil Kowalski — https://emilkowal.ski/ui/agents-with-taste
- skills/skills/review-animations/S — https://github.com/emilkowalski/skills/blob/main/skills/review-animations/STANDARDS.md
- 7 Practical Animation Tips <<<END — https://emilkowal.ski/ui/7-practical-animation-tips
- skills/skills/improve-animations/ — https://github.com/emilkowalski/skills/blob/main/skills/improve-animations/AUDIT.md
- skills/skills/review-animations/S — https://github.com/emilkowalski/skills/blob/main/skills/review-animations/STANDARDS.md?plain=1

**Truy vấn:** "Rauno Freiberg interaction design motion"

- Rauno Freiberg <<<END_EXTERNAL_UN — https://rauno.me/
- Invisible Details of Interaction — https://rauno.me/craft/interaction-design
- Designing Depth - rauno.me <<<END — https://rauno.me/craft/depth
- Web Interface Guidelines <<<END_E — https://interfaces.rauno.me/
- Rauno Freiberg <<<END_EXTERNAL_UN — https://raunofreiberg.com/
- GitHub - raunofreiberg/interfaces — https://github.com/raunofreiberg/interfaces
- Devouring Details <<<END_EXTERNAL — https://devouringdetails.com/
- Rauno Freiberg · Fieldnotes - Sam — https://www.samzoloth.com/fieldnotes/person/rauno-freiberg

**Truy vấn:** "Josh Comeau spring physics css animation"

- A Friendly Introduction to Spring — https://www.joshwcomeau.com/animation/a-friendly-introduction-to-spring-physics
- Springs and Bounces in Native CSS — https://www.joshwcomeau.com/animation/linear-timing-function
- Spring Physics animation in JavaS — https://comeautechs.org/animation/a-friendly-introduction-to-spring-physics (đăng 2023-07-04)
- Boop! A hover animation using Rea — https://www.joshwcomeau.com/react/boop
- Squash and Stretch • Josh W. Come — https://www.joshwcomeau.com/animation/squash-and-stretch
- React hover animation effect with — https://joshcomeau.org/react/boop (đăng 2021-06-10)
- Springs and Bounces in Native CSS — https://techreport.ngo/frontend/springs-and-bounces-in-native-css (đăng 2025-10-28)
- Animation articles • Josh W. Come — https://www.joshwcomeau.com/animation?_rsc=flnu7

**Truy vấn:** "motion blur shutter angle 180 after effects motion graphics UI"

- Using time effects in After Effec — https://helpx.adobe.com/after-effects/desktop/apply-effects-and-animation-presets/list-of-effects/time-effects.html (đăng 2026-07-02)
- Adobe Learn - Learn After Effects — https://www.adobe.com/africa/learn/after-effects/web/aftereffects-pixel-motion-blur-cc
- How to Add Motion Blur in After E — https://aftereffectsclub.com/motion-blur-after-effects/ (đăng 2026-11-24)
- Adobe® After Effects® CC Help <<< — https://helpx.adobe.com/archive/en/after-effects/cc/2015/after_effects_reference.pdf (đăng 2015-11-30)
- After Effects Motion Blur: Settin — https://filmora.wondershare.com/basic-video-editing/motion-blur-after-effects.html
- Motion Blur / Adobe After Effects — https://flylib.com/books/en/2.105.1.31/1
- Motion Blur in After Effects: Set — https://motionist.studio/post/motion-blur-after-effects/ (đăng 2026-11-17)
- Motion Blur / The Timeline <<<END — http://flylib.com/books/en/2.104.1/motion_blur.html

**Truy vấn:** "saas explainer video motion design timing frames stagger"

- SaaS Explainer Animation: From UI — https://www.skillshare.com/en/classes/saas-explainer-animation-from-ui-design-to-motion-in-after-effects/1147733669?via=search-layout-grid
- SaaS Explainer Animation: From UI — https://www.skillshare.com/en/classes/saas-explainer-animation-from-ui-design-to-motion-in-after-effects/1147733669
- How to Create a SaaS Explainer Vi — https://fliki.ai/blog/how-to-create-a-saas-explainer-video (đăng 2026-09-09)
- What makes a SaaS explainer video — https://www.composition.agency/insights/saas-explainer-video-that-works (đăng 2026-01-28)
- SaaS Explainer Video Production G — https://explainervideos.ca/saas-explainer-video-production-guide (đăng 2026-10-02)
- Explainer Video Production for Sa — https://maverickframe.com/services/explainer-video-production
- AI Explainer Video Maker for SaaS — https://hera.video/blog/ai-explainer-video-maker-for-saas-products (đăng 2026-05-23)
- Motion Design for SaaS Founders: — https://trydemotion.com/blog/motion-design-for-saas-founders

**Truy vấn:** "Jitter app motion design templates UI animation"

- Free motion graphics templates · — https://jitter.video/templates
- Free UI animation templates · Jit — https://jitter.video/templates/ui-elements
- What is Jitter? / Jitter Help Cen — https://help.jitter.video/en/articles/12089209-what-is-jitter
- Jitter · A fast and simple motion — https://jitter.video/product
- Free motion graphics templates · — https://jitter.video/templates/all
- Community templates · Jitter <<<E — https://jitter.video/community
- Design delightful animations for — https://jitter.video/ui-ux-animations
- Using templates / Jitter Help Cen — https://help.jitter.video/en/articles/14788758-using-templates

**Truy vấn:** "Material Design speed enter 225ms exit 195ms mobile duration"

- Duration & easing - Motion - Material Design — https://m1.material.io/motion/duration-easing.html
- Duration & easing - Motion - Material Design 1 - mdui — https://www.mdui.org/en/design/1/motion/duration-easing.html
- Movement - Motion - Material Design — https://m1.material.io/motion/movement.html
- How long should a UI animation take? — ShotCanvas Blog — https://shotcanvas.app/blog/animation-duration (đăng 2026-10-18)
- GitHub - bosworthco/Material-Design-Animation-SASS-Mixin: SASS Mixin based 100% on the Google Material Design  — https://github.com/bosworthco/Material-Design-Animation-SASS-Mixin
- Speed - Material Design — https://material.io/design/motion/speed

**Truy vấn:** "stagger delay list items 20ms 50ms animation guideline"

- design-engineering/skills/design-engineering/references/motion/stagger-choreography.md at main · AgentsORG/des — https://github.com/AgentsORG/design-engineering/blob/main/skills/design-engineering/references/motion/stagger-choreography.md
- Delay and Stagger — design hubs — https://designhubs.dev/motion/mo06-delay-and-stagger (đăng 2026-06-15)
- Stagger: Bringing a List to Life / Hakari Space — https://hakari.space/articles/stagger-animation
- How long should a UI animation take? — movin.design — https://movin.design/blog/how-long-should-a-ui-animation-take (đăng 2026-08-28)
- Creating a stagger animation / Modern Web Guidance / Chrome ... — https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/dynamic-sibling-animations
- Staggered animation and sequencing · Zuzo Studio — https://zuzostudio.com/university/motion-for-the-web/stagger-and-sequence (đăng 2026-10-14)

**Truy vấn:** "After Effects composition motion blur shutter angle default 180 samples per frame 16 adaptive sample limit help"

- After Effects composition basics / After Effects — https://helpx.adobe.com/after-effects/desktop/work-with-compositions/composition-settings/composition-basics.html (đăng 2026-07-02)
- Why does my motion blur look wrong? - Adobe After Effects - Creative COW — https://creativecow.net/forums/thread/why-does-my-motion-blur-look-wrongae (đăng 2026-08-05)
- How to Add Motion Blur in After Effects — https://aftereffectsclub.com/motion-blur-after-effects/ (đăng 2026-11-24)
- Motion Blur / The Timeline — http://flylib.com/books/en/2.104.1/motion_blur.html
- Using time effects in After Effects / After Effects — https://helpx.adobe.com/after-effects/desktop/apply-effects-and-animation-presets/list-of-effects/time-effects.html (đăng 2026-07-02)
- Adobe® After Effects® CC Help — https://helpx.adobe.com/archive/en/after-effects/cc/2015/after_effects_reference.pdf (đăng 2015-11-30)

**Truy vấn:** "slow push in drift camera motion graphics pixels per second subtle movement hold"

- Motion Graphics (Grade A) - Claude Skill / Skills Directory — https://www.skillsdirectory.com/skills/remorses-motion-graphics (đăng 2026-11-07)
- sickn33/agentic-awesome-skills/skills/cinetic/references/motion/camera.md — https://github.com/sickn33/agentic-awesome-skills/blob/main/skills/cinetic/references/motion/camera.md
- sickn33/agentic-awesome-skills/plugins/agentic-bundle-design-how/skills/design-how-make-motion/references/moti — https://github.com/sickn33/agentic-awesome-skills/blob/main/plugins/agentic-bundle-design-how/skills/design-how-make-motion/references/motion.md
- Drift — https://remocn.dev/docs/layout/drift
- agent-skills/skills/videos/seek-engine/TECHNIQUES.md at main · Quegenx/agent-skills · GitHub — https://github.com/Quegenx/agent-skills/blob/main/skills/videos/seek-engine/TECHNIQUES.md
- threejs-previz/docs/camera-moves.md at main · DevMartinese/threejs-previz · GitHub — https://github.com/DevMartinese/threejs-previz/blob/main/docs/camera-moves.md

**Truy vấn:** "overshoot percentage UI animation scale 1.05 1.1 pop guideline"

- Popup Animations / mmkhatri25/HeroRescue / DeepWiki — https://deepwiki.com/mmkhatri25/HeroRescue/3.2.4-popup-animations (đăng 2025-11-04)
- https://raw.githubusercontent.com/blixvip/skills/main/motion-animate/SKILL.md — https://raw.githubusercontent.com/blixvip/skills/main/motion-animate/SKILL.md
- heygen-com/hyperframes/docs/catalog/components/spring-pop.mdx — https://github.com/heygen-com/hyperframes/blob/main/docs/catalog/components/spring-pop.mdx
- animation-principles/docs/01-by-domain/web-motion-design.md at main · dylantarre/animation-principles · GitHub — https://github.com/dylantarre/animation-principles/blob/main/docs/01-by-domain/web-motion-design.md
- heygen-com/hyperframes/registry/components/spring-pop/spring-pop.html — https://github.com/heygen-com/hyperframes/blob/main/registry/components/spring-pop/spring-pop.html
- agent-skills/skills/web-ui/ui-animation/TIMING.md at main · Quegenx/agent-skills · GitHub — https://github.com/Quegenx/agent-skills/blob/main/skills/web-ui/ui-animation/TIMING.md

**Truy vấn:** "School of Motion overshoot follow through article animation principles"

- Animation Principle: Master Natural Movements with Follow Through — https://schoolofmotion.com/blog/follow-through-tutorial (đăng 2019-08-13)
- Animation 101: Follow-Through in After Effects — https://schoolofmotion.com/blog/animation-tricks-follow-through-after-effects (đăng 2020-03-19)
- How to Create Automatic Follow Through in After Effects — https://schoolofmotion.com/blog/automatic-follow-through-after-effects (đăng 2018-01-05)
- Animating Follow-Through in After Effects — https://schoolofmotion.com/blog/animating-follow-through-after-effects (đăng 2018-01-05)
- Animation Bootcamp / School of Motion — https://schoolofmotion.com/courses/animation-bootcamp
- Common 2D Character Animation Mistakes to Avoid — https://schoolofmotion.com/blog/new-to-2d-character-animation-here-are-the-most-common-mistakes-and-how-to-avoid-them (đăng 2026-03-20)

**Truy vấn:** "WWDC25 Liquid Glass glassEffect morph transition materialize animation"

- Build a UIKit app with the new design - WWDC25 - Videos - Apple Developer — https://developer.apple.com/videos/play/wwdc2025/284?time=373 (đăng 2025-06-09)
- Meet Liquid Glass - WWDC25 - Videos - Apple Developer — https://developer.apple.com/videos/play/wwdc2025/219?time=1030 (đăng 2025-06-09)
- Build a SwiftUI app with the new design - WWDC25 - Videos - Apple Developer — https://developer.apple.com/videos/play/wwdc2025/323?time=450 (đăng 2025-06-09)
- Build a SwiftUI app with the new design - WWDC25 - Videos - Apple Developer — https://developer.apple.com/videos/play/wwdc2025/323 (đăng 2025-06-09)
- Platforms State of the Union - WWDC25 - Videos - Apple Developer — https://developer.apple.com/videos/play/wwdc2025/102 (đăng 2025-06-09)
- Applying Liquid Glass to custom views / Apple Developer Documentation — https://developer.apple.com/documentation/SwiftUI/Applying-Liquid-Glass-to-custom-views
- Build a SwiftUI app with the new design - WWDC25 - Videos - Apple Developer — https://developer.apple.com/videos/play/wwdc2025/323?time=223 (đăng 2025-06-09)

**Truy vấn:** "SwiftUI glassEffectID morphing GlassEffectContainer transition"

- Transforming Glass Views with the glassEffectID in SwiftUI / SerialCoder.dev — https://serialcoder.dev/swiftui/transforming-glass-views-with-the-glasseffectid-modifier-in-swiftui (đăng 2025-10-20)
- glassEffectID(_:in:) / Apple Developer Documentation — https://developer.apple.com/documentation/swiftui/view/glasseffectid(_:in:)?changes=__3___8_5_8
- Build a SwiftUI app with the new design - WWDC25 - Videos - Apple Developer — https://developer.apple.com/videos/play/wwdc2025/323 (đăng 2025-06-09)
- Applying Liquid Glass to custom views / Apple Developer Documentation — https://developer.apple.com/documentation/swiftui/Applying-Liquid-Glass-to-custom-views
- What is GlassEffectContainer in SwiftUI and how to use it / Sarunw — https://sarunw.com/posts/swiftui-glasseffectcontainer/ (đăng 2026-11-10)
- glassEffectTransition(_:) / Apple Developer Documentation — https://developer.apple.com/documentation/swiftui/view/glasseffecttransition(_:)
- Creating Morphing Glass Transitions with glassEffectID — https://bleepingswift.com/blog/glass-effect-id-transitions-swiftui (đăng 2025-12-19)

**Truy vấn:** "dashboard UI build on animation after effects tutorial saas"

- How to Create SaaS UI Animations in After Effects — Dream Chaser — https://dreamchaser.me/post.php?slug=saas-ui-animation-after-effects (đăng 2025-03-20)
- SaaS Motion Graphics in After Effects: Product UI Workflow — https://trydemotion.com/blog/figmotion-animation-tool (đăng 2026-04-22)
- SaaS Explainer Animation: From UI Design to Motion in After Effects / Valeri Visuals / Skillshare — https://www.skillshare.com/en/classes/saas-explainer-animation-from-ui-design-to-motion-in-after-effects/1147733669?via=similar-classes
- Create High-End SaaS Panels: Vibrant Glass UI in After Effects - YouTube — https://www.youtube.com/watch?v=fJJ6YhaUWB8 (đăng 2026-01-19)
- Create SaaS Glass UI Panels in After Effects / DEmotion Blog — https://trydemotion.com/blog/saas-glass-ui-panels (đăng 2026-04-26)
- How SaaS UI Animations Are Built (Style Deconstruction) — https://earnedits.com/how-saas-ui-animations-are-built (đăng 2026-08-16)
- Dashboard Animations UI Animation course — https://www.uxinmotion.com/dashboard-animations

**Truy vấn:** "cursor click animation after effects saas promo tutorial"

- SaaS Explainer Animation: From UI Design to Motion in After Effects / Valeri Visuals / Skillshare — https://www.skillshare.com/en/classes/saas-explainer-animation-from-ui-design-to-motion-in-after-effects/1147733669?via=similar-classes
- Animate a Cursor and Click in After Effects So the Product Action Makes Sense — https://trydemotion.com/blog/cursor-click-animation-after-effects
- How SaaS UI Animations Are Built (Style Deconstruction) — https://earnedits.com/how-saas-ui-animations-are-built (đăng 2026-08-16)
- ChatGPT SaaS Animation in After Effects / Product Promo Video Tutorial (No Plugins) - YouTube — https://www.youtube.com/watch?v=alGSRtrvZmA (đăng 2026-12-07)
- How to Recreate Higgsfield Style SaaS Animations in After Effects - YouTube — https://www.youtube.com/watch?v=QGS0sZmyAks (đăng 2026-10-05)
- After Effects Tutorial - Animating a Moving Cursor - YouTube — https://www.youtube.com/watch?v=oPlxmuhgFh0 (đăng 2017-12-20)
- Create a Full SaaS Explainer Video in Adobe After Effects — https://www.udemy.com/course/create-a-full-saas-explainer-video-in-adobe-after-effects (đăng 2026-01-10)

**Truy vấn:** "3D tilted UI screen mockup after effects camera depth of field saas video"

- UI Flythrough Launch Film Animation Prompt for Claude — https://www.aicssanimations.com/directory/Motion-Prompts/ui-flythrough-launch-film (đăng 2026-10-19)
- skills/app-ui-mockups/references/exploded-ui-panels.md at main · vargHQ/skills · GitHub — https://github.com/vargHQ/skills/blob/main/app-ui-mockups/references/exploded-ui-panels.md
- 3D Screen Mockups, Video Displays ft. screen mockup & digital display compatible with After Effects - Envato — https://elements.envato.com/3d-screen-mockups-7XUM674
- SaaS Explainer Animation: From UI Design to Motion in After Effects / Valeri Visuals / Skillshare — https://www.skillshare.com/en/classes/saas-explainer-animation-from-ui-design-to-motion-in-after-effects/1147733669
- 3D Camera in After Effects — by Tziporah Zions - Noble Desktop — https://blog.nobledesktop.com/learn/after-effects/intro-to-3d-cameras (đăng 2025-06-05)
- How SaaS UI Animations Are Built (Style Deconstruction) — https://earnedits.com/how-saas-ui-animations-are-built (đăng 2026-08-16)
- GitHub - pritamux/ui-perspective-shots: An agent skill for launch videos and stills of a product's real UI on  — https://github.com/pritamux/ui-perspective-shots

**Truy vấn:** "Rive product UI animation SaaS website"

- Rive Animation for SaaS Products & Web Apps / Rive Animator — https://riveanimator.com/rive-animation-for-saas (đăng 2026-10-03)
- Rive for websites: interactive heroes and demos / Rive — https://rive.app/use-cases/websites
- Rive animation with state machines for SaaS / Pavlo Zhydkykh — https://pzhydkykh.com/services/rive-animation
- Interactive Rive UI Animation / Praneeth — Rive Animator — https://riveanimator.com/rive-ui-animation (đăng 2026-11-02)
- Flux Motion – Rive Animation Studio — https://fluxmotion.co.uk/
- Rive for product design: interactive UI and AI characters / Rive — https://rive.app/use-cases/product-design
- RiveAnimation.com / Product Rive Animation Specialist — https://riveanimation.com/

**Truy vấn:** "Lottie micro animation SaaS onboarding motion"

- Lottie Animations for Onboarding Screens, Free Start / VP0 Journal — https://vp0.com/blogs/lottie-animations-for-onboarding-screens-free (đăng 2026-05-31)
- 5 Places to Use Animation in Your SaaS Onboarding - Kamotion Studio / Custom Lottie & UI Motion Design for Saa — https://kamotionstudio.site/blog/5-places-to-use-animation-in-your-saas-onboarding (đăng 2026-01-17)
- How Motion Design Improves SaaS Onboarding and Feature Adoption — https://www.sitepoint.com/how-motion-design-improves-saas-onboarding-and-feature-adoption/ (đăng 2026-11-03)
- SaaS Onboarding Animation Examples / Lottie Guide — https://sergeydesigner.pro/guides/saas-onboarding-animation-examples.html
- Kiwi + LottieFiles / Case Study — https://lottiefiles.com/case-studies/kiwi
- 17 SaaS Animated Tutorial Video Examples To Simplify User ... — https://advids.co/blog/saas-animated-tutorial (đăng 2024-07-14)
- Free SaaS App Motion Animation by Kunbi / LottieFiles — https://lottiefiles.com/free-animation/saas-app-motion-QudMyBl4BC

**Truy vấn:** "SaaS motion design studio case study product video process"

- SaaS Product Demo — Motion Design Case / Olga Kozak — https://ollymotion.com/saas-product-demo (đăng 2026-01-15)
- Vieu Product Explainer - everythingmotion.agency — https://everythingmotion.agency/case-studies/vieu
- Kactus Connect: Motion Design App Launch Video / Motionlab — https://motion-lab.agency/en/portfolio/kactus-connect (đăng 2026-12-03)
- Aithon — https://everythingmotion.agency/case-studies/aithon
- Riding the New Wave of SaaS Motion: How We Created a Product Promo Animation for Krock.io - HOUND STUDIO — https://hound-studio.com/blog/krock-saas-promo-behind-the-scenes (đăng 2026-02-06)
- Dext Fintech Explainer Video Case Study / Motion The Agency — https://www.motiontheagency.com/customer-stories/dext
- CostGraph · Launch film by 24curves — https://24curves.com/work/costgraph/

**Truy vấn:** "Apple keynote UI animation motion design analysis feature reveal"

- Explore SwiftUI animation - WWDC23 - Videos - Apple Developer — https://developer.apple.com/videos/play/wwdc2023/10156 (đăng 2023-06-07)
- Wind your way through advanced animations in SwiftUI - WWDC23 - Videos - Apple Developer — https://developer.apple.com/videos/play/wwdc2023/10157 (đăng 2023-06-06)
- Bring widgets to life - WWDC23 - Videos - Apple Developer — https://developer.apple.com/videos/play/wwdc2023/10028 (đăng 2023-06-07)
- What’s new in SF Symbols 5 - WWDC23 - Videos - Apple Developer — https://developer.apple.com/videos/play/wwdc2023/10197 (đăng 2023-06-06)
- Keynote - WWDC26 - Videos - Apple Developer — https://developer.apple.com/videos/play/wwdc2026/101?time=4091 (đăng 2026-06-08)
- What’s new in SwiftUI - WWDC23 - Videos - Apple Developer — https://developer.apple.com/videos/play/wwdc2023/10148/ (đăng 2023-06-06)
- What’s new in SF Symbols 5 - WWDC23 - Videos - Apple Developer — https://developer.apple.com/videos/play/wwdc2023/10197?time=299 (đăng 2023-06-06)

**Truy vấn:** "screen recording zoom pan premiere pro smooth zoom tutorial 2026"

- How to Zoom In on a Screen Recording (Mac, Windows, iPhone) / ZoomCap — https://zoomcap.live/blog/how-to-zoom-in-on-a-screen-recording (đăng 2026-09-28)
- How to Add Smooth Zoom and Pan to Screen Recordings / Tenzen Studio — https://tenzen.studio/blog/smooth-zoom-pan-screen-recording (đăng 2026-08-01)
- Zooming in to a screencast recording in Premiere / BYOL — https://bringyourownlaptop.com/courses/adobe-premiere-pro-cc-essentials-training/zooming-in-to-a-screencast-recording-in-premiere
- Zoom, Magnify, or Highlight Screen Recordings - Premiere Pro - YouTube — https://www.youtube.com/watch?v=Q3pernpHIuI (đăng 2021-07-15)
- How to Zoom In/Out & Pan While Screen Recording — https://www.dadan.io/blog/how-to-zoom-in-out-pan-while-screen-recording (đăng 2026-07-30)
- How to Add Auto Zoom to Screen Recordings (Without Keyframes) — https://poindeo.com/blog/how-to-add-auto-zoom-to-screen-recordings (đăng 2026-09-08)
- How to Zoom in Premiere Pro With Transform and Magnify Tools — https://www.anymp4.com/video-editing/zoom-in-on-premiere-pro.html (đăng 2025-05-22)


## 5. Ứng viên bị loại (và lý do)

| Ứng viên | Lý do loại |
|---|---|
| github.com/Matoseb/after-effects-goodies, nelsondooley/after-effects-presets, onderk-motion/AE-Expressions, motiondeveloper/eKeys, soylepanke/ae-expressions | API GitHub: **không có license** → không tải (mặc định bản quyền giữ toàn bộ) |
| github.com/pythonlearner1025/Screen-Studio-Effects, wilsonwu-ai/apple-demo-video, CGSudo/liquid-glass-for-adobe | không license → chỉ đọc README, không tải code |
| DerGrosseDaniel/AfterEffects-ScriptPackage (bản Ease and Wizz) | bản sao không phải nguồn gốc của tác giả (Ian Haigh / aescripts) → không tải |
| Ease and Wizz, EaseCopy trên aescripts | cần đăng nhập tài khoản → không làm (luật: không đăng nhập) |
| ToolsForMotion Liquid Glass | miễn phí, hợp pháp, nhưng là **plugin phải cài** (.aex) → không tải theo lệnh "không cài phần mềm"; ghi làm lead |
| LiquidGlass Pro (adobebasics) | trả phí |
| Motion Array free presets, Spotlight FX free transitions, FreeVisuals, MrAlexTech | cần tài khoản/email hoặc link Google Drive bên thứ ba → không làm vòng này |
| earnedits.com | trả 403 với web_fetch |
| YouTube tutorials (cpQzSKuEAkM, PwKpspb3q0w, J9MORPelLZk, wk6FjUx56gQ, fJJ6YhaUWB8, alGSRtrvZmA, QGS0sZmyAks) | chưa xem: không có công cụ lấy frame/transcript trong vòng này; ghi lead |
| m3.material.io, developer.apple.com/design/… (bản HTML) | trang render bằng JS, web_fetch chỉ lấy tiêu đề → dùng file token GitHub / JSON tài liệu thay thế |
