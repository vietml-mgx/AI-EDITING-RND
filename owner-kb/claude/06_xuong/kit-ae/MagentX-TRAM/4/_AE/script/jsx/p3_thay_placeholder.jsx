// Việt 15/11: thay 13 ô placeholder bằng footage gen trên Higgsfield (dự án Cinema Studio "TRAM 4 · thay placeholder")
// Thay NGUỒN ngay trong các precomp "THE …" (không dựng lại P2/P3) → P3_FINAL + các comp tách lớp (· UI …) tự cập nhật.
// startTime = frame xuất hiện cũ − t0 mới (giây nguồn lúc ô hiện ra); scale = phủ kín ô (cover); bản xấu GIỮ hiệu ứng vỡ ô / mờ của AE (Việt chọn).
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
(function () {
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/4/_AE/TRAM4.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; var GEN = "G:/Duc Viet/MagentX/TRAM/4/_AE/footage/gen/";
		function imp(f) { return findItem(f) || importFile(GEN + f, "0_FOOTAGE gen"); }
		// [precomp, file, frame xuất hiện (giờ precomp), t0 mới (s), là ảnh tĩnh?]
		var MAP = [
			["THE A1 the clip", "o01_A1_seedance-chua-dep_vuong.mp4", 67, 0.3],
			["THE A2 dep clip", "o02_A2_dep_ngang.mp4", 329, 0.3],
			["THE A2 xau clip", "o03_A2_xau_ngang.mp4", 338, 0.3],
			["THE m3 polaroid 1 anh", "o04_anh-input_sheet-mat.png", 0, 0, true],
			["THE m3 polaroid 2 anh", "o05_polaroid-video_kem_vuong.mp4", 37, 0.3],
			["THE m3 canh clip 0", "o06_mat1_cafe.mp4", 102, 0.2],
			["THE m3 canh clip 1", "o07_mat2_pho.mp4", 111, 0.2],
			["THE m3 canh clip 2", "o08_mat3_thuvien.mp4", 118, 0.2],
			["THE m3 o ket qua 0", "o09_input-net_seedance.mp4", 127, 1.3],
			["THE m3 o ket qua 1", "o10_input-mo_seedance.mp4", 145, 1.8],
			["THE m3 anh input 0", "o04_anh-input_sheet-mat.png", 0, 0, true],
			["THE m3 anh input 1", "o04_anh-input_sheet-mat.png", 0, 0, true],
			["THE m3 clip mau 0", "o11_seedance-3-canh_4s.mp4", 14, 0],
			["THE m3 clip mau 1", "o12_omni-thoai-tieng-viet.mp4", 127, 0.3],
			["THE m3 clip mau 2", "o13_kling-xoay-nguoi.mp4", 219, 0.3]
		];
		for (var i = 0; i < MAP.length; i++) {
			var m = MAP[i], pc = findItem(m[0]); if (!pc) { log("THIEU " + m[0]); continue; }
			var l = null; for (var j = 1; j <= pc.numLayers; j++) if (pc.layer(j).name == "clip") l = pc.layer(j);
			var it = imp(m[1]); l.replaceSource(it, false); l.audioEnabled = false; l.stretch = 100;
			if (m[4]) { l.startTime = 0; l.inPoint = 0; l.outPoint = pc.duration; }
			else { l.startTime = F(m[2]) - m[3]; l.inPoint = Math.max(0, l.startTime); l.outPoint = Math.min(pc.duration, l.startTime + it.duration); }
			var s = Math.max(pc.width / it.width, pc.height / it.height) * 100; sc(l, s); pos(l, pc.width / 2, pc.height / 2);
			var ef = [], ep = l.property("ADBE Effect Parade"); for (var k = 1; k <= ep.numProperties; k++) ef.push(ep.property(k).name);
			log(m[0] + " ← " + m[1] + " · st " + (l.startTime * 30).toFixed(1) + "f · het " + ((l.startTime + it.duration) * 30).toFixed(0) + "f / comp " + (pc.duration * 30).toFixed(0) + " · sc " + s.toFixed(1) + " · fx " + ef.join(","));
		}
		// bỏ đổi màu giả "khác mặt" ở 3 thẻ cảnh (giờ mặt khác thật) + gỡ nhãn "clip mẫu (thay sau)"
		var nh = 0, nhue = 0;
		for (i = 1; i <= app.project.numItems; i++) {
			var c = app.project.item(i); if (!(c instanceof CompItem)) continue;
			for (j = 1; j <= c.numLayers; j++) {
				var y = c.layer(j);
				if (/^m3 canh clip \d · clip$/.test(y.name)) { var e2 = y.property("ADBE Effect Parade"); for (k = e2.numProperties; k >= 1; k--) if (e2.property(k).matchName == "ADBE HUE SATURATION") { e2.property(k).remove(); nhue++; } }
				if (/^nhan clip \d$/.test(y.name) && c.name.indexOf("P3M_MG4") == 0 && y.enabled) { y.enabled = false; nh++; }
			}
		}
		log("bo hue " + nhue + " · tat nhan 'clip mau' " + nh);
		app.project.save();
		var fin = findItem("P3_FINAL"), OUT = "C:/Users/ceomg/viet-work/tram4/lan10/qc/"; new Folder(OUT).create();
		var SH = [80, 110, 345, 372, 478, 505, 560, 580, 600, 640, 665, 900, 975, 1010, 1060, 1110, 1170, 1200];
		for (i = 0; i < SH.length; i++) fin.saveFrameToPng(F(SH[i]) + 0.001, new File(OUT + "f" + SH[i] + ".png"));
		log("ok thay placeholder");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("thaypl");
})();
