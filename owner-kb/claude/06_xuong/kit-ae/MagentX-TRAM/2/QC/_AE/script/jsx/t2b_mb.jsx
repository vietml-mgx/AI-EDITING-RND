// bật motion blur cho comp CHU (hộp nhãn bung có nhoè chuyển động, shutter 180) rồi lưu project trước khi aerender
$.evalFile("G:/Duc Viet/MagentX/TRAM/2/QC/_AE/script/jsx/kitT.jsx");
(function () {
	try { var c = findItem("CHU"); c.motionBlur = true; c.shutterAngle = 180; c.shutterPhase = -90; app.project.save(); log("CHU motion blur on, saved"); var t = app.project.renderQueue; log("OM templates: " + (function () { try { var it = t.items.add(c); var om = it.outputModule(1); var s = om.templates.join(" | "); it.remove(); return s; } catch (e) { return "?" + e.toString(); } })()); } catch (e) { log("ERROR " + e.toString()); }
	done("t2b");
})();
