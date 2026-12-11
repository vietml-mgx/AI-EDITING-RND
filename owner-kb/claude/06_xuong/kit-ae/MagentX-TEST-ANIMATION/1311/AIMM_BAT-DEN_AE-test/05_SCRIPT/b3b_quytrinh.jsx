// HỒI 3b · QUY TRÌNH 4 BƯỚC (320–480, mỗi bước 1 bar = 40 frame) → THƯ VIỆN (480–520) → NGƯỜI CẦM CỌ (520–600).
// Máy boom xuống như đi dọc một đường ống: mỗi bar đáp 1 panel (đáp có vượt đà). Preview là mỏ neo bên phải, đi theo máy trễ 3 frame.
// RACK FOCUS: nét ở panel lúc thao tác (z = -420) → kéo nét về preview (z = 0) đúng lúc hình đổi phiên bản. Mọi thao tác là kéo / rê, không click.
$.evalFile("G:/Duc Viet/MagentX/TEST ANIMATION/1311/AIMM_BAT-DEN_AE-test/05_SCRIPT/kit.jsx");
(function () {
	app.beginUndoGroup("BATDEN B3b");
	try {
		var i, k;
		var c = newComp("S3_QUYTRINH", W, H, 960, "1_CANH");
		var ctrl = ctrlNull(c);
		var Y = [960, 2660, 4360, 6060], YG = 9100, PZ = -420;
		var made = stage(c, ctrl, 320, 600, { cy: 960, gridH: 16000, gridY: 4800, dustY0: -200, dustY1: 9800 });
		expr(T(c.layer("vong cung manh")).property("ADBE Position"), 'p = thisComp.layer("MAY QUAY 3D").transform.position; [540, p[1] * 0.93 + 60, 700]');
		// đường ống + vạch (xa, mờ nhờ DOF)
		var pipe = shp(c, "duong ong"); addPath(pipe, [[0, -1500], [0, 11000]], { closed: false, stroke: "#CFFFF2", sw: 2, strokeOp: 30, name: "truc" }); addPath(pipe, [[0, -1500], [0, 11000]], { closed: false, stroke: "#CFFFF2", sw: 26, strokeOp: 22, dash: [2, 168], name: "vach" });
		set3D(pipe, 20, 0, 260); T(pipe).property("ADBE Anchor Point").setValue([0, 0]); span(pipe, 320, 520);
		// lưới showcase (2 nửa để tách ra như tấm màn ở 520)
		var G = findItem("P_GRID"), gw = G.width, gh = G.height;
		function half(name, x0, x1, dx) {
			var l = add(c, G, name); set3D(l, 540, YG, 900); span(l, 481, 600);
			var m = l.property("ADBE Mask Parade").addProperty("ADBE Mask Atom"); var sh = new Shape(); sh.vertices = [[x0, 0], [x1, 0], [x1, gh], [x0, gh]]; sh.closed = true; m.property("ADBE Mask Shape").setValue(sh);
			keys(T(l).property("ADBE Position"), [[520, [540, YG, 900], "soft"], [536, [540 + dx, YG, 1040], "hold"]]);
			return l;
		}
		half("LUOI SHOWCASE trai", 0, gw / 2, -900); half("LUOI SHOWCASE phai", gw / 2, gw, 900);
		// card Hiếu + UNDERSTONE
		var hi = add(c, findItem("P_HIEU"), "CARD HIEU"); set3D(hi, 540, YG - 350, 420); span(hi, 520, 600);
		keys(T(hi).property("ADBE Position"), [[520, [540, YG - 310, 1500], "out"], [538, [540, YG - 350, 414], "ease"], [546, [540, YG - 350, 420], "hold"]]);
		keys(T(hi).property("ADBE Rotate Y"), [[520, -16, "out"], [542, -5, "hold"]]);
		keys(T(hi).property("ADBE Opacity"), [[520, 0, "lin"], [525, 100, "hold"]]);
		var un = add(c, findItem("P_UND"), "CARD UNDERSTONE"); set3D(un, 720, YG - 20, 300); sc(un, 84); span(un, 560, 600);
		keys(T(un).property("ADBE Position"), [[560, [1500, YG - 6, 300], "out"], [571, [712, YG - 20, 300], "ease"], [578, [720, YG - 20, 300], "hold"]]);
		keys(T(un).property("ADBE Rotate Y"), [[560, 30, "out"], [574, 7, "hold"]]);
		// khung + preview neo theo máy (trễ 3 frame)
		var camP = 'thisComp.layer("MAY QUAY 3D").transform.position.valueAtTime(time - 3 / 24)';
		var fr = add(c, findItem("P_PVFRAME"), "khung preview"); set3D(fr, 790, 1090, 8); sc(fr, 96); span(fr, 320, 484);
		expr(T(fr).property("ADBE Position"), 'p = ' + camP + '; [790, p[1] + 130, 8]');
		keys(T(fr).property("ADBE Opacity"), [[320, 100, "hold"], [478, 100, "lin"], [484, 0, "hold"]]);
		var pv = add(c, findItem("PREVIEW_R"), "PREVIEW (mo neo)"); set3D(pv, 790, 1090, -6); sc(pv, 52); span(pv, 320, 480);
		expr(T(pv).property("ADBE Position"), 'p = ' + camP + '; [790, p[1] + 130, -6]');
		// card v4 bay vào lưới (480–496), đáp có vượt đà
		var fly = add(c, findItem("PREVIEW_R"), "CARD v4 bay vao luoi"); set3D(fly, 790, Y[3] + 164, -6); span(fly, 480, 600);
		keys(T(fly).property("ADBE Position"), [[480, [790, Y[3] + 164, -6], "soft"], [495, [540, YG + 26, 880], "ease"], [502, [540, YG, 894], "hold"], [520, [540, YG, 894], "soft"], [536, [540 - 900, YG, 1034], "hold"]]);
		keys(T(fly).property("ADBE Scale"), [[480, [52, 52, 100], "soft"], [495, [24.4, 24.4, 100], "ease"], [502, [25, 25, 100], "hold"]]);
		keys(T(fly).property("ADBE Rotate Z"), [[480, 0, "ease"], [488, -9, "ease"], [498, 1.5, "ease"], [504, 0, "hold"]]);
		// 4 panel bước
		for (k = 0; k < 4; k++) {
			var f0 = 320 + 40 * k;
			var pl = add(c, findItem("P_STEP" + (k + 1)), "BUOC " + (k + 1)); set3D(pl, 307, Y[k] + 60, PZ, 2, -17, 0); sc(pl, 80); span(pl, f0 - 8, f0 + 52);
			keys(T(pl).property("ADBE Position"), [[f0 - 6, [330, Y[k] + 60, PZ + 220], "out"], [f0 + 8, [307, Y[k] + 60, PZ - 12], "ease"], [f0 + 15, [307, Y[k] + 60, PZ], "hold"]]);
			keys(T(pl).property("ADBE Rotate Y"), [[f0 - 6, -30, "out"], [f0 + 10, -17, "hold"]]);
		}
		var cam = camera(c, ctrl, 1870); span(cam, 320, 600);
		var pk = [[320, [400, Y[0] - 520, -1870], "out"]], qk = [[320, [560, Y[0] - 520, 0], "out"]], fk = [[320, PZ, "hold"]];
		for (k = 0; k < 4; k++) {
			var g0 = 320 + 40 * k;
			pk.push([g0 + 8, [400, Y[k] + 16, -1870], "ease"]); pk.push([g0 + 13, [400, Y[k], -1870], "ease"]); pk.push([g0 + 34, [400, Y[k] + 34, -1870], k < 3 ? "soft" : "in"]);
			qk.push([g0 + 8, [560, Y[k] + 16, 0], "ease"]); qk.push([g0 + 13, [560, Y[k], 0], "ease"]); qk.push([g0 + 34, [560, Y[k] + 34, 0], k < 3 ? "soft" : "in"]);
			fk.push([g0 + 19, PZ, "ease"]); fk.push([g0 + 26, 0, "hold"]); fk.push([g0 + 36, 0, "ease"]); fk.push([g0 + 44, k < 3 ? PZ : 0, "hold"]);
		}
		pk.push([496, [540, YG + 22, -2620], "ease"]); pk.push([503, [540, YG, -2600], "ease"]); pk.push([520, [540, YG + 10, -2560], "soft"]); pk.push([540, [520, YG + 40, -1500], "ease"]); pk.push([600, [500, YG + 24, -1400], "hold"]);
		qk.push([496, [540, YG + 22, 0], "ease"]); qk.push([503, [540, YG, 0], "ease"]); qk.push([520, [540, YG + 10, 0], "soft"]); qk.push([540, [550, YG + 40, 0], "ease"]); qk.push([600, [556, YG + 24, 0], "hold"]);
		keys(CP(cam, "pos"), pk); keys(CP(cam, "poi"), qk);
		fk.push([484, 0, "ease"]); fk.push([496, 900, "hold"]); fk.push([520, 900, "ease"]); fk.push([536, 420, "hold"]); fk.push([562, 420, "ease"]); fk.push([572, 330, "hold"]);
		keys(S_(ctrl, "focusZ"), fk);
		keys(S_(ctrl, "khau"), [[320, 85, "hold"], [480, 85, "ease"], [500, 60, "hold"], [520, 60, "ease"], [540, 120, "hold"]]);
		keys(S_(ctrl, "rung"), [[320, 1, "hold"], [478, 1, "ease"], [490, 2, "ease"], [504, 0.8, "hold"]]);
		// con trỏ "bạn": bám điểm TAY của panel đang active, chuyển mượt sang panel sau quanh ranh giới bar
		var cu = add(c, findItem("CURSOR_BAN"), "con tro BAN"); T(cu).property("ADBE Anchor Point").setValue([22, 20]); span(cu, 322, 486);
		expr(T(cu).property("ADBE Position"),
			'f = time * 24;\n' +
			'function Q(i) { L = thisComp.layer("BUOC " + (i + 1)); p = comp("P_STEP" + (i + 1)).layer("TAY").transform.position; q = L.toComp([p[0], p[1]]); return [q[0], q[1]]; }\n' +
			'k = Math.max(0, Math.min(3, Math.floor((f - 320) / 40)));\n' +
			'j = Math.round((f - 320) / 40); b = 320 + 40 * j;\n' +
			'if (j >= 1 && j <= 3 && Math.abs(f - b) < 8) { w = ease(f, b - 8, b + 8, 0, 1); A = Q(j - 1); B = Q(j); [A[0] + (B[0] - A[0]) * w, A[1] + (B[1] - A[1]) * w]; } else Q(k);');
		keys(T(cu).property("ADBE Opacity"), [[322, 0, "lin"], [327, 100, "hold"], [478, 100, "lin"], [485, 0, "hold"]]);
		var all = [c.layer("khung preview"), c.layer("PREVIEW (mo neo)"), c.layer("CARD v4 bay vao luoi"), c.layer("CARD HIEU"), c.layer("CARD UNDERSTONE"), c.layer("LUOI SHOWCASE trai"), c.layer("LUOI SHOWCASE phai")];
		for (i = 0; i < all.length; i++) all[i].motionBlur = true;
		for (k = 1; k <= 4; k++) c.layer("BUOC " + k).motionBlur = true;
		c.motionBlur = true; c.shutterAngle = 180;
		log("B3b xong: " + c.numLayers + " layer");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line + " " + (e.fileName || "")); }
	app.endUndoGroup();
	done("b3b");
})();
