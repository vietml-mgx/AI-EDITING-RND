// kiểm tên PostScript của Bricolage Grotesque trong AE
(function () {
	var out = [];
	try {
		var fams = app.fonts.allFonts;
		for (var i = 0; i < fams.length; i++) for (var j = 0; j < fams[i].length; j++) { var f = fams[i][j]; if (String(f.familyName).indexOf("Bricolage") >= 0) out.push(f.postScriptName + " | " + f.familyName + " | " + f.styleName); }
	} catch (e) { out.push("ERR " + e.toString()); }
	var fl = new File("C:/Users/ceomg/AppData/Local/Temp/viet-tram-work/ae/_done_font4.txt"); fl.encoding = "UTF-8"; fl.open("w"); fl.write(out.join("\n")); fl.close();
})();
