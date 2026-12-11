// HỒI 1 · MÁY (frame 0–160 = bar 1–4). Light-mode phẳng, máy ảo đứng chết, mọi chuyển động linear / cắt cứng, đúng lưới phách (10 frame).
// Không lime, hồng chỉ cho lỗi. Vật mang phim: NÚT GENERATE ở (540,1190) cỡ 520×116 — nút CTA cuối phim đặt đúng chỗ này.
$.evalFile("G:/Duc Viet/MagentX/TEST ANIMATION/1311/AIMM_BAT-DEN_AE-test/05_SCRIPT/kit.jsx");
(function () {
	app.beginUndoGroup("BATDEN A1");
	try {
		var C = readJSON(ROOT + "05_SCRIPT/copy.json");
		var i, k, s, v;
		function maskRect(l, x0, y0, x1, y1) { var m = l.property("ADBE Mask Parade").addProperty("ADBE Mask Atom"); var sh = new Shape(); sh.vertices = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; sh.closed = true; m.property("ADBE Mask Shape").setValue(sh); return m; }
		// ---------- 4 biến thể "Ayni v0" (AI look: chính diện, đối xứng, da nhựa, mắt vô hồn) ----------
		var VAR = [
			{ bg: "#CFC6BC", skin: "#EBC8AE", hair: "#2B211C", shirt: "#44506A", eye: 20, hw: 132, hh: 150 },
			{ bg: "#BFC8D2", skin: "#E2BCA2", hair: "#3A2A22", shirt: "#6A4458", eye: 24, hw: 118, hh: 118 },
			{ bg: "#D2C9D6", skin: "#F0D3BF", hair: "#1E1A1C", shirt: "#4F5E52", eye: 17, hw: 142, hh: 176 },
			{ bg: "#C9D1C6", skin: "#DDB79C", hair: "#4A3528", shirt: "#5A5A66", eye: 21, hw: 126, hh: 136 }
		];
		var tiles = [];
		for (v = 0; v < 4; v++) {
			var tp = new File(ROOT + "02_PROJECT-AE/footage/ayni_v0_tile_" + (v + 1) + ".png");   // có footage thật thì dùng (mặt Ayni "AI look" làm từ video MagentX), không thì vẽ
			if (tp.exists) { var tcf = newComp("V0_" + (v + 1), 420, 172, 160, "2_PHAN-TU"); add(tcf, findItem(tp.name) || importFile(tp.fsName, "5_FOOTAGE"), "ayni v0 (AI look)"); tiles.push(tcf); continue; }
			var P = VAR[v], tc = newComp("V0_" + (v + 1), 420, 172, 160, "2_PHAN-TU");
			solid(tc, "nen", P.bg);
			ellL(tc, "phong sang", { w: 380, h: 250, fill: "#FFFFFF", fillOp: 30, px: 210, py: 70 });
			ellL(tc, "toc sau", { w: P.hw, h: P.hh, fill: P.hair, px: 210, py: 86 });
			ellL(tc, "vai", { w: 300, h: 150, fill: P.shirt, px: 210, py: 198 });
			rectL(tc, "co", { w: 40, h: 54, fill: P.skin, px: 210, py: 140 });
			ellL(tc, "mat", { w: 104, h: 128, fill: P.skin, px: 210, py: 82 });
			ellL(tc, "toc mai", { w: 110, h: 54, fill: P.hair, px: 210, py: 32 });
			ellL(tc, "bong nhua 1", { w: 26, h: 56, fill: "#FFFFFF", fillOp: 42, px: 184, py: 76 });
			ellL(tc, "bong nhua 2", { w: 15, h: 15, fill: "#FFFFFF", fillOp: 55, px: 233, py: 106 });
			ellL(tc, "mat trai", { w: 16, h: 9, fill: "#1A1410", px: 210 - P.eye, py: 84 });
			ellL(tc, "mat phai", { w: 16, h: 9, fill: "#1A1410", px: 210 + P.eye, py: 84 });
			rectL(tc, "mieng", { w: 22, h: 5, r: 3, fill: "#B96A6A", px: 210, py: 117 });
			tiles.push(tc);
		}
		// ---------- COMP CHÍNH ----------
		var c = newComp("A1_MAY", W, H, 160, "1_CANH");
		solid(c, "nen xam", "#EDEDED");
		var ctrl = nul(c, "CTRL");
		slider(ctrl, "tabs", 12); slider(ctrl, "type", 0); slider(ctrl, "count", 40); slider(ctrl, "credits", 24);
		function S_(n) { return ctrl.property("ADBE Effect Parade").property(n).property(1); }   // lấy lại tham chiếu mỗi lần (thêm effect mới làm tham chiếu cũ mất hiệu lực)
		rectL(c, "cua so", { w: 972, h: 1180, r: 26, fill: "#FFFFFF", stroke: "#D6D6D6", sw: 2, px: 540, py: 1130 });
		rectL(c, "dai tab", { w: 972, h: 92, r: 26, fill: "#E6E6E6", px: 540, py: 586 });
		rectL(c, "thanh cong cu", { w: 968, h: 62, fill: "#F7F7F7", px: 540, py: 638 });
		rectL(c, "vach", { w: 968, h: 2, fill: "#E2E2E2", px: 540, py: 670 });
		rectL(c, "o dia chi", { w: 700, h: 40, r: 20, fill: "#EDEDED", px: 566, py: 638 });
		txt(c, "url", C.url, { size: 22, color: GRAY, just: "l", x: 246, y: 646, track: 0 });
		var chev = shp(c, "nut lui toi");
		addPath(chev, [[8, -9], [0, 0], [8, 9]], { closed: false, stroke: "#9A9A9A", sw: 3, cap: 1, name: "lui" });
		addPath(chev, [[40, -9], [48, 0], [40, 9]], { closed: false, stroke: "#C4C4C4", sw: 3, cap: 1, name: "toi" });
		pos(chev, 92, 638);
		// tab: 1 slider "tabs" điều khiển cả dải (luật S8). Tab 1 rộng cố định có tiêu đề, các tab còn lại chia đều phần còn lại.
		var NT = 60, TX0 = 70, TW = 940, AW = 250, FAV = ["#8FA3BF", "#B4B4B4", "#9DB3A6", "#BBA6C6", "#A3A3A3"];
		var nE = 'n = thisComp.layer("CTRL").effect("tabs")(1); w = ' + (TW - AW) + ' / Math.max(1, n - 1); ';
		for (i = 0; i < NT; i++) {
			var tl = shp(c, "tab " + (i + 1));
			if (i % 3 == 0) addEll(tl, { w: 16, fill: FAV[i % 5], name: "favicon" }); else if (i % 3 == 1) addRect(tl, { w: 15, h: 15, r: 3, fill: FAV[i % 5], name: "favicon" }); else addPath(tl, [[0, -9], [9, 7], [-9, 7]], { fill: FAV[i % 5], name: "favicon" });
			addRect(tl, { w: 60, h: 52, r: 10, fill: i == 0 ? "#FFFFFF" : "#D8D8D8", name: "than" });
			var fav = gT(tl.property("ADBE Root Vectors Group").property(1));
			if (i == 0) { pos(tl, TX0 + AW / 2, 578); rectSize(tl, 2).setValue([AW - 6, 52]); fav.property("ADBE Vector Position").setValue([-AW / 2 + 26, 0]); }
			else {
				expr(T(tl).property("ADBE Position"), nE + '[' + (TX0 + AW) + ' + (' + (i - 1) + ' + 0.5) * w, 578]');
				expr(rectSize(tl, 2), nE + '[Math.max(3, w - 4), 52]');
				expr(T(tl).property("ADBE Opacity"), nE + i + ' < n ? 100 : 0');
				expr(fav.property("ADBE Vector Group Opacity"), nE + 'w > 30 ? 100 : 0');
			}
		}
		txt(c, "ten tab", C.tabTitle, { size: 22, color: "#4A4A4A", just: "l", x: TX0 + 46, y: 586, track: 0 });
		var seq = [12, 13, 14, 16, 18, 21, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60], ks = [[0, 12, "hold"]];
		for (k = 1; k < 16; k++) { ks.push([k * 10, seq[k - 1], "lin"]); ks.push([k * 10 + 3, seq[k], "hold"]); }
		keys(S_("tabs"), ks);
		// ---------- VIEW A (0–80): ô prompt ----------
		span(rectL(c, "o prompt", { w: 860, h: 340, r: 18, fill: "#FAFAFA", stroke: "#D6D6D6", sw: 2, px: 540, py: 870 }), 0, 80);
		span(txt(c, "nhan prompt", "prompt", { size: 22, color: "#A8A8A8", just: "l", x: 150, y: 744, track: 20 }), 0, 80);
		var full = C.prompt.join("\r");
		var pt = txt(c, "prompt go", full, { size: 36, color: GRAY, just: "l", x: 150, y: 816, lead: 56, track: 0 }); span(pt, 0, 80);
		expr(srcText(pt), 'n = Math.floor(thisComp.layer("CTRL").effect("type")(1)); text.sourceText.slice(0, n)');
		keys(S_("type"), [[0, 0, "hold"], [40, 0, "lin"], [67, full.length, "hold"]]);
		// ---------- VIEW B (80–160): 4 ô kết quả + pill lỗi + tường lịch sử ----------
		span(rectL(c, "o prompt 1 dong", { w: 860, h: 48, r: 24, fill: "#FAFAFA", stroke: "#D6D6D6", sw: 2, px: 540, py: 714 }), 80, 160);
		span(txt(c, "prompt 1 dong", C.promptLine, { size: 23, color: GRAY, just: "l", x: 138, y: 722, track: 0 }), 80, 160);
		var SL = [[325, 836], [755, 836], [325, 1024], [755, 1024]];
		for (s = 0; s < 4; s++) {
			var mt = rectL(c, "khuon o " + (s + 1), { w: 420, h: 172, r: 14, fill: "#FFFFFF", px: SL[s][0], py: SL[s][1] }); span(mt, 80, 160);
			for (v = 0; v < 4; v++) {
				var tlr = add(c, tiles[v], "o " + (s + 1) + " ban " + (v + 1)); pos(tlr, SL[s][0], SL[s][1]); span(tlr, 80, 160);
				var ok = []; for (k = 0; k < 8; k++) ok.push([80 + 10 * k, ((s + k) % 4 == v) ? 100 : 0, "hold"]);
				keys(T(tlr).property("ADBE Opacity"), ok); matte(tlr, mt);
			}
			var cov = rectL(c, "dang tai " + (s + 1), { w: 420, h: 172, r: 14, fill: "#E3E3E3", px: SL[s][0], py: SL[s][1] }); span(cov, 80, 160);
			var ck = [], pk = []; for (k = 0; k < 8; k++) { ck.push([80 + 10 * k, 100, "hold"]); ck.push([83 + 10 * k, 0, "hold"]); pk.push([80 + 10 * k, 0, "hold"]); pk.push([83 + 10 * k, 100, "hold"]); }
			keys(T(cov).property("ADBE Opacity"), ck);
			var pl = txt(c, "chu loi " + (s + 1), C.pills[s], { size: 27, color: "#FFFFFF", just: "l", x: 0, y: 0, track: 0 });
			var pw = pl.sourceRectAtTime(0, false).width + 40;
			var px0 = SL[s][0] - 210 + 14, py0 = SL[s][1] + 86 - 14 - 23;
			var pr = rectL(c, "pill loi " + (s + 1), { w: pw, h: 46, r: 23, fill: PINK, px: px0 + pw / 2, py: py0 }); span(pr, 80, 160);
			pos(pl, px0 + 20, py0 + 9); pl.moveBefore(pr); span(pl, 80, 160);
			keys(T(pr).property("ADBE Opacity"), pk); keys(T(pl).property("ADBE Opacity"), pk);
		}
		for (i = 0; i < 16; i++) span(rectL(c, "cho trong " + (i + 1), { w: 100, h: 41, r: 5, fill: "#F0F0F0", px: 164 + (i % 8) * 107.4, py: 1322 + Math.floor(i / 8) * 62 }), 0, 80);
		for (i = 0; i < 36; i++) {
			var th = add(c, tiles[(i * 7 + 1) % 4], "lich su " + (i + 1)); sc(th, 23.8); pos(th, 164 + (i % 8) * 107.4, 1322 + Math.floor(i / 8) * 62);
			span(th, i < 8 ? 80 : 90 + 10 * Math.floor((i - 8) / 4), 160);
		}
		// ---------- NÚT GENERATE (vật mang phim) ----------
		var btn = shp(c, "NUT GENERATE"); addRect(btn, { w: 520, h: 116, r: 22, fill: "#7DB0FF", name: "than" }); pos(btn, 540, 1190);
		var bl = txt(c, "chu generate", C.gen, { size: 46, color: "#FFFFFF", x: 560, y: 1205, track: 0 }); bl.parent = btn;
		var star = shp(c, "sao"); addPath(star, [[0, -17], [4, -4], [17, 0], [4, 4], [0, 17], [-4, 4], [-17, 0], [-4, -4]], { fill: "#FFFFFF", name: "sao" }); pos(star, 432, 1190); star.parent = btn;
		var clicks = [70, 80, 90, 100, 110, 120, 130, 140, 150], bs = [[0, [100, 100, 100], "hold"]], bc = [[0, hex("#7DB0FF").concat([1]), "hold"]];
		for (k = 0; k < clicks.length; k++) { var f = clicks[k]; bs.push([f, [100, 100, 100], "lin"]); bs.push([f + 2, [95, 95, 100], "lin"]); bs.push([f + 4, [100, 100, 100], "hold"]); bc.push([f, hex("#5E97F0").concat([1]), "hold"]); bc.push([f + 3, hex("#7DB0FF").concat([1]), "hold"]); }
		keys(T(btn).property("ADBE Scale"), bs); keys(fillColor(btn, 1), bc);
		// ---------- CHỮ: hook (cắt cứng, không animation) + bộ đếm ----------
		span(txt(c, "HOOK 1", C.t1a, { size: 90, color: INK, x: 540, y: 372 }), 0, 84);
		span(txt(c, "HOOK 2", C.t1b, { size: 90, color: INK, x: 540, y: 480, em: { color: INK, mult: 1.1 } }), 0, 84);
		span(txt(c, "dem nhan", C.count, { size: 50, color: GRAY, just: "r", x: 652, y: 436 }), 84, 160);
		var cn = txt(c, "dem so", "47", { size: 176, color: INK, font: PLAY, just: "l", x: 676, y: 462, track: 0 }); span(cn, 84, 160);
		expr(srcText(cn), 'Math.floor(thisComp.layer("CTRL").effect("count")(1))');
		var cks = []; for (k = 0; k < 8; k++) cks.push([80 + 10 * k, 40 + k, "hold"]); keys(S_("count"), cks);
		span(txt(c, "credits nhan", C.credits, { size: 28, color: GRAY, just: "r", x: 318, y: 532, track: 10 }), 84, 160);
		span(rectL(c, "credits nen", { w: 420, h: 10, r: 5, fill: "#D2D2D2", px: 548, py: 522 }), 84, 160);
		var cb = shp(c, "credits thanh"); addRect(cb, { w: 420, h: 10, r: 5, fill: "#8A8A8A", name: "thanh" }); pos(cb, 548, 522); span(cb, 84, 160);
		var crE = 'cr = thisComp.layer("CTRL").effect("credits")(1); ';
		expr(rectSize(cb, 1), crE + '[420 * cr / 100, 10]');
		expr(cb.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property("ADBE Vector Shape - Rect").property("ADBE Vector Rect Position"), crE + '[-(420 - 420 * cr / 100) / 2, 0]');
		expr(fillColor(cb, 1), crE + 'cr <= 6 ? [0.973, 0.251, 0.533, 1] : [0.54, 0.54, 0.54, 1]');
		var cp = txt(c, "credits so", "3%", { size: 28, color: GRAY, just: "l", x: 776, y: 532, track: 0 }); span(cp, 84, 160);
		expr(srcText(cp), 'Math.round(thisComp.layer("CTRL").effect("credits")(1)) + "%"');
		var crk = []; for (k = 0; k < 8; k++) crk.push([80 + 10 * k, 24 - 3 * k, "hold"]); keys(S_("credits"), crk);
		// ---------- CON TRỎ hệ thống: đi đường thẳng, linear, giật ----------
		var cur = shp(c, "con tro"); addPath(cur, [[0, 0], [0, 36], [9, 27], [16, 42], [23, 39], [16, 25], [28, 25]], { fill: "#111111", stroke: "#FFFFFF", sw: 3, join: 1, name: "mui ten" });
		var cps = [[0, [850, 1470], "lin"], [18, [330, 880], "hold"], [56, [330, 880], "lin"], [66, [640, 1222], "hold"]];
		var jit = [[4, 3], [-3, 2], [2, -3], [-4, -2], [3, 3], [-2, 4], [4, -2], [-3, -3], [2, 2]];
		for (k = 0; k < clicks.length; k++) cps.push([clicks[k] - 1, [640 + jit[k][0], 1222 + jit[k][1]], "hold"]);
		keys(T(cur).property("ADBE Position"), cps);
		// ---------- GLITCH đỉnh hỗn loạn (150–159): 3 dải lệch ngang ----------
		var bands = [[700, 790, 46, -30], [980, 1040, -64, 40], [1150, 1230, 28, -52]];
		for (k = 0; k < 3; k++) {
			var a = adj(c, "glitch dai " + (k + 1)); span(a, 150, 158); maskRect(a, 0, bands[k][0], 1080, bands[k][1]);
			var tf = fx(a, "ADBE Geometry2", null);
			keys(tf.property("Position"), [[150, [540 + bands[k][2], 960], "hold"], [153, [540 + bands[k][3], 960], "hold"], [156, [540, 960], "hold"]]);
		}
		log("A1 xong: " + c.numLayers + " layer");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	app.endUndoGroup();
	done("a1");
})();
