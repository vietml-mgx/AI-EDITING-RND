// c2_batden.jsx — v03 · bar 5–8 (frame 160–320): TẮT → BẬT ĐÈN (chớp hổ phách ↔ teal như ref 2 ở 5,0–6,0 s) → kim quét đổi câu → glitch → DROP: khối "khung hình kính" 3D.
// Khối kính render sẵn bằng Blender (05_SCRIPT\v03\blender\kinh.py) thành 3 chuỗi PNG có alpha: R1 bay vào · R2 cận cảnh cầu sáng nhập vào kính · R3 tách 4 lớp.
$.evalFile("G:/Duc Viet/MagentX/TEST ANIMATION/1311/AIMM_BAT-DEN_AE-test/05_SCRIPT/v03/kit3.jsx");
(function () {
	app.beginUndoGroup("V3 BATDEN");
	try {
		var C = readJSON(ROOT + "05_SCRIPT/copy.json"), i;
		var CX = 540, CY = 900, R = 400;
		// lịch chớp đèn: [frame, am (100 hổ phách … 0 teal), den]
		var FLK = [[160, 100, 0], [170, 100, 100], [171, 100, 0], [172, 0, 100], [175, 100, 100], [177, 60, 22], [178, 42, 100], [180, 0, 100]];
		function flick(ctl) { var ka = [], kdn = []; for (var q = 0; q < FLK.length; q++) { ka.push([FLK[q][0], FLK[q][1], "h"]); kdn.push([FLK[q][0], FLK[q][2], "h"]); } K(S_(ctl, "am"), ka); K(S_(ctl, "den"), kdn); }

		// ===== UI phẳng: mặt đồng hồ + 2 câu, kim quét làm wipe =====
		var u = newComp("V3_ON_UI", W, H, 960, "2_PHAN-TU");
		var uc = nul(u, "CTRL"); slider(uc, "am", 100); slider(uc, "den", 0); flick(uc);
		var D = dial3(u, uc, CX, CY, R, 170, 200);
		var A0 = 205, SW0 = 184, SW1 = 195;      // kim quét 1 vòng 184→195 (chậm–nhanh–chậm), bắt đầu từ góc A0
		K(R_(D.hand), [[170, -42, "h"], [172, 22, "h"], [175, -12, "h"], [178, 150, "h"], [180, A0 - 6, "l"], [SW0, A0, "e"], [SW1, A0 + 360, "l"], [200, A0 + 366, "h"]]);
		var fl = ellL(u, "loe mat dong ho", { w: R * 2 - 12, fill: "#9CFFE0", px: CX, py: CY }); span(fl, 170, 200); K(O_(fl), [[170, 0, "h"], [180, 12, "q"], [190, 0, "h"], [SW1 - 1, 12, "q"], [200, 3, "h"]]); fl.moveAfter(D.rim);
		function line(name, s, f0, f1, cw) {
			var t = txt(u, name, s, { size: 62, color: "#FFFFFF", x: CX, y: CY + 22, em: { color: LIME, mult: 1.12 } }); span(t, f0, f1);
			var w = fx(t, "ADBE Radial Wipe", { "Start Angle": A0, "Wipe Center": [CX, CY], "Feather": 0 }, "kim quet wipe");
			try { w.property("Wipe").setValue(cw ? 1 : 2); } catch (e) { log("wipe dir " + e); }
			K(w.property("Transition Completion"), cw ? [[SW0, 0, "e"], [SW1, 100, "h"]] : [[SW0, 100, "e"], [SW1, 0, "h"]]);
			return t;
		}
		var ta = line("T5a", C.t5a, 172, SW1 + 1, true); landIn(ta, 172, 3, 112, 20); txtGlow(ta, null, 34, 0.6);
		var tb = line("T5b", C.t5b, SW0, 200, false); txtGlow(tb, null, 40, 0.75); creep(tb, 2.2);
		sparks3(u, CX - 150, CY - 10, 191, "#FFFFFF", 5); sparks3(u, CX + 170, CY + 30, 192, "#D9FFF3", 5);

		// ===== sân khấu 3D =====
		var c = newComp("V3_ON", W, H, 960, "1_CANH"), ctrl = ctrl3(c);
		stage3(c, ctrl, 160, 320, { cx: 540, cy: 960 });
		flick(ctrl);
		// sau DROP: đèn nháy theo khối kính (cầu nhập vào kính ở ~258–262)
		K(S_(ctrl, "den"), [[200, 135, "q"], [212, 100, "h"], [255, 100, "i"], [261, 132, "q"], [276, 100, "h"]]);
		K(S_(ctrl, "khau"), [[160, 46, "h"]]); K(S_(ctrl, "focusZ"), [[160, 0, "h"]]); K(S_(ctrl, "rung"), [[160, 0.5, "h"], [200, 1.1, "h"]]);
		var ul = add(c, u, "UI BAT DEN (phang, dat nghieng)"); set3D(ul, 540, 960, 0, -7, 10, -1.5); span(ul, 170, 200); glow(ul, 60, 60, 0.6);
		// glitch trước DROP (ref 2: 4 frame khối pixel → trắng → đen)
		var g1 = glitch3(c, 194, 198, 5), g2 = glitch3(c, 195, 198, 11); g2.blendingMode = BlendingMode.DIFFERENCE; pos(g2, 548, 960);
		K(O_(g1), [[194, 78, "h"], [195, 100, "h"], [197, 92, "h"]]);
		var wf = solid(c, "trang 198", "#EFFFFA"); span(wf, 198, 199); var bk = solid(c, "den 199", "#000000"); span(bk, 199, 200);
		// --- khối kính ---
		var KD = ROOT + "02_PROJECT-AE/footage/kinh/"; log("xoa footage kinh cu: " + purgeFolder("3_KINH-3D"));
		function seq(tag, f0, f1, name) {
			var first = new File(KD + tag + "/" + tag + "_0000.png"); if (!first.exists) { log("THIEU chuoi " + tag); return null; }
			delItem(tag + "_[0000-0043].png");
			var io = new ImportOptions(first); io.sequence = true; io.forceAlphabetical = false; var it = app.project.importFile(io); log(tag + " → " + it.name + " · " + Math.round(it.duration * 24) + " frame"); it.parentFolder = folder("3_KINH-3D");
			try { it.mainSource.conformFrameRate = 24; it.mainSource.alphaMode = AlphaMode.STRAIGHT; } catch (e) { log("seq " + e); }
			var halo = ellL(c, "quang sau kinh " + tag, { w: 900, h: 1200, fill: "#19E0B0", px: 540, py: 980 }); blur(halo, 260); halo.blendingMode = BlendingMode.SCREEN; span(halo, f0, f1); set3D(halo, 540, 980, 300);
			K(O_(halo), [[f0, 0, "q"], [f0 + 8, 17, "h"]]);
			var l = add(c, it, name); l.startTime = F(f0); l.inPoint = F(f0); l.outPoint = F(f1); set3D(l, 540, 960, 0);
			glow(l, 90, 46, 0.22);
			return l;
		}
		var h1 = seq("R1", 200, 240, "KINH R1 · bay vao + cau sang toi");
		var h2 = seq("R2", 240, 280, "KINH R2 · can canh, cau nhap vao kinh");
		var h3 = seq("R3", 280, 320, "KINH R3 · tach 4 lop quyet dinh");
		if (h1) { pos(h1, 540, 1030, 0); creep(h1, 1.0); }
		if (h2) { creep(h2, 1.6); }
		if (h3) { pos(h3, 540, 1040, 0); }
		// loé ở DROP và ở mỗi cú đổi góc
		function flash(f, a, n, col) { var s = solid(c, "loe " + f, col || "#DFFFF6"); s.blendingMode = BlendingMode.ADD; span(s, f, f + n + 1); K(O_(s), [[f, a, "x"], [f + n, 0, "h"]]); return s; }
		flash(200, 56, 9, "#BFFFF0"); flash(240, 26, 5); flash(280, 30, 6); flash(260, 22, 10, "#8CFFD8");
		var cam = cam3(c, ctrl);
		// máy: 170–199 đẩy tới liền; 200 nhảy góc (cắt) rồi bung–hãm; 240, 280 cắt góc; cuối dồn tốc vào cú cắt 320
		K(CP(cam, "pos"), [[160, [470, 1010, -2040], "c"], [199, [600, 940, -1900], "h"],
			[200, [540, 1040, -2190], "x"], [214, [540, 968, -1905], "l"], [239, [552, 956, -1868], "h"],
			[240, [500, 990, -1960], "l"], [279, [560, 950, -1880], "h"],
			[280, [540, 960, -1840], "q"], [300, [540, 968, -1930], "a"], [319, [540, 980, -1420], "h"]], { arc: true });
		K(CP(cam, "poi"), [[160, [540, 950, 0], "l"], [199, [540, 944, 0], "h"], [200, [540, 960, 0], "l"], [319, [540, 966, 0], "h"]]);
		c.motionBlur = true; c.shutterAngle = 180; ul.motionBlur = true;
		log("V3_ON xong: UI " + u.numLayers + " layer, canh " + c.numLayers + " layer");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line + " " + (e.fileName || "")); }
	app.endUndoGroup();
	done("c2");
})();
