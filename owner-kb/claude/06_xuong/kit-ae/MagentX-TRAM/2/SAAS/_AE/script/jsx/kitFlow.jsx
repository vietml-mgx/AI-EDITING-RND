// kitFlow.jsx — TRAM 2 bản SaaS theo 90 % DNA ref 021 Flowz (refs\021_flowz-match-cut\DNA.md), màu MagentX.
// DNA: match cut (cảnh trước TĂNG TỐC vào cắt, cảnh sau nối ĐÚNG tốc độ rồi hãm; cùng hướng; vật bàn giao cùng vị trí / cỡ) · xen nền tối ↔ sáng ·
// bộ hình tròn / viên thuốc / thẻ bo góc · chữ sans chữ thường nhỏ gọn, từ nhấn mint · pill mint chữ tối · icon 3D bóng · nhiều khoảng thở.
$.evalFile("G:/Duc Viet/MagentX/TRAM/2/QC/_AE/script/jsx/kitSaaS.jsx");
var SFM = "SFProDisplay-Medium", ICO = "G:/Duc Viet/MagentX/TRAM/2/SAAS/_AE/icons/", TXT = 72, DARKT = "#022A32";
// chữ sans kiểu ref (không viền đậm). o: {size, x, y, al, color, font, track}
function fTxt(c, name, s, o) { return tline(c, name, s, { size: o.size || TXT, font: o.font || SFM, color: o.color || "#F4FFFB", track: o.track === undefined ? -8 : o.track, x: o.x, y: o.y, al: o.al || "c", em: o.em }); }
// từ hiện theo lời: trượt lên nhẹ + nhoè → nét, từng từ đúng frame
function wordIn(l, w, o) { o = o || {}; reveal(l, w, { dy: o.dy === undefined ? 18 : o.dy, blur: o.blur === undefined ? 10 : o.blur, dur: o.dur || 6 }); return l; }

// ---------- NỀN ----------
function bgFlow(c, n, dark, o) {
	o = o || {}; try { app.project.bitsPerChannel = 16; } catch (e0) { }
	var cx = o.cx || 540, cy = o.cy || 860, bg = solid(c, dark ? "nen toi" : "nen sang", dark ? "#011A1F" : "#E8FCF4"); span(bg, 0, n);
	fx(bg, "ADBE Ramp", { "Start of Ramp": [cx, cy], "Start Color": hex(dark ? "#07505A" : "#FBFFFD"), "End of Ramp": [cx + 900, cy + 1250], "End Color": hex(dark ? "#010B0E" : "#9DECD3"), "Ramp Shape": 2 });
	var rot = nul(c, "nen · troi cham"); pos(rot, 540, 960); expr(R_(rot), "time * 6 + " + (o.rot0 || 0)); span(rot, 0, n);
	var B = dark ? [["quang mint", 900, 820, "#0E9C7C", 160, 1620, 280, 26], ["quang teal", 1000, 900, "#0A6E78", 940, 300, 300, 30]] : [["quang mint", 900, 860, "#5EF0C4", 120, 1700, 300, 34], ["quang trang", 1000, 900, "#FFFFFF", 900, 380, 280, 70]];
	for (var i = 0; i < B.length; i++) { var b = ellL(c, B[i][0], { w: B[i][1], h: B[i][2], fill: B[i][3], px: B[i][4], py: B[i][5] }); blur(b, B[i][6]); op(b, B[i][7]); b.blendingMode = dark ? BlendingMode.SCREEN : BlendingMode.NORMAL; b.parent = rot; span(b, 0, n); }
	if (dark) {   // vòng mờ đồng tâm rất nhạt như các cảnh tối của ref
		var rg = shp(c, "vong dong tam"); for (i = 0; i < 3; i++) addEll(rg, { w: 820 + i * 420, stroke: "#CFFFF0", sw: 2, strokeOp: 7 - i * 2, name: "vong " + i }); pos(rg, cx, cy); span(rg, 0, n);
		expr(S_c(rg), "k = 100 + 3 * Math.sin(time * 0.7); [k, k]");
	}
	var nz = adj(c, "hat nhieu"); span(nz, 0, n); var nzf = fx(nz, "ADBE Noise", { "Amount of Noise": dark ? 4 : 3 }); try { nzf.property(2).setValue(0); } catch (e1) { }
	return bg;
}
// ---------- ICON 3D ----------
// trả về NULL "· dong" (scale 100 % = đúng cỡ w; animate scale / xoay / vị trí trên null); opacity đặt trên layer ảnh: icOp(n, keys)
function icon(c, name, file, x, y, w) {
	var it = findItem(file) || importFile(ICO + file, "0_ICON"); var l = add(c, it, name); sc(l, w / it.width * 100); pos(l, x, y);
	fx(l, "ADBE Drop Shadow", { "Opacity": 0.22 * 255, "Distance": 10, "Softness": 60, "Shadow Color": hex("#00150F"), "Direction": 180 });
	var n = nul(c, name + " · dong"); pos(n, x, y); l.parent = n; n.__img = l; return n;
}
function icPop(n, f, n1) { K(S_c(n), [[f, s3(30), "x"], [f + 5, s3(107), "m"], [f + 10, s3(100), "h"]]); K(O_(n.__img), [[f, 0, "l"], [f + 2, 100, "h"]]); if (n1) { span(n, f, n1); span(n.__img, f, n1); } return n; }
// ---------- PILL MINT (chấm → viên thuốc giãn ngang, chữ hiện sau) ----------
function pillGrow(c, name, label, x, y, f, o) {
	o = o || {}; var p = pillS(c, name, label, x, y, { h: o.h || 100, size: o.size || 42, fill: o.fill || MINT, tcol: o.tcol || DARKT, w: o.w });
	var sz = p.bg.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property("ADBE Vector Shape - Rect").property("ADBE Vector Rect Size");
	K(sz, [[f, [p.h, p.h], "x"], [f + 10, [p.w, p.h], "h"]]);   // chấm tròn giãn thành viên thuốc, đỉnh tốc độ ở frame đầu
	K(O_(p.bg), [[f - 1, 0, "h"], [f, 100, "h"]]);
	var t = p.t; K(O_(t), [[f + 4, 0, "l"], [f + 9, 100, "h"]]); var bt = blur(t, 0); K(bt.property("Blurriness"), [[f + 4, 12, "x"], [f + 10, 0, "h"]]);
	fx(p.bg, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 40, "Glow Intensity": 0.5, "Composite Original": 1 });
	return p;
}
// ---------- A-ROLL TRONG KHUNG CO GIÃN (vật bàn giao của match cut) ----------
// footage = comp GOC (cat_tho 4K thu 50 %). Khung = shape bo góc làm track matte; kích thước khung / bo góc / vị trí keyframe theo các cú cắt.
// o.box = [[f, [w, h], r, [x, y], mode], ...]   o.zoom = [[f, %, mode], ...] (phóng footage trong khung, tâm (zx, zy))
function arollIn(c, name, f0, f1, o) {
	o = o || {}; var goc = findItem("GOC"), l = add(c, goc, name); l.audioEnabled = false; span(l, f0, f1);
	var m = shp(c, name + " · khung"); var g = addRect(m, { w: 1080, h: 1920, r: 0, fill: "#FFFFFF", name: "khung" }); pos(m, 540, 960); span(m, f0, f1); m.moveBefore(l);
	var rs = m.property("ADBE Root Vectors Group").property("khung").property("ADBE Vectors Group").property("ADBE Vector Shape - Rect");
	if (o.box) {
		var ks = [], kr = [], kp = [];
		for (var i = 0; i < o.box.length; i++) { var b = o.box[i]; ks.push([b[0], b[1], b[4] || "m"]); kr.push([b[0], b[2], b[4] || "m"]); kp.push([b[0], b[3], b[4] || "m"]); }
		K(rs.property("ADBE Vector Rect Size"), ks); K(rs.property("ADBE Vector Rect Roundness"), kr); K(P_(m), kp);
	}
	l.setTrackMatte(m, TrackMatteType.ALPHA); m.enabled = false;
	var z = nul(c, name + " · phong"); pos(z, o.zx || 540, o.zy || 900); span(z, f0, f1); l.parent = z;
	if (o.zoom) { var zk = []; for (i = 0; i < o.zoom.length; i++) zk.push([o.zoom[i][0], s3(o.zoom[i][1]), o.zoom[i][2] || "m"]); K(S_c(z), zk); }
	return { layer: l, matte: m, zoom: z };
}
// bóng tối mềm từ dưới lên cho chữ trên A-roll (Việt dặn: "shadow feather mờ từ dưới lên tinh tế")
function bottomShade(c, f0, f1, o) {
	o = o || {}; var s = solid(c, "bong toi tu duoi len", "#00090B"); span(s, f0, f1); op(s, o.op || 62);
	fx(s, "ADBE Linear Wipe", { "Transition Completion": o.top || 55, "Wipe Angle": 180, "Feather": o.feather || 520 });
	return s;
}
// vệt nhoè che mối cắt (2–4 frame quanh điểm cắt)
function seamBlur(c, f, n, amt) { var a = adj(c, "che moi cat " + f); span(a, f - n, f + n); var b = blur(a, 0); K(b.property("Blurriness"), [[f - n, 0, "a"], [f, amt || 26, "x"], [f + n, 0, "h"]]); return a; }
