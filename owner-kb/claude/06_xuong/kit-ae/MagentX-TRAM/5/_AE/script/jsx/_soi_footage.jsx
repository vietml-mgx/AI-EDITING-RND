// soi footage thiếu / đường dẫn của các item video trong TRAM5.aep
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5.jsx");
(function () {
	try {
		var out = [];
		for (var i = 1; i <= app.project.numItems; i++) {
			var it = app.project.item(i);
			if (it instanceof FootageItem && it.file) {
				if (it.footageMissing || /OUTPUT|K1_|K2_|cat_tho/i.test(it.name)) out.push((it.footageMissing ? "THIEU " : "ok ") + it.name + " -> " + it.file.fsName + " (exists " + it.file.exists + ")");
			}
		}
		log(out.join(" || "));
	} catch (e) { log("ERROR " + e.toString() + " @" + e.line); }
	done("soift");
})();
