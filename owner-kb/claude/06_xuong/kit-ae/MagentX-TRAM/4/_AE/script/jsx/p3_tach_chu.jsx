// Việt 15/11: "tách cho t riêng nguyên phần chữ ở dưới ra nền trong suốt prores"
// → comp "P3_FINAL · CHU" = bản sao P3_FINAL, trong đó A-roll chỉ còn lớp chữ dưới (A* nho / A* to, có glow mức 2 + bóng), tắt footage, UI, pill, MG.
//   Giữ nguyên mask co/nở ở chuyển cảnh + pound/rung của P3_FINAL → đặt ở 0:00 là khớp từng frame với bản lần 9.
// Tạo template output "ProRes 4444 Premult (Viet)" (CapCut của Việt đọc alpha premultiplied tốt).
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
(function () {
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/4/_AE/TRAM4.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; var i, l;
		var P2 = findItem("P2_AROLL"), P3F = findItem("P3_FULL"), P3N = findItem("P3_FINAL");
		delItem("P3_FINAL · CHU"); delItem("P3_FULL · CHU"); delItem("P2_AROLL · CHU");
		var p2c = P2.duplicate(); p2c.name = "P2_AROLL · CHU"; var keep = [], off = 0;
		for (i = 1; i <= p2c.numLayers; i++) { l = p2c.layer(i); if ((l instanceof TextLayer) && /^A\d (nho|to)( |$)/.test(l.name)) keep.push(l.name); else if (l.enabled) { l.enabled = false; off++; } }
		var p3c = P3F.duplicate(); p3c.name = "P3_FULL · CHU"; var nA = 0, nM = 0;
		for (i = 1; i <= p3c.numLayers; i++) { l = p3c.layer(i); if (!l.source) continue; if (l.source == P2) { l.replaceSource(p2c, false); nA++; } else if (l.source instanceof CompItem && l.enabled) { l.enabled = false; nM++; } }
		var fin = P3N.duplicate(); fin.name = "P3_FINAL · CHU";
		for (i = 1; i <= fin.numLayers; i++) { l = fin.layer(i); if (l.source == P3F) l.replaceSource(p3c, false); }
		log("chu giu " + keep.length + " (" + keep.join(", ") + ") · tat " + off + " lop P2 · A-roll thay nguon " + nA + " · tat MG " + nM);
		// template ProRes 4444 + alpha PREMULTIPLIED
		var rq = app.project.renderQueue.items.add(fin), om = rq.outputModule(1); om.applyTemplate("High Quality with Alpha");
		var st = om.getSettings(GetSettingsFormat.STRING); log("OM truoc: " + st["Video Output"].toSource());
		try { om.setSettings({ "Video Output": { "Color": "Premultiplied (Matted)" } }); } catch (e1) { log("setSettings Color: " + e1.toString()); }
		var st2 = om.getSettings(GetSettingsFormat.STRING); log("OM sau: " + st2["Video Output"].toSource());
		try { om.saveAsTemplate("ProRes 4444 Premult (Viet)"); log("template ok"); } catch (e2) { log("saveAsTemplate: " + e2.toString()); }
		rq.remove();
		app.project.save();
		var OUT = "C:/Users/ceomg/viet-work/tram4/lan9/chu_qc/"; new Folder(OUT).create();
		var SH = [40, 100, 340, 440, 700, 745, 870, 1268, 1306, 1316, 1370, 1540, 1600, 124, 316];
		for (i = 0; i < SH.length; i++) fin.saveFrameToPng(F(SH[i]) + 0.001, new File(OUT + "f" + SH[i] + ".png"));
		log("ok tach chu");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("tachchu");
})();
