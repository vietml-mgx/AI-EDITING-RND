// c1_gen.jsx — v03 · bar 3–4 (frame 80–160) "lần generate thứ 47": tông HỔ PHÁCH trên nền tối như phần vấn đề của ref 2 (0–5,6 s).
// Mặt đồng hồ + kim: mỗi cú click (mỗi phách = 10 frame) kim nhảy 1 nấc, số tăng 1, credit tụt. Cuối bar kim quay cuồng rồi TẮT ĐÈN ở 160.
// Tất cả UI nằm trong 1 comp phẳng (V3_GEN_UI) → đặt nghiêng trong sân khấu 3D có máy quay + DOF (V3_GEN).
$.evalFile("G:/Duc Viet/MagentX/TEST ANIMATION/1311/AIMM_BAT-DEN_AE-test/05_SCRIPT/v03/kit3.jsx");
(function () {
	app.beginUndoGroup("V3 GEN");
	try {
		var C = readJSON(ROOT + "05_SCRIPT/copy.json"), i;
		var CL = [90, 100, 110, 120, 130, 140, 150];                 // frame click (đúng phách)
		var CX = 540, CY = 900, R = 400, BX = 540, BY = 1452;        // tâm đồng hồ, nút generate
		var SINCE = "f = timeToFrames(time); cl = [" + CL.join(",") + "]; d = 999; for (i = 0; i < cl.length; i++) if (f >= cl[i]) d = f - cl[i];";   // d = số frame từ cú click gần nhất

		// ===== UI phẳng =====
		var u = newComp("V3_GEN_UI", W, H, 960, "2_PHAN-TU");
		var uc = nul(u, "CTRL"); slider(uc, "am", 100); slider(uc, "den", 100); slider(uc, "dem", 40); slider(uc, "credit", 24);
		var kd = [[80, 40, "h"]], kc = [[80, 24, "h"]];
		for (i = 0; i < CL.length; i++) { kd.push([CL[i], 41 + i, "h"]); kc.push([CL[i], 24 - 3 * i, "x"]); kc.push([CL[i] + 7, 21 - 3 * i, "h"]); }
		K(S_(uc, "dem"), kd); K(S_(uc, "credit"), kc);
		var D = dial3(u, uc, CX, CY, R, 80, 160);
		// kim: mỗi click nhảy 1 nấc (bung ngay frame click, hãm 8 frame, rồi vẫn nhích tiếp tới click sau); 150–159 quay cuồng, tăng tốc vào cú tắt đèn
		var hk = [[80, -20, "l"]], ang = -14, step = 360 / 7;
		for (i = 0; i < CL.length; i++) {
			if (i < CL.length - 1) { hk.push([CL[i], ang, "x"]); hk.push([CL[i] + 8, ang + step - 3, "l"]); ang += step; }
			else { hk.push([CL[i], ang, "a"]); hk.push([159, ang + 900, "h"]); }
		}
		K(R_(D.hand), hk);
		// loé mặt đồng hồ theo click
		var fl = ellL(u, "loe mat dong ho", { w: R * 2 - 12, fill: "#FFD23C", px: CX, py: CY }); span(fl, 80, 160); expr(O_(fl), SINCE + " 13 * Math.exp(-d * 0.5)"); fl.moveAfter(D.rim);
		// chữ trong đồng hồ
		var lab = txt(u, "nhan dem", C.count, { size: 46, color: "#FFE7B5", x: CX, y: CY - 128, track: 10 }); span(lab, 80, 160); typeIn(lab, 82, 9, { by: "char", dy: 8, blur: 6 });
		var num = txt(u, "SO DEM", "40", { size: 248, color: "#FFF6DE", x: CX, y: CY + 118, track: -30 }); span(num, 80, 160);
		expr(srcText(num), '"" + Math.round(thisComp.layer("CTRL").effect("dem")(1))');
		expr(P_(num), SINCE + " value + [0, -30 * Math.exp(-d * 0.75)]"); expr(S_c(num), SINCE + " k = 1 + 0.085 * Math.exp(-d * 0.6); [value[0] * k, value[1] * k]");
		var nb = blur(num, 0); expr(nb.property("Blurriness"), SINCE + " 16 * Math.exp(-d * 0.95)"); txtGlow(num, null, 46, 0.55);
		// thanh credit
		var trk = rectL(u, "credit ray", { w: 280, h: 6, r: 3, fill: "#FFFFFF", fillOp: 16, px: CX, py: CY + 196 }); span(trk, 80, 160);
		var bar = shp(u, "credit con lai"); addRect(bar, { w: 280, h: 6, r: 3, fill: AMBER, name: "thanh" }); pos(bar, CX - 140, CY + 196); span(bar, 80, 160);
		var bsz = bar.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property("ADBE Vector Shape - Rect");
		expr(bsz.property("ADBE Vector Rect Size"), 'w = 280 * thisComp.layer("CTRL").effect("credit")(1) / 100; [w, 6]'); expr(bsz.property("ADBE Vector Rect Position"), 'w = 280 * thisComp.layer("CTRL").effect("credit")(1) / 100; [w / 2, 0]'); glow(bar, 20, 18, 1.2);
		var ct = txt(u, "credit so", "credits 24%", { size: 28, color: "#FFDFA0", x: CX, y: CY + 246, track: 30 }); span(ct, 80, 160);
		expr(srcText(ct), '"' + C.credits + ' " + Math.round(thisComp.layer("CTRL").effect("credit")(1)) + "%"'); expr(O_(ct), SINCE + ' c = thisComp.layer("CTRL").effect("credit")(1); c <= 6 ? 55 + 45 * Math.cos(d * 1.6) : 80');
		// nút generate: viền hổ phách, mỗi click co lại + loé nền
		var bf = rectL(u, "nut generate (nen)", { w: 400, h: 104, r: 52, fill: AMBER, px: BX, py: BY }); span(bf, 80, 160); expr(O_(bf), SINCE + " 12 + 30 * Math.exp(-d * 0.6)");
		var bo = rectL(u, "nut generate (vien)", { w: 400, h: 104, r: 52, stroke: AMBER, sw: 2.5, px: BX, py: BY }); span(bo, 80, 160); glow(bo, 20, 22, 1.1);
		var bt = txt(u, "nut generate (chu)", "+  " + C.gen, { size: 40, color: "#FFF3D6", x: BX, y: BY + 13, track: 10 }); span(bt, 80, 160);
		var bn = nul(u, "NUT (null)"); pos(bn, BX, BY); bf.parent = bn; bo.parent = bn; bt.parent = bn; presses(bn, CL, 0.945, 1.025);
		K(O_(bn), [[80, 100, "h"]]);
		for (i = 0; i < CL.length; i++) ripple3(u, BX, BY, CL[i], AMBER, 560 + i * 30, 13);
		// con trỏ: thả lỏng ra xa rồi GIẬT về bấm (tới nơi ở tốc độ cao nhất), càng về cuối càng cuống
		var cur = cursor3(u, "CON TRO may"), P0 = [BX + 46, BY + 20], pts = [[80, [BX + 250, BY + 330], "o"], [88, [P0[0] + 8, P0[1] + 16], "a"]];
		for (i = 0; i < CL.length; i++) {
			var amp = 26 + i * 7, sgn = (i % 2 ? -1 : 1);
			pts.push([CL[i], [P0[0], P0[1]], "s"]);
			if (i < CL.length - 1) pts.push([CL[i] + 6, [P0[0] + sgn * amp * 0.7, P0[1] + amp], "a"]);
		}
		pts.push([156, [P0[0] + 30, P0[1] + 44], "a"]); pts.push([160, [P0[0] + 300, P0[1] + 380], "h"]);
		cursorPath(cur, pts); presses(cur, CL, 0.80, 1.05); span(cur, 80, 160);

		// ===== sân khấu 3D =====
		var c = newComp("V3_GEN", W, H, 960, "1_CANH"), ctrl = ctrl3(c);
		stage3(c, ctrl, 80, 160, { cx: 540, cy: 960 });
		K(S_(ctrl, "am"), [[80, 100, "h"]]);
		K(S_(ctrl, "den"), [[80, 100, "h"], [150, 100, "l"], [152, 118, "h"], [154, 84, "h"], [156, 124, "h"], [158, 60, "h"], [159, 0, "h"]]);   // chập chờn rồi tắt
		K(S_(ctrl, "khau"), [[80, 46, "h"]]); K(S_(ctrl, "rung"), [[80, 0.6, "h"], [148, 0.6, "l"], [158, 2.4, "h"]]); K(S_(ctrl, "focusZ"), [[80, 0, "h"]]);
		var ul = add(c, u, "UI HO PHACH (phang, dat nghieng)"); set3D(ul, 540, 960, 0, -7, 10, -1.5); span(ul, 80, 160); ul.motionBlur = true;
		glow(ul, 62, 60, 0.55);
		// tắt đèn kiểu màn hình CRT: sập theo chiều dọc 3 frame cuối
		K(S_c(ul), [[80, [100, 100, 100], "h"], [156, [100, 100, 100], "a"], [159, [112, 1.5, 100], "h"]]); K(O_(ul), [[80, 100, "h"], [158, 100, "l"], [160, 0, "h"]]);
		var cam = cam3(c, ctrl);
		// máy: 1 đường đẩy tới liền mạch (key 'c' = đi qua, không dừng), cong nhẹ; 150–158 dồn tốc vào cú tắt đèn
		K(CP(cam, "pos"), [[80, [430, 1040, -2060], "c"], [118, [500, 1000, -1960], "c"], [150, [585, 950, -1865], "a"], [159, [560, 930, -1640], "h"]], { arc: true });
		K(CP(cam, "poi"), [[80, [540, 950, 0], "c"], [120, [540, 955, 0], "c"], [159, [540, 940, 0], "h"]]);
		// mỗi click máy giật nhẹ về trước rồi nhả (đỉnh ở frame click)
		var pe = CP(cam, "pos").expression; expr(CP(cam, "pos"), SINCE + " kick = 22 * Math.exp(-d * 0.5);\n" + pe.replace("value + a + b", "value + a + b + [0, 0, kick]"));
		c.motionBlur = true; c.shutterAngle = 180;
		log("V3_GEN xong: UI " + u.numLayers + " layer, canh " + c.numLayers + " layer");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line + " " + (e.fileName || "")); }
	app.endUndoGroup();
	done("c1");
})();
