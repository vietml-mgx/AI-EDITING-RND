// thay footage trong comp GOC: cat_tho.mp4 (H.264 4K, giải mã từ giữa file bị vỡ đoạn A6) → cat_tho_1080_AE-sach.mov (ProRes do AE giải mã liền 1 lượt)
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
(function () {
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/4/_AE/TRAM4.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		var it = findItem("cat_tho_1080_AE-sach.mov") || importFile("G:/Duc Viet/MagentX/TRAM/4/_AE/footage/cat_tho_1080_AE-sach.mov", "0_FOOTAGE");
		var G = findItem("GOC"); var l = G.layer(1); l.replaceSource(it, false); sc(l, 100); pos(l, 540, 960); l.name = "cat_tho (ProRes 1080 AE sạch)";
		app.project.save(); log("ok GOC → " + it.name + " " + it.width + "x" + it.height + " " + it.duration);
	} catch (e) { log("ERROR " + e.toString()); }
	done("gocthay");
})();
