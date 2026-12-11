// Chẩn đoán: frame có camera / lớp 3D bị posterize nền trời khi saveFrameToPng?
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
(function () {
	var OUT = "C:/Users/ceomg/viet-work/tram4/_test/";
	try {
		new Folder(OUT).create();
		var c = findItem("SF3v3_06_MG3_buc-3D");
		log("renderer " + c.renderer + " bpc " + app.project.bitsPerChannel);
		c.saveFrameToPng(0.001, new File(OUT + "a_goc.png"));
		var d = c.duplicate(); d.name = "_test_khong-camera";
		for (var i = d.numLayers; i >= 1; i--) if (d.layer(i) instanceof CameraLayer) d.layer(i).remove();
		d.saveFrameToPng(0.001, new File(OUT + "b_khong-camera.png"));
		var e = c.duplicate(); e.name = "_test_khong-3D";
		for (i = e.numLayers; i >= 1; i--) { var l = e.layer(i); if (l instanceof CameraLayer) l.remove(); else if (l.threeDLayer) l.threeDLayer = false; }
		e.saveFrameToPng(0.001, new File(OUT + "c_khong-3D.png"));
		var f = c.duplicate(); f.name = "_test_renderer"; try { f.renderer = "ADBE Calder"; log("calder ok"); } catch (x) { log("calder loi " + x); }
		f.saveFrameToPng(0.001, new File(OUT + "d_calder.png"));
		log("ok");
	} catch (er) { log("ERROR " + er.toString() + " @line " + er.line); }
	done("poster");
})();
