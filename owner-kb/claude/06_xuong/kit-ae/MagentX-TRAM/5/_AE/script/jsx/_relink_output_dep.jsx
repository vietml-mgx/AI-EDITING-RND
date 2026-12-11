// OUTPUT DEP.mp4 bị đổi tên thành 1.mp4 (16/11 ~12h) → trỏ item AE sang file mới, GIỮ tên item "OUTPUT DEP.mp4" để script dựng lại vẫn tìm được
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5.jsx");
(function () {
	try {
		var it = findItem("OUTPUT DEP.mp4"), nf = new File(R5 + "1.mp4");
		if (!nf.exists) throw new Error("khong thay 1.mp4");
		it.replace(nf); it.name = "OUTPUT DEP.mp4";
		app.beginSuppressDialogs(); app.project.save(); app.endSuppressDialogs(false);
		log("relink ok: " + it.name + " -> " + it.file.fsName + " missing=" + it.footageMissing + " dur=" + it.duration);
	} catch (e) { log("ERROR " + e.toString() + " @" + e.line); }
	done("relink");
})();
