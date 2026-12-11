// MASTER 40 s · 1080×1920 · 24 fps · 960 frame = 24 bar × 40 frame (nhạc 144 BPM). Ráp 4 cảnh + chữ + look + âm thanh, rồi lưu project.
// Chữ: Futura (Book) chữ thường + Playfair Display Italic cho từ nhấn. Lime chỉ xuất hiện sau khi đèn bật (frame 170).
$.evalFile("G:/Duc Viet/MagentX/TEST ANIMATION/1311/AIMM_BAT-DEN_AE-test/05_SCRIPT/kit.jsx");
(function () {
	app.beginUndoGroup("BATDEN MASTER");
	try {
		var C = readJSON(ROOT + "05_SCRIPT/copy.json"), k;
		var m = newComp("BATDEN_MASTER", W, H, 960, null);
		var a1 = add(m, findItem("A1_MAY"), "HOI 1 · MAY (0–160)"); span(a1, 0, 160);
		keys(T(a1).property("ADBE Position"), [[0, [540, 960], "hold"], [150, [554, 953], "hold"], [152, [528, 967], "hold"], [154, [547, 957], "hold"], [156, [540, 960], "hold"]]);
		span(add(m, findItem("S2_BATDEN"), "HOI 2 · BAT DEN – BREAKOUT – TUA LAI (160–320)"), 160, 320);
		span(add(m, findItem("S3_QUYTRINH"), "HOI 3 · QUY TRINH – THU VIEN – HIEU (320–600)"), 320, 600);
		span(add(m, findItem("S5_LOTRINH"), "HOI 3 · LO TRINH – LEVEL 1 – CLICK (600–960)"), 600, 960);
		var s2 = findItem("S2_BATDEN"); s2.motionBlur = true; s2.shutterAngle = 180; s2.layer("CUA SO (panel)").motionBlur = true; s2.layer("PREVIEW (thuoc phim)").motionBlur = true;
		m.motionBlur = true; m.shutterAngle = 180;
		function scrim(f0, f1, o) {
			var s = solid(m, "dem toi sau chu " + f0, "#00090B"); var mk = s.property("ADBE Mask Parade").addProperty("ADBE Mask Atom"); var sh = new Shape();
			sh.vertices = [[-300, -400], [1380, -400], [1380, 560], [-300, 560]]; sh.closed = true; mk.property("ADBE Mask Shape").setValue(sh); mk.property("ADBE Mask Feather").setValue([0, 280]);
			span(s, f0, f1); keys(T(s).property("ADBE Opacity"), [[f0, 0, "lin"], [f0 + 6, o, "hold"], [f1 - 6, o, "lin"], [f1, 0, "hold"]]);
		}
		scrim(240, 284, 50); scrim(482, 522, 80);
		headline(m, C.t5a, C.t5b, 170, 230, { size: 80, y: 372 });
		headline(m, C.t7a, C.t7b, 242, 281, { size: 80, y: 372, lag: 8 });
		var tg = txt(m, "tag ayni 100% AI", C.t7tag, { size: 29, color: "#FFFFFF", x: 540, y: 592, track: 20 });
		var tw = tg.sourceRectAtTime(0, false).width + 52;
		var tp = rectL(m, "vien tag ayni", { w: tw, h: 54, r: 27, stroke: "#FFFFFF", sw: 1.5, strokeOp: 60, fill: "#000000", fillOp: 30, px: 540, py: 582 }); tg.moveBefore(tp);
		fadeIn(tg, 250, 281, 8); fadeIn(tp, 250, 281, 8);
		headline(m, C.t8a, C.t8b, 285, 319, { size: 80, y: 372, lag: 9 });
		for (k = 0; k < 4; k++) {
			var f0 = 320 + 40 * k;
			fadeIn(txt(m, "BUOC " + (k + 1) + " nhan", C.steps[k][0], { size: 36, color: LIME, x: 540, y: 322, track: 60 }), f0 + 3, f0 + 39, 8);
			fadeIn(txt(m, "BUOC " + (k + 1) + " chu", C.steps[k][1], { size: 66, color: "#FFFFFF", x: 540, y: 420, em: { color: LIME, mult: 1.12 } }), f0 + 6, f0 + 39);
		}
		headline(m, C.t13a, C.t13b, 485, 519, { size: 80, y: 372, lag: 7 });
		headline(m, C.q1, C.q2, 532, 598, { size: 60, y: 1044, gap: 92, lag: 14 });
		headline(m, C.t15a, C.t15b, 606, 674, { size: 80, y: 372, lag: 10 });
		var lk = adj(m, "LOOK · halation + grain + vignette (tu luc den bat)"); span(lk, 160, 960);
		glow(lk, 80, 44, 0.2); fx(lk, "ADBE Noise", { "Amount of Noise": 4, "Noise Type": 0 }); fx(lk, "CC Vignette", { "Amount": 50 });
		var mixPath = ROOT + "04_AM-THANH/BATDEN_MIX_nhac+SFX_-14LUFS.wav";
		if ((new File(mixPath)).exists) { delItem("BATDEN_MIX_nhac+SFX_-14LUFS.wav"); var au = importFile(mixPath, "4_AM-THANH"); add(m, au, "AM THANH · mix nhac + SFX (-14 LUFS)"); } else log("chua co file mix");
		delItem("SMOKE");
		try { log("font thieu: " + app.fonts.missingOrSubstitutedFonts.length); } catch (ef) { }
		m.openInViewer();
		var pf = new File(ROOT + "02_PROJECT-AE/BATDEN_v01.aep"); app.project.save(pf);
		log("MASTER xong: " + m.numLayers + " layer · da luu " + pf.fsName);
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line + " " + (e.fileName || "")); }
	app.endUndoGroup();
	done("master");
})();
