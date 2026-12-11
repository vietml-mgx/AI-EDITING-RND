// TRAM 5 · sửa lỗi 7:29 (frame 239 = drop, mở T1): iris có khoá đầu scale 1% đúng frame 239 → T1 gần như vô hình
// → lộ 1 frame bản cắt thô (vòng tròn + quầng mờ trên nền đen). Sửa tại chỗ trong P2_TR_MIX:
//  1) dời iris matte + viền iris sớm 1 frame (khoá đầu 238 → frame 239 đã mở bằng bước thứ 2)
//  2) thêm lớp đen "T1 nen den" 239–249 ngay dưới MG T1 để không bao giờ lộ cắt thô quanh iris
// Chạy 1 lần (có chốt chống chạy lặp). p2_tong_mix.jsx cũng đã sửa giống vậy cho lần dựng lại.
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5.jsx");
(function () {
	try {
		var pf = new File(R5 + "_AE/TRAM5.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		var C = findItem("P2_TR_MIX"), T0 = 239, fr = 1 / 30;
		var ir = C.layer("T1 iris matte"), irr = C.layer("T1 iris vien"), t1 = C.layer("MG T1");
		if (!ir || !irr || !t1) throw new Error("thieu lop iris/T1");
		if (C.layer("T1 nen den")) { log("da sua truoc do, bo qua dich iris"); }
		else {
			ir.startTime = ir.startTime - fr; irr.startTime = irr.startTime - fr;
			ir.inPoint = T0 * fr; ir.outPoint = 314 * fr;
			irr.inPoint = T0 * fr; irr.outPoint = (T0 + 11) * fr;
			irr.property("ADBE Transform Group").property("ADBE Opacity").expression = "var f = time * 30 - " + (T0 - 1) + "; 100 * Math.max(0, 1 - f / 10)";
			var bk = C.layers.addSolid([0, 0, 0], "T1 nen den", 1080, 1920, 1); bk.inPoint = T0 * fr; bk.outPoint = (T0 + 11) * fr; bk.audioEnabled = false;
			bk.moveAfter(t1);
		}
		var sk = ir.property("ADBE Transform Group").property("ADBE Scale");
		var info = []; for (var k = 1; k <= sk.numKeys; k++) info.push(Math.round(sk.keyTime(k) * 30) + ":" + Math.round(sk.keyValue(k)[0]));
		log("iris keys " + info.join(" ") + " | scale@239=" + Math.round(sk.valueAtTime(T0 * fr, false)[0]) + " @240=" + Math.round(sk.valueAtTime((T0 + 1) * fr, false)[0]));
		app.beginSuppressDialogs(); app.project.save(); app.endSuppressDialogs(false);
		var OUT = "C:/Users/ceomg/viet-work/tram5/loi729/sua/"; new Folder(OUT).create();
		for (var f = 236; f <= 250; f++) C.saveFrameToPng(f * fr, new File(OUT + "f" + f + ".png"));
		log("sua 729 xong, da chup 236-250");
	} catch (e) { log("ERROR " + e.toString() + " @" + e.line); }
	done("sua729");
})();
