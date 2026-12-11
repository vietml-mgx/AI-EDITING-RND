// TRAM 5 · COLOR GRADE TALKING HEAD — 3 look (Việt 16/11: "tự xem cách color grade cinematic talking head rồi grade thử"; chọn "3 look 3 file khác nhau", AE Lumetri + LUT .cube)
// Quy trình rút từ tài liệu (PremiumBeat, B&H, Avery Peck/4kshooters…): SỬA trước (cân trắng, phơi sáng, tương phản) → GIỮ DA (không đẩy cast vào da) → LOOK nhẹ tay → VIGNETTE kín đáo dẫn mắt vào mặt → texture (grain/bloom) để riêng, không vào LUT.
// Áp trong comp GOC (chứa cat_tho) bằng lớp chỉnh ngay trên cat_tho → chỉ A-roll Trâm đổi màu; MG / chữ / UI không bị ảnh hưởng.
// Lumetri: chỉ chỉnh được Basic / Creative (faded film, vibrance) / Vignette bằng script → tách màu bóng/sáng bằng Color Balance (3 vùng).
// Tạo 3 lớp "GRADE n · …" (tắt hết) + 3 comp "LUT n" (ảnh HALD 512² đi qua đúng phần MÀU của look) → lưu PNG để đổi sang .cube
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5.jsx");
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/grade_looks_lib.jsx");
(function () {
	try {
		var pf = new File(R5 + "_AE/TRAM5.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		var G = findItem("GOC"), i, k;
		for (i = G.numLayers; i >= 1; i--) if (/^GRADE /.test(G.layer(i).name)) G.layer(i).remove();
		for (i = app.project.numItems; i >= 1; i--) { var it = app.project.item(i); if (it instanceof CompItem && /^LUT \d/.test(it.name)) it.remove(); }
		var cat = G.layer("cat_tho"), HALD = findItem("hald_8_identity.png") || importFile("C:/Users/ceomg/viet-work/tram5/grade/hald_8_identity.png", "1_NGUON");
		for (k = 0; k < LOOKS.length; k++) {
			var L = LOOKS[k], ad = G.layers.addSolid([0, 0, 0], "GRADE " + L.id + " · " + L.ten, G.width, G.height, 1, G.duration); ad.adjustmentLayer = true; ad.moveBefore(cat);
			colorFx(ad, L, false);
			var gl = ad.property("ADBE Effect Parade").addProperty("ADBE Glo2"); gl.property("Glow Threshold").setValue(L.glow[0]); gl.property("Glow Radius").setValue(L.glow[1]); gl.property("Glow Intensity").setValue(L.glow[2]);
			var no = ad.property("ADBE Effect Parade").addProperty("ADBE Noise"); no.property("Amount of Noise").setValue(L.grain); try { no.property("Use Color Noise").setValue(0); } catch (e4) { }
			ad.enabled = false;
			// comp LUT: HALD → phần màu (không vignette / sharpen / glow / grain)
			var lc = app.project.items.addComp("LUT " + L.id + " · " + L.ten, 512, 512, 1, 1 / 30, 30); lc.parentFolder = folder("14_GRADE");
			var hl = lc.layers.add(HALD); var la = lc.layers.addSolid([0, 0, 0], "mau", 512, 512, 1, 1 / 30); la.adjustmentLayer = true; colorFx(la, L, true);
			lc.saveFrameToPng(0, new File("C:/Users/ceomg/viet-work/tram5/grade/hald_look" + L.id + ".png"));
		}
		app.project.save(); log("xong 3 look trong GOC (dang tat) + 3 comp LUT");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("grade");
})();
