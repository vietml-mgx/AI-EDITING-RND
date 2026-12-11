// kitT.jsx — bộ đồ nghề After Effects cho TRAM 2 "video AI càng mờ càng tốt" (14/11/2026).
// Nạp kit.jsx + kit3.jsx (bản chép từ dự án BẬT ĐÈN) rồi đổi hằng số và thêm: chữ hiện THEO TỪNG TỪ đúng lúc nói, cụm chữ kiểu Việt Mỏi Lưng xếp theo @ant.lon,
// hộp nhãn (L3), chữ sau đầu (matte), khung hình A-roll (punch / push bằng keyframe), look xem thử.
$.evalFile("G:/Duc Viet/MagentX/TRAM/2/QC/_AE/script/jsx/kit3.jsx");
FPS = 30; W = 1080; H = 1920;
ROOT = "G:/Duc Viet/MagentX/TRAM/2/QC/_AE/";
SCR = "C:/Users/ceomg/AppData/Local/Temp/viet-tram-work/ae/";
var JS = ROOT + "script/", FOOT = ROOT + "footage/";
MINT = "#00F7A9"; TEAL = "#0B6E6A";
var TEALD = "#022A32", KEM = "#F4F1EA", DUR = 1675;
var _WORDS = null;
function words() { if (!_WORDS) _WORDS = readJSON(JS + "words.json"); return _WORDS; }
function fr(t) { return Math.round(t * FPS); }
// frame bắt đầu của các từ thứ a..b (đếm từ 0 trong đoạn seg)
function wf(seg, a, b) { var ws = words(), out = [], k = 0; for (var i = 0; i < ws.length; i++) if (ws[i].seg == seg) { if (k >= a && k <= b) out.push(fr(ws[i].s)); k++; } return out; }
function w1(seg, a) { return wf(seg, a, a)[0]; }
function wEnd(seg, a) { var ws = words(), k = 0; for (var i = 0; i < ws.length; i++) if (ws[i].seg == seg) { if (k == a) return fr(ws[i].e); k++; } return 0; }

// ---------- CHỮ ----------
function rect(l) { var r = l.sourceRectAtTime(0, false); return { l: r.left, t: r.top, w: r.width, h: r.height }; }
// tạo 1 dòng chữ, đặt theo MÉP MỰC trái (al 'l') / phải ('r') / giữa ('c') tại x và đường chân chữ y
function tline(c, name, s, o) {
	var l = txt(c, name, s, { size: o.size, font: o.font || FUT, color: o.color || KEM, track: o.track === undefined ? -40 : o.track, just: "l", em: o.em });
	var r = rect(l), x = o.x || 0;
	if (o.al == "r") x = x - r.l - r.w; else if (o.al == "c") x = x - r.l - r.w / 2; else x = x - r.l;
	pos(l, x, o.y || 0);
	return l;
}
// đổi tâm xoay / phóng về giữa khối mực (để bật to từ giữa chữ) mà chữ không xê dịch
function centerAnchor(l) { var r = rect(l), p = T(l).property("ADBE Position").value, a = [r.l + r.w / 2, r.t + r.h / 2]; T(l).property("ADBE Anchor Point").setValue(a); pos(l, p[0] + a[0], p[1] + a[1]); return l; }
// mỗi TỪ hiện đúng frame của nó (wfr: mảng frame, từ thứ i dùng wfr[i]); mờ + nhoè + trồi → nét trong o.dur frame
function reveal(l, wfr, o) {
	o = o || {}; var a = _anim(l, "HIEN THEO LOI");
	_aprop(a, "ADBE Text Opacity", 0);
	var b = o.blur === undefined ? 7 : o.blur; if (b) _aprop(a, "ADBE Text Blur", [b, b]);
	_aprop(a, "ADBE Text Position 3D", [o.dx || 0, o.dy === undefined ? 14 : o.dy, 0]);
	if (o.scale) {   // từ khoá: mỗi từ phóng từ o.scale % về 100 % quanh tâm của chính từ đó
		_aprop(a, "ADBE Text Scale 3D", [o.scale, o.scale, 100]);
		try { var mo = l.property("ADBE Text Properties").property("ADBE Text More Options"); mo.property("ADBE Text Anchor Point Option").setValue(2); mo.property("ADBE Text Anchor Point Align").setValue([0, -38]); } catch (e0) { log("more options: " + e0.toString()); }
	}
	var sel = null;
	try { sel = a.property("ADBE Text Selectors").addProperty("ADBE Text Expressible Selector"); } catch (e) { log("exp selector: " + e.toString()); return l; }
	try { sel.property("ADBE Text Range Type2").setValue(o.by == "char" ? 1 : 3); } catch (e1) { log("exp sel basedOn: " + e1.toString()); }
	var code = "var T = [" + wfr.join(",") + "]; var i = Math.min(textIndex - 1, T.length - 1); var k = (time * " + FPS + " - T[i]) / " + (o.dur || 5) + "; k = Math.max(0, Math.min(1, k)); k = 1 - Math.pow(1 - k, 3); var v = 100 * (1 - k); [v, v, v]";
	try { sel.property("ADBE Text Expressible Amount").expression = code; } catch (e2) { log("exp sel amount: " + e2.toString()); }
	return l;
}
// phần chân của dòng trên tan dần để dòng dưới chồng lên (kỹ thuật overlap của Việt): rõ ở top·size trên chân chữ, hết ở bot·size dưới chân chữ
function fadeBottom(l, size, top, bot) {
	top = top === undefined ? -0.38 : top; bot = bot === undefined ? 0.06 : bot;
	var r = rect(l), mid = (top + bot) / 2 * size, fe = Math.abs(bot - top) * size;
	var m = l.property("ADBE Mask Parade").addProperty("ADBE Mask Atom"), s = new Shape();
	s.vertices = [[r.l - 500, r.t - 700], [r.l + r.w + 500, r.t - 700], [r.l + r.w + 500, mid], [r.l - 500, mid]]; s.closed = true;
	m.property("ADBE Mask Shape").setValue(s);
	try { m.property("ADBE Mask Feather").setValue([0, fe]); } catch (e) { log("mask feather: " + e.toString()); }
	return l;
}
// từ khoá đáp xuống: phóng từ s0 % + nhoè → nét, đỉnh tốc độ ở frame đầu; glow loé 4 frame rồi dịu
function kwIn(l, f0, o) {
	o = o || {}; centerAnchor(l);
	K(S_c(l), [[f0, s3(o.s0 || 128), "x"], [f0 + 7, s3(100), "h"]]);
	var b = blur(l, 0); K(b.property("Blurriness"), [[f0, o.b0 === undefined ? 22 : o.b0, "x"], [f0 + 5, 0, "h"]]);
	K(O_(l), [[f0, 0, "l"], [f0 + 2, 100, "h"]]);
	if (o.glow !== false) { var g = fx(l, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": o.gr || 46, "Glow Intensity": 0.9, "Composite Original": 1 }); if (g) K(g.property("Glow Intensity"), [[f0, 2.4, "o"], [f0 + 5, o.gi || 0.85, "h"]]); }
	l.inPoint = F(f0); return l;
}
// glow nền cho chữ nhỏ / chữ trắng (mỏng)
function softGlow(l, r, a) { fx(l, "ADBE Glo2", { "Glow Threshold": 60, "Glow Radius": r || 22, "Glow Intensity": a || 0.35 }); return l; }
// cụm chữ tan trong n frame ở f1 (mờ + lùi nhẹ)
function outSoft(l, f1, n) { n = n || 5; var v = O_(l).valueAtTime(F(f1 - n), true); K(O_(l), [[f1 - n, 100, "a"], [f1, 0, "h"]]); l.outPoint = F(f1); return l; }
// bóng đổ mềm để chữ đọc được trên nền sáng (áo kem, tường ấm)
function shade(l, o, d, s) { fx(l, "ADBE Drop Shadow", { "Opacity": (o === undefined ? 55 : o) * 2.55, "Distance": d === undefined ? 0 : d, "Softness": s === undefined ? 34 : s, "Shadow Color": hex("#00100F") }); return l; }
// gom nhiều layer vào 1 null ở (x, y) để cả cụm cùng nhích to dần (pct mỗi giây) — "không gì đứng chết"
function group(c, name, ls, x, y, f0, f1, pct) {
	var n = nul(c, name); pos(n, x, y); span(n, f0, f1);
	for (var i = 0; i < ls.length; i++) ls[i].parent = n;
	if (pct) expr(S_c(n), "k = 1 + " + (pct / 100) + " * (time - " + F(f0).toFixed(4) + "); [value[0] * k, value[1] * k]");
	return n;
}
// HỘP NHÃN (ant.lon L3): hộp bo góc màu đặc + chữ bên trong (s có thể chứa *từ nhấn* → Playfair nghiêng màu em). Tâm hộp (cx, cy).
// o: {size, box, color, em, padX, padY, r, f0, f1, wfr, sub (dòng phụ nhỏ dưới hộp), subWfr}
function boxLabel(c, id, s, cx, cy, o) {
	var size = o.size || 62, out = [];
	var t = txt(c, id + " chu", s, { size: size, font: FUT, color: o.color || KEM, track: o.track === undefined ? -30 : o.track, just: "l", em: { color: o.em || MINT, mult: o.emMult || 1.16 } });
	var r = rect(t), padX = o.padX === undefined ? size * 0.62 : o.padX, padY = o.padY === undefined ? size * 0.40 : o.padY;
	var bw = r.w + 2 * padX, bh = size * 0.92 + 2 * padY;
	var b = rectL(c, id + " hop", { w: bw, h: bh, r: o.r === undefined ? bh * 0.24 : o.r, fill: o.box || TEALD, px: cx, py: cy });
	if (o.boxOp !== undefined) op(b, o.boxOp);
	fx(b, "ADBE Drop Shadow", { "Opacity": 90, "Distance": 8, "Softness": 40, "Shadow Color": hex("#000A0A") });
	if (o.stroke) { var st = rectL(c, id + " vien", { w: bw, h: bh, r: o.r === undefined ? bh * 0.24 : o.r, stroke: o.stroke, sw: 2, strokeOp: 55, px: cx, py: cy }); out.push(st); }
	t.moveBefore(b);
	// chữ: canh giữa hộp theo khối mực ngang, theo đường chân chữ dọc
	pos(t, cx - r.l - r.w / 2, cy + size * 0.30);
	var f0 = o.f0, f1 = o.f1;
	// hộp bung kiểu squeeze: rộng 0 → 104 → 100 %, đỉnh tốc độ ở frame đầu
	K(S_c(b), [[f0, [22, 100, 100], "x"], [f0 + 6, [100, 100, 100], "h"]]); K(O_(b), [[f0, 0, "l"], [f0 + 2, 100, "h"]]); b.motionBlur = true;
	if (o.stroke) { K(S_c(out[0]), [[f0, [22, 100, 100], "x"], [f0 + 6, [100, 100, 100], "h"]]); K(O_(out[0]), [[f0, 0, "l"], [f0 + 2, 100, "h"]]); }
	if (o.wfr) reveal(t, o.wfr, { dy: 10, blur: 5, dur: 4 }); else K(O_(t), [[f0 + 2, 0, "l"], [f0 + 5, 100, "h"]]);
	out.push(b); out.push(t);
	if (o.sub) {
		var su = tline(c, id + " phu", o.sub, { size: o.subSize || 34, color: o.subColor || KEM, x: cx, y: cy + bh / 2 + (o.subSize || 34) * 1.25, al: "c", track: -20, em: { color: o.em || MINT, mult: 1.1 } });
		shade(su, 70, 0, 22); if (o.subWfr) reveal(su, o.subWfr, { dy: 8, blur: 4, dur: 4 }); out.push(su);
	}
	for (var i = 0; i < out.length; i++) span(out[i], f0, f1);
	return out;
}
// tan cả mảng layer ở f1
function outAll(ls, f1, n) { for (var i = 0; i < ls.length; i++) { try { var p = O_(ls[i]); if (p.numKeys > 0) { p.setValueAtTime(F(f1 - (n || 5)), p.valueAtTime(F(f1 - (n || 5)), true)); p.setValueAtTime(F(f1), 0); } else outSoft(ls[i], f1, n); ls[i].outPoint = F(f1); } catch (e) { log("outAll: " + e.toString()); } } }

// ---------- KHUNG HÌNH A-ROLL ----------
// FRAMING: [f0, f1, z0, z1, px, py, cx, cy] — trong đoạn [f0, f1): phóng z0 → z1 quanh điểm (px, py) của khung gốc 1080×1920, điểm đó nằm ở (cx, cy) trên comp.
var FRAMING = [];
function applyFraming(l, k) {   // k = hệ số điểm ảnh của nguồn so với khung 1080 (footage 4K: 2; matte 540: 0.5)
	var A = T(l).property("ADBE Anchor Point"), P = T(l).property("ADBE Position"), S = S_c(l), ka = [], kp = [], ks = [];
	for (var i = 0; i < FRAMING.length; i++) {
		var g = FRAMING[i];
		ka.push([g[0], [g[4] * k, g[5] * k], "h"]); kp.push([g[0], [g[6], g[7]], "h"]);
		ks.push([g[0], [100 / k * g[2], 100 / k * g[2], 100], g[8] || "l"]); ks.push([g[1] - 1, [100 / k * g[3], 100 / k * g[3], 100], "h"]);
	}
	K(A, ka); K(P, kp); K(S, ks);
	return l;
}
// ---------- LOOK xem thử (mô phỏng grade teal tối của Việt — chỉ để duyệt, lớp giao vẫn sạch) ----------
function lookAroll(c, f0, f1) {
	var a = adj(c, "LOOK xem thu (mo phong grade Viet) — TAT khi xuat lop sach"); span(a, f0, f1);
	fx(a, "ADBE Pro Levels2", null, "levels");
	fx(a, "ADBE Color Balance 2", { "Shadow Red Balance": -14, "Shadow Blue Balance": 6, "Shadow Green Balance": 2, "Midtone Red Balance": -7, "Midtone Blue Balance": 2, "Hilight Red Balance": -5, "Hilight Blue Balance": 3 });
	fx(a, "ADBE HUE SATURATION", null, "sat");
	fx(a, "ADBE CurvesCustom", null, "curves");
	fx(a, "CC Vignette", { "Amount": 62, "Angle of View": 46, "Center": [540, 900] });
	fx(a, "ADBE Noise", { "Amount of Noise": 3.2, "Noise Type": 0, "Clipping": 1 });
	return a;
}
function aeLog(tag) { done(tag); }
