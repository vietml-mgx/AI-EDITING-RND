// t0 — tạo project TRAM2 mới (sạch), nạp bản cắt thô của Việt + matte người, dựng comp nền GOC và comp matte.
$.evalFile("G:/Duc Viet/MagentX/TRAM/2/QC/_AE/script/jsx/kitT.jsx");
(function () {
	try {
		var pf = new File(ROOT + "TRAM2_v01.aep");
		var cur = app.project.file ? app.project.file.fsName : "";
		if (cur != pf.fsName) {
			if (pf.exists) app.open(pf);
			else {
				if (app.project.numItems > 0) { app.newProject(); }
				if (app.project.numItems > 0) { log("ERROR: AE dang mo project khac co " + app.project.numItems + " item (" + cur + ") — khong ghi de, dung lai."); done("t0"); return; }
				app.project.save(pf);
			}
		}
		app.project.bitsPerChannel = 16;
		function imp(name, path) { var it = findItem(name); if (it) return it; it = importFile(path, "0_FOOTAGE"); it.name = name; return it; }
		var a = imp("CAT_THO_VIET", "G:/Duc Viet/MagentX/TRAM/2/cat_tho.mp4");
		var m = imp("MATTE_NGUOI", FOOT + "matte_nguoi_1080.mov");
		log("CAT_THO " + a.width + "x" + a.height + " " + a.frameRate + " fps " + a.duration.toFixed(3) + " s");
		log("MATTE " + m.width + "x" + m.height + " " + m.frameRate + " fps " + m.duration.toFixed(3) + " s");
		// comp nền: footage gốc thu 50 % (chỉ để xem / canh chữ — lớp giao không chứa footage)
		var g = newComp("GOC", W, H, DUR, "1_NEN");
		var fl = add(g, a, "cat tho cua Viet (4K thu 50 %)"); sc(fl, 50); pos(fl, 540, 960);
		var mc = newComp("MATTE", W, H, DUR, "1_NEN");
		var ml = add(mc, m, "matte nguoi"); ml.audioEnabled = false;
		log("project " + app.project.file.fsName + " items " + app.project.numItems);
		app.project.save();
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("t0");
})();
