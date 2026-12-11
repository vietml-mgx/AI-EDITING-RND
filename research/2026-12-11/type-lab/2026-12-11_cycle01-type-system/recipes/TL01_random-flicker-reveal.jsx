/*
  TL01_random-flicker-reveal.jsx
  TYPE LAB - Cycle 01 (2026-12-11) - Recipe 1: Random Flicker Reveal
  STATUS: NOT RUN. Written while After Effects was unavailable. Nothing in this file has been executed.
  Target: After Effects 2027 (27.0), ExtendScript (ES3). File is ASCII only; Vietnamese text uses \uXXXX escapes.

  WHAT IT BUILDS
    Two comps, 1080x1920, 30 fps, 3 s, background solid #022A32:
      TL01_flicker_REF_1080x1920_30fps  : "randomize" (serif italic) + "text flicker" (sans)  -> compare with R&D 001 frames
      TL01_flicker_VI_1080x1920_30fps   : Vietnamese words (diacritics check with the house fonts)
    Each text layer gets ONE text animator:
      Animator Opacity = 0 %
      Range Selector Start: 0 % -> 100 % (linear keyframes)
      Advanced > Randomize Order = On
      Advanced > Random Seed keyframed 0 -> N (about one step per frame)
    Optional Glow effect (values are L0 guesses, see TEST-PLAN).

  HOW TO RUN (when After Effects is available again; follow AGENTS.md 5c: lock file first)
    A) Surehand MCP ae_run_script: code = <this whole file> + "\nreturn TL01_RESULT;"   (args optional, see TL01_DEFAULTS)
    B) File > Scripts > Run Script File... : the result object is printed with $.writeln (ExtendScript Toolkit / VS Code console).

  RULES RESPECTED
    - Font is set explicitly and looked up in app.fonts first. If a house font is missing, the script uses a NAMED fallback
      and reports houseFontOK=false. It never relies on the silent Times New Roman substitution.
    - Every value returned is read back from the project BEFORE app.project.save() (saving invalidates object references).
    - Property references are re-fetched by path after each addProperty (old references can become "Object is invalid").
    - Function names are prefixed TL01_ (functions with the same name in two evaluated files overwrite each other).
*/

var TL01_DEFAULTS = {
    savePath: "D:/r&d OpenClaw/EDITING LAB/01_TYPE-LAB/2026-12-11_cycle01-type-system/02_projects/2026-12-11_tl01_random-flicker-reveal.aep",
    save: true,
    newProject: true,          // only if the open project is clean; otherwise the script aborts without touching anything
    width: 1080, height: 1920, fps: 30, durationSec: 3,
    bgColor: [2 / 255, 42 / 255, 50 / 255],   // #022A32 (owner brand colour, source: BO-NAO.md)
    textColor: [1, 1, 1],
    startFrame: 6,             // frames 0-5 stay empty so the first render frame proves "nothing visible yet"
    serifStyle: "Italic",      // reference uses a serif italic. House default is UPRIGHT until the owner decides (open question)
    glow: true,
    glowThresholdPct: 60, glowRadius: 25, glowIntensity: 1,   // L0 guesses from R&D 001, to be tuned by eye
    sets: [
        { id: "REF",
          line1: { text: "randomize",    role: "serif", fontSize: 170, tracking: -30, maxWidthPct: 70, centerYPct: 24, delay: 0,  revealFrames: 14, seedEnd: 15 },
          line2: { text: "text flicker", role: "sans",  fontSize: 110, tracking: -20, maxWidthPct: 52, centerYPct: 31, delay: 10, revealFrames: 24, seedEnd: 25 } },
        { id: "VI",
          line1: { text: "ng\u1eabu nhi\u00ean",          role: "serif", fontSize: 170, tracking: -30, maxWidthPct: 70, centerYPct: 24, delay: 0,  revealFrames: 14, seedEnd: 15 },
          line2: { text: "ch\u1eef nh\u1ea5p nh\u00e1y", role: "sans",  fontSize: 110, tracking: -20, maxWidthPct: 52, centerYPct: 31, delay: 10, revealFrames: 24, seedEnd: 25 } }
    ]
};

/* ---------- generic helpers ---------- */

function TL01_merge(base, over) {
    var out = {}, k;
    for (k in base) { if (base.hasOwnProperty(k)) { out[k] = base[k]; } }
    if (over) { for (k in over) { if (over.hasOwnProperty(k)) { out[k] = over[k]; } } }
    return out;
}

function TL01_lower(s) { return String(s).toLowerCase(); }

/* Find a font. cands = [{family:"...", style:"..."} | {ps:"PostScriptName"} | {familyContains:"...", style:"..."}]
   Returns {ps, family, style, candidateIndex} or null. Substitute fonts are rejected. */
function TL01_findFont(cands, log) {
    var i, c, arr, f, g, k, groups, fam, sty;
    for (i = 0; i < cands.length; i++) {
        c = cands[i]; f = null;
        try {
            if (c.ps) {
                arr = app.fonts.getFontsByPostScriptName(c.ps);
                if (arr && arr.length > 0) { f = arr[0]; }
            } else if (c.family) {
                arr = app.fonts.getFontsByFamilyNameAndStyleName(c.family, c.style);
                if (arr && arr.length > 0) { f = arr[0]; }
            } else if (c.familyContains) {
                groups = app.fonts.allFonts;
                for (g = 0; g < groups.length && !f; g++) {
                    for (k = 0; k < groups[g].length; k++) {
                        fam = TL01_lower(groups[g][k].familyName);
                        sty = TL01_lower(groups[g][k].styleName);
                        if (fam.indexOf(TL01_lower(c.familyContains)) >= 0 && sty === TL01_lower(c.style)) { f = groups[g][k]; break; }
                    }
                }
            }
        } catch (e) { log.push("font lookup error for candidate " + i + ": " + e.toString()); }
        if (f) {
            var sub = false;
            try { sub = f.isSubstitute; } catch (e2) { sub = false; }
            if (!sub) { return { ps: f.postScriptName, family: f.familyName, style: f.styleName, candidateIndex: i }; }
            log.push("candidate " + i + " resolved to a substitute font, rejected");
        }
    }
    return null;
}

/* House font candidates. Index 0..houseCount-1 are house fonts; the rest are NAMED fallbacks (reported, never silent). */
function TL01_fontPlan(serifStyle) {
    return {
        sans: { houseCount: 3, cands: [
            { familyContains: "sfu futura", style: "Regular" },
            { familyContains: "futura", style: "Regular" },
            { familyContains: "futura", style: "Book" },      // owner note: in AE the Regular file did not load, Book was used
            { family: "Inter", style: "Regular" },            // fallback (installed in the agent account, registry check 2026-12-11)
            { family: "Arial", style: "Regular" } ] },
        serif: { houseCount: 1, cands: [
            { family: "Playfair Display", style: serifStyle },
            { family: "Georgia", style: serifStyle },         // fallback
            { family: "Times New Roman", style: serifStyle } ] }   // explicit, reported fallback
    };
}

function TL01_keys(p, fps) {
    var a = [], k;
    for (k = 1; k <= p.numKeys; k++) { a.push({ frame: Math.round(p.keyTime(k) * fps), value: p.keyValue(k) }); }
    return a;
}

/* List every property of a group with name + matchName + value: self-documenting read-back. */
function TL01_dump(group) {
    var a = [], i, p, v;
    for (i = 1; i <= group.numProperties; i++) {
        p = group.property(i); v = null;
        try { if (p.propertyType === PropertyType.PROPERTY) { v = p.value; } } catch (e) { v = "unreadable"; }
        a.push({ name: p.name, matchName: p.matchName, value: v });
    }
    return a;
}

/* Get a child property by matchName, then by English display name. Throws with the list of what exists. */
function TL01_child(group, matchName, displayName) {
    var p = null;
    try { p = group.property(matchName); } catch (e) { p = null; }
    if (!p && displayName) { try { p = group.property(displayName); } catch (e2) { p = null; } }
    if (!p) { throw new Error("Property not found: " + matchName + " / " + displayName + ". Available: " + TL01_dump(group).toSource()); }
    return p;
}

/* Path getters: always re-fetch, never keep references across addProperty calls. */
function TL01_animators(layer) { return layer.property("ADBE Text Properties").property("ADBE Text Animators"); }
function TL01_anim(layer) { return TL01_animators(layer).property(1); }
function TL01_sel(layer) { return TL01_anim(layer).property("ADBE Text Selectors").property(1); }
function TL01_adv(layer) { return TL01_sel(layer).property("ADBE Text Range Advanced"); }

/* ---------- build one text line ---------- */

function TL01_buildLine(comp, cfg, fontInfo, A, warnings) {
    var W = A.width, H = A.height, fps = A.fps;
    var layer = comp.layers.addText(cfg.text);
    layer.name = "TXT_" + cfg.role + "_" + cfg.text.replace(/[^a-zA-Z0-9]+/g, "-");

    var sp = layer.property("ADBE Text Properties").property("ADBE Text Document");
    var doc = sp.value;
    doc.font = fontInfo.ps;
    doc.fontSize = cfg.fontSize;
    doc.applyFill = true; doc.fillColor = A.textColor;
    doc.applyStroke = false;
    doc.tracking = cfg.tracking;               // AE tracking unit = 1/1000 em. -20 = -0.02 em, -30 = -0.03 em (owner values)
    doc.justification = ParagraphJustification.CENTER_JUSTIFY;
    sp.setValue(doc);

    // fit width: shrink font size until the ink width is <= maxWidthPct of the comp width
    var maxW = W * cfg.maxWidthPct / 100, rect, guard = 0;
    rect = layer.sourceRectAtTime(0, false);
    while (rect.width > maxW && guard < 6) {
        doc = sp.value;
        doc.fontSize = Math.floor(doc.fontSize * maxW / rect.width);
        sp.setValue(doc);
        rect = layer.sourceRectAtTime(0, false);
        guard++;
    }

    // centre the ink box on (W/2, centerYPct)
    var tr = layer.property("ADBE Transform Group");
    tr.property("ADBE Anchor Point").setValue([rect.left + rect.width / 2, rect.top + rect.height / 2, 0]);
    tr.property("ADBE Position").setValue([W / 2, H * cfg.centerYPct / 100, 0]);

    // ---- text animator: Opacity 0 % ----
    TL01_animators(layer).addProperty("ADBE Text Animator");
    TL01_anim(layer).name = "TL flicker - opacity 0";
    TL01_anim(layer).property("ADBE Text Animator Properties").addProperty("ADBE Text Opacity");
    TL01_anim(layer).property("ADBE Text Animator Properties").property("ADBE Text Opacity").setValue(0);

    // ---- range selector: Start 0 -> 100 ----
    TL01_anim(layer).property("ADBE Text Selectors").addProperty("ADBE Text Selector");
    var f0 = A.startFrame + cfg.delay, f1 = f0 + cfg.revealFrames;
    var start = TL01_child(TL01_sel(layer), "ADBE Text Percent Start", "Start");
    start.setValueAtTime(f0 / fps, 0);
    start.setValueAtTime(f1 / fps, 100);

    // ---- advanced: Randomize Order On + Random Seed keyframes ----
    // "ADBE Text Randomize Order" is NOT listed on the docsforadobe match-name page (checked 2026-12-11); it is written
    // from memory (L0). TL01_child falls back to the display name and, if both fail, throws with the real list.
    TL01_child(TL01_adv(layer), "ADBE Text Randomize Order", "Randomize Order").setValue(1);
    var seed = TL01_child(TL01_adv(layer), "ADBE Text Random Seed", "Random Seed");
    seed.setValueAtTime(f0 / fps, 0);
    seed.setValueAtTime(f1 / fps, cfg.seedEnd);

    // ---- optional glow (wrapped: a glow failure must not kill the build) ----
    var glowRead = null;
    if (A.glow) {
        try {
            layer.property("ADBE Effect Parade").addProperty("ADBE Glo2");
            var glow = layer.property("ADBE Effect Parade").property("ADBE Glo2");
            var thr = TL01_child(glow, "ADBE Glo2-0002", "Glow Threshold");
            var thrMax = 100;
            try { if (thr.hasMax) { thrMax = thr.maxValue; } } catch (e3) { thrMax = 100; }
            thr.setValue(A.glowThresholdPct / 100 * thrMax);       // unit-agnostic: percentage of the property's own max
            TL01_child(glow, "ADBE Glo2-0003", "Glow Radius").setValue(A.glowRadius);
            TL01_child(glow, "ADBE Glo2-0004", "Glow Intensity").setValue(A.glowIntensity);
            glow = layer.property("ADBE Effect Parade").property("ADBE Glo2");
            glowRead = { thresholdValue: TL01_child(glow, "ADBE Glo2-0002", "Glow Threshold").value, thresholdMaxUsed: thrMax,
                         radius: TL01_child(glow, "ADBE Glo2-0003", "Glow Radius").value,
                         intensity: TL01_child(glow, "ADBE Glo2-0004", "Glow Intensity").value };
        } catch (eg) { warnings.push("glow not applied on '" + cfg.text + "': " + eg.toString()); }
    }

    // ---- read back everything (plain values only) ----
    var docR = layer.property("ADBE Text Properties").property("ADBE Text Document").value;
    var rectR = layer.sourceRectAtTime((f1 + 2) / fps, false);
    var glyphsOK = null;
    try {
        var fo = app.fonts.getFontsByPostScriptName(docR.font);
        if (fo && fo.length > 0) { glyphsOK = fo[0].hasGlyphsFor(cfg.text); }
    } catch (eh) { glyphsOK = null; }
    if (docR.font !== fontInfo.ps) { warnings.push("FONT MISMATCH on '" + cfg.text + "': asked " + fontInfo.ps + ", layer reports " + docR.font); }

    return {
        layer: layer.name, text: docR.text, role: cfg.role,
        fontRequested: fontInfo.ps, fontOnLayer: docR.font, fontFamily: fontInfo.family, fontStyle: fontInfo.style,
        fontHasAllGlyphs: glyphsOK,
        fontSize: docR.fontSize, tracking: docR.tracking,
        inkWidthPx: Math.round(rectR.width), inkWidthPctOfW: Math.round(rectR.width / W * 1000) / 10,
        inkHeightPx: Math.round(rectR.height), inkHeightPctOfH: Math.round(rectR.height / H * 1000) / 10,
        position: layer.property("ADBE Transform Group").property("ADBE Position").value,
        animatorOpacity: TL01_anim(layer).property("ADBE Text Animator Properties").property("ADBE Text Opacity").value,
        startKeys: TL01_keys(TL01_child(TL01_sel(layer), "ADBE Text Percent Start", "Start"), fps),
        endValue: TL01_child(TL01_sel(layer), "ADBE Text Percent End", "End").value,
        seedKeys: TL01_keys(TL01_child(TL01_adv(layer), "ADBE Text Random Seed", "Random Seed"), fps),
        advancedDump: TL01_dump(TL01_adv(layer)),
        glow: glowRead
    };
}

/* ---------- main ---------- */

function TL01_main(userArgs) {
    var A = TL01_merge(TL01_DEFAULTS, userArgs);
    var result = { script: "TL01_random-flicker-reveal.jsx", status: "started", aeVersion: app.version, warnings: [], fontLog: [], comps: [] };

    // 1. project safety: never discard someone else's unsaved work
    if (A.newProject) {
        var hasItems = app.project.numItems > 0, dirty = false;
        try { dirty = app.project.dirty; } catch (e0) { dirty = hasItems; }
        if (hasItems && (dirty || !app.project.file)) {
            result.status = "ABORTED: the open project has unsaved changes or was never saved. Nothing was created.";
            return result;
        }
        if (hasItems) { app.newProject(); }
    }

    // 2. fonts
    var plan = TL01_fontPlan(A.serifStyle);
    var sans = TL01_findFont(plan.sans.cands, result.fontLog);
    var serif = TL01_findFont(plan.serif.cands, result.fontLog);
    if (!sans || !serif) {
        result.status = "ABORTED: no usable font found (sans=" + (sans ? sans.ps : "none") + ", serif=" + (serif ? serif.ps : "none") + "). Nothing was created.";
        return result;
    }
    result.fonts = {
        sans: sans, sansIsHouseFont: sans.candidateIndex < plan.sans.houseCount,
        serif: serif, serifIsHouseFont: serif.candidateIndex < plan.serif.houseCount
    };
    result.houseFontOK = result.fonts.sansIsHouseFont && result.fonts.serifIsHouseFont;
    if (!result.houseFontOK) { result.warnings.push("House fonts not installed in this Windows account: result uses fallback fonts and CANNOT be signed off as house style."); }

    // 3. comps
    var s, set, comp, bg, info;
    for (s = 0; s < A.sets.length; s++) {
        set = A.sets[s];
        comp = app.project.items.addComp("TL01_flicker_" + set.id + "_" + A.width + "x" + A.height + "_" + A.fps + "fps", A.width, A.height, 1, A.durationSec, A.fps);
        bg = comp.layers.addSolid(A.bgColor, "BG_022A32", A.width, A.height, 1, A.durationSec);
        info = { comp: comp.name, size: [comp.width, comp.height], fps: comp.frameRate, durationSec: comp.duration, lines: [] };
        info.lines.push(TL01_buildLine(comp, set.line1, set.line1.role === "serif" ? serif : sans, A, result.warnings));
        info.lines.push(TL01_buildLine(comp, set.line2, set.line2.role === "serif" ? serif : sans, A, result.warnings));
        info.numLayers = comp.numLayers;
        result.comps.push(info);
    }

    // 4. save LAST. After this line no After Effects object is touched again.
    result.status = "built";
    var saved = { requested: A.save, path: A.savePath, done: false, error: null };
    if (A.save) {
        try {
            var fobj = new File(A.savePath);
            if (!fobj.parent.exists) { saved.error = "target folder does not exist: " + fobj.parent.fsName; }
            else { app.project.save(fobj); saved.done = true; saved.exists = fobj.exists; saved.fsName = fobj.fsName; }
        } catch (es) { saved.error = es.toString(); }
    }
    result.saved = saved;
    return result;
}

var TL01_RESULT = TL01_main((typeof args !== "undefined") ? args : null);
try { $.writeln(TL01_RESULT.toSource()); } catch (eW) {}
