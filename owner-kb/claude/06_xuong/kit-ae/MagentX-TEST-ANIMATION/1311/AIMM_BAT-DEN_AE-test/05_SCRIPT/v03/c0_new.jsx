// c0_new.jsx — tách project cho bản v03: "Save As" project đang mở thành BATDEN_v03.aep (file BATDEN_v01.aep của bản v02 trên đĩa giữ nguyên).
// Lưu ý: app.project.close() chạy qua -r làm AE treo script → không dùng, chỉ Save As.
$.evalFile("G:/Duc Viet/MagentX/TEST ANIMATION/1311/AIMM_BAT-DEN_AE-test/05_SCRIPT/v03/kit3.jsx");
(function () {
	try {
		var pf = new File(ROOT + "02_PROJECT-AE/BATDEN_v03.aep");
		var cur = app.project.file ? app.project.file.fsName : "(chua luu)";
		app.project.save(pf);
		try { app.project.bitsPerChannel = 16; } catch (e1) { log("bpc " + e1); }
		log("truoc: " + cur + " → nay: " + app.project.file.fsName + " · " + app.project.numItems + " item · bpc " + app.project.bitsPerChannel);
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("c0");
})();
