// TRAM 4 · Phase 3 · STYLEFRAME lần 3 — sửa theo góp ý Việt (15/11):
// 1: chữ nhỏ #00F7A9 xuống dưới, thẳng chữ "n", cả cụm căn giữa · 1,3,5,7,8,9: pattern mờ logo MagentX + icon · 2: logo to + giữa bong bóng, bỏ "hello, mình là"
// 4: bỏ cuộn phim → băng chuyền 3D clean premium · 6: bục 3D có camera · 7,8,9: vẽ lại bảng chọn model Higgsfield (gradient, grain, glow), mỗi thẻ 1 bố cục
// 10: logo AI Media Mastery to, nổi · tổng thể: cùng DNA nhưng đổi quy mô / bố cục (thẻ nổi, tràn viền chia đôi, bento, thẻ chồng, 3D).
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
var OUT = "C:/Users/ceomg/viet-work/tram4/sf3v3/", FX = "BricolageGrotesque36pt-ExtraBold", DK = "#0F1C1D", FOLD = "6_STYLEFRAME P3 v3";
var LOGO_DIR = "G:/Duc Viet/MagentX/TRAM/4/_AE/logo/";
function bgIvory(c) { var s = solid(c, "nen trang nga", "#F6F9F8"); fx(s, "ADBE Ramp", { "Start of Ramp": [540, 620], "Start Color": hex("#FFFFFF"), "End of Ramp": [540, 2200], "End Color": hex("#E4ECE9"), "Ramp Shape": 2 }); return s; }
function bgSky(c, item, t0) { var l = add(c, item, "troi that"); l.audioEnabled = false; sc(l, 1920 / item.height * 100); pos(l, 540, 960); l.startTime = -t0; return l; }
function shUI(l, k) { k = k || 1; fx(l, "ADBE Drop Shadow", { "Opacity": BONG_UI.o * 2.55 * k, "Distance": BONG_UI.d, "Softness": BONG_UI.s, "Shadow Color": hex("#06191A"), "Direction": 180 }); return l; }
function shT(l) { fx(l, "ADBE Drop Shadow", { "Opacity": BONG_CHU.o * 2.55, "Distance": BONG_CHU.d, "Softness": BONG_CHU.s, "Shadow Color": hex("#06191A"), "Direction": 180 }); return l; }
function card(nm, w, h, r, x, y, fill, o) { o = o || {}; return shUI(rectL(C, nm, { w: w, h: h, r: r, fill: fill, fillOp: o.op, stroke: o.stroke || "#07211F", sw: o.sw || 2, strokeOp: o.sop === undefined ? 9 : o.sop, px: x, py: y })); }
function gcard(nm, w, h, r, x, y) { var g = glass(nm, w, h, r, x, y); shUI(g[1]); return g; }
function tick(nm, x, y, kind, size) { var b = tickS(C, nm, x, y, size || 54, -20, kind); if (kind == "x") { try { b.property("ADBE Root Vectors Group").property("nen").property("ADBE Vectors Group").property("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(hex(RD)); } catch (e) { } } return b; }
function vclip(nm, item, w, h, r, x, y, t0, o) { o = o || {}; var v = vcardS(C, nm, item, w, h, r, { mosaic: o.mosaic, blur: o.blur, zoom: o.zoom, dy: o.dy }); v.clip.startTime = -(t0 || 0); var l = add(C, v.comp, nm + " · clip"); pos(l, x, y); if (o.hue) fx(l, "ADBE HUE SATURATION", { "Master Hue": o.hue }); return l; }
function sf(name) { C = newComp(name, W, H, 30, FOLD); return C; }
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
function tickPill(nm, s, x, y) {
	var t = uiT(nm + " chu", s, 32, FS, INK, 0, 0), r = rect(t), w = r.w + 120, h = 76;
	var b = shUI(rectL(C, nm + " nen", { w: w, h: h, r: h / 2, fill: "#FFFFFF", px: x, py: y }));
	var tk = tick(nm + " dau", x - w / 2 + 40, y, "v", 44);
	pos(t, x - w / 2 + 74 - r.l, y - (r.t + r.h / 2)); t.moveBefore(b); return b;
}
function inC(comp, fn) { var keep = C; C = comp; try { return fn(); } finally { C = keep; } }
// ---------- PATTERN mờ: logo X MagentX + icon nghề (play, sparkle AI, máy quay, chat, nam châm "Magent") ----------
function patIcon(k, x, y) {
	var l = shp(C, "icon " + k);
	if (k == "play") { addRect(l, { w: 60, h: 60, r: 18, stroke: INK, sw: 5, name: "khung" }); addPath(l, [[-7, -12], [14, 0], [-7, 12]], { closed: true, fill: INK, name: "tam giac" }); }
	if (k == "spark") { addPath(l, [[0, -32], [8, -8], [32, 0], [8, 8], [0, 32], [-8, 8], [-32, 0], [-8, -8]], { closed: true, fill: INK, name: "sao" }); addPath(l, [[24, -34], [27, -27], [34, -24], [27, -21], [24, -14], [21, -21], [14, -24], [21, -27]], { closed: true, fill: INK, name: "sao nho" }); }
	if (k == "cam") { addRect(l, { w: 68, h: 48, r: 12, y: 4, stroke: INK, sw: 5, name: "than" }); addEll(l, { w: 22, y: 4, stroke: INK, sw: 5, name: "ong kinh" }); addRect(l, { w: 22, h: 10, r: 4, x: -14, y: -24, fill: INK, name: "nut" }); }
	if (k == "chat") { addRect(l, { w: 64, h: 46, r: 16, stroke: INK, sw: 5, name: "khung" }); addPath(l, [[-16, 22], [-24, 36], [-2, 23]], { closed: false, stroke: INK, sw: 5, cap: 1, join: 1, name: "duoi" }); for (var i = 0; i < 3; i++) addEll(l, { w: 8, x: -14 + i * 14, fill: INK, name: "cham" + i }); }
	if (k == "clap") { addRect(l, { w: 64, h: 44, r: 8, y: 10, stroke: INK, sw: 5, name: "than" }); addPath(l, [[-33.7, -22], [30.8, -35.7], [33.7, -22], [-30.8, -8.3]], { closed: true, stroke: INK, sw: 5, join: 1, name: "thanh" }); addPath(l, [[-8, -27], [0, -15]], { closed: false, stroke: INK, sw: 5, cap: 1, name: "soc 1" }); addPath(l, [[10, -31], [18, -19]], { closed: false, stroke: INK, sw: 5, cap: 1, name: "soc 2" }); }
	pos(l, x, y); return l;
}
function patternComp() {
	var pc = newComp("v3 PATTERN MagentX", 1080, 1920, 30, FOLD);
	var XI = findItem("Logo-65_trim.png") || importFile(LOGO_DIR + "Logo-65_trim.png", "0_FOOTAGE");
	inC(pc, function () {
		var KIND = ["x", "play", "spark", "cam", "chat", "clap"];
		for (var r = -1; r < 13; r++) for (var c2 = -1; c2 < 8; c2++) {
			var x = c2 * 180 + (r % 2 ? 90 : 0) + 40, y = r * 160 + 60, k = KIND[(c2 + r * 2 + 60) % 6];
			if (k == "x") { var l = add(pc, XI, "logo X"); sc(l, 56 / XI.width * 100); pos(l, x, y); } else patIcon(k, x, y);
		}
	});
	return pc;
}
var PAT;
function addPattern(c, opv) { var l = add(c, PAT, "pattern MagentX (mo)"); pos(l, 540, 960); sc(l, 118); R_(l).setValue(-12); op(l, opv || 6); return l; }
// ---------- BẢNG CHỌN MODEL Higgsfield vẽ lại (ref: _AE\higgsfield\hf_chon-model_3-model.png) ----------
var HF_NM = ["Seedance 2.5", "Kling 4.0", "Gemini Omni Flash 1.2"], HF_SP = [["1080p", "4s–30s"], ["1080p", "3s–30s"], ["4K", "3s–15s"]], HF_BADGE = ["TOP", "", "NEW"];
function hfPanel(sel, tag) {
	var W2 = 820, H2 = 540, pc = newComp("v3 HF panel " + tag, W2, H2, 30, FOLD);
	inC(pc, function () {
		var body = rectL(C, "than (gradient)", { w: W2, h: H2, r: 34, fill: "#16181B", px: W2 / 2, py: H2 / 2 });
		fx(body, "ADBE Ramp", { "Start of Ramp": [W2 * 0.15, 0], "Start Color": hex("#24282D"), "End of Ramp": [W2 * 0.85, H2], "End Color": hex("#0A0B0D") });
		var RY = [238, 352, 466], i;
		var gb = ellL(C, "quang xanh hang chon", { w: 780, h: 170, fill: GR, px: W2 / 2, py: RY[sel] }); blur(gb, 70); op(gb, 18);
		var mg = shp(C, "kinh lup"); addEll(mg, { w: 26, stroke: "#8A9095", sw: 3.5, name: "tron" }); addPath(mg, [[9, 9], [18, 18]], { closed: false, stroke: "#8A9095", sw: 3.5, cap: 1, name: "can" }); pos(mg, 50, 60);
		uiT("search", "Search...", 28, FM, "#6F767C", 84, 70);
		rectL(C, "vach", { w: W2, h: 2, fill: "#FFFFFF", fillOp: 7, px: W2 / 2, py: 112 });
		var sp = shp(C, "sao featured"); addPath(sp, [[0, -11], [3, -3], [11, 0], [3, 3], [0, 11], [-3, 3], [-11, 0], [-3, -3]], { closed: true, fill: "#7B8287", name: "sao" }); pos(sp, 48, 158);
		uiT("featured", "Featured models", 22, FM, "#7B8287", 68, 166);
		for (i = 0; i < 3; i++) {
			var y = RY[i], on = i == sel;
			var row = rectL(C, "hang " + i, { w: 776, h: 100, r: 22, fill: on ? "#18302A" : "#FFFFFF", fillOp: on ? 100 : 3, stroke: on ? GR : "#FFFFFF", sw: on ? 3 : 1.5, strokeOp: on ? 100 : 6, px: W2 / 2, py: y });
			if (on) fx(row, "ADBE Glo2", { "Glow Threshold": 30, "Glow Radius": 26, "Glow Intensity": 0.8, "Composite Original": 1 });
			rectL(C, "o icon " + i, { w: 64, h: 64, r: 16, fill: on ? "#22382F" : "#24282C", px: 76, py: y });
			if (i == 0) { var BH = [14, 26, 18, 30]; for (var b = 0; b < 4; b++) rectL(C, "vach seedance " + b, { w: 6, h: BH[b], r: 3, fill: "#C9F23A", px: 61 + b * 10, py: y + 14 - BH[b] / 2 }); }
			if (i == 1) { var kl = shp(C, "dau kling"); var g1 = addEll(kl, { w: 30, h: 16, stroke: "#A4AAB0", sw: 3.5, name: "v1" }); gT(g1).property("ADBE Vector Rotation").setValue(45);
				var g2 = kl.property("ADBE Root Vectors Group"); var e2 = addEll(kl, { w: 30, h: 16, stroke: "#A4AAB0", sw: 3.5, name: "v2" }); gT(e2).property("ADBE Vector Rotation").setValue(-45); pos(kl, 76, y); }
			if (i == 2) T4("dau G", "G", 34, FB, "#A4AAB0", 76, y + 12, "c", 0);
			var nm = uiT("ten " + i, HF_NM[i], 30, FS, "#FFFFFF", 126, y - 6), rn = rect(nm);
			if (HF_BADGE[i]) chipAt("nhan " + i, HF_BADGE[i], 126 + rn.w + 14, y - 16, i == 0 ? "#3D7BFF" : "#D5FF3F", i == 0 ? WH : INK, 15);
			var px = 126; for (var s = 0; s < 2; s++) { var cp = chipAt("thong so " + i + s, HF_SP[i][s], px, y + 26, "#25292D", "#9AA0A6", 16); px += cp.w + 8; }
			if (on) { var ck = shp(C, "dau chon"); addPath(ck, [[-12, 0], [-3, 9], [13, -9]], { closed: false, stroke: GR, sw: 4, cap: 1, join: 1, name: "tick" }); pos(ck, 758, y); fx(ck, "ADBE Glo2", { "Glow Threshold": 30, "Glow Radius": 14, "Glow Intensity": 0.8, "Composite Original": 1 }); }
		}
		var gn = solid(C, "grain", "#808080"); gn.adjustmentLayer = true; fx(gn, "ADBE Noise", { "Amount of Noise": 4.5 });
		rectL(C, "vien sang", { w: W2 - 2, h: H2 - 2, r: 34, stroke: "#FFFFFF", sw: 2, strokeOp: 11, px: W2 / 2, py: H2 / 2 });
	});
	return pc;
}
function cam3(c, z, pos3, poi) { var cam = c.layers.addCamera("may quay 3D", [540, 960]); cam.property("ADBE Camera Options Group").property("ADBE Camera Zoom").setValue(z); CP(cam, "pos").setValue(pos3); CP(cam, "poi").setValue(poi); return cam; }

(function () {
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/4/_AE/TRAM4.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; W = 1080; H = 1920; new Folder(OUT).create();
		var A = findItem("tram_ai_draft480_A.mp4"), B = findItem("tram_ai_hd1080_B.mp4"), G = findItem("GOC");
		var T2 = findItem("T2_cumulus-bank_32985126_2560.mp4"), T4i = findItem("T4_moving-white-clouds_33764940_2560.mp4");
		var LOGO = findItem("Typo-07.png"), HIEU = findItem("face_hieu.png");
		var list = [], i, c;
		var OLD = ["SF3v3_04_MG2_bang-chuyen-3D", "v3 canh 0", "v3 canh 1", "v3 canh 2", "v3 hang canh", "SF3v3_04_MG2_hang-the-3D", "_test_khong-camera", "_test_khong-3D", "_test_renderer"];
		for (i = 0; i < OLD.length; i++) delItem(OLD[i]);
		PAT = patternComp();
		// ===== 01 · MG1 · nền sáng + pattern · cụm chữ căn giữa (to trên, nhỏ mint dưới thẳng chữ "n" của "nhỏ") + widget donut tối =====
		c = sf("SF3v3_01_MG1"); bgIvory(c); addPattern(c);
		var big = T4("tieu de to", "phần nhỏ", 170, FX, INK, 0, 430, "l", -50), rb = rect(big);
		var tmp = T4("_do", "nhỏ", 170, FX, INK, 0, 430, "l", -50), rn0 = rect(tmp); tmp.remove();
		var nX = rb.w - rn0.w, sm = T4("tieu de nho", "model chỉ là", 66, FS, GR, 0, 0, "l"), rs = rect(sm);
		var Lx = Math.min(0, nX), Rx = Math.max(rb.w, nX + rs.w), off = 540 - (Lx + Rx) / 2;
		pos(big, off - rb.l, 430); pos(sm, off + nX - rs.l, 540); shT(sm);
		card("widget toi", 900, 640, 60, 540, 1120, DK, { stroke: "#FFFFFF", sop: 8 });
		var dn = shp(C, "donut"); addEll(dn, { w: 330, stroke: GR, sw: 46, name: "model" }); addEll(dn, { w: 330, stroke: "#2A3B3B", sw: 46, name: "nen" });
		var tr = dn.property("ADBE Root Vectors Group").property("model").property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim"); tr.property("ADBE Vector Trim End").setValue(14); tr.moveTo(2); pos(dn, 330, 1120);
		fx(dn, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 22, "Glow Intensity": 0.6, "Composite Original": 1 });
		T4("trong donut", "?", 120, FX, "#5E7270", 330, 1162, "c", 0);
		dot("cham model", 590, 1020, 24, GR); uiT("nhan model", "model", 44, FS, WH, 620, 1035); uiT("nhan model phu", "phần nhỏ", 32, FM, "#8FA3A0", 620, 1082);
		dot("cham an", 590, 1180, 24, "#4A5C5B"); uiT("nhan an", "phần lớn", 44, FS, WH, 620, 1195); uiT("nhan an phu", "nằm ở chỗ khác", 32, FM, "#8FA3A0", 620, 1242);
		sticker("st it ai", "ít ai để ý", 760, 1442, RD, WH, 40, -6);
		list.push(c);
		// ===== 02 · THẺ TRÂM · mây · logo MagentX to giữa bong bóng, bỏ "hello, mình là" =====
		c = sf("SF3v3_02_the-nhan-vat"); bgSky(c, T2, 2);
		var gl = add(C, G, "Tram (the)"); gl.startTime = -9.3; var mt = rectL(C, "matte the", { w: 742, h: 538, r: 52, fill: "#FFFFFF", px: 539.5, py: 847.5 }); gl.setTrackMatte(mt, TrackMatteType.ALPHA); mt.enabled = false;
		shUI(rectL(C, "vien the", { w: 742, h: 538, r: 52, stroke: "#FFFFFF", sw: 9, px: 539.5, py: 847.5 }), 1.3);
		var lb = shUI(rectL(C, "st logo nen", { w: 430, h: 132, r: 66, fill: "#FFFFFF", stroke: "#FFFFFF", sw: 9, px: 790, py: 1112 }));
		var lgm = logoL("st logo", "Logo-57_trim.png", 790, 1112, 350, 0); grpR("st logo MagentX", 790, 1112, [lb, lgm], -6);
		var bub = shp(C, "st hello nen"); addRect(bub, { w: 270, h: 116, r: 58, fill: GR, stroke: "#FFFFFF", sw: 9, name: "bong" }); addPath(bub, [[-60, 50], [-96, 92], [-24, 56]], { closed: true, fill: GR, stroke: "#FFFFFF", sw: 9, join: 1, name: "duoi" });
		addPath(bub, [[-64, 40], [-96, 92], [-20, 46]], { closed: true, fill: GR, name: "duoi phu" });
		try { bub.property("ADBE Root Vectors Group").property("duoi phu").moveTo(1); } catch (eM) { log("bub " + eM); }
		pos(bub, 270, 560); shUI(bub); var bt = T4("st hello chu", "hello!", 56, FX, INK, 0, 0, "c", -20), rbt = rect(bt); pos(bt, 270 - (rbt.l + rbt.w / 2), 560 - (rbt.t + rbt.h / 2)); grpR("st hello", 270, 560, [bub, bt], -10);
		var ten = T4("ten Tram", "Trâm", 230, FX, INK, 0, 0, "l", -45), rt = rect(ten), bw = rt.w + 120, bh = rt.h + 80, bx = 150 + bw / 2, by = 1350;
		var hb = shUI(rectL(C, "nen ten Tram", { w: bw, h: bh, r: 46, fill: GR, stroke: "#FFFFFF", sw: 10, px: bx, py: by }), 1.3);
		pos(ten, bx - (rt.l + rt.w / 2), by - (rt.t + rt.h / 2)); ten.moveBefore(hb); grpR("ten Tram sticker", bx, by, [hb, ten], -4);
		icon3("st sparkle", "icon_10_sparkle.png", 905, 610, 150, 14); heartPath("st tim", bx + bw / 2 - 10, by - bh / 2 + 6, 2.3, RD);
		list.push(c);
		// ===== 03 · MG2a · sáng + pattern · 2 polaroid nghiêng =====
		c = sf("SF3v3_03_MG2_polaroid"); bgIvory(c); addPattern(c);
		T4("tieu de nho", "ảnh input mờ", 64, FS, INK, 540, 330); T4("tieu de to", "video kém", 140, FX, RD, 540, 470, "c", -45);
		var P1a = card("polaroid 1", 430, 530, 14, 340, 960, "#FFFFFF"); var P1b = vclip("v3 polaroid 1 anh", B, 386, 400, 6, 340, 912, 1.2, { blur: 16 }); var P1c = uiT("polaroid 1 chu", "ảnh input", 38, FS, GREY, 340, 1180, "c");
		grpR("polaroid input", 340, 960, [P1a, P1b, P1c], -7);
		var P2a = card("polaroid 2", 430, 530, 14, 735, 1330, "#FFFFFF"); var P2b = vclip("v3 polaroid 2 anh", A, 386, 400, 6, 735, 1282, 2.0, { mosaic: 16 }); var P2c = uiT("polaroid 2 chu", "video", 38, FS, GREY, 735, 1550, "c");
		grpR("polaroid video", 735, 1330, [P2a, P2b, P2c], 6);
		var ar = shp(C, "mui ten cong"); addPath(ar, [[0, 0], [150, 120]], { closed: false, tin: [[0, 0], [-10, -90]], tout: [[90, -20], [0, 0]], stroke: INK, sw: 7, cap: 1, dash: [16, 12], name: "than" }); addPath(ar, [[132, 92], [152, 122], [118, 122]], { closed: false, stroke: INK, sw: 7, cap: 1, join: 1, name: "dau" }); pos(ar, 470, 1180);
		var kc = ellL(C, "st kem nen", { w: 160, fill: RD, stroke: "#FFFFFF", sw: 9, px: 905, py: 1120 }); shUI(kc); var kt = T4("st kem chu", "kém", 54, FX, WH, 0, 0, "c", -20), rk = rect(kt); pos(kt, 905 - (rk.l + rk.w / 2), 1120 - (rk.t + rk.h / 2)); grpR("st kem", 905, 1120, [kc, kt], 12);
		list.push(c);
		// ===== 04 · MG2b · mây · bảng kính character sheet + BĂNG CHUYỀN 3D 3 cảnh (mỗi cảnh 1 mặt) =====
		c = sf("SF3v3_04_MG2_hang-the-timeline"); bgSky(c, T4i, 3);
		shT(T4("tieu de nho", "thiếu character sheet", 60, FS, WH, 90, 290, "l")); shT(T4("tieu de to", "mỗi cảnh 1 mặt", 120, FX, RD, 84, 420, "l", -45));
		gcard("bang sheet", 920, 360, 44, 540, 720); uiT("bang sheet chu", "character sheet", 38, FB, INK, 110, 600);
		var SL = ["trước", "sau", "mặt"]; for (i = 0; i < 3; i++) { var sx = 250 + i * 290; rectL(C, "o trong " + i, { w: 240, h: 200, r: 22, stroke: "#7D8F8B", sw: 4, dash: [14, 10], px: sx, py: 750 }); uiT("o chu " + i, SL[i], 32, FS, "#5E7270", sx, 763, "c"); }
		sticker("st thieu", "thiếu", 905, 560, RD, WH, 40, 10);
		// hàng 3 thẻ phẳng bằng nhau + dải timeline cảnh 01 → 03 bên dưới (clean premium, không nghiêng)
		var SHOT = [[B, 0.5, 1.9, 233, 0], [A, 5.8, 1.25, 30, 12], [A, 2.5, 2.0, 300, -10]];
		for (i = 0; i < 3; i++) {
			var cx4 = 190 + i * 350;
			shUI(rectL(C, "nen trang " + i, { w: 310, h: 450, r: 34, fill: "#FFFFFF", px: cx4, py: 1290 }), 1.3);
			vclip("v3 canh clip " + i, SHOT[i][0], 290, 430, 24, cx4, 1290, SHOT[i][1], { zoom: SHOT[i][2], dy: SHOT[i][3], hue: SHOT[i][4] });
		}
		sticker("st khac 1", "≠", 365, 1290, RD, WH, 40, -8, { w: 88, r: 44 }); sticker("st khac 2", "≠", 715, 1290, RD, WH, 40, 8, { w: 88, r: 44 });
		var tl4 = rectL(C, "duong timeline", { w: 700, h: 4, r: 2, fill: "#FFFFFF", fillOp: 85, px: 540, py: 1600 }); shT(tl4);
		for (i = 0; i < 3; i++) { var dx4 = 190 + i * 350; shT(ellL(C, "moc " + i, { w: 26, fill: "#FFFFFF", stroke: RD, sw: 6, px: dx4, py: 1600 })); shT(T4("nhan moc " + i, "cảnh 0" + (i + 1), 30, FS, WH, dx4, 1660, "c", -10)); }
		list.push(c);
		// ===== 05 · MG2c · CHIA ĐÔI: trên sáng + pattern, dưới app tối tràn viền (bottom sheet) =====
		c = sf("SF3v3_05_MG2_chia-doi"); bgIvory(c); addPattern(c);
		T4("tieu de nho", "cùng một model", 64, FS, INK, 540, 330); T4("tieu de to", "khác ảnh input", 124, FX, GRD, 540, 466, "c", -45);
		var sh5 = rectL(C, "app toi tran vien", { w: 1080, h: 1500, r: 60, fill: "#121516", px: 540, py: 1450 }); fx(sh5, "ADBE Ramp", { "Start of Ramp": [540, 700], "Start Color": hex("#1B2022"), "End of Ramp": [540, 1920], "End Color": hex("#0A0C0D") }); shUI(sh5, 1.3);
		rectL(C, "tay nam", { w: 120, h: 10, r: 5, fill: "#FFFFFF", fillOp: 25, px: 540, py: 736 });
		blob("quang xanh app", 290, 1150, 520, 700, GR, 10, 140);
		chipAt("chip model", "Seedance 2.5", 70, 810, "#23292B", WH, 30); uiT("cung model", "cùng model", 30, FM, "#8FA3A0", 1010, 822, "r");
		var V2 = [[290, B, 1.0, false, "input nét", "v", 0], [790, A, 1.4, true, "input mờ", "x", 14]];
		for (i = 0; i < 2; i++) { vclip("v3 o ket qua " + i, V2[i][1], 470, 640, 30, V2[i][0], 1200, V2[i][2], { mosaic: V2[i][3] ? 18 : 0, zoom: 1.3, dy: 120 }); tick("dau " + i, V2[i][0] + 195, 912, V2[i][5], 64);
			vclip("v3 anh input " + i, B, 84, 84, 18, V2[i][0] - 175, 1600, 1.2, { blur: V2[i][6], zoom: 2, dy: 60 }); uiT("chu input " + i, V2[i][4], 34, FS, i ? "#FF8DA3" : GR, V2[i][0] - 115, 1612); }
		list.push(c);
		// ===== 06 · MG3 · mây · BỤC 3D thật (3 khối bằng nhau) + vương miện bị gạch, camera 3D nhìn chéo từ trên-phải =====
		c = sf("SF3v3_06_MG3_buc-3D"); bgSky(c, T2, 6);
		shT(T4("tieu de nho", "không có model nào", 64, FS, WH, 540, 300)); shT(T4("tieu de to", "xịn nhất", 170, FX, RD, 540, 470, "c", -50));
		var MD = ["Seedance 2.5", "Omni Flash 1.2", "Kling 4.0"], BW = 270, BHh = 360, BD = 270, FY = 1460, CAMP = [920, 520, -3000];
		var fronts = [];
		for (i = 0; i < 3; i++) {
			(function (k) {
				var pc = newComp("v3 buc mat truoc " + k, BW, BHh, 30, FOLD);
				inC(pc, function () {
					var b = rectL(C, "mat", { w: BW, h: BHh, fill: "#FFFFFF", px: BW / 2, py: BHh / 2 }); fx(b, "ADBE Ramp", { "Start of Ramp": [BW / 2, 0], "Start Color": hex("#FFFFFF"), "End of Ramp": [BW / 2, BHh], "End Color": hex("#D6E6EC") });
					rectL(C, "vach xanh", { w: BW, h: 8, fill: GR, px: BW / 2, py: 4 });
					T4("ten", MD[k], 27, FB, INK, BW / 2, 70, "c", -20); T4("bang", "=", 170, FX, GRD, BW / 2, 292, "c", 0);
				});
				fronts.push(pc);
			})(i);
		}
		var cpw = newComp("v3 vuong mien", 440, 340, 30, FOLD);
		inC(cpw, function () {
			var cw = shp(C, "mien"); addPath(cw, [[-120, 60], [-120, -50], [-60, 5], [0, -80], [60, 5], [120, -50], [120, 60]], { closed: true, fill: "#FFFFFF", stroke: "#FFFFFF", sw: 8, join: 1, name: "mien" }); pos(cw, 220, 180); shUI(cw);
			for (var j = 0; j < 3; j++) dot("ngoc " + j, 220 + (j - 1) * 120, 180 + (j == 1 ? -80 : -50), 26, GR);
			var st = shp(C, "gach do"); addPath(st, [[-150, -100], [150, 100]], { closed: false, stroke: RD, sw: 18, cap: 1, name: "g" }); pos(st, 220, 170); shUI(st);
		});
		cam3(C, 2900, CAMP, [540, 1170, 0]);
		for (i = 0; i < 3; i++) {
			var bx3 = 540 + (i - 1) * 310;
			var sd0 = ellL(C, "bong san " + i, { w: 340, h: 340, fill: "#0B2A40", px: 0, py: 0 }); blur(sd0, 40); op(sd0, 26); set3D(sd0, bx3 + 30, FY + 1, 30, 90);
			var tp = rectL(C, "mat tren " + i, { w: BW, h: BD, fill: "#FFFFFF", px: 0, py: 0 }); set3D(tp, bx3, FY - BHh, 0, 90);
			if (CAMP[0] > bx3 + BW / 2) { var sd = rectL(C, "mat ben phai " + i, { w: BD, h: BHh, fill: "#B9D0DC", px: 0, py: 0 }); set3D(sd, bx3 + BW / 2, FY - BHh / 2, 0, 0, 90); }
			if (CAMP[0] < bx3 - BW / 2) { var sl = rectL(C, "mat ben trai " + i, { w: BD, h: BHh, fill: "#E3EEF2", px: 0, py: 0 }); set3D(sl, bx3 - BW / 2, FY - BHh / 2, 0, 0, 90); }
			var fl = add(C, fronts[i], "mat truoc " + i); set3D(fl, bx3, FY - BHh / 2, -BD / 2);
		}
		var crl = add(C, cpw, "vuong mien 3D"); set3D(crl, 540, 790, 0, -12, -10);
		sticker("st xin nhat", "xịn nhất?", 800, 640, RD, WH, 36, 9);
		list.push(c);
		// ===== 07 · MG4 Seedance · sáng + pattern · bảng chọn model vẽ lại + THẺ CHỒNG (clip ngang + thanh thời lượng 30 giây) =====
		c = sf("SF3v3_07_MG4_seedance"); bgIvory(c); addPattern(c);
		blob("quang bang", 540, 440, 900, 520, GR, 16, 130);
		var hp7 = add(C, hfPanel(0, "seedance"), "bang chon model (ve lai)"); pos(hp7, 540, 430); sc(hp7, 112); shUI(hp7, 1.5);
		var gh2 = card("the ma 2", 860, 820, 52, 572, 1352, "#D9E6E2"); R_(gh2).setValue(4);
		var gh1 = card("the ma 1", 880, 830, 52, 556, 1330, "#ECF3F1"); R_(gh1).setValue(2);
		card("the chinh", 900, 840, 52, 540, 1310, "#FFFFFF");
		vclip("v3 clip seedance", B, 840, 400, 34, 540, 1110, 1.0, { dy: 343 }); chipAt("nhan clip 7", "clip mẫu · thay sau", 92, 1272, "#07211F", WH, 17);
		uiT("ten model", "Seedance 2.5", 72, FX, INK, 100, 1410);
		var px7 = 100; for (i = 0; i < 2; i++) { var cp7 = chipAt("chip " + i, ["1080p", "4–30 s"][i], px7, 1468, "#E6EEEB", GREY, 26); px7 += cp7.w + 12; }
		bullet("y0", "giữ mặt tốt qua nhiều cảnh", 100, 1566, "v", INK, 34);
		rectL(C, "thanh nen", { w: 880, h: 12, r: 6, fill: "#DCE6E2", x: 440, px: 100, py: 1652 }); var fill7 = rectL(C, "thanh 30s", { w: 880, h: 12, r: 6, fill: GR, x: 440, px: 100, py: 1652 }); fx(fill7, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 14, "Glow Intensity": 0.5, "Composite Original": 1 });
		var ph = ellL(C, "dau phat", { w: 34, fill: "#FFFFFF", stroke: GR, sw: 7, px: 980, py: 1652 }); shUI(ph);
		uiT("moc 0", "0:00", 24, FM, GREY, 100, 1698); uiT("moc 30", "0:30", 24, FB, GRD, 980, 1698, "r");
		sticker("st 30s", "gen tới 30 giây", 820, 1592, GR, INK, 28, -4);
		list.push(c);
		// ===== 08 · MG4 Omni · sáng + pattern · bảng chọn model + BENTO 4 ô =====
		c = sf("SF3v3_08_MG4_omni-bento"); bgIvory(c); addPattern(c);
		blob("quang bang", 540, 340, 820, 460, GR, 14, 120);
		var hp8 = add(C, hfPanel(2, "omni"), "bang chon model (ve lai)"); pos(hp8, 540, 335); sc(hp8, 88); shUI(hp8, 1.5);
		var oA = vclip("v3 clip omni", A, 460, 740, 40, 290, 990, 5.8, { zoom: 1.25, dy: 30 }); shUI(oA); chipAt("nhan clip 8", "clip mẫu · thay sau", 84, 1318, "#07211F", WH, 17);
		var oB = shUI(rectL(C, "o 4K", { w: 480, h: 290, r: 40, fill: GR, px: 780, py: 765 }));
		T4("so 4K", "4K", 190, FX, INK, 582, 828, "l", -40); uiT("nhan 4K", "độ phân giải tối đa", 28, FM, INK, 590, 878);
		shUI(rectL(C, "o thoai", { w: 480, h: 430, r: 40, fill: DK, px: 780, py: 1145 }));
		for (i = 0; i < 22; i++) { var hh = 16 + Math.abs(Math.sin(i * 1.3) * Math.cos(i * 0.45)) * 110; rectL(C, "song " + i, { w: 10, h: hh, r: 5, fill: GR, px: 590 + i * 18, py: 1060 }); }
		uiT("thoai 1", "thoại tiếng Việt", 40, FB, WH, 586, 1250); uiT("thoai 2", "cực tốt", 40, FB, GR, 586, 1302);
		shUI(rectL(C, "o ten", { w: 960, h: 270, r: 40, fill: "#FFFFFF", px: 540, py: 1515 }));
		uiT("ten model", "Gemini Omni Flash 1.2", 46, FB, INK, 100, 1462);
		var px8 = 100; for (i = 0; i < 2; i++) { var cp8 = chipAt("chip " + i, ["4K", "3–15 s"][i], px8, 1520, "#E6EEEB", GREY, 24); px8 += cp8.w + 12; }
		var qb = rectL(C, "bong thoai", { w: 440, h: 84, r: 42, fill: "#E9FFF7", stroke: GR, sw: 3, px: 760, py: 1588 });
		var qi = shp(C, "icon chat"); addRect(qi, { w: 40, h: 30, r: 10, fill: GRD, name: "k" }); addPath(qi, [[-10, 14], [-14, 24], [-1, 15]], { closed: true, fill: GRD, name: "d" }); pos(qi, 580, 1586);
		uiT("cau thoai", "“nghe rất là thật”", 30, FS, INK, 614, 1598);
		list.push(c);
		// ===== 09 · MG4 Kling · sáng + pattern · bảng chọn model NGHIÊNG 3D + clip có vệt chuyển động + chip nổi =====
		c = sf("SF3v3_09_MG4_kling-3D"); bgIvory(c); addPattern(c);
		blob("quang bang", 540, 420, 860, 520, GR, 14, 130);
		var hp9 = add(C, hfPanel(1, "kling"), "bang chon model (ve lai, nghieng 3D)"); set3D(hp9, 540, 420, 0, 16, -18); sc(hp9, 104); shUI(hp9, 1.5);
		var g9b = vclip("v3 clip kling ma 2", B, 520, 760, 44, 360, 1250, 2.6, { zoom: 1.6, dy: 200 }); R_(g9b).setValue(-5); op(g9b, 14);
		var g9a = vclip("v3 clip kling ma 1", B, 520, 760, 44, 420, 1240, 2.6, { zoom: 1.6, dy: 200 }); R_(g9a).setValue(-5); op(g9a, 30);
		var vb = card("vien clip", 548, 788, 56, 480, 1230, "#FFFFFF"); R_(vb).setValue(-5);
		var m9 = vclip("v3 clip kling", B, 520, 760, 44, 480, 1230, 2.6, { zoom: 1.6, dy: 200 }); R_(m9).setValue(-5);
		chipAt("nhan clip 9", "clip mẫu · thay sau", 260, 1560, "#07211F", WH, 17);
		sticker("st ten kling", "Kling 4.0", 770, 880, INK, WH, 50, 5);
		tickPill("y0", "chuyển động mạnh", 760, 1120); tickPill("y1", "hợp test nhiều bản", 780, 1222);
		var px9 = 640; for (i = 0; i < 2; i++) { var cp9 = chipAt("chip " + i, ["1080p", "3–30 s"][i], px9, 1330, "#FFFFFF", GREY, 26); shUI(cp9.bg); px9 += cp9.w + 12; }
		icon3("st dong xu", "icon_05_coin.png", 170, 1660, 130, -12); sticker("st gia mem", "giá mềm hơn", 400, 1672, GR, INK, 38, -6);
		list.push(c);
		// ===== 10 · MG5 · mây · logo AI Media Mastery TO + phát sáng, thẻ hồ sơ anh Hiếu =====
		c = sf("SF3v3_10_MG5_ho-so"); bgSky(c, T4i, 8);
		blob("quang sau logo", 540, 420, 1000, 520, "#FFFFFF", 30, 140);
		var lg = add(C, LOGO, "logo AIMM (to)"); sc(lg, 940 / LOGO.width * 100); pos(lg, 540, 430); fx(lg, "ADBE Tint", { "Map White To": hex("#FFFFFF"), "Map Black To": hex("#FFFFFF") });
		fx(lg, "ADBE Glo2", { "Glow Threshold": 50, "Glow Radius": 46, "Glow Intensity": 0.7, "Composite Original": 1 }); shT(lg);
		card("the ho so", 880, 760, 56, 540, 1290, "#FFFFFF", { op: 95 });
		var hp = newComp("SF3v3 avatar", 260, 260, 30, FOLD); var hl2 = add(hp, HIEU, "anh"); sc(hl2, 260 / Math.min(HIEU.width, HIEU.height) * 100 * 1.25); pos(hl2, 130, 150); var hmk = ellL(hp, "matte", { w: 260, fill: "#FFFFFF", px: 130, py: 130 }); hl2.setTrackMatte(hmk, TrackMatteType.ALPHA); hmk.enabled = false;
		shUI(ellL(C, "vien anh", { w: 280, fill: "#FFFFFF", px: 540, py: 920 })); add(C, hp, "anh hieu tron"); pos(C.layer(1), 540, 920);
		uiT("ten hieu", "anh Hiếu", 60, FX, INK, 540, 1126, "c"); uiT("ten khoa", "AI Media Mastery", 34, FM, GREY, 540, 1176, "c");
		var CK = ["đánh giá được output", "biết sai ở đâu", "sửa đúng chỗ"]; for (i = 0; i < 3; i++) { rectL(C, "hang " + i, { w: 760, h: 90, r: 45, fill: "#EEF4F2", px: 540, py: 1268 + i * 106 }); bullet("ck " + i, CK[i], 190, 1282 + i * 106, "v", INK, 38); }
		shT(logoL("logo MagentX", "Logo-56_trim.png", 540, 1770, 320, 0));
		list.push(c);
		app.project.save();
		for (i = 0; i < list.length; i++) { list[i].resolutionFactor = [1, 1]; list[i].saveFrameToPng(0.001, new File(OUT + list[i].name + ".png")); }
		log("ok " + list.length + " styleframe v3");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("p3sf3");
})();
