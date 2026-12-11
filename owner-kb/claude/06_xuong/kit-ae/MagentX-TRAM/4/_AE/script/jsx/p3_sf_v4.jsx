// TRAM 4 · Phase 3 · STYLEFRAME lần 4 — Việt (15/11): "tổng quan: xấu hơn cả bản trước" → gọn, thoáng kiểu Apple; pattern chỉ còn logo X thưa;
// thẻ 1 chữ nhỏ sát chữ to · thẻ 2 thêm "mình là" · thẻ 4 dùng character sheet thật của Trâm (TRAM\1) · thẻ 5, 7–9 quay về bố cục lần 2
// thẻ 6 "camera 3D di chuyển trong không gian, không phải element 3D, premium như UI của Apple" → cửa sổ kính phẳng nhiều độ sâu + camera bay có DOF (comp 4 s)
// thẻ 7–9 bảng Higgsfield chỉ hiện 1 model.
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
var FOLD = "6_STYLEFRAME P3 v4";
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/p3_sf_kit.jsx");
FOLD = "6_STYLEFRAME P3 v4";
var OUT = "C:/Users/ceomg/viet-work/tram4/sf3v4/", PAT;
function addPattern(c) { var l = add(c, PAT, "pattern X MagentX (rat mo)"); pos(l, 540, 960); sc(l, 112); R_(l).setValue(-12); op(l, 4); return l; }
function glassWin(name, w, h, draw) {
	var M = 70, pc = newComp(name, w + 2 * M, h + 2 * M, 120, FOLD);
	inC(pc, function () {
		var body = rectL(C, "kinh", { w: w, h: h, r: 52, fill: "#FFFFFF", fillOp: 80, px: M + w / 2, py: M + h / 2 });
		fx(body, "ADBE Ramp", { "Start of Ramp": [M, M], "Start Color": hex("#FFFFFF"), "End of Ramp": [M + w, M + h], "End Color": hex("#E1EDF2") });
		shUI(body, 1.3);
		rectL(C, "vien", { w: w - 2, h: h - 2, r: 52, stroke: "#FFFFFF", sw: 2.5, strokeOp: 95, px: M + w / 2, py: M + h / 2 });
		draw(M, M, w, h);
	});
	return pc;
}

(function () {
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/4/_AE/TRAM4.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; W = 1080; H = 1920; new Folder(OUT).create();
		var A = findItem("tram_ai_draft480_A.mp4"), B = findItem("tram_ai_hd1080_B.mp4"), G = findItem("GOC");
		var T2 = findItem("T2_cumulus-bank_32985126_2560.mp4"), T4i = findItem("T4_moving-white-clouds_33764940_2560.mp4");
		var LOGO = findItem("Typo-07.png"), HIEU = findItem("face_hieu.png");
		var SHEET = findItem("hf_20261019_081334_79b3690c-7410-4d4d-a877-60e52a27bc5c.png") || importFile("G:/Duc Viet/MagentX/TRAM/1/hf_20261019_081334_79b3690c-7410-4d4d-a877-60e52a27bc5c.png", "0_FOOTAGE");
		var list = [], shotT = {}, i, c;
		PAT = patternX("v4 PATTERN X");
		// ===== 01 · MG1 · chữ nhỏ mint SÁT dưới chữ to (thẳng chữ "n"), cả cụm căn giữa + widget donut tối =====
		c = sf("SF3v4_01_MG1"); bgIvory(c); addPattern(c);
		var big = T4("tieu de to", "phần nhỏ", 170, FX, INK, 0, 430, "l", -50), rb = rect(big);
		var tmp = T4("_do", "nhỏ", 170, FX, INK, 0, 430, "l", -50), rn0 = rect(tmp); tmp.remove();
		var nX = rb.w - rn0.w, sm = T4("tieu de nho", "model chỉ là", 66, FS, GR, 0, 0, "l"), rs = rect(sm);
		var Lx = Math.min(0, nX), Rx = Math.max(rb.w, nX + rs.w), off = 540 - (Lx + Rx) / 2;
		pos(big, off - rb.l, 430); pos(sm, off + nX - rs.l, 430 + 16 - rs.t); shT(sm);
		card("widget toi", 900, 640, 60, 540, 1100, DK, { stroke: "#FFFFFF", sop: 8 });
		var dn = shp(C, "donut"); addEll(dn, { w: 330, stroke: GR, sw: 46, name: "model" }); addEll(dn, { w: 330, stroke: "#2A3B3B", sw: 46, name: "nen" });
		var tr = dn.property("ADBE Root Vectors Group").property("model").property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim"); tr.property("ADBE Vector Trim End").setValue(14); tr.moveTo(2); pos(dn, 330, 1100);
		fx(dn, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 22, "Glow Intensity": 0.6, "Composite Original": 1 });
		T4("trong donut", "?", 120, FX, "#5E7270", 330, 1142, "c", 0);
		dot("cham model", 590, 1000, 24, GR); uiT("nhan model", "model", 44, FS, WH, 620, 1015); uiT("nhan model phu", "phần nhỏ", 32, FM, "#8FA3A0", 620, 1062);
		dot("cham an", 590, 1160, 24, "#4A5C5B"); uiT("nhan an", "phần lớn", 44, FS, WH, 620, 1175); uiT("nhan an phu", "nằm ở chỗ khác", 32, FM, "#8FA3A0", 620, 1222);
		sticker("st it ai", "ít ai để ý", 760, 1422, RD, WH, 40, -6);
		list.push(c);
		// ===== 02 · THẺ TRÂM · "mình là" + tên sticker =====
		c = sf("SF3v4_02_the-nhan-vat"); bgSky(c, T2, 2);
		var gl = add(C, G, "Tram (the)"); gl.startTime = -9.3; var mt = rectL(C, "matte the", { w: 742, h: 538, r: 52, fill: "#FFFFFF", px: 539.5, py: 847.5 }); gl.setTrackMatte(mt, TrackMatteType.ALPHA); mt.enabled = false;
		shUI(rectL(C, "vien the", { w: 742, h: 538, r: 52, stroke: "#FFFFFF", sw: 9, px: 539.5, py: 847.5 }), 1.3);
		var lb = shUI(rectL(C, "st logo nen", { w: 430, h: 132, r: 66, fill: "#FFFFFF", stroke: "#FFFFFF", sw: 9, px: 790, py: 1112 }));
		var lgm = logoL("st logo", "Logo-57_trim.png", 790, 1112, 350, 0); grpR("st logo MagentX", 790, 1112, [lb, lgm], -6);
		var bub = shp(C, "st hello nen"); addRect(bub, { w: 270, h: 116, r: 58, fill: GR, stroke: "#FFFFFF", sw: 9, name: "bong" }); addPath(bub, [[-60, 50], [-96, 92], [-24, 56]], { closed: true, fill: GR, stroke: "#FFFFFF", sw: 9, join: 1, name: "duoi" });
		addPath(bub, [[-64, 40], [-96, 92], [-20, 46]], { closed: true, fill: GR, name: "duoi phu" });
		try { bub.property("ADBE Root Vectors Group").property("duoi phu").moveTo(1); } catch (eM) { log("bub " + eM); }
		pos(bub, 270, 560); shUI(bub); var bt = T4("st hello chu", "hello!", 56, FX, INK, 0, 0, "c", -20), rbt = rect(bt); pos(bt, 270 - (rbt.l + rbt.w / 2), 560 - (rbt.t + rbt.h / 2)); grpR("st hello", 270, 560, [bub, bt], -10);
		uiT("minh la", "mình là", 64, FS, INK, 164, 1222);
		var ten = T4("ten Tram", "Trâm", 230, FX, INK, 0, 0, "l", -45), rt = rect(ten), bw = rt.w + 120, bh = rt.h + 80, bx = 150 + bw / 2, by = 1390;
		var hb = shUI(rectL(C, "nen ten Tram", { w: bw, h: bh, r: 46, fill: GR, stroke: "#FFFFFF", sw: 10, px: bx, py: by }), 1.3);
		pos(ten, bx - (rt.l + rt.w / 2), by - (rt.t + rt.h / 2)); ten.moveBefore(hb); grpR("ten Tram sticker", bx, by, [hb, ten], -4);
		icon3("st sparkle", "icon_10_sparkle.png", 905, 610, 150, 14); heartPath("st tim", bx + bw / 2 - 10, by - bh / 2 + 6, 2.3, RD);
		list.push(c);
		// ===== 03 · MG2a · polaroid (giữ) =====
		c = sf("SF3v4_03_MG2_polaroid"); bgIvory(c); addPattern(c);
		T4("tieu de nho", "ảnh input mờ", 64, FS, INK, 540, 330); T4("tieu de to", "video kém", 140, FX, RD, 540, 470, "c", -45);
		var P1a = card("polaroid 1", 430, 530, 14, 340, 960, "#FFFFFF"); var P1b = vclip("v4 polaroid 1 anh", B, 386, 400, 6, 340, 912, 1.2, { blur: 16 }); var P1c = uiT("polaroid 1 chu", "ảnh input", 38, FS, GREY, 340, 1180, "c");
		grpR("polaroid input", 340, 960, [P1a, P1b, P1c], -7);
		var P2a = card("polaroid 2", 430, 530, 14, 735, 1330, "#FFFFFF"); var P2b = vclip("v4 polaroid 2 anh", A, 386, 400, 6, 735, 1282, 2.0, { mosaic: 16 }); var P2c = uiT("polaroid 2 chu", "video", 38, FS, GREY, 735, 1550, "c");
		grpR("polaroid video", 735, 1330, [P2a, P2b, P2c], 6);
		var ar = shp(C, "mui ten cong"); addPath(ar, [[0, 0], [150, 120]], { closed: false, tin: [[0, 0], [-10, -90]], tout: [[90, -20], [0, 0]], stroke: INK, sw: 7, cap: 1, dash: [16, 12], name: "than" }); addPath(ar, [[132, 92], [152, 122], [118, 122]], { closed: false, stroke: INK, sw: 7, cap: 1, join: 1, name: "dau" }); pos(ar, 470, 1180);
		var kc = ellL(C, "st kem nen", { w: 160, fill: RD, stroke: "#FFFFFF", sw: 9, px: 905, py: 1120 }); shUI(kc); var kt = T4("st kem chu", "kém", 54, FX, WH, 0, 0, "c", -20), rk = rect(kt); pos(kt, 905 - (rk.l + rk.w / 2), 1120 - (rk.t + rk.h / 2)); grpR("st kem", 905, 1120, [kc, kt], 12);
		list.push(c);
		// ===== 04 · MG2b · character sheet THẬT của Trâm + 3 thẻ mặt khác nhau (gọn, không timeline) =====
		c = sf("SF3v4_04_MG2_character-sheet"); bgSky(c, T4i, 3);
		shT(T4("tieu de nho", "thiếu character sheet", 60, FS, WH, 90, 290, "l")); shT(T4("tieu de to", "mỗi cảnh 1 mặt", 120, FX, RD, 84, 420, "l", -45));
		card("the sheet", 940, 600, 44, 540, 820, "#FFFFFF", { sop: 0 }); uiT("nhan sheet", "character sheet", 34, FB, INK, 100, 572);
		var shm = rectL(C, "matte sheet", { w: 880, h: 497, r: 22, fill: "#FFFFFF", px: 540, py: 852 }); var shl = add(C, SHEET, "character sheet Tram (that)"); sc(shl, 880 / SHEET.width * 100); pos(shl, 540, 852); shl.moveAfter(shm); shl.setTrackMatte(shm, TrackMatteType.ALPHA); shm.enabled = false;
		sticker("st thieu", "thiếu", 920, 540, RD, WH, 40, 10);
		var SHOT = [[B, 0.5, 1.9, 233, 0], [A, 5.8, 1.25, 30, 12], [A, 2.5, 2.0, 300, -10]];
		for (i = 0; i < 3; i++) { var cx4 = 190 + i * 350; shUI(rectL(C, "nen trang " + i, { w: 310, h: 450, r: 34, fill: "#FFFFFF", px: cx4, py: 1420 }), 1.3); vclip("v4 canh clip " + i, SHOT[i][0], 290, 430, 24, cx4, 1420, SHOT[i][1], { zoom: SHOT[i][2], dy: SHOT[i][3], hue: SHOT[i][4] }); }
		sticker("st khac 1", "≠", 365, 1420, RD, WH, 40, -8, { w: 88, r: 44 }); sticker("st khac 2", "≠", 715, 1420, RD, WH, 40, 8, { w: 88, r: 44 });
		list.push(c);
		// ===== 05 · MG2c · như lần 2: thẻ app tối nổi trên nền sáng =====
		c = sf("SF3v4_05_MG2_app-toi"); bgIvory(c); addPattern(c);
		T4("tieu de nho", "cùng một model", 64, FS, INK, 540, 330); T4("tieu de to", "khác ảnh input", 124, FX, GRD, 540, 466, "c", -45);
		card("app toi", 960, 1060, 48, 540, 1180, "#121516", { stroke: "#FFFFFF", sop: 7 });
		chipAt("chip model", "Seedance 2.5", 110, 742, "#23292B", WH, 32); uiT("cung model", "cùng model", 32, FM, "#8FA3A0", 970, 754, "r");
		var V2 = [[302, B, 1.0, false, "input nét", "v", 0], [778, A, 1.4, true, "input mờ", "x", 14]];
		for (i = 0; i < 2; i++) { vclip("v4 o ket qua " + i, V2[i][1], 430, 600, 24, V2[i][0], 1110, V2[i][2], { mosaic: V2[i][3] ? 18 : 0, zoom: 1.3, dy: 120 }); tick("dau " + i, V2[i][0] + 182, 838, V2[i][5], 60);
			vclip("v4 anh input " + i, B, 76, 76, 14, V2[i][0] - 160, 1494, 1.2, { blur: V2[i][6], zoom: 2, dy: 60 }); uiT("chu input " + i, V2[i][4], 34, FS, WH, V2[i][0] - 106, 1506); }
		list.push(c);
		// ===== 06 · MG3 · CỬA SỔ KÍNH PHẲNG (kiểu Apple / visionOS) ở nhiều độ sâu, camera 3D bay qua, DOF — comp 4 s =====
		var c6 = sf("SF3v4_06_MG3_cua-so-3D", 120); bgSky(c6, T2, 6);
		var WN = [["Seedance 2.5", "giữ mặt ổn định", 0], ["Omni Flash 1.2", "thoại tiếng Việt", 2], ["Kling 4.0", "chuyển động mạnh", 1]], wins = [];
		for (i = 0; i < 3; i++) {
			(function (k) {
				wins.push(glassWin("v4 cua so " + k, 560, 340, function (x0, y0) {
					rectL(C, "o icon", { w: 88, h: 88, r: 24, fill: "#16181B", px: x0 + 84, py: y0 + 84 }); modelGlyph(WN[k][2], x0 + 84, y0 + 84, 1.35);
					T4("ten", WN[k][0], 64, FX, INK, x0 + 40, y0 + 232, "l", -45); uiT("the manh", WN[k][1], 32, FM, GREY, x0 + 42, y0 + 288);
					dot("cham", x0 + 500, y0 + 64, 18, GR);
				}));
			})(i);
		}
		var crownW = glassWin("v4 cua so vuong mien", 220, 220, function (x0, y0) {
			var cw = shp(C, "mien"); addPath(cw, [[-66, 33], [-66, -28], [-33, 3], [0, -44], [33, 3], [66, -28], [66, 33]], { closed: true, fill: INK, stroke: INK, sw: 5, join: 1, name: "mien" }); pos(cw, x0 + 110, y0 + 118);
			var st = shp(C, "gach do"); addPath(st, [[-80, -58], [80, 58]], { closed: false, stroke: RD, sw: 13, cap: 1, name: "g" }); pos(st, x0 + 110, y0 + 110);
		});
		inC(c6, function () {
			var cam = cam3(C, 2000, [380, 980, -2150], [560, 1160, 0]), co = cam.property("ADBE Camera Options Group");
			co.property("ADBE Camera Depth of Field").setValue(1); co.property("ADBE Camera Aperture").setValue(500); co.property("ADBE Camera Blur Level").setValue(100);
			kEase2(CP(cam, "pos"), 0, [380, 980, -2150], 4, [720, 1050, -1820]); kEase2(CP(cam, "poi"), 0, [560, 1160, 0], 4, [530, 1200, 0]);
			// vị trí tính ngược từ khung giữa clip (t = 2 s): Seedance xa (màn hình ~330,760) · Omni nét (~700,1080) · Kling gần (~380,1450) · vương miện gần (~870,700)
			var PL = [[289, 936, 450, 12], [705, 1300, 0, -12], [417, 1572, -380, 10]];
			for (var k = 0; k < 3; k++) { var wl = add(C, wins[k], "cua so " + WN[k][0]); set3D(wl, PL[k][0], PL[k][1], PL[k][2], 0, PL[k][3]); expr(T(wl).property("ADBE Position"), "value + [0, Math.sin(time * 1.1 + " + k * 2 + ") * 8, 0]"); }
			var cr = add(C, crownW, "cua so vuong mien"); set3D(cr, 825, 951, -300, 0, -14); expr(T(cr).property("ADBE Position"), "value + [0, Math.sin(time * 1.3 + 5) * 10, 0]");
			// rack focus: Seedance (xa) → Omni (giữa, nét ở giây 2 = styleframe) → Kling (gần)
			expr(co.property("ADBE Camera Focus Distance"), 'function d(n) { return length(thisComp.layer(n).transform.position, transform.position); }\n' +
				'var a = d("cua so Seedance 2.5"), b = d("cua so Omni Flash 1.2"), k = d("cua so Kling 4.0");\n' +
				'time < 1.8 ? ease(time, 0.7, 1.6, a, b) : ease(time, 2.6, 3.4, b, k);');
			shT(T4("tieu de nho", "không có model nào", 64, FS, WH, 540, 300)); shT(T4("tieu de to", "xịn nhất", 170, FX, RD, 540, 470, "c", -50));
		});
		list.push(c6); shotT[c6.name] = 2.0;
		// ===== 07–09 · MG4 · như lần 2 (thẻ sáng / tối / mây) + bảng Higgsfield vẽ lại CHỈ 1 model =====
		var M4 = [["SF3v4_07_MG4_seedance", 0, "Seedance 2.5", ["1080p", "4–30 s"], ["giữ mặt tốt qua nhiều cảnh", "gen được tới 30 giây"], B, 1.0, "sang", "phai", 1.5, 186],
			["SF3v4_08_MG4_omni", 2, "Gemini Omni Flash 1.2", ["4K", "3–15 s"], ["thoại tiếng Việt cực tốt", "nghe rất là thật"], A, 2.0, "toi", "trai", 1.5, 260],
			["SF3v4_09_MG4_kling", 1, "Kling 4.0", ["1080p", "3–30 s"], ["chuyển động mạnh", "hợp test nhiều bản"], B, 3.0, "may", "trai", 1.5, 230]];
		for (var m = 0; m < 3; m++) {
			var q = M4[m]; c = sf(q[0]); bgIvory(c); addPattern(c);
			blob("quang bang", 540, 560, 860, 360, GR, 14, 120);
			var hp = add(C, hfSingle(q[1], q[2]), "bang chon model (ve lai, 1 model)"); pos(hp, 540, 560); sc(hp, 115); shUI(hp, 1.4);
			var dark = q[7] == "toi", tc = dark ? WH : INK, clipX = q[8] == "phai" ? 800 : 280, txX = q[8] == "phai" ? 130 : (q[7] == "may" ? 495 : 480);
			if (q[7] == "may") { var sk = add(C, T4i, "the may · troi"); sk.audioEnabled = false; sc(sk, 70); pos(sk, 540, 1250); sk.startTime = -5; var skm = rectL(C, "the may matte", { w: 960, h: 740, r: 52, fill: "#FFFFFF", px: 540, py: 1250 }); sk.setTrackMatte(skm, TrackMatteType.ALPHA); skm.enabled = false; shUI(rectL(C, "the may bong", { w: 960, h: 740, r: 52, fill: "#9EC3E6", px: 540, py: 1250 })).moveAfter(sk); gcard("the may kinh", 540, 620, 40, 722, 1250); }
			else card("the model", 960, 740, 52, 540, 1250, dark ? DK : "#FFFFFF", { stroke: dark ? "#FFFFFF" : "#07211F", sop: dark ? 8 : 9 });
			vclip("v4 clip mau " + m, q[5], 340, 620, 30, clipX, 1250, q[6], { zoom: q[9], dy: q[10] }); uiT("nhan clip " + m, "clip mẫu (thay sau)", 22, FM, dark ? "#8FA3A0" : GREY, clipX, 1592, "c");
			uiT("ten model", q[2], q[2].length > 14 ? 42 : 66, FB, tc, txX, 1000);
			var px = txX; for (i = 0; i < q[3].length; i++) { var cp = chipAt("chip " + i, q[3][i], px, 1066, dark ? "#23292B" : "#E6EEEB", dark ? "#B9C8C3" : GREY, 28); px += cp.w + 12; }
			for (i = 0; i < q[4].length; i++) bullet("y " + i, q[4][i], txX, 1170 + i * 80, "v", tc, 34);
			if (m == 0) { rectL(C, "thoi luong nen", { w: 400, h: 20, r: 10, fill: "#DCE6E2", x: 200, px: txX, py: 1400 }); rectL(C, "thoi luong", { w: 400, h: 20, r: 10, fill: GR, x: 200, px: txX, py: 1400 }); uiT("nhan 30s", "30 giây", 30, FS, GRD, txX + 400, 1446, "r"); }
			if (m == 1) { for (i = 0; i < 18; i++) { var hh = 20 + Math.abs(Math.sin(i * 1.7)) * 80; rectL(C, "song " + i, { w: 12, h: hh, r: 6, fill: GR, px: txX + 10 + i * 24, py: 1420 }); } }
			if (m == 2) sticker("st gia mem", "giá mềm hơn", 820, 1500, GR, INK, 34, -7);
			list.push(c);
		}
		// ===== 10 · MG5 · logo AIMM to + thẻ hồ sơ (giữ lần 3) =====
		c = sf("SF3v4_10_MG5_ho-so"); bgSky(c, T4i, 8);
		blob("quang sau logo", 540, 420, 1000, 520, "#FFFFFF", 30, 140);
		var lg = add(C, LOGO, "logo AIMM (to)"); sc(lg, 940 / LOGO.width * 100); pos(lg, 540, 430); fx(lg, "ADBE Tint", { "Map White To": hex("#FFFFFF"), "Map Black To": hex("#FFFFFF") });
		fx(lg, "ADBE Glo2", { "Glow Threshold": 50, "Glow Radius": 46, "Glow Intensity": 0.7, "Composite Original": 1 }); shT(lg);
		card("the ho so", 880, 760, 56, 540, 1290, "#FFFFFF", { op: 95 });
		var hpc = newComp("SF3v4 avatar", 260, 260, 30, FOLD); var hl2 = add(hpc, HIEU, "anh"); sc(hl2, 260 / Math.min(HIEU.width, HIEU.height) * 100 * 1.25); pos(hl2, 130, 150); var hmk = ellL(hpc, "matte", { w: 260, fill: "#FFFFFF", px: 130, py: 130 }); hl2.setTrackMatte(hmk, TrackMatteType.ALPHA); hmk.enabled = false;
		shUI(ellL(C, "vien anh", { w: 280, fill: "#FFFFFF", px: 540, py: 920 })); add(C, hpc, "anh hieu tron"); pos(C.layer(1), 540, 920);
		uiT("ten hieu", "anh Hiếu", 60, FX, INK, 540, 1126, "c"); uiT("ten khoa", "AI Media Mastery", 34, FM, GREY, 540, 1176, "c");
		var CK = ["đánh giá được output", "biết sai ở đâu", "sửa đúng chỗ"]; for (i = 0; i < 3; i++) { rectL(C, "hang " + i, { w: 760, h: 90, r: 45, fill: "#EEF4F2", px: 540, py: 1268 + i * 106 }); bullet("ck " + i, CK[i], 190, 1282 + i * 106, "v", INK, 38); }
		shT(logoL("logo MagentX", "Logo-56_trim.png", 540, 1770, 320, 0));
		list.push(c);
		app.project.save();
		for (i = 0; i < list.length; i++) { list[i].resolutionFactor = [1, 1]; list[i].saveFrameToPng((shotT[list[i].name] || 0) + 0.001, new File(OUT + list[i].name + ".png")); }
		log("ok " + list.length + " styleframe v4");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("p3sf4");
})();
