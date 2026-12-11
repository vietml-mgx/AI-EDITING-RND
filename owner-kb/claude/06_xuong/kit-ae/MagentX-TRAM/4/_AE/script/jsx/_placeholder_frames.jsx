// lưu frame P3_FINAL (lần 9) tại các thẻ đang dùng clip placeholder (tram_ai_draft480_A / tram_ai_hd1080_B) → tờ "cần thay footage gì"
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
(function () {
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/4/_AE/TRAM4.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; var c = findItem("P3_FINAL"), OUT = "C:/Users/ceomg/viet-work/tram4/lan9/placeholder/"; new Folder(OUT).create();
		var SH = [118, 368, 505, 580, 660, 970, 1060, 1170];
		for (var i = 0; i < SH.length; i++) c.saveFrameToPng(F(SH[i]) + 0.001, new File(OUT + "f" + SH[i] + ".png"));
		log("ok " + SH.length);
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("phf");
})();
