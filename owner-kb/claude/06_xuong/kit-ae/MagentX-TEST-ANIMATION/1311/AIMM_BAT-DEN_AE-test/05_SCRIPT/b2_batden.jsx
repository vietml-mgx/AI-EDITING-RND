// HỒI 2–3a · BẬT ĐÈN → BREAKOUT → TUA LẠI (frame 160–320 = bar 5–8). DNA ref 2 + 3: nền teal tối, pha hổ phách lúc đèn bật rồi chuyển teal, vòng cung, camera 3D có DOF.
// 160 đen (cắt cứng) · 170 đèn bật (cung sáng hổ phách, chớp như bóng tungsten) · 200 nhạc vào, đẩy máy (khựng 206–212) · 240 thước phim tràn khung · 280 đứng hình, lùi máy · 296–314 "bạn" kéo playhead v4 → v0.
$.evalFile("G:/Duc Viet/MagentX/TEST ANIMATION/1311/AIMM_BAT-DEN_AE-test/05_SCRIPT/kit.jsx");
(function () {
	app.beginUndoGroup("BATDEN B2");
	try {
		var C = readJSON(ROOT + "05_SCRIPT/copy.json"), i;
		// ---------- PANEL CỬA SỔ (780×1260) ----------
		var PW = 780, PH = 1260, CHX = 250, CHD = 112, CHY = 1190;
		var win = panelComp("P_WINDOW", PW, PH, 30, function (c, x0, y0) {
			txt(c, "ten du an", C.proj, { size: 25, color: "#8FB3B0", just: "l", x: x0 + 44, y: y0 + 68, track: 10 });
			rectL(c, "pill v4", { w: 66, h: 34, r: 17, stroke: "#FFFFFF", sw: 1.5, strokeOp: 28, px: x0 + 706, py: y0 + 60 });
			txt(c, "v4", "v4", { size: 21, color: "#CFE8E4", x: x0 + 706, y: y0 + 67, track: 0 });
			rectL(c, "vach", { w: 700, h: 1.5, fill: "#FFFFFF", fillOp: 9, px: x0 + 390, py: y0 + 100 });
			rectL(c, "ho preview", { w: 548, h: 968, r: 24, fill: "#010607", px: x0 + 390, py: y0 + 590 });
			var bar = rectL(c, "thanh thoi gian", { w: 620, h: 6, r: 3, fill: "#FFFFFF", fillOp: 12, px: x0 + 390, py: y0 + 1170 }); keys(T(bar).property("ADBE Opacity"), [[160, 100, "hold"], [280, 100, "lin"], [286, 0, "hold"]]);
			var lab = txt(c, "lich su phien ban", C.hist, { size: 23, color: "#8FB3B0", just: "l", x: x0 + 44, y: y0 + 1128, track: 10 }); keys(T(lab).property("ADBE Opacity"), [[160, 0, "hold"], [284, 0, "lin"], [291, 100, "hold"]]);
			var lag = [0, 2, 7, 10, 13];
			for (i = 0; i < 5; i++) {
				var ch = rectL(c, "chip v" + i, { w: 96, h: 54, r: 14, fill: "#0D2226", stroke: "#FFFFFF", sw: 1.5, strokeOp: 18, px: x0 + CHX + i * CHD, py: y0 + CHY });
				var ct = txt(c, "v" + i, "v" + i, { size: 25, color: "#CFE8E4", x: x0 + CHX + i * CHD, y: y0 + CHY + 9, track: 0 });
				var kk = [[160, 0, "hold"], [284 + lag[4 - i], 0, "lin"], [290 + lag[4 - i], 100, "hold"]];
				keys(T(ch).property("ADBE Opacity"), kk); keys(T(ct).property("ADBE Opacity"), kk);
			}
			var ph = rectL(c, "PLAYHEAD", { w: 106, h: 64, r: 17, stroke: LIME, sw: 3.5, px: x0 + CHX + 4 * CHD, py: y0 + CHY }); glow(ph, 20, 22, 1.4);
			keys(T(ph).property("ADBE Opacity"), [[160, 0, "hold"], [292, 0, "lin"], [296, 100, "hold"]]);
			keys(T(ph).property("ADBE Position"), [[296, [x0 + CHX + 4 * CHD, y0 + CHY], "ease"], [300, [x0 + CHX + 4 * CHD - 10, y0 + CHY], "ease"], [303, [x0 + CHX + 4 * CHD - 10, y0 + CHY], "soft"], [314, [x0 + CHX, y0 + CHY], "hold"]]);
		});
		// ---------- CẢNH 3D ----------
		var c = newComp("S2_BATDEN", W, H, 960, "1_CANH");
		var ctrl = ctrlNull(c);
		keys(S_(ctrl, "am"), [[160, 100, "hold"], [196, 100, "ease"], [208, 0, "hold"]]);
		keys(S_(ctrl, "rung"), [[160, 0.5, "hold"], [200, 0.5, "ease"], [240, 2.3, "hold"], [280, 2.3, "ease"], [292, 1, "hold"]]);
		keys(S_(ctrl, "khau"), [[160, 95, "hold"], [212, 95, "ease"], [240, 30, "hold"], [280, 30, "ease"], [296, 80, "hold"]]);
		stage(c, ctrl, 170, 320, { amber: true, cy: 1000, dustZ: [-560, -280, 100, 500, 900, 1300, 1700, 2100] });
		// cung sáng hổ phách = "đèn bật" (ref 2: cung vàng trong bóng tối)
		var arc = shp(c, "cung sang bat den"); var ag = addEll(arc, { w: 2300, stroke: "#FFB55A", sw: 7, name: "cung" });
		var atr = ag.property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim");
		keys(atr.property("ADBE Vector Trim End"), [[170, 0, "out"], [192, 34, "hold"]]); atr.property("ADBE Vector Trim Offset").setValue(-70);
		set3D(arc, 1350, 240, 500); glow(arc, 12, 60, 2.2); span(arc, 170, 214);
		keys(T(arc).property("ADBE Opacity"), [[170, 100, "hold"], [198, 100, "ease"], [212, 0, "hold"]]);
		keys(T(arc).property("ADBE Rotate Z"), [[170, -20, "out"], [212, 14, "hold"]]);
		// cửa sổ (null WIN) = panel + preview
		var WIN = nul(c, "WIN (xoay cua so)", true); pos(WIN, 540, 960, 0); span(WIN, 170, 320);
		var pv = add(c, findItem("PREVIEW_R"), "PREVIEW (thuoc phim)"); set3D(pv, 540, 960, -34); sc(pv, 50); pv.parent = WIN; span(pv, 170, 320);
		var wl = add(c, win, "CUA SO (panel)"); set3D(wl, 540, 1000, -26); wl.parent = WIN; span(wl, 170, 320);
		keys(T(WIN).property("ADBE Rotate Y"), [[170, 24, "hold"], [188, 24, "soft"], [198, 18, "hold"], [206, 18, "ease"], [234, 0, "hold"], [280, 0, "out"], [296, 13, "hold"]]);
		keys(T(WIN).property("ADBE Rotate X"), [[170, -5, "hold"], [206, -5, "ease"], [234, 0, "hold"], [280, 0, "out"], [296, -3, "hold"]]);
		var cam = camera(c, ctrl, 1870); span(cam, 160, 320);
		// máy: 3/4 từ phía bóng (trái–thấp) → đẩy không đều (khựng) → tràn khung đúng 240 → lùi nhanh → tăng tốc xuống để nối cảnh sau
		keys(CP(cam, "pos"), [[170, [60, 1180, -2080], "soft"], [200, [120, 1150, -1990], "ease"], [206, [200, 1110, -1840], "ease"], [212, [212, 1104, -1820], "in"], [240, [540, 960, -969], "hold"], [280, [540, 960, -969], "out"], [296, [300, 1096, -2830], "ease"], [312, [306, 1104, -2840], "in"], [320, [306, 1500, -2840], "hold"]]);
		keys(CP(cam, "poi"), [[170, [540, 760, 0], "ease"], [212, [540, 790, 0], "in"], [240, [540, 960, -34], "hold"], [280, [540, 960, -34], "out"], [296, [540, 976, 0], "ease"], [312, [540, 976, 0], "in"], [320, [540, 1372, 0], "hold"]]);		// chớp bóng đèn: lớp đen 2D phủ trên cảnh
		var fl = solid(c, "chop bong den", "#000000"); span(fl, 160, 178);
		keys(T(fl).property("ADBE Opacity"), [[160, 100, "hold"], [170, 0, "hold"], [171, 72, "hold"], [172, 0, "hold"], [174, 38, "hold"], [175, 0, "hold"]]);
		// con trỏ "bạn" A: vào theo đường cong, khựng, rê chỉnh cửa sổ (không click)
		var cu = add(c, findItem("CURSOR_BAN"), "con tro BAN (A)"); T(cu).property("ADBE Anchor Point").setValue([22, 20]); span(cu, 174, 218);
		keys(T(cu).property("ADBE Position"), [[174, [200, 2050], "out"], [187, [800, 1612], "ease"], [192, [806, 1606], "soft"], [199, [852, 1540], "ease"], [208, [862, 1530], "in"], [217, [1210, 1820], "hold"]], false);
		keys(T(cu).property("ADBE Opacity"), [[174, 0, "lin"], [178, 100, "hold"], [210, 100, "lin"], [216, 0, "hold"]]);
		// con trỏ "bạn" B: bám playhead trong panel 3D (toComp) rồi kéo về v0
		var cb = add(c, findItem("CURSOR_BAN"), "con tro BAN (B)"); T(cb).property("ADBE Anchor Point").setValue([22, 20]); span(cb, 286, 320);
		var wS = slider(cb, "bam playhead", 0);
		keys(T(cb).property("ADBE Position"), [[286, [1150, 1900], "out"], [296, [800, 1300], "hold"]], false);
		expr(T(cb).property("ADBE Position"), 'w = effect("bam playhead")(1); L = thisComp.layer("CUA SO (panel)"); p = comp("P_WINDOW").layer("PLAYHEAD").transform.position; q = L.toComp([p[0] + 26, p[1] + 20]); value * (1 - w) + [q[0], q[1]] * w');
		keys(cb.property("ADBE Effect Parade").property("bam playhead").property(1), [[286, 0, "hold"], [289, 0, "ease"], [296, 1, "hold"]]);
		keys(T(cb).property("ADBE Opacity"), [[286, 0, "lin"], [290, 100, "hold"]]);
		log("B2 xong: " + c.numLayers + " layer");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line + " " + (e.fileName || "")); }
	app.endUndoGroup();
	done("b2");
})();
