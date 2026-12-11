// xem / đặt thông số Output Module cho template ProRes 4444 premultiplied
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
(function () {
	try {
		var fin = findItem("P3_FINAL · CHU"), rq = app.project.renderQueue.items.add(fin), om = rq.outputModule(1);
		om.applyTemplate("High Quality with Alpha");
		var st = om.getSettings(GetSettingsFormat.STRING), ks = []; for (var k in st) ks.push(k + "=" + (typeof st[k] == "object" ? st[k].toSource() : st[k]));
		log("TRUOC: " + ks.join(" | "));
		try { om.setSettings({ "Color": "Premultiplied (Matted)" }); } catch (e1) { log("set Color: " + e1.toString()); }
		var s2 = om.getSettings(GetSettingsFormat.STRING); log("SAU Color=" + s2["Color"] + " Channels=" + s2["Channels"] + " Depth=" + s2["Depth"] + " Format=" + s2["Format"]);
		if (s2["Color"] && s2["Color"].indexOf("Premult") >= 0) { om.saveAsTemplate("ProRes 4444 Premult (Viet)"); log("template premult ok"); } else log("CHUA dat duoc premult");
		rq.remove();
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("omxem");
})();
