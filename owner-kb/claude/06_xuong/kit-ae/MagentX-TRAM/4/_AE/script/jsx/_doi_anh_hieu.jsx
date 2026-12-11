// Việt 15/11: "ảnh anh hiếu ở thẻ mg cuối thay bằng ảnh này, nhớ zoom rõ mặt và căn giữa mặt, lấy từ ngực lên"
// → thay nguồn lớp "anh" trong comp "P3M avatar Hieu" (không dựng lại cả P3) + lưu frame soát MG5
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
(function () {
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/4/_AE/TRAM4.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; var i, n = 0;
		var HV = findItem("hieu_v2_nguc-len.png") || importFile("G:/Duc Viet/MagentX/TRAM/4/_AE/anh/hieu_v2_nguc-len.png", "0_FOOTAGE");
		for (i = 1; i <= app.project.numItems; i++) {
			var it = app.project.item(i); if (!(it instanceof CompItem) || it.name.indexOf("P3M avatar Hieu") != 0) continue;
			for (var j = 1; j <= it.numLayers; j++) { var l = it.layer(j); if (l.name != "anh") continue;
				l.replaceSource(HV, false); sc(l, it.width / Math.min(HV.width, HV.height) * 100); pos(l, it.width / 2, it.height / 2); n++; }
		}
		log("thay anh Hieu: " + n + " lop (" + HV.width + "x" + HV.height + ")");
		app.project.save();
		var c = findItem("P3_FINAL"), OUT = "C:/Users/ceomg/viet-work/tram4/lan9/hieu_qc/"; new Folder(OUT).create();
		var SH = [1372, 1376, 1380, 1386, 1394, 1420, 1450, 1500];
		for (i = 0; i < SH.length; i++) c.saveFrameToPng(F(SH[i]) + 0.001, new File(OUT + "f" + SH[i] + ".png"));
		log("ok");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("hieu");
})();
