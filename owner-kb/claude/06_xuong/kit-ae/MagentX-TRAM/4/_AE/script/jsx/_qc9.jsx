// soát nhanh P3_FINAL lần 9: đoạn A5 + chữ glow các đoạn A-roll khác (full res)
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
(function () {
	try {
		FPS = 30; var c = findItem("P3_FINAL"), OUT = "C:/Users/ceomg/viet-work/tram4/lan9/full_qc/"; new Folder(OUT).create();
		var SH = [40, 100, 340, 440, 700, 745, 870, 1222, 1268, 1300, 1306, 1316, 1350, 1370, 1378, 1384, 1540, 1600];
		for (var i = 0; i < SH.length; i++) c.saveFrameToPng(F(SH[i]) + 0.001, new File(OUT + "f" + SH[i] + ".png"));
		log("ok qc9 " + SH.length);
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("qc9");
})();
