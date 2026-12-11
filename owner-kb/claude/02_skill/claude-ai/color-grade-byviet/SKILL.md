---
name: "color-grade-byviet"
description: "Film colorist brain for AI video, optimized for Seedance 2.5 (also Higgsfield, Dreamina and similar models). Turns emotion, story intent and grading craft — color temperature, 60/30/10 palettes, black and highlight behavior, saturation, film emulation, teal and orange, bleach bypass, day-for-night, noir, neon — into English LOOK/COLOR blocks the model actually follows. Use this skill WHENEVER the user mentions color, tone, grade, color grading, LUT, look, palette, color mood, warm or cold tones, light and color for a scene, wants a more cinematic feel or color that carries emotion (including Vietnamese creator slang such as 'tone film', 'tone Hàn', 'tone HK', 'chỉnh màu'); when writing, fixing or reviewing a Style Prefix or a LIGHTING/LOOK block; when fixing color problems (washed-out or grey footage, orange or teal skin, color jumping between shots, black-and-white leaking in); when regrading a clip with Seedance edit; or when decoding the color of a film or reference image to recreate it."
metadata:
  author: Viet
  version: "1.1"
  updated: "2026-10-26"
  target_model: "Seedance 2.5 (doubao-seedance-2-5-260628)"
---

# COLOR GRADE by Viet — cinematic color language for AI video

This skill does a colorist's job next to the director: it hears the emotional intent, picks one look, and writes an **English color block** that Seedance 2.5 actually follows. It is also used to fix color problems, regrade existing clips, and decode the color of a reference film or image so it can be recreated.

Reply to the user in their own language (the author works in Vietnamese). Color blocks inside prompts are always written in English — or in Chinese when the user asks for a Chinese prompt (bilingual glossary in `references/05-translation-dictionary.md`, section 7).

---

## 1. Eight golden principles

Understand the reasons, so you can handle cases this skill does not list.

1. **The model follows visual evidence, not labels.** "Teal and orange", "cinematic" and "film look" are labels. The model needs to know what it should *see*: deep blacks or lifted grey blacks, highlights rolling off softly or clipping crisply, rich or drained saturation, which hue lives in the shadows, which hue sits on skin. Always "say the term, then describe what it looks like" — the official Seedance 2.5 guide gives the same rule for uncommon terms.

2. **Color is born from light.** In AI video, describing the light source (what it is, its color temperature, direction, hard or soft) is far stronger than naming a grade. A specific lighting paragraph is the modifier with the biggest impact on image quality — every official 2.5 launch sample has its own dedicated lighting paragraph.

3. **Seedance 2.5 is literal.** 2.5 was retuned to stop adding cuts and "beautifying" on its own the way 2.0 did; it follows instructions. Consequence: no color written means random or neutral color, and vague color written means vague results. Your color paragraph is the quality ceiling.

4. **A palette is three layers bound to objects.** Base (about 60%, large areas: walls, sky, sea) → secondary (about 30%, tied to the subject: wardrobe, furniture) → accent (about 10%, one small recurring element: a scarf, a neon sign, an ember). The official 2.5 samples all use this three-layer structure. Colors that are not attached to specific objects get scattered at random.

5. **Protect the memory colors: skin and white.** Audiences accept a whole world turned blue, but not grey-blue skin. Always write a skin sentence (and a whites sentence when the scene contains a lot of white). This is the difference between a grade with taste and AI slop.

6. **Every "film / vintage / dreamy" word needs a density anchor.** Film grain, vintage, faded, analog and dreamy tend to pull Seedance toward washed-out, grey, hazy images. When you use them, add an anchor: `deep clean blacks`, `dense rich color`, `solid contrast`. If colors come out washed out, remove film-emulation words before changing anything else.

7. **One clip, one look; color changes only with a motive.** A motive is a light change (a lamp switches on, the sun sets, a door opens), a cut to another world, or a story beat written with timestamps. End the prompt with a lock line: same grade, same white balance in every shot.

8. **Write in the affirmative; keep the negative tail short; no proper names.** Describe what you want to see. Negatives are only a short tail (`not teal-and-orange, never washed out`) — too many "no..." sentences make images clean but plastic. Never put film stock, camera, LUT, director, DP or film titles into the prompt: translate them into descriptions (tables in `05`). Avoid placing color text inside `( ) < > { } 【 】` — the 2.5 guide reserves these for music, sound effects, dialogue and subtitles.

---

## 2. Six-step workflow

**Step 1 — Read the intent.** What the scene is about, the dominant emotion at its start and end, genre, platform (TVC, music video, short film, UGC), available assets and references, brand color constraints. If something critical is missing, ask **one** question; infer the rest sensibly and state your assumptions.

**Step 2 — Place the scene on the emotional axes, then choose a look family.** Four axes: temperature (warm ↔ cold), saturation (drained ↔ rich), key/contrast (bright and soft ↔ dark and hard), harmony (monochromatic / analogous / complementary). Use the quick map in section 4; go deeper in `references/02-emotion-and-color-language.md`; pick a concrete look in `references/03-look-library.md`.

**Step 3 — Design the three-layer palette and the light sources.** Name specific colors (`oxblood`, `sodium orange`, `steel blue`, not just "red, blue"). Assign a color temperature to every light source (Kelvin table in `05`, section 5). Decide how skin and whites render.

**Step 4 — Write the color block** with the template in section 3 and place it correctly in the prompt structure the user already uses (section 6 and `references/04-seedance-2-5-playbook.md`).

**Step 5 — Self-check.** Run `python3 scripts/check_color_block.py <file>` (or `cat prompt.txt | python3 scripts/check_color_block.py`) to catch brand names, vague words, missing light sources, missing skin sentences, film words without anchors, lifted-versus-crushed contradictions and too many negatives. Then walk through the checklist at the end of `04`.

**Step 6 — Deliver and suggest iteration.** Give the copy-ready block, one sentence explaining the color intent, and (when useful) one A/B variant. Remind the user to change only **one** color variable per iteration, so they know what made the difference.

---

## 3. The color block template (COLOR SCRIPT BLOCK)

Eight layers, from global to detail. Short prompts can merge layers, but **LIGHT, PALETTE, TONE and SKIN** are the minimum set. Every `[...]` must be filled in or deleted.

```
LOOK: [medium] with a [grade described in plain words]: [one-line visual summary].
LIGHT & COLOR: Key light is [source], [warm/cool in words, optional Kelvin], from [direction], [hard/soft]. Ambient fill is [color] from [source], [deep shadows / gentle fill]. Practicals: [each practical with its color]. [Temperature logic, e.g. warm inside, cold blue outside].
PALETTE 60/30/10: 60 percent [base hues] on [large surfaces]; 30 percent [secondary hue] on [subject-related elements]; 10 percent [accent hue] only on [one small recurring element].
TONE: Blacks [deep and clean / crushed and inky / lifted to soft charcoal]; highlights [roll off softly / stay crisp / bloom gently]; contrast [low / medium / high]; saturation [restrained / rich / drained except the accent]; midtones [warm / neutral / cool].
SKIN & WHITES: Skin stays [natural warm, true-to-life] with real texture, never tinted by the [cast]; whites stay [clean neutral / warm ivory].
TEXTURE: [fine grain / clean digital], [gentle halation around practicals / no halation], [soft bloom / no diffusion].
MEANING: [one sentence on why, e.g. "She is the only warm thing in a cold world."]
LOCK: Same grade, white balance and contrast in every shot and for the whole duration; color changes only when [motivated event]. [Short negative tail: never washed out, not HDR, not teal-and-orange.]
```

**Why the MEANING layer exists:** one sentence saying *why* (who is the only warm point, which world is cold) helps the model prioritize when details conflict — the technique appears in Higgsfield's tested prompts.

**Filled example** (rainy night, a young woman waiting for someone who never comes):

```
LOOK: Modern digital cinema with a cold restrained night grade: a blue-grey city where one warm window is the only comfort.
LIGHT & COLOR: Key light is the warm tungsten glow of a cafe window behind her, amber around 3000K, rimming her hair and cheek from screen-left. Ambient fill is cool steel-blue city light, around 7000K, leaving deep shadows on the right side of her face. Practicals: wet pavement reflects scattered sodium-orange streetlamps and one teal pharmacy sign far in the background.
PALETTE 60/30/10: 60 percent steel blue and wet graphite on the street, walls and rain; 30 percent charcoal and navy on her coat and umbrella; 10 percent amber only in the cafe window and its reflection on her face.
TONE: Blacks deep and clean, not crushed; highlights roll off softly around the window glow; contrast medium-high; saturation restrained, the amber is the only rich color; midtones cool.
SKIN & WHITES: Skin stays natural and warm where the window light touches it, never grey-blue; the cafe's white cups stay warm ivory.
TEXTURE: Clean digital image with very fine grain; gentle halation only around the streetlamps.
MEANING: Warmth exists only behind the glass; she stays outside in the cold.
LOCK: Same grade and white balance in every shot and for the full clip; colors change only when the cafe light switches off at the end. Never washed out, never hazy, not teal-and-orange.
```

---

## 4. Quick map: emotion → color

| Intent | Temperature | Saturation | Key / contrast | Palette (base / secondary / accent) | Light sources |
|---|---|---|---|---|---|
| Warmth, family, safety | warm 2700–3500K | medium → rich | mid key, soft contrast | honey wood / cream / brick red | tungsten table lamps, afternoon sun through a window |
| Nostalgia, memory | warm, leaning yellow | slightly reduced | blacks slightly lifted, soft roll-off | ochre-brown / pale moss / faded red | slanting sun with dust in the beams |
| Romance | warm, leaning pink | medium | soft, gentle highlight bloom | blush / champagne / night blue | golden hour, candles, string lights |
| Loneliness, distance | cold | low | low-mid key, much darkness | steel blue-grey / graphite / one small warm point far away | blue window light, a lone streetlamp |
| Grief, loss | cold-neutral | very low | low contrast | ash grey / pale blue / no accent | overcast sky, rain |
| Tension, danger | cold base + red accent | low base, high accent | high, deep blacks | steel / black / red | fluorescent, warning lights |
| Horror | cold green-cyan | low, "sick" | low key, dense shadows | sickly moss / black / green exit sign | flickering fluorescent |
| Toxic, corruption | green-yellow | medium, dirty | mid-high | chartreuse / olive / dirty yellow | fluorescent, mercury vapor |
| Anger, passion, violence | red-orange | high | high | vermilion / black / fire orange | fire, red light |
| Power, luxury | neutral-warm | low base | low key, glossy blacks | black and dark wood / charcoal / champagne gold | narrow warm spotlight |
| Youth, energy | clean neutral | high | high key | white / bright primaries / one pop color | soft sun, bright studio |
| Calm, healing | neutral to slightly warm | low-medium, pastel | high key, low contrast | cream / sage / light wood | diffused window light |
| Dreamy, magical | shifted violet-pink-gold | medium | highlight bloom | lavender / pale yellow / mint | backlight, mist |
| Cold tech, future | cold white-cyan | low, cyan accent | clean, mid-high | white-grey / graphite / cyan | linear LED, screens |
| Modern city night | mixed sodium orange + cyan | medium | low key | sodium orange / cyan / black | sodium streetlamps, signage |
| Hope (dark → light) | cold → warm over time | low → medium | low → soft | blue-grey → sunrise gold | dawn breaking |

Per-color meanings, Vietnamese color culture (red for Tết, white for mourning, Huế purple...), film case studies and a 32-emotion table: `references/02-emotion-and-color-language.md`.

---

## 5. Vague words → visual evidence

| The user says | Write in the prompt (core idea) |
|---|---|
| "cinematic" | one motivated light source, deep falloff into shadow, a restrained three-layer palette, clean blacks, highlights rolling off softly |
| "moody" | low key, one practical from one side, the other half of the face falls to near-black while staying readable |
| "vibrant" | high saturation on wardrobe and props, clean whites, bright daylight, blacks still deep |
| "film look" / "tone film" | dense rich color like print film, creamy highlight roll-off, fine grain, **deep blacks** (the anti-washout anchor) |
| "dreamy" | backlight, gentle highlight bloom, slightly lifted shadows, pastel palette, thin mist, skin keeps its texture |
| "premium / luxury" | controlled low key, glossy clean blacks, black-charcoal palette with one champagne-gold accent, crisp specular highlights |
| "dark" | dark exposure with readable faces: a narrow warm key on faces, the background in deep shadow (avoid "murky") |
| "warm" / "cold" | warm: amber tungsten around 3200K, golden skin, whites turn cream. Cold: daylight around 7000K through windows, steel-blue shadows, slightly blue whites |

The full tables — including Vietnamese creator slang ("tone Hàn", "tone Nhật", "tone HK", "tone Morandi", "tone nâu tây"...), film stock / LUT / camera names and director styles translated into descriptions — are in `references/05-translation-dictionary.md`.

---

## 6. Seedance 2.5 — what to remember when writing color

- **Where the block goes:** one LOOK sentence at the very start of the prompt (the GLOBAL STYLE section or the one-sentence summary — the opening words carry the most weight); the LIGHT & COLOR, PALETTE and TONE layers in the lighting/style section; the LOCK line in the closing constraints. Respect the user's existing prompt structure (the 15-block framework, the LOOK paragraph of timed prompts, Higgsfield-style GLOBAL STYLE) — insert or replace only the color parts, never rewrite the rest.
- **Color over time (up to 30 s):** 2.5 responds well to timestamps. Each time stage gets **one** color change, with a visible cause and a clear end state (e.g. `12–18s: the sun drops below the ridge; the warm gold drains to cold blue dusk; end state: faces lit only by the cool sky`).
- **Color reference images:** give them an explicit role: `@image3 defines only the color palette, contrast and light quality; do not use its people, objects, layout or composition.` — and still describe the grade in words. When over the reference budget, the "style" image is the first thing to drop.
- **Storyboards, line art and white-model (3D previs) videos carry no color.** State `full natural color footage` and exclude black-and-white and grayscale, or grey can leak into the output.
- **Regrading an existing clip:** use the 2.5 edit task with the official five-block template (edit goal → source video role → edit scope → content to preserve). Example of changing the light in one time range while letting skin react naturally to the new light: `04`, section 6.
- **Output specs that affect color:** 480p/720p are 8-bit, 1080p is 10-bit; `mov` output (yuv444p) preserves color better for edit/extend. Test color direction on cheap 480p drafts, but judge gradients (sky, mist, smoke) at 1080p.
- **Numbers are allowed, but pair them with the visible result:** Kelvin values (`3200K`, `white balance 4000K`) work — an official sample uses one — as long as a description of the visible result comes with them.

Details, the edit templates, a 30-second color-arc example and the full failure table: `references/04-seedance-2-5-playbook.md`.

---

## 7. Common color failures → quick fixes

| Symptom | Fix |
|---|---|
| Washed out, grey, veiled in haze | remove film-emulation / vintage / haze words; add `deep clean blacks, dense rich color, solid contrast`; for strong color, `clean modern digital cinema look` |
| Orange skin, grey-blue skin, skin taking the environment color | add a separate SKIN sentence; bind the cast to the background and shadows, not to skin |
| The whole frame is one color (color wash) | add a neutral layer and a complementary accent; `whites stay clean neutral white` |
| Black-and-white or grey leaks in when using storyboards, line art, white models | `full natural color footage`; exclude black-and-white, grayscale, sketch |
| Eyes glow blue or red under colored light | `normal human eyes, no glowing pupils; the colored light only touches the facial contours` |
| Neon / HDR overload, "AI slop" | remove `vibrant, neon, HDR, 8K, ultra detailed`; write `restrained saturation, natural dynamic range` |
| Color drifts between shots or in the second half of the clip | LOCK line + describe the light source as "unchanged for the whole clip"; paste the same color block verbatim into every prompt of the scene |
| Oily, waxy, plastic skin | `unretouched skin with pores and natural sheen, no beauty smoothing`; cut down the negatives |
| The grade is ignored | move the LOOK sentence to the top; replace grade names with concrete light sources; cut conflicting adjectives |
| Screens throw blue onto skin | `screens glow only as background elements; no blue spill on skin or clothing` |

---

## 8. How to deliver

- **Default when asked to "do the color for scene X":** (1) two or three sentences, in the user's language, on the color intent and why; (2) the English color block in a code block, ready to copy; (3) the LOCK line for the KEEP CONSISTENT section; (4) when useful, one A/B variant that differs in exactly one variable.
- **When asked to insert color into a full prompt:** deliver the complete prompt (never a diff), keeping every other part and every earlier correction from the user.
- **When reviewing a color prompt:** list problems by severity (error → warning → suggestion), then give the rewritten block.
- **When analyzing a reference film or image:** decode it through the eight layers of the template (light sources, palette, blacks/whites, saturation, skin, texture) and give a recreation block; the film title appears only in the explanation, never in the prompt.
- **When the user wants a Chinese prompt:** use the bilingual glossary in `05`, section 7, keeping the same three-layer structure.
- Never promise the model will match 100%; say which parts are reliable and which may need two or three tries.

---

## 9. Working with the author's other skills (if installed)

- **character-sheet-prompt:** character sheets must stay neutral (no grade, no grain). Color lives in the video prompt, never baked into the asset.
- **cinematic-ai-video-prompting (15-block framework):** the color block goes into LIGHTING (block 10) and STYLE (block 13); the LOCK line goes into POSITIVE CONSTRAINTS (block 15). The project's Style Prefix should contain a fixed LOOK + PALETTE sentence.
- **higgsfield-timed-prompts:** the LOOK + LIGHT & COLOR layers condense into the LOOK paragraph; the LOCK line goes into KEEP CONSISTENT. Keep the `@handle` convention.
- **anamorphic-look:** its tech tail contains `natural true-to-life color` — once a stylized grade is chosen, replace that phrase with a one-line grade summary so the two do not contradict. Flare color must match the color of its source.
- **shotlist-builder (Chinese prompts):** the `色彩：60:30:10` line takes specific color names from the bilingual glossary; keep that skill's rules on practicals and color spill.

---

## 10. Reference files — when to read which

| File | Read when |
|---|---|
| `references/01-color-grading-fundamentals.md` | you need to understand or explain the craft: Kelvin, lift/gamma/gain, toe/shoulder, scopes, film vs digital, bleach bypass, cross-processing, day-for-night, grain/halation, color harmony |
| `references/02-emotion-and-color-language.md` | choosing color from emotion and story: meaning of each color, Vietnamese / East Asian / Western color culture, motifs, color arcs, color scripts, film case studies, 32-emotion table |
| `references/03-look-library.md` | you need a concrete look with a copy-ready English block (45 looks: natural light, warm/cold, film emulation, night, monochrome, genre, Asian styles) |
| `references/04-seedance-2-5-playbook.md` | writing and placing color in a Seedance 2.5 prompt, timed color arcs, color references, regrading with edit, the full failure table, the pre-generation checklist |
| `references/05-translation-dictionary.md` | translating "tone..." slang, film stock / LUT / camera names and director styles into descriptions; Kelvin by light source; color name library; English–Chinese terms |
| `references/06-worked-examples.md` | you need complete examples by genre (premium TVC, drama, horror, neon music video, Tết TVC, 30-second arc, regrade, rewriting a bad prompt, Chinese version) |
| `scripts/check_color_block.py` | self-checking a color block before delivery |
