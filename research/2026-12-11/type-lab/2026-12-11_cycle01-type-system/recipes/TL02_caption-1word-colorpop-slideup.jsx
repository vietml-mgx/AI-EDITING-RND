/*
  TL02_caption-1word-colorpop-slideup.jsx
  TYPE LAB - Cycle 01 (2026-12-11) - Recipe 2: one-word caption + colour-pop on entry + slide-up
  STATUS: NOT RUN. Written while After Effects was unavailable. Nothing in this file has been executed.
  Target: After Effects 2027 (27.0), ExtendScript (ES3). ASCII only; Vietnamese text uses \uXXXX escapes.

  WHAT IT BUILDS
    For each word set (VI = house example, REF = words of the reference reel) three comps, 1080x1920, 30 fps, 3 s, BG #022A32:
      ..._A_hardcut       word replaces word by a hard cut (what R&D 001 originally reported)
      ..._B_slideup       each word slides up 40 px in 3 frames + opacity 0->100 in 2 frames + motion blur (owner keyframe taste)
      ..._C_slideup-crop  same slide, no fade, word rises from behind a crop line (per-word alpha track matte; owner note on the creator's tutorial)
    One text layer per word (the creator also uses one clip per word). Caption slot: centre of frame, y = 58 % of height (chest).
    Emphasis word ("emph") = serif, 2.5x the caption size. Colour-pop = Fill effect with HOLD keyframes:
      mode "toWhite"  : dark accent -> bright accent -> white      (reference: reel R09, "Here's", "easy", "way")
      mode "toAccent" : light tint -> dark -> final accent colour  (reference: reel R01, "editors")

  HOW TO RUN: same as TL01. Surehand: code = <this file> + "\nreturn TL02_RESULT;"
*/

var TL02_DEFAULTS = {
    savePath: "D:/r&d OpenClaw/EDITING LAB/01_TYPE-LAB/2026-12-11_cycle01-type-system/02_projects/2026-12-11_tl02_caption-colorpop-slideup.aep",
    save: true,
    newProject: true,
    width: 1080, height: 1920, fps: 30, durationSec: 3,
    bgColor: [2 / 255, 42 / 255, 50 / 255],        // #022A32
    white: [1, 1, 1],
    centerYPct: 58,                                 // owner: 55-62 % ; R&D 001: 1100-1250 px on 1920
    startFrame: 6,
    serifStyle: "Italic",                           // open question for the owner (upright vs italic). Reference = italic.
    lowercase: true,                                // house rule: everything lowercase (proper nouns handled by keepCase on the word)
    slidePx: 40, slideFrames: 3, fadeFrames: 2,     // owner taste: in over 2-4 frames
    driftPxPerSec: 15,                              // owner taste: 10-30 px/s drift while holding
    exitFrames: 4, exitPx: 30,                      // owner taste: out over 3-5 frames (last word only; other words are replaced by a cut)
    shutterAngle: 180,
    variants: ["A_hardcut", "B_slideup", "C_slideup-crop"],
    sets: [
        { id: "VI",
          captionFontSize: 64, captionTracking: -20, emphScale: 2.5, emphTracking: -30,
          accent: [0, 247 / 255, 169 / 255],        // #00F7A9
          popOffsets: [0, 1, 3],                    // frames after the word's in-point: dark, bright, final
          words: [
            { t: "\u0111\u1eebng", d: 7 },
            { t: "bao gi\u1edd", d: 18, role: "emph", pop: "toWhite" },
            { t: "c\u1eaft", d: 7 },
            { t: "khi", d: 6 },
            { t: "ch\u01b0a", d: 7 },
            { t: "h\u1ebft", d: 7 },
            { t: "c\u00e2u", d: 22, pop: "toAccent" } ] },
        { id: "REF",
          captionFontSize: 150, captionTracking: -20, emphScale: 1, emphTracking: -30,
          accent: [73 / 255, 0, 1],                 // #4900FF, hex read on screen in reel R10 (hue of the pop itself is NOT measured)
          popOffsets: [0, 2, 4],                    // reference strip is sampled every 2 frames: dark @0.00, bright @0.07, white @0.13 s
          words: [
            { t: "here's", d: 6, pop: "toWhite" },
            { t: "an", d: 4, pop: "toWhite" },
            { t: "easy", d: 6, pop: "toWhite" },
            { t: "way", d: 6, pop: "toWhite" } ] }
    ]
};

/* ---------- helpers ---------- */

function TL02_merge(base, over) {
    var out = {}, k;
    for (k in base) { if (base.hasOwnProperty(k)) { out[k] = base[k]; } }
    if (over) { for (k in over) { if (over.hasOwnProperty(k)) { out[k] = over[k]; } } }
    return out;
}
function TL02_lower(s) { return String(s).toLowerCase(); }
function TL02_mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
function TL02_hex(c) {
    var s = "#", i, v;
    for (i = 0; i < 3; i++) { v = Math.round(c[i] * 255).toString(16).toUpperCase(); if (v.length < 2) { v = "0" + v; } s += v; }
    return s;
}

function TL02_findFont(cands, log) {
    var i, c, arr, f, g, k, groups, fam, sty, sub;
    for (i = 0; i < cands.length; i++) {
        c = cands[i]; f = null;
        try {
            if (c.ps) { arr = app.fonts.getFontsByPostScriptName(c.ps); if (arr && arr.length > 0) { f = arr[0]; } }
            else if (c.family) { arr = app.fonts.getFontsByFamilyNameAndStyleName(c.family, c.style); if (arr && arr.length > 0) { f = arr[0]; } }
            else if (c.familyContains) {
                groups = app.fonts.allFonts;
                for (g = 0; g < groups.length && !f; g++) {
                    for (k = 0; k < groups[g].length; k++) {
                        fam = TL02_lower(groups[g][k].familyName); sty = TL02_lower(groups[g][k].styleName);
                        if (fam.indexOf(TL02_lower(c.familyContains)) >= 0 && sty === TL02_lower(c.style)) { f = groups[g][k]; break; }
                    }
                }
            }
        } catch (e) { log.push("font lookup error for candidate " + i + ": " + e.toString()); }
        if (f) {
            sub = false;
            try { sub = f.isSubstitute; } catch (e2) { sub = false; }
            if (!sub) { return { ps: f.postScriptName, family: f.familyName, style: f.styleName, candidateIndex: i }; }
            log.push("candidate " + i + " resolved to a substitute font, rejected");
        }
    }
    return null;
}

function TL02_fontPlan(serifStyle) {
    return {
        sans: { houseCount: 3, cands: [
            { familyContains: "sfu futura", style: "Regular" },
            { familyContains: "futura", style: "Regular" },
            { familyContains: "futura", style: "Book" },
            { family: "Inter", style: "Regular" },
            { family: "Arial", style: "Regular" } ] },
        serif: { houseCount: 1, cands: [
            { family: "Playfair Display", style: serifStyle },
            { family: "Georgia", style: serifStyle },
            { family: "Times New Roman", style: serifStyle } ] }
    };
}

function TL02_keys(p, fps, asHex) {
    var a = [], k, v;
    for (k = 1; k <= p.numKeys; k++) {
        v = p.keyValue(k);
        a.push({ frame: Math.round(p.keyTime(k) * fps), value: asHex ? TL02_hex(v) : v });
    }
    return a;
}

/* Cap height of a font at a given size, measured on a temporary layer (letter "H"), then removed. */
function TL02_capHeight(comp, ps, size) {
    var tmp = comp.layers.addText("H");
    var sp = tmp.property("ADBE Text Properties").property("ADBE Text Document");
    var doc = sp.value;
    doc.font = ps; doc.fontSize = size;
    sp.setValue(doc);
    var h = tmp.sourceRectAtTime(0, false).height;
    tmp.remove();
    return h;
}

/* ---------- one word ---------- */

function TL02_buildWord(comp, set, w, idx, inF, outF, isLast, variant, fonts, A, warnings) {
    var W = A.width, H = A.height, fps = A.fps;
    var isEmph = (w.role === "emph");
    var font = isEmph ? fonts.serif : fonts.sans;
    var txt = (A.lowercase && !w.keepCase) ? String(w.t).toLowerCase() : String(w.t);
    var yC = H * A.centerYPct / 100;
    var name = "W" + (idx < 9 ? "0" : "") + (idx + 1) + "_" + txt.replace(/[^a-zA-Z0-9]+/g, "-");

    var layer = comp.layers.addText(txt);
    layer.name = name;
    var sp = layer.property("ADBE Text Properties").property("ADBE Text Document");
    var doc = sp.value;
    doc.font = font.ps;
    doc.fontSize = Math.round(set.captionFontSize * (isEmph ? set.emphScale : 1));
    doc.applyFill = true; doc.fillColor = A.white; doc.applyStroke = false;
    doc.tracking = isEmph ? set.emphTracking : set.captionTracking;
    doc.justification = ParagraphJustification.CENTER_JUSTIFY;
    sp.setValue(doc);

    // never wider than 86 % of the frame (TikTok/Reels right-hand UI column is about 120-140 px)
    var rect = layer.sourceRectAtTime(0, false), guard = 0, maxW = W * 0.86;
    while (rect.width > maxW && guard < 6) {
        doc = sp.value; doc.fontSize = Math.floor(doc.fontSize * maxW / rect.width); sp.setValue(doc);
        rect = layer.sourceRectAtTime(0, false); guard++;
    }

    layer.inPoint = inF / fps;
    layer.outPoint = outF / fps;

    var tr = layer.property("ADBE Transform Group");
    tr.property("ADBE Anchor Point").setValue([rect.left + rect.width / 2, rect.top + rect.height / 2, 0]);
    var pos = tr.property("ADBE Position");
    var op = tr.property("ADBE Opacity");
    var dur = outF - inF;
    var slideF = Math.min(A.slideFrames, Math.max(1, Math.floor(dur / 2)));   // very short words get a shorter slide
    var slides = (variant !== "A_hardcut");

    if (!slides) {
        pos.setValue([W / 2, yC, 0]);
    } else {
        var tIn = inF / fps, tLand = (inF + slideF) / fps, tOut = outF / fps;
        var yEnd = yC - A.driftPxPerSec * (tOut - tLand);
        pos.setValueAtTime(tIn, [W / 2, yC + A.slidePx, 0]);
        pos.setValueAtTime(tLand, [W / 2, yC, 0]);
        if (isLast) {
            var tExit = (outF - A.exitFrames) / fps;
            yEnd = yC - A.driftPxPerSec * (tExit - tLand);
            pos.setValueAtTime(tExit, [W / 2, yEnd, 0]);
            pos.setValueAtTime(tOut, [W / 2, yEnd - A.exitPx, 0]);
        } else {
            pos.setValueAtTime(tOut, [W / 2, yEnd, 0]);
        }
        var k;
        for (k = 1; k <= pos.numKeys; k++) { pos.setSpatialTangentsAtKey(k, [0, 0, 0], [0, 0, 0]); }
        // landing key: arrive with a strong ease-out (influence 85 %), leave slowly into the drift (same values as the Director's smoke test)
        pos.setTemporalEaseAtKey(2, [new KeyframeEase(0, 85)], [new KeyframeEase(0, 20)]);
        if (isLast) { pos.setTemporalEaseAtKey(3, [new KeyframeEase(0, 20)], [new KeyframeEase(0, 60)]); }

        if (variant === "B_slideup") {
            op.setValueAtTime(tIn, 0);
            op.setValueAtTime((inF + Math.min(A.fadeFrames, slideF)) / fps, 100);
        }
        if (isLast) {
            op.setValueAtTime((outF - A.exitFrames) / fps, 100);
            op.setValueAtTime(tOut, 0);
        }
        layer.motionBlur = true;
    }

    // colour-pop: Fill effect, HOLD keyframes (this exact technique worked in the Director's smoke test on this machine)
    var popRead = null;
    if (w.pop) {
        layer.property("ADBE Effect Parade").addProperty("ADBE Fill");
        var col = layer.property("ADBE Effect Parade").property("ADBE Fill").property("ADBE Fill-0002");
        var c0, c1, c2, o = set.popOffsets;
        if (w.pop === "toAccent") {
            c0 = TL02_mix(set.accent, A.white, 0.5);        // light tint
            c1 = TL02_mix(set.accent, A.bgColor, 0.6);      // dark, dim
            c2 = set.accent;                                // final = accent
        } else {
            c0 = TL02_mix(set.accent, A.bgColor, 0.5);      // dark accent
            c1 = set.accent;                                // bright accent
            c2 = A.white;                                   // final = white
        }
        col.setValueAtTime((inF + o[0]) / fps, [c0[0], c0[1], c0[2], 1]);
        col.setValueAtTime((inF + o[1]) / fps, [c1[0], c1[1], c1[2], 1]);
        col.setValueAtTime((inF + o[2]) / fps, [c2[0], c2[1], c2[2], 1]);
        var c;
        for (c = 1; c <= col.numKeys; c++) { col.setInterpolationTypeAtKey(c, KeyframeInterpolationType.HOLD); }
        popRead = TL02_keys(layer.property("ADBE Effect Parade").property("ADBE Fill").property("ADBE Fill-0002"), fps, true);
    }

    // crop line: per-word solid used as alpha track matte; its bottom edge sits 8 px under the ink box
    var matteName = null;
    if (variant === "C_slideup-crop") {
        var padX = 60, padTop = 200, padBottom = 8;
        var mw = Math.round(rect.width + 2 * padX), mh = Math.round(rect.height + padTop + padBottom);
        var matte = comp.layers.addSolid([1, 1, 1], "MATTE_" + name, mw, mh, 1, A.durationSec);
        matte.inPoint = inF / fps; matte.outPoint = outF / fps;
        var top = yC - rect.height / 2 - padTop, bottom = yC + rect.height / 2 + padBottom;
        matte.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, (top + bottom) / 2, 0]);
        layer = comp.layer(name);                 // re-fetch after adding a layer
        layer.setTrackMatte(matte, TrackMatteType.ALPHA);
        matte.enabled = false;                    // matte keeps working with its video switch off
        matteName = matte.name;
    }

    // ---- read back (plain values) ----
    layer = comp.layer(name);
    var docR = layer.property("ADBE Text Properties").property("ADBE Text Document").value;
    var rectR = layer.sourceRectAtTime((inF + slideF + 1) / fps, false);
    var trR = layer.property("ADBE Transform Group");
    var hasMatte = null;
    try { hasMatte = layer.hasTrackMatte; } catch (em) { hasMatte = null; }
    if (docR.font !== font.ps) { warnings.push("FONT MISMATCH on '" + txt + "': asked " + font.ps + ", layer reports " + docR.font); }
    return {
        layer: layer.name, text: docR.text, role: isEmph ? "emph" : "caption",
        fontOnLayer: docR.font, fontSize: docR.fontSize, tracking: docR.tracking,
        inFrame: Math.round(layer.inPoint * fps), outFrame: Math.round(layer.outPoint * fps), slideFramesUsed: slides ? slideF : 0,
        inkWidthPctOfW: Math.round(rectR.width / W * 1000) / 10, inkHeightPx: Math.round(rectR.height), inkHeightPctOfH: Math.round(rectR.height / H * 1000) / 10,
        positionKeys: TL02_keys(trR.property("ADBE Position"), fps, false),
        positionStatic: trR.property("ADBE Position").numKeys === 0 ? trR.property("ADBE Position").value : null,
        opacityKeys: TL02_keys(trR.property("ADBE Opacity"), fps, false),
        popKeys: popRead, motionBlur: layer.motionBlur, trackMatte: matteName, hasTrackMatte: hasMatte
    };
}

/* ---------- main ---------- */

function TL02_main(userArgs) {
    var A = TL02_merge(TL02_DEFAULTS, userArgs);
    var result = { script: "TL02_caption-1word-colorpop-slideup.jsx", status: "started", aeVersion: app.version, warnings: [], fontLog: [], comps: [] };

    if (A.newProject) {
        var hasItems = app.project.numItems > 0, dirty = false;
        try { dirty = app.project.dirty; } catch (e0) { dirty = hasItems; }
        if (hasItems && (dirty || !app.project.file)) {
            result.status = "ABORTED: the open project has unsaved changes or was never saved. Nothing was created.";
            return result;
        }
        if (hasItems) { app.newProject(); }
    }

    var plan = TL02_fontPlan(A.serifStyle);
    var fonts = { sans: TL02_findFont(plan.sans.cands, result.fontLog), serif: TL02_findFont(plan.serif.cands, result.fontLog) };
    if (!fonts.sans || !fonts.serif) {
        result.status = "ABORTED: no usable font found. Nothing was created.";
        return result;
    }
    result.fonts = { sans: fonts.sans, sansIsHouseFont: fonts.sans.candidateIndex < plan.sans.houseCount,
                     serif: fonts.serif, serifIsHouseFont: fonts.serif.candidateIndex < plan.serif.houseCount };
    result.houseFontOK = result.fonts.sansIsHouseFont && result.fonts.serifIsHouseFont;
    if (!result.houseFontOK) { result.warnings.push("House fonts not installed in this Windows account: result uses fallback fonts and CANNOT be signed off as house style."); }

    var s, v, i, set, comp, info, f, w, outF;
    for (s = 0; s < A.sets.length; s++) {
        set = A.sets[s];
        for (v = 0; v < A.variants.length; v++) {
            comp = app.project.items.addComp("TL02_caption_" + set.id + "_" + A.variants[v] + "_" + A.width + "x" + A.height + "_" + A.fps + "fps", A.width, A.height, 1, A.durationSec, A.fps);
            comp.layers.addSolid(A.bgColor, "BG_022A32", A.width, A.height, 1, A.durationSec);
            comp.motionBlur = (A.variants[v] !== "A_hardcut");
            comp.shutterAngle = A.shutterAngle;
            info = { comp: comp.name, variant: A.variants[v], set: set.id, fps: comp.frameRate, shutterAngle: comp.shutterAngle,
                     capHeightCaptionPx: null, capHeightCaptionPctOfH: null, words: [] };
            try {
                info.capHeightCaptionPx = Math.round(TL02_capHeight(comp, fonts.sans.ps, set.captionFontSize) * 10) / 10;
                info.capHeightCaptionPctOfH = Math.round(info.capHeightCaptionPx / A.height * 1000) / 10;
            } catch (ec) { result.warnings.push("cap height not measured: " + ec.toString()); }
            f = A.startFrame;
            for (i = 0; i < set.words.length; i++) {
                w = set.words[i];
                outF = f + w.d;
                info.words.push(TL02_buildWord(comp, set, w, i, f, outF, i === set.words.length - 1, A.variants[v], fonts, A, result.warnings));
                f = outF;
            }
            info.lastFrameUsed = f;
            info.numLayers = comp.numLayers;
            result.comps.push(info);
        }
    }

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

var TL02_RESULT = TL02_main((typeof args !== "undefined") ? args : null);
try { $.writeln(TL02_RESULT.toSource()); } catch (eW) {}
