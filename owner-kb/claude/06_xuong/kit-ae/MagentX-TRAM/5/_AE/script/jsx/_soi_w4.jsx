// soi cụm W4 trong SF8_MG3-4_khong-gian: cha, vị trí, toạ độ thế giới (qua biểu thức toWorld)
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5.jsx");
(function () {
	try {
		var c = findItem("SF8_MG3-4_khong-gian"); if (!c) { log("khong thay comp"); done("soiw4"); return; }
		for (var i = 1; i <= c.numLayers; i++) {
			var l = c.layer(i); if (!/^W4 (xin|phan tang)/.test(l.name) && !/^W4 cum/.test(l.name)) continue;
			var p = l.property("ADBE Transform Group").property("ADBE Position").value;
			var wp = "?";
			try { var s = l.property("ADBE Effect Parade").addProperty("ADBE Point3D Control"); s.property(1).expression = "toWorld(anchorPoint)"; wp = s.property(1).valueAtTime(0, false).toString(); s.remove(); } catch (e2) { wp = "err " + e2.toString(); }
			log(l.name + " | 3D " + l.threeDLayer + " | cha " + (l.parent ? l.parent.name : "-") + " | pos " + p.toString() + " | world " + wp);
		}
	} catch (e) { log("ERROR " + e.toString() + " @" + e.line); }
	done("soiw4");
})();
