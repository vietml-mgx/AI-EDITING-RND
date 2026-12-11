# 03 — Look library: 45 looks with copy-ready English blocks

How to use: pick a look → copy the block → replace the `[...]` parts with the scene's real objects and light sources → add the missing layers (LIGHT & COLOR, SKIN, LOCK) — library blocks are only the core of each look — then run `scripts/check_color_block.py`. Two looks can be blended, but only one leads; the second contributes a single property (e.g. "rich print film" + "cold world with one warm accent").

Each look has: **DNA** (what you see) · **Use when / Avoid when** · **Block** · **Failure → fix**.

Contents
- A. Natural light: 1 True-to-life · 2 Golden hour · 3 Blue hour · 4 Soft overcast · 5 Harsh sun-bleached noon
- B. Temperature: 6 Warm amber interior · 7 Cold steel · 8 Teal & orange · 9 Split-tone · 10 Cold world, one warm accent
- C. Density & saturation: 11 Drained realism · 12 Silver retention / bleach bypass · 13 Hyper-saturated · 14 Pastel high-key · 15 Muted greyed palette
- D. Film & period: 16 Rich print film · 17 Filmic faded · 18 1970s warm faded · 19 Slide film punch · 20 Cross-processed · 21 16mm / Super 8 · 22 VHS / 2000s camcorder · 23 Classic three-color process
- E. Night & artificial light: 24 Blue moonlight · 25 Day-for-night · 26 Sodium-vapor night · 27 Neon noir · 28 Sickly fluorescent · 29 Candlelight / firelight
- F. Monochrome: 30 High-contrast noir · 31 Soft silver-grey B&W · 32 Sepia / duotone · 33 Selective color
- G. Genre & style: 34 Cold horror · 35 Dark luxury · 36 Clean premium commercial · 37 Authentic UGC · 38 Clinical sci-fi · 39 Ethereal fantasy · 40 Wuxia ink-wash · 41 1990s Hong Kong night · 42 Symmetrical storybook pastel · 43 Saturated nocturnal longing · 44 Lyrical Vietnamese tropics · 45 Tết commercial

---

## A. NATURAL LIGHT

### 1. True-to-life (natural)
- **DNA:** correct white balance, real skin, clean blacks, saturation as the eye sees it, no color cast.
- **Use when:** documentary, interviews, everyday life, products that need exact color. **Avoid when:** strong emotion is needed.
- **Block:**
```
LOOK: Naturalistic modern digital cinema, honest true-to-life color with no stylized grade.
LIGHT & COLOR: Neutral white balance matched to [the main source]; colors read exactly as the eye sees them.
TONE: Deep clean blacks, highlights roll off softly, medium contrast, natural saturation.
SKIN & WHITES: True skin tones with pores and natural sheen; whites stay clean neutral white.
```
- **Failure → fix:** the image looks flat and dull → add light direction and a light-to-dark ratio (`soft window key from screen-left, gentle falloff`).

### 2. Golden hour
- **DNA:** low yellow-orange sun, long shadows, golden backlit rims on hair, a sky moving from gold to pale blue, gentle highlight bloom.
- **Use when:** romance, nostalgia, hope, emotional advertising. **Avoid when:** tension or clinical coldness is needed.
- **Block:**
```
LOOK: Golden-hour warmth with a cool sky counterpoint.
LIGHT & COLOR: The sun sits low, a few degrees above the horizon, deep warm gold backlight rimming hair and shoulders; a pale cool-blue skylight fills the shadow side.
PALETTE 60/30/10: 60 percent warm gold and honey on the land and light; 30 percent soft sky blue in the shadows and sky; 10 percent [a coral/red wardrobe accent].
TONE: Blacks deep but warm, highlights bloom gently around the sun, medium contrast, rich saturation.
SKIN & WHITES: Skin glows golden with real texture, never orange.
```
- **Failure → fix:** fake-tan orange skin → `golden light on skin, natural skin hue, not orange`; the whole frame turns orange → keep the `cool blue shadow fill`.

### 3. Blue hour
- **DNA:** deep blue sky after sunset, warm city lights just switched on, a gentle blue-yellow contrast, soft shadows.
- **Use when:** transitions, wistfulness, dreamy urban moods, endings. **Avoid when:** energy is needed.
- **Block:**
```
LOOK: Blue-hour melancholy, the minutes after sunset.
LIGHT & COLOR: Deep cobalt sky provides a soft cool ambient light; the first warm window lights and streetlamps glow amber against it.
PALETTE 60/30/10: 60 percent cobalt and slate blue; 30 percent charcoal silhouettes; 10 percent amber windows.
TONE: Soft contrast, blacks deep blue-black, gentle highlights, moderate saturation.
SKIN & WHITES: Faces lit softly by the sky stay natural, touched with a little warm practical light.
```
- **Failure → fix:** it turns into full night → `the sky still holds visible deep blue light`.

### 4. Soft overcast
- **DNA:** even diffused light, no hard shadows, low saturation, cool grey.
- **Use when:** sadness, breakups, Nordic realism, a Hanoi winter. **Avoid when:** dramatic luxury is needed.
- **Block:**
```
LOOK: Overcast realism, soft and grey.
LIGHT & COLOR: A thick cloud cover acts as one huge soft source; cool neutral light around 6500K, almost no shadows.
TONE: Low contrast, blacks dense but soft, saturation restrained, cool midtones.
SKIN & WHITES: Skin natural, slightly pale, never grey.
```
- **Failure → fix:** muddy grey image → `low contrast but solid blacks`.

### 5. Harsh sun-bleached noon
- **DNA:** overhead sun, hard black shadows under the eyes, clipped highlights, colors "eaten" by the sun.
- **Use when:** deserts, oppressive heat, daytime tension, westerns. **Avoid when:** flattering portraits.
- **Block:**
```
LOOK: Sun-bleached harsh daylight.
LIGHT & COLOR: Hard midday sun almost overhead, short black shadows under brows and chins; dusty warm bounce from the ground.
TONE: High contrast, highlights pushed to the edge of clipping, colors bleached toward pale ochre and dusty blue.
SKIN & WHITES: Skin sweaty and sunlit, true hue.
```

## B. TEMPERATURE

### 6. Warm amber interior (tungsten nostalgia)
- **DNA:** yellow-orange incandescent light, wood, warm brown shadows, whites turned cream.
- **Use when:** family, memory, old cafés, coziness, kinship. **Avoid when:** coldness is needed.
- **Block:**
```
LOOK: Warm tungsten interior, honey-amber and intimate.
LIGHT & COLOR: Table lamps and pendant bulbs around 2700K paint everything amber; outside the window a faint cool blue keeps contrast.
PALETTE 60/30/10: 60 percent honey and walnut wood; 30 percent cream fabrics; 10 percent [brick-red / deep green] accent.
TONE: Blacks warm and deep, highlights creamy, soft contrast, rich saturation.
SKIN & WHITES: Skin warm golden but natural; whites read as warm cream.
```
- **Failure → fix:** a single flat yellow → add `faint cool blue from the window` as a counterweight.

### 7. Cold steel (clinical)
- **DNA:** blue-white, steel grey, low saturation, clean blacks.
- **Use when:** technology, hospitals, corporations, coldness, interrogation. **Avoid when:** warmth is needed.
- **Block:**
```
LOOK: Cold institutional steel.
LIGHT & COLOR: Overhead cool-white LED panels around 6000K, flat and even; reflections on glass and brushed metal.
PALETTE 60/30/10: 60 percent steel blue-grey; 30 percent graphite and white; 10 percent [one cold cyan indicator / one red element].
TONE: Clean deep blacks, crisp highlights, medium-high contrast, low saturation.
SKIN & WHITES: Skin pale but still human, never cyan; whites slightly cool.
```

### 8. Teal & orange (restrained)
- **DNA:** shadows and sky pushed toward teal, skin and warm sources kept orange; the two complementary colors vibrate against each other.
- **Use when:** action, blockbusters, city nights, high-energy advertising. **Avoid when:** the world should feel exhausted (use #12) or for warm home scenes (use #6). It easily becomes a cliché — dose it.
- **Block:**
```
LOOK: Restrained teal-and-amber complementary grade.
LIGHT & COLOR: Warm practicals and sunlight on faces; cool cyan-teal ambient fills shadows, skies and backgrounds.
TONE: Deep clean blacks, medium-high contrast, saturation rich but controlled.
SKIN & WHITES: Skin protected and natural warm, never orange and never teal; whites neutral.
```
- **Failure → fix:** grey-green skin or no orange left in the highlights → SKIN sentence + `warm highlights keep their amber`; too heavy → `subtle, restrained`.

### 9. Split-tone (warm highlights / cool shadows, or the reverse)
- **DNA:** highlights in one hue, shadows in another; neutral midtones.
- **Use when:** you want a subtle "cinematic" feel without visibly colored light sources. **Avoid when:** the image is already full of color.
- **Block:**
```
LOOK: Subtle split-tone grade.
TONE: Shadows lean toward deep teal-blue, highlights toward soft warm gold, midtones stay neutral so skin remains natural; medium contrast, deep blacks.
```

### 10. Cold world, one warm accent
- **DNA:** the whole frame cold and drained; one warm, saturated object or character.
- **Use when:** the character is hope or difference; cold action that needs a focal point. **Avoid when:** the scene is crowded with colored objects.
- **Block:**
```
LOOK: Cold procedural grade with a single warm accent.
PALETTE 60/30/10: 60 percent cold steel-blue and gunmetal grey on [the environment]; 30 percent matte black on [secondary elements]; 10 percent warm [coral/orange/amber] only on [the hero element].
TONE: Crushed but detailed blacks, desaturated steel mids, the accent is the only rich color.
MEANING: [The hero] is the only warm thing in a cold world.
```

## C. DENSITY & SATURATION

### 11. Drained realism (desaturated)
- **DNA:** color still present but pale, near-monochrome, medium-high contrast.
- **Use when:** war, poverty, exhaustion, social realism. **Avoid when:** advertising.
- **Block:**
```
LOOK: Drained realism.
TONE: Saturation pulled down to a near-monochrome earthy palette of ash grey, mud brown and faded olive; blacks dense; contrast medium-high.
SKIN & WHITES: Skin keeps a faint natural warmth so faces stay alive.
```

### 12. Silver retention / bleach bypass
- **DNA:** harsh contrast, low saturation, dense blacks, metallic sheen, visible grain.
- **Use when:** crime, battle, merciless worlds. **Avoid when:** soft nostalgia (use #17).
- **Block:**
```
LOOK: Silver-retention look.
TONE: Desaturated metallic color, dense crushed shadows with detail, harsh contrast, hard silvery highlights, gritty visible grain.
SKIN & WHITES: Skin pale and sweaty, true hue, low saturation.
```
- **Failure → fix:** it turns into grey mud → `harsh contrast, dense blacks, metallic highlights` (not "faded").

### 13. Hyper-saturated (candy / early-color lushness)
- **DNA:** extremely rich, clean primaries, like candy or a painting.
- **Use when:** musicals, pop music videos, fashion, fairy tales, playful food. **Avoid when:** realism.
- **Block:**
```
LOOK: Hyper-saturated candy color.
PALETTE 60/30/10: 60 percent [bubblegum pink / sky blue]; 30 percent clean white; 10 percent [lemon yellow / cherry red].
TONE: Bright high-key light, clean whites, deep but small shadows, saturation pushed high yet clean, no muddy tones.
SKIN & WHITES: Skin bright and healthy, natural hue.
```

### 14. Pastel high-key (the clear "Japanese" / "Korean" tone)
- **DNA:** bright, low contrast, shadows slightly lifted with a pale blue or pale pink tint, translucent skin, low-to-medium saturation.
- **Use when:** healing stories, gentle everyday life, beauty, cafés, school romance. **Avoid when:** drama.
- **Block:**
```
LOOK: Airy high-key pastel, clean and translucent.
LIGHT & COLOR: Large soft window light, slightly overexposed; the shadows carry a faint mint or blush tint.
PALETTE 60/30/10: 60 percent off-white and cream; 30 percent pale [mint / powder blue]; 10 percent soft [peach / blush].
TONE: Low contrast, blacks lifted but clean, highlights bright and soft, saturation gentle.
SKIN & WHITES: Skin luminous and translucent with real pores, never waxy.
```
- **Failure → fix:** glaring, clipped image → `bright but highlights keep detail`; waxy skin → the pores sentence.

### 15. Muted greyed palette ("Morandi", "premium grey")
- **DNA:** every color mixed with grey: earthy pink, grey-blue, beige, sage; low-to-medium contrast; refined.
- **Use when:** minimalist fashion, interiors, refined brands, art. **Avoid when:** energy is needed.
- **Block:**
```
LOOK: Muted greyed palette, quiet and refined.
PALETTE 60/30/10: 60 percent greige and warm stone; 30 percent dusty rose and sage grey; 10 percent [muted terracotta].
TONE: Soft medium contrast, blacks deep charcoal, saturation low and even, no pure primaries.
```

## D. FILM & PERIOD

### 16. Rich print film (modern film emulation, dense)
- **DNA:** dense, rich color that gets darker rather than brighter (subtractive saturation), creamy highlight roll-off, slightly cyan shadows, slightly warm highlights, fine grain, deep blacks.
- **Use when:** you want "film character" that still feels luxurious — drama, fashion, premium TVC. **Avoid when:** cold, crisp digital is needed.
- **Block:**
```
LOOK: Rich print-film rendering, dense and deep.
TONE: Saturated colors grow darker and denser rather than brighter; highlights roll off into creamy warmth; shadows lean slightly cyan; deep solid blacks; medium-high contrast.
TEXTURE: Very fine organic grain, gentle halation only around the brightest practicals.
SKIN & WHITES: Skin warm, rich and natural.
```
- **Failure → fix:** washed out → repeat `deep solid blacks, dense rich color`; remove "vintage".

### 17. Filmic faded (matte)
- **DNA:** blacks lifted to charcoal, highlights compressed softly, hues still present, print-like contrast.
- **Use when:** summer memories, first love, modern nostalgia. **Avoid when:** thick, harsh blacks are needed.
- **Block:**
```
LOOK: Filmic faded print grade.
TONE: Blacks lifted to a soft charcoal yet still dense, highlights compressed and creamy, hues still present, contrast like a projected print, saturation moderate.
TEXTURE: Fine grain.
```
- **Failure → fix:** it becomes a muddy brown haze → `hues still present, not hazy, not milky`.

### 18. 1970s warm faded
- **DNA:** leaning yellow-orange, greens shifted to olive, blues shifted to teal, brown blacks, medium grain.
- **Use when:** 1970s settings, period nostalgia, old family life. **Avoid when:** contemporary stories.
- **Block:**
```
LOOK: 1970s warm faded color.
PALETTE 60/30/10: 60 percent mustard, rust and brown; 30 percent olive and avocado green; 10 percent faded teal.
TONE: Blacks warm brown and slightly lifted, highlights warm, soft contrast, saturation moderate with yellow dominance.
TEXTURE: Medium organic grain, slight softness.
```

### 19. Slide film punch (reversal look)
- **DNA:** high contrast, rich reds, deep sky blues, warm skin, narrow latitude.
- **Use when:** 1960s travel nostalgia, retro fashion, playful advertising. **Avoid when:** mostly dark scenes.
- **Block:**
```
LOOK: Reversal slide-film punch.
TONE: High contrast, deep saturated blues in the sky, rich true reds, warm skin, crisp shadows dropping quickly to black.
TEXTURE: Fine sharp grain.
```

### 20. Cross-processed
- **DNA:** yellow-green highlights, cyan shadows, harsh contrast, "overripe" saturation.
- **Use when:** hallucination, frenzy, 90s music videos, rebellious fashion. **Avoid when:** flattering portraits.
- **Block:**
```
LOOK: Cross-processed color.
TONE: Yellow-green highlights, cyan-blue shadows, harsh contrast, overripe saturation, skin shifted toward warm yellow.
TEXTURE: Coarse grain.
```

### 21. 16mm / Super 8 home movie
- **DNA:** big grain, softness, warm faded color, slight frame wobble, flares at the edges.
- **Use when:** family memories, flashbacks, indie music videos. **Avoid when:** sharpness is needed.
- **Block:**
```
LOOK: Home-movie small-gauge film.
TONE: Warm faded color with dense shadows, soft highlights, gentle softness.
TEXTURE: Heavy organic grain, slight gate weave, occasional warm light leak at the frame edge, subtle vignette.
```
- **Failure → fix:** too muddy → `dense shadows, colors still warm and readable`.

### 22. VHS / 2000s camcorder
- **DNA:** low resolution, smeared color, clipped highlights, blocky shadows, noise, scan lines.
- **Use when:** found footage, news-reporter footage, Y2K memories, found-tape horror. **Avoid when:** letting it bleed into "film" shots (separate the two with tags, like a dual-quality system).
- **Block:**
```
LOOK: Degraded early-2000s camcorder video.
TONE: Muddy smeared color, harshly blown highlights, crushed noisy shadows, slight color bleed on reds.
TEXTURE: Compression blocks, scan-line noise, autofocus hunting.
```

### 23. Classic three-color process (dye-transfer era)
- **DNA:** painterly rich primaries, deep ruby reds, rosy skin, even studio light.
- **Use when:** musicals, fairy tales, 1940s–50s period films. **Avoid when:** contemporary stories.
- **Block:**
```
LOOK: Classic early three-color process.
TONE: Lush painterly saturation, deep ruby reds, emerald greens, cobalt blues, glowing rosy skin, even studio key light, deep velvety blacks.
```

## E. NIGHT & ARTIFICIAL LIGHT

### 24. Blue moonlight (the Hollywood night)
- **DNA:** cold blue "moonlight" as key or rim, blue-black shadows, a small warm source as counterweight.
- **Use when:** exterior nights, night romance, suspense. **Avoid when:** black and white is wanted.
- **Block:**
```
LOOK: Classic blue moonlight night.
LIGHT & COLOR: A cold blue-silver moonlight from high behind rims shoulders and hair; [a small warm lantern / window] gives the only warm counterlight.
TONE: Blue-black shadows that keep detail, soft silver highlights, low-medium saturation.
SKIN & WHITES: Faces cool but alive, never grey-dead; normal human eyes.
```

### 25. Day-for-night
- **DNA:** a dark blue-black sky, sunlight turned into hard moonlight, crisp shadows, drained color.
- **Use when:** nights over deserts or wide fields, westerns, keeping night detail readable. **Avoid when:** city lights are in frame.
- **Block:**
```
LOOK: Day-for-night.
LIGHT & COLOR: A hard low sun reads as bright moonlight with crisp shadows; the sky is dark blue-black.
TONE: Underexposed, cool desaturated blues, highlights kept as silver moonlit glints, deep shadows.
```

### 26. Sodium-vapor night street
- **DNA:** monochromatic orange streetlights, almost every other color lost, blue-black shadows.
- **Use when:** old urban nights, loneliness, crime, empty Saigon or Hanoi streets at night. **Avoid when:** wardrobe colors must be exact.
- **Block:**
```
LOOK: Sodium-vapor night.
LIGHT & COLOR: Monochromatic sodium-orange streetlamps flood the street, flattening other colors; shadows fall to deep blue-black between the lamps.
TONE: High contrast pools of light, wet asphalt reflecting orange streaks, low saturation outside the orange.
SKIN & WHITES: Skin warm orange-tinted by the lamps but readable, eyes natural.
```

### 27. Neon noir (magenta / cyan)
- **DNA:** pink-magenta and cyan neon reflected on wet streets, glossy blacks, smoke.
- **Use when:** music videos, cyberpunk, wild nights, sensuality. **Avoid when:** refined luxury is wanted (it easily looks cheap).
- **Block:**
```
LOOK: Neon noir.
LIGHT & COLOR: Magenta neon from screen-left and cyan neon from screen-right cross on the subject; wet asphalt doubles every sign in reflections; light haze carries the glow.
PALETTE 60/30/10: 60 percent glossy black; 30 percent cyan; 10 percent magenta.
TONE: Deep glossy blacks, saturated light sources, controlled contrast.
SKIN & WHITES: Skin keeps natural texture between the two colors; the neon only touches facial contours; normal human eyes, no glowing pupils.
```
- **Failure → fix:** purple-drenched faces or glowing eyes → the SKIN sentence; too loud → `two neon colors only, everything else dark`.

### 28. Sickly fluorescent green
- **DNA:** ceiling tubes, a green cast, pallid skin, dirty shadows.
- **Use when:** old hospitals, morgues, cramped offices, horror, corruption. **Avoid when:** the scene should be beautiful.
- **Block:**
```
LOOK: Sickly fluorescent institution.
LIGHT & COLOR: Overhead fluorescent tubes cast a faint green tint, one tube flickers; no warm light anywhere.
TONE: Flat top light, dirty mid-grey shadows, low saturation with a green-yellow bias.
SKIN & WHITES: Skin pale and slightly green-tinted but still human.
```

### 29. Candlelight / firelight (chiaroscuro)
- **DNA:** small flickering warm sources, deep black shadows, half-lit faces, very warm.
- **Use when:** period drama, spirituality, conspiracy, intimacy. **Avoid when:** the setting must be clearly visible.
- **Block:**
```
LOOK: Candlelit chiaroscuro.
LIGHT & COLOR: Flickering candle and firelight around 1900K is the only source, deep orange-gold on faces, the room beyond falls into near-black.
TONE: Very low key, deep rich blacks, warm highlights that flicker gently, high contrast.
SKIN & WHITES: Skin glowing warm with real texture.
```

## F. MONOCHROME

### 30. High-contrast noir
- **DNA:** black and white, hard light, venetian-blind shadows, smoke, deep blacks, bright whites.
- **Use when:** detective stories, fate, style pieces. **Avoid when:** warm emotion is needed.
- **Block:**
```
LOOK: High-contrast black-and-white noir, monochrome from the first frame to the last, zero color anywhere.
LIGHT & COLOR: One hard narrow key; venetian-blind shadows; expose for the highlights and let faces fall into hard shadow relieved by eye glints and rim light.
TONE: Inky blacks, bright silver whites, fine period grain.
```

### 31. Soft silver-grey B&W
- **DNA:** medium-contrast black and white with many grey tones, soft.
- **Use when:** remembrance, poetry, stillness, art films. **Avoid when:** drama is needed.
- **Block:**
```
LOOK: Soft silver-grey black and white, entirely monochrome.
TONE: A long scale of greys, gentle contrast, deep but soft blacks, luminous pearl highlights, fine grain.
```

### 32. Sepia / duotone
- **DNA:** monochrome toned warm brown (or cyanotype blue, or red).
- **Use when:** distant memories, old archives, dreams. **Avoid when:** it would read as a cheap filter.
- **Block:**
```
LOOK: Warm sepia-toned monochrome, no other hues.
TONE: Brown-black shadows, cream highlights, soft contrast, light grain.
```

### 33. Selective color
- **DNA:** black and white or drained color, except one object kept fully saturated.
- **Use when:** symbols, turning points, product emphasis in ads. **Avoid when:** overused.
- **Block:**
```
LOOK: The entire image is black and white except [the object], which keeps its full saturated [red].
LOCK: Only [the object] carries color in every shot; skin and everything else stay monochrome.
```
- **Failure → fix:** color spreads to other objects → repeat it in the LOCK; keep the object small and clearly defined.

## G. GENRE & STYLE

### 34. Cold horror
- **DNA:** dense green-cyan darkness, broken flickering light sources, one sickly accent (green exit sign, red light).
- **Block:**
```
LOOK: Low-key horror.
LIGHT & COLOR: Cold blue-green darkness dominates; a fluorescent tube overhead flickers on and off; a faint green exit sign glows in the distance.
PALETTE 60/30/10: 60 percent desaturated cold blue-green shadow and grey concrete; 30 percent dark wardrobe; 10 percent sickly fluorescent glow.
TONE: Deep blacks with readable faces, low saturation, harsh pools of light.
SKIN & WHITES: Skin pale, natural, normal human eyes.
```

### 35. Dark luxury (black & gold)
- **DNA:** glossy black backgrounds, narrow sculpting light, crisp reflections, one champagne-gold metal.
- **Use when:** premium TVC, perfume, watches, cars, courses or brands positioned on "high taste". **Avoid when:** playful products.
- **Block:**
```
LOOK: Dark luxury, controlled and sculpted.
LIGHT & COLOR: One narrow soft key and thin edge lights carve the subject out of darkness; crisp specular highlights trace edges and metal.
PALETTE 60/30/10: 60 percent glossy black and deep charcoal; 30 percent warm stone or cream; 10 percent champagne gold.
TONE: Deep clean blacks with detail, bright crisp speculars, medium-high contrast, restrained saturation.
SKIN & WHITES: Skin rich and natural with real texture, no beauty smoothing.
```

### 36. Clean premium commercial
- **DNA:** bright, clean, exact product color, pure whites, controlled saturation.
- **Block:**
```
LOOK: Clean premium commercial, crisp and accurate.
LIGHT & COLOR: Large soft key with a clean edge light; neutral white balance so [the product's exact colors] stay true.
TONE: Bright clean whites, deep clean blacks, medium contrast, rich but accurate saturation, no color cast.
SKIN & WHITES: Skin healthy and natural, product colors exact.
```

### 37. Authentic UGC (no grade)
- **DNA:** looks like real phone footage: auto white balance, no grade, available light.
- **Use when:** review-style ads, vlogs, natural selling. Do not add "cinematic".
- **Block:**
```
LOOK: Authentic phone-camera footage, no color grading, auto white balance, available light only.
TONE: Natural phone contrast and saturation, slightly flat shadows.
SKIN & WHITES: Real unretouched skin, no beauty filter.
```

### 38. Clinical sci-fi (cyan-white)
- **Block:**
```
LOOK: Clean near-future sci-fi.
LIGHT & COLOR: Linear white LED strips and soft cyan indicator glows; reflections on white composite surfaces.
PALETTE 60/30/10: 60 percent clinical white and pale grey; 30 percent graphite; 10 percent cyan.
TONE: Bright high-key areas with deep clean black voids, medium-high contrast, low saturation except the cyan.
SKIN & WHITES: Skin natural, slightly cool, not plastic.
```

### 39. Ethereal fantasy (lavender & gold bloom)
- **Block:**
```
LOOK: Ethereal fantasy glow.
LIGHT & COLOR: Strong soft backlight through haze, floating gold particles catch the light; shadows tinted lavender.
PALETTE 60/30/10: 60 percent lavender and pale violet; 30 percent soft gold; 10 percent mint or pearl white.
TONE: Gentle highlight bloom, soft contrast with solid shadows, moderate saturation.
SKIN & WHITES: Skin luminous with texture, faces stay crisp inside the glow.
```

### 40. Wuxia ink-wash
- **DNA:** color drained toward jade grey, mountain mist, pale green like an ink-wash painting, one red accent.
- **Block:**
```
LOOK: Ink-wash wuxia atmosphere.
LIGHT & COLOR: Misty diffused mountain light, layered haze separating ridges.
PALETTE 60/30/10: 60 percent jade grey and mist white; 30 percent dark ink-black pines and robes; 10 percent vermilion red on [one robe / one ribbon].
TONE: Low saturation, soft contrast with solid ink-black accents, cool midtones.
```

### 41. 1990s Hong Kong night (nostalgic)
- **DNA:** a faint green-teal cast, orange sodium lamps, red neon, grain, stuttering step-printed motion, humidity.
- **Use when:** nostalgic music videos, urban love stories, gangster tales. (Never put director or film names into the prompt.)
- **Block:**
```
LOOK: 1990s Hong Kong night nostalgia.
LIGHT & COLOR: A faint green-teal cast over the city, sodium-orange streetlamps, red and green neon signs, humid air glowing.
TONE: Contrasty, saturated but slightly dirty color, visible grain, motion smeared with a stuttering step-printed feel.
SKIN & WHITES: Skin warm under the sodium light, natural texture.
```

### 42. Symmetrical storybook pastel
- **DNA:** symmetrical, flat compositions, pink-yellow-mint pastels, even light, doll-house color.
- **Block:**
```
LOOK: Storybook pastel symmetry.
LIGHT & COLOR: Flat even front light, no harsh shadows.
PALETTE 60/30/10: 60 percent pastel pink and cream; 30 percent mint and powder blue; 10 percent mustard yellow or crimson.
TONE: Even soft contrast, clean saturated pastels, deep but small shadows.
```

### 43. Saturated nocturnal longing
- **DNA:** saturated red and green in cramped spaces, warm lamplight, smeared motion, close wide-angle framing.
- **Block:**
```
LOOK: Saturated nocturnal longing.
LIGHT & COLOR: Warm lamplight in narrow corridors and small rooms, green fluorescent spill from a doorway, red neon outside a window.
PALETTE 60/30/10: 60 percent deep green and shadow; 30 percent warm amber; 10 percent saturated red.
TONE: Rich saturation, deep blacks, soft highlights, motion slightly smeared.
SKIN & WHITES: Skin warm and glowing, natural.
```

### 44. Lyrical Vietnamese tropics (green-gold serenity)
- **DNA:** lush leaves after rain, honey-colored wood, sunlight filtered through leaves, humidity, stillness.
- **Use when:** Vietnamese art-house drama, memories of the countryside, old houses, ads for artisan tea or coffee.
- **Block:**
```
LOOK: Lyrical tropical serenity.
LIGHT & COLOR: Soft daylight filtered through banana and papaya leaves, dappled green light on honey-colored wooden walls, humid air.
PALETTE 60/30/10: 60 percent lush leaf green; 30 percent warm honey wood; 10 percent [a faded indigo / ivory ao dai].
TONE: Gentle contrast, rich deep greens, soft warm highlights, deep calm shadows.
SKIN & WHITES: Skin warm and natural with a soft humid sheen.
```

### 45. Tết commercial (warm red-gold reunion)
- **DNA:** rich lacquer red and gold, warm lanterns and string lights, pink peach blossom (North) or yellow apricot blossom (South), warm shadows.
- **Block:**
```
LOOK: Warm Tet Lunar New Year reunion, rich and festive yet natural.
LIGHT & COLOR: Warm lantern and string-light glow around 2800K, soft window daylight as fill.
PALETTE 60/30/10: 60 percent rich red lacquer and warm wood; 30 percent antique gold; 10 percent [peach-blossom pink / apricot-blossom yellow].
TONE: Warm deep blacks, creamy highlights, medium contrast, rich saturation without neon.
SKIN & WHITES: Skin warm and healthy, natural; white elements stay warm ivory, not cold.
```
- **Failure → fix:** cheap glaring red → `deep lacquer red, not neon`; cold white flooding the frame (it reads as mourning) → `whites stay warm ivory`.
