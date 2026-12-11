#!/usr/bin/env python3
"""Lint a color block (LOOK / LIGHT & COLOR / PALETTE / TONE / SKIN / LOCK) before it goes into a Seedance 2.5 prompt.

Usage:
    python3 check_color_block.py prompt.txt
    cat prompt.txt | python3 check_color_block.py
    python3 check_color_block.py prompt.txt --lang zh     # Chinese prompt

Levels:
    ERROR    -> fix before sending (brand / person / film names inside the prompt)
    WARNING  -> high risk of a color failure (washout, contradictions, missing key layers)
    TIP      -> a recommended layer is missing
Exit code 1 if there is any ERROR.
"""
import re
import sys
import unicodedata

# ---------------------------------------------------------------------------
# Keyword lists
# ---------------------------------------------------------------------------
BRANDS = [
    r"kodak", r"fuji", r"fujifilm", r"vision\s?3", r"portra", r"ektachrome", r"kodachrome",
    r"velvia", r"superia", r"eterna", r"cinestill", r"ilford", r"tri-?x", r"hp5", r"agfa",
    r"technicolor", r"arri", r"alexa", r"panavision", r"cooke", r"zeiss", r"leica",
    r"blackmagic", r"imax", r"sony venice", r"red komodo", r"red v-?raptor", r"gopro",
    r"iphone", r"dji", r"2383", r"2393", r"3513", r"500t", r"250d", r"800t", r"50d",
    r"davinci", r"lut",
]
NAMES = [
    r"wes anderson", r"wong kar", r"kar-?wai", r"christopher doyle", r"deakins", r"lubezki",
    r"fincher", r"villeneuve", r"greig fraser", r"hoytema", r"nolan", r"kubrick", r"spielberg",
    r"kaminski", r"tarantino", r"zhang yimou", r"michael mann", r"winding refn", r"sofia coppola",
    r"tarkovsky", r"luhrmann", r"ridley scott", r"michael bay", r"bong joon", r"kore-?eda",
    r"tran anh hung", r"trần anh hùng", r"blade runner", r"the matrix", r"amelie", r"mad max",
    r"fury road", r"in the mood for love", r"grand budapest", r"la la land", r"schindler",
    r"sin city", r"pleasantville", r"wizard of oz", r"se7en", r"oppenheimer",
]
VAGUE = [
    r"cinematic", r"moody", r"vibrant", r"dreamy", r"epic", r"beautiful", r"stunning",
    r"gorgeous", r"aesthetic", r"amazing", r"film look", r"nice colou?rs?", r"good lighting",
]
QUALITY = [
    r"8k", r"4k", r"16k", r"ultra hd", r"uhd", r"hyper[- ]?detailed", r"ultra[- ]?detailed",
    r"highly detailed", r"hdr", r"masterpiece", r"best quality", r"award[- ]winning",
]
FILMISH = [
    r"film grain", r"film look", r"filmic", r"35\s?mm film", r"16\s?mm", r"super ?8", r"\b8\s?mm",
    r"analog(ue)?", r"vintage", r"retro", r"faded", r"nostalgic", r"celluloid", r"film stock",
    r"print[- ]film", r"halation", r"haze", r"hazy", r"dreamy", r"matte (look|grade|finish)",
]
ANCHORS = [
    r"deep (clean |solid |dense |rich |glossy |inky )?blacks?", r"blacks? (stay |remain |are )?deep",
    r"dense", r"rich", r"solid", r"inky", r"punchy", r"crisp", r"saturated", r"crushed",
]
LIGHT_WORDS = [
    r"light", r"lamp", r"sun", r"window", r"neon", r"candle", r"fire", r"moon", r"fluorescent",
    r"tungsten", r"daylight", r"\bled\b", r"screen", r"practical", r"lantern", r"glow", r"skylight",
]
COLOR_KEYS = [
    r"colou?r", r"light", r"tone", r"grade", r"warm", r"cool", r"cold", r"blue", r"red", r"green",
    r"amber", r"teal", r"orange", r"saturat", r"contrast", r"black", r"white", r"shadow",
    r"highlight", r"neon", r"glow", r"palette", r"hue", r"tint", r"skin", r"gold", r"pink",
]
# Valid labels inside square brackets (edit template, dual-quality tags; timestamps contain digits)
BRACKET_LABELS = {
    "edit goal", "source video role", "target material role", "edit scope",
    "content to preserve", "timeline inheritance", "film", "reporter cam",
}
VIET_LETTERS = set("ăâđêôơưĂÂĐÊÔƠƯ")
NEG_PREFIX = re.compile(r"(\bno\b|\bnot\b|\bnever\b|\bnon-|\bwithout\b|\bavoid\b|\bzero\b)[\w\s,\-]{0,25}$")


def find_all(patterns, text):
    """Return (word, position) for every occurrence of every pattern (case-insensitive)."""
    hits = []
    for p in patterns:
        rx = p if p.startswith(r"\b") else r"\b" + p + r"\b"
        for m in re.finditer(rx, text, flags=re.IGNORECASE):
            hits.append((m.group(0), m.start()))
    return hits


def is_negated(text, pos):
    """True if the word at pos sits inside a short negative phrase (e.g. 'never washed out, not HDR')."""
    window = text[max(0, pos - 30):pos].lower()
    return bool(NEG_PREFIX.search(window))


def positive_hits(patterns, text):
    return [w for (w, pos) in find_all(patterns, text) if not is_negated(text, pos)]


def check_english(text):
    errors, warns, tips = [], [], []
    low = text.lower()

    # 1. Brand / person / film names
    brands = sorted({w.lower() for (w, _) in find_all(BRANDS, text)})
    if brands:
        errors.append("Brand / film stock / camera / LUT name in the prompt: " + ", ".join(brands)
                      + " -> translate into a description (references/05-translation-dictionary.md, section 3).")
    names = sorted({w.lower() for (w, _) in find_all(NAMES, text)})
    if names:
        errors.append("Director / DP / film title in the prompt: " + ", ".join(names)
                      + " -> translate into a description (references/05-translation-dictionary.md, section 4).")

    # 2. Seedance 2.5 reserved brackets containing color text
    for m in re.finditer(r"\(([^()]*)\)|<([^<>]*)>|\{([^{}]*)\}|【([^【】]*)】|（([^（）]*)）", text):
        inner = next(g for g in m.groups() if g is not None)
        if any(re.search(k, inner, re.IGNORECASE) for k in COLOR_KEYS):
            warns.append("Color text inside brackets '" + m.group(0)[:50]
                         + "' - Seedance 2.5 reserves ( ) for music, < > for SFX, { } for dialogue, 【 】 for subtitles. Use commas or colons instead.")

    # 3. Unfilled placeholders
    for m in re.finditer(r"\[([^\[\]]+)\]", text):
        inner = m.group(1).strip().lower()
        if inner in BRACKET_LABELS or re.search(r"\d", inner):
            continue
        warns.append("Possible unfilled placeholder: " + m.group(0)[:60])

    # 4. Vague words
    vague = sorted({w.lower() for w in positive_hits(VAGUE, text)})
    if vague:
        warns.append("Vague words: " + ", ".join(vague)
                     + " -> replace with visual evidence: light source, palette, black level, highlights (references/05, section 1).")

    # 5. Stacked quality adjectives
    quality = sorted({w.lower() for w in positive_hits(QUALITY, text)})
    if quality:
        warns.append("Quality / resolution adjectives: " + ", ".join(quality)
                     + " -> they push the image toward over-sharpened, HDR, plastic; set resolution in the UI/API.")

    # 6. Film / vintage / dreamy words without a density anchor
    filmish = sorted({w.lower() for w in positive_hits(FILMISH, text)})
    anchors = positive_hits(ANCHORS, text)
    if filmish and not anchors:
        warns.append("Film / vintage / dreamy words (" + ", ".join(filmish)
                     + ") without a density anchor -> add 'deep clean blacks, dense rich color' to avoid washed-out color.")

    # 7. Key layers (skipped for edit/regrade prompts, which only describe the change)
    is_edit = bool(re.search(r"edit goal|\bedit @video|change the lighting in @video", low))
    if is_edit:
        tips.append("EDIT/regrade prompt detected -> layer-completeness checks skipped; make sure [Source Video Role] and [Content to Preserve] are present.")
    if not is_edit and not positive_hits(LIGHT_WORDS, text):
        warns.append("No light source found -> color is born from light: name the source, its color temperature, direction, hard/soft.")
    if not is_edit and "skin" not in low:
        warns.append("No skin sentence (if people are in frame) -> 'Skin stays natural ... never tinted by the cast'.")
    if not is_edit and not re.search(r"\bblacks?\b|\bshadows?\b", low):
        warns.append("Black level / shadows not described -> choose deep clean / crushed / lifted.")
    if not is_edit and not re.search(r"highlights?", low):
        tips.append("Highlights not described -> roll off softly / crisp / bloom gently.")
    if not is_edit and not re.search(r"60\s?[/:]\s?30\s?[/:]\s?10|\d+\s?(percent|%)|palette|accent", low):
        tips.append("No three-layer palette (base / secondary / accent, e.g. 60/30/10 bound to objects).")
    if not is_edit and not re.search(r"every shot|each shot|throughout|whole (clip|duration|take)|full (clip|duration)|"
                                     r"same grade|consistent|for the entire|all shots", low):
        tips.append("No LOCK line (same grade, same white balance in every shot).")

    # 8. Contradictions
    if positive_hits([r"crushed"], text) and positive_hits([r"lifted"], text):
        warns.append("Both 'crushed' and 'lifted' -> pick one black-level style (unless clearly assigned to two different areas).")
    strong_sat = positive_hits([r"hyper-?saturated", r"highly saturated", r"over-?saturated", r"candy"], text)
    weak_sat = positive_hits([r"desaturated", r"drained", r"low saturation", r"muted"], text)
    if strong_sat and weak_sat:
        warns.append("Both hyper-saturated and drained -> assign roles clearly (e.g. 'drained except the accent').")
    mono = positive_hits([r"black[- ]and[- ]white", r"monochrome", r"grayscale", r"greyscale"], text)
    if mono and re.search(r"60\s?[/:]\s?30|palette", low) and "except" not in low:
        warns.append("Black and white plus a color palette -> for selective color, write 'black and white except ...'.")
    tealo = positive_hits([r"teal[- ]and[- ](orange|amber)"], text)
    if tealo and positive_hits([r"vintage", r"faded"], text):
        warns.append("Teal-and-orange + vintage/faded pull in different directions -> choose one leading look.")

    # 9. Too many negatives
    negs = len(re.findall(r"\bno\b|\bnot\b|\bnever\b|\bwithout\b|\bavoid\b", low))
    if negs > 6:
        warns.append(str(negs) + " negative phrases -> too many 'no/not/never' make images clean but plastic; keep the negative tail short.")

    # 10. Non-English letters (Latin-1 words like 'cafe' with accents are fine; catch Chinese and Vietnamese)
    letters = [c for c in text if ord(c) > 127 and unicodedata.category(c).startswith("L")]
    viet = [c for c in letters if c in VIET_LETTERS or 0x1EA0 <= ord(c) <= 0x1EF9]
    if any("\u4e00" <= c <= "\u9fff" for c in letters):
        warns.append("Chinese characters in an English prompt -> if the prompt is Chinese, run with --lang zh.")
    elif viet:
        warns.append("Vietnamese diacritics (" + "".join(sorted(set(viet)))[:12]
                     + ") in an English prompt -> keep the color block in plain English.")

    if len(text) < 150:
        warns.append("Color block too thin (" + str(len(text)) + " chars) -> at minimum LIGHT, PALETTE, TONE, SKIN.")
    return errors, warns, tips


def check_chinese(text):
    errors, warns, tips = [], [], []
    latin_brands = sorted({w.lower() for (w, _) in find_all(BRANDS + NAMES, text)})
    cn_brands = [b for b in ["柯达", "富士", "阿莱", "特艺色", "潘那维申", "王家卫", "杜可风", "罗杰·迪金斯", "韦斯·安德森"]
                 if b in text]
    if latin_brands or cn_brands:
        errors.append("Brand / person name in the prompt: " + ", ".join(latin_brands + cn_brands) + " -> translate into a description.")
    for m in re.finditer(r"【([^【】]*)】|（([^（）]*)）|\(([^()]*)\)", text):
        inner = next(g for g in m.groups() if g is not None)
        if re.search(r"色|光|调|饱和|对比|黑位|高光|肤", inner):
            warns.append("Color text inside brackets '" + m.group(0)[:30] + "' -> use ：/， instead.")
    if not re.search(r"光", text):
        warns.append("No light source described (光).")
    if "肤" not in text:
        warns.append("No skin sentence (肤色).")
    if not re.search(r"黑位|暗部", text):
        warns.append("Black level not described (黑位/暗部).")
    if re.search(r"胶片|复古|怀旧|朦胧|雾", text) and not re.search(r"深沉|浓郁|饱满|扎实|干净", text):
        warns.append("Film / vintage / hazy words without an anchor (深沉、浓郁饱满、黑位干净) -> washout risk.")
    if not re.search(r"60\s?[:：/]\s?30|配色|主色", text):
        tips.append("No three-layer palette (配色 60:30:10).")
    if not re.search(r"一致|统一|不变", text):
        tips.append("No lock line (每个镜头色调一致).")
    negs = len(re.findall(r"不要|禁止|避免|不能|绝不", text))
    if negs > 6:
        warns.append(str(negs) + " negative phrases -> cut down, write in the affirmative.")
    return errors, warns, tips


def main():
    argv, args, lang = sys.argv[1:], [], "en"
    i = 0
    while i < len(argv):
        a = argv[i]
        if a == "--lang" and i + 1 < len(argv):
            lang, i = argv[i + 1].lower(), i + 2
            continue
        if a.startswith("--lang="):
            lang = a.split("=", 1)[1].lower()
        elif not a.startswith("--"):
            args.append(a)
        i += 1
    lang = "zh" if lang.startswith("zh") or lang.startswith("cn") else "en"

    text = open(args[0], encoding="utf-8").read() if args else sys.stdin.read()
    text = text.strip()
    if not text:
        print("ERROR: nothing to check.")
        sys.exit(1)

    errors, warns, tips = check_chinese(text) if lang == "zh" else check_english(text)

    print("Length: " + str(len(text)) + " chars | language: " + lang)
    for e in errors:
        print("ERROR:", e)
    for w in warns:
        print("WARNING:", w)
    for t in tips:
        print("TIP:", t)
    if not errors and not warns:
        print("OK")
    elif not errors:
        print("OK (warnings remain - review them unless intentional)")
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
