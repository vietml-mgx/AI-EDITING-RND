$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5.jsx");
(function () {
	try {
		var c = findItem("P2_MG2");
		function g(p) { try { return p.valueAtTime(20 / 30, false).toString(); } catch (e) { return "ERR " + e.toString(); } }
		for (var i = 1; i <= c.numLayers; i++) {
			var l = c.layer(i); if (!/^B (the|icon nen|icon vien|ten|chip)/.test(l.name)) continue;
			var T0 = l.property("ADBE Transform Group");
			log(l.name + " | in " + (l.inPoint * 30).toFixed(1) + " out " + (l.outPoint * 30).toFixed(1) + " | cha " + (l.parent ? l.parent.name : "-") + " | op@20 " + g(T0.property("ADBE Opacity")) + " k" + T0.property("ADBE Opacity").numKeys + " | pos@20 " + g(T0.property("ADBE Position")) + " | sc@20 " + g(T0.property("ADBE Scale")));
		}
	} catch (e) { log("ERROR " + e.toString() + " @" + e.line); }
	done("soimg2");
})();
