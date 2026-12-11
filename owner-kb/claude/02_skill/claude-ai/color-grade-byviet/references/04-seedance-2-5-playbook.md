# 04 — Seedance 2.5 color playbook

Contents
1. What Seedance 2.5 is (as of October 2026) and how that affects color
2. Where the color block goes in each prompt structure
3. Rules for writing color for 2.5 (with the reasons)
4. Color over time: a color arc inside one 30-second clip
5. Image and video references for color
6. Regrading an existing clip with the edit task
7. Extending a video without color jumps
8. Draft → final → post
9. Full color failure table
10. Color checklist before pressing Generate
11. Sources

---

## 1. What Seedance 2.5 is, and how that affects color

**Timeline:** announced at Volcano Engine's FORCE conference (23 June 2026), officially launched 31 July 2026, API on Volcengine Ark from 7 August 2026 (model ID `doubao-seedance-2-5-260628`). Individual users reach it through Jimeng/Dreamina, Doubao, Xiaoyunque and third-party platforms such as Higgsfield. On 23 October 2026 a 2.5 4K version with 10-bit color depth was added, currently limited to a group of enterprise and studio partners.

**Specs that matter for color and structure:**
- 4–30 second clips in a single generation; edit and extend tasks.
- Up to 50 references: ≤30 images, ≤10 videos (≤30 s in total), ≤10 audio clips (≤30 s in total).
- Output: 480p/720p in 8-bit, 1080p in 10-bit; a `mov` format (yuv444p) helps preserve color for edit/extend.
- Per-second timestamps are an official capability (the 2.0 guide advised against strict timestamps; 2.5 responds to them well).
- Official sample prompts typically run 500–1500 words; 2.5 rarely drops information from a long prompt when it is clearly organized.
- Multilingual prompts (English, Chinese, Vietnamese and more).

**The model's character — "literal":** the Seed team rebuilt the training data around filmmaking standards, and the community notes that 2.5 holds back from adding cuts and "beautifying" on its own the way 2.0 did. When a model does 100% of what you write, the model's ceiling becomes your ceiling. For color: there is no "pretty default color" to fall back on — the color paragraph has to stand on its own.

## 2. Where the color block goes

**a) The official four-part structure** (references → one-sentence summary → events by timestamp/shot → closing constraints):
- Summary sentence: contains the genre + **one look phrase** (e.g. "a cold restrained night drama").
- Events: each stage states the light or color *change*, if any (never repeat the whole block).
- Closing constraints: overall lighting tone + PALETTE + TONE + SKIN + LOCK.

**b) Higgsfield-style sectioned structure** (GLOBAL STYLE → SCENE → CHARACTERS → LOCATION → FIRST FRAME → SHOTS → OPTICS → CAMERA → PHYSICS → LIGHTING → AUDIO):
- GLOBAL STYLE: the LOOK sentence + texture + anything that must not appear. Every later section has to match it.
- LIGHTING: detailed LIGHT & COLOR; add a `COLOR:` line for PALETTE 60/30/10 + TONE + MEANING.
- POSITIVE LOCKS / Continuity: the LOCK line.

**c) The author's 15-block framework** (cinematic-ai-video-prompting): LIGHTING (block 10) ← LIGHT & COLOR; STYLE (block 13) ← LOOK + PALETTE + TONE + TEXTURE (the project's fixed Style Prefix); POSITIVE CONSTRAINTS (block 15) ← LOCK.

**d) The author's timecoded prompts** (higgsfield-timed-prompts): LOOK paragraph = LOOK sentence + per-location light sources + condensed palette; KEEP CONSISTENT ← LOCK (e.g. "colour rich and saturated in every shot — never washed out").

**e) Chinese prompts** (shotlist-builder): `风格` holds the look; `灯光` holds the light sources; `色彩：60:30:10——…` uses specific color names (bilingual glossary in `05`, section 7).

## 3. Rules for writing color for 2.5

1. **One dedicated lighting paragraph per prompt.** Light direction + light quality (hard/soft) + contrast (low key / bright and airy). Once that paragraph is written, the word "cinematic" can be deleted from the rest of the prompt — the lesson from the official launch samples.
2. **A three-layer palette** (a large-area base → a secondary layer tied to the subject → a small recurring accent). The official samples use exactly this structure; a horror sample, for instance: a base of desaturated cold blue-green shadow and grey concrete; a secondary layer of an animal's wet dark fur and a navy jacket; an accent of sickly fluorescent glow and a faint green exit sign in the distance.
3. **Say the term, then describe it** (the official rule for uncommon terms). `Split-tone: shadows lean teal, highlights lean gold, skin stays neutral.`
4. **Bind colors to objects and light sources.** Not "blue tones", but "the walls and the rain read steel blue".
5. **Numbers are allowed, with the visible result.** An official sample uses `white balance 4000K` together with a teal-and-amber grade, 35mm, shallow depth of field, film grain, sea mist and golden-hour glow. Kelvin helps, but the descriptive sentence is what decides.
6. **The opening words weigh the most.** Put the LOOK sentence early.
7. **One look, at most three main hues + neutrals.** Many equal colors = no color tells the story.
8. **Affirmative; negatives only as a short tail.** The official guide recommends negatives mainly for subtitle/audio control and a short negative block; the community observes that the more "no..." sentences, the cleaner but more plastic the image, with micro-expressions lost.
9. **No color text inside `( ) < > { } 【 】`.** The 2.5 guide's convention: `( )` music, `< >` sound effects, `{ }` dialogue, `【 】` subtitles. Use commas, colons and dashes.
10. **No film stock / camera / LUT names, no director / DP / film titles in the prompt.** Reasons: the model follows visual evidence, not labels; proper names can pull logos or text into the image or hit copyright filters (the 2.0 line drew objections from studios over IP content). Translate them into descriptions with `05`.
11. **Do not stack quality adjectives** (`8K, ultra HD, hyper-detailed, masterpiece`): they push the image toward over-sharpening, HDR and plastic. Resolution belongs in the UI/API settings.
12. **For "real", keep the imperfections.** Xiaoyunque's guide: do not ask at the same time for heavy beautification, perfectly symmetrical faces, ultra-clean studios and strong skin smoothing; keep pores, wrinkles, natural skin sheen and real ambient light.

## 4. Color over time: a color arc inside one 30-second clip

**The stage method:** each timestamp range has **one** main color change, a **visible cause**, and an **end state** the next stage continues from. Ranges are contiguous (0–6s, 6–12s...), with no gaps.

**Five reliable ways to change color:**
1. *A light-source event:* a lamp on/off, clouds over the sun, a door opening, lightning, a fire flaring, headlights sweeping past.
2. *Time passing:* the sun sinking gradually (state the speed: "over ten seconds").
3. *A cut to another world:* `HARD CUT` + a new LOOK sentence right after the cut point.
4. *Color "blooming" with emotion:* black and white → color as the character awakens. The official 2.5 "six rooms" sample does exactly this: each room carries one emotion with light determined by the view outside its window (the warm room in soft orange light, the sad room in black and white with cold grey light), and in the sad room the character switches the light off and on again so the room turns to color.
5. *Two alternating image qualities:* tag each beat (e.g. a clean [FILM] look and a degraded [REPORTER CAM] look) and state that the two never mix.

**Example (English, inserted into the events section):**
```
0–8s: Late afternoon. Warm gold sunlight through the kitchen window, honey tones on the wooden table, soft contrast. End state: her face lit warm from screen-left.
8–16s: A cloud bank slides over the sun. Over eight seconds the gold drains to a flat cool grey; saturation falls, shadows deepen. End state: the room is cool and grey, her face in soft shadow.
16–24s: She switches on the small table lamp. A single amber pool appears on her hands and the letter; everything beyond it stays cool grey.
24–30s: Hold. Only the lamp pool is warm; the rest of the frame remains cool and still.
```

**Avoid:** demanding color changes at a frequency ("flicker three times per second") unless a described faulty light source causes it; cramming two color changes into one short stage.

## 5. Image and video references for color

**Give a clear role, and say what NOT to take:**
```
@image4 defines only the color palette, contrast, light quality and grade of the film; do not use its people, objects, layout, framing or composition.
```
Then still **describe the grade in words** — with only an image and no description, the model often imitates the wrong thing (composition instead of color). A community tip: "match @Image 1's grade: desaturated blue, high contrast, crushed blacks".

**Reference budget priority** (official guide): main characters > key products and props > setting > overall style. The "style / color" image is the first thing dropped when over budget; one color image is usually enough.

**Location plates carry their own color.** Say whether to keep it or change it: `@loc_cafe defines the space and materials only; relight it as a cold blue-hour scene with warm practical lamps` — or `keep the color temperature and brightness of the characters and scenes in the reference images` (an official sample uses a constraint like this).

**Storyboards, line art, white models (3D previs) and blocking maps carry no color.** Official samples that use storyboards still assert "live-action color footage, real color throughout" and exclude black and white, monochrome, grayscale and sketch lines. With white models: only write "follow the lighting of video 1" if that video truly has lighting changes you want to keep; otherwise take only motion and camera.

**Character sheets** must be neutral (the convention of the character-sheet-prompt skill) so characters take each scene's new light correctly.

## 6. Regrading an existing clip with the edit task

**Technical conditions:** the edit task keeps the source aspect ratio and (almost exactly) the source duration (`ratio` adaptive, `duration` -1 via the API); the source video is 4–30 s, ideally under 20 s; the prompt should contain a clear edit keyword (edit / change / replace — or 编辑视频、修改、替换、改成).

**The official five-block template, applied to color:**
```
[Edit Goal] Edit @Video 1. Only from [4–7] seconds, change [the cool blue light on the right wall] to [warm orange light].
[Source Video Role] @Video 1 is the sole editing master. It defines the character, room layout, actions, composition, camera movement, audio and event order.
[Edit Scope] Change only [the light color on the right wall and the area it illuminates]. Allow skin tones to respond naturally to the new light.
[Content to Preserve] Keep identity, wardrobe, expression, position, motion, room structure, camera movement, dialogue and ambience unchanged.
```
(The square-bracket labels are the template's block names — keep them; the `[...]` parts inside each sentence are to be filled in.)

**Relighting the whole clip:** state the current state and the target state: `Change the lighting in @Video 1 from harsh midday overhead light to low warm side light at sunset; keep everything else unchanged.`

**Fixing a local color error:** `Edit @Video 1: remove the green cast from her skin only, restore natural warm skin tones; keep the background grade, lighting direction and everything else unchanged.`

**Xiaoyunque's segment reshoot (片段重拍):** state four things — what to change, what to keep, the desired effect, what must not change. Change one thing per pass (only the lamp color, or only the skin).

## 7. Extending a video without color jumps

- Forward extension: first describe the **light and color state of the last frame** (light source, temperature, darkness, dominant color), then what happens next.
- Backward extension: describe the source video's first frame as the **end state** of the new segment, including its light.
- Add `same grade, white balance and exposure as @Video 1, no color jump at the boundary`.
- Check both sides of the boundary: skin color, black level, color temperature.

## 8. Draft → final → post

1. Test the color direction in 480p draft mode (cheap, fast) — judge palette, temperature, black level.
2. Final at 1080p (10-bit); choose `mov` if you will edit, extend or keep grading; judge gradients (sky, mist, smoke) on this version.
3. Post (DaVinci Resolve, etc.): match color between separately generated clips, add subtle grain and halation, fix skin with qualifiers. Grain added in post is safer than grain in the prompt (no washout).
4. Change only **one** color variable per iteration (only the key temperature, or only the black level) and keep a log — the same general rule as the author's 15-block framework.

## 9. Full color failure table

| # | Symptom | Usual cause | Fix |
|---|---|---|---|
| 1 | Washed out, grey, veiled | film / vintage / dreamy / haze words without anchors | remove film-emulation words; `deep clean blacks, dense rich color, solid contrast`; or `clean modern digital cinema look` |
| 2 | Crushed blacks with no detail, faces too dark | generic "dark / moody", low key without an anchor | `low-key but faces readable: narrow warm key on faces, shadows deep with detail` |
| 3 | Orange skin / grey-blue skin | the grade pushes skin too | a separate SKIN sentence; bind the cast to background and shadows |
| 4 | The whole frame is one color | only one color named, no counterweight | add a neutral layer + a complementary accent; `whites stay clean neutral` |
| 5 | Black and white / grey leaks in | storyboards, line art, white models, grey images | `full natural color footage`; exclude black-and-white, grayscale, sketch, line art |
| 6 | Glowing blue/red eyes | strong colored light + strong emotion (noted in the official guide) | highest priority: `normal human eyes, no glowing pupils; colored light only touches facial contours` |
| 7 | Neon / HDR overload, "AI slop" | vibrant, neon, HDR, 8K, ultra detailed | `restrained saturation, natural dynamic range`; only two neon colors, everything else dark |
| 8 | Color drifts between shots / in the second half of 30 s | no LOCK, vague light source | LOCK + "light unchanged for the full duration"; paste the same color block verbatim into every prompt of the scene |
| 9 | Color jumps between separately generated clips | each prompt describes color differently | a fixed color Style Prefix, the same color reference image; re-match in post |
| 10 | Oily, waxy, plastic skin | demanding perfection + too many negatives | `unretouched skin, pores, natural sheen, no beauty smoothing`; cut negatives |
| 11 | Screens / neon spill color onto skin and clothes | strong colored sources near the subject | `screens glow only as background elements; no colored spill on skin or clothing` |
| 12 | The grade is ignored | look sentence at the end, only a grade name | move LOOK to the top; replace the grade name with light sources + concrete TONE |
| 13 | Wrong time of day | no sun position or sky color | state the sun's height, the sky color, the shadow length |
| 14 | The reference image's composition is copied instead of its color | unclear image role | the "defines only... do not use..." sentence + the grade described in words |
| 15 | Flares or reflections in the wrong color | a blue flare on a tungsten lamp | flare in the source's color: `warm-orange streak off the tungsten lamp` |
| 16 | Banding in skies or mist | 8-bit output, smooth gradients | judge at 1080p 10-bit; add a little texture or grain in post |
| 17 | Unwanted light flicker | vaguely described faulty lights, "dynamic light" | `steady exposure throughout`; allow flicker only on a named source |
| 18 | Strange text or logos appear | brand names in the prompt | delete proper names, replace them with a description of the look |

## 10. Color checklist before pressing Generate

1. Is there a LOOK sentence at the start of the prompt (or in GLOBAL STYLE / the summary sentence)?
2. Is there a concrete light source: what it is, color temperature, direction, hard or soft?
3. A three-layer palette bound to objects, with specific color names?
4. Does TONE cover black level, highlights, contrast and saturation?
5. Is there a SKIN sentence (and WHITES if needed)?
6. Does every "film / vintage / dreamy / faded" word have a density anchor?
7. No contradictions (deep vs lifted blacks; rich vs drained; warm vs cold without assigned roles)?
8. No brand / director / film names; no color text inside `( ) < > { } 【 】`?
9. Color changes over time: one change per stage, with a cause and an end state?
10. Is there a LOCK line; is the negative tail short (≤ 3–4 clauses)?
11. Do color references have a role sentence + a "do not use" sentence? Have storyboards and white models been given the "full color" assertion?
12. Does `scripts/check_color_block.py` report no ERROR?

## 11. Sources

- Volcano Engine Ark — *Doubao Seedance 2.5 tutorial* (教程, updated 22 October 2026): https://ark.volcengine.com/region:cn-beijing/docs/seedance-2-5
- *Doubao Seedance 2.5 prompt guide* (提示词指南, the official prompt guide): https://docs.volcengine.com/docs/82379/2607689
- Xiaoyunque — *Seedance 2.5 user manual* (使用手册, official manual with sample prompts): https://www.xiaoyunque.com/tutorials/seedance-2-5
- Higgsfield — *Seedance 2.5: Complete Prompting Guide* (13 August 2026): https://higgsfield.ai/blog/seedance-2-5-prompting-guide
- Summaries of the official guide: metricsmule.com/ai/seedance-2-5-prompt-guide · tryonr.com/blog/seedance-2-5-prompt-guide · suno.bi/en/blog/seedance-2-5-prompt-guide
- News on the 2.5 4K 10-bit version (23 October 2026): post.smzdm.com/p/aqrqv6mx
- The author's own field experience in the higgsfield-timed-prompts skill (the fix for washed-out color).
