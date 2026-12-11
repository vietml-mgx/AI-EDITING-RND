// kiểm font AE thật sự có (tên PostScript → file)
$.evalFile("G:/Duc Viet/MagentX/TEST ANIMATION/1411/AIMM_HOI-THAM/05_SCRIPT/ae/jsx/kitH.jsx");
(function () {
	try {
		var names = ["SFProDisplay-Bold", "SFProDisplay-Semibold", "SFProDisplay-Medium", "SFProDisplay-Regular", "SFUFuturaBold", "SFUFuturaBook", "Inter-SemiBold", "Inter-Medium", "PlayfairDisplay-Italic"];
		for (var i = 0; i < names.length; i++) {
			var r = app.fonts.getFontsByPostScriptName(names[i]);
			log(names[i] + " → " + (r && r.length ? (r[0].location + " | family " + r[0].familyName + " / " + r[0].styleName) : "KHONG CO"));
		}
		var all = app.fonts.allFonts, hit = [];
		for (var a = 0; a < all.length; a++) for (var b = 0; b < all[a].length; b++) { var f = all[a][b]; if (/SF Pro|SFPro/i.test(f.familyName + f.postScriptName)) hit.push(f.postScriptName + " @ " + f.location); }
		log("SF Pro trong AE: " + (hit.length ? hit.join(" ; ") : "khong co"));
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("font");
})();
