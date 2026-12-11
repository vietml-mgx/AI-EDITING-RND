// chụp P2_TR_MIX ở các frame MG1c + MG4 sau khi thay B-roll "prompt đi xin" → PNG (ghép tờ trước/sau bằng ffmpeg)
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5.jsx");
(function () {
	try {
		var pf = new File(R5 + "_AE/TRAM5.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		var M = findItem("P2_TR_MIX"), FR = [470, 492, 512, 522, 1190, 1240, 1262, 1280], OUT = "C:/Users/ceomg/viet-work/tram5/broll_xin/qc/"; new Folder(OUT).create();
		for (var k = 0; k < FR.length; k++) M.saveFrameToPng(FR[k] / 30, new File(OUT + "moi_f" + FR[k] + ".png"));
		log("qc broll xong " + FR.join(","));
	} catch (e) { log("ERROR " + e.toString() + " @" + e.line); }
	done("qcbx");
})();
