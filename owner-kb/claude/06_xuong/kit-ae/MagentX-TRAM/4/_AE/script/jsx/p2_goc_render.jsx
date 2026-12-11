// tạo comp GOC_XUAT (chỉ footage cat_tho 4K → 1080) để aerender giải mã liền 1 lượt ra ProRes sạch (ffmpeg giải mã đoạn A6 bị vỡ)
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
(function () {
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/4/_AE/TRAM4.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; W = 1080; H = 1920;
		var goc = findItem("cat_tho.mp4"); var c = newComp("GOC_XUAT", 1080, 1920, D4, "1_GOC"); var l = add(c, goc, "cat_tho"); sc(l, 50); pos(l, 540, 960);
		app.project.save(); log("ok GOC_XUAT " + goc.duration);
	} catch (e) { log("ERROR " + e.toString()); }
	done("goc");
})();
