// PANEL cho đoạn QUY TRÌNH 4 BƯỚC (320–480), THƯ VIỆN (480–520), NGƯỜI CẦM CỌ (520–600).
// Mỗi panel bước có layer "TAY" = điểm tay cầm chuột trong toạ độ panel; con trỏ "bạn" ở cảnh 3D bám theo bằng toComp → thao tác kéo/rê luôn khớp phối cảnh.
// Toàn bộ thao tác là KÉO / RÊ / CHỈNH, không có cú click nào (luật 4 của brief).
$.evalFile("G:/Duc Viet/MagentX/TEST ANIMATION/1311/AIMM_BAT-DEN_AE-test/05_SCRIPT/kit.jsx");
(function () {
	app.beginUndoGroup("BATDEN B3a");
	try {
		var C = readJSON(ROOT + "05_SCRIPT/copy.json"), i, j;
		function ap(l, f, d) { keys(T(l).property("ADBE Opacity"), [[0, 0, "hold"], [f, 0, "lin"], [f + (d || 6), 100, "hold"]]); return l; }
		function label(c, x0, y0, s) { txt(c, "nhan buoc", s, { size: 31, color: LIME, just: "l", x: x0 + 36, y: y0 + 62, track: 30 }); rectL(c, "vach", { w: 368, h: 1.5, fill: "#FFFFFF", fillOp: 10, px: x0 + 220, py: y0 + 84 }); }
		function active(comp, f0) { keys(T(comp.layer("VIEN LIME (active)")).property("ADBE Opacity"), [[0, 0, "hold"], [f0 + 6, 0, "ease"], [f0 + 12, 100, "hold"], [f0 + 33, 100, "ease"], [f0 + 39, 0, "hold"]]); }
		var TAYP = 'thisComp.layer("TAY").transform.position';
		// ===== 01 BRIEF (320) =====
		var p1 = panelComp("P_STEP1", 440, 600, 26, function (c, x0, y0) {
			label(c, x0, y0, C.steps[0][0]);
			var lg = [8, 13, 16];
			for (j = 0; j < 3; j++) {
				ap(txt(c, "nhan " + j, C.brief[j][0], { size: 20, color: "#8FB3B0", just: "l", x: x0 + 36, y: y0 + 124 + j * 84, track: 20 }), 320 + lg[j]);
				ap(txt(c, "gia tri " + j, C.brief[j][1], { size: 25, color: "#FFFFFF", just: "l", x: x0 + 36, y: y0 + 158 + j * 84, track: -10 }), 320 + lg[j] + 2, 7);
				rectL(c, "gach " + j, { w: 368, h: 1, fill: "#FFFFFF", fillOp: 9, px: x0 + 220, py: y0 + 174 + j * 84 });
			}
			var fx0 = x0 + 220, fy0 = y0 + 474;
			rectL(c, "khung 9:16", { w: 112, h: 198, r: 10, stroke: "#FFFFFF", sw: 1.5, strokeOp: 40, fill: "#061214", px: fx0, py: fy0 });
			rectL(c, "1/3 doc a", { w: 1, h: 198, fill: "#FFFFFF", fillOp: 14, px: fx0 - 18.6, py: fy0 }); rectL(c, "1/3 doc b", { w: 1, h: 198, fill: "#FFFFFF", fillOp: 14, px: fx0 + 18.6, py: fy0 });
			rectL(c, "1/3 ngang a", { w: 112, h: 1, fill: "#FFFFFF", fillOp: 14, px: fx0, py: fy0 - 33 }); rectL(c, "1/3 ngang b", { w: 112, h: 1, fill: "#FFFFFF", fillOp: 14, px: fx0, py: fy0 + 33 });
			var tay = nul(c, "TAY"); keys(T(tay).property("ADBE Position"), [[320, [x0 + 400, y0 + 660], "out"], [333, [fx0, fy0], "hold"], [338, [fx0, fy0], "soft"], [350, [fx0 - 30, fy0 + 20], "hold"]], false);
			var dot = ellL(c, "nhan vat (keo bo cuc)", { w: 34, stroke: LIME, sw: 3, fill: LIME, fillOp: 28, px: fx0, py: fy0 }); glow(dot, 30, 16, 0.9);
			expr(T(dot).property("ADBE Position"), 'time * 24 < 333 ? [' + fx0 + ', ' + fy0 + '] : ' + TAYP);
		});
		active(p1, 320);
		// ===== 02 VISUAL (360) =====
		var p2 = panelComp("P_STEP2", 440, 600, 26, function (c, x0, y0) {
			label(c, x0, y0, C.steps[1][0]);
			rectL(c, "o character", { w: 368, h: 62, r: 14, stroke: "#FFFFFF", sw: 1.5, strokeOp: 16, fill: "#081618", px: x0 + 220, py: y0 + 136 });
			var sheet = shp(c, "character sheet 3 panel"); for (j = 0; j < 3; j++) addRect(sheet, { w: 22, h: 36, r: 4, x: j * 27, fill: "#CFE8E4", fillOp: 70, name: "o " + j });
			keys(T(sheet).property("ADBE Position"), [[360, [x0 + 560, y0 + 136], "hold"], [364, [x0 + 560, y0 + 136], "out"], [373, [x0 + 62, y0 + 136], "hold"]]);
			ap(txt(c, "character da khoa", C.visual[0], { size: 22, color: "#FFFFFF", just: "l", x: x0 + 158, y: y0 + 144, track: 0 }), 372);
			var tick = shp(c, "dau khoa"); addPath(tick, [[-9, 0], [-2, 7], [10, -8]], { closed: false, stroke: LIME, sw: 4, cap: 1, join: 1, name: "tick" }); pos(tick, x0 + 380, y0 + 136); ap(tick, 374, 3);
			var sx = x0 + 220, sy = y0 + 332;
			ellL(c, "vong san", { w: 250, stroke: "#FFFFFF", sw: 1.5, strokeOp: 12, px: sx, py: sy });
			var cam = shp(c, "icon may"); addRect(cam, { w: 46, h: 30, r: 7, fill: "#CFE8E4", fillOp: 75, name: "than" }); addPath(cam, [[-12, -15], [12, -15], [7, -30], [-7, -30]], { fill: "#CFE8E4", fillOp: 75, name: "ong kinh" }); pos(cam, sx, sy + 150);
			var tay = nul(c, "TAY"); keys(T(tay).property("ADBE Position"), [[360, [x0 + 420, y0 + 660], "out"], [371, [sx - 96, sy + 118], "hold"], [375, [sx - 96, sy + 118], "soft"], [387, [sx + 92, sy - 104], "hold"]], false);
			var ray = shp(c, "tia sang"); addRect(ray, { w: 46, h: 100, x: 0, y: -50, fill: "#FFE3BF", fillOp: 26, name: "tia" }); pos(ray, sx, sy);
			expr(T(ray).property("ADBE Rotate Z"), 'p = thisComp.layer("den").transform.position - transform.position; radiansToDegrees(Math.atan2(p[0], -p[1]))');
			expr(T(ray).property("ADBE Scale"), 'p = thisComp.layer("den").transform.position - transform.position; [100, length(p)]');
			ellL(c, "nhan vat", { w: 32, fill: "#FFFFFF", fillOp: 85, px: sx, py: sy });
			var lamp = ellL(c, "den", { w: 34, fill: "#FFE3BF", stroke: LIME, sw: 3, px: sx - 96, py: sy + 118 }); glow(lamp, 30, 22, 1.2);
			expr(T(lamp).property("ADBE Position"), 'time * 24 < 371 ? [' + (sx - 96) + ', ' + (sy + 118) + '] : ' + TAYP);
			ap(txt(c, "key light", C.visual[1], { size: 21, color: "#DFFFF6", just: "l", x: x0 + 36, y: y0 + 540, track: 0 }), 388);
			ap(txt(c, "lens", C.visual[2], { size: 21, color: "#8FB3B0", just: "l", x: x0 + 36, y: y0 + 572, track: 0 }), 391);
		});
		active(p2, 360);
		// ===== 03 MOTION (400) =====
		var p3 = panelComp("P_STEP3", 440, 600, 26, function (c, x0, y0) {
			label(c, x0, y0, C.steps[2][0]);
			rectL(c, "mini map", { w: 368, h: 340, r: 16, fill: "#071416", stroke: "#FFFFFF", sw: 1.5, strokeOp: 12, px: x0 + 220, py: y0 + 284 });
			for (j = 1; j < 4; j++) { rectL(c, "luoi d" + j, { w: 1, h: 340, fill: "#FFFFFF", fillOp: 6, px: x0 + 36 + j * 92, py: y0 + 284 }); rectL(c, "luoi n" + j, { w: 368, h: 1, fill: "#FFFFFF", fillOp: 6, px: x0 + 220, py: y0 + 114 + j * 85 }); }
			ellL(c, "nhan vat", { w: 30, fill: "#FFFFFF", fillOp: 85, px: x0 + 250, py: y0 + 250 });
			var P = [[x0 + 80, y0 + 410], [x0 + 138, y0 + 352], [x0 + 196, y0 + 384], [x0 + 286, y0 + 340], [x0 + 356, y0 + 226]];
			var pa = shp(c, "duong di cua may (ve tay, co y run)");
			addPath(pa, P, { closed: false, stroke: LIME, sw: 4.5, cap: 1, join: 1, trim: 1, name: "net ve", tin: [[0, 0], [-22, 16], [-20, -18], [-34, 12], [-14, 40]], tout: [[18, -26], [24, -14], [26, 20], [30, -16], [0, 0]] });
			pos(pa, 0, 0); T(pa).property("ADBE Anchor Point").setValue([0, 0]); glow(pa, 30, 14, 0.8);
			keys(trimOf(pa, 1).property("ADBE Vector Trim End"), [[400, 0, "hold"], [408, 0, "soft"], [414, 44, "ease"], [417, 48, "soft"], [424, 100, "hold"]]);
			var tay = nul(c, "TAY"); keys(T(tay).property("ADBE Position"), [[400, [x0 + 420, y0 + 660], "out"], [407, P[0], "hold"], [408, P[0], "soft"], [411, P[1], "lin"], [414, P[2], "ease"], [417, [P[2][0] + 10, P[2][1] - 4], "soft"], [421, P[3], "lin"], [424, P[4], "hold"]], false);
			ap(txt(c, "camera cam tay", C.motion, { size: 22, color: "#DFFFF6", just: "l", x: x0 + 36, y: y0 + 520, track: 0 }), 424);
		});
		active(p3, 400);
		// ===== 04 FINAL (440) =====
		var p4 = panelComp("P_STEP4", 440, 600, 26, function (c, x0, y0) {
			label(c, x0, y0, C.steps[3][0]);
			var wx = x0 + 126, wy = y0 + 214;
			ellL(c, "banh xe mau", { w: 156, stroke: "#FFFFFF", sw: 2, strokeOp: 30, fill: "#081618", px: wx, py: wy });
			var hues = ["#D9A05B", "#5BD9A6", "#5B9CD9"]; for (j = 0; j < 3; j++) ellL(c, "mau " + j, { w: 14, fill: hues[j], px: wx + 70 * Math.cos(j * 2.094 - 1.2), py: wy + 70 * Math.sin(j * 2.094 - 1.2) });
			var tay = nul(c, "TAY"); keys(T(tay).property("ADBE Position"), [[440, [x0 + 420, y0 + 660], "out"], [447, [wx, wy], "hold"], [450, [wx, wy], "soft"], [457, [wx + 24, wy - 16], "hold"]], false);
			var puck = ellL(c, "puck mau", { w: 24, stroke: LIME, sw: 3.5, px: wx, py: wy }); expr(T(puck).property("ADBE Position"), 'time * 24 < 447 ? [' + wx + ', ' + wy + '] : ' + TAYP);
			txt(c, "mau", C.final[0], { size: 20, color: "#8FB3B0", x: wx, y: wy + 112, track: 20 });
			for (j = 0; j < 15; j++) { var b = rectL(c, "song am " + j, { w: 6, h: 100, r: 3, fill: "#DFFFF6", fillOp: 80, px: x0 + 250 + j * 11, py: wy }); expr(T(b).property("ADBE Scale"), 'seedRandom(' + (j + 2) + ', true); h = random(18, 100); g = ease(time * 24, ' + (456 + j * 0.5) + ', ' + (464 + j * 0.5) + ', 4, h); [100, g * (0.78 + 0.22 * Math.sin(time * 9 + ' + j + '))]'); }
			txt(c, "am thanh", C.final[1], { size: 20, color: "#8FB3B0", x: x0 + 327, y: wy + 112, track: 20 });
			var bw = [84, 120, 62, 90], bx = x0 + 36, cols = ["#0F4A45", "#12645A", "#0F4A45", "#17786A"];
			for (j = 0; j < 4; j++) { rectL(c, "clip " + j, { w: bw[j], h: 34, r: 8, fill: cols[j], px: bx + bw[j] / 2, py: y0 + 410 }); bx += bw[j] + 4; }
			var ct = nul(c, "CTRL4"); slider(ct, "export", 0);
			keys(ct.property("ADBE Effect Parade").property("export").property(1), [[440, 0, "hold"], [452, 0, "lin"], [456, 18, "lin"], [461, 22, "lin"], [466, 61, "lin"], [471, 64, "lin"], [478, 100, "hold"]]);
			rectL(c, "export nen", { w: 368, h: 10, r: 5, fill: "#FFFFFF", fillOp: 12, px: x0 + 220, py: y0 + 500 });
			var eb = shp(c, "export thanh"); addRect(eb, { w: 368, h: 10, r: 5, fill: LIME, name: "thanh" }); pos(eb, x0 + 220, y0 + 500); glow(eb, 30, 12, 0.8);
			var exE = 'e = thisComp.layer("CTRL4").effect("export")(1); ';
			expr(rectSize(eb, 1), exE + '[Math.max(0.1, 368 * e / 100), 10]');
			expr(eb.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property("ADBE Vector Shape - Rect").property("ADBE Vector Rect Position"), exE + '[-(368 - 368 * e / 100) / 2, 0]');
			var et = txt(c, "export so", "export 100%", { size: 22, color: "#DFFFF6", just: "l", x: x0 + 36, y: y0 + 548, track: 0 });
			expr(srcText(et), '"' + C.final[2] + ' " + Math.round(thisComp.layer("CTRL4").effect("export")(1)) + "%"');
		});
		active(p4, 440);
		// ===== khung quanh preview =====
		panelComp("P_PVFRAME", 620, 1096, 34, function (c, x0, y0) { rectL(c, "ho", { w: 572, h: 1048, r: 26, fill: "#010607", px: x0 + 310, py: y0 + 548 }); });
		// ===== THƯ VIỆN: 6 mẫu "shot" vẽ tay (270×480) → lưới 5×7, ô giữa để trống cho card v4 đáp vào =====
		function shot(k) {
			var fp = new File(ROOT + "02_PROJECT-AE/footage/tile_" + (k < 9 ? "0" : "") + (k + 1) + ".mp4");   // clip thật cắt từ video MagentX
			if (fp.exists) { var tf = newComp("TILE_" + k, 270, 480, 960, "2_PHAN-TU"); var lf = add(tf, findItem(fp.name) || importFile(fp.fsName, "5_FOOTAGE"), "clip"); lf.startTime = F(478); var mf = rectL(tf, "bo goc", { w: 270, h: 480, r: 22, fill: "#FFFFFF", px: 135, py: 240 }); matte(lf, mf); return tf; }
			var c = newComp("SHOT_" + k, 270, 480, 960, "2_PHAN-TU"), s;
			if (k == 0) { s = solid(c, "troi", "#1B2A4A"); fx(s, "ADBE Ramp", { "Start of Ramp": [135, 0], "Start Color": hex("#18243F"), "End of Ramp": [135, 330], "End Color": hex("#E79A52") }); var sun = ellL(c, "mat troi", { w: 92, fill: "#FFE1A8", px: 135, py: 300 }); expr(T(sun).property("ADBE Position"), '[135, 306 - time * 2.2]'); glow(sun, 40, 30, 1); rectL(c, "dat", { w: 270, h: 170, fill: "#0B0D14", px: 135, py: 400 }); }
			if (k == 1) { solid(c, "nen", "#0A1214"); ellL(c, "rim than", { w: 230, h: 260, fill: "#9FE8D8", px: 141, py: 432 }); ellL(c, "than", { w: 230, h: 260, fill: "#101C1E", px: 135, py: 436 }); ellL(c, "rim dau", { w: 96, h: 120, fill: "#9FE8D8", px: 140, py: 222 }); var hd = ellL(c, "dau", { w: 96, h: 120, fill: "#16262A", px: 135, py: 224 }); expr(T(hd).property("ADBE Position"), '[135 + Math.sin(time * 1.1) * 2, 224]'); }
			if (k == 2) { solid(c, "nen", "#0D0D10"); var sp = ellL(c, "spot", { w: 240, h: 300, fill: "#FFE3BF", fillOp: 26, px: 135, py: 220 }); blur(sp, 40); var pr = rectL(c, "san pham", { w: 86, h: 150, r: 18, fill: "#C9A27A", px: 135, py: 250 }); expr(T(pr).property("ADBE Rotate Z"), 'Math.sin(time * 0.9) * 5'); rectL(c, "bong sang", { w: 10, h: 110, r: 5, fill: "#FFFFFF", fillOp: 55, px: 112, py: 248 }); ellL(c, "bong do", { w: 150, h: 26, fill: "#000000", fillOp: 60, px: 135, py: 346 }); }
			if (k == 3) { s = solid(c, "troi", "#274A5E"); fx(s, "ADBE Ramp", { "Start of Ramp": [135, 0], "Start Color": hex("#9CC7D4"), "End of Ramp": [135, 480], "End Color": hex("#16303C") }); var m; m = shp(c, "nui xa"); addPath(m, [[-20, 330], [70, 190], [150, 280], [220, 170], [300, 330]], { fill: "#3D6B7C", name: "n" }); m = shp(c, "nui giua"); addPath(m, [[-20, 400], [90, 260], [170, 340], [250, 250], [300, 400]], { fill: "#234857", name: "n" }); m = shp(c, "nui gan"); addPath(m, [[-20, 480], [-20, 380], [80, 330], [190, 400], [300, 350], [300, 480]], { fill: "#0E2029", name: "n" }); var fog = rectL(c, "suong", { w: 400, h: 60, fill: "#FFFFFF", fillOp: 20, px: 135, py: 330 }); blur(fog, 30); expr(T(fog).property("ADBE Position"), '[135 + Math.sin(time * 0.5) * 20, 330]'); }
			if (k == 4) { solid(c, "dem", "#070B12"); var bx = [30, 84, 140, 196, 246], bh = [250, 330, 210, 290, 240]; for (var q = 0; q < 5; q++) { rectL(c, "toa " + q, { w: 46, h: bh[q], fill: "#101A26", px: bx[q], py: 480 - bh[q] / 2 }); var wv = rectL(c, "cua so " + q, { w: 8, h: 8, fill: q % 2 ? "#FFD08A" : "#7FE3D0", px: bx[q] - 8 + (q % 3) * 8, py: 480 - bh[q] + 40 + q * 14 }); expr(T(wv).property("ADBE Opacity"), '55 + 45 * Math.sin(time * ' + (2 + q) + ')'); } var gl = ellL(c, "quang", { w: 300, h: 120, fill: "#2FB8A8", fillOp: 30, px: 135, py: 470 }); blur(gl, 40); }
			if (k == 5) { solid(c, "nen", "#120C08"); for (var r = 0; r < 4; r++) ellL(c, "vong " + r, { w: 220 - r * 52, stroke: ["#E0A25C", "#B87938", "#FFD9A0", "#7A4B22"][r], sw: 6 - r, px: 135, py: 240 }); var pup = ellL(c, "tam", { w: 44, fill: "#050302", px: 135, py: 240 }); expr(T(pup).property("ADBE Scale"), 's = 100 + 8 * Math.sin(time * 1.6); [s, s]'); ellL(c, "dom sang", { w: 14, fill: "#FFFFFF", fillOp: 80, px: 150, py: 226 }); }
			var t = newComp("TILE_" + k, 270, 480, 960, "2_PHAN-TU"); var l = add(t, c, "shot"); var mk = rectL(t, "bo goc", { w: 270, h: 480, r: 22, fill: "#FFFFFF", px: 135, py: 240 }); matte(l, mk); return t;
		}
		var NTL = (new File(ROOT + "02_PROJECT-AE/footage/tile_12.mp4")).exists ? 12 : 6, TL = []; for (i = 0; i < NTL; i++) TL.push(shot(i));
		var GW = 5 * 300 - 30, GH = 7 * 510 - 30, g = newComp("P_GRID", GW, GH, 960, "2_PHAN-TU");
		for (i = 0; i < 35; i++) {
			var col = i % 5, row = Math.floor(i / 5); if (col == 2 && row == 3) continue;
			var tl = add(g, TL[(i * 5 + row * 3) % NTL], "o " + row + "-" + col); pos(tl, 135 + col * 300, 240 + row * 510);
		}
		var slot = rectL(g, "o trong (cho card v4)", { w: 270, h: 480, r: 22, stroke: LIME, sw: 3, dash: [14, 12], px: GW / 2, py: GH / 2 }); span(slot, 0, 497);
		// ===== NGƯỜI CẦM CỌ: card Hiếu (chân dung vẽ tay, key light từ phải–sau) + card UNDERSTONE =====
		var ha = newComp("HIEU_ANH", 580, 360, 960, "2_PHAN-TU");
		var hb = solid(ha, "nen", "#0A1A1D"); fx(hb, "ADBE Ramp", { "Start of Ramp": [580, 0], "Start Color": hex("#1D4A4C"), "End of Ramp": [80, 360], "End Color": hex("#040B0C") });
		var hg = ellL(ha, "quang sau", { w: 420, h: 420, fill: "#FFE3BF", fillOp: 16, px: 470, py: 60 }); blur(hg, 90);
		ellL(ha, "rim vai", { w: 460, h: 330, fill: "#FFE9CF", px: 300, py: 404 }); ellL(ha, "vai", { w: 460, h: 330, fill: "#0E1B1E", px: 290, py: 410 });
		rectL(ha, "co", { w: 62, h: 70, fill: "#1A2A2D", px: 290, py: 238 });
		ellL(ha, "rim dau", { w: 150, h: 186, fill: "#FFE9CF", px: 298, py: 150 }); ellL(ha, "dau", { w: 150, h: 186, fill: "#1E3034", px: 290, py: 153 });
		ellL(ha, "toc", { w: 160, h: 96, fill: "#0A1213", px: 288, py: 84 });
		rectL(ha, "kinh", { w: 104, h: 5, r: 2, fill: "#0A1213", px: 280, py: 150 }); ellL(ha, "trong kinh trai", { w: 42, h: 34, stroke: "#0A1213", sw: 4, px: 258, py: 152 }); ellL(ha, "trong kinh phai", { w: 42, h: 34, stroke: "#0A1213", sw: 4, px: 308, py: 152 });
		var hf = new File(ROOT + "02_PROJECT-AE/footage/hieu_card.jpg");   // ảnh thật anh Hiếu (Việt chọn 13/11)
		if (hf.exists) { ha = newComp("HIEU_ANH", 580, 360, 960, "2_PHAN-TU"); var hl = add(ha, findItem(hf.name) || importFile(hf.fsName, "5_FOOTAGE"), "anh Hieu"); sc(hl, 50); }
		panelComp("P_HIEU", 640, 560, 30, function (c, x0, y0) {
			var im = add(c, ha, "chan dung"); pos(im, x0 + 320, y0 + 210); var mk = rectL(c, "bo goc anh", { w: 580, h: 360, r: 20, fill: "#FFFFFF", px: x0 + 320, py: y0 + 210 }); matte(im, mk);
			txt(c, "ten", C.hieu, { size: 80, color: "#FFFFFF", font: PLAY, just: "l", x: x0 + 44, y: y0 + 484, track: 0 });
			txt(c, "vai tro", C.hieuRole, { size: 23, color: "#8FB3B0", just: "l", x: x0 + 46, y: y0 + 526, track: 10 });
		});
		panelComp("P_UND", 700, 150, 24, function (c, x0, y0) {
			rectL(c, "still", { w: 104, h: 104, r: 14, fill: "#140E0A", px: x0 + 75, py: y0 + 75 }); var st = ellL(c, "da", { w: 54, h: 46, fill: "#8A6A4A", px: x0 + 75, py: y0 + 82 }); ellL(c, "rim da", { w: 54, h: 8, fill: "#FFD9A0", px: x0 + 78, py: y0 + 62 });
			txt(c, "und 1", C.und1, { size: 25, color: "#FFFFFF", just: "l", x: x0 + 148, y: y0 + 66, track: -5, em: { color: "#FFFFFF", mult: 1.15 } });
			txt(c, "und 2", C.und2, { size: 21, color: "#8FB3B0", just: "l", x: x0 + 148, y: y0 + 106, track: 0 });
		});
		log("B3a xong");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line + " " + (e.fileName || "")); }
	app.endUndoGroup();
	done("b3a");
})();
