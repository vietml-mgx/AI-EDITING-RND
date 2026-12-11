// kit5.jsx — đồ nghề TRAM 5 (Phase 1 lần 2, sau QC Việt 15/11 ~17h20):
//  · chữ CHỈ Bricolage + MARKER khối màu nổi để nhấn cụm từ (Việt chọn) — không Playfair
//  · UI vẽ lại theo style tài liệu "Phân tích prompt theo tầng.pdf": header đen, chữ hoa đậm + từ xanh, số viền khổng lồ, chấm đỏ, hàng thẻ trắng nhãn xanh nhỏ, pill "NGUYÊN TẮC" mint — chi tiết làm mờ (không lộ tài liệu)
//  · chữ / UI sau đầu bằng matte RVM; polaroid lớp học (TikTok Trâm ep13/ep20); bong bóng comment "xin prompt"
$.global.A5_LIB = true; $.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/p3_a5_lan9.jsx"); $.global.A5_LIB = false;
var D5 = 1689, R5 = "G:/Duc Viet/MagentX/TRAM/5/", GLOW_CHU = 2;
var PDF_BLACK = "#0D1112", PDF_BODY = "#EEF1EF", PDF_GREEN = "#1FB57E", PDF_GREY = "#5B6663";
function seqImport(first, name) {
	var it = findItem(name); if (it) return it;
	var io = new ImportOptions(new File(first)); io.sequence = true; io.forceAlphabetical = true;
	it = app.project.importFile(io); it.name = name; try { it.mainSource.conformFrameRate = 30; } catch (e) { } it.parentFolder = folder("1_NGUON"); return it;
}
function imp(path, name) { return findItem(name) || importFile(path, "1_NGUON"); }
// căn giữa 1 lớp chữ vào (x, y) theo khung thật của chữ
function centerAt(t, x, y) { var r = rect(t); pos(t, x - (r.l + r.w / 2), y - (r.t + r.h / 2)); return r; }
// MARKER: chữ đặt trên khối màu bo góc (khối vẽ trước, chữ đè lên). Trả {t, box, w, h}
function markerT(nm, s, size, font, tcol, bcol, x, y, o) {
	o = o || {}; var t = T4(nm, s, size, font || FB, tcol || INK, 0, 0, "c", o.trk === undefined ? -35 : o.trk); var r = centerAt(t, x, y);
	var px = o.px === undefined ? size * 0.22 : o.px, py = o.py === undefined ? size * 0.10 : o.py;
	var b = rectL(C, nm + " · marker", { w: r.w + 2 * px, h: r.h + 2 * py, r: o.rad === undefined ? size * 0.16 : o.rad, fill: bcol, px: x, py: y + (o.dyBox || 0) }); t.moveBefore(b);
	if (o.rot) { R_(b).setValue(o.rot); }
	return { t: t, box: b, w: r.w + 2 * px, h: r.h + 2 * py };
}
function smallT(nm, s, x, y, col) { var t = T4(nm, s, 64, FS, col || WH, x, y, "c", -35); shadowT(t); return t; }
function bigT(nm, s, x, y, col, size) { var t = T4(nm, s, size || 130, FB, col || WH, x, y, "c", -40); shadowT(t, 0.55); return t; }
// bong bóng comment kiểu app: avatar tròn + chữ; dark = kính tối
function bubble(nm, s, x, y, sc0, rot, dark) {
	var size = 36, t = T4(nm + " · chu", s, size, FS, dark ? WH : INK, 0, 0, "l", -15), r = rect(t);
	var w = r.w + 132, h = 84, bg = rectL(C, nm + " · nen", { w: w, h: h, r: 42, fill: dark ? "#0E1A1C" : "#FFFFFF", px: 0, py: 0 }); op(bg, dark ? 88 : 96);
	var av = ellL(C, nm + " · avatar", { w: 54, fill: dark ? GR : "#CFE9E0", px: -w / 2 + 46, py: 0 });
	var avt = T4(nm + " · avatar chu", "T", 26, FB, INK, 0, 0, "c", 0); centerAt(avt, -w / 2 + 46, 0);
	pos(t, -w / 2 + 84 - r.l, -(r.t + r.h / 2)); t.moveBefore(bg); av.moveBefore(bg); avt.moveBefore(av);
	fx(bg, "ADBE Drop Shadow", { "Opacity": 0.30 * 255, "Distance": 14, "Softness": 60, "Shadow Color": hex("#06191A"), "Direction": 180 });
	var n = nul(C, nm); pos(n, 0, 0); bg.parent = n; av.parent = n; avt.parent = n; t.parent = n; pos(n, x, y);   /* null ở gốc rồi mới dời: con giữ toạ độ tương đối */
	sc(n, sc0 || 100); R_(n).setValue(rot || 0); return { n: n, all: [bg, av, avt, t] };
}
// polaroid lớp học: khung trắng + clip (cover) + chú thích nhỏ
function polaroid(nm, item, t0, x, y, rot, w, f) {
	w = w || 230; var ih = w - 24, h = ih + 70, fr = rectL(C, nm + " · khung", { w: w, h: h, r: 10, fill: "#FFFFFF", px: 0, py: 0 });
	fx(fr, "ADBE Drop Shadow", { "Opacity": 0.38 * 255, "Distance": 16, "Softness": 50, "Shadow Color": hex("#06191A"), "Direction": 180 });
	var v = vcardS(C, nm, item, w - 24, ih, 6, {}); v.clip.startTime = F(f || 0) - t0; var cl = add(C, v.comp, nm + " · clip"); pos(cl, 0, -h / 2 + 12 + ih / 2);
	var n = nul(C, nm + " · polaroid"); pos(n, 0, 0); fr.parent = n; cl.parent = n; pos(n, x, y); R_(n).setValue(rot || 0); return { n: n, all: [fr, cl] };
}
// THẺ TÀI LIỆU kiểu PDF: header đen (tiêu đề hoa trắng + từ xanh + chấm đỏ + số viền) + thân sáng có các hàng (nhãn xanh nhỏ + dòng mờ)
function outlineNum(nm, s, size, x, y, col, opc) {
	var t = T4(nm, s, size, FB, col || "#FFFFFF", x, y, "r", -30); var tp = srcText(t), d = tp.value; d.applyFill = false; d.applyStroke = true; d.strokeColor = hex(col || "#2EE6A0"); d.strokeWidth = Math.max(2, size / 90); tp.setValue(d); op(t, opc === undefined ? 30 : opc); return t;
}
function docCard(nm, x, y, w, o) {
	o = o || {}; var hh = o.hh || 150, rows = o.rows || [], rh = o.rh || 46, bodyH = o.bodyH || (rows.length * rh + 40), h = hh + bodyH, ls = [];
	var body = rectL(C, nm + " · than", { w: w, h: h, r: 26, fill: PDF_BODY, px: 0, py: 0 }); ls.push(body);
	fx(body, "ADBE Drop Shadow", { "Opacity": 0.34 * 255, "Distance": 22, "Softness": 90, "Shadow Color": hex("#06191A"), "Direction": 180 });
	var head = shp(C, nm + " · header"); pos(head, 0, 0); addRect(head, { w: w, h: hh, r: 26, fill: PDF_BLACK, y: -h / 2 + hh / 2 }); addRect(head, { w: w, h: 30, r: 0, fill: PDF_BLACK, y: -h / 2 + hh - 15, name: "vuong" }); ls.push(head);
	if (o.num) { var nn = outlineNum(nm + " · so", o.num, o.numSize || hh * 1.05, w / 2 - 18, -h / 2 + hh * 0.92, "#2EE6A0", 26); ls.push(nn); }
	var tw = T4(nm + " · tieu de", o.t1 || "", o.tSize || 46, FB, WH, -w / 2 + 28, -h / 2 + hh * 0.52, "l", -30); ls.push(tw);
	if (o.t2) { var r1 = rect(tw); var tg = T4(nm + " · tieu de xanh", o.t2, o.tSize || 46, FB, "#2EE6A0", -w / 2 + 28 + r1.l + r1.w + 14, -h / 2 + hh * 0.52, "l", -30); ls.push(tg); var r2 = rect(tg); ls.push(ellL(C, nm + " · cham do", { w: 12, fill: RD, px: -w / 2 + 28 + r1.l + r1.w + 14 + r2.l + r2.w + 10, py: -h / 2 + hh * 0.52 - 6 })); }
	if (o.sub) { ls.push(T4(nm + " · phu de", o.sub, 26, FM, "#C9D3D1", -w / 2 + 28, -h / 2 + hh * 0.52 + 44, "l", -10)); }
	var y0 = -h / 2 + hh + 28 + rh / 2, rowLs = [];
	for (var i = 0; i < rows.length; i++) {
		var ry = y0 + i * rh, rr = rectL(C, nm + " · hang " + i, { w: w - 40, h: rh - 8, r: 12, fill: "#FFFFFF", px: 0, py: ry }); ls.push(rr);
		var lb = T4(nm + " · nhan " + i, rows[i][0], 20, FB, rows[i][2] || PDF_GREEN, -w / 2 + 42, ry + 7, "l", 40); ls.push(lb);
		// dòng mô tả: thanh xám mờ (chi tiết tài liệu được làm mờ) hoặc chữ thật nếu có
		if (rows[i][1]) { var dt = T4(nm + " · dong " + i, rows[i][1], 24, FM, PDF_GREY, -w / 2 + 250, ry + 8, "l", -10); ls.push(dt); if (o.blurRows) blur(dt, 7); }
		else { var bb = rectL(C, nm + " · mo " + i, { w: (w - 330) * (0.55 + 0.4 * ((i * 37) % 10) / 10), h: 12, r: 6, fill: "#9AA5A2", px: 0, py: ry }); T(bb).property("ADBE Anchor Point").setValue([-(w - 330) * (0.55 + 0.4 * ((i * 37) % 10) / 10) / 2, 0]); pos(bb, -w / 2 + 250, ry); op(bb, 60); blur(bb, 3); ls.push(bb); }
		rowLs.push(rr);
	}
	var n = nul(C, nm + " · the"); pos(n, 0, 0); for (i = 0; i < ls.length; i++) ls[i].parent = n; pos(n, x, y); if (o.rot) R_(n).setValue(o.rot); if (o.sc) sc(n, o.sc);
	return { n: n, all: ls, rows: rowLs, h: h };
}
// dấu ✓ / ✕ tĩnh (styleframe): tròn xanh + tích mực, hoặc tròn đỏ + chéo trắng
function badgeS(nm, x, y, size, kind) {
	var l = shp(C, nm), s = size * 0.2;
	if (kind == "x") { addPath(l, [[-s, -s], [s, s]], { closed: false, stroke: "#FFFFFF", sw: size * 0.1, cap: 1, name: "x1" }); addPath(l, [[s, -s], [-s, s]], { closed: false, stroke: "#FFFFFF", sw: size * 0.1, cap: 1, name: "x2" }); }
	else addPath(l, [[-s * 1.15, 0], [-s * 0.3, s * 0.85], [s * 1.25, -s * 0.85]], { closed: false, stroke: INK, sw: size * 0.11, cap: 1, join: 1, name: "tich" });
	addEll(l, { w: size, fill: kind == "x" ? RD : GR, name: "nen" });
	pos(l, x, y); fx(l, "ADBE Drop Shadow", { "Opacity": 60, "Distance": 4, "Softness": 18, "Shadow Color": hex("#000000"), "Direction": 180 }); return l;
}
// ô video bo góc thẳng (không xoay) + viền kính mảnh + bóng mềm — thay polaroid (Việt: "chưa thuận mắt") cho gọn, premium
function classTile(nm, item, t0, x, y, w, h, f) {
	var v = vcardS(C, nm, item, w, h, 30, {}); v.clip.startTime = F(f || 0) - t0; var cl = add(C, v.comp, nm + " · clip"); pos(cl, x, y);
	fx(cl, "ADBE Drop Shadow", { "Opacity": 0.40 * 255, "Distance": 18, "Softness": 80, "Shadow Color": hex("#06191A"), "Direction": 180 });
	var rim = shp(C, nm + " · vien"); addRect(rim, { w: w, h: h, r: 30, stroke: "#FFFFFF", sw: 2, strokeOp: 55 }); pos(rim, x, y);
	return { all: [cl, rim], clip: cl, rim: rim };
}
// toast kiểu iOS: viên tối + chấm tích xanh + chữ trắng
function toastS(nm, s, x, y) {
	var t = T4(nm + " · chu", s, 32, FS, WH, 0, 0, "l", -15), r = rect(t), w = r.w + 120, h = 76;
	var bg = rectL(C, nm + " · nen", { w: w, h: h, r: 38, fill: "#0E1A1C", px: x, py: y }); op(bg, 92);
	fx(bg, "ADBE Drop Shadow", { "Opacity": 0.35 * 255, "Distance": 14, "Softness": 60, "Shadow Color": hex("#000000"), "Direction": 180 });
	var tk = badgeS(nm + " · tich", x - w / 2 + 44, y, 40, "v"); pos(t, x - w / 2 + 78 - r.l, y - (r.t + r.h / 2)); t.moveBefore(bg); tk.moveBefore(bg);
	return { all: [bg, tk, t], w: w };
}
// thẻ level khoá học: thẻ trắng + nhãn LEVEL n + badge logo thật (Typo)
function levelCard(nm, img, n, x, y, w, h) {
	var c = rectL(C, nm + " · the", { w: w, h: h, r: 26, fill: "#FFFFFF", px: x, py: y }); fx(c, "ADBE Drop Shadow", { "Opacity": 0.30 * 255, "Distance": 16, "Softness": 70, "Shadow Color": hex("#06191A"), "Direction": 180 });
	var lb = T4(nm + " · nhan", "LEVEL " + n, 22, FB, PDF_GREEN, x - w / 2 + 24, y - h / 2 + 40, "l", 60);
	var lg = add(C, img, nm + " · badge"); sc(lg, Math.min((w - 40) / img.width, (h - 80) / img.height) * 100); pos(lg, x, y + 18);
	return { all: [c, lb, lg], card: c };
}
// lớp người cắt từ matte RVM (đặt TRÊN chữ/UI muốn nằm sau đầu). gocOff = frame GOC tại comp 0; alpha0 = frame GOC của ảnh alpha đầu tiên
function personCut(nm, G, alpha, gocOff, alpha0) {
	var p = add(C, G, nm + " · nguoi"); p.startTime = -F(gocOff); p.audioEnabled = false;
	var m = add(C, alpha, nm + " · matte RVM"); m.startTime = -F(gocOff - alpha0); sc(m, 100); pos(m, 540, 960);
	p.moveBefore(m); p.setTrackMatte(m, TrackMatteType.LUMA); m.enabled = false; return { p: p, m: m };
}
