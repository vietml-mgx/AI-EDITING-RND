// dò các precomp "THE …" đang dùng clip placeholder A/B + nhãn "clip mẫu (thay sau)"
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
(function () {
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/4/_AE/TRAM4.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30;
		for (var i = 1; i <= app.project.numItems; i++) {
			var it = app.project.item(i); if (!(it instanceof CompItem)) continue;
			for (var j = 1; j <= it.numLayers; j++) {
				var l = it.layer(j); if (!l.source) continue;
				var sn = l.source.name;
				if (sn == "tram_ai_draft480_A.mp4" || sn == "tram_ai_hd1080_B.mp4") {
					var ef = []; var ep = l.property("ADBE Effect Parade"); for (var k = 1; k <= ep.numProperties; k++) ef.push(ep.property(k).matchName);
					// tìm lớp dùng precomp này
					var users = []; for (var u = 0; u < it.usedIn.length; u++) users.push(it.usedIn[u].name);
					log(it.name + " | lop " + l.name + " | " + sn + " | st " + (l.startTime * 30).toFixed(1) + "f | str " + l.stretch + " | in " + (l.inPoint * 30).toFixed(0) + " out " + (l.outPoint * 30).toFixed(0) + " | sc " + l.property("ADBE Transform Group").property("ADBE Scale").value[0].toFixed(1) + " | pos " + l.property("ADBE Transform Group").property("ADBE Position").value.toString() + " | fx " + ef.join(",") + " | comp " + it.width + "x" + it.height + " | dung o: " + users.join("; "));
				}
				if (l instanceof TextLayer && String(l.property("ADBE Text Properties").property("ADBE Text Document").value.text).indexOf("thay sau") >= 0) log("NHAN: " + it.name + " | " + l.name);
			}
		}
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("dopl");
})();
