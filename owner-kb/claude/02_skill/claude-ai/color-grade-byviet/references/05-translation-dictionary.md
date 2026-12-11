# 05 — Color translation dictionary

Contents
1. Vague words → visual evidence
2. Vietnamese creator slang ("tone...") → technique → English phrase
3. Film stocks, print stocks, cameras, LUTs → descriptions (proper names NEVER go into the prompt)
4. Director / DP styles → descriptions (proper names NEVER go into the prompt)
5. Light source → Kelvin → visible color → English phrase
6. Tonality and grading terms → English phrases
7. English–Chinese glossary for Chinese Seedance prompts
8. Library of precise color names

---

## 1. Vague words → visual evidence

| Vague word | Replace with |
|---|---|
| cinematic | `one motivated key light, deep falloff into shadow, restrained three-layer palette, deep clean blacks, highlights rolling off softly` |
| moody | `low-key: a single practical from screen-left, the right half of the frame falls to near-black while faces stay readable` |
| vibrant | `saturated primaries on wardrobe and props, clean whites, bright daylight, solid blacks` |
| dramatic | `hard side light, 8:1 contrast, deep shadows, one bright accent` |
| beautiful / aesthetic | be specific: light source + palette + skin (do not write this word) |
| film look | `rich dense print-film color, soft highlight roll-off, very fine grain, deep blacks` |
| vintage | `warm faded period color: mustard, rust and olive, warm brown blacks slightly lifted, medium grain` (only when fading is really wanted) |
| dreamy | `strong soft backlight, gentle highlight bloom, light haze, pastel palette, faces stay crisp` |
| premium / luxury | `controlled low-key, deep glossy blacks, crisp specular highlights, black-charcoal palette with one champagne-gold accent` |
| dark | `low exposure with readable faces: narrow warm key on faces, background in deep detailed shadow` |
| clean | `neutral white balance, clean whites, no color cast, medium contrast` |
| gritty | `silver-retention desaturation, harsh contrast, visible grain, dirty highlights` |
| warm / cold | `tungsten amber around 3200K, golden skin, cream whites` / `cool daylight around 7000K, steel-blue shadows, slightly blue whites` |
| epic | `vast scale with layered atmospheric haze, low sun backlight, deep silhouettes, restrained palette` |
| natural | `true-to-life color, neutral white balance, honest skin tones, no stylized grade` |

## 2. Vietnamese creator slang → technique → English phrase

The left column keeps the exact words Vietnamese creators type ("tone" = color style/look).

| The user says | Technical meaning | English phrase for the prompt |
|---|---|---|
| tone film | dense print-film color, creamy highlights, fine grain | `rich dense print-film color, creamy highlight roll-off, very fine grain, deep blacks` |
| tone film phai / film cũ (faded / old film) | lifted blacks, deliberately pale color | `filmic faded print: blacks lifted to soft charcoal yet dense, hues still present` |
| tone Hàn (Korean tone) | bright, clean, soft contrast, translucent skin, shadows faintly blue or pink | `bright clean high-key, soft contrast, luminous translucent skin, faint cool-pink shadows` |
| tone Nhật / Japan film (Japanese tone) | clear, slightly overexposed, shadows leaning cyan-green, pastel | `airy slightly overexposed light, cyan-green tinted shadows, low contrast, gentle pastel color, clean whites` |
| tone HK / Hồng Kông (Hong Kong tone) | green-teal cast, sodium lamps, red and green neon, grain | `faint green-teal cast, sodium-orange streetlamps, red and green neon, contrasty grain` |
| tone Âu Mỹ (Western / Hollywood tone) | teal-orange, high contrast, warm skin | `restrained teal-and-amber grade, warm protected skin, deep blacks, punchy contrast` |
| tone nâu tây (Western brown tone) | earthy brown-orange, blues drained, warm and rustic | `earthy warm brown and burnt-orange palette, blues desaturated toward slate, soft warm contrast` |
| tone kem / tone be (cream / beige tone) | warm high key, cream and beige, low contrast | `warm cream and beige high-key palette, soft low contrast, gentle warmth` |
| tone trắng trong (clear white tone) | neutral high key, clean whites, bright skin | `clean neutral high-key, bright pure whites, luminous natural skin` |
| tone xanh rêu (moss green tone) | drained olive/moss greens, warm skin | `muted moss and olive greens, desaturated, warm natural skin` |
| tone mint / xanh ngọc (mint / jade tone) | mint-teal shadows, fresh | `fresh mint-teal shadows, clean whites, light airy contrast` |
| tone vintage | 1970s warm faded | see look #18 in `03` |
| tone retro rực (bright retro) | slide film | see look #19 in `03` |
| tone buồn / u buồn (sad tone) | cold overcast, drained | `overcast cool light, drained color, low contrast` |
| tone tối / dark moody (dark tone) | low key, drained, deep blacks, faces still readable | `low-key, desaturated, deep detailed blacks, faces lit by a narrow key` |
| tone cyberpunk | magenta-cyan neon, wet streets | see look #27 in `03` |
| tone Morandi / xám cao cấp (premium grey) | colors mixed with grey, refined | see look #15 in `03` |
| tone pastel | light bright pastels | see look #14 in `03` |
| tone sang / luxury (luxurious tone) | glossy black + champagne gold | see look #35 in `03` |
| tone Tết (Lunar New Year tone) | lacquer red – gold – peach pink or apricot yellow | see look #45 in `03` |
| tone ma mị / huyền bí (eerie / mystical tone) | low key plum and teal, mist | `low-key plum and teal shadows, drifting haze, one cold light source` |
| tone Sài Gòn xưa (old Saigon tone) | warm faded 70s–80s by day; humid sodium nights | day: look #18; night: look #26 + `humid air` |
| tone Hà Nội mùa thu (Hanoi autumn tone) | low honey-gold sun, yellow leaves, light mist | `low honey-gold autumn sun, yellow leaves, gentle haze, soft contrast` |
| tone Wes Anderson | symmetrical storybook pastel | see look #42 (never write the name) |
| tone Vương Gia Vệ (Wong Kar-wai tone) | saturated red-green nocturnal longing | see look #43 (never write the name) |
| tone điện ảnh (cinematic tone) | see "cinematic" in section 1 | — |

## 3. Film stocks, print stocks, cameras, LUTs → descriptions

The names in the left column are only for understanding what the user wants. **The prompt contains only the right column.**

| The user mentions | Character | Replacement description |
|---|---|---|
| Kodak Vision3 500T | high-speed tungsten negative; neutral under warm light, daylight areas turn blue; rich shadow detail | `tungsten-balanced high-speed color negative: fine-medium grain, rich shadow detail, daylight areas leaning cool blue` |
| Kodak 250D / 50D | daylight negative, fine grain, clean rich color | `daylight-balanced fine-grain color negative, clean rich color, crisp detail` |
| Kodak Portra | warm, soft contrast, flattering skin, pastel highlights | `warm soft-contrast portrait film rendering, flattering creamy skin, pastel highlights` |
| Kodachrome | warm, deep reds, dense blues, solid blacks, high contrast | `warm reversal slide-film look: deep reds, dense blues, solid blacks, high contrast` |
| Ektachrome | cool-neutral, saturated blues, contrasty | `cool-neutral slide-film look, saturated blues, crisp contrast` |
| Fuji Velvia | hyper-saturated greens and blues, high contrast | `hyper-saturated greens and blues, high contrast landscape color` |
| Fuji Superia / Pro 400H | shadows and foliage leaning green-cyan, airy | `cyan-green leaning shadows and foliage, airy clean highlights` |
| Fuji Eterna | low saturation, soft contrast, gentle green-cyan | `low-saturation soft-contrast motion-picture color, muted green-cyan, calm` |
| CineStill 800T | tungsten, red halos around lights, city nights | `tungsten-balanced night film look with strong red halation around every light` |
| Tri-X / HP5 | black and white with visible grain, versatile | `classic black-and-white with punchy visible grain` |
| Kodak 2383 (print) | more contrast, warm highlights, cyan shadows, dense color | `print-film emulation: contrasty, warm highlights, slightly cyan shadows, dense saturated color` |
| Fuji 3513 (print) | softer and cooler than 2383 | `softer, slightly cooler print-film emulation` |
| Technicolor (three-strip) | painterly rich primaries | see look #23 in `03` |
| IMAX / 65mm | extremely fine grain, enormous clarity | `large-format negative clarity, extremely fine grain, deep blacks` |
| ARRI Alexa "look" | soft highlight roll-off, natural skin, smooth tonal transitions | `gentle highlight roll-off, natural pleasing skin, smooth tonal gradation` |
| RED "look" | sharp, saturated, clean | `crisp clean digital detail, rich saturation` |
| iPhone / phone | sharp, HDR-like, auto white balance, smoothing | `smartphone footage: auto white balance, slightly HDR-flattened highlights, crisp but processed` |
| "709 LUT / LogC to 709" | a technical LUT with no style | ignore it; write `natural dynamic range, standard contrast` |
| "teal orange LUT", "cinematic LUT" | see the matching look | describe the look; never write the word LUT |

## 4. Director / DP styles → descriptions

| The user mentions | Replacement description |
|---|---|
| Wes Anderson | `perfectly symmetrical framing, flat even light, curated pastel palette, storybook neatness` |
| Wong Kar-wai / Christopher Doyle | `saturated red and green in cramped spaces, neon night, smeared step-printed motion, longing` |
| Roger Deakins | `naturalistic single motivated source, silhouettes, deep clean blacks, restrained palette, one dominant color field` |
| Emmanuel Lubezki | `natural available light only, golden and blue hour, wide immersive lens, soft natural contrast` |
| David Fincher | `controlled low-key, desaturated with a cold green-yellow bias, sterile precision` |
| Denis Villeneuve / Greig Fraser | `monumental scale, fog and haze, minimal desaturated palette with one dominant hue` |
| Zhang Yimou | `bold saturated monochrome color fields, costumes and sets in one dominant hue` |
| Michael Mann | `digital night, cyan-blue city glow, sodium highlights, high-sensitivity grain` |
| Nicolas Winding Refn | `extreme neon magenta and cyan, glossy black, slow and saturated` |
| Sofia Coppola | `soft natural window light, pastel feminine palette, dreamy restraint` |
| Tarkovsky | `earthy desaturated color drifting into sepia or green monochrome, water and mist` |
| Baz Luhrmann | `maximalist saturated gold and red, glitter, theatrical light` |
| Spielberg / Janusz Kamiński | `blown-out window backlight, haze shafts, desaturated contrasty color` |
| Ridley Scott | `smoke-filled air, shafts of light, cool blue against warm firelight` |
| Michael Bay | `teal-and-orange sunset epic, lens flares, high contrast` |
| Trần Anh Hùng | `lush greens and warm honey wood, sensual soft light, slow contemplative stillness` |
| Hirokazu Kore-eda | `gentle natural daylight, soft realism, muted warm tones` |
| Bong Joon-ho / Hong Kyung-pyo | `precise naturalism with class contrast: clean warm luxury spaces against greenish cramped spaces` |

## 5. Light source → Kelvin → visible color → English phrase

| Source | Kelvin (approx.) | Visible color | English phrase |
|---|---|---|---|
| Match, candle | 1700–1900K | deep orange-gold, flickering | `flickering candle glow` |
| Campfire, fireplace | 1800–2200K | orange-red, unsteady | `unsteady orange firelight` |
| Sodium streetlight | about 2000K, monochromatic | dense orange, erases other colors | `monochromatic sodium-orange streetlamps` |
| Sun at the horizon (sunrise/sunset) | 2000–3000K | amber-gold | `low amber-gold sun` |
| Household incandescent bulb | about 2700K | warm yellow | `warm household bulbs` |
| Warm white LED | 2700–3000K | warm | `warm white LED practicals` |
| Studio tungsten / halogen | 3200K | warm neutral | `tungsten key around 3200K` |
| Golden hour (sun + sky) | 3500–4500K | warm golden | `golden-hour sunlight` |
| Office fluorescent, neutral white LED | 4000–5000K | neutral-cool, fluorescent leaning green | `cool-white office fluorescents with a faint green tint` |
| Mercury vapor (old streetlights) | about 4000–6000K, blue-green bias | blue-green | `blue-green mercury-vapor streetlight` |
| Metal halide (stadiums, supermarkets) | 4000–6000K+ | harsh cool white | `harsh cool-white floodlights` |
| Midday sun | 5500–5600K | neutral white | `neutral midday sun` |
| Overcast sky | 6500–7500K | cool grey | `cool overcast skylight` |
| Shade / blue sky | 8000–10000K | blue | `cool blue shade light` |
| Blue hour | very cold | cobalt blue | `deep cobalt blue-hour sky` |
| Screens, phones | about 6500K+ | cold blue-white | `cold blue-white screen glow` |
| Moonlight (film convention) | — | blue-silver | `cold blue-silver moonlight` |
| Neon | — | saturated color of the tube | `red neon`, `cyan neon`, `magenta neon` |
| Police / ambulance lights | — | alternating red and blue | `alternating red and blue emergency strobes` |
| Lightning | — | blue-white flash | `a blue-white lightning flash` |
| Underwater | — | blue-green, reds lost with depth | `teal underwater light, reds fading with depth` |
| UV blacklight | — | violet, white objects glow | `violet blacklight making white fabric glow` |

**Mixing rule:** set the white balance for the main source → warmer sources read amber, colder sources read blue. Write it explicitly: `white balance set for daylight, so the interior tungsten lamps read deep amber`.

## 6. Tonality and grading terms → English phrases

| Meaning | English phrase |
|---|---|
| deep, clean blacks | `deep clean blacks` |
| crushed blacks, shadow detail lost | `crushed inky blacks` |
| lifted blacks, charcoal grey | `blacks lifted to a soft charcoal` |
| lifted but still dense blacks | `gently lifted blacks, still dense` |
| highlights rolling off softly | `highlights roll off softly` |
| crisp, clipped highlights | `crisp hard highlights` |
| glowing, blooming highlights | `gentle highlight bloom` |
| low / medium / high contrast | `low / medium / high contrast` |
| restrained / rich / drained saturation | `restrained / rich / drained saturation` |
| only the accent is saturated | `saturated only in the accent` |
| shadows lean teal, highlights lean gold | `teal-leaning shadows, gold-leaning highlights` |
| neutral midtones | `neutral midtones` |
| green / magenta cast | `green cast / magenta cast` |
| skin kept out of the background grade | `skin protected from the grade` |
| very fine / visible / heavy grain | `very fine / visible organic / heavy grain` |
| red halos around lights | `red-orange halation around the lights` |
| slight darkening at the corners | `subtle natural vignette` |
| colored light spilling onto skin | `color spill on skin` |
| steady exposure | `steady exposure` |
| natural dynamic range | `natural dynamic range` |

## 7. English–Chinese glossary (for Chinese Seedance prompts)

| English | 中文 |
|---|---|
| color grading / grade | 调色 / 色调 |
| color temperature / white balance | 色温 / 白平衡 |
| warm tone / cool tone | 暖色调 / 冷色调 |
| high / low saturation | 高饱和 / 低饱和 |
| desaturated | 去饱和 |
| rich, full color | 浓郁饱满的色彩 |
| high / low contrast | 高对比 / 低对比 |
| shadows / midtones / highlights | 暗部 / 中间调 / 高光 |
| black level | 黑位 |
| deep clean blacks | 黑位深沉干净 |
| crushed blacks | 黑位压实（暗部无细节） |
| lifted blacks | 黑位提亮 |
| soft highlight roll-off | 高光柔和过渡 |
| clipped highlights | 高光过曝 |
| washed out, greyish (use in exclusions) | 发灰、画面灰蒙 |
| color cast | 偏色 |
| teal and orange / teal and amber | 青橙色调 |
| split toning | 分离色调 |
| bleach bypass / silver retention | 跳漂白效果 / 银残留 |
| cross processing | 交叉冲印 |
| day for night | 日景夜拍 |
| black and white / monochrome | 黑白 / 单色 |
| sepia | 棕褐色调 |
| selective color | 局部留色 |
| film grain | 胶片颗粒 |
| halation / glow | 光晕 / 高光晕染 |
| diffusion / bloom | 柔光 / 高光泛光 |
| vignette | 暗角 |
| chromatic aberration | 色差 |
| light leak | 漏光 |
| banding | 色彩断层 |
| low-key / high-key | 低调光 / 高调光 |
| chiaroscuro | 明暗对比强烈 |
| Rembrandt lighting | 伦勃朗光 |
| key / fill / rim / backlight | 主光 / 补光 / 轮廓光 / 逆光 |
| ambient light | 环境光 |
| practical lights | 实用光源（画面内真实光源） |
| tungsten | 钨丝灯 |
| sodium-vapor lamp | 钠灯 |
| fluorescent | 荧光灯 / 日光灯管 |
| candlelight | 烛光 |
| moonlight | 月光 |
| golden hour / blue hour | 黄金时刻 / 蓝调时刻 |
| neon | 霓虹 |
| color spill | 色溢 |
| skin tone / natural skin | 肤色 / 自然真实肤色 |
| catchlight | 眼神光 |
| Morandi palette | 莫兰迪色 |
| premium grey | 高级灰 |
| Japanese airy style | 日系清新 |
| Korean style | 韩系氛围 |
| Hong Kong 90s style | 港风 |
| translucent, clear | 通透 |
| full natural color footage | 全程真实彩色画面 |
| 60/30/10 palette | 配色比例 60:30:10（主色 / 辅色 / 点缀色） |

**Note:** the 2.5 guide uses `【】` for subtitles — in Chinese prompts, do not put color descriptions inside `【】` or `（）`; use `：` and `，` instead.

## 8. Library of precise color names

Precise names help the model lock the exact shade (the same "color guard" convention as the author's character-sheet-prompt skill).

- **Reds:** crimson, scarlet, cherry, ruby, oxblood, burgundy, wine, vermilion, brick red, lacquer red, rust red
- **Oranges:** amber, tangerine, burnt orange, terracotta, copper, apricot, sodium orange, ember orange
- **Yellows:** ochre, mustard, saffron, butter yellow, lemon, honey, champagne gold, antique gold, nicotine yellow
- **Greens:** sage, olive, moss, jade, emerald, bottle green, forest green, mint, pistachio, sickly chartreuse, avocado
- **Blues / cyans:** steel blue, slate blue, navy, midnight blue, cobalt, cerulean, powder blue, ice blue, petrol blue, teal, cyan
- **Purples:** lavender, lilac, mauve, plum, aubergine, violet, amethyst, Huế purple (dusty violet)
- **Pinks:** blush, dusty rose, peach, coral, salmon, bubblegum pink, magenta, fuchsia, peach-blossom pink
- **Browns / earths:** walnut, chestnut, umber, sienna, tobacco, mahogany, camel, khaki, mud brown
- **Light neutrals:** bone, ivory, cream, oatmeal, ecru, chalk white, paper white, clinical white, greige, warm stone
- **Dark neutrals:** charcoal, graphite, gunmetal, slate grey, ash grey, concrete grey, soot, ink black, jet black
- **Metals:** brass, bronze, copper, champagne gold, rose gold, silver, chrome, pewter
