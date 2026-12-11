// liệt kê font AE đang nạp có chữ "SF" / "Pro Display" (chỉ đọc)
$.evalFile("G:/Duc Viet/MagentX/TRAM/2/QC/_AE/script/jsx/kitT.jsx");
(function () {
	try {
		var all = app.fonts.allFonts, n = 0;
		for (var i = 0; i < all.length; i++) {
			var grp = all[i];
			for (var j = 0; j < grp.length; j++) {
				var f = grp[j];
				if (/SF.?Pro|SFPro|San Francisco|SF Pro/i.test(f.familyName + " " + f.postScriptName + " " + f.fullName)) { log(f.postScriptName + " | " + f.familyName + " | " + f.styleName + " | " + (f.location || "")); n++; }
			}
		}
		log("so font khop: " + n + " / nhom: " + all.length);
		try { var g2 = app.fonts.getFontsByPostScriptName("SFProDisplay-Bold"); log("getFontsByPostScriptName(SFProDisplay-Bold): " + (g2 ? g2.length : "null")); } catch (e1) { log("getFontsByPostScriptName loi: " + e1.toString()); }
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("fc");
})();
