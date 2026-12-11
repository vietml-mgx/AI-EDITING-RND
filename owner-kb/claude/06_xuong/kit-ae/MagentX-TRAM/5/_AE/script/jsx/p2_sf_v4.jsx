// TRAM 5 · PHASE 2 · THẺ LAYOUT LẦN 4 (15/11 ~22h15) — theo góp ý Việt sau lần 3:
//  MG1b/1c: gradient mint mờ NGAY TRÊN NỀN ĐEN của UI (UI full màn, không cửa sổ nổi)
//  MG2: chọn phương án B (app thuốc) nhưng ÍT CHỮ, chữ trên UI khớp lời: "mượn đơn thuốc của người khác" → "ảnh input khác, nhân vật khác, uống sao mà khỏi được"
//  MG3a+3b: thêm phương án để chọn (A = không gian chung lần 3 · B ống ngắm máy quay · C sơ đồ prompt → ekip · D phim trường thu nhỏ 3D)
//  MG4: 3 phương án mới (1 thanh trượt so sánh · 2 hai điện thoại · 3 chia đôi trên/dưới)
//  MG5: nền trời mây full khung, anh Hiếu cắt nền (sẽ rig cử động: thân thở, đầu + mắt đung đưa nhẹ)
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5.jsx");
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5_ui.jsx");
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/xpoly.jsx");
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5_sf.jsx");
(function () {
	try {
		var pf = new File(R5 + "_AE/TRAM5.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; W = 1080; H = 1920; var FOLD = "11_SF P2 MG lan 4", OUT = "C:/Users/ceomg/viet-work/tram5/sf_p2v4/"; new Folder(OUT).create();
		var SF = [], i, k;
		var old = [], pre = [];
		for (i = app.project.numItems; i >= 1; i--) { var it0 = app.project.item(i); if (it0 instanceof CompItem && /^SF9_/.test(it0.name)) old.push(it0); }
		for (i = 0; i < old.length; i++) { for (k = 1; k <= old[i].numLayers; k++) { var s0 = old[i].layer(k).source; if (s0 && s0 instanceof CompItem && /^THE /.test(s0.name)) pre.push(s0); } }
		for (i = 0; i < old.length; i++) { try { old[i].remove(); } catch (e0) { } }
		for (i = 0; i < pre.length; i++) { try { if (pre[i].usedIn.length == 0) pre[i].remove(); } catch (e1) { } }
		var OUTD = findItem("OUTPUT DEP.mp4"), AIN = imp(R5 + "ANH INPUT.png", "ANH INPUT.png");
		var SKY2 = imp("G:/Duc Viet/MagentX/TEST ANIMATION/1411/AIMM_HOI-THAM/02_PROJECT-AE/footage/troi/T2_cumulus-bank_32985126_2560.mp4", "T2_cumulus-bank_32985126_2560.mp4");
		var HCUT = imp(R5 + "_AE/hieu/hieu_cutout.png", "hieu_cutout.png");
		function sf(id, dur, shots) { C = newComp("SF9_" + id, W, H, dur || 30, FOLD); SF.push([C, id, shots || [[0, ""]]]); return C; }
		function capS(nm, a, b, red) { smallI(nm + " nho", a, 540, 1590, red === "w" ? WH : INK); markerT(nm + " to", b, red === true ? 112 : 104, FB, red === true ? WH : INK, red === true ? RD : GR, 540, 1680); }

		// ===== MG1b · UI Higgsfield full màn, nền đen + gradient mint mờ =====
		sf("MG1b_higgsfield"); bgHfMint("M1b");
		hfTabs(130); hfModelCard(OUTD, 0.6, 360);
		rr("HF upload", 960, 220, 26, 540, 680, "#121416", { stroke: HF_LINE, sw: 3, fillOp: 80 }); rr("HF upload icon", 76, 76, 20, 540, 632, "#24272A"); var ua = shp(C, "HF upload mui ten"); addPath(ua, [[0, 16], [0, -16]], { closed: false, stroke: WH, sw: 5, cap: 1, name: "a" }); addPath(ua, [[-12, -4], [0, -16], [12, -4]], { closed: false, stroke: WH, sw: 5, cap: 1, join: 1, name: "b" }); pos(ua, 540, 632);
		tx("HF upload chu", "Upload media", 32, FB, WH, 540, 720, "c", -10); tx("HF upload phu", "Image, Video or Audio", 24, FS, HF_GREY, 540, 756, "c", -5);
		rr("HF prompt hop", 960, 470, 26, 540, 1065, HF_PANEL, { fillOp: 88 }); tx("HF prompt nhan", "Prompt", 34, FB, WH, 92, 880, "l", -10);
		var PRL = ["beautiful asian girl, cinematic, ultra realistic,", "8k, masterpiece, best quality, golden hour,", "bokeh, film grain, trending on artstation,", "award winning, highly detailed, sharp focus,", "4k uhd, dramatic lighting, epic composition"];
		for (i = 0; i < PRL.length; i++) { var sel = rr("HF chon " + i, 880, 46, 6, 540, 952 + i * 52, "#2F6BFF"); op(sel, 30); tx("HF prompt dong " + i, PRL[i], 30, FS, "#E8EAEC", 96, 966 + i * 52, "l", -12); }
		rr("HF chip elements", 190, 56, 16, 200, 1240, "#24272A"); tx("HF chip elements chu", "@ Elements", 26, FS, WH, 200, 1249, "c", -5); rr("HF chip on", 110, 56, 16, 360, 1240, "#24272A"); tx("HF chip on chu", "On", 26, FS, WH, 360, 1249, "c", -5);
		toastS("HF toast", "đã dán prompt", 760, 840);
		hfTile("HF o model", "Model", "Seedance 2.5", 212, 1385, 304); hfTile("HF o thoi luong", "Duration", "5s", 540, 1385, 304); hfTile("HF o chat luong", "Quality", "720p", 868, 1385, 304);
		hfGenerate(1560, "36"); var cur = cursorS(C, "HF con tro"); pos(cur, 640, 1580);

		// ===== MG1c · History full màn, nền đen + gradient mint mờ =====
		sf("MG1c_history"); bgHfMint("M1c");
		rr("HF history chip", 190, 64, 18, 150, 130, HF_PANEL); tx("HF history chu", "History", 30, FB, WH, 150, 141, "c", -5); tx("HF how", "How it works", 28, FS, HF_GREY, 270, 141, "l", -5);
		rr("HF credit nen", 230, 70, 35, 900, 130, HF_PANEL); star4("HF credit sao", 830, 130, 15, HF_LIME); tx("HF credit so", "4", 40, FB, HF_LIME, 858, 145, "l", 0); tx("HF credit phu", "còn lại", 24, FS, HF_GREY, 900, 141, "l", -5);
		vclipK("M1c goc", OUTD, 980, 520, 28, 540, 520, 4.6, { dy: 180 }); markerT("M1c nhan goc", "video gốc", 32, FB, INK, GR, 175, 300, { trk: -10, rad: 26 }); badgeS("M1c dau goc", 990, 300, 60, "v");
		tx("M1c ghim", "đã ghim để so", 24, FS, HF_GREY, 540, 830, "c", -5);
		var GV = [[22, 2.5, 1.0, 1], [0, 6, 3.0, 1.6], [30, 0, 0.3, 1], [12, 3, 5.4, 1.3], [0, 0, 2.2, 2.2], [0, 0, 0, 1]];
		for (i = 0; i < 6; i++) { var gx = 212 + (i % 3) * 328, gy = 1110 + Math.floor(i / 3) * 440; var tl = vclipK("M1c gen " + i, OUTD, 304, 410, 22, gx, gy, GV[i][2], { mosaic: GV[i][0], blur: GV[i][1], zoom: GV[i][3] });
			if (i == 4) fx(tl, "ADBE Tint", { "Amount to Tint": 70 });
			var pc = rr("M1c preview " + i, 190, 44, 14, gx - 50, gy - 168, "#000000"); op(pc, 55); tx("M1c preview chu " + i, "Preview · 480p", 20, FS, WH, gx - 50, gy - 161, "c", -5);
			if (i < 5) markerT("M1c khong giong " + i, "không giống", 24, FB, WH, RD, gx, gy + 172, { trk: -5, rad: 18 }); else { var dk = rr("M1c dang gen toi", 304, 410, 22, gx, gy, "#000000"); op(dk, 60); spinner("M1c dang gen", gx, gy, 90); tx("M1c dang gen chu", "đang gen…", 26, FS, WH, gx, gy + 90, "c", -5); } }

		// ===== MG2 · B app thuốc, ÍT CHỮ, chữ khớp lời =====
		function appB(pfx, step) {
			bgIvory(pfx); var oy = 110;   /* dời cả cụm xuống cho cân khung */
			tx(pfx + " tieu de", "Đơn thuốc", 104, FB, INK, 86, 520 + oy, "l", -40);
			var cardH = step == 2 ? 480 : 300, cardY = 600 + oy + cardH / 2, c1 = rr(pfx + " the", 920, cardH, 50, 540, cardY, "#FFFFFF"); shadowOn(c1, 0.18, 16, 80);
			ellL(C, pfx + " icon nen", { w: 150, fill: "#DDFBF0", px: 200, py: 700 + oy }); capsule2(pfx + " icon vien", 200, 700 + oy, 130, 52, -35, GR, "#FFFFFF");
			tx(pfx + " ten", "Prompt đi xin", 66, FB, INK, 310, 698 + oy, "l", -25);
			var ct = tx(pfx + " chip", "của người khác", 38, FB, RD, 0, 0, "l", -10), rc = rect(ct), cw = rc.w + 56; rr(pfx + " chip nen", cw, 70, 35, 310 + cw / 2, 785 + oy, "#FDE3E8"); centerAt(ct, 310 + cw / 2, 785 + oy); ct.moveToBeginning();
			if (step == 2) { rr(pfx + " ke", 840, 2, 0, 540, 860 + oy, "#E6EBE9");
				var RW = [["ảnh input", 930 + oy], ["nhân vật", 1020 + oy]];
				for (var r = 0; r < 2; r++) { tx(pfx + " dong " + r, RW[r][0], 46, FS, INK, 120, RW[r][1] + 16, "l", -15); var pk = markerT(pfx + " khac " + r, "khác", 36, FB, WH, RD, 880, RW[r][1], { trk: -5, rad: 30, px: 26, py: 10 }); } }
		}
		sf("MG2_B1_app-thuoc"); appB("B1", 1);
		sf("MG2_B2_app-thuoc"); appB("B2", 2);
		var dm = rr("B2 toi nen", 1080, 1920, 0, 540, 960, "#06191A"); op(dm, 34);
		var shb = rr("B2 sheet", 1080, 640, 56, 540, 1680, "#FFFFFF"); shadowOn(shb, 0.25, 0, 90); shb.comment = "SH9"; rr("B2 sheet gach", 90, 10, 5, 540, 1392, "#D5DAD8");
		ellL(C, "B2 icon do", { w: 96, fill: RD, px: 540, py: 1475 }); var ex = tx("B2 icon do chu", "!", 66, FB, WH, 0, 0, "c", 0); centerAt(ex, 540, 1475);
		tx("B2 hoi nho", "uống sao mà", 40, FS, GREY, 540, 1580, "c", -10); tx("B2 hoi to", "khỏi được?", 84, FB, INK, 540, 1672, "c", -30);
		rr("B2 nut", 900, 110, 55, 540, 1790, GR); tx("B2 nut chu", "Tự kê đơn", 40, FB, INK, 540, 1804, "c", -10);

		// ===== MG3 · PHƯƠNG ÁN B · ỐNG NGẮM MÁY QUAY (HUD lên footage, từng lớp hiện theo lời) =====
		function viewfinder(pfx, step) {
			coverVideo(pfx + " video", OUTD, 4.6); softShade(pfx + " bong tren", 110, 340, 38); softShade(pfx + " bong duoi", 1800, 420, 42);
			var bk = brackets(pfx + " khung ngam", 540, 960, 960, 1720, 70, 5, "#FFFFFF"); op(bk, 85);
			ellL(C, pfx + " rec cham", { w: 22, fill: RD, px: 96, py: 130 }); tx(pfx + " rec", "REC", 30, FB, WH, 120, 141, "l", 20); tx(pfx + " tc", "00:00:27:14", 30, FS, WH, 984, 141, "r", 10);
			var sp = tx(pfx + " thong so", "4K · 24 fps · 50 mm · f/1.8", 26, FS, WH, 540, 1840, "c", 10); op(sp, 80);
			if (step == 1) { markerT(pfx + " brief", "PROMPT = brief cho ekip quay", 36, FB, INK, GR, 540, 280, { trk: -10, rad: 30 }); capS(pfx + " cap", "prompt viết như", "brief ekip quay", "w"); }
			else {
				for (var g = 1; g < 3; g++) { var v1 = rr(pfx + " luoi doc " + g, 2, 1920, 0, g * 360, 960, "#FFFFFF"); op(v1, 30); var h1 = rr(pfx + " luoi ngang " + g, 1080, 2, 0, 540, g * 640, "#FFFFFF"); op(h1, 30); }
				brackets(pfx + " khung mat", 540, 905, 470, 560, 54, 7, GR);
				var sun = ellL(C, pfx + " nguon sang", { w: 96, fill: "#FFE7A6", px: 140, py: 420 }); fx(sun, "ADBE Glo2", { "Glow Threshold": 20, "Glow Radius": 80, "Glow Intensity": 1.6, "Composite Original": 1 });
				var ar = shp(C, pfx + " huong sang"); addPath(ar, [[0, 0], [150, 150]], { closed: false, stroke: "#FFE7A6", sw: 7, cap: 1, name: "than" }); addPath(ar, [[118, 142], [150, 150], [142, 118]], { closed: false, stroke: "#FFE7A6", sw: 7, cap: 1, join: 1, name: "dau" }); pos(ar, 190, 470);
				markerT(pfx + " tag sang", "ÁNH SÁNG · đánh từ phía nào", 30, FB, INK, AMBER_L, 330, 300, { trk: -5, rad: 24 });
				markerT(pfx + " tag may", "QUAY PHIM · đặt máy ở đâu", 30, FB, WH, "#0C0F10", 720, 1340, { trk: -5, rad: 24 });
				markerT(pfx + " tag dien", "DIỄN VIÊN · diễn gì", 30, FB, INK, GR, 430, 1232, { trk: -5, rad: 24 });
			}
		}
		sf("MG3_B1_ong-ngam"); viewfinder("VB1", 1);
		sf("MG3_B2_ong-ngam"); viewfinder("VB2", 2);

		// ===== MG3 · PHƯƠNG ÁN C · SƠ ĐỒ: 1 prompt → chia việc cho 3 vai trong ekip (SaaS flow) =====
		var ROLE = [["DIỄN VIÊN", "ngẩng lên, cười nhẹ", "diễn gì", GR, "nguoi"], ["QUAY PHIM", "50 mm, ngang mắt", "đặt máy ở đâu", "#BFD9FF", "may"], ["ÁNH SÁNG", "nắng chiều từ trái", "đánh từ phía nào", AMBER_L, "sang"]];
		function routing(pfx, step) {
			bgIvory(pfx);
			var cd = rr(pfx + " the prompt", 900, 430, 44, 540, 560, "#FFFFFF"); shadowOn(cd, 0.18, 18, 90);
			tx(pfx + " nhan", "PROMPT", 24, FB, GREY, 130, 410, "l", 60); markerT(pfx + " brief", "brief cho ekip quay", 28, FB, INK, GR, 800, 402, { trk: -5, rad: 22 });
			for (var r = 0; r < 3; r++) { var y = 500 + r * 92, t = tx(pfx + " tag chu " + r, ROLE[r][0], 24, FB, INK, 0, 0, "l", 30), rt = rect(t), w = rt.w + 36;
				rr(pfx + " tag " + r, w, 50, 25, 130 + w / 2, y, ROLE[r][3]); centerAt(t, 130 + w / 2, y); t.moveToBeginning();
				tx(pfx + " gia tri " + r, ROLE[r][1], 36, FS, INK, 130 + w + 22, y + 13, "l", -12); }
			if (step == 1) { capS(pfx + " cap", "prompt viết như", "brief ekip quay"); return; }
			var NX = [200, 540, 880];
			for (r = 0; r < 3; r++) {
				var ln = shp(C, pfx + " day " + r); addPath(ln, [[540 + (r - 1) * 120, 780], [NX[r], 1020]], { closed: false, stroke: r == 2 ? "#E0A800" : "#9AA5A2", sw: r == 2 ? 6 : 4, cap: 1, tout: [[0, 120], [0, 0]], tin: [[0, 0], [0, -120]], name: "d" }); pos(ln, 0, 0);
				var nd = ellL(C, pfx + " nut " + r, { w: 200, fill: r == 2 ? AMBER_L : "#FFFFFF", px: NX[r], py: 1130 }); shadowOn(nd, 0.18, 14, 60);
				var rg = ellL(C, pfx + " nut vien " + r, { w: 200, stroke: ROLE[r][3], sw: 6, px: NX[r], py: 1130 });
				if (r == 0) icoPerson(pfx + " ico " + r, NX[r], 1135, 120, INK); else if (r == 1) icoCamera(pfx + " ico " + r, NX[r], 1135, 120, INK, ROLE[1][3]); else icoLight(pfx + " ico " + r, NX[r], 1140, 120, INK);
				if (r == 2) fx(nd, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 50, "Glow Intensity": 0.8, "Composite Original": 1 });
				tx(pfx + " vai " + r, ROLE[r][0], 30, FB, INK, NX[r], 1300, "c", 30); tx(pfx + " viec " + r, ROLE[r][2], 34, FS, r == 2 ? INK : GREY, NX[r], 1350, "c", -10);
			}
		}
		sf("MG3_C1_so-do"); routing("SC1", 1);
		sf("MG3_C2_so-do"); routing("SC2", 2);

		// ===== MG3 · PHƯƠNG ÁN D · PHIM TRƯỜNG THU NHỎ 3D (sàn + diễn viên đứng trên dấu X + máy quay + đèn, camera 3D nhìn chéo xuống) =====
		sf("MG3_D_phim-truong", 60, [[0, "_1"], [30, "_2"]]); bgIvory("D");
		function to3(l, p, rx) { l.threeDLayer = true; T(l).property("ADBE Position").setValue(p); if (rx) T(l).property("ADBE Rotate X").setValue(rx); return l; }
		var FY = 1150;   // mặt sàn
		var flo2 = rr("D san day", 1040, 1040, 80, 0, 0, "#D3DCD9"); to3(flo2, [540, FY + 26, 620], 90);
		var flo = rr("D san", 1040, 1040, 80, 0, 0, "#FFFFFF"); to3(flo, [540, FY, 620], 90);
		var xm = xMark("D dau X", 0, 0, 120, GR); to3(xm, [540, FY - 2, 760], 90);
		// diễn viên (người giấy đứng)
		var act = shp(C, "D dien vien"); addEll(act, { w: 110, fill: INK, y: -250, name: "dau" }); addRect(act, { w: 170, h: 300, r: 70, fill: INK, y: -60, name: "than" }); pos(act, 0, 0); to3(act, [540, FY - 95, 760]);
		// máy quay trên chân
		var cam1 = shp(C, "D may quay"); addRect(cam1, { w: 190, h: 120, r: 22, fill: "#16191A", y: -300, name: "than" }); addEll(cam1, { w: 74, fill: "#BFD9FF", x: 110, y: -300, name: "kinh" }); addRect(cam1, { w: 50, h: 70, r: 10, fill: "#16191A", x: 118, y: -300, name: "ong" });
		addPath(cam1, [[0, -240], [-90, 0]], { closed: false, stroke: "#16191A", sw: 10, cap: 1, name: "chan 1" }); addPath(cam1, [[0, -240], [90, 0]], { closed: false, stroke: "#16191A", sw: 10, cap: 1, name: "chan 2" }); addPath(cam1, [[0, -240], [0, 0]], { closed: false, stroke: "#16191A", sw: 10, cap: 1, name: "chan 3" });
		try { var RG1 = cam1.property("ADBE Root Vectors Group"); RG1.property("ong").moveTo(RG1.numProperties); } catch (e3) { }
		pos(cam1, 0, 0); to3(cam1, [250, FY, 470]);
		// đèn: chân + hộp đèn + chùm sáng
		var lgt = shp(C, "D den"); addRect(lgt, { w: 170, h: 130, r: 22, fill: AMBER_L, y: -400, name: "hop" }); addPath(lgt, [[0, -340], [0, 0]], { closed: false, stroke: "#16191A", sw: 9, cap: 1, name: "chan" }); addPath(lgt, [[-70, 0], [70, 0]], { closed: false, stroke: "#16191A", sw: 9, cap: 1, name: "de" }); pos(lgt, 0, 0); to3(lgt, [860, FY, 520]);
		var beam = shp(C, "D chum sang"); addPath(beam, [[0, -60], [0, 60], [-330, 260], [-330, -40]], { closed: true, fill: "#FFE7A6", name: "chum" }); pos(beam, 0, 0); op(beam, 45); blur(beam, 18); to3(beam, [780, FY - 400, 820]);
		// thẻ brief bay lơ lửng trên phim trường
		var BL = [], bc = rr("D brief nen", 640, 300, 36, 540, 380, "#FFFFFF"); shadowOn(bc, 0.2, 18, 80); BL.push(bc);
		BL.push(tx("D brief nhan", "PROMPT", 22, FB, GREY, 260, 285, "l", 60)); var bb = markerT("D brief tieu de", "= brief cho ekip quay", 30, FB, INK, GR, 690, 278, { trk: -5, rad: 22 }); BL.push(bb.box, bb.t);
		for (i = 0; i < 3; i++) { var dd = ellL(C, "D brief cham " + i, { w: 22, fill: ROLE[i][3], px: 272, py: 350 + i * 56 }); BL.push(dd, tx("D brief dong " + i, ROLE[i][0] + "  ·  " + ROLE[i][1], 28, FS, INK, 300, 360 + i * 56, "l", -10)); }
		make3DGroup("D brief", BL, 540, 380, [540, 380, 900], 0, 0, 0);
		// nhãn vai (bảng nổi trên đầu từng thứ)
		var LB = [["DIỄN VIÊN · diễn gì", 540, FY - 470, 760, GR, INK], ["QUAY PHIM · đặt máy ở đâu", 330, FY - 640, 470, "#16191A", WH], ["ÁNH SÁNG · đánh từ phía nào", 740, FY - 600, 520, AMBER_L, INK]];
		for (i = 0; i < 3; i++) { var lm = markerT("D nhan " + i, LB[i][0], 30, FB, LB[i][5], LB[i][4], LB[i][1], LB[i][2], { trk: -5, rad: 24 }); make3DGroup("D nhan " + i, [lm.box, lm.t], LB[i][1], LB[i][2], [LB[i][1], LB[i][2], LB[i][3]], 0, 0, 0); }
		var camD = cam3("D cam", [540, 260, -1500], [540, 900, 620], 2300), cod = camD.property("ADBE Camera Options Group");
		cod.property("ADBE Camera Depth of Field").setValue(1); cod.property("ADBE Camera Aperture").setValue(260); cod.property("ADBE Camera Blur Level").setValue(100);
		K(T(camD).property("ADBE Position"), [[0, [540, 260, -1500], "h"], [30, [600, 440, -1150], "h"]]);
		K(T(camD).property("ADBE Anchor Point"), [[0, [540, 900, 620], "h"], [30, [540, 840, 620], "h"]]);
		K(cod.property("ADBE Camera Focus Distance"), [[0, 2300, "h"], [30, 1750, "h"]]);
		var dA1 = smallI("D cap nho", "prompt viết như", 540, 1620), dA2 = markerT("D cap to", "brief ekip quay", 104, FB, INK, GR, 540, 1712); span(dA1, 0, 30); span(dA2.t, 0, 30); span(dA2.box, 0, 30);

		// ===== MG4 · PHƯƠNG ÁN 1 · THANH TRƯỢT SO SÁNH (trước / sau) =====
		var ainH = function (w) { return Math.round(w * AIN.height / AIN.width); };
		sf("MG4_1_thanh-truot"); bgIvory("M41");
		var a1 = imgCard("M41 input", AIN, 560, ainH(560), 18, 540, 230); shadowOn(a1, 0.2, 14, 60); markerT("M41 chip", "cùng 1 ảnh input", 30, FB, WH, INK, 540, 230 + ainH(560) / 2 + 44, { trk: -10, rad: 28 });
		var gd = vclipK("M41 tot", OUTD, 900, 1260, 44, 540, 1150, 4.6); shadowOn(gd, 0.25, 22, 90);
		var bd1 = vclipK("M41 xau", OUTD, 900, 1260, 44, 540, 1150, 4.6, { mosaic: 28, blur: 3 }); var mh = rr("M41 nua trai", 450, 1260, 0, 315, 1150, "#FFFFFF"); bd1.moveBefore(mh); bd1.setTrackMatte(mh, TrackMatteType.ALPHA); mh.enabled = false;
		rr("M41 vach", 6, 1260, 0, 540, 1150, "#FFFFFF"); var hd = ellL(C, "M41 nut keo", { w: 100, fill: "#FFFFFF", px: 540, py: 1150 }); shadowOn(hd, 0.3, 8, 30);
		var tri = shp(C, "M41 mui"); addPath(tri, [[-14, -14], [-30, 0], [-14, 14]], { closed: true, fill: INK, name: "trai" }); addPath(tri, [[14, -14], [30, 0], [14, 14]], { closed: true, fill: INK, name: "phai" }); pos(tri, 540, 1150);
		markerT("M41 nhan xau", "prompt đi xin", 34, FB, WH, RD, 270, 590, { trk: -10, rad: 28 }); markerT("M41 nhan tot", "prompt phân tầng", 34, FB, INK, GR, 800, 590, { trk: -10, rad: 28 });

		// ===== MG4 · PHƯƠNG ÁN 2 · HAI ĐIỆN THOẠI =====
		sf("MG4_2-dien-thoai"); bgIvory("M42");
		var a2 = imgCard("M42 input", AIN, 560, ainH(560), 18, 540, 230); shadowOn(a2, 0.2, 14, 60); markerT("M42 chip", "cùng 1 ảnh input", 30, FB, WH, INK, 540, 230 + ainH(560) / 2 + 44, { trk: -10, rad: 28 });
		var ln2 = shp(C, "M42 nhanh"); addPath(ln2, [[540, 470], [540, 500], [290, 520], [290, 560]], { closed: false, stroke: INK, sw: 4, cap: 1, join: 1, name: "a" }); addPath(ln2, [[540, 500], [790, 520], [790, 560]], { closed: false, stroke: INK, sw: 4, cap: 1, join: 1, name: "b" }); pos(ln2, 0, 0);
		phone("M42 xin", OUTD, 4.6, 290, 1040, 440, 900, { mosaic: 28, blur: 3 }); phone("M42 tang", OUTD, 4.6, 790, 1040, 440, 900);
		markerT("M42 nhan xau", "prompt đi xin", 40, FB, WH, RD, 290, 1565, { trk: -10, rad: 32 }); markerT("M42 nhan tot", "prompt phân tầng", 40, FB, INK, GR, 790, 1565, { trk: -10, rad: 32 });

		// ===== MG4 · PHƯƠNG ÁN 3 · CHIA ĐÔI TRÊN / DƯỚI FULL KHUNG, ảnh input nằm giữa đường chia =====
		sf("MG4_3_chia-doi");
		vclipK("M43 xau", OUTD, 1080, 960, 0, 540, 480, 4.6, { mosaic: 32, blur: 3 }); vclipK("M43 tot", OUTD, 1080, 960, 0, 540, 1440, 4.6);
		rr("M43 vach", 1080, 8, 0, 540, 960, "#FFFFFF");
		markerT("M43 nhan xau", "prompt đi xin", 44, FB, WH, RD, 250, 130, { trk: -10, rad: 34 }); markerT("M43 nhan tot", "prompt phân tầng", 44, FB, INK, GR, 300, 1800, { trk: -10, rad: 34 });
		var a3 = imgCard("M43 input", AIN, 520, ainH(520), 20, 540, 960); var a3b = rr("M43 input vien", 536, ainH(520) + 16, 26, 540, 960, "#FFFFFF"); a3b.moveAfter(a3); shadowOn(a3b, 0.35, 16, 70);
		markerT("M43 chip", "cùng 1 ảnh input", 30, FB, WH, INK, 540, 960 + ainH(520) / 2 + 52, { trk: -10, rad: 28 });

		// ===== MG5 · NỀN TRỜI FULL, anh Hiếu cắt nền (rig cử động khi animate), 14 thẻ tầng xoắn quanh đầu =====
		sf("MG5_troi-Hieu"); bgSky("M5", SKY2, 8);
		var HK = 0.95, HX = 540 - (620 - HCUT.width / 2) * HK, HY = 1060 - (280 - HCUT.height / 2) * HK;
		var TT = ["SCENE", "REFERENCES", "LOCATION", "BLOCKING", "FORMAT", "OPTICS", "CAMERA", "TIMING", "ACTING", "PHYSICS", "LIGHTING", "AUDIO", "STYLE", "QUALITY"];
		function layerCard(i, x, y, kk, o) {
			var nm = "M5 the " + (i + 2), bg = rr(nm + " nen", 330, 96, 30, 0, 0, "#FFFFFF", { fillOp: 90 }); shadowOn(bg, 0.2, 10, 40);
			var dot = ellL(C, nm + " so nen", { w: 62, fill: i == 0 ? GR : INK, px: -117, py: 0 }); var nt = T4(nm + " so", (i + 2 < 10 ? "0" : "") + (i + 2), 26, FB, i == 0 ? INK : GR, 0, 0, "c", 0); centerAt(nt, -117, 0);
			var tt = T4(nm + " ten", TT[i], 30, FB, INK, -67, 11, "l", 20); blur(tt, 9);
			var ch = [bg, dot, nt, tt], n = grpN(nm, ch, x, y, 0, kk * 100); for (var c9 = 0; c9 < ch.length; c9++) op(ch[c9], o); return n;
		}
		var HC = [], FRONT = [];
		for (i = 0; i < 14; i++) { var th = (200 + i * 52) * Math.PI / 180, sn = Math.sin(th), cxp = 540 + 370 * Math.cos(th), cyp = 1120 - i * 58 + 26 * sn, kk = 0.8 + 0.2 * sn; if (sn < 0) HC.push([i, cxp, cyp, kk, 72]); else FRONT.push([i, cxp, cyp, kk, 100]); }
		for (i = 0; i < HC.length; i++) layerCard(HC[i][0], HC[i][1], HC[i][2], HC[i][3], HC[i][4]);
		var hc = add(C, HCUT, "M5 Hieu cat nen"); sc(hc, HK * 100); pos(hc, HX, HY);
		for (i = 0; i < FRONT.length; i++) layerCard(FRONT[i][0], FRONT[i][1], FRONT[i][2], FRONT[i][3], FRONT[i][4]);
		var c5 = smallI("M5 nho", "bộ prompt của anh Hiếu", 540, 1650, WH); fx(c5, "ADBE Drop Shadow", { "Opacity": 0.4 * 255, "Distance": 4, "Softness": 20, "Shadow Color": hex("#000000"), "Direction": 180 });
		markerT("M5 to", "14 tầng", 130, FB, INK, GR, 540, 1770);

		for (k = 0; k < SF.length; k++) { C = SF[k][0]; shadowsV4(C); for (var q2 = 0; q2 < SF[k][2].length; q2++) C.saveFrameToPng(F(SF[k][2][q2][0]) + 0.001, new File(OUT + "SF9_" + SF[k][1] + SF[k][2][q2][1] + ".png")); }
		app.project.save(); log("SF P2 lan 4: " + SF.length + " comp → " + OUT);
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("sfp2v4");
})();
