// Lưu project TRAM 4, xả bộ nhớ đệm rồi tắt After Effects để nhường RAM cho aerender (AE tự mở lại khi chạy script lần sau)
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
(function () {
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/4/_AE/TRAM4.aep");
		if (app.project.file && app.project.file.fsName == pf.fsName) app.project.save();
		app.purge(PurgeTarget.ALL_CACHES);
		log("da luu + xa cache: " + (app.project.file ? app.project.file.fsName : "-"));
	} catch (e) { log("ERROR " + e.toString()); }
	done("tatae");
	app.scheduleTask("app.quit();", 1500, false);
})();
