// TRAM 4 · Phase 3 · hàm dùng chung cho styleframe / MG (tách từ p3_sf_v3.jsx). Gọi sau kit4.jsx.
var FX = "BricolageGrotesque36pt-ExtraBold", DK = "#0F1C1D", FOLD = FOLD || "6_STYLEFRAME P3";
var LOGO_DIR = "G:/Duc Viet/MagentX/TRAM/4/_AE/logo/";
function bgIvory(c) { var s = solid(c, "nen trang nga", "#F6F9F8"); fx(s, "ADBE Ramp", { "Start of Ramp": [540, 620], "Start Color": hex("#FFFFFF"), "End of Ramp": [540, 2200], "End Color": hex("#E4ECE9"), "Ramp Shape": 2 }); return s; }
function bgSky(c, item, t0) { var l = add(c, item, "troi that"); l.audioEnabled = false; sc(l, 1920 / item.height * 100); pos(l, 540, 960); l.startTime = -t0; return l; }
function shUI(l, k) { k = k || 1; fx(l, "ADBE Drop Shadow", { "Opacity": BONG_UI.o * 2.55 * k, "Distance": BONG_UI.d, "Softness": BONG_UI.s, "Shadow Color": hex("#06191A"), "Direction": 180 }); return l; }
function shT(l) { fx(l, "ADBE Drop Shadow", { "Opacity": BONG_CHU.o * 2.55, "Distance": BONG_CHU.d, "Softness": BONG_CHU.s, "Shadow Color": hex("#06191A"), "Direction": 180 }); return l; }
function card(nm, w, h, r, x, y, fill, o) { o = o || {}; return shUI(rectL(C, nm, { w: w, h: h, r: r, fill: fill, fillOp: o.op, stroke: o.stroke || "#07211F", sw: o.sw || 2, strokeOp: o.sop === undefined ? 9 : o.sop, px: x, py: y })); }
function gcard(nm, w, h, r, x, y) { var g = glass(nm, w, h, r, x, y); shUI(g[1]); return g; }
function tick(nm, x, y, kind, size) { var b = tickS(C, nm, x, y, size || 54, -20, kind); if (kind == "x") { try { b.property("ADBE Root Vectors Group").property("nen").property("ADBE Vectors Group").property("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(hex(RD)); } catch (e) { } } return b; }
function vclip(nm, item, w, h, r, x, y, t0, o) { o = o || {}; var v = vcardS(C, nm, item, w, h, r, { mosaic: o.mosaic, blur: o.blur, zoom: o.zoom, dy: o.dy }); v.clip.startTime = -(t0 || 0); var l = add(C, v.comp, nm + " · clip"); pos(l, x, y); if (o.hue) fx(l, "ADBE HUE SATURATION", { "Master Hue": o.hue }); return l; }
function sf(name, frames) { C = newComp(name, W, H, frames || 30, FOLD); return C; }
function grpR(nm, x, y, ls, rot) { var n = grp(nm, x, y, ls); R_(n).setValue(rot || 0); return n; }
function sticker(nm, s, x, y, fill, tcol, size, rot, o) {
	o = o || {}; var t = T4(nm + " chu", s, size || 40, o.font || FB, tcol || WH, 0, 0, "c", -25), r = rect(t), h = (size || 40) * 2.1, w = o.w || (r.w + h * 0.9);
	var b = shUI(rectL(C, nm + " nen", { w: w, h: h, r: o.r === undefined ? h / 2 : o.r, fill: fill, stroke: "#FFFFFF", sw: 9, px: x, py: y }));
	pos(t, x - (r.l + r.w / 2), y - (r.t + r.h / 2)); t.moveBefore(b); return grpR(nm, x, y, [b, t], rot);
}
function heartPath(nm, x, y, k, fill) { var l = shp(C, nm), V = [[0, 16], [-18, -5], [0, -9], [18, -5]], TI = [[4, -6], [3, 8], [-6, -10], [0, -12]], TO = [[-4, -6], [0, -12], [6, -10], [-3, 8]], v = [], ti = [], to = [];
	for (var i = 0; i < 4; i++) { v.push([V[i][0] * k, V[i][1] * k]); ti.push([TI[i][0] * k, TI[i][1] * k]); to.push([TO[i][0] * k, TO[i][1] * k]); }
	addPath(l, v, { closed: true, tin: ti, tout: to, fill: fill, stroke: "#FFFFFF", sw: 8, join: 1, name: "tim" }); pos(l, x, y); return shUI(l); }
function icon3(nm, file, x, y, w, rot) { var it = findItem(file) || importFile("G:/Duc Viet/MagentX/TRAM/2/SAAS/_AE/icons/" + file, "0_ICON"); var l = add(C, it, nm); sc(l, w / it.width * 100); pos(l, x, y); R_(l).setValue(rot || 0); shUI(l); return l; }
function logoL(nm, file, x, y, w, rot) { var it = findItem(file) || importFile(LOGO_DIR + file, "0_FOOTAGE"); var l = add(C, it, nm); sc(l, w / it.width * 100); pos(l, x, y); R_(l).setValue(rot || 0); return l; }
function bullet(nm, s, x, y, kind, col, size) { tick(nm + " dau", x + 25, y - 13, kind || "v", 44); return uiT(nm, s, size || 36, FS, col || INK, x + 62, y); }
function chipAt(nm, s, x, y, fill, tcol, size) { var p = pillS(C, nm, s, 0, y, { h: (size || 30) * 2.1, size: size || 30, fill: fill, tcol: tcol }); P_(p.bg).setValue([x + p.w / 2, y]); var tp = P_(p.t).value; P_(p.t).setValue([tp[0] + x + p.w / 2, tp[1]]); return p; }
function blob(nm, x, y, w, h, col, o, b) { var l = ellL(C, nm, { w: w, h: h, fill: col, px: x, py: y }); blur(l, b || 120); op(l, o || 18); return l; }
function inC(comp, fn) { var keep = C; C = comp; try { return fn(); } finally { C = keep; } }
// pattern thưa: chỉ logo X MagentX (Việt lần 3: "pattern nền bẩn")
function patternX(name, frames) {
	var pc = newComp(name, 1080, 1920, frames || 30, FOLD), XI = findItem("Logo-65_trim.png") || importFile(LOGO_DIR + "Logo-65_trim.png", "0_FOOTAGE");
	for (var r = -1; r < 10; r++) for (var c2 = -1; c2 < 6; c2++) { var l = add(pc, XI, "logo X"); sc(l, 46 / XI.width * 100); pos(l, c2 * 250 + (r % 2 ? 125 : 0) + 60, r * 230 + 80); }
	return pc;
}
// glyph model (giống icon trong bảng chọn model Higgsfield): 0 Seedance (4 vạch), 1 Kling (2 vòng), 2 Gemini (G)
function modelGlyph(i, x, y, k) {
	k = k || 1;
	if (i == 0) { var BH = [14, 26, 18, 30]; for (var b = 0; b < 4; b++) rectL(C, "vach seedance " + b, { w: 6 * k, h: BH[b] * k, r: 3 * k, fill: "#C9F23A", px: x + (-15 + b * 10) * k, py: y + (14 - BH[b] / 2) * k }); }
	if (i == 1) { var kl = shp(C, "dau kling"); var g1 = addEll(kl, { w: 30 * k, h: 16 * k, stroke: "#A4AAB0", sw: 3.5 * k, name: "v1" }); gT(g1).property("ADBE Vector Rotation").setValue(45);
		var e2 = addEll(kl, { w: 30 * k, h: 16 * k, stroke: "#A4AAB0", sw: 3.5 * k, name: "v2" }); gT(e2).property("ADBE Vector Rotation").setValue(-45); pos(kl, x, y); }
	if (i == 2) T4("dau G", "G", 34 * k, FB, "#A4AAB0", x, y + 12 * k, "c", 0);
}
// bảng chọn model Higgsfield vẽ lại — CHỈ 1 model (Việt lần 3: "ui của higgsfield chỉ hiện từng tên model một thôi")
var HF_NM = ["Seedance 2.5", "Kling 4.0", "Gemini Omni Flash 1.2"], HF_SP = [["1080p", "4s–30s"], ["1080p", "3s–30s"], ["4K", "3s–15s"]], HF_BADGE = ["TOP", "", "NEW"];
function hfSingle(i, tag, frames) {
	var W2 = 820, H2 = 300, pc = newComp("v4 HF 1 model " + tag, W2, H2, frames || 30, FOLD);   /* precomp phải dài bằng comp cha, không thì mất sau 1 s */
	inC(pc, function () {
		var body = rectL(C, "than (gradient)", { w: W2, h: H2, r: 34, fill: "#16181B", px: W2 / 2, py: H2 / 2 });
		fx(body, "ADBE Ramp", { "Start of Ramp": [W2 * 0.15, 0], "Start Color": hex("#24282D"), "End of Ramp": [W2 * 0.85, H2], "End Color": hex("#0A0B0D") });
		var y = 222;
		var gb = ellL(C, "quang xanh", { w: 780, h: 170, fill: GR, px: W2 / 2, py: y }); blur(gb, 70); op(gb, 18);
		var mg = shp(C, "kinh lup"); addEll(mg, { w: 26, stroke: "#8A9095", sw: 3.5, name: "tron" }); addPath(mg, [[9, 9], [18, 18]], { closed: false, stroke: "#8A9095", sw: 3.5, cap: 1, name: "can" }); pos(mg, 50, 56);
		uiT("search", "Search...", 28, FM, "#6F767C", 84, 66);
		rectL(C, "vach", { w: W2, h: 2, fill: "#FFFFFF", fillOp: 7, px: W2 / 2, py: 104 });
		var sp = shp(C, "sao featured"); addPath(sp, [[0, -11], [3, -3], [11, 0], [3, 3], [0, 11], [-3, 3], [-11, 0], [-3, -3]], { closed: true, fill: "#7B8287", name: "sao" }); pos(sp, 48, 142);
		uiT("featured", "Featured models", 22, FM, "#7B8287", 68, 150);
		var row = rectL(C, "hang chon", { w: 776, h: 100, r: 22, fill: "#18302A", stroke: GR, sw: 3, px: W2 / 2, py: y });
		fx(row, "ADBE Glo2", { "Glow Threshold": 30, "Glow Radius": 26, "Glow Intensity": 0.8, "Composite Original": 1 });
		rectL(C, "o icon", { w: 64, h: 64, r: 16, fill: "#22382F", px: 76, py: y }); modelGlyph(i, 76, y, 1);
		var nm = uiT("ten", HF_NM[i], 30, FS, "#FFFFFF", 126, y - 6), rn = rect(nm);
		if (HF_BADGE[i]) chipAt("nhan", HF_BADGE[i], 126 + rn.w + 14, y - 16, i == 0 ? "#3D7BFF" : "#D5FF3F", i == 0 ? WH : INK, 15);
		var px = 126; for (var s = 0; s < 2; s++) { var cp = chipAt("thong so " + s, HF_SP[i][s], px, y + 26, "#25292D", "#9AA0A6", 16); px += cp.w + 8; }
		var ck = shp(C, "dau chon"); addPath(ck, [[-12, 0], [-3, 9], [13, -9]], { closed: false, stroke: GR, sw: 4, cap: 1, join: 1, name: "tick" }); pos(ck, 758, y); fx(ck, "ADBE Glo2", { "Glow Threshold": 30, "Glow Radius": 14, "Glow Intensity": 0.8, "Composite Original": 1 });
		var gn = solid(C, "grain", "#808080"); gn.adjustmentLayer = true; fx(gn, "ADBE Noise", { "Amount of Noise": 4.5 });
		rectL(C, "vien sang", { w: W2 - 2, h: H2 - 2, r: 34, stroke: "#FFFFFF", sw: 2, strokeOp: 11, px: W2 / 2, py: H2 / 2 });
	});
	return pc;
}
function cam3(c, z, pos3, poi) { var cam = c.layers.addCamera("may quay 3D", [540, 960]); cam.property("ADBE Camera Options Group").property("ADBE Camera Zoom").setValue(z); CP(cam, "pos").setValue(pos3); CP(cam, "poi").setValue(poi); return cam; }
// key 2 điểm, ease mềm 2 đầu (kiểu Apple: chậm – trôi – chậm), cho thuộc tính spatial (position / POI)
function kEase2(p, t0, v0, t1, v1, inf) { p.setValueAtTime(t0, v0); p.setValueAtTime(t1, v1); var e = [new KeyframeEase(0, inf || 70)]; for (var k = 1; k <= p.numKeys; k++) p.setTemporalEaseAtKey(k, e, e); return p; }
