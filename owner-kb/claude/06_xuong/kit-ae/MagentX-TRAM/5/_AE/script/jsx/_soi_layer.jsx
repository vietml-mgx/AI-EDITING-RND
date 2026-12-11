// soi nhanh vị trí / cha / opacity các layer có tên chứa chuỗi trong 1 comp (đọc $.global.SOI = [comp, chuỗi])
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
(function () {
	try {
		var a = $.global.SOI || ["SF5_01_hook", "cmt"], c = findItem(a[0]); if (!c) { log("khong thay comp"); done("soi"); return; }
		for (var i = 1; i <= c.numLayers; i++) {
			var l = c.layer(i); if (l.name.indexOf(a[1]) < 0) continue;
			var p = l.property("ADBE Transform Group").property("ADBE Position").value, an = l.property("ADBE Transform Group").property("ADBE Anchor Point").value;
			var scv = l.property("ADBE Transform Group").property("ADBE Scale").value, sz = "";
			try { if (l instanceof ShapeLayer) { var g1 = l.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group"); var rr = g1.property("ADBE Vector Shape - Rect") || g1.property("ADBE Vector Shape - Ellipse"); sz = " | size " + rr.property(2).value; } } catch (e2) { sz = " | size ?"; }
			try { var sr = l.sourceRectAtTime(0, false); sz += " | src " + Math.round(sr.left) + "," + Math.round(sr.top) + " " + Math.round(sr.width) + "x" + Math.round(sr.height); } catch (e3) { }
			log(i + " " + l.name + " | sc " + Math.round(scv[0]) + sz + " | pos " + Math.round(p[0]) + "," + Math.round(p[1]) + " | anc " + Math.round(an[0]) + "," + Math.round(an[1]) + " | cha " + (l.parent ? l.parent.name : "-") + " | op " + l.property("ADBE Transform Group").property("ADBE Opacity").value + " | en " + l.enabled + " | in " + l.inPoint.toFixed(2) + "-" + l.outPoint.toFixed(2));
		}
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("soi");
})();
