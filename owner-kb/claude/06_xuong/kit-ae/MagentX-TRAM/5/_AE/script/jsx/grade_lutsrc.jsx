// LUT fit: chụp cặp frame GỐC ↔ ĐÃ GRADE (chỉ phần màu — không vignette / glow / grain) của GOC ở nhiều thời điểm A-roll
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5.jsx");
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/grade_looks_lib.jsx");
(function () {
	try {
		var pf = new File(R5 + "_AE/TRAM5.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		var G = findItem("GOC"), cat = G.layer("cat_tho"), OUT = "C:/Users/ceomg/viet-work/tram5/grade/fit/"; new Folder(OUT).create();
		var FR = [12, 48, 120, 200, 530, 545, 760, 790, 815, 1050, 1090, 1120, 1150, 1295, 1315, 1440, 1480, 1520, 1560, 1600, 1650, 1680];
		var i, k, n, GL = []; for (i = 1; i <= G.numLayers; i++) if (/^GRADE \d/.test(G.layer(i).name)) { GL.push(G.layer(i)); G.layer(i).enabled = false; }
		for (k = 0; k < FR.length; k++) G.saveFrameToPng(FR[k] / 30, new File(OUT + "goc_f" + FR[k] + ".png"));
		for (n = 0; n < LOOKS.length; n++) {
			var ad = G.layers.addSolid([0, 0, 0], "_LUTSRC " + LOOKS[n].id, G.width, G.height, 1, G.duration); ad.adjustmentLayer = true; ad.moveBefore(cat); colorFx(ad, LOOKS[n], true);
			for (k = 0; k < FR.length; k++) G.saveFrameToPng(FR[k] / 30, new File(OUT + "look" + LOOKS[n].id + "_f" + FR[k] + ".png"));
			ad.remove();
		}
		log("lutsrc: " + FR.length + " frame x " + (LOOKS.length + 1));
	} catch (e) { log("ERROR " + e.toString() + " @" + e.line); }
	done("lutsrc");
})();
