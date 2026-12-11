// sf_all.jsx — v03 · STYLEFRAME (ảnh tĩnh) cho các cảnh chưa dựng chuyển động, để Việt duyệt look + bố cục trước khi làm đủ 40 s.
// Mỗi comp SF_x dài 48 frame, lấy ảnh ở frame 24. Không có hình người: chỉ chữ, UI, vật thể kính, đường nối chấm (DNA ref 2).
$.evalFile("G:/Duc Viet/MagentX/TEST ANIMATION/1311/AIMM_BAT-DEN_AE-test/05_SCRIPT/v03/kit3.jsx");
(function () {
	app.beginUndoGroup("V3 STYLEFRAME");
	try {
		var C = readJSON(ROOT + "05_SCRIPT/copy.json"), i, EM = { color: LIME, mult: 1.12 };
		function sf(name, am) {
			var c = newComp(name, W, H, 48, "5_STYLEFRAME"), ctrl = ctrl3(c); stage3(c, ctrl, 0, 48, { cx: 540, cy: 960 });
			S_(ctrl, "am").setValue(am || 0); S_(ctrl, "khau").setValue(55); S_(ctrl, "rung").setValue(0);
			return { c: c, ctrl: ctrl };
		}
		function fin(o, camPos) { var cam = cam3(o.c, o.ctrl); CP(cam, "pos").setValue(camPos || [540, 960, -1870]); var lk = adj(o.c, "LOOK"); glow(lk, 78, 60, 0.28); fx(lk, "ADBE Noise", { "Amount of Noise": 3.5, "Noise Type": 0 }); fx(lk, "CC Vignette", { "Amount": 60 }); }
		function t2(c, a, b, y, sa, sb, em, colA) {
			var la = txt(c, "chu a", a, { size: sa, color: colA || "#FFFFFF", x: 540, y: y, em: em || EM }); txtGlow(la, null, 40, 0.65);
			if (b) { var lb = txt(c, "chu b", b, { size: sb || sa, color: "#FFFFFF", x: 540, y: y + (sb || sa) * 1.24, em: em || EM }); txtGlow(lb, null, 40, 0.65); }
		}
		function dots(c, pts, col) { var l = shp(c, "duong noi cham"); addPath(l, pts, { closed: false, stroke: col || "#BFFFF0", sw: 5, strokeOp: 90, cap: 1, dash: [0.5, 15], name: "noi" }); pos(l, 0, 0); return l; }

		// SF_01 · HOOK (bar 1–2, hổ phách): "5 tool AI. 0 video dùng được." + trục 5 tool có đốm sáng chạy (ref 2: trục tháng 0,8–3 s)
		var o = sf("SF_01_HOOK", 100), c = o.c, AEM = { color: "#FFC93C", mult: 1.12 };
		t2(c, C.t1a, C.t1b, 800, 88, 88, AEM, "#FFF6DE");
		var ty = 1180, xs = [150, 345, 540, 735, 930];
		rectL(c, "truc mo", { w: 1400, h: 2, fill: "#FFFFFF", fillOp: 16, px: 540, py: ty });
		var tr = rectL(c, "vet sang", { w: 760, h: 4, fill: "#FFC93C", px: 735 - 380, py: ty }); fx(tr, "ADBE Linear Wipe", { "Transition Completion": 40, "Wipe Angle": 90, "Feather": 500 }); glow(tr, 20, 30, 1.6);
		var sp = ellL(c, "dom sang", { w: 26, fill: "#FFF1C2", px: 735, py: ty }); glow(sp, 10, 60, 2.6);
		for (i = 0; i < 5; i++) { var lit = i <= 3; rectL(c, "vach tool " + i, { w: 2, h: 22, fill: "#FFFFFF", fillOp: lit ? 80 : 30, px: xs[i], py: ty + 24 }); var tl = txt(c, "tool " + (i + 1), "tool " + (i + 1), { size: 30, color: lit ? "#FFE7B5" : "#8A7A55", x: xs[i], y: ty + 84, track: 20 }); if (i == 3) txtGlow(tl, null, 26, 0.8); }
		fin(o, [500, 1000, -1900]);

		// SF_07 · 4 BƯỚC (bar 9–12): khối 4 lớp kính + panel UI nghiêng có DOF, đường chấm nối lớp đang nói với panel
		o = sf("SF_07_BUOC", 0); c = o.c;
		txt(c, "nhan buoc", C.steps[1][0], { size: 36, color: LIME, x: 540, y: 322, track: 60 }); txtGlow(txt(c, "chu buoc", C.steps[1][1], { size: 68, color: "#FFFFFF", x: 540, y: 424, em: EM }), null, 40, 0.65);
		var k3 = findItem("R3_[0000-0043].png");
		if (k3) { var hl = add(c, k3, "khoi 4 lop"); hl.startTime = F(24 - 43); set3D(hl, 300, 1090, 0); sc(hl, 72, 72); glow(hl, 90, 46, 0.22); } else log("SF_07: chua co R3");
		var ps = findItem("P_STEP2");
		if (ps) { var pl = add(c, ps, "panel 02 visual"); pl.startTime = F(24 - 386); set3D(pl, 770, 1200, -260, 4, -26, 0); sc(pl, 96, 96); glow(pl, 75, 40, 0.3); }
		dots(c, [[330, 1090], [450, 1020], [575, 1060]], LIME); ellL(c, "cham noi", { w: 16, fill: LIME, px: 330, py: 1090 }); glow(c.layer("cham noi"), 10, 30, 2);
		for (i = 0; i < 4; i++) { var on = i == 1; var nb = txt(c, "so buoc " + i, "0" + (i + 1), { size: 30, color: on ? LIME : "#6FAFA6", x: 396 + i * 96, y: 1640, track: 40 }); rectL(c, "gach buoc " + i, { w: 64, h: 3, r: 1.5, fill: on ? LIME : "#FFFFFF", fillOp: on ? 100 : 22, px: 396 + i * 96, py: 1668 }); }
		S_(o.ctrl, "focusZ").setValue(-120); S_(o.ctrl, "khau").setValue(90); fin(o, [600, 990, -1870]);

		// SF_08 · SHOWCASE (bar 13): bảng danh sách nghiêng trong không gian (ref 2: 31,4 s) — không dùng hình người
		o = sf("SF_08_SHOWCASE", 0); c = o.c;
		t2(c, C.t13a, C.t13b, 372, 84, 84);
		var tb = panelComp("P_BANG_V3", 900, 760, 30, function (pc, x0, y0) {
			txt(pc, "tieu de bang", "showcase", { size: 30, color: LIME, just: "l", x: x0 + 44, y: y0 + 66, track: 40 }); txt(pc, "dem", "50+", { size: 30, color: "#BFFFF0", just: "r", x: x0 + 856, y: y0 + 66, track: 20 });
			rectL(pc, "vach dau", { w: 812, h: 1.5, fill: "#FFFFFF", fillOp: 12, px: x0 + 450, py: y0 + 92 });
			var cols = ["#19E0B0", "#0FA58F", "#3DF5C0", "#0A6B7A", "#19E0B0", "#0FA58F", "#3DF5C0"], ws = [300, 240, 330, 210, 280, 250, 310];
			for (var r = 0; r < 7; r++) {
				var yy = y0 + 150 + r * 86;
				var th = rectL(pc, "o hinh " + r, { w: 96, h: 56, r: 10, fill: cols[r], fillOp: 55, px: x0 + 92, py: yy }); fx(th, "ADBE Ramp", { "Start of Ramp": [x0 + 44, yy - 28], "Start Color": hex(cols[r]), "End of Ramp": [x0 + 140, yy + 28], "End Color": hex("#041417") });
				txt(pc, "so " + r, (r < 9 ? "0" : "") + (r + 1), { size: 24, color: "#7FBFB4", just: "l", x: x0 + 166, y: yy + 8, track: 30 });
				rectL(pc, "ten " + r, { w: ws[r], h: 12, r: 6, fill: "#FFFFFF", fillOp: 62, px: x0 + 230 + ws[r] / 2, py: yy - 8 }); rectL(pc, "mo ta " + r, { w: ws[r] * 0.6, h: 8, r: 4, fill: "#FFFFFF", fillOp: 22, px: x0 + 230 + ws[r] * 0.3, py: yy + 14 });
				rectL(pc, "nhan " + r, { w: 112, h: 34, r: 17, stroke: "#3DF5C0", sw: 1.5, strokeOp: 70, fill: "#3DF5C0", fillOp: r == 2 ? 90 : 10, px: x0 + 790, py: yy });
				rectL(pc, "vach " + r, { w: 812, h: 1, fill: "#FFFFFF", fillOp: 8, px: x0 + 450, py: yy + 43 });
			}
		});
		var tbl = add(c, tb, "bang showcase (nghieng)"); tbl.startTime = 0; set3D(tbl, 560, 1250, 120, 30, -17, 5); sc(tbl, 108, 108); glow(tbl, 70, 44, 0.4);
		S_(o.ctrl, "focusZ").setValue(60); S_(o.ctrl, "khau").setValue(150); fin(o, [520, 1020, -1870]);

		// SF_09 · CÂU CỦA HIẾU (bar 14–15): chỉ chữ, câu chốt to (ref 2: "not months" 36,4 s), không ảnh
		o = sf("SF_09_QUOTE", 0); c = o.c;
		txt(c, "q1", C.q1, { size: 56, color: "#BFE9E0", x: 540, y: 800 });
		txtGlow(txt(c, "q2", C.q2, { size: 108, color: "#FFFFFF", x: 540, y: 950, em: { color: LIME, mult: 1.1 } }), null, 60, 0.9);
		rectL(c, "vach ten", { w: 64, h: 2, fill: LIME, px: 540, py: 1056 });
		txt(c, "ten", C.hieu + " · " + C.hieuRole, { size: 30, color: "#8FCFC4", x: 540, y: 1112, track: 30 });
		fin(o);

		// SF_10 · LỘ TRÌNH (bar 16–17): 4 level nối bằng đường chấm về 1 điểm (ref 2: S · S · P 22 s)
		o = sf("SF_10_LOTRINH", 0); c = o.c;
		t2(c, C.t15a, C.t15b, 372, 84, 84);
		var lx = [165, 415, 665, 915], ly = 990;
		for (i = 0; i < 4; i++) {
			var on2 = i == 0, L = txt(c, "L" + (i + 1), "L" + (i + 1), { size: 150, color: on2 ? LIME : "#9FEFDF", x: lx[i], y: ly }); txtGlow(L, null, on2 ? 60 : 30, on2 ? 1.0 : 0.4); if (!on2) op(L, 62);
			var nm = C.levels[i][0].replace(/^L\d\s*/, ""); txt(c, "ten L" + (i + 1), nm, { size: 25, color: on2 ? "#FFFFFF" : "#7FBFB4", x: lx[i], y: ly + 70, track: 10 });
			dots(c, [[lx[i], ly + 112], [lx[i] + (540 - lx[i]) * 0.45, ly + 290], [540, ly + 400]], on2 ? LIME : "#BFFFF0");
		}
		var hub = ellL(c, "diem hoi tu", { w: 26, fill: LIME, px: 540, py: ly + 400 }); glow(hub, 10, 50, 2.4);
		fin(o);

		// SF_11 · LEVEL 1 + GIÁ (bar 18–20): số lớn có vòng chấm (ref 2: "<30 mins" 19,6 s)
		o = sf("SF_11_GIA", 0); c = o.c;
		txt(c, "l1a", C.l1a, { size: 34, color: LIME, x: 540, y: 420, track: 60 });
		for (i = 0; i < 3; i++) txtGlow(txt(c, "l1b " + i, C.l1b[i], { size: 64, color: "#FFFFFF", x: 540, y: 540 + i * 84, em: EM }), null, 36, 0.6);
		var pr = txt(c, "gia", C.price, { size: 270, color: LIME, x: 540, y: 1180, track: -20 }); txtGlow(pr, null, 80, 1.0);
		var rg = shp(c, "vong cham"); addEll(rg, { w: 760, stroke: "#D9FF4D", sw: 5, strokeOp: 75, cap: 1, dash: [1, 22], name: "vong" });
		var trm = rg.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim"); trm.property("ADBE Vector Trim End").setValue(64); pos(rg, 540, 1090); rot(rg, -120);
		txt(c, "l1c", C.l1c, { size: 28, color: "#8FCFC4", x: 540, y: 1560, track: 10 });
		fin(o);

		// SF_12 · CTA (bar 21–24): lockup + nút + con trỏ "bạn" click có tia sáng (ref 2: 38,6–41 s)
		o = sf("SF_12_CTA", 0); c = o.c;
		var typo = findItem("Typo-07.png");
		if (typo) { var ty2 = add(c, typo, "LOCKUP AI MEDIA MASTERY"); ty2.startTime = 0; T(ty2).property("ADBE Anchor Point").setValue([2163.5, 2250]); pos(ty2, 540, 800); sc(ty2, 21); glow(ty2, 70, 50, 0.45); } else t2(c, "AI MEDIA MASTERY", null, 800, 90);
		txt(c, "by", C.by, { size: 30, color: "#BFE9E0", x: 540, y: 1082, track: 40 });
		var bx = 540, by = 1260; var bfill = rectL(c, "nut CTA", { w: 540, h: 120, r: 22, fill: LIME, px: bx, py: by }); glow(bfill, 60, 50, 0.6);
		txt(c, "chu nut", C.cta, { size: 44, color: "#0B1A12", x: bx, y: by + 15, track: 0 });
		ripple3(c, bx + 120, by + 20, 21, LIME, 520, 14); sparks3(c, bx + 120, by + 20, 20, "#FFFFFF", 8);
		var cr = cursor3(c, "CON TRO ban", { tag: true }); pos(cr, bx + 120, by + 20); txt(c, "chu ban", C.ban, { size: 24, color: "#0B1A12", x: bx + 182, y: by + 90, track: 10 });
		txt(c, "site", C.site, { size: 36, color: "#FFFFFF", x: 540, y: 1480, track: 20 });
		fin(o);
		log("STYLEFRAME xong");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line + " " + (e.fileName || "")); }
	app.endUndoGroup();
	done("sf");
})();
