// kit5_ui.jsx — UI giả lập + cảnh 3D cho TRAM 5 Phase 2 (lần 2, sau góp ý Việt: UI TikTok thật, UI Higgsfield thật, nhãn thuốc tối giản theo ref Pinterest,
// MG3–5 camera 3D + SaaS kiểu Apple). Nạp sau kit5.jsx.
var HF_BG = "#0B0C0D", HF_PANEL = "#16181A", HF_LINE = "#2A2D30", HF_LIME = "#D4FA1E", HF_GREY = "#8A8F94", TT_RED = "#FE2C55";
function tx(nm, s, size, font, col, x, y, al, trk) { return T4(nm, s, size, font || FS, col || WH, x, y, al || "l", trk === undefined ? -15 : trk); }
function rr(nm, w, h, r, x, y, fill, o) { o = o || {}; var l = rectL(C, nm, { w: w, h: h, r: r, fill: fill, px: x, py: y, stroke: o.stroke, sw: o.sw, strokeOp: o.strokeOp, fillOp: o.fillOp }); return l; }
function star4(nm, x, y, s, col) { var l = shp(C, nm); addPath(l, [[0, -s], [s * 0.25, -s * 0.25], [s, 0], [s * 0.25, s * 0.25], [0, s], [-s * 0.25, s * 0.25], [-s, 0], [-s * 0.25, -s * 0.25]], { closed: true, fill: col, name: "sao" }); pos(l, x, y); return l; }
function softShade(nm, y, h, op0) { var l = rr(nm, 1400, h, 0, 540, y, "#000000"); op(l, op0); blur(l, h * 0.35); return l; }
function coverVideo(nm, item, t0) { var v = add(C, item, nm); v.audioEnabled = false; sc(v, Math.max(W / item.width, H / item.height) * 100); pos(v, W / 2, H / 2); v.startTime = -t0; return v; }

// ---------- UI TIKTOK (full màn 9:16, bản Việt) ----------
function ttIcons(x0, yTop) {
	var L = [], i, y;
	var av = ellL(C, "TT avatar", { w: 96, fill: "#3B3F44", px: x0, py: yTop }); var avr = ellL(C, "TT avatar vien", { w: 96, stroke: "#FFFFFF", sw: 4, px: x0, py: yTop }); var pl = ellL(C, "TT follow", { w: 40, fill: TT_RED, px: x0, py: yTop + 50 }); var plt = tx("TT follow +", "+", 34, FB, WH, 0, 0, "c", 0); centerAt(plt, x0, yTop + 48); L.push(av, avr, pl, plt);
	var ICO = [["tim", "128K"], ["cmt", "2.104"], ["luu", "45K"], ["chia se", "12K"]];
	for (i = 0; i < 4; i++) {
		y = yTop + 170 + i * 150; var ic = shp(C, "TT icon " + ICO[i][0]);
		if (i == 0) addPath(ic, [[0, 26], [-34, -4], [-30, -24], [-14, -32], [0, -18], [14, -32], [30, -24], [34, -4]], { closed: true, fill: "#FFFFFF", round: 10, name: "tim" });
		if (i == 1) { addRect(ic, { w: 70, h: 56, r: 26, fill: "#FFFFFF", name: "bong" }); addPath(ic, [[-12, 24], [-24, 40], [4, 26]], { closed: true, fill: "#FFFFFF", name: "duoi" }); for (var d = -1; d <= 1; d++) addEll(ic, { w: 10, fill: "#161823", x: d * 18, name: "cham" + d }); try { var RG = ic.property("ADBE Root Vectors Group"); RG.property("bong").moveTo(RG.numProperties); RG.property("duoi").moveTo(RG.numProperties); } catch (e0) { } }
		if (i == 2) addPath(ic, [[-24, -32], [24, -32], [24, 34], [0, 16], [-24, 34]], { closed: true, fill: "#FFFFFF", round: 6, name: "luu" });
		if (i == 3) addPath(ic, [[-30, 22], [-20, -6], [6, -12], [6, -30], [34, 0], [6, 30], [6, 12], [-16, 14]], { closed: true, fill: "#FFFFFF", round: 4, name: "share" });
		pos(ic, x0, y); fx(ic, "ADBE Drop Shadow", { "Opacity": 60, "Distance": 2, "Softness": 10, "Shadow Color": hex("#000000"), "Direction": 180 });
		var ct = tx("TT so " + i, ICO[i][1], 26, FB, WH, 0, 0, "c", 0); centerAt(ct, x0, y + 62); fx(ct, "ADBE Drop Shadow", { "Opacity": 60, "Distance": 2, "Softness": 8, "Shadow Color": hex("#000000"), "Direction": 180 }); L.push(ic, ct);
	}
	var disc = ellL(C, "TT dia nhac", { w: 92, fill: "#2B2D31", px: x0, py: yTop + 790 }); var dc = ellL(C, "TT dia nhac tam", { w: 40, fill: "#5A5F66", px: x0, py: yTop + 790 }); L.push(disc, dc);
	return L;
}
function ttChrome() {
	var L = [softShade("TT bong tren", 120, 360, 30), softShade("TT bong duoi", 1760, 520, 45)];
	var a = tx("TT tab follow", "Đang Follow", 34, FS, "#FFFFFF", 0, 0, "c", -10); centerAt(a, 400, 120); op(a, 70);
	var b = tx("TT tab foryou", "Dành cho bạn", 36, FB, WH, 0, 0, "c", -10); centerAt(b, 660, 120); var ul = rr("TT gach chan", 64, 6, 3, 660, 168, "#FFFFFF");
	var sr = shp(C, "TT tim kiem"); addEll(sr, { w: 40, stroke: "#FFFFFF", sw: 5, name: "kinh" }); addPath(sr, [[14, 14], [30, 30]], { closed: false, stroke: "#FFFFFF", sw: 6, cap: 1, name: "can" }); pos(sr, 1000, 116);
	L.push(a, b, ul, sr);
	L = L.concat(ttIcons(990, 880));
	var un = tx("TT ten", "@aicreator.studio", 36, FB, WH, 36, 1660, "l", -10), cap = tx("TT caption", "cảnh này gen bằng AI #ai #seedance", 30, FS, WH, 36, 1712, "l", -10), mu = tx("TT nhac", "âm thanh gốc · aicreator.studio", 26, FS, WH, 36, 1762, "l", -10); op(mu, 85);
	for (var i = 0; i < 3; i++) fx([un, cap, mu][i], "ADBE Drop Shadow", { "Opacity": 60, "Distance": 2, "Softness": 8, "Shadow Color": hex("#000000"), "Direction": 180 });
	L.push(un, cap, mu); return L;
}
// khung bình luận (bottom sheet ~70 % khung), trả {all, sheet, rows[]}
function ttSheet(yTop, rowsData) {
	var L = [], RW = [];
	var dim = rr("TT toi nen", 1080, 1920, 0, 540, 960, "#000000"); op(dim, 32); L.push(dim);
	var sh = rr("TT sheet", 1080, 1920 - yTop + 60, 36, 540, yTop + (1920 - yTop + 60) / 2, "#FFFFFF"); L.push(sh);
	var hd = tx("TT sheet tieu de", "2.104 bình luận", 30, FB, "#161823", 0, 0, "c", -10); centerAt(hd, 540, yTop + 56); L.push(hd);
	var xx = shp(C, "TT sheet dong"); addPath(xx, [[-14, -14], [14, 14]], { closed: false, stroke: "#161823", sw: 5, cap: 1, name: "a" }); addPath(xx, [[14, -14], [-14, 14]], { closed: false, stroke: "#161823", sw: 5, cap: 1, name: "b" }); pos(xx, 1010, yTop + 56); L.push(xx);
	for (var i = 0; i < rowsData.length; i++) {
		var q = rowsData[i], y = yTop + 170 + i * 150, R = [];
		if (q.hl) { var hb = rr("TT dong nen " + i, 1080, 146, 0, 540, y + 14, GR); op(hb, 16); R.push(hb); }
		var av = ellL(C, "TT dong av " + i, { w: 84, fill: q.avc || "#D5D8DC", px: 76, py: y }); R.push(av);
		if (q.ini) { var it = tx("TT dong av chu " + i, q.ini, 36, FB, INK, 0, 0, "c", 0); centerAt(it, 76, y); R.push(it); }
		R.push(tx("TT dong ten " + i, q.u, 26, FS, "#8A8B91", 138, y - 22, "l", -5));
		R.push(tx("TT dong chu " + i, q.t, 36, FS, "#161823", 138, y + 22, "l", -12));
		R.push(tx("TT dong meta " + i, q.m || "2 giờ   Trả lời", 24, FS, "#8A8B91", 138, y + 62, "l", -5));
		var ht = shp(C, "TT dong tim " + i); addPath(ht, [[0, 13], [-17, -2], [-15, -12], [-7, -16], [0, -9], [7, -16], [15, -12], [17, -2]], { closed: true, stroke: "#8A8B91", sw: 3, round: 5, name: "tim" }); pos(ht, 1010, y - 6); R.push(ht);
		R.push(tx("TT dong so tim " + i, q.n || "", 22, FS, "#8A8B91", 1010, y + 36, "c", 0));
		RW.push(R); L = L.concat(R);
	}
	var ib = rr("TT o nhap", 1000, 96, 48, 540, 1840, "#F1F1F2"); var it2 = tx("TT o nhap chu", "Thêm bình luận...", 30, FS, "#8A8B91", 80, 1851, "l", -10); L.push(ib, it2);
	return { all: L, sheet: sh, rows: RW };
}

// ---------- UI HIGGSFIELD (vẽ lại từ trang Create Video, xem _AE\ref_ui) ----------
function hfTabs(y) { var L = [], N = ["Create Video", "Edit Video", "Motion Control"], x = 60; for (var i = 0; i < 3; i++) { var t = tx("HF tab " + i, N[i], 34, i ? FS : FB, i ? HF_GREY : WH, x, y, "l", -10); var r = rect(t); if (!i) L.push(rr("HF tab gach", r.w, 4, 2, x + r.l + r.w / 2, y + 26, WH)); L.push(t); x += r.w + 48; } return L; }
function hfModelCard(item, t0, y) { var L = [], cl = vclipK("HF model anh", item, 960, 300, 26, 540, y, t0); L.push(cl); var sh = rr("HF model toi", 960, 300, 26, 540, y, "#000000"); op(sh, 38); L.push(sh);
	L.push(tx("HF model GENERAL", "GENERAL", 70, FB, HF_LIME, 92, y + 70, "l", -30), tx("HF model ten", "Seedance 2.5", 32, FS, WH, 94, y + 116, "l", -10));
	var ch = rr("HF model change", 170, 56, 16, 900, y - 104, "#000000"); op(ch, 60); L.push(ch, tx("HF model change chu", "Change", 26, FS, WH, 900, y - 95, "c", -5)); return L; }
function hfTile(nm, lab, val, x, y, w) { return [rr(nm + " nen", w, 112, 22, x, y, HF_PANEL), tx(nm + " nhan", lab, 26, FS, HF_GREY, x - w / 2 + 26, y - 14, "l", -5), tx(nm + " gia tri", val, 34, FB, WH, x - w / 2 + 26, y + 32, "l", -10)]; }
function hfGenerate(y, credit) { var b = rr("HF generate", 960, 124, 26, 540, y, HF_LIME); fx(b, "ADBE Drop Shadow", { "Opacity": 0.4 * 255, "Distance": 0, "Softness": 60, "Shadow Color": hex(HF_LIME), "Direction": 180 });
	var t = tx("HF generate chu", "Generate", 44, FB, "#0B0C0D", 0, 0, "c", -10), c = tx("HF generate credit", credit, 40, FB, "#0B0C0D", 0, 0, "l", -10), rt = rect(t), rc = rect(c), tot = rt.w + 22 + 32 + 8 + rc.w, x0 = 540 - tot / 2;
	centerAt(t, x0 + rt.w / 2, y); var s = star4("HF generate sao", x0 + rt.w + 22 + 16, y, 16, "#0B0C0D"); centerAt(c, x0 + rt.w + 22 + 32 + 8 + rc.w / 2, y); return [b, t, s, c]; }
function vclipK(nm, item, w, h, r, x, y, t0, o) { o = o || {}; var v = vcardS(C, nm, item, w, h, r, { mosaic: o.mosaic || 0, blur: o.blur || 0, dy: o.dy || 0, zoom: o.zoom || 1 }); v.clip.startTime = -t0; var l = add(C, v.comp, nm + " · clip"); pos(l, x, y); return l; }
function spinner(nm, x, y, d) { var l = shp(C, nm); addEll(l, { w: d, stroke: "#FFFFFF", sw: 6, strokeOp: 25, name: "nen" }); var g = addEll(l, { w: d, stroke: HF_LIME, sw: 6, name: "cung" }); var tr = g.property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim"); tr.property("ADBE Vector Trim End").setValue(30); pos(l, x, y); return l; }

// ---------- NHÃN THUỐC TỐI GIẢN (ref Pinterest "minimal peptide label") ----------
function bottle(nm, x, y, o) {
	o = o || {}; var L = [];
	var cap = rr(nm + " nap", 300, 130, 20, x, y - 610, "#121516"); L.push(cap);
	var neck = rr(nm + " co", 330, 40, 8, x, y - 535, "#E9EEEC"); L.push(neck);
	var body = rr(nm + " than", 560, 1060, 64, x, y, "#FBFCFB"); fx(body, "ADBE Drop Shadow", { "Opacity": 0.22 * 255, "Distance": 40, "Softness": 140, "Shadow Color": hex("#06191A"), "Direction": 180 }); L.push(body);
	var hl = rr(nm + " bong sang", 40, 900, 20, x - 230, y, "#FFFFFF"); op(hl, 70); blur(hl, 10); L.push(hl);
	var sd = rr(nm + " toi canh", 80, 980, 40, x + 248, y, "#C9D2CF"); op(sd, 35); blur(sd, 30); L.push(sd);
	var lb = rr(nm + " nhan", 480, 800, 10, x, y + 20, "#F3F1EA", { stroke: "#121516", sw: 2 }); L.push(lb);
	var lx = x - 225, ly = y - 360;
	L.push(tx(nm + " Rx", "Rx", 54, FB, INK, lx, ly + 10, "l", -20), tx(nm + " loai", "ĐƠN THUỐC MƯỢN", 20, FB, INK, lx + 86, ly - 2, "l", 60), tx(nm + " so", "No. 0001 · 30 VIÊN", 18, FS, GREY, lx + 86, ly + 26, "l", 40));
	L.push(rr(nm + " ke 1", 450, 2, 0, x, ly + 52, "#121516"));
	// chữ dọc: đặt anchor vào tâm chữ rồi mới xoay (xoay quanh gốc chữ sẽ văng ra ngoài nhãn)
	var V = tx(nm + " chu doc", "PROMPT · ĐI XIN", 72, FB, INK, 0, 0, "l", -30), rv = rect(V); T(V).property("ADBE Anchor Point").setValue([rv.l + rv.w / 2, rv.t + rv.h / 2]); pos(V, x + 168, y + 40); R_(V).setValue(90); L.push(V);
	var SP = [["BỆNH NHÂN", ["người khác"], RD], ["THÀNH PHẦN · CỦA HỌ", ["ảnh input", "nhân vật", "bối cảnh"], INK], ["CÁCH DÙNG", ["copy y chang"], INK]], yy = y - 250;
	for (var i = 0; i < SP.length; i++) { L.push(tx(nm + " sp nhan " + i, SP[i][0], 18, FB, GREY, lx, yy, "l", 50)); yy += 50;
		for (var j = 0; j < SP[i][1].length; j++) { L.push(tx(nm + " sp gia tri " + i + "." + j, SP[i][1][j], 38, FS, SP[i][2], lx, yy, "l", -15)); yy += 50; }
		if (i < 2) { L.push(rr(nm + " ke sp " + i, 300, 2, 0, lx + 150, yy - 22, "#121516")); yy += 30; } }
	var wn = rr(nm + " canh bao", 300, 44, 22, lx + 150, y + 235, RD); L.push(wn, tx(nm + " canh bao chu", "KHÔNG DÀNH CHO BẠN", 18, FB, WH, lx + 150, y + 242, "c", 40));
	for (i = 0; i < 26; i++) { var bw = (i % 3 == 0) ? 6 : ((i % 5 == 0) ? 4 : 2); L.push(rr(nm + " ma vach " + i, bw, 80, 0, lx + 8 + i * 9, y + 330, "#121516")); }
	var n = nul(C, nm + " · cum"); pos(n, 0, 0); for (i = 0; i < L.length; i++) L[i].parent = n; pos(n, 0, 0); return { n: n, all: L };
}

// viên nang: pill trắng viền mực + chấm màu + chữ từ khoá (trả null cụm)
function capsule(nm, s, x, y, rot, col) {
	var t = tx(nm + " chu", s, 30, FB, INK, 0, 0, "l", -10), r = rect(t), w = r.w + 84, h = 74;
	var bg = rr(nm + " vo", w, h, 37, 0, 0, "#FFFFFF", { stroke: "#121516", sw: 2 }); fx(bg, "ADBE Drop Shadow", { "Opacity": 0.18 * 255, "Distance": 14, "Softness": 40, "Shadow Color": hex("#06191A"), "Direction": 180 });
	var d = ellL(C, nm + " cham", { w: 20, fill: col || RD, px: -w / 2 + 32, py: 0 }); pos(t, -w / 2 + 54 - r.l, -(r.t + r.h / 2)); t.moveBefore(bg); d.moveBefore(bg);
	var n = nul(C, nm); pos(n, 0, 0); bg.parent = n; d.parent = n; t.parent = n; pos(n, x, y); R_(n).setValue(rot || 0); return n;
}

// ---------- 3D ----------
function cam3(nm, posv, poi, zoom) { var c = C.layers.addCamera(nm, [540, 960]); T(c).property("ADBE Position").setValue(posv); T(c).property("ADBE Anchor Point").setValue(poi); c.property("ADBE Camera Options Group").property("ADBE Camera Zoom").setValue(zoom || 2200); return c; }
function to3D(l, p, rx, ry, rz) { l.threeDLayer = true; T(l).property("ADBE Position").setValue(p); if (rx) T(l).property("ADBE Rotate X").setValue(rx); if (ry) T(l).property("ADBE Rotate Y").setValue(ry); if (rz) T(l).property("ADBE Rotate Z").setValue(rz); return l; }
function null3(nm, p) { var n = nul(C, nm, true); T(n).property("ADBE Position").setValue(p); return n; }
// gắn danh sách layer 2D (đã đặt theo toạ độ khung) thành con 3D của null3 tại tâm (cx,cy)
function make3DGroup(nm, ls, cx, cy, p3, rx, ry, rz) {
	var n = null3(nm + " · 3D", [cx, cy, 0]);
	for (var i = 0; i < ls.length; i++) { var l = ls[i]; if (!l) continue; l.threeDLayer = true; var p = T(l).property("ADBE Position").value; T(l).property("ADBE Position").setValue([p[0], p[1], p.length > 2 ? p[2] : 0]); l.parent = n; }
	T(n).property("ADBE Position").setValue(p3); if (rx) T(n).property("ADBE Rotate X").setValue(rx); if (ry) T(n).property("ADBE Rotate Y").setValue(ry); if (rz) T(n).property("ADBE Rotate Z").setValue(rz); return n;
}
