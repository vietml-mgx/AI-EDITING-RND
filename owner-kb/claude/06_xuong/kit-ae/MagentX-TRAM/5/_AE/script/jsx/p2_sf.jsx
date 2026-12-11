// TRAM 5 · PHASE 2 · THẺ LAYOUT (styleframe) MG1–MG5 + 2 thẻ tròn Trâm — duyệt bố cục trước khi animate.
// DNA: TRAM 4 (nền xen kẽ trắng ngà #F6F9F8 ↔ trời mây Pexels T2/T4, MagentX mint/đỏ, Bricolage + marker) + UI vẽ lại theo tài liệu 14 tầng (chi tiết mờ).
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5.jsx");
var IVORY = "#F6F9F8";
function bgIvory(nm) { var b = solid(C, nm + " · nen ngà", IVORY); var g = ellL(C, nm + " · quang mint", { w: 1300, h: 900, fill: GR, px: 820, py: 420 }); blur(g, 260); op(g, 16); var g2 = ellL(C, nm + " · quang mint 2", { w: 1100, h: 900, fill: "#9BE8D2", px: 160, py: 1500 }); blur(g2, 260); op(g2, 14); return b; }
function bgSky(nm, item, t0) { var s = add(C, item, nm + " · troi"); s.audioEnabled = false; sc(s, Math.max(W / item.width, H / item.height) * 100); pos(s, W / 2, H / 2); s.startTime = -t0; return s; }
function smallI(nm, s, x, y, col) { return T4(nm, s, 60, FS, col || INK, x, y, "c", -35); }
function card(nm, w, h, r, x, y, fill, shOp) { var c = rectL(C, nm, { w: w, h: h, r: r, fill: fill || "#FFFFFF", px: x, py: y }); fx(c, "ADBE Drop Shadow", { "Opacity": (shOp || 0.18) * 255, "Distance": 22, "Softness": 90, "Shadow Color": hex("#06191A"), "Direction": 180 }); return c; }
function vclip(nm, item, w, h, r, x, y, t0, o) { o = o || {}; var v = vcardS(C, nm, item, w, h, r, { mosaic: o.mosaic || 0, blur: o.blur || 0, dy: o.dy || 0, zoom: o.zoom || 1 }); v.clip.startTime = -t0; var l = add(C, v.comp, nm + " · clip"); pos(l, x, y); if (o.sh !== false) fx(l, "ADBE Drop Shadow", { "Opacity": 0.25 * 255, "Distance": 20, "Softness": 80, "Shadow Color": hex("#06191A"), "Direction": 180 }); return l; }
function chip(nm, s, x, y, fill, tcol, size) { return markerT(nm, s, size || 30, FB, tcol || INK, fill || GR, x, y, { trk: -10, rad: (size || 30) * 0.9, px: (size || 30) * 0.7, py: (size || 30) * 0.35 }); }
// biểu tượng vector đơn giản (nét mực, bo tròn)
function icoPerson(nm, x, y, s, col) { var l = shp(C, nm); addEll(l, { w: 0.42 * s, fill: col, y: -0.22 * s, name: "dau" }); addPath(l, [[-0.38 * s, 0.42 * s], [-0.3 * s, 0.12 * s], [0.3 * s, 0.12 * s], [0.38 * s, 0.42 * s]], { closed: true, fill: col, round: 0.2 * s, name: "than" }); pos(l, x, y); return l; }
function icoCamera(nm, x, y, s, col) { var l = shp(C, nm); addRect(l, { w: 0.8 * s, h: 0.52 * s, r: 0.1 * s, fill: col, name: "than" }); addEll(l, { w: 0.3 * s, fill: "#FFFFFF", name: "kinh" }); addRect(l, { w: 0.22 * s, h: 0.12 * s, r: 0.03 * s, fill: col, y: -0.3 * s, x: -0.18 * s, name: "nut" }); try { var RG = l.property("ADBE Root Vectors Group"); RG.property("than").moveTo(RG.numProperties); } catch (e) { } pos(l, x, y); return l; }
function icoLight(nm, x, y, s, col) { var l = shp(C, nm); addPath(l, [[-0.34 * s, -0.12 * s], [0.34 * s, -0.12 * s], [0.2 * s, 0.22 * s], [-0.2 * s, 0.22 * s]], { closed: true, fill: col, name: "den" }); for (var i = 0; i < 3; i++) addPath(l, [[(i - 1) * 0.2 * s, -0.22 * s], [(i - 1) * 0.3 * s, -0.42 * s]], { closed: false, stroke: col, sw: 0.06 * s, cap: 1, name: "tia " + i }); pos(l, x, y); return l; }
function icoHeart(nm, x, y, s, col) { var h = heartS(C, nm, x, y, s); try { var f = h.property("ADBE Root Vectors Group").property("tim").property("ADBE Vectors Group").property("ADBE Vector Graphic - Fill"); f.property("ADBE Vector Fill Color").setValue(hex(col || RD)); f.property("ADBE Vector Fill Opacity").setValue(100); } catch (e) { log("tim: " + e.toString()); } return h; }
// thẻ tròn Trâm: cắt đúng vòng tròn trong bản cắt thô (tâm cx,cy; đường kính d) rồi dời tới (x,y) phóng k
function trCircle(nm, G, gf, cx, cy, d, x, y, k) {
	var g = add(C, G, nm + " · video"); g.startTime = -F(gf); g.audioEnabled = false;
	var m = ellL(C, nm + " · matte tron", { w: d - 6, fill: "#FFFFFF", px: cx, py: cy }); g.moveBefore(m); g.setTrackMatte(m, TrackMatteType.ALPHA); m.enabled = false;
	var ring = ellL(C, nm + " · vien", { w: d + 14, fill: "#FFFFFF", px: cx, py: cy }); fx(ring, "ADBE Drop Shadow", { "Opacity": 0.28 * 255, "Distance": 24, "Softness": 90, "Shadow Color": hex("#06191A"), "Direction": 180 }); ring.moveAfter(g);
	var n = nul(C, nm + " · cum"); pos(n, cx, cy); g.parent = n; m.parent = n; ring.parent = n; pos(n, x, y); sc(n, k * 100); return { n: n, video: g, ring: ring };
}
(function () {
	try {
		var pf = new File(R5 + "_AE/TRAM5.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; W = 1080; H = 1920; var FOLD = "9_SF P2 MG", OUT = "C:/Users/ceomg/viet-work/tram5/sf_p2/"; new Folder(OUT).create();
		var G = findItem("GOC"), OUTD = findItem("OUTPUT DEP.mp4");
		var SKY2 = imp("G:/Duc Viet/MagentX/TEST ANIMATION/1411/AIMM_HOI-THAM/02_PROJECT-AE/footage/troi/T2_cumulus-bank_32985126_2560.mp4", "T2_cumulus-bank_32985126_2560.mp4");
		var SKY4 = imp("G:/Duc Viet/MagentX/TEST ANIMATION/1411/AIMM_HOI-THAM/02_PROJECT-AE/footage/troi/T4_moving-white-clouds_33764940_2560.mp4", "T4_moving-white-clouds_33764940_2560.mp4");
		var E09 = imp(R5 + "_AE/tiktok/tiktok_ep09_7677576252265336072_HD.mp4", "tiktok_ep09_7677576252265336072_HD.mp4");
		var E15 = imp(R5 + "_AE/tiktok/tiktok_ep15_7686116351785667858_HD.mp4", "tiktok_ep15_7686116351785667858_HD.mp4");
		var AIN = imp(R5 + "ANH INPUT.png", "ANH INPUT.png"), ABC = imp(R5 + "ANH BOI CANH.jpg", "ANH BOI CANH.jpg");
		var HIEU = imp("G:/Duc Viet/MagentX/TRAM/4/_AE/anh/hieu_v2_nguc-len.png", "hieu_v2_nguc-len.png");
		var LOGO = findItem("AIMM_decor2_trim.png") || imp(R5 + "_AE/logo/AIMM_decor2_trim.png", "AIMM_decor2_trim.png");
		var SF = [], i, k, m;
		function sf(id, f) { C = newComp("SF6_" + id, W, H, 30, FOLD); SF.push([C, id, f]); return C; }

		// ===== T1 · 7,97–10,47 (f280) "và hello, mình là Trâm đến từ MagentX" — trời mây, thẻ tròn Trâm to + sticker tên + chip MagentX =====
		sf("T1_hello-tram", 280); bgSky("T1", SKY2, 3);
		var t1 = trCircle("T1 Tram", G, 280, 524, 1202, 636, 540, 800, 1.18);
		var st = markerT("T1 ten", "Trâm", 120, FB, INK, GR, 300, 1215, { rad: 26 }); R_(st.box).setValue(-5); R_(st.t).setValue(-5);
		chip("T1 chip MagentX", "MagentX", 540 + 250, 1230, INK, WH, 40);
		var sp = shp(C, "T1 lap lanh"); addPath(sp, [[0, -46], [10, -10], [46, 0], [10, 10], [0, 46], [-10, 10], [-46, 0], [-10, -10]], { closed: true, fill: GR, name: "sao" }); pos(sp, 860, 430);
		smallI("T1 nho", "hello, mình là", 540, 1440); markerT("T1 to", "Trâm · MagentX", 112, FB, INK, GR, 540, 1530);

		// ===== MG1a · 10,47–13,2 (f380) "thấy video nào đẹp là mình vào xin prompt liền" — feed video đẹp + khung comment, Trâm comment "xin prompt ạ" =====
		sf("MG1a_xin-prompt", 380); bgIvory("M1a");
		vclip("M1a feed", OUTD, 520, 920, 44, 400, 760, 4.4, { dy: 0 });
		var HR = ["tim", "cmt"]; for (i = 0; i < 2; i++) { var ic = ellL(C, "M1a nut " + i, { w: 92, fill: "#FFFFFF", px: 720, py: 820 + i * 120 }); fx(ic, "ADBE Drop Shadow", { "Opacity": 40, "Distance": 8, "Softness": 30, "Shadow Color": hex("#06191A"), "Direction": 180 }); }
		icoHeart("M1a tim", 720, 820, 40, RD); var cb = shp(C, "M1a icon cmt"); addRect(cb, { w: 46, h: 36, r: 12, stroke: INK, sw: 5 }); pos(cb, 720, 940);
		var sheet = card("M1a khung comment", 700, 470, 40, 650, 1360, "#FFFFFF", 0.22);
		T4("M1a tieu de", "bình luận", 30, FB, GREY, 330, 1175, "l", -10);
		var CM = [["xin prompt ạ", true], ["video đẹp quá", false], ["cho mình xin prompt với", false]];
		for (i = 0; i < 3; i++) { var yy = 1250 + i * 92, hl = CM[i][1]; if (hl) { var hb = rectL(C, "M1a dong " + i + " nen", { w: 640, h: 80, r: 24, fill: GR, px: 650, py: yy }); op(hb, 30); }
			ellL(C, "M1a av " + i, { w: 56, fill: hl ? GR : "#CFD8D6", px: 365, py: yy }); if (hl) { var at = T4("M1a av chu", "T", 28, FB, INK, 0, 0, "c", 0); centerAt(at, 365, yy); }
			T4("M1a cmt " + i, CM[i][0], 32, FS, INK, 410, yy + 11, "l", -15); }
		chip("M1a chip Tram", "Trâm", 960, 1250, INK, WH, 26);
		smallI("M1a nho", "thấy video nào đẹp", 540, 1690); markerT("M1a to", "xin prompt liền", 104, FB, INK, GR, 540, 1782);

		// ===== MG1b · 13,2–15,3 (f450) "copy về, paste vào rồi bấm gen" — cảnh THẬT Trâm (TikTok ep9) dán prompt + nút Generate + con trỏ =====
		sf("MG1b_paste-gen", 450); bgIvory("M1b");
		vclip("M1b that", E09, 760, 1000, 44, 540, 760, 53.5, { dy: 0 });
		chip("M1b nhan that", "cảnh thật của Trâm", 540, 225, INK, WH, 28);
		var gb = rectL(C, "M1b nut gen", { w: 420, h: 116, r: 58, fill: GR, px: 540, py: 1330 }); fx(gb, "ADBE Drop Shadow", { "Opacity": 0.3 * 255, "Distance": 16, "Softness": 60, "Shadow Color": hex("#06191A"), "Direction": 180 });
		var gt = T4("M1b nut chu", "Generate", 50, FB, INK, 0, 0, "c", -20); centerAt(gt, 540, 1330);
		var cur = cursorS(C, "M1b con tro"); pos(cur, 640, 1350);
		toastS("M1b toast", "đã dán prompt", 540, 1480);
		smallI("M1b nho", "copy về, paste vào", 540, 1690); markerT("M1b to", "rồi bấm gen", 104, FB, INK, GR, 540, 1782);

		// ===== MG1c · 15,3–17,5 (f500) "mà gen hoài vẫn không ra được như video gốc" — video gốc ✓ | 4 bản mình gen ✕ + cảnh thật Trâm ôm đầu =====
		sf("MG1c_gen-hoai", 500); bgIvory("M1c");
		vclip("M1c goc", OUTD, 420, 740, 36, 270, 700, 4.6); chip("M1c nhan goc", "video gốc", 270, 285, GR, INK, 30); badgeS("M1c dau goc", 455, 345, 64, "v");
		var BAD = [[0, 22, 2], [1, 0, 6], [2, 30, 0], [3, 12, 3]];
		for (i = 0; i < 4; i++) { var bx = 660 + (i % 2) * 230, by = 470 + Math.floor(i / 2) * 400; vclip("M1c gen " + i, OUTD, 210, 370, 24, bx, by, 1.0 + i * 1.3, { mosaic: BAD[i][1], blur: BAD[i][2], zoom: i == 1 ? 1.6 : 1 }); badgeS("M1c x " + i, bx + 88, by - 168, 44, "x"); }
		chip("M1c nhan gen", "bản mình gen", 775, 230, RD, WH, 30);
		vclip("M1c om dau", E15, 300, 300, 150, 790, 1290, 54.0, { dy: 30 });
		smallI("M1c nho", "mà gen hoài", 540, 1600); markerT("M1c to", "vẫn không ra", 112, FB, WH, RD, 540, 1700);

		// ===== MG2a · 18,4–21,9 (f620) "mượn đơn thuốc của người khác, ảnh input khác, nhân vật khác" — tờ đơn thuốc =====
		sf("MG2a_don-thuoc", 620); bgIvory("M2a");
		var pp = card("M2a to giay", 780, 1000, 22, 540, 760, "#FFFFFF", 0.2); R_(pp).setValue(-2);
		var hd = rectL(C, "M2a dau giay", { w: 780, h: 150, r: 22, fill: INK, px: 540, py: 335 }); R_(hd).setValue(-2);
		T4("M2a tieu de", "ĐƠN THUỐC", 56, FB, WH, 205, 355, "l", 10); T4("M2a Rx", "Rx", 90, FB, GR, 880, 375, "r", -30);
		var RX = [["Họ tên", "người khác", RD], ["Chẩn đoán", "video đẹp của họ", INK], ["Ảnh input", "của họ ≠ của bạn", RD], ["Nhân vật", "của họ ≠ của bạn", RD], ["Cách dùng", "copy y chang", INK]];
		for (i = 0; i < RX.length; i++) { var ry = 500 + i * 120; T4("M2a nhan " + i, RX[i][0].toUpperCase(), 26, FB, PDF_GREEN, 200, ry, "l", 40); T4("M2a gia tri " + i, RX[i][1], 44, FS, RX[i][2], 200, ry + 54, "l", -20); var ln = rectL(C, "M2a ke " + i, { w: 680, h: 3, fill: "#D9E0DE", px: 540, py: ry + 78 }); if (RX[i][2] == RD) badgeS("M2a x " + i, 860, ry + 30, 58, "x"); }
		smallI("M2a nho", "mượn đơn thuốc", 540, 1520); markerT("M2a to", "của người khác", 108, FB, INK, GR, 540, 1612);

		// ===== MG2b · 21,9–23,2 (f680) "uống sao mà khỏi được" — tờ đơn bị đóng dấu đỏ to =====
		sf("MG2b_khong-khoi", 680); bgIvory("M2b");
		var pp2 = card("M2b to giay", 780, 1000, 22, 540, 760, "#FFFFFF", 0.2); R_(pp2).setValue(-4); op(pp2, 100);
		var hd2 = rectL(C, "M2b dau giay", { w: 780, h: 150, r: 22, fill: INK, px: 540, py: 335 }); R_(hd2).setValue(-4); T4("M2b tieu de", "ĐƠN THUỐC", 56, FB, WH, 205, 355, "l", 10);
		for (i = 0; i < 5; i++) { var gl = rectL(C, "M2b dong " + i, { w: 560 - i * 40, h: 18, r: 9, fill: "#C9D2D0", px: 470, py: 520 + i * 120 }); }
		var stp = shp(C, "M2b dau do"); addRect(stp, { w: 760, h: 230, r: 30, stroke: RD, sw: 14, name: "vien" }); pos(stp, 540, 780); R_(stp).setValue(-12);
		var stt = T4("M2b dau chu", "KHÔNG KHỎI", 120, FB, RD, 540, 825, "c", 0); R_(stt).setValue(-12);
		smallI("M2b nho", "uống sao mà", 540, 1520); markerT("M2b to", "khỏi được?", 112, FB, WH, RD, 540, 1612);

		// ===== T2 · 23,2–25,03 (f725) "vậy, tự viết thì viết sao cho đúng" — trời mây, thẻ tròn Trâm + ô prompt trống + con trỏ nháy =====
		sf("T2_tu-viet", 725); bgSky("T2", SKY4, 2);
		trCircle("T2 Tram", G, 725, 526, 760, 552, 540, 700, 1.2);
		var ep = card("T2 o prompt", 800, 200, 40, 540, 1170, "#FFFFFF", 0.22); T4("T2 o chu", "tự viết prompt…", 44, FS, GREY, 200, 1185, "l", -15); rectL(C, "T2 con nhay", { w: 5, h: 64, r: 2, fill: GR, px: 545, py: 1170 });
		var pen = shp(C, "T2 but"); addPath(pen, [[-60, 60], [40, -40], [60, -20], [-40, 80]], { closed: true, fill: INK, name: "than" }); addPath(pen, [[-60, 60], [-70, 90], [-40, 80]], { closed: true, fill: GR, name: "ngoi" }); pos(pen, 860, 1090);
		smallI("T2 nho", "tự viết thì", 540, 1440); markerT("T2 to", "viết sao cho đúng?", 100, FB, INK, GR, 540, 1530);

		// ===== MG3a · 27,4–30,6 (f870) "trong chương trình học, prompt được viết như đang brief cho một ekip quay thật" =====
		sf("MG3a_brief", 870); bgIvory("M3a");
		var lgc = card("M3a chip khoa", 520, 120, 60, 540, 230, INK, 0.2); var lgl = add(C, LOGO, "M3a logo"); sc(lgl, Math.min(420 / LOGO.width, 90 / LOGO.height) * 100); pos(lgl, 540, 230);
		docCard("M3a brief", 540, 760, 820, { hh: 150, num: "01", numSize: 160, t1: "PROMPT", t2: "= brief", tSize: 54, sub: "viết cho cả ekip quay thật", rows: [["DIỄN VIÊN", ""], ["QUAY PHIM", ""], ["ÁNH SÁNG", ""], ["ÂM THANH", ""], ["BỐI CẢNH", ""]], rh: 64, bodyH: 380 });
		var clap = shp(C, "M3a clapper"); addRect(clap, { w: 150, h: 110, r: 10, fill: INK, name: "than" }); addRect(clap, { w: 160, h: 34, r: 6, fill: GR, y: -80, name: "nap" }); pos(clap, 880, 1130); R_(clap).setValue(8);
		smallI("M3a nho", "prompt viết như", 540, 1520); markerT("M3a to", "brief ekip quay", 108, FB, INK, GR, 540, 1612);

		// ===== MG3b · 30,6–34,9 (f1000) "diễn viên biết diễn gì, quay phim biết đặt máy ở đâu, ánh sáng biết đánh từ phía nào" — 3 vai ↔ 3 tầng =====
		sf("MG3b_ekip", 1000); bgIvory("M3b");
		var RL = [["DIỄN VIÊN", "diễn gì", "10 · ACTING", icoPerson], ["QUAY PHIM", "đặt máy ở đâu", "08 · CAMERA", icoCamera], ["ÁNH SÁNG", "đánh từ phía nào", "12 · LIGHTING", icoLight]];
		for (i = 0; i < 3; i++) { var cy = 420 + i * 290, lit = (i == 2); var rc = card("M3b vai " + i, 900, 240, 40, 540, cy, lit ? INK : "#FFFFFF", 0.18);
			var ci = ellL(C, "M3b icon nen " + i, { w: 150, fill: lit ? GR : "#E3EAE8", px: 190, py: cy }); RL[i][3]("M3b icon " + i, 190, cy + 6, 110, INK);
			T4("M3b ten " + i, RL[i][0], 30, FB, lit ? GR : PDF_GREEN, 300, cy - 30, "l", 50); T4("M3b viec " + i, RL[i][1], 50, FS, lit ? WH : INK, 300, cy + 38, "l", -20);
			chip("M3b tang " + i, RL[i][2], 830, cy - 62, lit ? GR : "#E3EAE8", INK, 24); if (i < 2) badgeS("M3b tich " + i, 920, cy + 50, 50, "v"); }
		smallI("M3b nho", "ánh sáng biết", 540, 1520); markerT("M3b to", "đánh từ phía nào", 104, FB, INK, GR, 540, 1612);

		// ===== MG4 · 38,8–43,0 (f1240) "2 output cùng ảnh input · prompt đi xin | prompt phân tầng" =====
		sf("MG4_2-output", 1240); bgIvory("M4");
		var ain = add(C, AIN, "M4 anh input"); sc(ain, Math.min(820 / AIN.width, 360 / AIN.height) * 100); pos(ain, 470, 330); fx(ain, "ADBE Drop Shadow", { "Opacity": 0.2 * 255, "Distance": 16, "Softness": 60, "Shadow Color": hex("#06191A"), "Direction": 180 });
		var abc = add(C, ABC, "M4 anh boi canh"); sc(abc, Math.min(220 / ABC.width, 300 / ABC.height) * 100); pos(abc, 930, 360); R_(abc).setValue(4); fx(abc, "ADBE Drop Shadow", { "Opacity": 0.2 * 255, "Distance": 16, "Softness": 60, "Shadow Color": hex("#06191A"), "Direction": 180 });
		chip("M4 chip input", "cùng 1 ảnh input", 540, 560, INK, WH, 32);
		vclip("M4 xin", OUTD, 440, 780, 40, 290, 1060, 4.6, { mosaic: 28, blur: 3 }); chip("M4 nhan xin", "prompt đi xin", 290, 1500, RD, WH, 34);
		vclip("M4 phan tang", OUTD, 440, 780, 40, 790, 1060, 4.6); chip("M4 nhan pt", "prompt phân tầng", 790, 1500, GR, INK, 34);
		var a1 = shp(C, "M4 mui ten trai"); addPath(a1, [[0, 0], [-170, 90]], { closed: false, stroke: INK, sw: 6, cap: 1, name: "a" }); pos(a1, 540, 600);
		var a2 = shp(C, "M4 mui ten phai"); addPath(a2, [[0, 0], [170, 90]], { closed: false, stroke: INK, sw: 6, cap: 1, name: "a" }); pos(a2, 540, 600);

		// ===== MG5 · 44,27–47,07 (f1385) "bộ prompt đầy đủ của anh Hiếu có tới 14 tầng" — trời mây, xấp 14 tầng (02–15 của tài liệu) + số 14 + anh Hiếu =====
		sf("MG5_14-tang", 1385); bgSky("M5", SKY2, 8);
		var TT = [["02", "SCENE"], ["03", "REFERENCES"], ["04", "LOCATION"], ["05", "BLOCKING"], ["06", "FORMAT"], ["07", "OPTICS"], ["08", "CAMERA"], ["09", "TIMING"], ["10", "ACTING"], ["11", "PHYSICS"], ["12", "LIGHTING"], ["13", "AUDIO"], ["14", "STYLE"], ["15", "QUALITY"]];
		for (i = 0; i < 14; i++) { var ty = 300 + i * 62, tw = 520 + i * 5, tx = 735; var tc = rectL(C, "M5 tang " + i, { w: tw, h: 56, r: 16, fill: i % 2 ? "#0D1112" : "#14191A", px: tx, py: ty }); fx(tc, "ADBE Drop Shadow", { "Opacity": 0.3 * 255, "Distance": 10, "Softness": 30, "Shadow Color": hex("#000000"), "Direction": 180 });
			T4("M5 so " + i, TT[i][0], 28, FB, GR, tx - tw / 2 + 26, ty + 10, "l", 0); var tn = T4("M5 ten " + i, TT[i][1], 28, FB, WH, tx - tw / 2 + 90, ty + 10, "l", 30);
			var bl = rectL(C, "M5 mo " + i, { w: tw * 0.32, h: 12, r: 6, fill: "#5B6663", px: tx + tw * 0.24, py: ty }); blur(bl, 4); }
		var n14 = T4("M5 so 14", "14", 330, FB, WH, 235, 790, "c", -40); fx(n14, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 60, "Glow Intensity": 0.8, "Composite Original": 1 }); fx(n14, "ADBE Drop Shadow", { "Opacity": 0.35 * 255, "Distance": 12, "Softness": 60, "Shadow Color": hex("#06191A"), "Direction": 180 });
		var hv = vclip("M5 anh Hieu", HIEU, 220, 220, 110, 250, 1340, 0, { sh: true }); var hr = ellL(C, "M5 vien Hieu", { w: 236, fill: "#FFFFFF", px: 250, py: 1340 }); hr.moveAfter(hv);
		chip("M5 chip Hieu", "bộ prompt của anh Hiếu", 640, 1340, INK, WH, 34);
		markerT("M5 to", "14 tầng", 130, FB, INK, GR, 540, 1600);

		// xuất PNG từng khung + soát chữ (glow mức 2 cho chữ trắng trên ảnh), bóng thống nhất
		for (k = 0; k < SF.length; k++) { C = SF[k][0]; shadowsV4(C); C.saveFrameToPng(0.001, new File(OUT + "SF6_" + SF[k][1] + ".png")); }
		app.project.save(); log("SF P2: " + SF.length + " khung → " + OUT);
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("sfp2");
})();
