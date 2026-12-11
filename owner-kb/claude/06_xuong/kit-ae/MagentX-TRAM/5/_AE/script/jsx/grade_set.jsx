// bật đúng 1 look trong GOC (0 = tắt hết, về gốc) — số look đọc từ file C:/Users/ceomg/viet-work/tram5/grade/_look.txt; lưu project
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5.jsx");
(function () {
	try {
		var pf = new File(R5 + "_AE/TRAM5.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		var f = new File("C:/Users/ceomg/viet-work/tram5/grade/_look.txt"); f.open("r"); var n = parseInt(f.read(), 10); f.close();
		var G = findItem("GOC"), on = "";
		for (var i = 1; i <= G.numLayers; i++) { var l = G.layer(i); if (!/^GRADE (\d)/.test(l.name)) continue; l.enabled = (parseInt(l.name.match(/^GRADE (\d)/)[1], 10) == n); if (l.enabled) on = l.name; }
		app.beginSuppressDialogs(); app.project.save(); app.endSuppressDialogs(false); log("look " + n + " bat: " + (on || "(goc)"));
	} catch (e) { log("ERROR " + e.toString() + " @" + e.line); }
	done("gset");
})();
