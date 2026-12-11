// TRAM 5 · PHASE 2 · COMP TỔNG "P2_TONG" = P1v3_AROLL (A-roll chữ + UI đã chốt) + 7 đoạn MG.
// Chuyển cảnh: A-roll → MG = chữ X MagentX phóng to (như Phase 1) · MG → A-roll = đẩy lên (10 f, nhanh nhất ở giữa) · MG → MG = zoom xuyên · T1 mở = vòng tròn nở đúng drop 7,97 s.
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5_p2.jsx");
(function () {
	try {
		var pf = new File(R5 + "_AE/TRAM5.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; W = 1080; H = 1920;
		cleanComps(/^P2_TONG$/);
		var P1 = findItem("P1v3_AROLL"); C = newComp("P2_TONG", W, H, D5, "13_P2 TONG"); C.motionBlur = true; C.shutterAngle = 120; C.shutterPhase = -60;
		var base = add(C, P1, "P1 A-roll"); base.audioEnabled = false;
		var M = {}, ORD = ["T1", "MG1", "MG2", "T2", "MG3", "MG4", "MG5"];
		for (var i = 0; i < ORD.length; i++) { var it = findItem("P2_" + ORD[i]); var l = add(C, it, "MG " + ORD[i]); l.startTime = F(SEG[ORD[i]][0]); l.audioEnabled = false; l.motionBlur = true; M[ORD[i]] = l; }
		function xShape(nm, fill, strokeCol) { var xl = shp(C, nm); for (var a = 0; a < XPOLY.length; a++) addPath(xl, XPOLY[a], fill ? { closed: true, fill: fill, name: "manh " + a } : { closed: true, stroke: strokeCol, sw: 5, join: 1, name: "manh " + a }); T(xl).property("ADBE Anchor Point").setValue([200, 220]); return xl; }
		function xMotion(xl, f0, f1) { var p = "var f = time * 30, p = Math.min(1, Math.max(0, (f - " + f0 + ") / " + (f1 - f0) + ")); var q = 1 - Math.pow(1 - p, 3); "; expr(P_(xl), p + "[-350 + 890 * q, 1100 - 140 * q]"); expr(S_c(xl), p + "var s = 22 * Math.pow(1800 / 22, p * p * (3 - 2 * p)); [s, s]"); expr(R_(xl), p + "-25 + 25 * q"); xl.inPoint = F(f0); xl.outPoint = F(f1); }
		// A-roll → MG (chữ X): trước cắt trong X là khung ĐẦU của MG (giữ), sau cắt ngoài X là khung CUỐI của A-roll (giữ)
		function xIn(key) {
			var fc = SEG[key][0], f0 = fc - 7, f1 = fc + 8, mg = M[key];
			var xm = xShape("XW " + key + " · X matte", "#FFFFFF"); xMotion(xm, f0, f1);
			var nF = add(C, mg.source, "XW " + key + " · MG giu dau"); nF.audioEnabled = false; nF.startTime = F(f0); nF.timeRemapEnabled = true; nF.property("ADBE Time Remapping").expression = "0"; nF.inPoint = F(f0); nF.outPoint = F(fc); nF.setTrackMatte(xm, TrackMatteType.ALPHA);
			var aF = add(C, P1, "XW " + key + " · A giu cuoi"); aF.audioEnabled = false; aF.timeRemapEnabled = true; aF.property("ADBE Time Remapping").expression = "" + F(fc - 1); aF.inPoint = F(fc); aF.outPoint = F(f1); aF.setTrackMatte(xm, TrackMatteType.ALPHA_INVERTED);
			var rim = xShape("XW " + key + " · vien mint", null, GR); xMotion(rim, f0, f1);
			for (var a = 1; a <= XPOLY.length; a++) { try { rim.property("ADBE Root Vectors Group").property(a).property("ADBE Vectors Group").property("ADBE Vector Graphic - Stroke").property("ADBE Vector Stroke Width").expression = "5 * 100 / Math.max(1, transform.scale[0])"; } catch (e7) { } }
			fx(rim, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 24, "Glow Intensity": 1.1, "Composite Original": 1 }); expr(O_(rim), "var f = time * 30; 100 * Math.min(1, Math.max(0, (" + f1 + " - 3 - f) / 4))");
			nF.moveBefore(mg); aF.moveBefore(nF); rim.moveBefore(aF); xm.moveBefore(rim); xm.enabled = false;
			nF.motionBlur = false; aF.motionBlur = false; xm.motionBlur = false;
		}
		// MG → A-roll (đẩy lên): MG trượt lên, A-roll (bản sao) trồi từ dưới, liền mép
		function pushOut(key) {
			var fc = SEG[key][1], a = fc - 5, b = fc + 5, mg = M[key];
			K(P_(mg), [[a, [540, 960], "e"], [b, [540, -960], "h"]]); mg.outPoint = F(b);
			var inc = add(C, P1, "PUSH " + key + " · A vao"); inc.audioEnabled = false; inc.inPoint = F(a); inc.outPoint = F(b); K(P_(inc), [[a, [540, 2880], "e"], [b, [540, 960], "h"]]); inc.moveBefore(mg); inc.motionBlur = true;
		}
		// MG → MG (zoom xuyên qua điểm (ax, ay))
		function zoomThru(kOut, kIn, ax, ay, s1) {
			var fc = SEG[kOut][1], lo = M[kOut], li = M[kIn];
			T(lo).property("ADBE Anchor Point").setValue([ax, ay]); pos(lo, ax, ay);
			K(S_c(lo), [[fc - 8, s3(100), "a"], [fc, s3(s1 || 180), "h"]]); lo.outPoint = F(fc);
			K(S_c(li), [[fc, s3(132), "x"], [fc + 10, s3(100), "h"]]);
		}
		// T1 mở: vòng tròn nở từ chỗ thẻ tròn (540, 1085)
		var ir = ellL(C, "T1 iris matte", { w: 100, fill: "#FFFFFF", px: 540, py: 1085 }); K(S_c(ir), [[SEG.T1[0], s3(1), "x"], [SEG.T1[0] + 10, s3(2700), "h"]]); ir.inPoint = F(SEG.T1[0]); ir.outPoint = F(SEG.T1[1]);
		ir.moveBefore(M.T1); M.T1.moveBefore(ir); M.T1.setTrackMatte(ir, TrackMatteType.ALPHA); ir.enabled = false;
		var irr = ellL(C, "T1 iris vien", { w: 100, stroke: GR, sw: 3, px: 540, py: 1085 }); K(S_c(irr), [[SEG.T1[0], s3(1), "x"], [SEG.T1[0] + 10, s3(2700), "h"]]); expr(O_(irr), "var f = time * 30 - " + SEG.T1[0] + "; 100 * Math.max(0, 1 - f / 10)"); irr.inPoint = F(SEG.T1[0]); irr.outPoint = F(SEG.T1[0] + 11); fx(irr, "ADBE Glo2", { "Glow Threshold": 30, "Glow Radius": 30, "Glow Intensity": 1.2, "Composite Original": 1 }); irr.moveBefore(M.T1);
		// thứ tự xử lý
		zoomThru("T1", "MG1", 540, 1085, 190);
		pushOut("MG1");
		xIn("MG2"); zoomThru("MG2", "T2", 540, 1790, 220);
		pushOut("T2");
		xIn("MG3"); pushOut("MG3");
		xIn("MG4"); pushOut("MG4");
		xIn("MG5"); pushOut("MG5");
		app.project.save(); log("P2_TONG: " + C.numLayers + " layer");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("p2tong");
})();
