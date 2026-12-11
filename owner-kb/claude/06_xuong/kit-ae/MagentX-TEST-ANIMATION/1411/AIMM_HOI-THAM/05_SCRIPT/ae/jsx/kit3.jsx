// kit3.jsx — bổ sung cho bản v03 (bám ref 2 Secureframe 85 %, không dùng hình người). Nạp kit.jsx gốc rồi thêm:
//   1. K(): bộ đặt keyframe mới — có VẬN TỐC ở key (đỉnh tốc độ đúng frame bắt đầu / frame cắt), key "đi qua" liền vận tốc, đường đi cong.
//   2. Chữ: gõ / hiện theo ký tự–từ bằng Text Animator (opacity + blur + trồi), đáp nhoè → nét, thoát nhanh.
//   3. Sân khấu 2 tông (hổ phách ↔ teal) điều khiển bằng slider, mặt đồng hồ + kim quét, glitch khối pixel, gợn click, con trỏ.
// Nguyên tắc rút từ ref 2 (xem refs\027…\DNA.md mục "Chuyển động soi từng frame"): VÀO 2–4 frame → GIỮ nhưng luôn trôi → RA tăng tốc.
$.evalFile("G:/Duc Viet/MagentX/TEST ANIMATION/1411/AIMM_HOI-THAM/05_SCRIPT/ae/jsx/kit.jsx");
var V3 = ROOT + "05_SCRIPT/v03/";
var AMBER = "#FFB81C", AMBER_D = "#C47A00", MINT = "#3DF5C0", TEAL = "#0FA58F";

// ---------- KEYFRAME v3 ----------
// ks: [[frame, value, kiểu]] — kiểu áp cho ĐOẠN bắt đầu từ key đó:
//   'x' = bung: nhanh nhất ở frame đầu rồi hãm dài (đáp)        'a' = dồn: chậm rồi nhanh nhất ở frame cuối (thoát, vào cú cắt)
//   'q' = bung nhẹ                                             'e' = chậm–nhanh–chậm mạnh (60/60)      's' = mềm (20/80)
//   'o' = hãm (12/88, vận tốc đầu 0)                           'i' = lấy đà (85/12)                    'l' = đều     'h' = giữ
//   'c' = ĐI QUA: key kế tiếp liền vận tốc (auto bezier) — dùng cho đường camera nhiều điểm, không dừng giữa chừng
// opt.arc = true: đường đi cong (spatial auto bezier) thay vì gãy khúc thẳng
var PRO = { "x": [4.4, 13, 0, 80], "a": [0, 80, 4.4, 13], "q": [2.4, 22, 0, 72], "e": [0, 60, 0, 60], "s": [0, 20, 0, 80], "o": [0, 12, 0, 88], "i": [0, 85, 0, 12], "c": [1, 33, 1, 33] };
function _dist(a, b) { if (!(a instanceof Array)) return Math.abs(b - a); var s = 0; for (var j = 0; j < a.length; j++) s += (b[j] - a[j]) * (b[j] - a[j]); return Math.sqrt(s); }
function K(p, ks, opt) {
	opt = opt || {}; var n = ks.length, i, j, d = _dims(p), sp = false;
	try { sp = p.isSpatial; } catch (e0) { }
	for (i = 0; i < n; i++) p.setValueAtTime(F(ks[i][0]), ks[i][1]);
	function sspeed(i0, jj) {
		var dt = F(ks[i0 + 1][0] - ks[i0][0]); if (dt <= 0) return 0;
		if (sp) return _dist(ks[i0][1], ks[i0 + 1][1]) / dt;
		var a = ks[i0][1], b = ks[i0 + 1][1]; return ((a instanceof Array) ? (b[jj] - a[jj]) : (b - a)) / dt;
	}
	var ne = sp ? 1 : d;
	for (i = 0; i < n; i++) {
		var k = p.nearestKeyIndex(F(ks[i][0]));
		var mOut = ks[i][2] || "e", mIn = i > 0 ? (ks[i - 1][2] || "e") : mOut;
		var ein = [], eout = [];
		for (j = 0; j < ne; j++) {
			var so = 0, io = 33, si = 0, ii = 33;
			if (i < n - 1 && PRO[mOut]) { so = PRO[mOut][0] * sspeed(i, j); io = PRO[mOut][1]; }
			if (i > 0 && PRO[mIn]) { si = PRO[mIn][2] * sspeed(i - 1, j); ii = PRO[mIn][3]; }
			if (isNaN(si) || isNaN(so)) { log("K: toc do NaN o " + p.name + " (" + (p.parentProperty ? p.parentProperty.name : "") + ") key " + i + " → dat 0"); if (isNaN(si)) si = 0; if (isNaN(so)) so = 0; }
			ein.push(new KeyframeEase(si, Math.max(0.1, ii))); eout.push(new KeyframeEase(so, Math.max(0.1, io)));
		}
		var ti = (mIn == "l") ? KeyframeInterpolationType.LINEAR : KeyframeInterpolationType.BEZIER;
		var to = (mOut == "l") ? KeyframeInterpolationType.LINEAR : (mOut == "h" ? KeyframeInterpolationType.HOLD : KeyframeInterpolationType.BEZIER);
		if (mIn == "h") ti = KeyframeInterpolationType.LINEAR;
		try { p.setInterpolationTypeAtKey(k, ti, to); } catch (e1) { }
		if (ti == KeyframeInterpolationType.BEZIER || to == KeyframeInterpolationType.BEZIER) { try { p.setTemporalEaseAtKey(k, ein, eout); } catch (e2) { log("ease " + p.name + " @" + ks[i][0] + ": " + e2.toString()); } }
		if (i > 0 && i < n - 1 && mIn == "c" && mOut != "h") { try { p.setTemporalContinuousAtKey(k, true); p.setTemporalAutoBezierAtKey(k, true); } catch (e3) { } }
		if (sp) {
			try {
				if (opt.arc) p.setSpatialAutoBezierAtKey(k, true);
				else { var z = p.value.length == 3 ? [0, 0, 0] : [0, 0]; p.setSpatialTangentsAtKey(k, z, z); p.setSpatialAutoBezierAtKey(k, false); }
			} catch (e4) { }
		}
	}
	return p;
}
function P_(l) { return T(l).property("ADBE Position"); }
function S_c(l) { return T(l).property("ADBE Scale"); }
function O_(l) { return T(l).property("ADBE Opacity"); }
function R_(l) { return T(l).property("ADBE Rotate Z"); }
function s3(v) { return [v, v, 100]; }
// không gì đứng chết: scale nhích đều suốt thời gian layer sống (pct mỗi giây), cộng vào keyframe có sẵn
function creep(l, pct) { expr(S_c(l), "k = 1 + " + (pct / 100) + " * (time - inPoint); [value[0] * k, value[1] * k, value[2]]"); return l; }
// cú nhấn: co nhanh nhất đúng frame f rồi nhả có vượt đà (nút, con trỏ, cả cụm logo)
function press(l, f, lo, hi, base) { base = base || 100; K(S_c(l), [[f - 1, s3(base), "h"], [f, s3(base * lo), "x"], [f + 4, s3(base * (hi || 1.02)), "s"], [f + 9, s3(base), "h"]]); return l; }
// nhiều cú nhấn trên cùng 1 layer (fs: mảng frame)
function presses(l, fs, lo, hi, base) {
	base = base || 100; var ks = [[fs[0] - 1, s3(base), "h"]];
	for (var i = 0; i < fs.length; i++) { ks.push([fs[i], s3(base * lo), "x"]); ks.push([fs[i] + 4, s3(base * (hi || 1.02)), "s"]); ks.push([Math.min(fs[i] + 8, (i < fs.length - 1 ? fs[i + 1] - 1 : fs[i] + 8)), s3(base), "h"]); }
	K(S_c(l), ks); return l;
}

// ---------- CHỮ ----------
function _anim(l, name) { var a = l.property("ADBE Text Properties").property("ADBE Text Animators").addProperty("ADBE Text Animator"); a.name = name; return a; }
function _aprop(a, mn, v) { try { var p = a.property("ADBE Text Animator Properties").addProperty(mn); if (v !== undefined) p.setValue(v); return p; } catch (e) { log("animator prop " + mn + ": " + e.toString()); return null; } }
function _sel(a, o) {
	var s = a.property("ADBE Text Selectors").addProperty("ADBE Text Selector"), adv = s.property("ADBE Text Range Advanced");
	function set(mn, v) { try { adv.property(mn).setValue(v); } catch (e) { log("selector " + mn + ": " + e.toString()); } }
	set("ADBE Text Range Type2", o.by == "word" ? 3 : (o.by == "line" ? 4 : 1));
	set("ADBE Text Range Shape", o.shape || 2);            // 1 vuông (gõ máy), 2 ramp up (mềm)
	if (o.easeLow !== undefined) set("ADBE Text Levels Min Ease", o.easeLow);
	if (o.easeHigh !== undefined) set("ADBE Text Levels Max Ease", o.easeHigh);
	if (o.smooth !== undefined) set("ADBE Text Selector Smoothness", o.smooth);
	return s;
}
// hiện dần theo ký tự / từ: mỗi phần tử từ mờ + nhoè + lệch → nét. f0..f0+dur. o.by 'char'|'word', o.dy, o.dx, o.blur, o.type = true (gõ máy, cắt cứng)
function typeIn(l, f0, dur, o) {
	o = o || {};
	var a = _anim(l, "HIEN DAN");
	_aprop(a, "ADBE Text Opacity", 0);
	if (!o.type) { _aprop(a, "ADBE Text Blur", [o.blur === undefined ? 10 : o.blur, o.blur === undefined ? 10 : o.blur]); _aprop(a, "ADBE Text Position 3D", [o.dx || 0, o.dy === undefined ? 14 : o.dy, 0]); }
	var s = o.type ? _sel(a, { by: o.by || "char", shape: 1, smooth: 0 }) : _sel(a, { by: o.by || "char", shape: 2, easeLow: 55 });
	var off = s.property("ADBE Text Percent Offset");
	if (o.type) { s.property("ADBE Text Percent Start").setValue(0); K(s.property("ADBE Text Percent Start"), [[f0, 0, "l"], [f0 + dur, 100, "h"]]); }
	else K(off, [[f0, -100, o.mode || "q"], [f0 + dur, 100, "h"]]);
	return l;
}
// thoát nhanh: nhoè ngang + mờ + trượt, tăng tốc về cuối (3–5 frame)
function outFast(l, f1, n, dx, dy) {
	n = n || 4; var pv = P_(l).valueAtTime(F(f1 - n), true), is3 = l.threeDLayer;
	var p = is3 ? [pv[0], pv[1], pv[2]] : [pv[0], pv[1]], p2 = is3 ? [pv[0] + (dx || 0), pv[1] + (dy || 0), pv[2]] : [pv[0] + (dx || 0), pv[1] + (dy || 0)];
	var b = fx(l, "ADBE Motion Blur", null, "nhoe thoat"); // Directional Blur
	if (b) { try { b.property("Direction").setValue(dx ? 90 : 0); } catch (e) { } K(b.property("Blur Length"), [[f1 - n, 0, "a"], [f1, 60, "h"]]); }
	K(O_(l), [[f1 - n, 100, "a"], [f1, 0, "h"]]);
	K(P_(l), [[f1 - n, p, "a"], [f1, p2, "h"]]);
	l.outPoint = F(f1); return l;
}
// đáp nhoè → nét trong n frame (chữ / vật bật vào sau một cú whip): scale từ s0, blur từ b0, đỉnh tốc độ ở frame đầu
function landIn(l, f0, n, s0, b0) {
	n = n || 4;
	K(S_c(l), [[f0, s3(s0 || 118), "x"], [f0 + n + 3, s3(100), "h"]]);
	var b = blur(l, 0); K(b.property("Blurriness"), [[f0, b0 === undefined ? 26 : b0, "x"], [f0 + n, 0, "h"]]);
	K(O_(l), [[f0, 0, "l"], [f0 + 2, 100, "h"]]);
	l.inPoint = F(f0); return l;
}
function txtGlow(l, col, r, a) { try { var g = fx(l, "ADBE Glo2", { "Glow Threshold": 55, "Glow Radius": r || 38, "Glow Intensity": a || 0.7 }); } catch (e) { } return l; }

// ---------- SÂN KHẤU 2 TÔNG ----------  CTRL có slider: am (0 teal … 100 hổ phách), den (0 tắt … 100 sáng), focusZ, rung, khau
function ctrl3(c) { var n = nul(c, "CTRL"); slider(n, "focusZ", 0); slider(n, "rung", 1); slider(n, "khau", 60); slider(n, "am", 0); slider(n, "den", 100); return n; }
function stage3(c, ctrl, f0, f1, o) {
	o = o || {}; var cx = o.cx || 540, cy = o.cy || 960, i, cn = ctrl.name;
	var AM = 'thisComp.layer("' + cn + '").effect("am")(1) / 100', DEN = 'thisComp.layer("' + cn + '").effect("den")(1) / 100';
	var bg = solid(c, "nen", "#020F12"); span(bg, f0, f1);
	fx(bg, "ADBE Ramp", { "Start of Ramp": [cx, cy + 200], "Start Color": hex("#05262B"), "End of Ramp": [cx + 1200, cy - 1100], "End Color": hex("#010608"), "Ramp Shape": 2 });
	var wb = solid(c, "nen am (ho phach)", "#0B0600"); span(wb, f0, f1); expr(O_(wb), "100 * " + AM);
	function blob(name, w, h, col, x, y, bl, opE, sway) {
		var l = ellL(c, name, { w: w, h: h, fill: col, px: x, py: y }); blur(l, bl); l.blendingMode = BlendingMode.SCREEN; span(l, f0, f1);
		expr(O_(l), opE); expr(P_(l), "value + [" + sway[0] + " * Math.sin(time * " + sway[2] + "), " + sway[1] + " * Math.sin(time * " + sway[3] + " + 1)]"); return l;
	}
	// Mỗi quầng = 1 lớp to tối màu + 1 lõi nhỏ sáng, tâm đặt sát / ngoài mép khung → giữa khung vẫn tối (ref 2: aurora ôm mép, lõi gần trắng)
	var T_ = "(1 - " + AM + ") * " + DEN, A_ = AM + " * " + DEN;
	// teal: quầng mint dưới đáy + góc trên phải + trái giữa
	blob("aurora mint day", 2000, 700, "#10B08C", cx, cy + 1060, 320, "(56 + 7 * Math.sin(time * 0.8)) * " + T_, [110, 26, 0.31, 0.23]);
	blob("aurora mint day (loi)", 1050, 330, "#CFFFF2", cx + 40, cy + 1060, 170, "(46 + 8 * Math.sin(time * 0.9 + 1)) * " + T_, [150, 20, 0.27, 0.2]);
	blob("aurora teal tren phai", 1250, 1050, "#0B8C82", cx + 600, cy - 1010, 260, "(40 + 6 * Math.sin(time * 0.6 + 2)) * " + T_, [60, 50, 0.27, 0.36]);
	blob("aurora teal tren phai (loi)", 520, 420, "#7DFFD9", cx + 690, cy - 1090, 190, "(30 + 6 * Math.sin(time * 0.7)) * " + T_, [50, 40, 0.3, 0.33]);
	blob("aurora xanh trai", 760, 1000, "#0A6B7A", cx - 700, cy - 120, 240, "(24 + 5 * Math.sin(time * 0.5 + 4)) * " + T_, [40, 70, 0.22, 0.3]);
	// hổ phách: vàng đậm góc trên trái + dưới phải (ref 2: 0–5 s)
	blob("aurora vang tren trai", 1350, 1150, "#8F6E00", cx - 620, cy - 990, 300, "(60 + 8 * Math.sin(time * 0.9)) * " + A_, [70, 40, 0.33, 0.25]);
	blob("aurora vang tren trai (loi)", 620, 500, "#FFD640", cx - 740, cy - 1110, 260, "(40 + 8 * Math.sin(time * 0.8 + 2)) * " + A_, [60, 40, 0.3, 0.27]);
	blob("aurora vang duoi phai", 1600, 820, "#9C7800", cx + 520, cy + 1060, 300, "(54 + 8 * Math.sin(time * 0.7 + 1)) * " + A_, [90, 30, 0.29, 0.21]);
	blob("aurora vang duoi phai (loi)", 820, 360, "#FFEFA6", cx + 640, cy + 1130, 240, "(38 + 8 * Math.sin(time * 0.75)) * " + A_, [120, 24, 0.26, 0.19]);
	var gr = solid(c, "luoi o mo", "#000000", 4200, 4200); fx(gr, "ADBE Grid", { "Size From": 2, "Width": 150, "Border": 2.2, "Color": hex("#DFFFF4"), "Opacity": 100 }); set3D(gr, cx, cy, 2400); gr.blendingMode = BlendingMode.ADD; span(gr, f0, f1);
	expr(O_(gr), "8 * " + DEN);
	var dz = o.dustZ || [-900, -500, -100, 300, 700, 1200, 1700, 2100];
	for (i = 0; i < 26; i++) {
		var dTeal = ellL(c, "bui " + (i + 1), { w: 6 + (i % 5) * 3, fill: "#FFFFFF" }); set3D(dTeal, 0, 0, dz[i % dz.length]);
		expr(P_(dTeal), "seedRandom(" + (i + 51) + ", true); p = [random(" + (cx - 950) + ", " + (cx + 950) + "), random(" + (cy - 1500) + ", " + (cy + 1500) + ")]; [p[0] + 30 * Math.sin(time * 0.5 + " + i + "), p[1] - time * " + (10 + (i % 4) * 6) + ", " + dz[i % dz.length] + "]");
		expr(O_(dTeal), "(" + (i % 3 == 0 ? 60 : 36) + ") * " + DEN);
		var tint = fx(dTeal, "ADBE Fill", null, "mau bui");     // bụi đổi màu theo tông
		if (tint) expr(tint.property("Color"), "a = " + AM + "; t = [0.72, 1, 0.93, 1]; w = [1, 0.78, 0.25, 1]; t + (w - t) * a");
		span(dTeal, f0, f1);
	}
}
function cam3(c, ctrl) { return camera(c, ctrl, 1870); }
// xoá mọi item trong 1 thư mục project (dùng trước khi nạp lại footage)
function purgeFolder(name) { var fo = findItem(name); if (!fo || !(fo instanceof FolderItem)) return 0; var n = 0; for (var i = fo.numItems; i >= 1; i--) { try { fo.item(i).remove(); n++; } catch (e) { } } return n; }

// ---------- MẶT ĐỒNG HỒ + KIM QUÉT (ref 2: 3–6 s) ----------  trả về {dial, hand, ticks}; tâm (cx, cy), bán kính R. Màu theo slider am.
function dial3(c, ctrl, cx, cy, R, f0, f1) {
	var AM = 'thisComp.layer("' + ctrl.name + '").effect("am")(1) / 100', DEN = 'thisComp.layer("' + ctrl.name + '").effect("den")(1) / 100';
	var colE = "a = " + AM + "; t = [0.24, 0.96, 0.75, 1]; w = [1, 0.72, 0.11, 1]; t + (w - t) * a";
	var disc = ellL(c, "mat dong ho (nen)", { w: R * 2, fill: "#000000", px: cx, py: cy }); span(disc, f0, f1); expr(O_(disc), "72 * " + DEN);
	var rim = shp(c, "vanh dong ho"); addEll(rim, { w: R * 2, stroke: "#FFFFFF", sw: 5, name: "vanh" }); addEll(rim, { w: R * 2 + 46, stroke: "#FFFFFF", sw: 1.5, strokeOp: 35, name: "vanh ngoai" });
	pos(rim, cx, cy); span(rim, f0, f1); var fr = fx(rim, "ADBE Fill", null, "mau"); expr(fr.property("Color"), colE); glow(rim, 30, 40, 1.4); expr(O_(rim), "100 * " + DEN);
	var tk = shp(c, "vach chia");
	for (var i = 0; i < 12; i++) { var a = i * 30 * Math.PI / 180, r0 = R - 26, r1 = R - (i % 3 == 0 ? 70 : 48); addPath(tk, [[Math.sin(a) * r0, -Math.cos(a) * r0], [Math.sin(a) * r1, -Math.cos(a) * r1]], { closed: false, stroke: "#FFFFFF", sw: i % 3 == 0 ? 3 : 2, strokeOp: i % 3 == 0 ? 80 : 45, cap: 1, name: "vach " + i }); }
	pos(tk, cx, cy); span(tk, f0, f1); var ft = fx(tk, "ADBE Fill", null, "mau"); expr(ft.property("Color"), colE); expr(O_(tk), "100 * " + DEN);
	var hd = shp(c, "KIM QUET");
	addPath(hd, [[0, 0], [-7, -(R - 40)], [0, -(R - 8)], [7, -(R - 40)]], { closed: true, fill: "#FFFFFF", name: "kim" });
	addPath(hd, [[0, 0], [-44, -(R - 30)], [0, -(R - 8)]], { closed: true, fill: "#FFFFFF", fillOp: 9, name: "vet" });
	pos(hd, cx, cy); span(hd, f0, f1); var fh = fx(hd, "ADBE Fill", null, "mau"); expr(fh.property("Color"), colE); glow(hd, 30, 24, 0.9); hd.motionBlur = true; expr(O_(hd), "100 * " + DEN);
	return { disc: disc, rim: rim, ticks: tk, hand: hd };
}
// ---------- GLITCH KHỐI PIXEL (ref 2: 7,0–7,3 s) ----------
function glitch3(c, f0, f1, seed) {
	var g = solid(c, "GLITCH khoi pixel " + f0, "#FFFFFF"); span(g, f0, f1);
	var n = fx(g, "ADBE Fractal Noise", null, "khoi");
	if (n) {
		try { n.property("Noise Type").setValue(1); } catch (e) { log("noise type " + e); }      // Block
		try { n.property("Contrast").setValue(900); n.property("Brightness").setValue(-30); n.property("Complexity").setValue(1); } catch (e2) { log("fn " + e2); }
		var evo = null; try { evo = n.property("Evolution"); } catch (e3) { evo = null; }
		if (evo) expr(evo, "Math.floor(time * 24) * 137 + " + (seed || 3) * 53); else log("fractal noise: khong co Evolution");
	}
	sc(g, 330, 170);   // khối chữ nhật nằm ngang: phóng layer không đều thay vì chỉnh Transform bên trong hiệu ứng
	return g;
}
// ---------- GỢN CLICK ----------  vòng nở từ điểm click, nhanh nhất đúng frame click (S1)
function ripple3(c, x, y, f, col, size, n) {
	var r = shp(c, "gon click " + f); var g = addEll(r, { w: 100, stroke: col || "#FFFFFF", sw: 5, name: "vong" }); pos(r, x, y); n = n || 13;
	var e = r.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property("ADBE Vector Shape - Ellipse").property("ADBE Vector Ellipse Size");
	K(e, [[f, [40, 40], "x"], [f + n, [size || 620, size || 620], "h"]]); K(O_(r), [[f, 85, "q"], [f + n, 0, "h"]]);
	var sw = r.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property("ADBE Vector Graphic - Stroke").property("ADBE Vector Stroke Width"); K(sw, [[f, 9, "x"], [f + n, 1, "h"]]);
	span(r, f, f + n + 1); return r;
}
// tia lấp lánh quanh điểm click (ref 2: 40,0–40,3 s)
function sparks3(c, x, y, f, col, k) {
	for (var i = 0; i < (k || 7); i++) {
		var a = (i * 137.5 + 20) * Math.PI / 180, d0 = 30 + (i % 3) * 16, d1 = 120 + (i * 37 % 110);
		var s = ellL(c, "tia " + f + " " + i, { w: 9 + (i % 3) * 5, fill: col || "#FFFFFF" }); glow(s, 10, 22, 2);
		K(P_(s), [[f + (i % 3), [x + Math.cos(a) * d0, y + Math.sin(a) * d0], "x"], [f + 10 + (i % 4), [x + Math.cos(a) * d1, y + Math.sin(a) * d1], "h"]]);
		K(O_(s), [[f + (i % 3), 100, "s"], [f + 10 + (i % 4), 0, "h"]]); K(S_c(s), [[f + (i % 3), s3(130), "o"], [f + 10 + (i % 4), s3(20), "h"]]);
		span(s, f + (i % 3), f + 11 + (i % 4));
	}
}
// ---------- CON TRỎ ----------  mũi tên trắng viền tối; có nhãn "bạn" (lime) khi o.tag
function cursor3(c, name, o) {
	o = o || {}; var l = shp(c, name || "CON TRO");
	addPath(l, [[0, 0], [0, 46], [11, 36], [19, 55], [27, 51], [19, 33], [34, 33]], { closed: true, fill: "#FFFFFF", stroke: "#06161A", sw: 3, join: 1, name: "mui ten" });
	if (o.tag) {
		addRect(l, { w: 78, h: 38, r: 19, x: 62, y: 62, fill: LIME, name: "nhan" });
	}
	fx(l, "ADBE Drop Shadow", { "Opacity": 110, "Distance": 6, "Softness": 14 });
	l.motionBlur = true; return l;
}
// đường đi con trỏ: pts [[frame, [x,y]]] đi theo đường cong, hãm ở mỗi điểm dừng; xoay nhẹ theo hướng đi rồi tự thẳng lại
function cursorPath(l, pts) {
	var ks = [], rs = [];
	for (var i = 0; i < pts.length; i++) ks.push([pts[i][0], pts[i][1], pts[i][2] || "o"]);
	K(P_(l), ks, { arc: true });
	for (i = 1; i < pts.length; i++) { var dx = pts[i][1][0] - pts[i - 1][1][0]; var mid = Math.round((pts[i - 1][0] + pts[i][0]) / 2); if (pts[i][0] - pts[i - 1][0] >= 4 && Math.abs(dx) > 30) { rs.push([pts[i - 1][0], 0, "s"]); rs.push([mid, Math.max(-14, Math.min(14, dx * 0.05)), "s"]); rs.push([pts[i][0], 0, "h"]); } }
	if (rs.length) K(R_(l), rs);
	return l;
}
