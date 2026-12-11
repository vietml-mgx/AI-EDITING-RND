// Việt 15/11: "ok thêm cho t lớp pill ở trên đầu nền trong suốt"
// → 2 lớp ProRes 4444 alpha, cùng khuôn với lớp chữ (p3_tach_chu.jsx): giữ mask co/nở chuyển cảnh + pound/rung của P3_FINAL → đặt ở 0:00 là khớp lần 9.
//  1) "P3_FINAL · UI"        = UI kính dải TRÊN ĐẦU (thẻ, chip, nút, con trỏ, thẻ lỗi đỏ…), KHÔNG chữ dưới, KHÔNG pill dưới.
//     · kính mờ: lớp adjustment làm mờ footage không tách được → thay bằng footage GOC mờ 36 (bù theo zoom) cắt đúng hình thẻ (matte = các lớp "kinh mo nen")
//       → trong thẻ giống hệt bản lần 9, ngoài thẻ trong suốt.
//     · thẻ lỗi A5 nằm SAU ĐẦU: lớp người (RVM) chuyển Silhouette Alpha → đục thủng thẻ đúng chỗ đầu → đặt lên footage thì đầu Trâm che thẻ như bản lần 9.
//  2) "P3_FINAL · PILL DUOI" = 3 pill A2 (ảnh input / prompt / model) + 3 pill A5 (input / prompt / model) + mũi tên A6.
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
(function () {
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/4/_AE/TRAM4.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; var i, l;
		var RX_TXT = /^A\d (nho|to)( |$)/, RX_DUOI = /^(A2 pill|A5 pill|A6 mui ten)/, RX_KINH = / · kinh mo nen$/;
		var P2 = findItem("P2_AROLL"), P3F = findItem("P3_FULL"), P3N = findItem("P3_FINAL");
		var DEL = ["P3_FINAL · UI", "P3_FULL · UI", "P2_AROLL · UI", "P2_AROLL · KINH MATTE", "P3_FINAL · PILL DUOI", "P3_FULL · PILL DUOI", "P2_AROLL · PILL DUOI"];
		for (i = 0; i < DEL.length; i++) delItem(DEL[i]);
		function isNull(x) { return x.nullLayer === true; }
		function clearFx(x) { var ep = x.property("ADBE Effect Parade"); while (ep.numProperties > 0) ep.property(1).remove(); }

		// ---- matte kính: chỉ các lớp "kinh mo nen" (thành lớp thường, trắng đặc, bỏ blur) ----
		var km = P2.duplicate(); km.name = "P2_AROLL · KINH MATTE"; var nK = 0;
		for (i = 1; i <= km.numLayers; i++) {
			l = km.layer(i); if (isNull(l)) continue;
			if (RX_KINH.test(l.name)) { l.adjustmentLayer = false; clearFx(l); l.enabled = true; nK++; }
			else if (l.enabled) l.enabled = false;
		}

		// ---- 1) UI trên đầu ----
		var ui = P2.duplicate(); ui.name = "P2_AROLL · UI"; var gL = null, nOff = 0, nAdj = 0, cut = null, keep = [];
		for (i = 1; i <= ui.numLayers; i++) {
			l = ui.layer(i); if (isNull(l)) continue;
			if (l.name == "GOC") { gL = l; continue; }
			if (l.name == "A5 nguoi truoc the loi") { cut = l; continue; }
			if ((l instanceof TextLayer && RX_TXT.test(l.name)) || RX_DUOI.test(l.name)) { if (l.enabled) { l.enabled = false; nOff++; } continue; }
			if (RX_KINH.test(l.name)) { if (l.enabled) { l.enabled = false; nAdj++; } continue; }
			if (l.adjustmentLayer && l.enabled) log("CANH BAO adjustment khac: " + l.name);
			if (l.enabled) keep.push(l.name);
		}
		if (!gL) throw new Error("khong thay lop GOC");
		var kl = ui.layers.add(km); kl.name = "KINH MATTE (hinh the)"; kl.moveBefore(gL);
		gL.setTrackMatte(kl, TrackMatteType.ALPHA); kl.enabled = false;
		var bz = fx(gL, "ADBE Gaussian Blur 2", { "Blurriness": 36, "Repeat Edge Pixels": 1 }, "KINH MO (nen the)");
		bz.property("ADBE Gaussian Blur 2-0001").expression = "36 * 100 / Math.max(1, transform.scale[0]);";
		if (cut) { cut.blendingMode = BlendingMode.SILHOUETE_ALPHA || BlendingMode.SILHOUETTE_ALPHA;   /* AE viết sai chính tả: SILHOUETE */ log("lop nguoi A5 → Silhouette Alpha"); } else log("CANH BAO khong thay lop nguoi A5");
		log("UI: giu " + keep.length + " lop · tat chu/pill duoi " + nOff + " · tat adjustment kinh " + nAdj + " · matte kinh " + nK + " hinh");

		// ---- 2) pill + mũi tên dưới ----
		var pd = P2.duplicate(); pd.name = "P2_AROLL · PILL DUOI"; var kp = [];
		for (i = 1; i <= pd.numLayers; i++) { l = pd.layer(i); if (isNull(l)) continue; if (RX_DUOI.test(l.name)) { l.enabled = true; kp.push(l.name); } else if (l.enabled) l.enabled = false; }
		log("PILL DUOI: giu " + kp.length + " (" + kp.join(", ") + ")");

		// ---- lồng vào P3_FULL / P3_FINAL như lớp chữ ----
		function nest(src, tag) {
			var p3c = P3F.duplicate(); p3c.name = "P3_FULL · " + tag; var nA = 0, nM = 0;
			for (var j = 1; j <= p3c.numLayers; j++) { var q = p3c.layer(j); if (!q.source) continue; if (q.source == P2) { q.replaceSource(src, false); nA++; } else if (q.source instanceof CompItem && q.enabled) { q.enabled = false; nM++; } }
			var fin = P3N.duplicate(); fin.name = "P3_FINAL · " + tag;
			for (j = 1; j <= fin.numLayers; j++) { var r = fin.layer(j); if (r.source == P3F) r.replaceSource(p3c, false); }
			log(tag + ": A-roll thay nguon " + nA + " · tat MG " + nM); return fin;
		}
		var fU = nest(ui, "UI"), fP = nest(pd, "PILL DUOI");
		var mv = folder("9_TACH LOP lan 9"); var its = [km, ui, pd, fU, fP, findItem("P3_FULL · UI"), findItem("P3_FULL · PILL DUOI")];
		for (i = 0; i < its.length; i++) if (its[i]) its[i].parentFolder = mv;
		app.project.save();

		var OU = "C:/Users/ceomg/viet-work/tram4/lan9/ui_qc/", OP = "C:/Users/ceomg/viet-work/tram4/lan9/pill_qc/"; new Folder(OU).create(); new Folder(OP).create();
		var SU = [40, 100, 124, 340, 440, 700, 745, 870, 1255, 1268, 1300, 1306, 1316, 1350, 1370, 1540, 1570, 1600];
		for (i = 0; i < SU.length; i++) fU.saveFrameToPng(F(SU[i]) + 0.001, new File(OU + "f" + SU[i] + ".png"));
		var SP = [400, 430, 455, 1330, 1350, 1368, 1580, 1610];
		for (i = 0; i < SP.length; i++) fP.saveFrameToPng(F(SP[i]) + 0.001, new File(OP + "f" + SP[i] + ".png"));
		log("ok tach ui + pill");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("tachui");
})();
