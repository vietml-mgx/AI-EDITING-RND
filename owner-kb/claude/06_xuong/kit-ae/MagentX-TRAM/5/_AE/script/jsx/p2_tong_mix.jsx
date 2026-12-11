// TRAM 5 · PHASE 2 · COMP TỔNG "P2_TR_MIX" — Việt (15/11 ~23h40): "linh hoạt cả 3 loại xen kẽ đi" (A thẻ biến hình · B lướt nhanh · C pixel hoá).
// Phân bổ theo nghĩa từng điểm cắt, không 2 điểm liền nhau trùng kiểu. Chung: T1 mở vòng tròn nở (drop 7,97 s), T1→MG1 & MG2→T2 zoom xuyên.
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5_p2.jsx");
function rrShape(w, h, r, cx, cy) {
	var x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2, k = 0.5523 * r, s = new Shape();
	s.vertices = [[x0 + r, y0], [x1 - r, y0], [x1, y0 + r], [x1, y1 - r], [x1 - r, y1], [x0 + r, y1], [x0, y1 - r], [x0, y0 + r]];
	s.inTangents = [[-k, 0], [0, 0], [0, -k], [0, 0], [k, 0], [0, 0], [0, k], [0, 0]];
	s.outTangents = [[0, 0], [k, 0], [0, 0], [0, k], [0, 0], [-k, 0], [0, 0], [0, -k]]; s.closed = true; return s;
}
(function () {
	try {
		var pf = new File(R5 + "_AE/TRAM5.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; W = 1080; H = 1920;
		cleanComps(/^P2_TR_MIX$/);
		var P1 = findItem("P1v3_AROLL"), ORD = ["T1", "MG1", "MG2", "T2", "MG3", "MG4", "MG5"];
		C = newComp("P2_TR_MIX", W, H, D5, "13_P2 TONG"); C.motionBlur = true; C.shutterAngle = 150; C.shutterPhase = -75;
		var base = add(C, P1, "P1 A-roll"); base.audioEnabled = false; var M = {}, i;
		for (i = 0; i < ORD.length; i++) { var l = add(C, findItem("P2_" + ORD[i]), "MG " + ORD[i]); l.startTime = F(SEG[ORD[i]][0]); l.audioEnabled = false; l.motionBlur = true; M[ORD[i]] = l; }
		// ---- chung ----
		var ir = ellL(C, "T1 iris matte", { w: 100, fill: "#FFFFFF", px: 540, py: 1085 }); K(S_c(ir), [[SEG.T1[0] - 1, s3(1), "x"], [SEG.T1[0] + 9, s3(2700), "h"]]); /* 16/11 lỗi 7:29: khoá đầu ở frame TRƯỚC drop, đặt đúng frame drop thì scale 1 % → lộ 1 frame cắt thô */ ir.inPoint = F(SEG.T1[0]); ir.outPoint = F(SEG.T1[1]); M.T1.setTrackMatte(ir, TrackMatteType.ALPHA); ir.enabled = false;
		var irr = ellL(C, "T1 iris vien", { w: 100, stroke: GR, sw: 3, px: 540, py: 1085 }); K(S_c(irr), [[SEG.T1[0] - 1, s3(1), "x"], [SEG.T1[0] + 9, s3(2700), "h"]]); expr(O_(irr), "var f = time * 30 - " + (SEG.T1[0] - 1) + "; 100 * Math.max(0, 1 - f / 10)"); irr.inPoint = F(SEG.T1[0]); irr.outPoint = F(SEG.T1[0] + 11); fx(irr, "ADBE Glo2", { "Glow Threshold": 30, "Glow Radius": 30, "Glow Intensity": 1.2, "Composite Original": 1 }); irr.moveBefore(M.T1);
		var bk0 = C.layers.addSolid([0, 0, 0], "T1 nen den", W, H, 1); bk0.inPoint = F(SEG.T1[0]); bk0.outPoint = F(SEG.T1[0] + 11); bk0.moveAfter(M.T1); // che cắt thô quanh iris lúc nở
		function zoomThru(kOut, kIn, ax, ay, s1) { var fc = SEG[kOut][1], lo = M[kOut], li = M[kIn]; T(lo).property("ADBE Anchor Point").setValue([ax, ay]); pos(lo, ax, ay); K(S_c(lo), [[fc - 8, s3(100), "a"], [fc, s3(s1), "h"]]); lo.outPoint = F(fc); K(S_c(li), [[fc, s3(132), "x"], [fc + 10, s3(100), "h"]]); }
		zoomThru("T1", "MG1", 540, 1085, 190); zoomThru("MG2", "T2", 540, 1790, 220);
		// ---- A · thẻ biến hình ----
		function inCard(key) { var fc = SEG[key][0], mg = M[key];
			var af = add(C, P1, "TR " + key + " · A giu cuoi"); af.audioEnabled = false; af.timeRemapEnabled = true; af.property("ADBE Time Remapping").expression = "Math.min(time, " + F(fc - 1) + ")"; af.inPoint = F(fc); af.outPoint = F(fc + 11); af.moveBefore(base); K(S_c(af), [[fc, s3(100), "x"], [fc + 11, s3(94), "h"]]);
			var dm = solid(C, "TR " + key + " · toi A", "#06191A"); K(O_(dm), [[fc, 0, "l"], [fc + 6, 45, "h"]]); dm.inPoint = F(fc); dm.outPoint = F(fc + 11); dm.moveBefore(af);
			var mt = rectL(C, "TR " + key + " · the matte", { w: 1080, h: 1920, r: 0, fill: "#FFFFFF", px: 540, py: 960 }), rs = mt.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property("ADBE Vector Shape - Rect");
			K(rs.property("ADBE Vector Rect Size"), [[fc, [150, 210], "x"], [fc + 11, [1080, 1920], "h"]]); K(rs.property("ADBE Vector Rect Roundness"), [[fc, 40, "x"], [fc + 11, 0, "h"]]); K(P_(mt), [[fc, [540, 1480], "x"], [fc + 11, [540, 960], "h"]]);
			mt.inPoint = F(fc); mt.outPoint = F(SEG[key][1] + P2PAD); mg.setTrackMatte(mt, TrackMatteType.ALPHA); mt.enabled = false;
			var rim = rectL(C, "TR " + key + " · the vien", { w: 1080, h: 1920, r: 0, stroke: "#FFFFFF", sw: 4, px: 540, py: 960 }), rs2 = rim.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property("ADBE Vector Shape - Rect");
			K(rs2.property("ADBE Vector Rect Size"), [[fc, [150, 210], "x"], [fc + 11, [1080, 1920], "h"]]); K(rs2.property("ADBE Vector Rect Roundness"), [[fc, 40, "x"], [fc + 11, 0, "h"]]); K(P_(rim), [[fc, [540, 1480], "x"], [fc + 11, [540, 960], "h"]]);
			K(O_(rim), [[fc, 100, "l"], [fc + 10, 0, "h"]]); rim.inPoint = F(fc); rim.outPoint = F(fc + 11); rim.moveBefore(mg); }
		function outCard(key) { var fc = SEG[key][1], mg = M[key];
			var mk = mg.property("ADBE Mask Parade").addProperty("ADBE Mask Atom"); mk.name = "the ra"; var mp = mk.property("ADBE Mask Shape"); mp.setValueAtTime(F(fc - 10), rrShape(1080, 1920, 1, 540, 960)); mp.setValueAtTime(F(fc - 4), rrShape(1080, 1920, 110, 540, 960));
			fx(mg, "ADBE Drop Shadow", { "Opacity": 0.45 * 255, "Distance": 26, "Softness": 90, "Shadow Color": hex("#06191A"), "Direction": 180 });
			K(S_c(mg), [[fc - 10, s3(100), "a"], [fc, s3(40), "h"]]); K(P_(mg), [[fc - 10, [540, 960], "a"], [fc, [540, -620], "h"]]); mg.outPoint = F(fc);
			var ac = add(C, P1, "TR " + key + " · A vao (giu)"); ac.audioEnabled = false; ac.timeRemapEnabled = true; ac.property("ADBE Time Remapping").expression = "Math.max(time, " + F(fc) + ")"; ac.inPoint = F(fc - 10); ac.outPoint = F(fc);
			K(S_c(ac), [[fc - 10, s3(108), "x"], [fc, s3(100), "h"]]); ac.moveAfter(mg); }
		// ---- B · lướt nhanh (2 khung liền mép, 10 f, nhanh nhất đúng frame cắt) ----
		var TERM = {};
		function qx(a) { return "var p = Math.min(1, Math.max(0, (time * 30 - " + a + ") / 10)), q = 0.5 - 0.5 * Math.cos(Math.PI * p); "; }
		function inWhip(key, d) { var fc = SEG[key][0], a0 = fc - 5;
			var ao = add(C, P1, "TR " + key + " · A ra"); ao.audioEnabled = false; ao.timeRemapEnabled = true; ao.property("ADBE Time Remapping").expression = "Math.min(time, " + F(fc - 1) + ")"; ao.inPoint = F(a0); ao.outPoint = F(fc + 5);
			expr(P_(ao), qx(a0) + "value - [" + d[0] + " * q * 1080, " + d[1] + " * q * 1920]"); ao.moveBefore(base); ao.motionBlur = true;
			var hold = add(C, M[key].source, "TR " + key + " · MG giu dau"); hold.audioEnabled = false; hold.startTime = F(a0); hold.timeRemapEnabled = true; hold.property("ADBE Time Remapping").expression = "0"; hold.inPoint = F(a0); hold.outPoint = F(fc);
			expr(P_(hold), qx(a0) + "value + [" + d[0] + " * (1 - q) * 1080, " + d[1] + " * (1 - q) * 1920]"); hold.moveBefore(M[key]); hold.motionBlur = true;
			TERM[key] = (TERM[key] || "") + qx(a0) + "if (time * 30 < " + (fc + 5) + ") o = [o[0] + " + d[0] + " * (1 - q) * 1080, o[1] + " + d[1] + " * (1 - q) * 1920]; "; }
		function outWhip(key, e) { var fc = SEG[key][1], b0 = fc - 5;
			TERM[key] = (TERM[key] || "") + qx(b0) + "o = [o[0] + " + e[0] + " * q * 1080, o[1] + " + e[1] + " * q * 1920]; "; M[key].outPoint = F(fc + 5);
			var ai = add(C, P1, "TR " + key + " · A vao"); ai.audioEnabled = false; ai.timeRemapEnabled = true; ai.property("ADBE Time Remapping").expression = "Math.max(time, " + F(fc) + ")"; ai.inPoint = F(b0); ai.outPoint = F(fc + 5);
			expr(P_(ai), qx(b0) + "value - [" + e[0] + " * (1 - q) * 1080, " + e[1] + " * (1 - q) * 1920]"); ai.moveBefore(M[key]); ai.motionBlur = true; }
		// ---- C · pixel hoá (lớp chỉnh trên cùng: khối to dần tới frame cắt rồi nhỏ dần) ----
		function pixelCut(fc) {
			var ad = C.layers.addSolid([0, 0, 0], "TR px " + fc, W, H, 1); ad.adjustmentLayer = true; ad.inPoint = F(fc - 7); ad.outPoint = F(fc + 8);
			var mo = ad.property("ADBE Effect Parade").addProperty("ADBE Mosaic"); mo.property("Sharp Colors").setValue(1);
			var hb = "var d = Math.abs(time * 30 - " + fc + "); Math.round(12 * Math.pow(360 / 12, Math.min(1, d / 7)))";
			mo.property("Horizontal Blocks").expression = hb; mo.property("Vertical Blocks").expression = "var d = Math.abs(time * 30 - " + fc + "); Math.round(12 * Math.pow(360 / 12, Math.min(1, d / 7)) * 1920 / 1080)";
			var gl = ad.property("ADBE Effect Parade").addProperty("ADBE Glo2"); gl.property("Glow Threshold").setValue(60); gl.property("Glow Radius").setValue(30); gl.property("Glow Intensity").expression = "var d = Math.abs(time * 30 - " + fc + "); 0.6 * Math.max(0, 1 - d / 4)";
			ad.moveToBeginning(); return ad; }
		function outPx(key) { M[key].outPoint = F(SEG[key][1]); pixelCut(SEG[key][1]); }
		function inPx(key) { pixelCut(SEG[key][0]); }
		// ---- phân bổ xen kẽ ----
		outPx("MG1");                // 17,53 History → A-roll ("gen hoài không ra")
		inCard("MG2");               // 18,40 → đơn thuốc (thẻ mở ra thành app)
		outPx("T2");                 // 25,03 ô soạn → A-roll
		inWhip("MG3", [0, 1]);       // 27,47 → ống ngắm (lia máy từ dưới lên)
		outCard("MG3");              // 34,90 ống ngắm co thành thẻ bay lên
		inPx("MG4");                 // 38,80 → 2 output (AI render)
		outWhip("MG4", [-1, 0]);     // 43,00 → A-roll "khác hẳn nhau" (lướt sang trái)
		inCard("MG5");               // 44,27 → anh Hiếu (thẻ mở)
		outWhip("MG5", [0, -1]);     // 47,07 → CTA (lướt lên)
		for (var key in TERM) expr(P_(M[key]), "var o = [0, 0]; " + TERM[key] + "value + o");
		app.project.save(); log("P2_TR_MIX: " + C.numLayers + " layer");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("p2mix");
})();
