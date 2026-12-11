// Chẩn đoán DOF camera thẻ 6: thử aperture lớn + Focus Area Width
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
(function () {
	var OUT = "C:/Users/ceomg/viet-work/tram4/_test/";
	try {
		new Folder(OUT).create();
		var c = findItem("SF3v4_06_MG3_cua-so-3D"), cam = null;
		for (var i = 1; i <= c.numLayers; i++) if (c.layer(i) instanceof CameraLayer) cam = c.layer(i);
		var o = cam.property("ADBE Camera Options Group");
		o.property("ADBE Camera Aperture").setValue(800); c.saveFrameToPng(2.001, new File(OUT + "a_ap800.png"));
		$.sleep(4000);
		o.property("ADBE Camera Focus Area Width").setValue(1); c.saveFrameToPng(2.001, new File(OUT + "b_ap800_faw1.png"));
		$.sleep(4000);
		o.property("ADBE Camera Aperture").setValue(200); o.property("ADBE Camera Focus Area Width").setValue(0);
		var w = c.layer("cua so Kling 4.0"); log("kling 3D " + w.threeDLayer + " collapse " + w.collapseTransformation + " pos " + T(w).property("ADBE Position").valueAtTime(2, false));
		log("cam pos " + CP(cam, "pos").valueAtTime(2, false));
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("dof");
})();
