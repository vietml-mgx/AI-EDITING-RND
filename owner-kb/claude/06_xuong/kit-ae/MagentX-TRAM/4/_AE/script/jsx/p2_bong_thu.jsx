// TRAM 4 · thử 4 mức đổ bóng cho chữ + UI trên P2_AROLL (Việt: "đổ shadow nhẹ, mờ tinh tế cho ui và chữ, ko dc đậm quá, làm sheet ảnh cho t xem r duyệt đã")
// Chỉnh mọi hiệu ứng Drop Shadow trong comp theo từng mức → lưu khung PNG → trả lại mức đang dùng (không lưu project).
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
(function () {
	var OUT = "C:/Users/ceomg/viet-work/tram4/bong/";
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/4/_AE/TRAM4.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		var c = findItem("P2_AROLL"); new Folder(OUT).create();
		// [tên, chữ {op %, dist, soft}, UI {op %, dist, soft}]
		var V = [["0_dang-dung", null, null],
			["1_rat-nhe", { o: 28, d: 3, s: 34 }, { o: 12, d: 10, s: 60 }],
			["2_nhe", { o: 38, d: 5, s: 44 }, { o: 18, d: 16, s: 80 }],
			["3_vua", { o: 48, d: 7, s: 54 }, { o: 25, d: 22, s: 100 }]];
		var FR = [112, 343, 755, 1368, 1600];
		function setAll(t, u) {
			for (var i = 1; i <= c.numLayers; i++) {
				var l = c.layer(i), fxp = l.property("ADBE Effect Parade"); if (!fxp) continue;
				for (var j = 1; j <= fxp.numProperties; j++) {
					var e = fxp.property(j); if (e.matchName != "ADBE Drop Shadow") continue;
					var isT = l instanceof TextLayer, p = isT ? t : u; if (!p) continue;
					if (isT && /chu|ten|nhan|phu|tieu de|dong /.test(l.name) && l.name.indexOf("nho") < 0 && l.name.indexOf("to") < 0) p = u;   // chữ nằm trong thẻ UI dùng mức UI
					e.property("Opacity").setValue(p.o * 2.55); e.property("Distance").setValue(p.d); e.property("Softness").setValue(p.s); e.property("Direction").setValue(180); e.property("Shadow Color").setValue(hex("#06191A"));
				}
			}
		}
		// lưu mức đang dùng để trả lại
		var keep = [];
		for (var i = 1; i <= c.numLayers; i++) { var fx0 = c.layer(i).property("ADBE Effect Parade"); if (!fx0) continue; for (var j = 1; j <= fx0.numProperties; j++) { var e0 = fx0.property(j); if (e0.matchName == "ADBE Drop Shadow") keep.push([e0, e0.property("Opacity").value, e0.property("Distance").value, e0.property("Softness").value, e0.property("Direction").value, e0.property("Shadow Color").value]); } }
		c.resolutionFactor = [1, 1];
		for (var v = 0; v < V.length; v++) {
			if (V[v][1]) setAll(V[v][1], V[v][2]);
			for (var k = 0; k < FR.length; k++) c.saveFrameToPng(F(FR[k]) + 0.001, new File(OUT + V[v][0] + "_f" + FR[k] + ".png"));
			if (V[v][1]) for (var q = 0; q < keep.length; q++) { var kp = keep[q]; kp[0].property("Opacity").setValue(kp[1]); kp[0].property("Distance").setValue(kp[2]); kp[0].property("Softness").setValue(kp[3]); kp[0].property("Direction").setValue(kp[4]); kp[0].property("Shadow Color").setValue(kp[5]); }
		}
		log("ok " + V.length + " muc x " + FR.length + " khung, " + keep.length + " drop shadow");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("bong");
})();
