// kit5_anim.jsx — chuyển động cho TRAM 5 Phase 1 lần 2 (Việt: "clean, hiện đại, premium; chữ animation đa dạng hơn: pound up, down…")
// Mọi lối vào: gia tốc mạnh rồi thả (ease "x"), vượt nhẹ 1 nhịp rồi đáp — không nảy nhiều nhịp. Motion blur cả comp.
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5.jsx");
function spanAll(ls, f0, f1) { for (var i = 0; i < ls.length; i++) if (ls[i]) span(ls[i], f0, f1); }
function opIO(l, f0, f1, nIn, nOut) { var ks = [[f0, 0, "l"], [f0 + (nIn || 3), 100, "h"]]; if (f1 !== undefined && f1 !== null) { ks.push([f1 - (nOut || 4), 100, "a"]); ks.push([f1, 0, "h"]); } K(O_(l), ks); span(l, f0, f1 === undefined || f1 === null ? D5 : f1); return l; }
function opAll(ls, f0, f1, nIn, nOut) { for (var i = 0; i < ls.length; i++) if (ls[i]) opIO(ls[i], f0, f1, nIn, nOut); }
// nhóm bằng null tại (x,y) — con đã ở toạ độ tuyệt đối (giữ nguyên chỗ)
function grpA(nm, x, y, ls) { var n = nul(C, nm + " · cum"); pos(n, x, y); for (var i = 0; i < ls.length; i++) if (ls[i]) ls[i].parent = n; return n; }
// POUND: lao vào từ dưới (d > 0, "pound up") hoặc từ trên (d < 0, "pound down"), vượt 1 nhịp rồi đáp
function poundIn(n, f, d, sc0) {
	var p = P_(n).value; d = d === undefined ? 70 : d;
	K(P_(n), [[f, [p[0], p[1] + d], "x"], [f + 5, [p[0], p[1] - d * 0.07], "e"], [f + 10, [p[0], p[1]], "h"]]);
	K(S_c(n), [[f, s3(sc0 || 114), "x"], [f + 5, s3(98.5), "e"], [f + 10, s3(100), "h"]]);
	return n;
}
// SLAM: đập từ to xuống (như búa), dùng cho từ chốt mạnh
function slamIn(n, f, s0) { K(S_c(n), [[f, s3(s0 || 165), "x"], [f + 4, s3(95), "e"], [f + 9, s3(100), "h"]]); return n; }
// BẬT (pop) mềm
function popIn(n, f, s0) { K(S_c(n), [[f, s3(s0 || 55), "x"], [f + 6, s3(104), "e"], [f + 11, s3(100), "h"]]); return n; }
// ĐÓNG DẤU (✓ ✕ chip): to → nhỏ hơn → đáp
function stampIn(l, f) { K(S_c(l), [[f, s3(190), "x"], [f + 4, s3(90), "e"], [f + 8, s3(100), "h"]]); K(O_(l), [[f, 0, "l"], [f + 2, 100, "h"]]); return l; }
// MARKER QUÉT trái → phải: khối mọc từ mép trái, chữ hiện theo từng ký tự khi khối đi qua
function markerSweep(m, f, n) {
	n = n || 8; var b = m.box, r = b.sourceRectAtTime(0, false), p = P_(b).value;
	T(b).property("ADBE Anchor Point").setValue([r.left, r.top + r.height / 2]); pos(b, p[0] + r.left, p[1] + r.top + r.height / 2);
	K(S_c(b), [[f, [0, 100, 100], "x"], [f + n, s3(100), "h"]]);
	var L = srcText(m.t).value.text.length;
	// chữ hiện bám theo mép khối: khối đi theo ease "x" (dồn nhanh lúc đầu) → ký tự thứ i hiện khi khối đã phủ tới nó (≈ thời gian tỉ lệ (i/L)^1.8)
	selX(m.t, "HIEN THEO MARKER", { "ADBE Text Opacity": 0 }, "var f = time * 30; f < " + f + " + " + n + " * Math.pow(textIndex / " + Math.max(1, L) + ", 1.8) ? 100 : 0;", 1);
	return m;
}
// MARKER NỞ TỪ GIỮA (khối giãn ngang từ tâm, chữ mờ → rõ)
function markerExpand(m, f) { K(S_c(m.box), [[f, [0, 100, 100], "x"], [f + 8, s3(100), "h"]]); K(O_(m.t), [[f + 2, 0, "l"], [f + 6, 100, "h"]]); return m; }
// GÕ CHỮ từng ký tự
function typeOn(t, f, step) { selX(t, "GO CHU", { "ADBE Text Opacity": 0 }, "var f = time * 30; f < " + f + " + (textIndex - 1) * " + (step || 2) + " ? 100 : 0;", 1); return t; }
// RA: trôi lên + mờ (nhanh hơn vào)
function outUpN(n, kids, f, k) { var p = P_(n).valueAtTime(F(f), false); K(P_(n), [[f, p, "a"], [f + (k || 4), [p[0], p[1] - 40], "h"]]); for (var i = 0; i < kids.length; i++) if (kids[i]) { K(O_(kids[i]), [[f, 100, "a"], [f + (k || 4), 0, "h"]]); } }
// UI TRỒI từ dưới lên (thay vì rơi)
function riseIn(n, f, d) { var p = P_(n).value; d = d || 90; K(P_(n), [[f, [p[0], p[1] + d], "x"], [f + 12, [p[0], p[1]], "h"]]); K(S_c(n), [[f, s3(92), "x"], [f + 12, s3(100), "h"]]); return n; }
// BUNG từ 1 điểm (bong bóng comment bật ra từ sau đầu)
function burstFrom(n, f, from, rot) {
	var p = P_(n).value, s = S_c(n).value[0];
	K(P_(n), [[f, from, "x"], [f + 9, [p[0], p[1]], "h"]]); K(S_c(n), [[f, s3(s * 0.2), "x"], [f + 6, s3(s * 1.06), "e"], [f + 11, s3(s), "h"]]); K(R_(n), [[f, 0, "x"], [f + 9, rot || 0, "h"]]);
	return n;
}
// QUỸ ĐẠO 3D QUANH ĐẦU (2,5D, Việt lần 3: "bung ra rồi quay quanh đầu, motion blur tự nhiên"):
// θ = th0 + w·(f − f0); x = cx + rx·sinθ; y = cy + ry·cosθ + tilt·sinθ; gần máy (cosθ > 0) to hơn theo persp.
// Mỗi phần tử dựng 2 bản: SAU (dưới lớp người cắt) và TRƯỚC (trên lớp người) — độ mờ đổi nhau theo cosθ (đổi ở 2 mép quỹ đạo, xa đầu nên không lộ).
// o: {cx, cy, rx, ry, tilt, th0, w, f0, nIn, from:[x,y], s0, persp, rot0, f1 (ra)}
function _orbHead(o) {
	return "var f = time * 30, th = " + o.th0 + " + " + o.w + " * (f - " + o.f0 + "); var k = Math.min(1, Math.max(0, (f - " + o.f0 + ") / " + (o.nIn || 10) + ")); k = 1 - Math.pow(1 - k, 3); var c = Math.cos(th), s = Math.sin(th); ";
}
function orbitApply(n, kids, o, front) {
	var H = _orbHead(o), fx0 = o.from[0], fy0 = o.from[1];
	expr(P_(n), H + "var x = " + o.cx + " + " + o.rx + " * s, y = " + o.cy + " + " + o.ry + " * c + " + (o.tilt || 0) + " * s; [" + fx0 + " + (x - " + fx0 + ") * k, " + fy0 + " + (y - " + fy0 + ") * k]");
	expr(S_c(n), H + "var v = " + (o.s0 || 100) + " * (1 + " + (o.persp || 0.22) + " * c) * (0.2 + 0.8 * k); [v, v]");
	expr(R_(n), H + (o.rot0 || 0) + " + 7 * s * k");
	var io = "var a = Math.min(1, Math.max(0, (f - " + o.f0 + ") / 3)) * Math.min(1, Math.max(0, (" + o.f1 + " - f) / 4)); ";
	var fr = "var fr = Math.min(1, Math.max(0, 0.5 + c * 5)) * k; ";
	for (var i = 0; i < kids.length; i++) if (kids[i]) { expr(O_(kids[i]), H + io + fr + "100 * a * " + (front ? "fr" : "(1 - fr)")); span(kids[i], o.f0, o.f1); }
	span(n, o.f0, o.f1); return n;
}
function floatE(n, amp, sp, ph) { expr(P_(n), "var t = Math.max(0, time - inPoint - 0.35); value + [Math.sin(t * " + (sp || 1.2) + " + " + (ph || 0) + ") * " + (amp || 4) + ", Math.cos(t * " + ((sp || 1.2) * 0.8).toFixed(2) + " + " + (ph || 0) + ") * " + (amp || 4) + " - t * 2]"); return n; }
