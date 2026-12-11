// TRAM 5 · thay placeholder "prompt đi xin" bằng 2 clip Kling 4.0 (Việt duyệt 16/11)
//   MG4 "M4 xau" = cận K1 (3,958–6,04 s), kéo chậm 212 % cho đủ 4,33 s hiện thẻ
//   MG1c History 6 ô = shot thật của K1 / K2 (bỏ mosaic / blur / tint giả)
// Sửa tại chỗ trong precomp "THE …" → mọi comp tổng (P2_TR_MIX, P2_TR_A/B/C) nhận luôn. Dựng lại p2_anim_1/2 thì phải chạy lại file này.
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5.jsx");
(function () {
	try {
		var pf = new File(R5 + "_AE/TRAM5.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		var FT = R5 + "_AE/footage/broll_xin/";
		var K1 = imp(FT + "K1_prompt-di-xin_4292a9df.mp4", "K1_prompt-di-xin_4292a9df.mp4");
		var K2 = imp(FT + "K2_prompt-di-xin_592a0b0f.mp4", "K2_prompt-di-xin_592a0b0f.mp4");
		function countName(nm) { var n = 0; for (var i = 1; i <= app.project.numItems; i++) if (app.project.item(i).name == nm) n++; return n; }
		function swap(host, lname, item, t0, w, h) {
			var L = host.layer(lname); if (!L) throw new Error("khong thay lop '" + lname + "' trong " + host.name);
			var pc = L.source, v = pc.layer("clip");
			v.replaceSource(item, false); v.audioEnabled = false;
			var ef = v.property("ADBE Effect Parade"); for (var i = ef.numProperties; i >= 1; i--) ef.property(i).remove();
			sc(v, Math.max(w / item.width, h / item.height) * 100); pos(v, w / 2, h / 2); v.startTime = -t0;
			return L;
		}
		var out = [];
		// ---- MG4 ----
		var M4 = findItem("P2_MG4"); out.push("P2_MG4 x" + countName("P2_MG4"));
		var bd = swap(M4, "M4 xau · clip", K1, 3.876, 900, 1260); bd.stretch = 212; out.push("M4 xau = K1 t0 3.876 stretch 212");
		// ---- MG1c ----
		var SC = findItem("P2s MG1c History"); out.push("P2s MG1c History x" + countName("P2s MG1c History"));
		var MAP = [[K1, 1.10], [K2, 0.55], [K1, 3.26], [K2, 1.05], [K1, -1.10], [K2, 2.30]];
		for (var i = 0; i < 6; i++) {
			var tl = swap(SC, "M1c gen " + i + " · clip", MAP[i][0], MAP[i][1], 304, 410);
			var pe = tl.property("ADBE Effect Parade"); for (var j = pe.numProperties; j >= 1; j--) if (pe.property(j).matchName == "ADBE Tint") pe.property(j).remove();
			out.push("o " + i + " = " + MAP[i][0].name.substr(0, 2) + " t0 " + MAP[i][1]);
		}
		app.beginSuppressDialogs(); app.project.save(); app.endSuppressDialogs(false);
		log(out.join(" | "));
	} catch (e) { log("ERROR " + e.toString() + " @" + e.line); }
	done("thaybx");
})();
