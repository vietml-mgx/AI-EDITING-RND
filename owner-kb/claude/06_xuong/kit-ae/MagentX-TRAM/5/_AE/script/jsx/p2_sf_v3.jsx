// TRAM 5 · PHASE 2 · THẺ LAYOUT MG LẦN 3 — sửa theo góp ý Việt (15/11 tối, sau lần 2):
//  T1: chữ "Trâm" mint + glow + sticker dễ thương, pill chỉ "MagentX" · MG1b/MG1c: nền gradient mint MagentX kiểu fluid mờ, UI thành cửa sổ nổi
//  T2: "viết sao cho đúng?" gõ thẳng vào ô soạn · MG3a + MG3b + MG4: CHUNG 1 KHÔNG GIAN 3D, camera DOF, bay mượt giữa các cụm
//  MG5: split screen anh Hiếu (đầu trồi khỏi khung dưới), nửa trên 14 thẻ tầng xoắn ốc bay quanh đầu, tên tầng làm mờ
//  MG2: 3 phương án đơn thuốc để Việt chọn (A vỉ thuốc 3D · B app thuốc kiểu iOS · C hoá đơn nhà thuốc in nhiệt)
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5.jsx");
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5_ui.jsx");
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/xpoly.jsx");
var IVORY = "#F6F9F8";
function bgIvory(nm) { var b = solid(C, nm + " · nen nga", IVORY); var g = ellL(C, nm + " · quang mint", { w: 1300, h: 900, fill: GR, px: 820, py: 420 }); blur(g, 260); op(g, 14); var g2 = ellL(C, nm + " · quang mint 2", { w: 1100, h: 900, fill: "#9BE8D2", px: 160, py: 1500 }); blur(g2, 260); op(g2, 12); return b; }
function bgSky(nm, item, t0) { var s = add(C, item, nm + " · troi"); s.audioEnabled = false; sc(s, Math.max(W / item.width, H / item.height) * 100); pos(s, W / 2, H / 2); s.startTime = -t0; return s; }
function smallI(nm, s, x, y, col) { return T4(nm, s, 60, FS, col || INK, x, y, "c", -35); }
function trCircle(nm, G, gf, cx, cy, d, x, y, k) {
	var g = add(C, G, nm + " · video"); g.startTime = -F(gf); g.audioEnabled = false;
	var m = ellL(C, nm + " · matte tron", { w: d, fill: "#FFFFFF", px: cx, py: cy }); g.moveBefore(m); g.setTrackMatte(m, TrackMatteType.ALPHA); m.enabled = false;
	var ring = ellL(C, nm + " · vien", { w: d + 16, fill: "#FFFFFF", px: cx, py: cy }); fx(ring, "ADBE Drop Shadow", { "Opacity": 0.26 * 255, "Distance": 26, "Softness": 100, "Shadow Color": hex("#06191A"), "Direction": 180 }); ring.moveAfter(g);
	var n = nul(C, nm + " · cum"); pos(n, cx, cy); g.parent = n; m.parent = n; ring.parent = n; pos(n, x, y); sc(n, k * 100); return { n: n, video: g, ring: ring };
}
function xMark(nm, x, y, h, col) { var l = shp(C, nm); for (var a = 0; a < XPOLY.length; a++) addPath(l, XPOLY[a], { closed: true, fill: col, name: "manh " + a }); pos(l, x, y); sc(l, h / 10); return l; }
function grpN(nm, ls, x, y, rot, k) { var n = nul(C, nm); pos(n, 0, 0); for (var i = 0; i < ls.length; i++) ls[i].parent = n; pos(n, x, y); if (rot) R_(n).setValue(rot); if (k) sc(n, k); return n; }
// nền gradient mint MagentX kiểu fluid, mờ (vệt màu lớn làm nhoè)
function fluidBg(nm) {
	solid(C, nm + " · nen teal", "#022A32");
	var B = [[GR, 1400, 1100, 880, 260, 62, 330], ["#00B37A", 1200, 1200, 120, 1080, 58, 320], ["#9BE8D2", 1000, 900, 980, 1760, 42, 300], ["#011C21", 900, 800, 330, 470, 55, 260], ["#0E6B66", 900, 900, 760, 1180, 50, 280]];
	for (var i = 0; i < B.length; i++) { var e = ellL(C, nm + " · vet " + i, { w: B[i][1], h: B[i][2], fill: B[i][0], px: B[i][3], py: B[i][4] }); op(e, B[i][5]); blur(e, B[i][6]); }
	var ad = C.layers.addSolid([0, 0, 0], nm + " · hat", W, H, 1); ad.adjustmentLayer = true; fx(ad, "ADBE Noise", { "Amount of Noise": 3.5 });
}
// UI dựng trong precomp → đặt thành cửa sổ nổi bo góc trên nền fluid
function uiWindow(nm, U, k) {
	var w = W * k, h = H * k, cx = 540, cy = 990, r = 58;
	var sh = rr(nm + " cua so bong", w, h, r, cx, cy, HF_BG); fx(sh, "ADBE Drop Shadow", { "Opacity": 0.55 * 255, "Distance": 34, "Softness": 140, "Shadow Color": hex("#000506"), "Direction": 180 }); sh.comment = "SH9";
	var ul = add(C, U, nm + " UI"); sc(ul, k * 100); pos(ul, cx, cy);
	var m = rr(nm + " matte", w, h, r, cx, cy, "#FFFFFF"); ul.moveBefore(m); ul.setTrackMatte(m, TrackMatteType.ALPHA); m.enabled = false;
	var rim = shp(C, nm + " vien kinh"); addRect(rim, { w: w, h: h, r: r, stroke: "#FFFFFF", sw: 2, strokeOp: 22 }); pos(rim, cx, cy);
	return ul;
}
// viên nang 2 màu (nửa trái màu A, nửa phải màu B) + vệt bóng
function capsule2(nm, x, y, w, h, rot, colA, colB) {
	var l = shp(C, nm);
	addRect(l, { w: w - 30, h: h * 0.16, r: h * 0.08, fill: "#FFFFFF", fillOp: 55, y: -h * 0.24, name: "bong sang" });
	addRect(l, { w: w / 2 - h / 2 + 2, h: h, r: 0, fill: colA, x: -(w / 2 - h / 2) / 2, name: "nua trai than" });
	addEll(l, { w: h, fill: colA, x: -w / 2 + h / 2, name: "nua trai dau" });
	addRect(l, { w: w, h: h, r: h / 2, fill: colB, stroke: "#C9D1CE", sw: 1.5, name: "ca vien" });
	pos(l, x, y); R_(l).setValue(rot || 0); return l;
}
// con dấu đỏ tròn
function stamp(nm, s, x, y, d, rot) {
	var l = shp(C, nm + " vong"); addEll(l, { w: d, stroke: RD, sw: 12, name: "ngoai" }); addEll(l, { w: d - 44, stroke: RD, sw: 4, name: "trong" }); pos(l, x, y);
	var t = T4(nm + " chu", s, d * 0.12, FB, RD, 0, 0, "c", 10); centerAt(t, x, y);
	var s1 = star4(nm + " sao 1", x - d * 0.3, y + d * 0.2, 10, RD), s2 = star4(nm + " sao 2", x + d * 0.3, y + d * 0.2, 10, RD);
	var n = grpN(nm, [l, t, s1, s2], 0, 0); T(n).property("ADBE Anchor Point").setValue([x, y]); pos(n, x, y); R_(n).setValue(rot || 0); op(n, 100);
	var all = [l, t, s1, s2]; for (var i = 0; i < 4; i++) op(all[i], 90); return n;
}
function dashL(nm, x0, x1, y, col) { var l = shp(C, nm); addPath(l, [[x0, y], [x1, y]], { closed: false, stroke: col || "#9AA5A2", sw: 3, dash: [10, 8] }); pos(l, 0, 0); return l; }

(function () {
	try {
		var pf = new File(R5 + "_AE/TRAM5.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; W = 1080; H = 1920; var FOLD = "10_SF P2 MG lan 3", OUT = "C:/Users/ceomg/viet-work/tram5/sf_p2v3/"; new Folder(OUT).create();
		var SF = [], i, k, L;
		// chạy lại: xoá SF8_* / UI8 cũ + precomp THE chỉ chúng dùng
		var old = [], pre = [];
		for (i = app.project.numItems; i >= 1; i--) { var it0 = app.project.item(i); if (it0 instanceof CompItem && /^(SF8_|UI8 )/.test(it0.name)) old.push(it0); }
		for (i = 0; i < old.length; i++) { for (k = 1; k <= old[i].numLayers; k++) { var s0 = old[i].layer(k).source; if (s0 && s0 instanceof CompItem && /^THE /.test(s0.name)) pre.push(s0); } }
		for (i = 0; i < old.length; i++) { try { old[i].remove(); } catch (e0) { } }
		for (i = 0; i < pre.length; i++) { try { if (pre[i].usedIn.length == 0) pre[i].remove(); } catch (e1) { } }
		var G = findItem("GOC"), OUTD = findItem("OUTPUT DEP.mp4");
		var SKY2 = imp("G:/Duc Viet/MagentX/TEST ANIMATION/1411/AIMM_HOI-THAM/02_PROJECT-AE/footage/troi/T2_cumulus-bank_32985126_2560.mp4", "T2_cumulus-bank_32985126_2560.mp4");
		var SKY4 = imp("G:/Duc Viet/MagentX/TEST ANIMATION/1411/AIMM_HOI-THAM/02_PROJECT-AE/footage/troi/T4_moving-white-clouds_33764940_2560.mp4", "T4_moving-white-clouds_33764940_2560.mp4");
		var AIN = imp(R5 + "ANH INPUT.png", "ANH INPUT.png");
		var LOGO = findItem("AIMM_decor2_trim.png") || imp(R5 + "_AE/logo/AIMM_decor2_trim.png", "AIMM_decor2_trim.png");
		var HBG = imp(R5 + "_AE/hieu/hieu_goc_ngan.png", "hieu_goc_ngan.png"), HCUT = imp(R5 + "_AE/hieu/hieu_cutout.png", "hieu_cutout.png");
		function sf(id, dur, shots) { C = newComp("SF8_" + id, W, H, dur || 30, FOLD); SF.push([C, id, shots || [[0, ""]]]); return C; }
		function uiComp(id) { C = newComp("UI8 " + id, W, H, 30, FOLD); return C; }

		// ===== T1 · chữ "Trâm" mint + glow, sticker dễ thương, pill "MagentX" =====
		sf("T1_poster"); bgSky("T1", SKY2, 3);
		smallI("T1 nho", "hello, mình là", 540, 330, WH);
		var NM = T4("T1 ten khong lo", "Trâm", 430, FB, GR, 540, 800, "c", -60); fx(NM, "ADBE Glo2", { "Glow Threshold": 45, "Glow Radius": 55, "Glow Intensity": 0.9, "Composite Original": 1 }); fx(NM, "ADBE Drop Shadow", { "Opacity": 0.22 * 255, "Distance": 18, "Softness": 90, "Shadow Color": hex("#06191A"), "Direction": 180 });
		trCircle("T1 Tram", G, 280, 535.4, 1184.6, 621, 540, 1085, 1.1);
		// sticker 1: bong bóng "hi!" (die-cut viền trắng)
		var sk = shp(C, "T1 sticker hi"); addRect(sk, { w: 250, h: 150, r: 70, fill: GR, name: "bong" }); addPath(sk, [[-70, 50], [-110, 112], [-20, 66]], { closed: true, fill: GR, round: 8, name: "duoi" });
		addRect(sk, { w: 250, h: 150, r: 70, fill: "#FFFFFF", stroke: "#FFFFFF", sw: 26, name: "vien bong" }); addPath(sk, [[-70, 50], [-110, 112], [-20, 66]], { closed: true, fill: "#FFFFFF", stroke: "#FFFFFF", sw: 26, round: 8, name: "vien duoi" });
		fx(sk, "ADBE Drop Shadow", { "Opacity": 0.25 * 255, "Distance": 12, "Softness": 30, "Shadow Color": hex("#06191A"), "Direction": 180 }); pos(sk, 0, 0);
		var skt = T4("T1 sticker hi chu", "hi!", 84, FB, INK, 0, 0, "c", -20); centerAt(skt, 0, -4); grpN("T1 sticker hi · cum", [sk, skt], 900, 470, 12);
		// sticker 2: tim đỏ viền trắng
		var HP = [[0, 26], [-34, -4], [-30, -24], [-14, -32], [0, -18], [14, -32], [30, -24], [34, -4]], HP2 = []; for (i = 0; i < HP.length; i++) HP2.push([HP[i][0] * 2.6, HP[i][1] * 2.6]);
		var ht = shp(C, "T1 sticker tim"); addPath(ht, HP2, { closed: true, fill: RD, round: 24, name: "tim" }); addPath(ht, HP2, { closed: true, fill: "#FFFFFF", stroke: "#FFFFFF", sw: 26, round: 24, name: "vien" });
		fx(ht, "ADBE Drop Shadow", { "Opacity": 0.25 * 255, "Distance": 12, "Softness": 30, "Shadow Color": hex("#06191A"), "Direction": 180 }); pos(ht, 215, 1330); R_(ht).setValue(-16);
		// sticker 3: lấp lánh
		var sp1 = star4("T1 sticker sao", 880, 1330, 46, "#FFFFFF"); fx(sp1, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 30, "Glow Intensity": 1, "Composite Original": 1 }); star4("T1 sticker sao nho", 945, 1255, 22, GR);
		// pill MagentX (bỏ "đến từ")
		var pt = tx("T1 pill chu", "MagentX", 44, FB, WH, 0, 0, "l", -10), rp = rect(pt), pw = 50 + 18 + rp.w + 80, px0 = 540 - pw / 2;
		var pl = rr("T1 pill MagentX", pw, 100, 50, 540, 1515, INK); fx(pl, "ADBE Drop Shadow", { "Opacity": 0.25 * 255, "Distance": 14, "Softness": 60, "Shadow Color": hex("#06191A"), "Direction": 180 });
		xMark("T1 X", px0 + 40 + 25, 1515, 50, GR); centerAt(pt, px0 + 40 + 50 + 18 + rp.w / 2, 1515); pt.moveToBeginning();

		// ===== MG1b · UI Higgsfield Create (cửa sổ nổi) trên nền fluid mint =====
		var U1 = uiComp("MG1b higgsfield"); solid(C, "M1b nen", HF_BG);
		hfTabs(130); hfModelCard(OUTD, 0.6, 360);
		rr("HF upload", 960, 220, 26, 540, 680, "#121416", { stroke: HF_LINE, sw: 3 }); rr("HF upload icon", 76, 76, 20, 540, 632, "#24272A"); var ua = shp(C, "HF upload mui ten"); addPath(ua, [[0, 16], [0, -16]], { closed: false, stroke: WH, sw: 5, cap: 1, name: "a" }); addPath(ua, [[-12, -4], [0, -16], [12, -4]], { closed: false, stroke: WH, sw: 5, cap: 1, join: 1, name: "b" }); pos(ua, 540, 632);
		tx("HF upload chu", "Upload media", 32, FB, WH, 540, 720, "c", -10); tx("HF upload phu", "Image, Video or Audio", 24, FS, HF_GREY, 540, 756, "c", -5);
		rr("HF prompt hop", 960, 470, 26, 540, 1065, HF_PANEL); tx("HF prompt nhan", "Prompt", 34, FB, WH, 92, 880, "l", -10);
		var PRL = ["beautiful asian girl, cinematic, ultra realistic,", "8k, masterpiece, best quality, golden hour,", "bokeh, film grain, trending on artstation,", "award winning, highly detailed, sharp focus,", "4k uhd, dramatic lighting, epic composition"];
		for (i = 0; i < PRL.length; i++) { var sel = rr("HF chon " + i, 880, 46, 6, 540, 952 + i * 52, "#2F6BFF"); op(sel, 30); tx("HF prompt dong " + i, PRL[i], 30, FS, "#E8EAEC", 96, 966 + i * 52, "l", -12); }
		rr("HF chip elements", 190, 56, 16, 200, 1240, "#24272A"); tx("HF chip elements chu", "@ Elements", 26, FS, WH, 200, 1249, "c", -5); rr("HF chip on", 110, 56, 16, 360, 1240, "#24272A"); tx("HF chip on chu", "On", 26, FS, WH, 360, 1249, "c", -5);
		toastS("HF toast", "đã dán prompt", 760, 840);
		hfTile("HF o model", "Model", "Seedance 2.5", 212, 1385, 304); hfTile("HF o thoi luong", "Duration", "5s", 540, 1385, 304); hfTile("HF o chat luong", "Quality", "720p", 868, 1385, 304);
		hfGenerate(1560, "36"); var cur = cursorS(C, "HF con tro"); pos(cur, 640, 1580);
		sf("MG1b_higgsfield"); fluidBg("M1b"); uiWindow("M1b", U1, 0.86);

		// ===== MG1c · History (cửa sổ nổi) trên nền fluid mint =====
		var U2 = uiComp("MG1c history"); solid(C, "M1c nen", HF_BG);
		rr("HF history chip", 190, 64, 18, 150, 130, HF_PANEL); tx("HF history chu", "History", 30, FB, WH, 150, 141, "c", -5); tx("HF how", "How it works", 28, FS, HF_GREY, 270, 141, "l", -5);
		rr("HF credit nen", 230, 70, 35, 900, 130, HF_PANEL); star4("HF credit sao", 830, 130, 15, HF_LIME); tx("HF credit so", "4", 40, FB, HF_LIME, 858, 145, "l", 0); tx("HF credit phu", "còn lại", 24, FS, HF_GREY, 900, 141, "l", -5);
		vclipK("M1c goc", OUTD, 980, 520, 28, 540, 520, 4.6, { dy: 180 }); markerT("M1c nhan goc", "video gốc", 32, FB, INK, GR, 175, 300, { trk: -10, rad: 26 }); badgeS("M1c dau goc", 990, 300, 60, "v");
		tx("M1c ghim", "đã ghim để so", 24, FS, HF_GREY, 540, 830, "c", -5);
		var GV = [[22, 2.5, 1.0, 1], [0, 6, 3.0, 1.6], [30, 0, 0.3, 1], [12, 3, 5.4, 1.3], [0, 0, 2.2, 2.2], [0, 0, 0, 1]];
		for (i = 0; i < 6; i++) { var gx = 212 + (i % 3) * 328, gy = 1110 + Math.floor(i / 3) * 440; var tl = vclipK("M1c gen " + i, OUTD, 304, 410, 22, gx, gy, GV[i][2], { mosaic: GV[i][0], blur: GV[i][1], zoom: GV[i][3] });
			if (i == 4) fx(tl, "ADBE Tint", { "Amount to Tint": 70 });
			var pc = rr("M1c preview " + i, 190, 44, 14, gx - 50, gy - 168, "#000000"); op(pc, 55); tx("M1c preview chu " + i, "Preview · 480p", 20, FS, WH, gx - 50, gy - 161, "c", -5);
			if (i < 5) markerT("M1c khong giong " + i, "không giống", 24, FB, WH, RD, gx, gy + 172, { trk: -5, rad: 18 }); else { var dk = rr("M1c dang gen toi", 304, 410, 22, gx, gy, "#000000"); op(dk, 60); spinner("M1c dang gen", gx, gy, 90); tx("M1c dang gen chu", "đang gen…", 26, FS, WH, gx, gy + 90, "c", -5); } }
		sf("MG1c_history"); fluidBg("M1c"); uiWindow("M1c", U2, 0.86);

		// ===== T2 · thẻ tròn Trâm dính góc ô soạn; "viết sao cho đúng?" gõ thẳng trong ô (hiệu ứng typing) =====
		sf("T2_composer"); bgSky("T2", SKY4, 2);
		var cp = rr("T2 o soan", 960, 500, 58, 540, 1190, "#FFFFFF"); fx(cp, "ADBE Drop Shadow", { "Opacity": 0.22 * 255, "Distance": 24, "Softness": 110, "Shadow Color": hex("#06191A"), "Direction": 180 });
		rr("T2 chip model", 230, 58, 29, 860, 1000, "#EEF2F1"); tx("T2 chip model chu", "Seedance 2.5", 26, FS, INK, 860, 1009, "c", -5);
		tx("T2 dong 1", "tự viết thì", 48, FS, "#9AA3A1", 110, 1135, "l", -15);
		var ty = tx("T2 dong 2 go", "viết sao cho đúng?", 84, FB, INK, 110, 1245, "l", -30), ry = rect(ty); rr("T2 con nhay", 7, 92, 3, 110 + ry.l + ry.w + 16, 1215, GR);
		rr("T2 chip anh", 140, 64, 32, 165, 1365, "#EEF2F1"); tx("T2 chip anh chu", "+ ảnh", 28, FS, INK, 165, 1375, "c", -5);
		ellL(C, "T2 nut gui", { w: 92, fill: INK, px: 950, py: 1365 }); var sa = shp(C, "T2 nut gui mui ten"); addPath(sa, [[0, 16], [0, -16]], { closed: false, stroke: WH, sw: 7, cap: 1, name: "a" }); addPath(sa, [[-13, -3], [0, -16], [13, -3]], { closed: false, stroke: WH, sw: 7, cap: 1, join: 1, name: "b" }); pos(sa, 950, 1365);
		trCircle("T2 Tram", G, 725, 539.3, 748.0, 524, 330, 790, 0.86);

		// ===== MG3a + MG3b + MG4 · CHUNG 1 KHÔNG GIAN 3D (camera DOF bay giữa 3 cụm) — 3 khung chụp tại f0 / f30 / f60 =====
		sf("MG3-4_khong-gian", 90, [[0, "_1-MG3a"], [30, "_2-MG3b"], [60, "_3-MG4"]]); bgIvory("W");
		// cụm 1 · clapper (z 0)
		var SL = [], bd = rr("W3a than bang", 820, 600, 24, 540, 900, "#111416"); SL.push(bd);
		var sh3 = ellL(C, "W3a bong san", { w: 900, h: 140, fill: "#06191A", px: 560, py: 1290 }); blur(sh3, 60); op(sh3, 18); SL.push(sh3);
		SL.push(rr("W3a ke 0", 760, 2, 0, 540, 780, "#3A3F42"), rr("W3a ke 1", 760, 2, 0, 540, 940, "#3A3F42"), rr("W3a ke doc 1", 2, 240, 0, 397, 1070, "#3A3F42"), rr("W3a ke doc 2", 2, 240, 0, 683, 1070, "#3A3F42"));
		SL.push(tx("W3a o1 nhan", "PROD.", 22, FB, "#8E9A97", 170, 680, "l", 60), tx("W3a o1", "AI MEDIA MASTERY", 44, FB, WH, 170, 735, "l", -10));
		SL.push(tx("W3a o2 nhan", "PROMPT", 22, FB, "#8E9A97", 170, 840, "l", 60), tx("W3a o2", "= brief cho ekip quay", 44, FB, GR, 170, 895, "l", -10));
		var RO = [["DIỄN VIÊN", 255], ["MÁY QUAY", 540], ["ÁNH SÁNG", 825]]; for (i = 0; i < 3; i++) { SL.push(tx("W3a vai " + i, RO[i][0], 24, FB, "#8E9A97", RO[i][1], 1000, "c", 40)); var vb = rr("W3a vai mo " + i, 180, 14, 7, RO[i][1], 1068, "#5B6663"); blur(vb, 3); SL.push(vb); var vb2 = rr("W3a vai mo2 " + i, 130, 14, 7, RO[i][1], 1110, "#5B6663"); blur(vb2, 3); SL.push(vb2); }
		var CL = [rr("W3a thanh vo", 840, 120, 16, 540, 532, "#111416")];
		for (i = 0; i < 6; i++) { var s = shp(C, "W3a soc " + i); addPath(s, [[-40, -54], [40, -54], [0, 54], [-80, 54]], { closed: true, fill: "#F3F1EA", name: "soc" }); pos(s, 230 + i * 130, 532); CL.push(s); }
		var hinge = null3("W3a ban le", [126, 594, 0]); for (i = 0; i < CL.length; i++) { var cp0 = T(CL[i]).property("ADBE Position").value; CL[i].threeDLayer = true; T(CL[i]).property("ADBE Position").setValue([cp0[0], cp0[1], 0]); CL[i].parent = hinge; }
		T(hinge).property("ADBE Rotate Z").setValue(-12); SL.push(hinge);
		SL.push(rr("W3a chip", 520, 110, 55, 540, 330, INK)); var lg3 = add(C, LOGO, "W3a logo"); sc(lg3, Math.min(400 / LOGO.width, 80 / LOGO.height) * 100); pos(lg3, 540, 330); SL.push(lg3);
		make3DGroup("W3a clapper", SL, 540, 900, [540, 960, 0], 10, -24, 0);
		// cụm 2 · băng chuyền 3 tấm (lùi sâu, lệch phải-trên): thấy mờ sau clapper
		function icoCam(nm, x, y) { var l = shp(C, nm); addRect(l, { w: 84, h: 56, r: 10, fill: "#FFFFFF", name: "than" }); addEll(l, { w: 30, fill: "#111416", name: "kinh" }); try { var RG = l.property("ADBE Root Vectors Group"); RG.property("than").moveTo(RG.numProperties); } catch (e) { } pos(l, x, y); return l; }
		function plate(nm, t0, cx, cy, z, ry, kind, lab, val) {
			var P = [], v = vclipK(nm, OUTD, 600, 980, 36, cx, cy, t0); P.push(v);
			if (kind == "mat") { var B = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (var j = 0; j < 4; j++) { var br = shp(C, nm + " goc " + j); addPath(br, [[0, -40 * B[j][1]], [0, 0], [-40 * B[j][0], 0]], { closed: false, stroke: GR, sw: 7, cap: 1, join: 1, name: "g" }); pos(br, cx + B[j][0] * 150, cy - 170 + B[j][1] * 170); P.push(br); } }
			if (kind == "luoi") { for (var j2 = 1; j2 < 3; j2++) { P.push(rr(nm + " doc " + j2, 3, 980, 0, cx - 300 + j2 * 200, cy, "#FFFFFF")); P.push(rr(nm + " ngang " + j2, 600, 3, 0, cx, cy - 490 + j2 * 327, "#FFFFFF")); } P.push(icoCam(nm + " may", cx + 210, cy - 400)); }
			if (kind == "sang") { var sun = ellL(C, nm + " nguon sang", { w: 110, fill: "#FFE7A6", px: cx - 220, py: cy - 380 }); fx(sun, "ADBE Glo2", { "Glow Threshold": 20, "Glow Radius": 80, "Glow Intensity": 1.6, "Composite Original": 1 }); P.push(sun); var ar = shp(C, nm + " huong"); addPath(ar, [[0, 0], [170, 190]], { closed: false, stroke: "#FFE7A6", sw: 8, cap: 1, name: "than" }); addPath(ar, [[140, 150], [170, 190], [122, 186]], { closed: false, stroke: "#FFE7A6", sw: 8, cap: 1, join: 1, name: "dau" }); pos(ar, cx - 180, cy - 330); P.push(ar); }
			var c1 = markerT(nm + " nhan", lab, 30, FB, INK, GR, cx, cy + 410, { trk: 30, rad: 22 }); var c2 = tx(nm + " gia tri", val, 38, FS, WH, cx, cy + 466, "c", -10); fx(c2, "ADBE Drop Shadow", { "Opacity": 70, "Distance": 2, "Softness": 10, "Shadow Color": hex("#000000"), "Direction": 180 }); P.push(c1.box, c1.t, c2);
			return make3DGroup(nm, P, cx, cy, [cx, cy, z], 0, ry, 0);
		}
		var OX = 1450, OY = 520, OZ = 2200;
		// t0 trừ 1 s vì khung MG3b chụp ở f30 (clip OUTPUT ĐẸP ngắn, quá đuôi là trống)
		plate("W3b anh sang", 3.1, OX - 150, OY, OZ, -8, "sang", "ÁNH SÁNG", "nắng chiều từ trái");
		plate("W3b quay phim", -0.6, OX + 220, OY, OZ + 680, -22, "luoi", "QUAY PHIM", "50mm · ngang mắt");
		plate("W3b dien vien", 3.6, OX + 470, OY, OZ + 1350, -24, "mat", "DIỄN VIÊN", "ngẩng lên, cười nhẹ");
		// cụm 3 · MG4 (sâu nhất, lệch trái-dưới): ảnh input → 2 màn sách mở
		var M4 = [], ain = add(C, AIN, "W4 anh input"); sc(ain, Math.min(760 / AIN.width, 330 / AIN.height) * 100); pos(ain, 540, 330); fx(ain, "ADBE Drop Shadow", { "Opacity": 0.22 * 255, "Distance": 18, "Softness": 70, "Shadow Color": hex("#06191A"), "Direction": 180 }); M4.push(ain);
		var chI = markerT("W4 chip input", "cùng 1 ảnh input", 34, FB, WH, INK, 540, 550, { trk: -10, rad: 30 }); M4.push(chI.box, chI.t);
		var SC = [["W4 xin", 300, 22, true, "prompt đi xin", RD, WH], ["W4 phan tang", 780, -22, false, "prompt phân tầng", GR, INK]];
		for (k = 0; k < 2; k++) { var s4 = SC[k], P4 = [], v4 = vclipK(s4[0], OUTD, 420, 740, 36, s4[1], 1010, 2.6, { mosaic: s4[3] ? 28 : 0, blur: s4[3] ? 3 : 0 }); P4.push(v4);   /* khung MG4 chụp ở f60 → t0 4,6 − 2 s */
			var rf = vclipK(s4[0] + " phan chieu", OUTD, 420, 740, 36, s4[1], 1010 + 750, 2.6, { mosaic: s4[3] ? 28 : 0, blur: s4[3] ? 3 : 0 }); sc(rf, 100, -100); op(rf, 16); fx(rf, "ADBE Linear Wipe", { "Transition Completion": 55, "Wipe Angle": 0, "Feather": 260 }); P4.push(rf);
			M4.push(make3DGroup(s4[0], P4, s4[1], 1010, [s4[1], 1010, 0], 0, s4[2], 0)); var lb4 = markerT(s4[0] + " nhan", s4[4], 42, FB, s4[6], s4[5], s4[1], 1450, { trk: -10, rad: 34 }); M4.push(lb4.box, lb4.t); }
		var ln1 = shp(C, "W4 nhanh"); addPath(ln1, [[540, 590], [540, 620], [300, 640], [300, 660]], { closed: false, stroke: INK, sw: 4, cap: 1, join: 1, name: "a" }); addPath(ln1, [[540, 620], [780, 640], [780, 660]], { closed: false, stroke: INK, sw: 4, cap: 1, join: 1, name: "b" }); pos(ln1, 0, 0); M4.push(ln1);
		var PX = 560, PY = 1150, PZ = 5200; make3DGroup("W4 cum", M4, 540, 960, [PX, PY, PZ], 0, 0, 0);   /* nấp sau clapper ở góc MG3a, lộ mờ góc trái ở MG3b */
		// camera DOF: giữ (hold) ở 3 vị trí để chụp khung; animation thật sẽ bay liền mạch giữa chúng
		var cam = cam3("W cam", [560, 980, -2550], [560, 980, 0], 2300), co = cam.property("ADBE Camera Options Group");
		co.property("ADBE Camera Depth of Field").setValue(1); co.property("ADBE Camera Aperture").setValue(560); co.property("ADBE Camera Blur Level").setValue(100);
		K(T(cam).property("ADBE Position"), [[0, [560, 980, -2550], "h"], [30, [OX, OY + 100, -100], "h"], [60, [PX, PY - 60, PZ - 2400], "h"]]);
		K(T(cam).property("ADBE Anchor Point"), [[0, [560, 980, 0], "h"], [30, [OX, OY + 100, OZ], "h"], [60, [PX, PY + 40, PZ], "h"]]);
		K(co.property("ADBE Camera Focus Distance"), [[0, 2550, "h"], [30, 2300, "h"], [60, 2400, "h"]]);
		// chữ 2D theo đoạn
		var cA1 = smallI("W cap 3a nho", "prompt viết như", 540, 1560), cA2 = markerT("W cap 3a to", "brief ekip quay", 108, FB, INK, GR, 540, 1652);
		var cB1 = smallI("W cap 3b nho", "ánh sáng biết", 540, 1620), cB2 = markerT("W cap 3b to", "đánh từ phía nào", 100, FB, INK, GR, 540, 1712);
		var LA = [cA1, cA2.t, cA2.box], LB = [cB1, cB2.t, cB2.box]; for (i = 0; i < 3; i++) { span(LA[i], 0, 30); span(LB[i], 30, 60); }

		// ===== MG5 · SPLIT SCREEN anh Hiếu: nửa dưới ảnh studio (đầu trồi khỏi khung), nửa trên 14 thẻ tầng xoắn ốc bay quanh đầu =====
		sf("MG5_split-Hieu"); bgSky("M5", SKY2, 8);
		var HK = 0.9, HX = 540 - (620 - HBG.width / 2) * HK, HY = 1010 - (280 - HBG.height / 2) * HK;
		var hb = add(C, HBG, "M5 Hieu nen studio"); sc(hb, HK * 100); pos(hb, HX, HY);
		var hm = rr("M5 khung duoi matte", 1080, 960, 0, 540, 1440, "#FFFFFF"); hb.moveBefore(hm); hb.setTrackMatte(hm, TrackMatteType.ALPHA); hm.enabled = false;
		rr("M5 duong chia", 1080, 4, 0, 540, 960, "#FFFFFF");
		// thẻ tầng: kính trắng + số mint + tên làm mờ
		var TT = ["SCENE", "REFERENCES", "LOCATION", "BLOCKING", "FORMAT", "OPTICS", "CAMERA", "TIMING", "ACTING", "PHYSICS", "LIGHTING", "AUDIO", "STYLE", "QUALITY"];
		function layerCard(i, x, y, kk, o) {
			var nm = "M5 the " + (i + 2), bg = rr(nm + " nen", 330, 96, 30, 0, 0, "#FFFFFF", { fillOp: 90 }); fx(bg, "ADBE Drop Shadow", { "Opacity": 0.2 * 255, "Distance": 10, "Softness": 40, "Shadow Color": hex("#06191A"), "Direction": 180 });
			var dot = ellL(C, nm + " so nen", { w: 62, fill: i == 0 ? GR : INK, px: -165 + 48, py: 0 }); var nt = T4(nm + " so", (i + 2 < 10 ? "0" : "") + (i + 2), 26, FB, i == 0 ? INK : GR, 0, 0, "c", 0); centerAt(nt, -165 + 48, 0);
			var tt = T4(nm + " ten", TT[i], 30, FB, INK, -165 + 98, 11, "l", 20); blur(tt, 9);   /* tên tầng làm mờ (Việt chọn) */
			var ch = [bg, dot, nt, tt], n = grpN(nm, ch, x, y, 0, kk * 100); for (var c9 = 0; c9 < ch.length; c9++) op(ch[c9], o); return n;   /* opacity của null không truyền xuống con */
		}
		var HC = [], FRONT = [];
		for (i = 0; i < 14; i++) { var th = (200 + i * 52) * Math.PI / 180, sn = Math.sin(th), cxp = 540 + 370 * Math.cos(th), cyp = 1075 - i * 58 + 26 * sn, kk = 0.8 + 0.2 * sn; if (sn < 0) HC.push([i, cxp, cyp, kk, 72]); else FRONT.push([i, cxp, cyp, kk, 100]); }
		for (i = 0; i < HC.length; i++) layerCard(HC[i][0], HC[i][1], HC[i][2], HC[i][3], HC[i][4]);
		var hc = add(C, HCUT, "M5 Hieu cat nen"); sc(hc, HK * 100); pos(hc, HX, HY);
		for (i = 0; i < FRONT.length; i++) layerCard(FRONT[i][0], FRONT[i][1], FRONT[i][2], FRONT[i][3], FRONT[i][4]);
		var c5 = smallI("M5 nho", "bộ prompt của anh Hiếu", 540, 1640, WH); fx(c5, "ADBE Drop Shadow", { "Opacity": 0.4 * 255, "Distance": 4, "Softness": 20, "Shadow Color": hex("#000000"), "Direction": 180 });
		markerT("M5 to", "14 tầng", 130, FB, INK, GR, 540, 1760);

		// ===== MG2 · 3 PHƯƠNG ÁN ĐƠN THUỐC (mỗi phương án 2 khung: a = "mượn đơn của người khác", b = "uống sao mà khỏi được?") =====
		function capA() { smallI("cap a nho", "mượn đơn thuốc", 540, 1590); markerT("cap a to", "của người khác", 104, FB, INK, GR, 540, 1680); }
		function capB() { smallI("cap b nho", "uống sao mà", 540, 1590); markerT("cap b to", "khỏi được?", 112, FB, WH, RD, 540, 1680); }
		// --- A · VỈ THUỐC 3D ---
		function blister(pfx, popped) {
			var P = [], cd = rr(pfx + " vi", 640, 900, 44, 540, 860, "#E4E9E7", { stroke: "#C3CCC9", sw: 2 }); P.push(cd);
			var hl = rr(pfx + " vi bong", 120, 900, 40, 330, 860, "#FFFFFF"); op(hl, 35); blur(hl, 40); P.push(hl);
			P.push(tx(pfx + " Rx", "Rx", 54, FB, INK, 270, 505, "l", -20), tx(pfx + " ten", "PROMPT ĐI XIN", 40, FB, INK, 350, 500, "l", -10));
			var kc = markerT(pfx + " ke cho", "KÊ CHO: NGƯỜI KHÁC", 26, FB, WH, RD, 540, 572, { trk: 40, rad: 14 }); P.push(kc.box, kc.t);
			for (var r = 0; r < 4; r++) for (var c = 0; c < 2; c++) { var bx = 405 + c * 270, by = 690 + r * 125, j = r * 2 + c;
				var bub = rr(pfx + " bong khi " + j, 230, 100, 50, bx, by, popped ? "#B7C0BD" : "#FFFFFF", { stroke: "#FFFFFF", sw: 3, fillOp: popped ? 70 : 55 }); P.push(bub);
				if (!popped) P.push(capsule2(pfx + " vien " + j, bx, by, 190, 70, 0, j % 3 == 1 ? RD : GR, "#FFFFFF"));
				else { var rp = shp(C, pfx + " rach " + j); addPath(rp, [[-90, -10], [-60, -30], [-30, 0], [0, -26], [30, -4], [60, -28], [90, -8]], { closed: false, stroke: "#8E9A97", sw: 3, join: 1, name: "r" }); pos(rp, bx, by); P.push(rp); } }
			P.push(tx(pfx + " tp", "thành phần: ảnh input · nhân vật · bối cảnh của họ", 22, FS, GREY, 540, 1235, "c", -5), tx(pfx + " cd", "cách dùng: copy y chang", 22, FS, GREY, 540, 1268, "c", -5));
			var sh = ellL(C, pfx + " bong san", { w: 720, h: 120, fill: "#06191A", px: 560, py: 1360 }); blur(sh, 50); op(sh, 16);
			make3DGroup(pfx + " vi 3D", P, 540, 860, [540, 860, 0], -26, -18, -9); cam3(pfx + " cam", [540, 960, -2300], [540, 960, 0], 2300);
		}
		sf("MG2_A1_vi-thuoc"); bgIvory("A1"); blister("A1", false); capA();
		sf("MG2_A2_vi-thuoc"); bgIvory("A2"); blister("A2", true);
		var CP = [[200, 1300, -30, GR], [330, 1395, 14, RD], [780, 1320, 40, GR], [890, 1410, -12, GR], [620, 1440, 70, RD], [120, 1440, 8, GR]]; for (i = 0; i < CP.length; i++) { var cz = capsule2("A2 vien roi " + i, CP[i][0], CP[i][1], 170, 62, CP[i][2], CP[i][3], "#FFFFFF"); fx(cz, "ADBE Drop Shadow", { "Opacity": 0.2 * 255, "Distance": 10, "Softness": 20, "Shadow Color": hex("#06191A"), "Direction": 180 }); }
		stamp("A2 dau", "KHÔNG KHỎI", 560, 850, 430, -14); capB();
		// --- B · APP THUỐC KIỂU iOS (Sức khoẻ › Thuốc) ---
		function appThuoc(pfx) {
			tx(pfx + " ngay", "Hôm nay, 15 thg 11", 32, FS, GREY, 90, 210, "l", -10); tx(pfx + " tieu de", "Thuốc", 96, FB, INK, 86, 320, "l", -40);
			var c1 = rr(pfx + " the thuoc", 920, 640, 46, 540, 720, "#FFFFFF"); fx(c1, "ADBE Drop Shadow", { "Opacity": 0.18 * 255, "Distance": 16, "Softness": 80, "Shadow Color": hex("#06191A"), "Direction": 180 });
			ellL(C, pfx + " icon nen", { w: 130, fill: "#DDFBF0", px: 180, py: 500 }); capsule2(pfx + " icon vien", 180, 500, 110, 44, -35, GR, "#FFFFFF");
			tx(pfx + " ten thuoc", "Prompt đi xin", 56, FB, INK, 270, 495, "l", -20); tx(pfx + " loai", "viên nang · xin trên mạng", 28, FS, GREY, 272, 540, "l", -10);
			rr(pfx + " ke cho nen", 380, 64, 32, 280, 630, "#FDE3E8"); tx(pfx + " ke cho", "kê cho: người khác", 30, FB, RD, 280, 641, "c", -10);
			rr(pfx + " ke 1", 840, 2, 0, 540, 695, "#E6EBE9");
			tx(pfx + " tp nhan", "THÀNH PHẦN", 22, FB, GREY, 120, 750, "l", 50); tx(pfx + " tp", "ảnh input · nhân vật · bối cảnh của họ", 34, FS, INK, 120, 795, "l", -12);
			rr(pfx + " ke 2", 840, 2, 0, 540, 830, "#E6EBE9");
			tx(pfx + " cd nhan", "CÁCH DÙNG", 22, FB, GREY, 120, 885, "l", 50); tx(pfx + " cd", "dán y chang, mỗi lần gen", 34, FS, INK, 120, 930, "l", -12);
			var c2 = rr(pfx + " the nhat ky", 920, 330, 46, 540, 1240, "#FFFFFF"); fx(c2, "ADBE Drop Shadow", { "Opacity": 0.18 * 255, "Distance": 16, "Softness": 80, "Shadow Color": hex("#06191A"), "Direction": 180 });
			tx(pfx + " nk nhan", "ĐÃ DÙNG HÔM NAY", 22, FB, GREY, 120, 1130, "l", 50); tx(pfx + " nk so", "12 lần", 84, FB, INK, 116, 1225, "l", -30);
			tx(pfx + " kb nhan", "KHỎI BỆNH?", 22, FB, GREY, 960, 1130, "r", 50); tx(pfx + " kb", "chưa", 84, FB, RD, 960, 1225, "r", -30);
			for (var b = 0; b < 12; b++) { var bh = 30 + ((b * 37) % 50); var bar = rr(pfx + " cot " + b, 44, bh, 10, 150 + b * 68, 1360 - bh / 2, GR); }
		}
		sf("MG2_B1_app-thuoc"); bgIvory("B1"); appThuoc("B1"); capA();
		sf("MG2_B2_app-thuoc"); bgIvory("B2"); appThuoc("B2");
		var dm = rr("B2 toi nen", 1080, 1920, 0, 540, 960, "#06191A"); op(dm, 38);
		var al = rr("B2 hop canh bao", 800, 560, 48, 540, 880, "#FFFFFF"); fx(al, "ADBE Drop Shadow", { "Opacity": 0.3 * 255, "Distance": 24, "Softness": 100, "Shadow Color": hex("#06191A"), "Direction": 180 }); al.comment = "SH9";
		ellL(C, "B2 icon do", { w: 110, fill: RD, px: 540, py: 700 }); var ex = tx("B2 icon do chu", "!", 76, FB, WH, 0, 0, "c", 0); centerAt(ex, 540, 700);
		tx("B2 tieu de", "Không hợp với bạn", 50, FB, INK, 540, 815, "c", -20);
		var BL = ["Đơn này kê cho người khác:", "ảnh input, nhân vật, bối cảnh", "đều là của họ."]; for (i = 0; i < 3; i++) tx("B2 noi dung " + i, BL[i], 32, FS, GREY, 540, 875 + i * 44, "c", -10);
		rr("B2 ke ngang", 800, 2, 0, 540, 1040, "#E6EBE9"); rr("B2 ke doc", 2, 120, 0, 540, 1100, "#E6EBE9");
		tx("B2 nut dong", "Đóng", 38, FS, GREY, 340, 1112, "c", -10); tx("B2 nut tu ke", "Tự kê đơn", 38, FB, GRD, 740, 1112, "c", -10); capB();
		// --- C · HOÁ ĐƠN NHÀ THUỐC IN NHIỆT (máy in nhả giấy) ---
		function receipt(pfx) {
			var P = [];
			var pr = rr(pfx + " may in", 820, 200, 54, 540, 300, "#16191A"); P.push(pr); P.push(rr(pfx + " khe", 680, 14, 7, 540, 385, "#000000")); var led = ellL(C, pfx + " den", { w: 18, fill: GR, px: 860, py: 262 }); fx(led, "ADBE Glo2", { "Glow Threshold": 30, "Glow Radius": 20, "Glow Intensity": 1.5, "Composite Original": 1 }); P.push(led);
			P.push(tx(pfx + " may in chu", "NHÀ THUỐC PROMPT", 24, FB, "#8E9A97", 220, 272, "l", 60));
			var pa = rr(pfx + " giay", 640, 1000, 4, 540, 885, "#FFFFFF"); fx(pa, "ADBE Drop Shadow", { "Opacity": 0.2 * 255, "Distance": 18, "Softness": 60, "Shadow Color": hex("#06191A"), "Direction": 180 }); P.push(pa);
			var zz = shp(C, pfx + " rang cua"), zp = []; for (var z = 0; z <= 32; z++) zp.push([220 + z * 20, 1385 + (z % 2 ? 18 : 0)]); zp.push([860, 1370]); zp.push([220, 1370]); addPath(zz, zp, { closed: true, fill: "#FFFFFF", name: "rang" }); pos(zz, 0, 0); P.push(zz);
			P.push(tx(pfx + " ten", "NHÀ THUỐC PROMPT", 42, FB, INK, 540, 475, "c", -10), tx(pfx + " phu", "đơn thuốc mượn · No. 0001", 24, FS, GREY, 540, 515, "c", -5), dashL(pfx + " gach 1", 260, 820, 555));
			P.push(tx(pfx + " bn", "BỆNH NHÂN", 24, FB, GREY, 260, 610, "l", 40), tx(pfx + " bn gt", "người khác", 34, FB, RD, 820, 612, "r", -10), dashL(pfx + " gach 2", 260, 820, 650));
			var IT = [["ảnh input (của họ)", "x1"], ["nhân vật (của họ)", "x1"], ["bối cảnh (của họ)", "x1"], ["cách dùng", "copy y chang"]];
			for (var q = 0; q < IT.length; q++) P.push(tx(pfx + " muc " + q, IT[q][0], 30, FS, INK, 260, 710 + q * 52, "l", -10), tx(pfx + " sl " + q, IT[q][1], 30, FB, INK, 820, 710 + q * 52, "r", -10));
			P.push(dashL(pfx + " gach 3", 260, 820, 930), tx(pfx + " hop", "HỢP VỚI BẠN", 30, FB, INK, 260, 1010, "l", 20), tx(pfx + " hop so", "0 %", 84, FB, INK, 820, 1022, "r", -30), dashL(pfx + " gach 4", 260, 820, 1065));
			for (var b2 = 0; b2 < 44; b2++) { var bw = (b2 % 3 == 0) ? 6 : ((b2 % 5 == 0) ? 4 : 2); P.push(rr(pfx + " ma vach " + b2, bw, 90, 0, 300 + b2 * 11, 1150, "#121516")); }
			P.push(tx(pfx + " cam on", "cảm ơn, hẹn gặp lại", 24, FS, GREY, 540, 1255, "c", -5));
			make3DGroup(pfx + " hoa don 3D", P, 540, 800, [540, 820, 0], -12, 14, 0); cam3(pfx + " cam", [540, 960, -2300], [540, 960, 0], 2300);
		}
		sf("MG2_C1_hoa-don"); bgIvory("C1"); receipt("C1"); capA();
		sf("MG2_C2_hoa-don"); bgIvory("C2"); receipt("C2"); stamp("C2 dau", "KHÔNG KHỎI", 580, 900, 440, -14); capB();

		for (k = 0; k < SF.length; k++) { C = SF[k][0]; shadowsV4(C); for (var q2 = 0; q2 < SF[k][2].length; q2++) C.saveFrameToPng(F(SF[k][2][q2][0]) + 0.001, new File(OUT + "SF8_" + SF[k][1] + SF[k][2][q2][1] + ".png")); }
		app.project.save(); log("SF P2 lan 3: " + SF.length + " comp → " + OUT);
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("sfp2v3");
})();
