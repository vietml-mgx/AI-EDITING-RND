// kitSaaS.jsx — MG kiểu SaaS cho TRAM 2 (lần 2, 14/11). Luật học từ playlist SaaS của Việt (refs\_saas-ae-vong2\):
//  · mỗi chuyển động = 1 null 2 key, null sau bắt đầu TRƯỚC khi null trước dừng (giữ đà, không khựng) — "null stacking"
//  · graph: vào khung nhanh → chậm (x), ra khung chậm → nhanh (a), di chuyển 2 đầu bằng nhau 80/80 (m)
//  · con trỏ đi đường cong, xoay −13°, click 100 → 70 → 100 trong 2 + 3 frame + vòng gợn 0 → 170 %; VẬT BỊ CLICK PHẢI PHẢN ỨNG (nhún 100 → 94 → 100)
//  · thẻ kính: lớp điều chỉnh làm mờ nền đúng hình thẻ + nền thẻ trong 40 % + viền sáng mảnh + bóng thẻ mềm (khoảng cách 0, mềm 150, 20 %) — chỉ cho THẺ, không cho chữ
//  · nền: gradient tối + 4 quầng màu nhoè xoay chậm quanh 1 null + hạt nhiễu; project 16 bpc chống vệt màu
//  · chữ theo Phase 2 lần 3: trắng SF Pro Display (Semibold + viền cùng màu = độ đậm Bold), xanh Playfair Italic + blur viền 50 % + glow, KHÔNG bóng chữ, chồng chữ ant.lon
$.evalFile("G:/Duc Viet/MagentX/TRAM/2/QC/_AE/script/jsx/kitT.jsx");
var SF = "SFProDisplay-Semibold", BOLDK = 0.015, TRW = -28, TRK = -14, SKN = 0;
PRO["m"] = [0, 80, 0, 80];
var DEEP = "#011418", GLASS = "#0C4A52", LINE = "#DFFFF4";

// ---------- CHỮ ----------
function sTxt(c, name, s, o) {   // chữ trắng SF. o: {size, x, y, al, color, ui (chữ giao diện: không viền đậm), track, op}
	var l = tline(c, name, s, { size: o.size, font: SF, color: o.color || KEM, track: o.track === undefined ? (o.ui ? -12 : TRW) : o.track, x: o.x, y: o.y, al: o.al || "c" });
	if (!o.ui) { var sp = srcText(l), d = sp.value; d.applyStroke = true; d.strokeColor = hex(o.color || KEM); d.strokeWidth = o.size * BOLDK; try { d.strokeOverFill = false; } catch (e) { } try { d.lineJoin = LineJoinType.LINE_JOIN_ROUND; } catch (e2) { } sp.setValue(d); }
	if (o.op !== undefined) op(l, o.op);
	return l;
}
function pTxt(c, name, s, o) { return tline(c, name, s, { size: o.size, font: PLAY, color: o.color || MINT, track: TRK, x: o.x, y: o.y, al: o.al || "c" }); }
// mép mềm 50 % + glow, loé ở từng mốc từ
function greenFx(l, size, wfr, gi) {
	var gb = fx(l, "ADBE Gaussian Blur 2", { "Blurriness": size * 0.022, "Repeat Edge Pixels": 0 }), eo = null;
	try { eo = gb.property("ADBE Effect Built In Params").property("ADBE Effect Mask Opacity"); } catch (e) { }
	if (eo) eo.setValue(50); else gb.property("Blurriness").setValue(Math.max(1.1, size * 0.0075));
	var gw = fx(l, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": size * 0.3, "Glow Intensity": gi || 0.95, "Composite Original": 1 });
	if (gw && wfr) { var gk = []; for (var i = 0; i < wfr.length; i++) { gk.push([wfr[i], 2.3, "o"]); gk.push([wfr[i] + 6, gi || 0.95, "h"]); } K(gw.property("Glow Intensity"), gk); }
	return l;
}
function selExp(a, by, code) { var sel = a.property("ADBE Text Selectors").addProperty("ADBE Text Expressible Selector"); try { sel.property("ADBE Text Range Type2").setValue(by); } catch (e1) { } try { sel.property("ADBE Text Expressible Amount").expression = code; } catch (e2) { log("selExp: " + e2.toString()); } return sel; }
function pre(T, dur) { return "var T = [" + T.join(",") + "]; var i = Math.min(textIndex - 1, T.length - 1); var k = (time * " + FPS + " - T[i]) / " + dur + "; k = Math.max(0, Math.min(1, k)); "; }
function charT(text, wfr, step) { var ws = text.split(" "), T = []; for (var j = 0; j < ws.length; j++) for (var i = 0; i < ws[j].length; i++) T.push(Math.round((wfr[Math.min(j, wfr.length - 1)] + i * step) * 100) / 100); return T; }
// kiểu hiện chữ (giống Phase 2): mask = trượt lên sau mặt nạ · roll = từng ký tự cuộn lên · rise = nhoè → nét · blurIn = chữ trắng nhỏ
function anMask(l, w) {
	var r = rect(l), a = _anim(l, "TRUOT LEN SAU MAT NA"); _aprop(a, "ADBE Text Position 3D", [0, r.h + 24, 0]);
	selExp(a, 3, pre(w, 8) + "k = 1 - Math.pow(1 - k, 4); var v = 100 * (1 - k); [v, v, v]");
	var m = l.property("ADBE Mask Parade").addProperty("ADBE Mask Atom"), s = new Shape(), b = r.t + r.h + 5;
	s.vertices = [[r.l - 80, r.t - 80], [r.l + r.w + 80, r.t - 80], [r.l + r.w + 80, b], [r.l - 80, b]]; s.closed = true; m.property("ADBE Mask Shape").setValue(s); return l;
}
function anRoll(l, text, w, size) { var T = charT(text, w, 0.8), a = _anim(l, "CUON LEN"); _aprop(a, "ADBE Text Position 3D", [0, size * 0.85, 0]); _aprop(a, "ADBE Text Opacity", 0); _aprop(a, "ADBE Text Blur", [0, 22]); selExp(a, 2, pre(T, 6) + "k = 1 - Math.pow(1 - k, 4); var v = 100 * (1 - k); [v, v, v]"); return l; }
function anRise(l, w, size) { reveal(l, w, { dy: size * 0.09, blur: 16, dur: 6, scale: 116 }); return l; }
function anSmall(l, w) { reveal(l, w, { dy: 12, blur: 6, dur: 4 }); return l; }
// khoét lớp SAU theo hình lớp TRƯỚC (kỹ thuật chồng chữ ant.lon) — giống Phase 2
function knockS(c, victim, front, khe) {
	SKN++; var tag = c.name.substr(0, 4) + " " + SKN + " " + victim.name.substr(0, 16), dur = Math.round(c.duration * FPS);
	var k = newComp("KO " + tag, W, H, dur, "3_MG-KO"); front.copyToComp(k); var d = k.layer(1); d.name = "ban sao lop truoc (no vien)";
	var sp = srcText(d), doc = sp.value, base = doc.applyStroke ? doc.strokeWidth : 0; doc.applyStroke = true; doc.strokeColor = [1, 1, 1]; doc.strokeWidth = khe * 2 + base; try { doc.strokeOverFill = true; } catch (e1) { }
	try { doc.lineJoin = LineJoinType.LINE_JOIN_ROUND; } catch (e2) { } sp.setValue(doc); fx(d, "ADBE Gaussian Blur 2", { "Blurriness": khe * 0.5, "Repeat Edge Pixels": 0 });
	var t = newComp("TOP " + tag, W, H, dur, "3_MG-KO"); victim.copyToComp(t); var tl = t.layer(1);
	var m = add(t, k, "KO (matte dao)"); m.enabled = false; tl.setTrackMatte(m, TrackMatteType.ALPHA_INVERTED);
	var nm = victim.name; victim.remove(); var nl = add(c, t, nm + " (da khoet)"); return nl;
}
// CỤM CHỮ MG: chữ trắng nhỏ ở trên-trái, TỪ KHOÁ xanh to bên dưới chồng lên chân chữ trắng. q = {tl, tlw, tls, k, kw, ks, an:'mask'|'roll'|'rise', x, y, f0, f1, out}
function lockS(c, id, q) {
	var x = q.x || 540, y = q.y, ks = q.ks || 170, out = [];
	var kl = pTxt(c, id + " TO " + q.k, q.k, { size: ks, x: x, y: y }), r = rect(kl), p = P_(kl).value, Lx = p[0] + r.l, top = y + r.t, tl = null;
	if (q.an == "roll") anRoll(kl, q.k, q.kw, ks); else if (q.an == "rise") anRise(kl, q.kw, ks); else anMask(kl, q.kw);
	if (q.tl) { var ts = q.tls || 60; tl = sTxt(c, id + " nho " + q.tl, q.tl, { size: ts, x: Lx + (q.tdx || 0), y: top + ts * (q.ov === undefined ? 0.27 : q.ov), al: "l" }); anSmall(tl, q.tlw); tl = knockS(c, tl, kl, 5); out.push(tl); }
	greenFx(kl, ks, q.kw); out.push(kl);
	for (var i = 0; i < out.length; i++) span(out[i], q.f0, q.f1);
	if (q.out) outAll(out, q.f1, q.out);
	return out;
}

// ---------- CHUYỂN ĐỘNG ----------
// null chồng: moves = [{f0, f1, dx, dy, s (scale % lúc đầu nếu dir 'in'), r (độ xoay), dir: 'in' (từ lệch → về chỗ) | 'out' (từ chỗ → lệch), mode}]
// trả về null ngoài cùng (để parent tiếp vào máy quay)
function nstack(c, ls, px, py, moves, nm) {
	var ns = [], i;
	for (i = 0; i < moves.length; i++) { var n = nul(c, (nm || "N") + " · dong " + (i + 1)); pos(n, px, py); ns.push(n); }
	for (i = 0; i < ns.length - 1; i++) ns[i].parent = ns[i + 1];
	for (i = 0; i < ls.length; i++) if (ls[i]) ls[i].parent = ns[0];
	for (i = 0; i < ns.length; i++) {
		var m = moves[i], n2 = ns[i], P = P_(n2), p0 = P.value, isIn = m.dir != "out", md = m.mode || (isIn ? "x" : "a");
		if (m.dx || m.dy) { var off = p0.slice(0); off[0] += (m.dx || 0); off[1] += (m.dy || 0); /* giữ đủ số chiều (null có thể có [x, y, z]) */ K(P, isIn ? [[m.f0, off, md], [m.f1, p0, "h"]] : [[m.f0, p0, md], [m.f1, off, "h"]]); }
		if (m.s !== undefined) K(S_c(n2), isIn ? [[m.f0, s3(m.s), md], [m.f1, s3(100), "h"]] : [[m.f0, s3(100), md], [m.f1, s3(m.s), "h"]]);
		if (m.r !== undefined) K(R_(n2), isIn ? [[m.f0, m.r, md], [m.f1, 0, "h"]] : [[m.f0, 0, md], [m.f1, m.r, "h"]]);
	}
	return ns[ns.length - 1];
}
// hiện / tắt bằng opacity (xong TRƯỚC chuyển động)
function fIn(l, f, n, o0) { K(O_(l), [[f, o0 || 0, "l"], [f + (n || 3), 100, "h"]]); return l; }
function fadesIn(ls, f, n, o0) { for (var i = 0; i < ls.length; i++) if (ls[i]) fIn(ls[i], f, n, o0); }
// nhún khi bị bấm: null bọc layer, 100 → lo → 102 → 100
function pressN(c, ls, px, py, frames, lo, nm) {
	var n = nul(c, (nm || "bam") + " · nhun"); pos(n, px, py); for (var i = 0; i < ls.length; i++) if (ls[i]) ls[i].parent = n;
	var ks = []; for (i = 0; i < frames.length; i++) { var f = frames[i]; ks.push([f - 1, s3(100), "h"]); ks.push([f, s3(100), "x"]); ks.push([f + 2, s3(lo || 94), "m"]); ks.push([f + 6, s3(101.5), "m"]); ks.push([f + 10, s3(100), "h"]); }
	K(S_c(n), ks); return n;
}
// bật (pop) kiểu "key nhịp 5": 0 → 112 → 100 trong 5 + 5 frame
function popS(l, f, s0) { K(S_c(l), [[f, s3(s0 === undefined ? 40 : s0), "x"], [f + 5, s3(107), "m"], [f + 10, s3(100), "h"]]); K(O_(l), [[f, 0, "l"], [f + 2, 100, "h"]]); return l; }
// máy quay: null đẩy chậm cả cảnh + nảy ngắn ở các nhịp
function camS(c, n, z1, punches) {
	var a = nul(c, "MAY · day cham"); pos(a, 540, 960); K(S_c(a), [[0, s3(100), "m"], [n - 1, s3(z1 || 104), "h"]]);
	var b = nul(c, "MAY · nay nhip"); pos(b, 540, 960); var ks = [[0, s3(100), "h"]];
	for (var i = 0; i < (punches || []).length; i++) { var f = punches[i]; ks.push([f - 1, s3(100), "h"]); ks.push([f, s3(100), "x"]); ks.push([f + 3, s3(103), "m"]); ks.push([f + 12, s3(100), "h"]); }
	if (ks.length > 1) K(S_c(b), ks); a.parent = b; return { inner: a, outer: b };
}

// ---------- NỀN ----------
function bgS(c, n, o) {
	o = o || {}; try { app.project.bitsPerChannel = 16; } catch (e0) { }
	var bg = solid(c, "nen", DEEP); span(bg, 0, n);
	fx(bg, "ADBE Ramp", { "Start of Ramp": [540, o.cy || 760], "Start Color": hex("#07434C"), "End of Ramp": [540 + 1150, (o.cy || 760) + 1300], "End Color": hex("#010A0D"), "Ramp Shape": 2 });
	var rot = nul(c, "nen · xoay cham"); pos(rot, 540, 960); expr(R_(rot), "time * 9 + " + (o.rot0 || 0)); span(rot, 0, n);
	var B = [["quang mint", 940, 900, "#12B48A", 230, 1520, 270, 40], ["quang teal", 1100, 820, "#0B7C86", 900, 420, 280, 36], ["quang xanh sau", 820, 820, "#0B3F6E", 940, 1380, 260, 40], ["loi sang", 400, 380, "#BFFFE9", 270, 540, 180, 13]];
	for (var i = 0; i < B.length; i++) { var b = ellL(c, B[i][0], { w: B[i][1], h: B[i][2], fill: B[i][3], px: B[i][4], py: B[i][5] }); blur(b, B[i][6]); op(b, B[i][7]); b.blendingMode = BlendingMode.SCREEN; b.parent = rot; span(b, 0, n); }
	var nz = adj(c, "hat nhieu"); span(nz, 0, n); var nzf = fx(nz, "ADBE Noise", { "Amount of Noise": 4 }); try { nzf.property(2).setValue(0); } catch (e1) { }   // tham số 2 = nhiễu màu → tắt (hạt trung tính)
	return bg;
}

// ---------- THÀNH PHẦN GIAO DIỆN ----------
// thẻ kính: [lớp mờ nền theo hình thẻ, nền thẻ + viền + bóng]; o: {fill, fillOp, blur, rim}
function glassS(c, name, w, h, r, x, y, o) {
	o = o || {};
	var a = shp(c, name + " · kinh mo nen"); addRect(a, { w: w, h: h, r: r, fill: "#FFFFFF" }); pos(a, x, y); a.adjustmentLayer = true; fx(a, "ADBE Gaussian Blur 2", { "Blurriness": o.blur || 30, "Repeat Edge Pixels": 1 });
	var b = shp(c, name + " · the"); addRect(b, { w: w, h: h, r: r, fill: o.fill || GLASS, fillOp: o.fillOp === undefined ? 42 : o.fillOp, stroke: o.rim || LINE, sw: 2, strokeOp: o.rimOp || 24 }); pos(b, x, y);
	fx(b, "ADBE Drop Shadow", { "Opacity": 0.22 * 255, "Distance": 0, "Softness": 150, "Shadow Color": hex("#000506") });
	return [a, b];
}
// nút / nhãn dạng viên thuốc: trả về {all, bg, t, w, h}. o: {w, h, size, fill, fillOp, tcol, stroke, strokeOp}
function pillS(c, name, label, x, y, o) {
	o = o || {}; var h = o.h || 96, size = o.size || 38;
	var t = sTxt(c, name + " · chu", label, { size: size, x: x, y: y, al: "c", color: o.tcol || KEM, ui: true }), r = rect(t); pos(t, P_(t).value[0], y - (r.t + r.h / 2) + (o.dyT || 0));
	var w = o.w || (r.w + h * 0.95), b = shp(c, name + " · nen"); addRect(b, { w: w, h: h, r: h / 2, fill: o.fill || GLASS, fillOp: o.fillOp === undefined ? 100 : o.fillOp, stroke: o.stroke, sw: 2, strokeOp: o.strokeOp || 35 }); pos(b, x, y);
	t.moveBefore(b); return { all: [b, t], bg: b, t: t, w: w, h: h };
}
// công tắc: trả về {all, track, knob}; bật lúc đầu nếu on0; đổi ở fSw (nếu có)
function toggleS(c, name, x, y, on0, fSw) {
	var tr = shp(c, name + " · ray"); addRect(tr, { w: 112, h: 62, r: 31, fill: on0 ? MINT : "#2B5C63" }); pos(tr, x, y);
	var kn = ellL(c, name + " · nut", { w: 50, fill: "#FFFFFF", px: x + (on0 ? 25 : -25), py: y });
	if (fSw) { K(fillColor(tr), [[fSw, hex(on0 ? MINT : "#2B5C63"), "m"], [fSw + 5, hex(on0 ? "#2B5C63" : MINT), "h"]]); K(P_(kn), [[fSw, [x + (on0 ? 25 : -25), y], "m"], [fSw + 6, [x + (on0 ? -25 : 25), y], "h"]]); }
	return { all: [tr, kn], track: tr, knob: kn };
}
// trái tim (2 tròn + 1 vuông xoay) — fill mờ trắng, bấm thì đổi mint + bật
function heartS(c, name, x, y, size, fOn) {
	var l = shp(c, name), k = size / 36, V = [[0, 16], [-18, -5], [0, -9], [18, -5]], TI = [[4, -6], [3, 8], [-6, -10], [0, -12]], TO = [[-4, -6], [0, -12], [6, -10], [-3, 8]], v = [], ti = [], to = [];
	for (var i = 0; i < 4; i++) { v.push([V[i][0] * k, V[i][1] * k]); ti.push([TI[i][0] * k, TI[i][1] * k]); to.push([TO[i][0] * k, TO[i][1] * k]); }
	var g = addPath(l, v, { closed: true, tin: ti, tout: to, fill: "#FFFFFF", name: "tim" });
	var f = g.property("ADBE Vectors Group").property("ADBE Vector Graphic - Fill"); f.property("ADBE Vector Fill Opacity").setValue(55);
	pos(l, x, y);
	if (fOn) { K(f.property("ADBE Vector Fill Color"), [[fOn, [1, 1, 1], "h"], [fOn + 1, hex(MINT), "h"]]); K(f.property("ADBE Vector Fill Opacity"), [[fOn, 55, "h"], [fOn + 1, 100, "h"]]); K(S_c(l), [[fOn, s3(100), "x"], [fOn + 5, s3(135), "m"], [fOn + 11, s3(100), "h"]]); }
	return l;
}
// con trỏ chuột (mũi tên trắng viền tối, đầu nhọn ở gốc layer)
function cursorS(c, name) {
	var l = shp(c, name), s = 1.6, P = [[0, 0], [0, 38], [9, 29.5], [15.5, 44], [22, 41], [15.8, 27], [28, 27]], pts = [];
	for (var i = 0; i < P.length; i++) pts.push([P[i][0] * s, P[i][1] * s]);
	addPath(l, pts, { closed: true, fill: "#FFFFFF", stroke: "#011C21", sw: 2.4, join: 1 });
	fx(l, "ADBE Drop Shadow", { "Opacity": 90, "Distance": 5, "Softness": 14, "Shadow Color": hex("#000506") }); R_(l).setValue(-13);
	return l;
}
// đường đi con trỏ: pts = [[f, [x, y]], ...] đi qua liên tục (cong), dừng ở điểm cuối; clicks = [f...] → 100 → 70 → 100 + vòng gợn tại chỗ
function cursorGo(c, cur, pts, clicks) {
	var ks = []; for (var i = 0; i < pts.length; i++) ks.push([pts[i][0], pts[i][1], i == pts.length - 1 ? "h" : (pts[i][2] || "m")]);
	K(P_(cur), ks, { arc: true });
	var sk = [[0, s3(100), "h"]], rk = [[0, -13, "h"]];
	for (i = 0; i < clicks.length; i++) {
		var f = clicks[i]; sk.push([f - 1, s3(100), "h"]); sk.push([f, s3(100), "x"]); sk.push([f + 2, s3(70), "m"]); sk.push([f + 5, s3(100), "h"]);
		rk.push([f - 1, -13, "h"]); rk.push([f, -13, "x"]); rk.push([f + 2, -6, "m"]); rk.push([f + 6, -13, "h"]);
		var p = P_(cur).valueAtTime(F(f), false), rp = ellL(c, cur.name + " · gon " + (i + 1), { w: 120, stroke: MINT, sw: 5, px: p[0], py: p[1] });
		K(S_c(rp), [[f, s3(0), "x"], [f + 9, s3(170), "h"]]); K(O_(rp), [[f, 85, "l"], [f + 9, 0, "h"]]); span(rp, f, f + 10); rp.moveAfter(cur);
		fx(rp, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 20, "Glow Intensity": 1, "Composite Original": 1 });
	}
	K(S_c(cur), sk); K(R_(cur), rk);
	return cur;
}
// THẺ VIDEO bo góc: precomp clip (cover) + viền; o: {t0 (giây vào clip), mosaic, sharpen, blur}
function vcardS(c, name, item, w, h, r, o) {
	o = o || {}; var n = Math.round(c.duration * FPS), pc = newComp("THE " + name, w, h, n, "3_MG-PHAN-TU");
	var v = add(pc, item, "clip"); v.audioEnabled = false; sc(v, Math.max(w / item.width, h / item.height) * 100 * (o.zoom || 1)); pos(v, w / 2, h / 2 + (o.dy || 0)); v.startTime = -(o.t0 || 0);
	if (o.mosaic) fx(v, "ADBE Mosaic", { "Horizontal Blocks": o.mosaic, "Vertical Blocks": Math.round(o.mosaic * h / w), "Sharp Colors": 0 });
	if (o.blur) blur(v, o.blur);
	if (o.sharpen) fx(v, "ADBE Sharpen", { "Sharpen Amount": o.sharpen });
	var m = rectL(pc, "matte bo goc", { w: w, h: h, r: r, fill: "#FFFFFF", px: w / 2, py: h / 2 }); v.setTrackMatte(m, TrackMatteType.ALPHA); m.enabled = false;
	return { comp: pc, clip: v };
}
function cardRimS(c, name, w, h, r, x, y, col, sw, opc) { var l = shp(c, name); addRect(l, { w: w, h: h, r: r, stroke: col || LINE, sw: sw || 2, strokeOp: opc || 30 }); pos(l, x, y); return l; }
// vòng tiến độ: trim 0 → 100 từ f0 → f1
function ringS(c, name, x, y, R, f0, f1) {
	var l = shp(c, name); var g0 = addEll(l, { w: R * 2, stroke: "#FFFFFF", sw: 8, strokeOp: 14, name: "nen vong" }); var g = addEll(l, { w: R * 2, stroke: MINT, sw: 8, name: "tien do" });
	var tr = g.property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim"); K(tr.property("ADBE Vector Trim End"), [[f0, 0, "m"], [f1, 100, "h"]]);
	gT(g).property("ADBE Vector Rotation").setValue(0); pos(l, x, y); R_(l).setValue(0); fx(l, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 22, "Glow Intensity": 0.9, "Composite Original": 1 });
	return l;
}
// dấu tích vẽ dần (trim) trong vòng tròn mint đặc, hoặc dấu ✕
function tickS(c, name, x, y, size, f, kind) {
	var l = shp(c, name); addEll(l, { w: size, fill: kind == "x" ? "#2B5C63" : MINT, name: "nen" });
	var s = size * 0.2, RV = function (nm) { return l.property("ADBE Root Vectors Group").property(nm).property("ADBE Vectors Group").property("ADBE Vector Filter - Trim").property("ADBE Vector Trim End"); };
	if (kind == "x") { addPath(l, [[-s, -s], [s, s]], { closed: false, stroke: "#FFFFFF", sw: size * 0.1, cap: 1, name: "x1", trim: true }); addPath(l, [[s, -s], [-s, s]], { closed: false, stroke: "#FFFFFF", sw: size * 0.1, cap: 1, name: "x2", trim: true });
		K(RV("x1"), [[f + 1, 0, "x"], [f + 7, 100, "h"]]); K(RV("x2"), [[f + 3, 0, "x"], [f + 8, 100, "h"]]); }   // lấy lại theo tên: thêm nhóm mới làm tham chiếu cũ mất hiệu lực
	else { addPath(l, [[-s * 1.15, 0], [-s * 0.3, s * 0.85], [s * 1.25, -s * 0.85]], { closed: false, stroke: "#022A32", sw: size * 0.11, cap: 1, join: 1, name: "tich", trim: true }); K(RV("tich"), [[f + 1, 0, "x"], [f + 7, 100, "h"]]); }
	try { var RG = l.property("ADBE Root Vectors Group"); RG.property("nen").moveTo(RG.numProperties); } catch (e9) { log("tick moveTo: " + e9.toString()); }   // nhóm đầu danh sách vẽ TRÊN CÙNG → đẩy nền tròn xuống cuối
	pos(l, x, y); popS(l, f, 30); return l;
}
// vệt sáng quét qua (CC Light Sweep) từ x0 → x1 trong f0 → f1
function sweepS(l, f0, f1, x0, x1, y) {
	try { var e = l.property("ADBE Effect Parade").addProperty("CC Light Sweep"); e.property("Width").setValue(70); e.property("Sweep Intensity").setValue(60); e.property("Edge Intensity").setValue(0); e.property("Direction").setValue(-20);
		K(e.property("Center"), [[f0, [x0, y], "m"], [f1, [x1, y], "h"]]); } catch (er) { log("light sweep: " + er.toString()); }
}
