// soi: GOC là gì + liệt kê tham số Lumetri Color (index, tên, matchName, kiểu) để viết script grade
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5.jsx");
(function () {
	try {
		var pf = new File(R5 + "_AE/TRAM5.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		var G = findItem("GOC"); log("GOC: " + (G instanceof CompItem ? "Comp " + G.width + "x" + G.height + " " + G.numLayers + " layer, dur " + G.duration : "footage " + G.mainSource.file));
		if (G instanceof CompItem) for (var i = 1; i <= G.numLayers; i++) { var l = G.layer(i); log("  L" + i + " " + l.name + " src=" + (l.source ? l.source.name : "-")); }
		var c = app.project.items.addComp("_tmp_lumetri", 100, 100, 1, 1, 30), s = c.layers.addSolid([0.5, 0.5, 0.5], "s", 100, 100, 1), e = s.property("ADBE Effect Parade").addProperty("ADBE Lumetri");
		function walk(p, d) { for (var j = 1; j <= p.numProperties; j++) { var q = p.property(j), t = ""; try { t = q.propertyValueType; } catch (e1) { } var v = ""; try { if (q.propertyType == PropertyType.PROPERTY) v = q.value.toString().substr(0, 40); } catch (e2) { } log(d + j + " | " + q.name + " | " + q.matchName + " | " + t + " | " + v); if (q.numProperties) walk(q, d + "  "); } }
		walk(e, "");
		c.remove();
	} catch (e) { log("ERROR " + e.toString() + " @" + e.line); }
	done("soilum");
})();
