// MG5: tăng độ mờ tên 14 tầng (Việt: "làm mờ tên tầng") — sửa tại chỗ, không dựng lại comp
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5.jsx");
(function () {
	try {
		var pf = new File(R5 + "_AE/TRAM5.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		var c = findItem("P2_MG5"), n = 0;
		for (var i = 1; i <= c.numLayers; i++) { var l = c.layer(i); if (!/^M5 the \d+ (sau|truoc) ten$/.test(l.name)) continue; var e = l.property("ADBE Effect Parade").property("ADBE Gaussian Blur 2"); if (e) { e.property("Blurriness").setValue(18); n++; } }
		app.project.save(); log("mo ten tang: " + n + " lop");
	} catch (e) { log("ERROR " + e.toString() + " @" + e.line); }
	done("moten");
})();
