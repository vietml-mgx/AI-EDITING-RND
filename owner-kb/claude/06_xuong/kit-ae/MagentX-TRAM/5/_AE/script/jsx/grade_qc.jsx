// chụp GOC ở vài frame A-roll: gốc + từng look (bật lần lượt) → PNG để ghép tờ so sánh; cuối cùng tắt hết
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5.jsx");
(function () {
	try {
		var pf = new File(R5 + "_AE/TRAM5.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		var G = findItem("GOC"), FR = [36, 540, 1080, 1635], OUT = "C:/Users/ceomg/viet-work/tram5/grade/qc/"; new Folder(OUT).create();
		var GL = []; for (var i = 1; i <= G.numLayers; i++) if (/^GRADE \d/.test(G.layer(i).name)) GL.push(G.layer(i));
		for (var n = 0; n <= GL.length; n++) {
			for (var j = 0; j < GL.length; j++) GL[j].enabled = (n > 0 && GL[j].name.indexOf("GRADE " + n) == 0);
			for (var k = 0; k < FR.length; k++) G.saveFrameToPng(FR[k] / 30, new File(OUT + "look" + n + "_f" + FR[k] + ".png"));
		}
		for (j = 0; j < GL.length; j++) GL[j].enabled = false;
		log("qc grade xong");
	} catch (e) { log("ERROR " + e.toString() + " @" + e.line); }
	done("gqc");
})();
