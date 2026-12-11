// TRAM 4 · MG5 · tờ so 3 mức glow + blur viền cho logo AI Media Mastery bản màu (Việt duyệt rồi mới áp vào video)
$.global.P3_NO_MAIN = true;
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/p3_motion.jsx");
$.global.P3_NO_MAIN = false;
(function () {
	var OUT = "C:/Users/ceomg/viet-work/tram4/aimm/";
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/4/_AE/TRAM4.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; W = 1080; H = 1920;
		T4i = findItem("T4_moving-white-clouds_33764940_2560.mp4"); HIEU = findItem("face_hieu.png");
		PAT = findItem("m3 PATTERN X");
		var LV = [{ name: "P3M_MG5 thu 1 nhe", halo: [18, 35], glow: [30, 0.45], edge: 0.6 },
			{ name: "P3M_MG5 thu 2 vua", halo: [28, 55], glow: [45, 0.7], edge: 1.0 },
			{ name: "P3M_MG5 thu 3 dam", halo: [40, 80], glow: [65, 1.0], edge: 1.6 }];
		for (var i = 0; i < LV.length; i++) { var c = buildMG5(LV[i]); c.resolutionFactor = [1, 1]; c.saveFrameToPng(F(L(70)) + 0.001, new File(OUT + "muc" + (i + 1) + ".png")); }
		log("ok 3 muc");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line + " " + e.fileName); }
	done("mg5thu");
})();
