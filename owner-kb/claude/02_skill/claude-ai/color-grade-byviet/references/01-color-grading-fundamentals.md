# 01 — Color grading fundamentals (and how to translate each concept into a prompt)

Contents
1. How the eye, the camera and an AI model see color
2. The three attributes of color, and "memory colors"
3. Color temperature and tint
4. Tonality: blacks, whites, contrast, curves
5. The professional grading pipeline
6. Scopes — reading color in numbers
7. Film vs digital: the real differences
8. Lab processes and their digital equivalents
9. Texture: grain, halation, bloom, vignette
10. Color harmony and color contrast
11. Bit depth, banding and Seedance 2.5 output

---

## 1. How the eye, the camera and an AI model see color

- **The human eye white-balances itself** (color constancy): walk into a room lit by yellow bulbs and within seconds a sheet of paper looks white again. A camera does not do that — it records the yellow. Cinema exploits this: letting light keep its true color (amber tungsten, blue night) is what creates atmosphere.
- **An AI video model has learned from millions of graded clips.** It does not "measure" light; it *associates*. The word "night" pulls toward blue, "sunset" toward orange, "film" toward scanned film footage (which is often faded). Writing color for AI means steering those associations: give enough visual evidence that the association cannot drift.
- **Practical consequence:** describing the chain *light source → surface → visible color* ("the tungsten lamp paints her cheek amber while the wall behind falls into cool shadow") is more reliable than describing an abstract grade.

## 2. The three attributes of color, and "memory colors"

| Attribute | Meaning | In a prompt |
|---|---|---|
| Hue | which color on the wheel | name it precisely: `oxblood red`, `sodium orange`, `sage green`, `steel blue` |
| Saturation / chroma | purity, intensity | `drained`, `restrained`, `rich`, `saturated`, `candy-bright`; can be limited: `saturated only in the accent` |
| Luminance / value | light or dark | `pale`, `mid-tone`, `deep`, `dark`; attach it to an object: `deep bottle-green velvet` |

**Memory colors:** skin, blue sky, foliage, white. Viewers carry a built-in reference for them, so a small error reads as wrong immediately. Colorists protect skin first and push everything else afterward. On a vectorscope, the skin of every ethnicity falls near one line between red and yellow (the skin tone line, or I-line); skin differs mostly in brightness and saturation, not in hue.

→ Prompt: always include `Skin stays natural [warm / olive / deep brown] with real texture, never tinted by the [cast]`.

## 3. Color temperature and tint

- **Kelvin (K):** low numbers are warm (red-orange), high numbers are cold (blue). Candle about 1900K, household incandescent about 2700K, studio tungsten 3200K, midday sun about 5600K, overcast sky about 6500–7500K, shade and blue sky 8000–10000K and above. Full table by light source: `05`, section 5.
- **Tint (green ↔ magenta):** the second axis. Fluorescent tubes and mercury-vapor lamps pull green (sickness, offices, horror); magenta suggests artificiality, night, sensuality.
- **Mixing color temperatures is cinema's number-one color tool:** warm inside / cold outside (safety vs the world), warm face / cold background (subject separation), two characters in two temperatures (opposition).
- **Moonlight is painted blue in films** even though physical moonlight is slightly warm: in darkness the human eye becomes more sensitive to blue wavelengths (the Purkinje effect), so audiences have learned that "night = blue". Use the convention, but never let skin turn dead grey.

→ Prompt: `warm tungsten key around 3200K`, `cool daylight fill around 6500K`, `white balance set for daylight so the interior lamps read deep amber`.

## 4. Tonality: blacks, whites, contrast, curves

| Concept | Meaning | Prompt phrasing |
|---|---|---|
| Black point | the darkest value in the image | `deep clean blacks` / `crushed inky blacks` / `lifted charcoal blacks` / `milky lifted blacks` |
| White point | the brightest value | `clean bright whites` / `creamy ivory highlights` / `capped highlights, nothing pure white` |
| Toe (foot of the curve) | how shadows transition into black | `shadows fall off gently into black` (soft toe) / `shadows drop hard to black` (hard toe) |
| Shoulder (top of the curve) | how highlights approach white | `highlights roll off softly like film` / `crisp hard-clipped highlights like video` |
| Contrast | distance between light and dark | `low-contrast, airy` / `medium contrast` / `high-contrast, punchy` / `chiaroscuro` |
| S-curve | more midtone contrast, detail kept at both ends | `rich midtone contrast with detail kept in shadows and highlights` |
| Key (high / low) | overall brightness | `high-key, bright and even` / `low-key, mostly shadow` |
| Contrast ratio (key:fill) | difference between the two sides of a face | `soft 2:1 fill` / `dramatic 8:1, the shadow side nearly black` |
| Dynamic range | range of tones that keep detail | `natural dynamic range` (avoid an "HDR look" when you want cinema) |

**Deep blacks vs lifted blacks — the biggest emotional decision in tonality:**
- Deep, clean blacks: modern, luxurious, tense, certain.
- Crushed blacks: harsh, violent, noir, shadow detail lost.
- Lifted (matte) blacks: nostalgic, soft, memory, "film print"; overdone, they turn into grey mud.
- Seedance tends to **lift blacks on its own** when it meets words like film, vintage or dreamy → for softness without mud: `blacks gently lifted to a soft charcoal, still dense`.

## 5. The professional grading pipeline (and the matching prompt layer)

| Step | What the colorist does | Equivalent when writing for AI |
|---|---|---|
| 1. Technical transform | converts log footage into a display space (Rec.709, ACES) | nothing to write; choose `natural dynamic range` over HDR |
| 2. Primary correction | white balance, exposure, contrast (lift / gamma / gain / offset) | LIGHT & COLOR + TONE |
| 3. Shot matching | makes shots of one scene match | LOCK: `same grade, same white balance in every shot` |
| 4. Look creation | builds the style (creative LUT, film emulation, split-tone) | LOOK + PALETTE |
| 5. Secondaries | isolates skin, sky, foliage and corrects each | SKIN & WHITES; a separate sentence for sky or foliage when they matter |
| 6. Windows / vignette | guides the eye with light and dark areas | `the frame edges fall slightly darker, the face holds the brightest skin tone` |
| 7. Texture | grain, halation, softness | TEXTURE |
| 8. QC / output | checks banding, legal range | choose 1080p 10-bit / mov when the footage goes to post |

**Lift / Gamma / Gain / Offset** (the color wheels):
- *Lift* = shadows. Push lift toward blue → blue shadows (night, cold). Push toward orange/brown → warm, old-fashioned shadows.
- *Gamma* = midtones, where skin lives. This is where the overall emotion sits.
- *Gain* = highlights. Warm gain + cool lift = the classic split-tone.
- *Offset* = shifts everything at once.
→ Prompt: `cool teal in the shadows, neutral midtones that keep skin natural, warm golden highlights`.

**Typical secondaries:** hue-vs-hue (turn yellow-green leaves into moss green), hue-vs-saturation (desaturate foliage while keeping skin), qualifiers (select only skin or sky), power windows (brighten a face, darken corners).
→ Prompt: `foliage shifted toward muted olive`, `sky held a pale desaturated cyan`, `only her red scarf keeps full saturation`.

**LUTs:** lookup tables. *Technical LUTs* convert between color spaces; *creative LUTs* apply a style. LUT names mean nothing to the model — always describe the result.

## 6. Scopes — reading color in numbers

- **Waveform:** brightness across the width of the frame. Blacks stuck to the floor = crushed; blacks floating above it = lifted.
- **RGB parade:** the three channels separately. A blue channel riding higher in the shadows = blue shadows.
- **Vectorscope:** hue and saturation. Shows the skin tone line; everything pulled one way = a color wash.
- Use scopes when judging AI output to locate the error (lifted blacks? skin off the skin line?), then fix the matching layer of the color block.

## 7. Film vs digital: the real differences

**Color negative + print film typically has:**
- **Subtractive saturation:** saturated colors become *darker and denser* (deep crimson, deep blue), not brighter. Film is not desaturated — film is *dense*. This is exactly where "film look" prompts get misread.
- **Soft highlight roll-off:** highlights ease gradually into creamy white instead of clipping.
- **Color crossover by tone:** many prints render highlights slightly warm and shadows slightly cool/cyan.
- **Organic grain**, most visible in the shadows and midtones.
- **Halation:** red-orange halos around strong light sources.
- **Dense, deep print blacks**, unless the print is deliberately flashed or faded.

**"Clean" digital:** linear, sharp, clean blacks, highlights that clip easily, colors that turn bright and garish when saturation is pushed.

**Why Seedance often washes out with the word "film":** "film look" data contains a lot of faded film scans, vintage photos and old footage → the model averages toward lifted blacks, pale color and haze. How to handle it:
1. For *rich* film character: `rich dense print-film color, deep blacks, soft highlight roll-off, fine grain` (describe the properties, not just the word "film").
2. For *deliberately faded* film: write `faded` explicitly and still keep one anchor (`hues still present, contrast like a print`).
3. If color is already washed out: remove film-emulation words and add `clean modern digital cinema look, deep clean blacks, punchy contrast` (the fix the author has already verified in the timed-prompts skill).

## 8. Lab processes and their digital equivalents

| Process | Physical cause | Visible result | Emotion / genre | Prompt phrasing |
|---|---|---|---|---|
| Bleach bypass / silver retention | the bleach step is skipped, silver stays alongside the dyes | high contrast, low saturation, dense blacks, metallic sheen, visible grain | war, crime, merciless worlds | `silver-retention look: desaturated metallic color, dense crushed shadows, harsh contrast, gritty grain` |
| Cross-processing | slide film developed in negative chemistry (or vice versa) | harsh contrast, shifted color (yellow-green highlights, cyan shadows), odd saturation | hallucination, frenzied violence, 90s music videos | `cross-processed color: yellow-green highlights, cyan shadows, harsh contrast, overripe saturation` |
| Push / pull processing | longer or shorter development | push: big grain, high contrast; pull: soft, flat | push: gritty night streets | `pushed-film look: coarse grain, contrasty, deep shadows` |
| Flashing | low-level exposure of the film before or after shooting | lifted blacks, lower saturation, a tint from the flash light | nostalgia, 70s languor | `pre-flashed softness: lifted shadows with a faint warm veil, muted saturation` |
| Day-for-night | shot in daylight, underexposed 1.5–2 stops, graded blue | dark sky, highlights read as "moonlight", blue shadows | desert nights, westerns, readable night detail | `day-for-night: deep blue-black sky, sunlight reading as hard moonlight, cool desaturated shadows` |
| Tinting / toning | the whole film dyed (tint) or only the silver image (tone) | sepia, cyanotype blue, red monochrome | silent film, memory, nightmare | `sepia-toned monochrome`, `cyan-toned monochrome` |
| Early three-color dye transfer | each dye layer printed separately | extremely rich primaries, deep ruby reds, rosy skin | musicals, fairy tales, 1940s–50s | `three-strip early color: lush saturated primaries, deep ruby reds, painterly` |
| Two-color process | only red-orange and blue-green records | no true blue or yellow, coral skin, teal-green skies | the 1920s, odd nostalgia | `two-color early process: only coral-orange and teal-green hues, no true blue or yellow` |
| Reversal (slide) film | the film yields a positive image directly | high contrast, rich reds, deep blues, narrow latitude | 60s–70s travel, retro advertising | `reversal slide-film look: punchy contrast, rich reds, deep blues, warm skin` |

## 9. Texture: grain, halation, bloom, vignette

| Element | Description | Phrasing | Caution with AI |
|---|---|---|---|
| Grain | film grain | `very fine grain` (65/35mm), `visible organic grain` (16mm), `heavy grain` (8mm) | heavy grain + film words = washout risk → add a black anchor |
| Halation | red-orange halo around bright lights | `gentle red-orange halation around the brightest practicals` | limit where it appears ("only around..."), or it spreads over the whole image |
| Bloom / diffusion | highlights glowing softly, as with a mist filter | `soft highlight bloom`, `light mist diffusion` | too much = haze; add `faces stay crisp` |
| Vignette | edges darkening gradually | `subtle natural vignette` | bright scenes rarely need it |
| Chromatic aberration | color fringing at the edges | `faint chromatic fringing at frame edges` | for an old-lens or handheld feel |
| Gate weave / light leak | slight frame wobble / flaring | `slight gate weave`, `warm light leak at the edge` | only with intent (home movies, music videos) |
| Sharpness | acuity | `natural lens softness`, `crisp modern detail` | stacking "8K, ultra detailed" → over-sharpened, plastic images |

## 10. Color harmony and color contrast

**Harmonies on the color wheel:**

| Type | Structure | Feeling | Example use |
|---|---|---|---|
| Monochromatic | one hue, many values and saturations | unity, obsession, suffocation | a world entirely in cold blue |
| Analogous | 2–3 neighboring hues | harmony, calm, natural | the yellow-orange-red of a sunset |
| Complementary | two opposite hues | conflict, energy, subject separation | warm orange skin on a teal background |
| Split-complementary | one hue + the two hues beside its opposite | tension with balance | red + teal + blue-green |
| Triadic | three evenly spaced hues | playful, vivid, cartoon-like | primary red-yellow-blue |
| Discordant | clashing, uncomfortable hues | unease, the uncanny | sickly green + hot magenta |

**Johannes Itten's seven color contrasts** — each one is a storytelling tool:
1. Contrast of hue (red vs blue vs yellow) — energy.
2. Light–dark — drama, noir.
3. Warm–cold — safety vs danger, inside vs outside.
4. Complementary — separates the subject from the background.
5. Simultaneous — a color looks different depending on its neighbors (grey next to red looks slightly green).
6. Saturation — one saturated object in a muted world pulls every eye.
7. Extension (proportion) — a small but intense area can balance a large pale one; the foundation of the 60/30/10 ratio.

**Color is relative (Josef Albers):** the same color changes meaning with the colors beside it. So write color as *relationships* ("warm skin against cool walls", "the only saturated object in a muted room") rather than as a list of isolated colors.

## 11. Bit depth, banding and Seedance 2.5 output

- According to the official documentation (updated October 2026): 480p and 720p output is **8-bit**, 1080p output is **10-bit**; a `mov` format (H.264, yuv444p, PCM audio) was added to preserve color better for edit and extend tasks. A 4K 10-bit version is in limited trials with enterprise partners.
- 8-bit easily shows **banding** (stair-step bands) in smooth gradients: sunset skies, mist, smoke, flat poorly lit walls. Check the color direction on drafts; judge gradients at 1080p.
- If the footage will be graded further in post (DaVinci Resolve, etc.): request 1080p, prefer `mov`, and keep the image **dense, clean, not clipped, not overly crushed** in the prompt so there is room to adjust.
- "Bake" vs "finish": a strong, defining look should be baked into the prompt (because the light creates it); grain, subtle halation and matching between clips are safer in post, where they can be controlled without washing the image out.
