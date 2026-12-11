# C · pixelfx + react-three-rapier + react-postprocessing → Remotion (xưởng viet-motion)

> Ngày 2026-11-10. Nguồn: đọc tĩnh 3 repo zip (KHÔNG chạy/cài gì từ repo) + đọc code xưởng
> (`src/scenes/Camera3D.tsx`, `src/motion/three-kit.tsx`, `src/motion/camera3d.ts`, `remotion.config.ts`, `package.json`)
> + đọc `node_modules/@remotion/three/dist/cjs/ThreeCanvas.js` và vòng lặp `@react-three/fiber` 9.8.2 đang cài.
> Version kiểm trên npm registry hôm nay: `postprocessing` **6.39.6** (peer `three >=0.168 <0.188`),
> `@react-three/postprocessing` **3.2.2** (peer fiber ≥9.7, React 19, postprocessing ^6.36),
> `@react-three/rapier` **2.2.0** (ghim `@dimforge/rapier3d-compat` 0.19.2), `@dimforge/rapier3d-compat` mới nhất **0.21.0**
> (Apache-2.0), có thêm `@dimforge/rapier3d-deterministic-compat` 0.21.0.
> Xưởng hiện: Remotion 4.0.541, three 0.187.0, fiber 9.8.2, React 19, renderer `angle`. Chưa cài postprocessing/rapier.

## 0. TL;DR

- **pixelfx** = thư viện JS thuần (MIT, không dependency, không DOM, không `Math.random`) gồm **244 effect pixel art** trong 21 nhóm,
  mỗi effect là 1 file vẽ vào 2 buffer (`color` + `light`), kèm **skill Claude Code** dạy vòng "draft → render contact sheet → nhìn → sửa".
  Port sang Remotion rất dễ: effect "pure" là hàm của `t`; effect "simulated" chạy lại từ frame 0 với bước cố định `1/fps`.
- **react-three-rapier** KHÔNG dùng được để render trong Remotion: nó bước world bằng `delta` của r3f, mà trong lúc render
  `delta` tính bằng **mili-giây** (bị kẹp 0.5 s → 30 bước/frame), mỗi tab bắt đầu world mới ở frame giữa chừng.
  Cách đúng: **bake trước** bằng `@dimforge/rapier3d-compat` trong hàm thuần (frame 0→N, timestep cố định), cache transform theo frame.
- **react-postprocessing** ra khung trắng/trống trong `<ThreeCanvas>` vì nhiều lý do cộng dồn (composer tạo trong `useEffect` nên
  frame đầu mỗi tab trống; tắt tone mapping + HalfFloat làm HDR cháy trắng; Noise mặc định COLOR_DODGE; canvas trong suốt;
  `delta` mili-giây). Cách chắc ăn: **tự dựng `postprocessing.EffectComposer` đồng bộ**, chiếm render bằng `useFrame(…, 1)`,
  `composer.render(0)`, mọi tham số (kể cả `time` của grain) là hàm của frame. Chỉ dùng trên **1 canvas, nền đục, xuất mp4**.

---

## 1. pixelfx (`G:\Duc Viet\setup\CLAUDE\repos\patch-gg__pixelfx\pixelfx-HEAD`)

### 1.1 Là gì
- Vừa là **thư viện** (`package.json` name `pixelfx` 0.3.1, `type: module`, exports `.`→`src/core/index.js`, `./fx/*`→`src/fx/*.js`),
  vừa là **plugin/skill Claude Code** (`.claude-plugin/`, `skills/pixelfx/SKILL.md`), vừa có **gallery** web (`gallery/`) và
  **tool Node** (`tools/render.mjs`, `check.mjs`, `act.mjs`, `sheets.mjs`, `new.mjs`, `list.mjs`, `serve.mjs`…). Không phải engine game.
- Phương pháp lấy từ Hugo Duprez (Sprite Fusion): "code is clay, trust your eyes, feed your references".
- Có hệ **act**: 61 effect có nhân vật dummy 24×38 px (bộ xương 3D vẽ xuống pixel) với wind-up → freeze khi trúng → recovery,
  và 12 "moves" xâu chuỗi nhiều effect thành 1 chiêu.

### 1.2 Cấu trúc
```
src/core/  math.js (hash, Rng mulberry32, rand, noise/fbm/tileNoise/loopNoise, ease.*)   color.js (PAL ramps, fit, at, blend, hex)
           painter.js (Painter: px/dot/blend/disc/line/arc/shade/glow/sprite/text, Bayer 4×4)  fx.js (createFrame, createFx, composite)
           particles.js (fly/flyV/burst/cycle/stream: hạt dạng công thức đóng)   sim.js (Particles/Bits/Lights/Blazes: hạt mô phỏng)
           act.js/rig.js/poses.js/actor.js (nhân vật + act)  chain.js (moves)  scene.js (backdrop)  font.js (mini 3×5, big 5×7)
src/fx/<category>/<name>.js   (+ _lib.js mỗi nhóm)        tools/*.mjs   docs/AUTHORING.md, docs/CATALOG.md   gallery/
```

### 1.3 Effect được sinh ra thế nào
- **Hai loại effect**
  - *Pure* (loop, hình là hàm thời gian: aura, portal, thác, weather, critter): export `draw(p, t, o)` (+ `drawBack`). Frame tại `t`
    chỉ phụ thuộc `t` → loop không seam. Hạt loop dùng `cycle(t, period, count, seed, life, fn)`, chuyển động `fly(x,y,vx,vy,t,g,drag)`
    (công thức đóng có drag: `f=(1-e^{-drag·t})/drag`), noise `loopNoise(phase)` / `tileFbm` cuộn đúng số ô.
  - *Simulated* (phần lớn one-shot: nổ, va chạm, phép có mảnh vụn/khói): export `create(o)` trả `{update(dt), draw(p), drawBack?}`.
    Runtime (`createFx`) chia mỗi `update(dt)` thành `n = ceil(dt·120)` bước con → **mô phỏng 120 Hz** bất kể fps.
- **Hai buffer**: `color` (Uint32, byte R,G,B,A như ImageData — R ở byte thấp) nhận pixel đục / dither / trong mờ thật (`blend`);
  `light` nhận glow **cộng dồn**. `composite(frame, rgba, bg|null, lightK)` = color đè lên nền + cộng light; nền `null` → light thành
  màu có alpha (đọc như additive trên nền tối) → hợp xuất alpha.
- **Dither**: alpha < 1 ở `dot/put` dùng **ordered Bayer 4×4** ngưỡng `(v+0.5)/16`, bảng `[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]`.
  Khói/hơi KHÔNG dither mà `blend`/`disc` trong mờ thật ("không bao giờ checkerboard cho khói").
- **Palette**: mỗi effect nhận `palette` = ramp tối→sáng (hex). `fit(ramp, n)` resample giữ 2 đầu → đổi màu không sửa code.
  `at(ramp, t)` chọn bậc cứng (pixel art "chọn màu, không fade"); `blend(ramp,t)` mượt chỉ dùng cho light. 28 ramp sẵn trong `PAL`
  (fire, ember, lava, smoke, dust, ice, water, electric, volt, poison, holy, heal, arcane, shadow, blood, earth, stone, gold, leaf,
  wood, metal, bone, neon, **cyber** ≈ teal→mint gần MagentX, matrix, candy, night).
- **Particles mô phỏng** (`sim.js`, chuyển từ code Hugo, đơn vị px/s): kinds `SPARK, MOTE, STREAK, FLAKE, VAPOUR, DUST, STAR, EMBER,
  SMOKE, FIRE, BRAND, GRIT`; cờ `PF.SMOKES/BIG/BACK`; `Bits` (mảnh rắn lăn/nảy), `Lights` (k giảm theo life²), `Blazes` (lửa nhỏ nơi rơi).
- **Lưới pixel**: không có "scale" trong lib — mọi thứ vẽ ở **1x** (1 đơn vị = 1 px), local space quanh `origin` (chân nhân vật, điểm
  va chạm…), x phải, y xuống, effect có hướng thì quay phải; `place(x,y,flip,angle)` đặt/lật/xoay theo **ô nguyên**.
  Phóng to là việc của host: `putImageData` rồi scale canvas với `image-rendering: pixelated`.
- **Sprite sheet**: `node tools/render.mjs <id> --sheet` → PNG lưới trong suốt + JSON kiểu Aseprite (`meta.pixelfx`: fps, loop,
  cột, pivot, act). (Ghi chú, không chạy.)

### 1.4 Con số then chốt
| Thứ | Giá trị |
|---|---|
| Nhân vật chuẩn | 24×38 px (`actor: 2`); tay với ~15 px |
| Canvas effect | 56–480 px rộng; transitions + weather **320×180** |
| fps meta | 30; mô phỏng 120 Hz; pose nhân vật bước 12 fps |
| `GRAVITY` | 950 px/s² (code Hugo dùng 2 đơn vị/px → chia đôi) |
| Hit-stop | `stop` 0.03–0.2 s; shake `amp` ~2 px; hit 0.3–0.8 s; effect lớn kéo 2–4 s |
| Hero frame | 1–2 frame trắng lúc release |
| Glow | k 0.2–0.5 (cao hơn → "washed out") |
| `stop()` loop | fade 0.3 s |
| Ngân sách | < 2 ms/frame (`check.mjs`) |
| Option dành riêng | `x, y, flip, angle, light`; luôn tôn trọng `palette`, `seed` |

### 1.5 Danh mục 244 effect (L = loop + chu kỳ s; số khác = one-shot, thời lượng s)
- **moves (12, chiêu trọn có dummy)**: `arrow-shot` 1.9 giương cung bắn trúng đích · `dash-strike` 2.3 lướt after-image + chém crit · `earth-stomp` 3.46 dậm đất gai đá trồi · `fireball-throw` 6.81 gom lửa ném cầu lửa · `ground-pound` 3.82 nhảy cao đập xuống sóng xung kích · `holy-smite` 2.8 cột sáng giáng · `ice-lance-throw` 4.34 ném giáo băng · `lightning-call` 3 gọi sét xuống ấn · `meteor-call` 6.43 vòng phép + thiên thạch · `pistol-shots` 2.6 3 phát súng có giật · `rocket-launcher` 6.56 quỳ bắn rocket · `sword-combo` 2.98 3 nhát kiếm liên hoàn.
- **fire (12)**: `brazier` L3 chậu than lửa lớn · `campfire` L3 lửa trại + khói · `candle` L4 nến lay · `fire-breath` L1.5 phun lửa hình nón · `fire-ring` 3.9 vòng lửa lan sàn · `fire-tornado` L2 lốc lửa · `fireball` L1.2 cầu lửa bay · `flame-pillar` 5 cột lửa phun · `flamethrower` L1.6 súng phun lửa · `meteor` 5 thiên thạch nổ hố · `spirit-flame` L3 lửa ma xanh ngọc (gần màu brand) · `torch` L2 đuốc tường.
- **explosions (12)**: `barrel-explosion` 5.2 thùng nổ · `big-explosion` 7.2 nổ 3 nhịp, cột khói nấm · `cartoon-pow` 1.05 sao comic + POW! · `dirt-explosion` 3.6 nổ đất bụi nâu · `firework-burst` 3.6 pháo hoa cầu · `firework-rocket` 3.8 pháo thăng thiên hình cọ · `grenade` 4.2 lựu đạn lăn rồi nổ · `implosion` 1.65 hút vào điểm rồi bụp · `nuke` 9 mây nấm · `plasma-explosion` 1.7 nổ plasma, không khói · `small-explosion` 5.4 nổ mặt đất (mẫu chuẩn chất lượng) · `smoke-bomb` 5 bom khói che khung.
- **water (12)**: `bubbles` L4 · `drip` L1.6 giọt + vương miện · `fountain` L2 · `geyser` 5 · `rain-splash` L2.4 mưa vũng cận · `ripples` L2 gợn nước tối · `splash` 2.5 đá rơi nước té · `water-jet` L1 · `water-orb` L3 cầu nước · `waterfall` L2 · `wave-crash` 3.2 sóng cuộn vỡ · `whirlpool` L3 xoáy nhìn từ trên.
- **ice (10)**: `blizzard-vortex` L2 · `freeze` 4 đóng băng rồi vỡ · `frost-breath` L1.2 · `frost-nova` 3.4 vòng băng quanh chân (mẫu chuẩn) · `ice-crystal` L3 tinh thể xoay · `ice-lance` L0.8 · `ice-shatter` 2.8 khối băng vỡ · `ice-spikes` 3 hàng gai băng · `icicle-fall` 2.6 · `snowflake-burst` 3.2.
- **lightning (11)**: `ball-lightning` L4 · `chain-lightning` 1.8 sét nhảy 3 đích · `charge-up` 2.7 tụ rồi bùng · `electrified` L2 điện chạy trên người · `lightning-strike` 3 · `plasma-ball` L3 · `spark-arc` L2 hồ quang leo · `storm-cloud` L3 · `tesla-coil` L2.4 · `thunderclap` 1.9 · `zap-hit` 0.9.
- **sci-fi (12)**: `emp-blast` 3.2 bong bóng scanline · `energy-core` L2.4 lõi đập · `force-field` L2.4 khiên lục giác · `glitch` L2.4 RGB split/xé hàng (áp lên nhân vật 88×64) · `hologram` L4 wireframe chiếu · `jetpack` L2 · `laser-grid` L3 · `scanner` L3.2 quét người + readout · `teleporter-pad` L2.4 · `tractor-beam` L3 · `warp-in` 3 · `warp-out` 2.6.
- **melee (12)**: `claw-swipe` 0.9 · `dagger-flurry` 0.95 · `double-slash` 0.8 chém chữ X · `hammer-smash` 2 · `heavy-cleave` 1.9 · `scythe-reap` 2.1 · `spear-sweep` 1.5 · `spin-slash` 0.8 · `sword-slash` 0.75 lưỡi liềm (mẫu chuẩn) · `thrust` 0.75 đâm + sao 4 cánh · `uppercut` 0.85 · `whip-crack` 0.85.
- **impacts (11)**: `blunt-hit` 0.9 · `bullet-impact` 1.4 · `crit-hit` 0.9 sao chí mạng · `ground-slam` 3.2 · `heavy-landing` 1.6 · `hit-flash` 0.5 nháy trắng/đỏ · `hit-spark` 0.5 tia va chạm cơ bản · `impact-frame` 0.3 khung impact anime trắng/đen 320×180 · `parry` 1 · `ricochet` 1.1 · `shield-block` 1.1.
- **projectiles (13)**: `arrow` L0.6 · `bullet-tracer` L0.6 · `cannonball` 3.8 · `energy-disc` L0.5 · `flare` 5 pháo sáng · `homing-missile` 3.8 · `laser-bolt` L0.5 · `magic-missile` 1.9 · `muzzle-pistol` 1.8 · `muzzle-shotgun` 3.2 · `muzzle-smg` L1 · `plasma-shot` L0.8 · `rocket` L1.2.
- **spawn (10)**: `coin-drop` 3 · `disintegrate` 3.4 tan thành hạt sáng · `dissolve-burn` 3.6 cháy từ chân lên · `egg-hatch` 3.1 · `poof` 1.6 bụp khói cartoon · `respawn-beam` 2.5 · `shatter-death` 3.3 · `soul-rise` 3.2 · `spawn-portal` 3.8 · `summon-rise` 4.6.
- **arcane (12)**: `arcane-beam` L1.2 · `arcane-missiles` 1.75 · `arcane-orb` L2.4 · `blink-in` 1.4 hiện từ điểm sáng · `blink-out` 1.6 · `magic-circle-cast` 3.9 vòng phép tự vẽ + cột sáng · `mana-burst` 1.8 · `portal` L2.4 · `rune-circle` L4 · `spell-charge` L1.6 tụ năng lượng ở tay · `star-fall` 2.5 · `time-stop` 3.6 đồng hồ dừng rồi vỡ.
- **holy (10)**: `blessing` L3 · `divine-shield` L2.4 · `feather-burst` 3 · `halo` L2 · `heal` 1.9 · `heal-aoe` 2.9 · `holy-pillar` 3.5 · `resurrection` 4.8 · `smite` 2.8 · `sunburst` L4 mặt trời tia xoay.
- **shadow (12)**: `black-hole` L4 · `curse` 3.4 · `dark-explosion` 3.8 · `eclipse` L4 corona · `grasping-hands` 3.1 · `hex-sigil` 4.2 bút lửa vẽ ấn · `life-steal` 2.2 · `necro-skulls` L3 · `shadow-flames` L2.4 · `shadow-tendrils` 3.2 · `soul-drain` L3.2 · `void-orb` L3.2.
- **status (13, trên người)**: `bleeding` L2.4 · `burning` L1.2 · `charmed` L2.4 · `confused` L2.4 · `cursed` L2.4 · `frozen` L2 · `haste` L1.2 after-image · `petrified` 3.8 hoá đá · `poisoned` L1.6 · `rage` L1.2 · `sleep` L2.4 chữ Z · `slowed` L2.4 · `stunned` L2 sao quay quanh đầu.
- **nature (13)**: `acid-splash` 2.8 · `boulder` 2.3 · `earth-spike` 3.4 · `healing-bloom` 3.3 hoa nở sáng · `leaf-storm` L2.4 · `poison-cloud` L4 · `quake` 3.1 nứt sàn · `root-snare` 2.7 · `spore-burst` 3.2 · `thorns` 2.4 · `tornado` L2 · `toxic-puddle` L4 · `vine-whip` 1.4.
- **weather (12, 320×180, loop dài — hợp làm nền)**: `aurora` L12 cực quang xanh→tím (hợp MagentX nhất) · `blizzard` L8 · `cherry-blossoms` L10 · `clouds` L12 mây đêm qua trăng · `falling-leaves` L10 · `fireflies` L12 đom đóm · `fog` L12 sương 3 lớp · `god-rays` L10 tia sáng xiên + bụi · `rain` L8 · `shooting-stars` L10 · `snow` L12 · `storm` L10.
- **ui (12)**: `achievement` 2.4 toast huy chương · `coin-collect` 2.45 · `combo-counter` 1.45 "x5 COMBO" · `confetti` 3.4 · `countdown` 3.1 3-2-1-GO · `crit-number` 1.5 · `damage-number` 1.05 · `exclamation` 1.4 · `health-bar-hit` 2 · `heart-lost` 1.5 · `level-up` 3.2 cột vàng + chữ · `quest-complete` 2.6.
- **pickups (11)**: `chest-open` 4.6 · `coin-spin` L1.6 · `collect-burst` 1.35 flash + vòng · `crystal-shard` L3.2 · `gem-spin` L2.4 · `heart-pickup` L1.2 · `key-glint` L2 · `loot-beam` L2.4 cột sáng · `potion` L2.4 · `power-star` L1.6 · `xp-orb` L1.8.
- **transitions (10, 320×180)**: `blinds` 2 · `burn-away` 3 · `crt-off` 2 tắt TV CRT (hợp tường TV của MvMagentX) · `diamond-wipe` 2 · `glitch-wipe` 1.8 · `iris` 2.2 · `pixel-dissolve` 2.2 · `shatter-wipe` 2.8 kính vỡ · `slash-wipe` 1.7 · `star-iris` 2.2.
- **critters (12, loop)**: `bat` 2.4 · `bird` 2.4 · `butterfly` 3.2 · `eyeball` 3.2 · `fish-school` 4.8 · `flying-skull` 2.4 · `frog` 2.6 · `ghost` 2.4 · `jellyfish` 3.2 · `slime` 1.8 · `snake` 2.4 · `wisp` 3.2.

### 1.6 Dùng với Claude thế nào (theo SKILL.md + AUTHORING.md)
1. Tìm effect có sẵn trước (`tools/list.mjs <từ khoá>`, CATALOG) → render contact sheet `records/<id>/contact.png` → Claude **mở ảnh và nhìn**.
2. Đa số yêu cầu = effect cũ + option (`palette`, `seed`, `flip`, `angle`, `light`, knob riêng trong `meta.options`).
3. Làm mới: nói 1 dòng có art direction → tham chiếu 2–3 effect gần nhất + Sprite Fusion → 3–5 draft khác hẳn nhau → render, chọn →
   **tối thiểu 3 vòng** "sửa lỗi tệ nhất, render lại" → `check.mjs` (tràn canvas, one-shot không kết thúc rỗng, seam loop, random không seed, chậm).
4. Bảng chẩn đoán "thấy gì → sửa gì" rất đáng học (vd "floaty → fast-in slow-out outQuart/outExpo + 1–2 frame trắng"; "washed out →
   glow k 0.2–0.5, trắng chỉ cho lõi nóng nhất"; "phẳng → sáng trên-trái, tối dưới-phải").
- Lưu ý: SKILL.md bảo Claude `git clone` + chạy `node tools/...` và có mục quảng bá "publish lên Patch (patch.gg)". Trong xưởng: **không**
  cài plugin, không chạy tool của repo khi Việt chưa duyệt; chỉ học phương pháp + port code đã đọc.

### 1.7 License
MIT (code + effect, dùng thương mại được). `sim.js` và các effect ghi chú ở đầu file chuyển thể từ Sprite Fusion (Hugo Duprez, MIT);
`act.js` từ Hollow Crown (MIT). Font `gallery/fonts/PatchPixel` KHÔNG thuộc MIT. Khi vendor: giữ `LICENSE` + `NOTICE.md`.
Quy ước của họ: motif chung thì được, không chép sprite/nhân vật/logo game cụ thể.

### 1.8 Port sang Remotion (deterministic)
Đã kiểm: `src/` không có `Math.random`, `Date.now`, `performance.now`, `document`, `window` → chạy được trong bundle Remotion.

**Lưới pixel 9:16 (phóng nguyên lần):** gcd(1080,1920)=120 → hệ số hợp lệ 2,3,4,5,6,8,10,12,15,20…
| Hệ số | Lưới thấp | Hợp với |
|---|---|---|
| 4 | 270×480 | mặc định: effect 96–300 px đọc rõ, weather 320×180 chỉ hụt 25 px mỗi bên |
| 5 | 216×384 | pixel to hơn, retro |
| 6 | 180×320 | rất "chunky"; effect 300 px sẽ tràn |

**Nguyên tắc**
- Vendor `src/core` + đúng các file fx cần (kèm `_lib.js` của nhóm) vào `src/vendor/pixelfx/` (JS thuần; thêm `declare module` hoặc
  `// @ts-expect-error` cho TS). Không cần `npm i`.
- *Pure*: `t = (frame − from) / fps` → gọi thẳng, O(1).
- *Simulated*: kết quả phụ thuộc chuỗi `update(dt)` → **luôn bước đúng `1/fps` từ 0**; cache 1 instance/tab, tua ngược thì tạo lại.
  Không gọi `update(N/fps)` một phát (cùng số bước con 1/120 nhưng cộng float khác → có thể lệch ngưỡng `R.chance`).
- Hit-stop / speed ramp: ánh xạ frame Remotion → **frame hiệu ứng nguyên** `i = g(frame)` rồi replay tới `i`.
- Màu brand: ramp tối→sáng, mint chỉ ở bậc nóng:
  `MAGENTX_RAMP = ['#01161b','#022A32','#04434b','#076862','#0a967a','#03c996','#00F7A9','#c2ffe8','#ffffff']`.
- Nền: `composite(..., null)` cho `.mov` alpha; `hex('#022A32')` cho mp4 full khung.

```tsx
// src/motion/pixelfx.tsx (phác thảo — chưa có trong xưởng)
import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {createFrame, clearFrame, createFx, composite, hex} from '../vendor/pixelfx/core/index.js';

export const MAGENTX_RAMP = ['#01161b', '#022A32', '#04434b', '#076862', '#0a967a', '#03c996', '#00F7A9', '#c2ffe8', '#ffffff'];
type FxMod = {meta: {duration: number; loop?: boolean}; create?: unknown; draw?: unknown};
const live = new Map<string, {fx: ReturnType<typeof createFx>; i: number}>();

/** Effect ở frame-hiệu-ứng i: chỉ phụ thuộc (mod, opts, i) → thứ tự render & tab song song không ảnh hưởng. */
export const fxAt = (key: string, mod: FxMod, opts: object, i: number, fps: number) => {
	if (!mod.create) { const fx = createFx(mod, opts); fx.update(i / fps); return fx; } // pure: t = i/fps
	let s = live.get(key);
	if (!s || s.i > i) live.set(key, (s = {fx: createFx(mod, opts), i: 0}));           // tua ngược → chạy lại từ 0
	while (s.i < i) { s.fx.update(1 / fps); s.i++; }                                      // bên trong tự chia 120 Hz
	return s.fx;
};

export const PixelFx: React.FC<{mod: FxMod; id: string; x: number; y: number; from?: number;
	opts?: Record<string, unknown>; px?: number; bg?: string | null}> = ({mod, id, x, y, from = 0, opts = {}, px = 4, bg = null}) => {
	const f = useCurrentFrame();
	const {fps, width, height} = useVideoConfig();
	const W = width / px, H = height / px; // x, y tính theo lưới thấp
	const out = useRef<HTMLCanvasElement>(null);
	const buf = useMemo(() => ({frame: createFrame(W, H), img: new ImageData(W, H), low: new OffscreenCanvas(W, H)}), [W, H]);
	useLayoutEffect(() => {
		const {frame, img, low} = buf;
		clearFrame(frame);
		const i = f - from;
		if (i >= 0) fxAt(`${id}|${JSON.stringify(opts)}`, mod, {x, y, palette: MAGENTX_RAMP, ...opts}, i, fps).draw(frame);
		composite(frame, img.data, bg === null ? null : hex(bg));
		low.getContext('2d')!.putImageData(img, 0, 0);
		const ctx = out.current!.getContext('2d')!;
		ctx.clearRect(0, 0, width, height);
		ctx.imageSmoothingEnabled = false;            // nearest-neighbour → pixel vuông sắc
		ctx.drawImage(low, 0, 0, width, height);      // phóng đúng px lần
	}, [f, buf]);
	return <canvas ref={out} width={width} height={height} style={{position: 'absolute', inset: 0}} />;
};
```
- Có thể thay bước `drawImage` bằng canvas W×H + CSS `width:1080; height:1920; image-rendering: pixelated` — nhẹ hơn, nhưng
  `drawImage` cho ra đúng pixel cuối cùng dù có CSS filter/transform phía trên.
- Act: `createAct(mod, {x,y})`, `act.update(1/fps)` cũng replay như trên; rung khung = `drawImage(low, round(sx)*px, round(sy)*px, …)`.
- Nhiều effect chung 1 frame: gọi `.draw(frame, 'back')` → vẽ chữ/vật → `.draw(frame, 'front')` rồi mới `composite`.
- Chữ tiếng Việt: font pixel của lib chỉ ASCII → vẽ chữ bằng font VIỆT POP lên canvas lưới thấp (sau khi font đã load), rồi
  **threshold alpha** (`a > ~110 → 255, else 0`) để bỏ khử răng cưa → chữ pixel sắc, vẫn đủ dấu.
- 3D kiểu pixel: render `<ThreeCanvas width={270} height={480}>` rồi CSS phóng 4× `pixelated` (hoặc `PixelationEffect` mục 3).

---

## 2. react-three-rapier (`...\pmndrs__react-three-rapier\react-three-rapier-HEAD\packages\react-three-rapier`)

### 2.1 API cốt lõi (v2.2.0, fiber 9 / React 19, MIT; engine Rapier của dimforge, Apache-2.0)
- `<Physics>` (bọc `<Suspense>`; `suspend()` import `@dimforge/rapier3d-compat` + `init()`): `gravity=[0,-9.81,0]`, `timeStep=1/60`
  (hoặc `"vary"`), `paused=false`, `interpolate=true`, `updateLoop="follow"|"independent"`, `updatePriority`, `colliders="cuboid"`,
  `numSolverIterations=4`, `numInternalPgsIterations=1`, `allowedLinearError=0.001`, `predictionDistance=0.002`, `minIslandSize=128`,
  `maxCcdSubsteps=1`, `contactNaturalFrequency=30`, `lengthUnit=1`, `debug`.
- `<RigidBody>`: `type` `dynamic|fixed|kinematicPosition|kinematicVelocity`; `colliders` `cuboid|ball|hull|trimesh|false`;
  `ccd`, `canSleep`, `linearDamping`, `angularDamping`, `gravityScale`, `restitution`, `friction`, `density`/`mass`, `lockRotations`,
  `enabledTranslations/Rotations`, `linearVelocity`, `angularVelocity`, `sensor`, `collisionGroups`; sự kiện `onCollisionEnter/Exit`,
  `onIntersectionEnter/Exit`, `onContactForce`, `onSleep/onWake`. Ref → `RapierRigidBody` (`applyImpulse`, `addForce`,
  `applyTorqueImpulse`, `setTranslation`, `setLinvel`…).
- Collider tay: `Cuboid, RoundCuboid, Ball, Capsule, Cylinder, RoundCylinder, Cone, RoundCone, ConvexHull, Trimesh, Heightfield` +
  `<MeshCollider type>`; `<InstancedRigidBodies>`; joints `useFixedJoint/Spherical/Revolute/Prismatic/Rope/Spring`;
  `useRapier()` → `{world, rapier, step, setWorld, isPaused}`; `useBeforePhysicsStep/useAfterPhysicsStep`; snapshot
  `world.takeSnapshot()` / `rapier.World.restoreSnapshot()` (chỉ đúng khi thứ tự tạo object y hệt). Addons: `Attractor`.

### 2.2 Vòng step chạy thế nào (`Physics.tsx`, `FrameStepper.tsx`)
1. `updateLoop="follow"` → `useFrame((_, dt) => step(dt), updatePriority)`; `"independent"` → vòng `requestAnimationFrame` riêng.
2. `step(dt)`: `clamp(dt, 0, 0.5)`. `"vary"` → 1 lần `world.step()` với dt. Cố định → `accumulator += dt; while (acc >= timeStep)`:
   lưu pose trước (nếu `interpolate`), `world.timestep = timeStep`, `world.step(eventQueue, hooks)`, `acc -= timeStep`.
3. Sau đó với mỗi body: pose world → local (`invertedWorldMatrix`), `lerp/slerp` theo `alpha = acc/timeStep`; **body đang ngủ bị bỏ qua**
   (mesh không cập nhật); drain sự kiện va chạm → callback; `invalidate()` nếu còn body động.

### 2.3 Vì sao hỏng khi Remotion render
- `@remotion/three` lúc render đặt `frameloop='never'` và mỗi frame gọi `advance(performance.now())` (`ThreeCanvas.js`).
  Trong fiber 9.8.2, `update()`: `delta = timestamp - clock.elapsedTime` → **delta tính bằng mili-giây** (lần đầu ~ hàng nghìn, sau đó
  20–300 tuỳ máy) → rapier kẹp 0.5 s → **30 bước 1/60 mỗi frame** (nhanh ~15×) và phụ thuộc tốc độ máy.
- Remotion chia frame cho nhiều tab chạy song song: mỗi tab mount world mới ở **frame đầu chunk của nó** → vật "reset" giữa video.
- Studio scrub ngược không quay lại được; interpolation alpha và `isSleeping` phụ thuộc lịch sử → không deterministic.
- Quy tắc chung cho mọi thứ trong ThreeCanvas: **không dùng `delta`, `state.clock`, `useFrame` để tạo chuyển động** — chỉ `useCurrentFrame()`.

### 2.4 Chiến lược tốt nhất
- **A (khuyên dùng) — bake thuần**: hàm `bake(spec)` dùng `@dimforge/rapier3d-compat` trực tiếp, tạo world → bước timestep cố định
  `1/(fps·sub)` từ frame 0 tới N → lưu `Float32Array[frame][body][x,y,z,qx,qy,qz,qw]` → cache module-level theo key (JSON spec).
  Cùng version WASM + cùng thứ tự tạo + cùng input → kết quả y hệt ở mọi tab (WASM đơn luồng). Muốn bit-exact khác máy:
  `@dimforge/rapier3d-deterministic-compat`. Lợi thêm: tra frame O(1), scrub tự do, **time-remap** (slow-mo lúc va chạm, phát ngược, freeze).
- **A' — bake 1 lần cho cả render**: chạy `bake` trong `calculateMetadata` của `<Composition>` và trả dữ liệu qua props (JSON, nên
  < vài MB, làm tròn 4 chữ số), hoặc script Node bake ra `public/physics/<canh>.json` rồi `staticFile` + fetch trong delayRender
  (dễ soát, nhanh nhất khi render).
- **B (chỉ để thử trong Studio)**: `<Physics paused timeStep="vary" interpolate={false}>`, mọi `RigidBody canSleep={false}`, component
  đồng bộ: `useLayoutEffect` theo frame → nếu `frame < simFrame` thì `setWorld(rapier.World.restoreSnapshot(snap0))`; rồi gọi
  `step(1/(fps·sub))` `sub` lần cho mỗi frame thiếu. Mong manh (snapshot phải chụp sau khi mọi body đã tạo; handle phải trùng) → không dùng cho render.

### 2.5 Phác thảo: domino (bake A)
```ts
// src/motion/physics-bake.ts (phác thảo) — cần: npm i @dimforge/rapier3d-compat@0.19.2 (HỎI VIỆT TRƯỚC)
import RAPIER from '@dimforge/rapier3d-compat';
import {useEffect, useState} from 'react';
import {cancelRender, continueRender, delayRender} from 'remotion';

export type V3 = [number, number, number]; export type Q = [number, number, number, number];
export type Body = {half: V3; pos: V3; rot?: Q; fixed?: boolean; friction?: number; restitution?: number; density?: number};
export type Kick = {frame: number; body: number; impulse: V3; at?: V3}; // sự kiện theo FRAME; at = lệch so với tâm
export type Bake = {frames: number; n: number; data: Float32Array};      // [frame][body][x y z qx qy qz qw]

let ready: Promise<void> | null = null;
const init = () => (ready ??= RAPIER.init()); // WASM base64 nhúng sẵn → không cần cấu hình webpack

export const bake = (bodies: Body[], kicks: Kick[], frames: number, fps: number, sub = 4, g = -9.81): Bake => {
	const world = new RAPIER.World({x: 0, y: g, z: 0});
	world.timestep = 1 / (fps * sub);                    // 30 fps × 4 = 120 Hz cố định
	world.integrationParameters.numSolverIterations = 8; // xếp chồng/domino cần > 4
	world.createCollider(RAPIER.ColliderDesc.cuboid(40, 0.5, 40).setTranslation(0, -0.5, 0).setFriction(0.8));
	const rb = bodies.map((b) => {
		const d = (b.fixed ? RAPIER.RigidBodyDesc.fixed() : RAPIER.RigidBodyDesc.dynamic())
			.setTranslation(...b.pos).setCanSleep(false).setCcdEnabled(true);
		if (b.rot) d.setRotation({x: b.rot[0], y: b.rot[1], z: b.rot[2], w: b.rot[3]});
		const body = world.createRigidBody(d);
		world.createCollider(RAPIER.ColliderDesc.cuboid(...b.half).setFriction(b.friction ?? 0.6)
			.setRestitution(b.restitution ?? 0.05).setDensity(b.density ?? 1), body);
		return body;
	});
	const n = bodies.length, data = new Float32Array(frames * n * 7);
	for (let f = 0; f < frames; f++) {
		for (const k of kicks) if (k.frame === f) {
			const c = rb[k.body].translation(), o = k.at ?? [0, 0, 0];
			rb[k.body].applyImpulseAtPoint({x: k.impulse[0], y: k.impulse[1], z: k.impulse[2]}, {x: c.x + o[0], y: c.y + o[1], z: c.z + o[2]}, true);
		}
		rb.forEach((b, i) => { const t = b.translation(), r = b.rotation(); data.set([t.x, t.y, t.z, r.x, r.y, r.z, r.w], (f * n + i) * 7); });
		for (let s = 0; s < sub; s++) world.step();
	}
	world.free();
	return {frames, n, data};
};

const baked = new Map<string, Bake>();
export const useBake = (key: string, make: () => Bake): Bake | null => {
	const [bk, setBk] = useState(() => baked.get(key) ?? null);
	const [h] = useState(() => (baked.has(key) ? null : delayRender(`rapier ${key}`, {timeoutInMilliseconds: 60000})));
	useEffect(() => {
		if (h === null) return;
		init().then(() => { const b = make(); baked.set(key, b); setBk(b); continueRender(h); }).catch((e) => cancelRender(e));
	}, [h]);
	return bk;
};
```
```tsx
// cảnh: 24 quân domino theo đường cong chữ S, cú đẩy ở frame 15
const HALF: V3 = [0.08, 0.5, 0.25];
const dominoes = (count: number): Body[] => Array.from({length: count}, (_, i) => {
	const s = i * 0.55, z = 0.9 * Math.sin(s * 0.7), yaw = Math.atan(0.63 * Math.cos(s * 0.7)); // xoay theo tiếp tuyến
	return {half: HALF, pos: [s - 6, 0.5, z], rot: [0, Math.sin(-yaw / 2), 0, Math.cos(-yaw / 2)]};
});
const KICKS: Kick[] = [{frame: 15, body: 0, impulse: [0.04, 0, 0], at: [0, 0.4, 0]}]; // khối 0.08 kg → Δv ~0.5 m/s ở đỉnh

export const Dominoes: React.FC = () => {
	const f = useCurrentFrame(); const {fps} = useVideoConfig();
	const bodies = useMemo(() => dominoes(24), []);
	const bk = useBake(JSON.stringify({b: bodies, k: KICKS, n: 240}), () => bake(bodies, KICKS, 240, fps));
	if (!bk) return null;
	const i = Math.min(f, bk.frames - 1), d = bk.data;
	return <>{bodies.map((b, k) => { const o = (i * bk.n + k) * 7; return (
		<mesh key={k} castShadow position={[d[o], d[o + 1], d[o + 2]]} quaternion={[d[o + 3], d[o + 4], d[o + 5], d[o + 6]]}>
			<boxGeometry args={[b.half[0] * 2, b.half[1] * 2, b.half[2] * 2]} />
			<meshPhysicalMaterial color={k % 6 === 5 ? '#00F7A9' : '#0b4a52'} roughness={0.35} clearcoat={0.6} />
		</mesh>); })}</>;
};
```
- **Time-remap / slow-mo**: đọc ở frame thực `t = g(f)` → lerp vị trí giữa `floor(t)` và `ceil(t)`, quaternion dùng
  `THREE.Quaternion.slerpFlat(dst, 0, data, oA, data, oB, u)` (đọc thẳng từ Float32Array).
- **Phát ngược** (lắp ráp hoàn hảo): bake vụ nổ từ trạng thái đã xếp đúng chỗ, phát `t = N−1−g(f)` → vật bay về khớp đúng vị trí.
- Va chạm cho chữ: hộp bao từng chữ (`cuboid`) hoặc `ColliderDesc.convexHull(Float32Array)`; X logo = 1 body 2 collider cuboid xoay ±45°
  (thanh `useXGeometry`: 3.2×0.62×0.42 + vát 0.1 → half ≈ [1.7, 0.41, 0.31]).
- Tham số domino: friction 0.5–0.8, restitution 0–0.1, khoảng cách ≈ 0.55× chiều cao, `ccd` cho vật nhanh, solver 8.

### 2.6 Nạp WASM trong Remotion
- Dùng **`-compat`** (WASM base64 nhúng trong JS): bundle webpack của Remotion chạy luôn; bản thường `@dimforge/rapier3d` cần
  `asyncWebAssembly` → tránh.
- `RAPIER.init()` một lần/tab (promise module-level), bọc `delayRender`/`continueRender`, lỗi → `cancelRender`; bake nặng thì tăng
  `timeoutInMilliseconds`. (`<Physics>` của r3r tự `suspend`; `SuspenseLoader` của `@remotion/three` giữ render khi đang suspend.)
- Nếu vẫn dùng `@react-three/rapier` để thử thì cùng version WASM 0.19.2 cho bake, tránh 2 bản WASM trong bundle.

---

## 3. react-postprocessing (`...\pmndrs__react-postprocessing\react-postprocessing-HEAD`, v3.2.2, MIT)

### 3.1 EffectComposer render thế nào (đọc `src/EffectComposer.tsx`)
- `useEffect`: `new EffectComposerImpl(gl, {depthBuffer, stencilBuffer, multisampling=4, frameBufferType=HalfFloatType})`,
  `addPass(RenderPass(scene, camera))`, (tuỳ chọn `NormalPass` + `DepthDownsamplingPass` cho SSAO), `setSize` → `setState`.
  **Con (effect) chỉ mount sau khi composer tồn tại**; `useLayoutEffect` đọc các `<primitive>` effect trong `<group>` → `buildPasses`
  gộp effect liên tiếp vào `EffectPass` (mode `auto`: không gộp 2 effect convolution, hoặc convolution + `mainUv`).
- `useFrame((_, delta) => { …; gl.autoClear = autoClear; composer.render(delta) }, renderPriority = 1)` → priority > 0 nên r3f
  **không tự `gl.render`** nữa ("taking over the render loop").
- Ép `gl.toneMapping = NoToneMapping` (three không tone-map khi vẽ vào render target) → phải tự thêm `<ToneMapping/>` cuối chain.
- Wrapper đổi default: Bloom `BlendFunction.ADD` (gốc là SCREEN), Noise `COLOR_DODGE`; Bloom `luminanceThreshold/Smoothing/mipmapBlur/
  radius/levels`, ToneMapping `min/maxLuminance` chỉ áp lúc khởi tạo (đổi prop = dựng lại effect + compile shader) → chỉ animate prop "live".
- postprocessing gốc: `EffectPass.render` gọi `effect.update(renderer, inputBuffer, deltaTime)` cho từng effect rồi
  `material.time += deltaTime * timeScale` → **mọi effect dùng `time` sống theo delta**.

### 3.2 Nguyên nhân khung trắng/trống trong `<ThreeCanvas>` (xếp theo khả năng)
1. **Composer chưa sẵn ở frame đầu mỗi tab** — `useFrame(…,1)` đăng ký ngay lúc mount nên r3f bỏ render mặc định, nhưng callback
   `return` vì `composerState` còn null (composer tạo trong `useEffect`, sau đó còn 1 vòng re-render mới gắn pass). Trong ThreeCanvas,
   `ManualFrameRenderer` (anh em đứng trước) chạy `advance()` trong `useEffect` **trước** effect tạo composer; frame 0 thì không có
   delayRender theo frame (chỉ dựa `advanceOnCreated`). → mỗi chunk tab có ít nhất 1 khung trống (trong suốt → lộ nền phía sau).
2. **HDR cháy trắng** — ép NoToneMapping + buffer HalfFloat giữ giá trị > 1 (pointLight 45, emissive, clearcoat trong Camera3D),
   Bloom ADD + README mẫu `luminanceThreshold={0}` → cộng sáng cả khung; không có `ToneMapping` ở cuối → clamp → trắng xoá.
3. **Noise mặc định COLOR_DODGE, opacity 1** — dodge chia cho (1−noise) → cháy trắng lốm đốm (README dùng `opacity={0.02}`).
4. **Canvas trong suốt + effect** — 6/7 canvas của Camera3D có `scene.background = null`; bloom/noise ghi màu vào chỗ alpha 0 →
   rgb > alpha trên canvas premultiplied → Chrome cộng lên thành màn trắng mờ/viền trắng; xuất `.mov` alpha càng lỗi.
5. **`delta` mili-giây** (mục 2.3) → `time` uniform khổng lồ, mỗi tab một khác: Noise `rand(uv*(1.0+time))` mất chính xác float
   (sọc/khối), Glitch/ShockWave/LensFlare/Autofocus/Water nhảy loạn; Studio (frameloop `always`, delta giây) ≠ render.
6. **GPU** — mỗi ThreeCanvas = 1 WebGL context (Chrome ~16/trang, mất context cũ nhất); composer thêm HalfFloat MSAA 1080×1920
   + chuỗi mip của bloom; × số tab concurrency → context lost/OOM → khung trống/rác.
7. **Lệch version** — `@react-three/postprocessing` 2.x là cho fiber 8/React 18; `postprocessing` phải nằm trong peer three
   (6.39.6: `>=0.168 <0.188` → OK với 0.187; nâng three lên 0.188 là vỡ).
8. (Không trắng nhưng "hỏng") **DOF theo README cũ** `focusDistance={0} focalLength={0.02}` là API chuẩn hoá cũ; nay `focusDistance`,
   `focusRange` tính bằng **world units** (default 3 / 2), `focalLength` deprecated → mẫu README = nét sát ống kính, mọi thứ nhoè.

### 3.3 Sửa theo thứ tự
0. **Cô lập**: cảnh `PostFxTest` 1 canvas, 1 mesh, nền đục; `npx remotion still <entry> PostFxTest qa/pf-0.png --frame=0 --log=verbose`
   rồi `--frame=1`, `--frame=45`; đọc log console WebGL ("CONTEXT_LOST", "Framebuffer incomplete", "Too many active WebGL contexts").
   Thử thêm `--gl=swangle` (CPU, chậm nhưng luôn chạy): hết trắng → lỗi phía GPU/ANGLE.
1. **Version**: `postprocessing@6.39.6` + `@react-three/postprocessing@3.2.2` (+ three 0.187, fiber 9.8, React 19). Không cần đổi Remotion.
2. **1 canvas, nền đục** (`scene.background = new Color('#022A32')`), `flat`, cảnh post-FX chỉ xuất **mp4 full khung**.
3. **Tham số tường minh**: Bloom threshold 0.9–1.0, intensity ≤ 1; Noise `premultiply` + `OVERLAY`/`SOFT_LIGHT`, opacity 0.05–0.12;
   `<ToneMapping mode={AGX|ACES_FILMIC}/>` **cuối cùng**; DOF bằng world units.
4. `multisampling={0}`; còn lỗi thì `frameBufferType={UnsignedByteType}` (mất HDR bloom, hạ threshold ~0.7).
5. `--concurrency=2` khi thử; ổn rồi mới tăng.
6. **Tự dựng composer** (mục 3.4): tạo đồng bộ, `useFrame(…,1)`, `composer.render(0)`, `time` theo frame → hết lỗi 1 và 5.
7. **Kiểm determinism**: render cùng frame 2 lần (concurrency 1 và 4) rồi so ảnh (`ffmpeg -i a.png -i b.png -lavfi psnr -f null -`
   phải ra `inf`).
8. Hiệu năng: post-FX chỉ ở 1 canvas; giữ DOF giả (nhiều canvas + CSS blur) của Camera3D cho cảnh cần alpha — nó deterministic, rẻ, sạch.

### 3.4 Phác thảo: post-FX deterministic tự dựng (dùng `postprocessing` trực tiếp)
```tsx
// src/motion/postfx.tsx (phác thảo) — đặt TRONG <ThreeCanvas flat ...> nền đục; cần: npm i postprocessing@6.39.6 (HỎI VIỆT)
import React, {useEffect, useLayoutEffect, useMemo, useRef} from 'react';
import {useFrame, useThree} from '@react-three/fiber';
import {useCurrentFrame} from 'remotion';
import {BlendFunction, BloomEffect, ChromaticAberrationEffect, DepthOfFieldEffect, EffectComposer, EffectPass,
	NoiseEffect, RenderPass, ToneMappingEffect, ToneMappingMode, VignetteEffect} from 'postprocessing';
import {HalfFloatType, Vector2, Vector3} from 'three';

export type Look = {focus: (f: number) => [number, number, number]; range: number; bokeh: (f: number) => number;
	bloom: number; grain: number; ca: (f: number) => number};

export const PostFX: React.FC<{look: Look}> = ({look}) => {
	const {gl, scene, camera} = useThree();
	const f = useCurrentFrame();
	const fx = useMemo(() => { // ĐỒNG BỘ lúc render → có sẵn ở advance() đầu tiên của mỗi tab
		const composer = new EffectComposer(gl, {frameBufferType: HalfFloatType, multisampling: 0});
		const dof = new DepthOfFieldEffect(camera, {focusRange: look.range, bokehScale: 3, resolutionScale: 0.5});
		dof.target = new Vector3(); // lấy nét theo 1 điểm world (tự tính focusDistance)
		const bloom = new BloomEffect({mipmapBlur: true, luminanceThreshold: 1, luminanceSmoothing: 0.1, intensity: look.bloom, radius: 0.7});
		const tone = new ToneMappingEffect({mode: ToneMappingMode.AGX});
		const ca = new ChromaticAberrationEffect({offset: new Vector2(), radialModulation: true, modulationOffset: 0.3});
		const noise = new NoiseEffect({premultiply: true, blendFunction: BlendFunction.OVERLAY});
		noise.blendMode.opacity.value = look.grain;
		const grainPass = new EffectPass(camera, new VignetteEffect({offset: 0.35, darkness: 0.6}), noise);
		composer.addPass(new RenderPass(scene, camera));
		composer.addPass(new EffectPass(camera, dof));         // tách pass: mỗi pass ≤ 1 effect convolution
		composer.addPass(new EffectPass(camera, bloom, tone)); // bloom ở HDR, tone map ngay sau
		composer.addPass(new EffectPass(camera, ca));
		composer.addPass(grainPass);                           // grain/vignette trên ảnh đã tone map
		return {composer, dof, ca, grainPass};
	}, [gl, scene, camera]);

	useLayoutEffect(() => { // mọi tham số = hàm của frame; chạy trước advance() của ThreeCanvas
		fx.dof.target!.set(...look.focus(f));
		fx.dof.bokehScale = look.bokeh(f);
		fx.ca.offset.set(look.ca(f), look.ca(f) * 0.6);
		(fx.grainPass.fullscreenMaterial as unknown as {time: number}).time = 1 + (f % 241) * 0.137; // grain đổi mỗi frame, lặp y hệt
	}, [f, fx, look]);

	const last = useRef(''); const tmp = useMemo(() => new Vector2(), []);
	useFrame(() => { // priority 1: chiếm render, chạy bên trong advance() của ThreeCanvas
		gl.getSize(tmp);
		if (`${tmp.x}x${tmp.y}` !== last.current) { fx.composer.setSize(tmp.x, tmp.y); last.current = `${tmp.x}x${tmp.y}`; }
		fx.composer.render(0); // delta 0 → thời gian thực không lọt vào
	}, 1);
	useEffect(() => () => fx.composer.dispose(), [fx]);
	return null;
};
```
- Trước khi dùng, mở `node_modules/postprocessing` kiểm 3 chỗ: `EffectMaterial` có get/set `time`; `DepthOfFieldEffect.target`;
  effect nào mang `EffectAttribute.CONVOLUTION` (để gộp pass cho gọn).
- Glow chọn lọc: vật cần sáng dùng `meshBasicMaterial`/emissive với `toneMapped={false}` và cường độ 2–4 → chỉ chúng vượt ngưỡng 1.

### 3.5 Bảng effect (giá trị gợi ý cho MagentX)
| Effect | Tham số chính | Theo thời gian? | Ghi chú Remotion |
|---|---|---|---|
| Bloom | `luminanceThreshold` (gốc 1.0) 0.9–1 · `luminanceSmoothing` 0.03–0.15 · `intensity` 0.4–1 · `mipmapBlur` true · `radius` 0.6–0.85 · `levels` 8 · `resolutionScale` 0.5 | Không | chỉ animate `intensity` |
| SelectiveBloom | như Bloom + `lights`, `selection` | Không | glow riêng vật |
| DepthOfField | `focusDistance` (world, gốc 3) · `focusRange` (world, gốc 2) · `bokehScale` 1–6 · `resolutionScale` 0.5 · `target` Vector3 | Không | rack focus = đổi `target` theo frame; KHÔNG dùng `<Autofocus>` (damp theo delta) |
| Noise | `premultiply` · blend (wrapper: COLOR_DODGE) · opacity | **Có** (`time`) | OVERLAY 0.05–0.12; đặt `time` = f(frame) |
| Vignette | `offset` (gốc 0.5) 0.3–0.5 · `darkness` (gốc 0.5) 0.5–0.8 · `eskil` false | Không | |
| ChromaticAberration | `offset` Vector2 UV 0.001–0.004 · `radialModulation` · `modulationOffset` 0.15–0.3 | Không | xung theo beat: `0.004·e^{-(f-hit)/4}` |
| Glitch | `delay` [1.5,3.5]s · `duration` [0.6,1]s · `strength` [0.3,1] · `columns` 0.05 · `ratio` 0.85 · `dtSize` 64 · `mode` | **Có + Math.random** | không deterministic → dùng SeededGlitch dưới |
| ToneMapping | `mode` AGX / ACES_FILMIC / NEUTRAL / REINHARD2… · `whitePoint`, `middleGrey` | chỉ mode ADAPTIVE | tránh `REINHARD2_ADAPTIVE` (thích nghi theo delta) |
| Khác | Pixelation `granularity` · ColorDepth `bits` · Scanline `density`(+`scrollSpeed` theo time) · Water (time) · ShockWave (`explode()`+time) · LensFlare (time+damp) · ASCII, Halftone, Kuwahara, LUT, HueSaturation, BrightnessContrast, TiltShift/2, SMAA/FXAA, SSAO/N8AO (normal pass), GodRays, Outline, Grid, Sepia, DotScreen, Sharpness, Ramp, Linocut, Texture | ghi trong ngoặc | effect có time/damp phải điều khiển bằng frame |

**Glitch deterministic** (thay `GlitchEffect`): lịch bật/tắt dùng `seed()`/`span()` của `motion.ts`, shader chỉ đọc uniform.
```ts
import {Effect, EffectAttribute} from 'postprocessing';
import {Uniform} from 'three';
const FRAG = /* glsl */ `
uniform float uSeed; uniform float uAmt;
float h(float n) { return fract(sin(n * 91.345 + uSeed * 47.853) * 43758.5453); }
void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
  float row = floor(uv.y * 28.0);
  float tear = step(0.78, h(row)) * (h(row + 3.1) - 0.5) * 0.12 * uAmt; // xé ngang từng dải
  vec2 u = vec2(fract(uv.x + tear), uv.y), o = vec2(0.008 * uAmt, 0.0);
  outputColor = vec4(texture2D(inputBuffer, u + o).r, texture2D(inputBuffer, u).g, texture2D(inputBuffer, u - o).b, inputColor.a);
}`;
export class SeededGlitch extends Effect {
	constructor() {
		super('SeededGlitch', FRAG, {attributes: EffectAttribute.CONVOLUTION,
			uniforms: new Map([['uSeed', new Uniform(0)], ['uAmt', new Uniform(0)]])});
	}
}
// mỗi frame: g.uniforms.get('uSeed')!.value = Math.floor(f / 2); g.uniforms.get('uAmt')!.value = burst(f) (0 khi tắt)
// bản "đơn sắc mint" kiểu MvMagentX: thay RGB split bằng mix(color, vec3(0.0,0.97,0.66), tearMask)
```

---

## 4. Repo/tool tham chiếu đáng học
| Tên | URL | Vì sao |
|---|---|---|
| pmndrs/postprocessing | https://github.com/pmndrs/postprocessing · docs https://pmndrs.github.io/postprocessing/public/docs/ | engine thật bên dưới; đọc `EffectPass`, `BloomEffect`, `DepthOfFieldEffect`, `GlitchEffect` |
| react-postprocessing docs | https://docs.pmnd.rs/react-postprocessing | props từng effect (dùng để look-dev trong Studio) |
| Rapier JS user guide | https://rapier.rs/docs/user_guides/javascript/getting_started_js | API World/RigidBodyDesc/ColliderDesc; trang determinism + serialization (snapshot) |
| react-three-rapier API | https://pmndrs.github.io/react-three-rapier/ | props đầy đủ; addons `Attractor` cùng repo |
| Fix Your Timestep (Gaffer) | https://gafferongames.com/post/fix_your_timestep/ | lý thuyết accumulator mà r3r dùng |
| Sprite Fusion pixel-art VFX (Hugo Duprez, MIT) | https://www.spritefusion.com/pixel-art-vfx | thước đo chất lượng + nguồn `sim.js` |
| Bài "How to make (good) pixel art effects with Claude" | https://www.spritefusion.com/blog/how-to-make-good-pixel-art-effects-with-claude | quy trình làm effect cùng Claude |
| Hollow Crown (MIT) | https://github.com/rehan-remade/hollow-crown | hit-stop, pose 12 fps, target bật lò xo → áp cho "cú chốt" MG |
| pixelfx gallery | https://patch-gg.github.io/pixelfx/ | xem live 244 effect trước khi chọn |
| n8ao | https://github.com/N8python/n8ao | AO chất lượng cao (dependency của r-pp) |
| maath | https://github.com/pmndrs/maath | toán/easing; `easing.damp` là thứ KHÔNG dùng khi render |
| drei (`Text3D`, `Center`) | https://github.com/pmndrs/drei | chữ 3D MAGENTX nhanh (cần typeface JSON) |
| Remotion docs | https://www.remotion.dev/docs/three-canvas · /docs/delay-render · /docs/calculate-metadata · /docs/using-randomness | các điểm nối ở trên |
| Aseprite sprite sheet JSON | https://www.aseprite.org/docs/sprite-sheet/ | định dạng sheet pixelfx xuất ra |

---

## 5. Ba demo (9:16, 1080×1920, 30 fps, màu MagentX #022A32 / trắng glow khẽ / mint #00F7A9)

### D1 · PIXEL — "MAGENTX ARCADE" (8 s, mp4 full khung)
- Lưới 4× (270×480), nền `#022A32`. f0–240: `weather/aurora` recolor (`palette` = MAGENTX_RAMP, `upper` = mint→trắng) ở 180 hàng trên,
  sao lấp lánh; mật độ thấp, chậm.
- f30–60: `arcane/spell-charge` gom hạt mint vào giữa khung (y≈260). f60: **slam** — `impacts/impact-frame` (9 frame) + rung 2 px×4,
  chữ "MAGENTX" pixel (Be Vietnam Pro 900 vẽ ở lưới thấp + threshold alpha) rơi xuống, hero frame trắng 2 frame.
- f66–170: 2× `explosions/firework-burst` (seed khác nhau, ramp mint/trắng) lệch nhịp 18 frame + `ui/confetti` recolor teal/mint;
  `light` k ≤ 0.5 để không cháy.
- f200–240: `transitions/crt-off` thu về 1 chấm mint → logo X pixel. QC: chỉ 1 accent mint, chữ trong safe zone, không flicker ngoài cú slam.

### D2 · PHYSICS — "X LẮP RÁP" (8 s, mp4; bake rapier)
- Bake #1: 7 khối chữ M-A-G-E-N-T-X (extrude, collider cuboid) đứng đúng chỗ ở y≈2.5 → frame 0 bake: xung lực ra ngoài ngẫu nhiên có seed,
  gravity 0 → 45 frame. **Phát ngược** f0–40 (time-remap outExpo) → chữ bay về khớp; f40 hit-stop 3 frame + `ca` 0.004 suy giảm.
- Bake #2 (f50→): X logo khối mint (compound 2 cuboid) rơi từ trên xuống hàng 20 domino teal mỏng dưới chữ → domino đổ thành sóng;
  slow-mo 0.35× trong 12 frame quanh va chạm (đọc baked frame thập phân + slerpFlat).
- f150–240: camera `keyedCamera` trôi chậm, bóng VSM như Camera3D; tagline DOM trắng glow khẽ hiện lúc domino cuối nằm xuống.

### D3 · POST-FX — "ÁNH SÁNG THẬT" (6 s, mp4; 1 canvas + PostFX tự dựng)
- Cảnh: X mint `toneMapped={false}` emissive ×3 ở giữa, 3 thẻ kính teal ở tiền/hậu cảnh, nền `#022A32`, camera đẩy chậm 1 đường.
- DOF: f0–60 nét vào thẻ tiền cảnh (`target` = tâm thẻ), f60–90 **rack focus** sang X (`target` nội suy ease), `focusRange` 1.2,
  `bokehScale` 3→5. Bloom threshold 1, intensity 0.6, radius 0.7 → chỉ X và mép thẻ phát sáng. ToneMapping AGX cuối.
- Grain OVERLAY 0.08 (time theo frame), Vignette 0.35/0.6, ChromaticAberration xung 0.004 ở f90 (cú chốt) rồi tắt.
- QC: render f0/f60/f90/f179 bằng `npx remotion still`; render lại f90 với concurrency khác → so PSNR `inf`; so cạnh bản DOF giả
  (Camera3D) để Việt chọn look.

---

## Cần Việt xác nhận / bước tiếp
- Cài gói (chưa cài gì): `postprocessing@6.39.6` (+ tuỳ chọn `@react-three/postprocessing@3.2.2` để look-dev trong Studio),
  `@dimforge/rapier3d-compat@0.19.2` (hoặc `-deterministic-compat@0.21.0`). Không đụng version Remotion.
- Cho phép vendor code pixelfx (MIT) vào `src/vendor/pixelfx/` sau khi review từng file sẽ dùng.
- Chọn demo làm trước; theo quy trình xưởng: mô tả → Việt duyệt → mới code. Glow/grain/DOF/glitch chỉ dùng khi có lý do (DNA ref).
