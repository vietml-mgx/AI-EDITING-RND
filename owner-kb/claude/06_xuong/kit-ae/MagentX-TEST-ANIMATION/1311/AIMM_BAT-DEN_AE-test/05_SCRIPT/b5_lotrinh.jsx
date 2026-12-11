// HỒI 3c · MỘT LỘ TRÌNH (600–680) → LEVEL 1 (680–800) → MỘT CÚ CLICK (800–960). Bar 16–24.
// 600 bóng dải tab hồi 1 nháy lại rồi gập thành 1 đường dọc 4 nút · nút sáng lime đúng phách 620/630/640/650 · 666 whip xuống L1 · 680 nút L1 nở thành card offer
// 800 nút CTA lime hiện ĐÚNG vị trí + kích thước nút Generate (540,1190 · 520×116) · con trỏ "bạn" đi đường cong, khựng, CLICK DUY NHẤT đúng frame 880 (bar 23) · card đổi thành lockup + URL.
$.evalFile("G:/Duc Viet/MagentX/TEST ANIMATION/1311/AIMM_BAT-DEN_AE-test/05_SCRIPT/kit.jsx");
(function () {
	app.beginUndoGroup("BATDEN B5");
	try {
		var C = readJSON(ROOT + "05_SCRIPT/copy.json"), i;
		function ap(l, f, d) { keys(T(l).property("ADBE Opacity"), [[0, 0, "hold"], [f, 0, "lin"], [f + (d || 7), 100, "hold"]]); return l; }
		function apOut(l, f0, f1, d) { keys(T(l).property("ADBE Opacity"), [[0, 0, "hold"], [f0, 0, "lin"], [f0 + (d || 7), 100, "hold"], [f1, 100, "lin"], [f1 + 6, 0, "hold"]]); return l; }
		// ---------- ảnh brand ----------
		var typo = findItem("Typo-07.png") || importFile("G:/Duc Viet/MagentX/Typo/Typo-07.png", "3_BRAND");
		var logo = findItem("Logo-60.png") || importFile("G:/Duc Viet/MagentX/MAGENTX LOGO/Logo-60.png", "3_BRAND");
		// ---------- bóng dải tab (callback hồi 1) ----------
		var gt = newComp("GHOST_TABS", 940, 64, 960, "2_PHAN-TU");
		solid(gt, "nen sang", "#DADADA"); var sl = shp(gt, "lat tab"); for (i = 0; i < 46; i++) addRect(sl, { w: 15, h: 50, r: 4, x: 14 + i * 20.3, y: 32, fill: i == 0 ? "#FFFFFF" : "#BDBDBD", name: "t" + i }); pos(sl, 0, 0); T(sl).property("ADBE Anchor Point").setValue([0, 0]);
		// ---------- CARD LEVEL 1 (880×700) ----------
		var card = panelComp("P_L1", 880, 700, 36, function (c, x0, y0) {
			// A · offer (684–886)
			apOut(txt(c, "level 1 foundation", C.l1a, { size: 31, color: LIME, just: "l", x: x0 + 64, y: y0 + 96, track: 30 }), 690, 884);
			var lg = [692, 697, 700];
			for (i = 0; i < 3; i++) apOut(txt(c, "noi dung " + i, C.l1b[i], { size: 60, color: "#FFFFFF", just: "l", x: x0 + 62, y: y0 + 206 + i * 78, track: -15, em: { color: LIME, mult: 1.1 } }), lg[i], 884, 8);
			var pr = txt(c, "GIA 599K", C.price, { size: 220, color: LIME, font: PLAY, just: "r", x: x0 + 826, y: y0 + 590, track: -10 }); apOut(pr, 706, 884, 6); glow(pr, 40, 30, 0.5);
			keys(T(pr).property("ADBE Scale"), [[706, [88, 88, 100], "out"], [716, [102, 102, 100], "ease"], [723, [100, 100, 100], "hold"]]);
			apOut(txt(c, "ghi chu", C.l1c, { size: 26, color: "#8FB3B0", just: "l", x: x0 + 64, y: y0 + 648, track: 0 }), 713, 884);
			// B · lockup + URL (888–960)
			var ty = add(c, typo, "LOCKUP AI MEDIA MASTERY"); T(ty).property("ADBE Anchor Point").setValue([2163.5, 2250]); pos(ty, x0 + 440, y0 + 250); sc(ty, 15.6); ap(ty, 888, 9);
			keys(T(ty).property("ADBE Scale"), [[888, [14.6, 14.6, 100], "out"], [900, [15.6, 15.6, 100], "hold"]]);
			ap(txt(c, "by hieu magentx", C.by, { size: 30, color: "#8FB3B0", x: x0 + 440, y: y0 + 458, track: 30 }), 893);
			rectL(c, "vach lockup", { w: 120, h: 2, fill: LIME, px: x0 + 440, py: y0 + 505 }); ap(c.layer("vach lockup"), 895);
			ap(txt(c, "URL", C.site, { size: 46, color: "#FFFFFF", x: x0 + 440, y: y0 + 590, track: 5 }), 897, 8);
		});
		keys(T(card.layer("VIEN LIME (active)")).property("ADBE Opacity"), [[0, 0, "hold"], [686, 0, "ease"], [694, 100, "hold"], [800, 100, "ease"], [812, 45, "hold"], [880, 45, "out"], [884, 100, "ease"], [900, 55, "hold"]]);
		// ---------- CẢNH 3D ----------
		var c = newComp("S5_LOTRINH", W, H, 960, "1_CANH");
		var ctrl = ctrlNull(c);
		stage(c, ctrl, 600, 960, { cy: 1100, dustY0: -300, dustY1: 2900, gridH: 9000, gridY: 1400 });
		var NX = 230, NY = [1200, 1010, 820, 630];
		var ghost = add(c, gt, "bong dai tab hoi 1"); set3D(ghost, 540, 930, 0); span(ghost, 600, 618); blur(ghost, 3);
		keys(T(ghost).property("ADBE Opacity"), [[600, 0, "hold"], [601, 60, "hold"], [603, 22, "hold"], [605, 55, "lin"], [616, 0, "hold"]]);
		keys(T(ghost).property("ADBE Scale"), [[600, [100, 100, 100], "hold"], [606, [100, 100, 100], "in"], [615, [1, 420, 100], "hold"]]);
		keys(T(ghost).property("ADBE Position"), [[606, [540, 930, 0], "in"], [615, [NX, 915, 0], "hold"]]);
		var line = shp(c, "DUONG LO TRINH"); addPath(line, [[0, NY[0] + 40], [0, NY[3] - 60]], { closed: false, stroke: "#DFFFF6", sw: 3, strokeOp: 45, cap: 1, trim: 1, name: "truc" });
		set3D(line, NX, 0, 0); T(line).property("ADBE Anchor Point").setValue([0, 0]); span(line, 612, 684);
		keys(trimOf(line, 1).property("ADBE Vector Trim End"), [[612, 0, "out"], [630, 100, "hold"]]);
		keys(T(line).property("ADBE Opacity"), [[612, 100, "hold"], [668, 100, "lin"], [678, 0, "hold"]]);
		var lit = [620, 630, 640, 650];
		for (i = 0; i < 4; i++) {
			var nd = shp(c, "NUT L" + (i + 1)); addEll(nd, { w: 30, fill: "#0A1A1D", stroke: "#DFFFF6", sw: 2.5, name: "nut" }); set3D(nd, NX, NY[i], -2); span(nd, 614 + i * 3, i == 0 ? 690 : 682); glow(nd, 30, 26, 1.2);
			var fc = nd.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group");
			keys(fc.property("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color"), [[600, hex("#0A1A1D").concat([1]), "hold"], [lit[i], hex(LIME).concat([1]), "hold"]]);
			keys(fc.property("ADBE Vector Graphic - Stroke").property("ADBE Vector Stroke Color"), [[600, hex("#DFFFF6").concat([1]), "hold"], [lit[i], hex(LIME).concat([1]), "hold"]]);
			keys(T(nd).property("ADBE Scale"), [[lit[i] - 1, [100, 100, 100], "out"], [lit[i] + 3, [150, 150, 100], "ease"], [lit[i] + 10, [112, 112, 100], "hold"]]);
			var t1 = txt(c, "L" + (i + 1) + " ten", C.levels[i][0], { size: 44, color: "#FFFFFF", just: "l", x: 0, y: 0, track: -10 }); set3D(t1, NX + 56, NY[i] + 4, 0);
			var t2 = txt(c, "L" + (i + 1) + " mo ta", C.levels[i][1], { size: 29, color: "#8FB3B0", just: "l", x: 0, y: 0, track: 0 }); set3D(t2, NX + 58, NY[i] + 48, 0);
			var lb = [t1, t2];
			for (var q = 0; q < 2; q++) { span(lb[q], lit[i], 682); keys(T(lb[q]).property("ADBE Opacity"), [[lit[i], 0, "lin"], [lit[i] + 6 + q * 3, 100, "hold"], [668, 100, "lin"], [676, 0, "hold"]]); keys(T(lb[q]).property("ADBE Position"), [[lit[i], [NX + 84, NY[i] + 4 + q * 44, 0], "out"], [lit[i] + 9, [NX + 56 + q * 2, NY[i] + 4 + q * 44, 0], "hold"]]); }
		}
		// card L1 nở ra từ nút L1 (container morph có vượt đà)
		var cl = add(c, card, "CARD LEVEL 1"); set3D(cl, NX, NY[0], -8); span(cl, 680, 960);
		keys(T(cl).property("ADBE Scale"), [[680, [3, 3, 100], "out"], [692, [103, 103, 100], "ease"], [700, [100, 100, 100], "hold"], [880, [100, 100, 100], "out"], [884, [98.2, 98.2, 100], "ease"], [894, [100, 100, 100], "hold"]]);
		keys(T(cl).property("ADBE Rotate Y"), [[680, 26, "out"], [696, 5, "ease"], [800, 2.5, "hold"]]);
		keys(T(cl).property("ADBE Rotate Z"), [[680, -5, "out"], [694, 0.8, "ease"], [702, 0, "hold"]]);
		cl.motionBlur = true;
		var cam = camera(c, ctrl, 1870); span(cam, 600, 960);
		keys(CP(cam, "pos"), [[600, [560, 1130, -1820], "soft"], [656, [540, 960, -1870], "ease"], [666, [540, 950, -1870], "in"], [682, [228, 1488, -1870], "ease"], [690, [230, 1470, -1870], "soft"], [800, [236, 1462, -1850], "soft"], [880, [232, 1466, -1830], "out"], [888, [230, 1468, -1790], "soft"], [960, [226, 1470, -1760], "hold"]]);
		keys(CP(cam, "poi"), [[600, [540, 1130, 0], "soft"], [656, [540, 960, 0], "ease"], [666, [540, 950, 0], "in"], [682, [230, 1488, 0], "ease"], [690, [230, 1470, 0], "soft"], [960, [230, 1470, 0], "hold"]]);
		keys(S_(ctrl, "rung"), [[600, 1, "hold"], [666, 1, "ease"], [680, 2, "ease"], [692, 0.9, "hold"], [900, 0.9, "ease"], [960, 0.55, "hold"]]);
		keys(S_(ctrl, "khau"), [[600, 60, "hold"]]);
		c.motionBlur = true; c.shutterAngle = 180;
		// ---------- NÚT CTA (2D, khớp tuyệt đối nút Generate hồi 1) ----------
		var rp = shp(c, "gon click"); addEll(rp, { w: 100, stroke: LIME, sw: 6, name: "vong" }); pos(rp, 640, 1214); span(rp, 880, 908); glow(rp, 20, 30, 1.4);
		keys(T(rp).property("ADBE Scale"), [[880, [10, 10, 100], "out"], [906, [1250, 1250, 100], "hold"]]); keys(T(rp).property("ADBE Opacity"), [[880, 100, "out"], [904, 0, "hold"]]);
		var rp2 = shp(c, "gon click 2"); addEll(rp2, { w: 100, stroke: "#FFFFFF", sw: 2, name: "vong" }); pos(rp2, 640, 1214); span(rp2, 883, 914);
		keys(T(rp2).property("ADBE Scale"), [[883, [10, 10, 100], "out"], [912, [900, 900, 100], "hold"]]); keys(T(rp2).property("ADBE Opacity"), [[883, 70, "out"], [910, 0, "hold"]]);
		var bg2 = rectL(c, "quang nut", { w: 560, h: 150, r: 40, fill: LIME, px: 540, py: 1190 }); blur(bg2, 60); span(bg2, 800, 960);
		keys(T(bg2).property("ADBE Opacity"), [[800, 0, "ease"], [812, 26, "hold"], [880, 26, "hold"], [881, 90, "out"], [900, 34, "hold"]]);
		var btn = shp(c, "NUT GIU CHO LEVEL 1"); addRect(btn, { w: 520, h: 116, r: 22, fill: LIME, name: "than" }); pos(btn, 540, 1190); span(btn, 800, 960);
		var bt = txt(c, "chu giu cho", C.cta, { size: 46, color: "#0A0A0A", x: 540, y: 1205, track: -5 }); bt.parent = btn; span(bt, 800, 960);
		keys(T(btn).property("ADBE Scale"), [[800, [84, 84, 100], "out"], [810, [103, 103, 100], "ease"], [817, [100, 100, 100], "hold"], [880, [100, 100, 100], "out"], [882, [94, 94, 100], "out"], [888, [103.5, 103.5, 100], "ease"], [895, [100, 100, 100], "hold"]]);
		keys(T(btn).property("ADBE Opacity"), [[800, 0, "lin"], [803, 100, "hold"]]);
		keys(fillColor(btn, 1), [[800, hex(LIME).concat([1]), "hold"], [880, hex("#FFFFFF").concat([1]), "hold"], [882, hex(LIME).concat([1]), "hold"]]);
		// ---------- con trỏ "bạn": đường cong, tốc độ đổi, khựng 862–872, click DUY NHẤT ở 880 ----------
		var cu = add(c, findItem("CURSOR_BAN"), "con tro BAN"); T(cu).property("ADBE Anchor Point").setValue([22, 20]); span(cu, 806, 960);
		keys(T(cu).property("ADBE Position"), [[806, [1180, 1760], "out"], [832, [900, 1500], "soft"], [860, [742, 1338], "ease"], [872, [736, 1330], "in"], [879, [640, 1214], "hold"], [900, [640, 1214], "soft"], [960, [652, 1226], "hold"]], false);
		keys(T(cu).property("ADBE Scale"), [[879, [100, 100, 100], "out"], [881, [86, 86, 100], "ease"], [887, [100, 100, 100], "hold"]]);
		keys(T(cu).property("ADBE Opacity"), [[806, 0, "lin"], [811, 100, "hold"]]);
		log("B5 xong: " + c.numLayers + " layer");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line + " " + (e.fileName || "")); }
	app.endUndoGroup();
	done("b5");
})();
