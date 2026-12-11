// Việt 15/11 (lần 11): MG4 — Kling gen lại góc máy sáng tạo hơn (K1 xoắn ốc từ trên xuống), Seedance nâng 1080p từ bản draft
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
(function () {
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/4/_AE/TRAM4.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; var GEN = "G:/Duc Viet/MagentX/TRAM/4/_AE/footage/gen/";
		function imp(f) { return findItem(f) || importFile(GEN + f, "0_FOOTAGE gen"); }
		// [precomp, file, frame xuất hiện, t0 (s), stretch %]
		var MAP = [["THE m3 clip mau 0", "o11b_seedance-3-canh_4s_1080.mp4", 14, 0, 100], ["THE m3 clip mau 2", "o13b_kling-xoan-oc_1080.mp4", 219, 0.4, 103]];
		if ($.global.OMNI_FILE) MAP.push(["THE m3 clip mau 1", $.global.OMNI_FILE, 127, 0.3, 100]);
		for (var i = 0; i < MAP.length; i++) {
			var m = MAP[i], pc = findItem(m[0]), l = null; for (var j = 1; j <= pc.numLayers; j++) if (pc.layer(j).name == "clip") l = pc.layer(j);
			var it = imp(m[1]); l.replaceSource(it, false); l.audioEnabled = false; l.stretch = m[4];
			l.startTime = F(m[2]) - m[3] * m[4] / 100; l.inPoint = Math.max(0, l.startTime); l.outPoint = Math.min(pc.duration, l.startTime + it.duration * m[4] / 100);
			var s = Math.max(pc.width / it.width, pc.height / it.height) * 100; sc(l, s); pos(l, pc.width / 2, pc.height / 2);
			log(m[0] + " ← " + m[1] + " · st " + (l.startTime * 30).toFixed(1) + "f · het " + ((l.startTime + it.duration * m[4] / 100) * 30).toFixed(0) + "f / comp " + (pc.duration * 30).toFixed(0) + " · sc " + s.toFixed(1));
		}
		app.project.save();
		var fin = findItem("P3_FINAL"), OUT = "C:/Users/ceomg/viet-work/tram4/lan11/qc/"; new Folder(OUT).create();
		var SH = [900, 940, 975, 1010, 1060, 1095, 1110, 1130, 1150, 1170, 1190, 1210];
		for (i = 0; i < SH.length; i++) fin.saveFrameToPng(F(SH[i]) + 0.001, new File(OUT + "f" + SH[i] + ".png"));
		log("ok mg4 lan11");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("mg4l11");
})();
