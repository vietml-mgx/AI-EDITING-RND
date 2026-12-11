// TRAM 5 · PHASE 2 · THẺ LAYOUT MG LẦN 2 — sửa theo góp ý Việt (15/11 ~20h15):
// T1/T2 mask kỹ + bố cục sáng tạo · MG1a UI TikTok thật (bấm comment → khung trượt lên) · MG1b UI Higgsfield (dán prompt → bấm Generate)
// · MG1c UI Higgsfield bố cục khác, bỏ mặt Trâm · MG2 nhãn thuốc tối giản (ref Pinterest) · MG3–5 camera 3D + SaaS kiểu Apple, clean, trực quan.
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
(function () {
	try {
		var pf = new File(R5 + "_AE/TRAM5.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; W = 1080; H = 1920; var FOLD = "9_SF P2 MG lan 2", OUT = "C:/Users/ceomg/viet-work/tram5/sf_p2v2/"; new Folder(OUT).create();
		var G = findItem("GOC"), OUTD = findItem("OUTPUT DEP.mp4");
		var SKY2 = imp("G:/Duc Viet/MagentX/TEST ANIMATION/1411/AIMM_HOI-THAM/02_PROJECT-AE/footage/troi/T2_cumulus-bank_32985126_2560.mp4", "T2_cumulus-bank_32985126_2560.mp4");
		var SKY4 = imp("G:/Duc Viet/MagentX/TEST ANIMATION/1411/AIMM_HOI-THAM/02_PROJECT-AE/footage/troi/T4_moving-white-clouds_33764940_2560.mp4", "T4_moving-white-clouds_33764940_2560.mp4");
		var AIN = imp(R5 + "ANH INPUT.png", "ANH INPUT.png"), HIEU = imp("G:/Duc Viet/MagentX/TRAM/4/_AE/anh/hieu_v2_nguc-len.png", "hieu_v2_nguc-len.png");
		var LOGO = findItem("AIMM_decor2_trim.png") || imp(R5 + "_AE/logo/AIMM_decor2_trim.png", "AIMM_decor2_trim.png");
		var SF = [], i, k, m, L;
		// chạy lại: xoá SF7_* cũ + precomp chỉ chúng dùng
		var old = [], pre = [];
		for (i = app.project.numItems; i >= 1; i--) { var it0 = app.project.item(i); if (it0 instanceof CompItem && /^SF7_/.test(it0.name)) old.push(it0); }
		for (i = 0; i < old.length; i++) { for (k = 1; k <= old[i].numLayers; k++) { var s0 = old[i].layer(k).source; if (s0 && s0 instanceof CompItem && /^THE /.test(s0.name)) pre.push(s0); } }
		for (i = 0; i < old.length; i++) old[i].remove();
		for (i = 0; i < pre.length; i++) { try { if (pre[i].usedIn.length == 0) pre[i].remove(); } catch (e1) { } }
		function sf(id, f) { C = newComp("SF7_" + id, W, H, 30, FOLD); SF.push([C, id, f]); return C; }

		// ===== T1 · poster kiểu iOS Contact Poster: tên "Trâm" khổng lồ phía sau, vòng tròn Trâm đè lên (mask siết, không lộ viền đen) =====
		sf("T1_poster", 280); bgSky("T1", SKY2, 3);
		smallI("T1 nho", "hello, mình là", 540, 330);
		var NM = T4("T1 ten khong lo", "Trâm", 430, FB, WH, 540, 800, "c", -60); fx(NM, "ADBE Drop Shadow", { "Opacity": 0.22 * 255, "Distance": 18, "Softness": 90, "Shadow Color": hex("#06191A"), "Direction": 180 });
		// tâm/đường kính thẻ tròn đo lại trên cat_tho (fit đường tròn): (535.4, 1184.6) d 635 → matte siết 14 px
		trCircle("T1 Tram", G, 280, 535.4, 1184.6, 621, 540, 1085, 1.1);
		var pl = rr("T1 pill MagentX", 420, 92, 46, 540, 1505, INK); fx(pl, "ADBE Drop Shadow", { "Opacity": 0.25 * 255, "Distance": 14, "Softness": 60, "Shadow Color": hex("#06191A"), "Direction": 180 });
		xMark("T1 X", 395, 1505, 46, GR); tx("T1 pill chu", "đến từ MagentX", 34, FS, WH, 432, 1517, "l", -10);

		// ===== T2 · bong bóng Trâm nhỏ góc trên-trái (như FaceTime) + ô soạn prompt lớn ở giữa, con trỏ nháy =====
		sf("T2_composer", 725); bgSky("T2", SKY4, 2);
		// ô soạn prompt trước, thẻ tròn Trâm sau (đè lên góc trên-trái ô soạn như avatar dính vào thẻ)
		var cp = rr("T2 o soan", 940, 380, 52, 540, 1075, "#FFFFFF"); fx(cp, "ADBE Drop Shadow", { "Opacity": 0.22 * 255, "Distance": 24, "Softness": 110, "Shadow Color": hex("#06191A"), "Direction": 180 });
		var mc = rr("T2 chip model", 230, 58, 29, 860, 945, "#EEF2F1"); tx("T2 chip model chu", "Seedance 2.5", 26, FS, INK, 860, 954, "c", -5);
		var tp2 = tx("T2 goi y", "tự viết prompt…", 50, FS, "#9AA3A1", 120, 1060, "l", -15), r2 = rect(tp2); rr("T2 con nhay", 5, 66, 2, 120 + r2.l + r2.w + 14, 1042, GR);
		var cA = rr("T2 chip anh", 140, 64, 32, 175, 1200, "#EEF2F1"); tx("T2 chip anh chu", "+ ảnh", 28, FS, INK, 175, 1210, "c", -5);
		var sb = ellL(C, "T2 nut gui", { w: 88, fill: INK, px: 945, py: 1200 }); var sa = shp(C, "T2 nut gui mui ten"); addPath(sa, [[0, 16], [0, -16]], { closed: false, stroke: WH, sw: 7, cap: 1, name: "a" }); addPath(sa, [[-13, -3], [0, -16], [13, -3]], { closed: false, stroke: WH, sw: 7, cap: 1, join: 1, name: "b" }); pos(sa, 945, 1200);
		// tâm đo lại: (539.3, 748.0) d 538 → matte siết 14 px
		trCircle("T2 Tram", G, 725, 539.3, 748.0, 524, 330, 690, 0.86);
		smallI("T2 nho", "tự viết thì", 540, 1440); markerT("T2 to", "viết sao cho đúng?", 100, FB, INK, GR, 540, 1530);

		// ===== MG1a · UI TIKTOK: video đẹp full màn → bấm icon bình luận → khung trượt lên, comment "xin prompt ạ" của Trâm ở đầu =====
		sf("MG1a_tiktok", 380); coverVideo("M1a video", OUTD, 4.4); ttChrome();
		ttSheet(600, [{ u: "Trâm · MagentX", t: "xin prompt ạ", m: "vừa xong   Trả lời", hl: true, avc: GR, ini: "T", n: "" }, { u: "user284", t: "đẹp quá, xin prompt với", n: "312" }, { u: "user519", t: "cho mình xin prompt nha", n: "158" }, { u: "user77", t: "prompt đâu ạ", n: "96" }, { u: "user902", t: "ib prompt với ạ", n: "41" }, { u: "user36", t: "xin prompt + ảnh input ạ", n: "27" }, { u: "user12", t: "cho xin prompt nha shop", n: "9" }]);

		// ===== MG1b · UI HIGGSFIELD (Create Video): dán 1 prompt "xin được" (nùi từ khoá) vào ô Prompt → con trỏ bấm Generate =====
		sf("MG1b_higgsfield", 450); solid(C, "M1b nen", HF_BG);
		hfTabs(130); hfModelCard(OUTD, 0.6, 360);
		var up = rr("HF upload", 960, 220, 26, 540, 680, "#121416", { stroke: HF_LINE, sw: 3 }); rr("HF upload icon", 76, 76, 20, 540, 632, "#24272A"); var ua = shp(C, "HF upload mui ten"); addPath(ua, [[0, 16], [0, -16]], { closed: false, stroke: WH, sw: 5, cap: 1, name: "a" }); addPath(ua, [[-12, -4], [0, -16], [12, -4]], { closed: false, stroke: WH, sw: 5, cap: 1, join: 1, name: "b" }); pos(ua, 540, 632);
		tx("HF upload chu", "Upload media", 32, FB, WH, 540, 720, "c", -10); tx("HF upload phu", "Image, Video or Audio", 24, FS, HF_GREY, 540, 756, "c", -5);
		rr("HF prompt hop", 960, 470, 26, 540, 1065, HF_PANEL); tx("HF prompt nhan", "Prompt", 34, FB, WH, 92, 880, "l", -10);
		var PRL = ["beautiful asian girl, cinematic, ultra realistic,", "8k, masterpiece, best quality, golden hour,", "bokeh, film grain, trending on artstation,", "award winning, highly detailed, sharp focus,", "4k uhd, dramatic lighting, epic composition"];
		for (i = 0; i < PRL.length; i++) { var sel = rr("HF chon " + i, 880, 46, 6, 540, 952 + i * 52, "#2F6BFF"); op(sel, 30); tx("HF prompt dong " + i, PRL[i], 30, FS, "#E8EAEC", 96, 966 + i * 52, "l", -12); }
		var e1 = rr("HF chip elements", 190, 56, 16, 200, 1240, "#24272A"); tx("HF chip elements chu", "@ Elements", 26, FS, WH, 200, 1249, "c", -5); rr("HF chip on", 110, 56, 16, 360, 1240, "#24272A"); tx("HF chip on chu", "On", 26, FS, WH, 360, 1249, "c", -5);
		toastS("HF toast", "đã dán prompt", 760, 840);
		L = hfTile("HF o model", "Model", "Seedance 2.5", 212, 1385, 304).concat(hfTile("HF o thoi luong", "Duration", "5s", 540, 1385, 304)).concat(hfTile("HF o chat luong", "Quality", "720p", 868, 1385, 304));
		hfGenerate(1560, "36"); var cur = cursorS(C, "HF con tro"); pos(cur, 640, 1580);

		// ===== MG1c · UI HIGGSFIELD History: video gốc ghim trên, bên dưới lưới bản gen — bản nào cũng "không giống", credit tụt về 4 =====
		sf("MG1c_history", 500); solid(C, "M1c nen", HF_BG);
		rr("HF history chip", 190, 64, 18, 150, 130, HF_PANEL); tx("HF history chu", "History", 30, FB, WH, 150, 141, "c", -5); tx("HF how", "How it works", 28, FS, HF_GREY, 270, 141, "l", -5);
		rr("HF credit nen", 230, 70, 35, 900, 130, HF_PANEL); star4("HF credit sao", 830, 130, 15, HF_LIME); tx("HF credit so", "4", 40, FB, HF_LIME, 858, 145, "l", 0); tx("HF credit phu", "còn lại", 24, FS, HF_GREY, 900, 141, "l", -5);
		vclipK("M1c goc", OUTD, 980, 520, 28, 540, 520, 4.6, { dy: 180 }); var gl = markerT("M1c nhan goc", "video gốc", 32, FB, INK, GR, 175, 300, { trk: -10, rad: 26 }); badgeS("M1c dau goc", 990, 300, 60, "v");
		tx("M1c ghim", "đã ghim để so", 24, FS, HF_GREY, 540, 830, "c", -5);
		var GV = [[22, 2.5, 1.0, 1], [0, 6, 3.0, 1.6], [30, 0, 0.3, 1], [12, 3, 5.4, 1.3], [0, 0, 2.2, 2.2], [0, 0, 0, 1]];
		for (i = 0; i < 6; i++) { var gx = 212 + (i % 3) * 328, gy = 1110 + Math.floor(i / 3) * 440; var tl = vclipK("M1c gen " + i, OUTD, 304, 410, 22, gx, gy, GV[i][2], { mosaic: GV[i][0], blur: GV[i][1], zoom: GV[i][3] });
			if (i == 4) { var desat = fx(tl, "ADBE Tint", { "Amount to Tint": 70 }); }
			var pc = rr("M1c preview " + i, 190, 44, 14, gx - 50, gy - 168, "#000000"); op(pc, 55); tx("M1c preview chu " + i, "Preview · 480p", 20, FS, WH, gx - 50, gy - 161, "c", -5);
			if (i < 5) { markerT("M1c khong giong " + i, "không giống", 24, FB, WH, RD, gx, gy + 172, { trk: -5, rad: 18 }); } else { var dk = rr("M1c dang gen toi", 304, 410, 22, gx, gy, "#000000"); op(dk, 60); spinner("M1c dang gen", gx, gy, 90); tx("M1c dang gen chu", "đang gen…", 26, FS, WH, gx, gy + 90, "c", -5); } }

		// ===== MG2a · NHÃN THUỐC TỐI GIẢN (ref Pinterest): lọ "PROMPT · ĐI XIN" — bệnh nhân: người khác · thành phần: ảnh input / nhân vật / bối cảnh của họ =====
		sf("MG2a_lo-thuoc", 620); bgIvory("M2a"); bottle("M2a lo", 540, 900);
		smallI("M2a nho", "mượn đơn thuốc", 540, 1590); markerT("M2a to", "của người khác", 104, FB, INK, GR, 540, 1680);

		// ===== MG2b · "uống sao mà khỏi được": lọ đổ nằm ngang, viên nang = từ khoá prompt đi xin đổ tràn ra sàn =====
		sf("MG2b_do-tran", 680); bgIvory("M2b");
		var fl = ellL(C, "M2b bong san lo", { w: 820, h: 90, fill: "#06191A", px: 600, py: 905 }); blur(fl, 40); op(fl, 16);
		var b2 = bottle("M2b lo", 540, 900); T(b2.n).property("ADBE Anchor Point").setValue([540, 900]); pos(b2.n, 610, 712); R_(b2.n).setValue(-90); sc(b2.n, 62);
		var bdy = b2.all[2]; bdy.comment = "SH9"; bdy.property("ADBE Effect Parade").property("ADBE Drop Shadow").property("Direction").setValue(270);   /* lọ xoay −90 → bóng trong không gian lớp phải hướng trái mới rơi xuống sàn */
		var CAP = [["cinematic", 205, 1010, -14, RD], ["8k", 470, 1045, 20, GR], ["masterpiece", 330, 1150, 5, RD], ["best quality", 720, 1120, -9, GR], ["ultra realistic", 420, 1265, -4, RD], ["trending", 800, 1270, 13, GR], ["golden hour", 610, 1370, -7, RD]];
		for (i = 0; i < CAP.length; i++) capsule("M2b vien " + i, CAP[i][0], CAP[i][1], CAP[i][2], CAP[i][3], CAP[i][4]);
		smallI("M2b nho", "uống sao mà", 540, 1590); markerT("M2b to", "khỏi được?", 112, FB, WH, RD, 540, 1680);

		// ===== MG3a · CAMERA 3D: bảng clapper = "prompt là brief cho ekip quay thật" (các ô của bảng chính là các tầng prompt) =====
		sf("MG3a_clapper", 870); bgIvory("M3a");
		var sh3 = ellL(C, "M3a bong san", { w: 900, h: 140, fill: "#06191A", px: 560, py: 1290 }); blur(sh3, 60); op(sh3, 18);
		var SL = [], bd = rr("M3a than bang", 820, 600, 24, 540, 900, "#111416"); SL.push(bd);
		var GRID = [780, 940]; for (i = 0; i < GRID.length; i++) SL.push(rr("M3a ke " + i, 760, 2, 0, 540, GRID[i], "#3A3F42"));
		SL.push(rr("M3a ke doc 1", 2, 240, 0, 397, 1070, "#3A3F42"), rr("M3a ke doc 2", 2, 240, 0, 683, 1070, "#3A3F42"));
		SL.push(tx("M3a o1 nhan", "PROD.", 22, FB, "#8E9A97", 170, 680, "l", 60), tx("M3a o1", "AI MEDIA MASTERY", 44, FB, WH, 170, 735, "l", -10));
		SL.push(tx("M3a o2 nhan", "PROMPT", 22, FB, "#8E9A97", 170, 840, "l", 60), tx("M3a o2", "= brief cho ekip quay", 44, FB, GR, 170, 895, "l", -10));
		var RO = [["DIỄN VIÊN", 255], ["MÁY QUAY", 540], ["ÁNH SÁNG", 825]]; for (i = 0; i < 3; i++) { SL.push(tx("M3a vai " + i, RO[i][0], 24, FB, "#8E9A97", RO[i][1], 1000, "c", 40)); var vb = rr("M3a vai mo " + i, 180, 14, 7, RO[i][1], 1068, "#5B6663"); blur(vb, 3); SL.push(vb); var vb2 = rr("M3a vai mo2 " + i, 130, 14, 7, RO[i][1], 1110, "#5B6663"); blur(vb2, 3); SL.push(vb2); }
		// thanh vỗ (clapper) xoay quanh bản lề trái-dưới, là con của nhóm 3D thân bảng
		var CL = [], bar = rr("M3a thanh vo", 840, 120, 16, 540, 532, "#111416"); CL.push(bar);
		for (i = 0; i < 6; i++) { var s = shp(C, "M3a soc " + i); addPath(s, [[-40, -54], [40, -54], [0, 54], [-80, 54]], { closed: true, fill: "#F3F1EA", name: "soc" }); pos(s, 230 + i * 130, 532); CL.push(s); }
		var hinge = null3("M3a ban le", [126, 594, 0]); for (i = 0; i < CL.length; i++) { var cp0 = T(CL[i]).property("ADBE Position").value; CL[i].threeDLayer = true; T(CL[i]).property("ADBE Position").setValue([cp0[0], cp0[1], 0]); CL[i].parent = hinge; }
		T(hinge).property("ADBE Rotate Z").setValue(-12); SL.push(hinge);
		var g1 = make3DGroup("M3a bang", SL, 540, 900, [560, 960, 0], 10, -24, 0);
		cam3("M3a cam", [540, 960, -2300], [540, 960, 0], 2300);
		var ch3 = rr("M3a chip", 520, 110, 55, 540, 260, INK); var lg3 = add(C, LOGO, "M3a logo"); sc(lg3, Math.min(400 / LOGO.width, 80 / LOGO.height) * 100); pos(lg3, 540, 260);
		smallI("M3a nho", "prompt viết như", 540, 1520); markerT("M3a to", "brief ekip quay", 108, FB, INK, GR, 540, 1612);

		// ===== MG3b · CAMERA 3D bay xuyên 3 tấm: DIỄN VIÊN (khung mặt) → QUAY PHIM (lưới 1/3 + ống kính) → ÁNH SÁNG (nguồn sáng + hướng) =====
		sf("MG3b_3-tam", 1000); bgIvory("M3b");
		function plate(nm, t0, cx, cy, z, ry, kind, lab, val, blurAmt) {
			var P = [], v = vclipK(nm, OUTD, 600, 980, 36, cx, cy, t0); P.push(v); if (blurAmt) blur(v, blurAmt);
			if (kind == "mat") { var B = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (var j = 0; j < 4; j++) { var br = shp(C, nm + " goc " + j); addPath(br, [[0, -40 * B[j][1]], [0, 0], [-40 * B[j][0], 0]], { closed: false, stroke: GR, sw: 7, cap: 1, join: 1, name: "g" }); pos(br, cx + B[j][0] * 150, cy - 170 + B[j][1] * 170); P.push(br); } }
			if (kind == "luoi") { for (var j2 = 1; j2 < 3; j2++) { P.push(rr(nm + " doc " + j2, 3, 980, 0, cx - 300 + j2 * 200, cy, "#FFFFFF")); P.push(rr(nm + " ngang " + j2, 600, 3, 0, cx, cy - 490 + j2 * 327, "#FFFFFF")); } P.push(icoCam(nm + " may", cx + 210, cy - 400)); }
			if (kind == "sang") { var sun = ellL(C, nm + " nguon sang", { w: 110, fill: "#FFE7A6", px: cx - 220, py: cy - 380 }); fx(sun, "ADBE Glo2", { "Glow Threshold": 20, "Glow Radius": 80, "Glow Intensity": 1.6, "Composite Original": 1 }); P.push(sun); var ar = shp(C, nm + " huong"); addPath(ar, [[0, 0], [170, 190]], { closed: false, stroke: "#FFE7A6", sw: 8, cap: 1, name: "than" }); addPath(ar, [[140, 150], [170, 190], [122, 186]], { closed: false, stroke: "#FFE7A6", sw: 8, cap: 1, join: 1, name: "dau" }); pos(ar, cx - 180, cy - 330); P.push(ar); }
			var c1 = markerT(nm + " nhan", lab, 26, FB, INK, GR, cx, cy + 410, { trk: 30, rad: 20 }); var c2 = tx(nm + " gia tri", val, 34, FS, WH, cx, cy + 462, "c", -10); fx(c2, "ADBE Drop Shadow", { "Opacity": 70, "Distance": 2, "Softness": 10, "Shadow Color": hex("#000000"), "Direction": 180 }); P.push(c1.box, c1.t, c2);
			return make3DGroup(nm, P, cx, cy, [cx, cy, z], 0, ry, 0);
		}
		function icoCam(nm, x, y) { var l = shp(C, nm); addRect(l, { w: 84, h: 56, r: 10, fill: "#FFFFFF", name: "than" }); addEll(l, { w: 30, fill: "#111416", name: "kinh" }); try { var RG = l.property("ADBE Root Vectors Group"); RG.property("than").moveTo(RG.numProperties); } catch (e) { } pos(l, x, y); return l; }
		// băng chuyền (carousel) kiểu Apple: tấm đang nói ở trước-trái, 2 tấm kia lùi sâu sang phải; mỗi câu băng chuyền xoay 1 nấc
		plate("M3b dien vien", 4.6, 1010, 860, 1350, -24, "mat", "DIỄN VIÊN", "ngẩng lên, cười nhẹ", 6);
		plate("M3b quay phim", 0.4, 760, 860, 680, -22, "luoi", "QUAY PHIM", "50mm · ngang mắt", 3);
		plate("M3b anh sang", 3.0, 390, 860, 0, -8, "sang", "ÁNH SÁNG", "nắng chiều từ trái", 0);
		cam3("M3b cam", [540, 960, -2300], [540, 960, 0], 2300);
		smallI("M3b nho", "ánh sáng biết", 540, 1620); markerT("M3b to", "đánh từ phía nào", 100, FB, INK, GR, 540, 1712);

		// ===== MG4 · CAMERA 3D: ảnh input ở trên, 2 màn video nghiêng vào trong như cuốn sách mở + bóng phản chiếu dưới sàn =====
		sf("MG4_2-man", 1240); bgIvory("M4");
		var ain = add(C, AIN, "M4 anh input"); sc(ain, Math.min(760 / AIN.width, 330 / AIN.height) * 100); pos(ain, 540, 330); fx(ain, "ADBE Drop Shadow", { "Opacity": 0.22 * 255, "Distance": 18, "Softness": 70, "Shadow Color": hex("#06191A"), "Direction": 180 });
		markerT("M4 chip input", "cùng 1 ảnh input", 30, FB, WH, INK, 540, 545, { trk: -10, rad: 28 });
		var SC = [["M4 xin", 300, 22, true, "prompt đi xin", RD, WH], ["M4 phan tang", 780, -22, false, "prompt phân tầng", GR, INK]];
		for (k = 0; k < 2; k++) { var s4 = SC[k], P4 = [], v4 = vclipK(s4[0], OUTD, 420, 740, 36, s4[1], 1010, 4.6, { mosaic: s4[3] ? 28 : 0, blur: s4[3] ? 3 : 0 }); P4.push(v4);
			var rf = vclipK(s4[0] + " phan chieu", OUTD, 420, 740, 36, s4[1], 1010 + 750, 4.6, { mosaic: s4[3] ? 28 : 0, blur: s4[3] ? 3 : 0 }); sc(rf, 100, -100); op(rf, 16); fx(rf, "ADBE Linear Wipe", { "Transition Completion": 55, "Wipe Angle": 0, "Feather": 260 }); P4.push(rf);
			make3DGroup(s4[0], P4, s4[1], 1010, [s4[1], 1010, 0], 0, s4[2], 0); markerT(s4[0] + " nhan", s4[4], 42, FB, s4[6], s4[5], s4[1], 1450, { trk: -10, rad: 34 }); }
		cam3("M4 cam", [540, 900, -2400], [540, 1000, 0], 2400);
		var ln1 = shp(C, "M4 nhanh"); addPath(ln1, [[540, 590], [540, 620], [300, 640], [300, 660]], { closed: false, stroke: INK, sw: 4, cap: 1, join: 1, name: "a" }); addPath(ln1, [[540, 620], [780, 640], [780, 660]], { closed: false, stroke: INK, sw: 4, cap: 1, join: 1, name: "b" }); pos(ln1, 0, 0);

		// ===== MG5 · CAMERA 3D: 14 tấm kính xếp tầng (02–15 của tài liệu) nhìn chéo kiểu đẳng cự + số 14 + anh Hiếu =====
		sf("MG5_14-tam", 1385); bgSky("M5", SKY2, 8);
		var TT = [["02", "SCENE"], ["03", "REFERENCES"], ["04", "LOCATION"], ["05", "BLOCKING"], ["06", "FORMAT"], ["07", "OPTICS"], ["08", "CAMERA"], ["09", "TIMING"], ["10", "ACTING"], ["11", "PHYSICS"], ["12", "LIGHTING"], ["13", "AUDIO"], ["14", "STYLE"], ["15", "QUALITY"]];
		// chồng 14 tấm kính trắng (tấm 02 trên cùng, mint) nhìn đẳng cự bên trái + cột tên 14 tầng bên phải (exploded view kiểu Apple)
		for (i = 13; i >= 0; i--) { var yy = 700 + i * 46, top = (i == 0), pl5 = rr("M5 tam " + i, 470, 300, 30, 400, yy, top ? GR : "#FFFFFF", { stroke: top ? GR : "#FFFFFF", sw: 3, fillOp: top ? 100 : 78 });
			fx(pl5, "ADBE Drop Shadow", { "Opacity": 0.2 * 255, "Distance": 10, "Softness": 30, "Shadow Color": hex("#06191A"), "Direction": 180 });
			var G5 = [pl5]; if (top) G5.push(tx("M5 tam chu 0", "02  SCENE", 40, FB, INK, 200, yy + 10, "l", 20));
			var p5 = make3DGroup("M5 tam " + i, G5, 400, yy, [400, yy, i * 30], -60, 0, 0); T(p5).property("ADBE Rotate Z").setValue(-30); }   /* z tăng dần theo tầng: AE xếp lớp 3D theo khoảng cách tâm → tấm trên cùng phải gần máy nhất */
		cam3("M5 cam", [540, 960, -2500], [540, 960, 0], 2500);
		var cn = rr("M5 cot nen", 340, 770, 32, 900, 985, "#FFFFFF", { fillOp: 86 }); fx(cn, "ADBE Drop Shadow", { "Opacity": 0.2 * 255, "Distance": 16, "Softness": 80, "Shadow Color": hex("#06191A"), "Direction": 180 });
		rr("M5 cot nhan 02", 316, 48, 24, 900, 640, GR);
		for (i = 0; i < 14; i++) { var ly5 = 650 + i * 52; tx("M5 cot so " + i, TT[i][0], 30, FB, i ? GRD : INK, 760, ly5, "l", 10); tx("M5 cot ten " + i, TT[i][1], 30, FB, INK, 820, ly5, "l", 20); }
		var n14 = T4("M5 so 14", "14", 300, FB, WH, 250, 470, "c", -40); fx(n14, "ADBE Drop Shadow", { "Opacity": 0.3 * 255, "Distance": 12, "Softness": 60, "Shadow Color": hex("#06191A"), "Direction": 180 });
		tx("M5 tang", "tầng prompt", 52, FB, WH, 250, 552, "c", -20);
		var hv = vclipK("M5 anh Hieu", HIEU, 180, 180, 90, 250, 1600, 0, { dy: 60 }); var hr = ellL(C, "M5 vien Hieu", { w: 196, fill: "#FFFFFF", px: 250, py: 1600 }); hr.moveAfter(hv);
		markerT("M5 chip Hieu", "bộ prompt của anh Hiếu", 44, FB, WH, INK, 640, 1600, { trk: -10, rad: 36 });

		for (k = 0; k < SF.length; k++) { C = SF[k][0]; shadowsV4(C); C.saveFrameToPng(0.001, new File(OUT + "SF7_" + SF[k][1] + ".png")); }
		app.project.save(); log("SF P2 lan 2: " + SF.length + " khung → " + OUT);
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("sfp2v2");
})();
