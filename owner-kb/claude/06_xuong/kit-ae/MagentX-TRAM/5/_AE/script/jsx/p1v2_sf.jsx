// TRAM 5 · PHASE 1 · LẦN 2 — THẺ LAYOUT (styleframe) cho Việt duyệt trước khi animate. Mỗi cụm chữ 1 comp SF5_xx (1 frame tại mốc GOC).
// Việt QC lần 1: "tạm ổn nhưng chưa ấn tượng" → hook bùng nổ (bão comment + PROMPT sau đầu), giây 3 bỏ UI trên đầu + logo AIMM động ở chỗ chữ,
// chữ chỉ Bricolage + marker màu, UI vẽ lại theo style tài liệu 14 tầng (chi tiết làm mờ), giây 43 nền sau Trâm tách 2 output (clean kiểu Apple),
// polaroid lớp học từ TikTok Trâm ep13/ep20.
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5.jsx");
(function () {
	try {
		var pf = new File(R5 + "_AE/TRAM5.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; W = 1080; H = 1920; var FOLD = "8_SF P1 lan 2", OUT = "C:/Users/ceomg/viet-work/tram5/sf2/"; new Folder(OUT).create();
		var G = findItem("GOC"), OUTD = findItem("OUTPUT DEP.mp4");
		var E13 = imp(R5 + "_AE/tiktok/tiktok_ep13_7683554587982286087_HD.mp4", "tiktok_ep13_7683554587982286087_HD.mp4");
		var E20 = imp(R5 + "_AE/tiktok/tiktok_ep20_7700966870710635777_SD.mp4", "tiktok_ep20_7700966870710635777_SD.mp4");
		var LOGOK = imp(R5 + "_AE/logo/AIMM_intro_khung-cuoi.png", "AIMM_intro_khung-cuoi.png");
		var AH = seqImport("C:/Users/ceomg/viet-work/tram5/rvm/hook/alpha/a00000.png", "RVM hook 0-64");
		var A5M = seqImport("C:/Users/ceomg/viet-work/tram5/rvm/a5/alpha/a00000.png", "RVM a5 1280-1332");
		var SF = [];
		function sf(id, f) { C = newComp("SF5_" + id, W, H, 30, FOLD); var g = add(C, G, "GOC"); g.startTime = -F(f); g.audioEnabled = false; SF.push([C, id]); return g; }
		var i, b, k;

		// 01 · HOOK 0–1,87 (f45): bão comment "xin prompt" + PROMPT khổng lồ SAU đầu + "khắp nơi" marker
		var g1 = sf("01_hook", 45);
		var P = T4("H1 PROMPT", "PROMPT", 236, FB, GR, 540, 420, "c", -50); fx(P, "ADBE Drop Shadow", { "Opacity": 0.30 * 255, "Distance": 10, "Softness": 60, "Shadow Color": hex("#06191A"), "Direction": 180 });
		var BB = [["xin prompt ạ", 300, 575, -6, 108, false], ["cho mình xin prompt với", 845, 735, 5, 104, true]];   // 2 bong bóng SAU đầu (phía trên)
		for (i = 0; i < BB.length; i++) bubble("H1 cmt sau " + i, BB[i][0], BB[i][1], BB[i][2], BB[i][4], BB[i][3], BB[i][5]);
		var pc = personCut("H1", G, AH, 45, 0);
		var BF = [["prompt đâu rồi ạ", 175, 780, 4, 108, false], ["ib prompt giúp mình", 905, 520, -5, 106, false], ["xin prompt video này", 215, 965, -3, 104, true], ["prompt pls", 960, 905, 6, 112, false]];
		for (i = 0; i < BF.length; i++) bubble("H1 cmt " + i, BF[i][0], BF[i][1], BF[i][2], BF[i][4], BF[i][3], BF[i][5]);
		smallT("H1 nho", "mình từng đi xin", 540, 1104); markerT("H1 khap noi", "khắp nơi", 118, FB, INK, GR, 540, 1196);

		// 02 · 1,93–3,90 (f108): BỎ UI trên đầu, logo AIMM (bản động — khung cuối) ở chỗ chữ + glow nhẹ, polaroid lớp học 2 bên
		sf("02_aimm", 108);
		smallT("H2 nho", "cho tới khi đi học", 540, 1022);
		var lg = add(C, LOGOK, "H2 logo AIMM (ban dong · khung cuoi)"); sc(lg, 60); pos(lg, 540, 1236 - (965 - 960) * 0.6);
		fx(lg, "ADBE Glo2", { "Glow Threshold": 55, "Glow Radius": 36, "Glow Intensity": 0.55, "Composite Original": 1 });
		// lần 2b (Việt: polaroid "chưa phù hợp, chưa thuận mắt") → 2 ô video lớp học đối xứng, thẳng, viền kính mảnh, ngang tầm mắt
		classTile("H2 lop trai", E13, 33.0, 150, 670, 236, 320); classTile("H2 lop phai", E20, 51.0, 930, 670, 236, 320);

		// 03 · 3,93–5,13 (f145): "mình mới hiểu / vì sao" — thoáng, chỉ chữ + marker
		sf("03_vi-sao", 145);
		smallT("H3 nho", "mình mới hiểu", 540, 1104); markerT("H3 vi sao", "vì sao?", 124, FB, INK, WH, 540, 1196);

		// 04 · 5,20–6,20 (f182): "copy prompt / y chang" — 5 thẻ prompt (style tài liệu) dán chồng y chang
		sf("04_copy", 182);
		// lần 2b (Việt: "layout UI chưa thuận mắt, rối") → 1 thẻ prompt gọn + toast iOS "đã sao chép prompt"
		docCard("H4 prompt", 540, 335, 660, { hh: 96, t1: "PROMPT", t2: "copy", tSize: 40, rows: [["NHÂN VẬT", ""], ["BỐI CẢNH", ""], ["ÁNH SÁNG", ""]], rh: 44, bodyH: 160 });
		toastS("H4 toast", "đã sao chép prompt", 540, 150);
		smallT("H4 nho", "copy prompt", 540, 1104); markerT("H4 y chang", "y chang", 124, FB, INK, GR, 540, 1196);

		// 05 · 6,23–7,97 (f232): "mà video ra vẫn / KHÔNG GIỐNG" — 2 thẻ video gốc ✓ | của mình ✕ (vỡ ô + lệch RGB khi animate)
		sf("05_khong-giong", 232);
		var CD = [["H5 video goc", 315, false, "video gốc", PDF_GREEN, "v", -4], ["H5 video minh", 765, true, "của mình", RD, "x", 4]];
		for (k = 0; k < 2; k++) {
			var c = CD[k], fr = rectL(C, c[0] + " khung", { w: 380, h: 330, r: 30, fill: "#FFFFFF", px: c[1], py: 300 }); fx(fr, "ADBE Drop Shadow", { "Opacity": 0.32 * 255, "Distance": 18, "Softness": 70, "Shadow Color": hex("#06191A"), "Direction": 180 });
			var v = vcardS(C, c[0], OUTD, 344, 240, 20, { mosaic: c[2] ? 22 : 0, blur: c[2] ? 2.5 : 0, dy: 80 }); v.clip.startTime = -4.6; var cl = add(C, v.comp, c[0] + " clip"); pos(cl, c[1], 268);
			var lb = T4(c[0] + " nhan", c[3], 38, FS, c[4], c[1], 438, "c", -20); badgeS(c[0] + " dau", c[1] + 165, 150, 64, c[5]);
			var nn = nul(C, c[0] + " · cum"); pos(nn, c[1], 300); fr.parent = nn; cl.parent = nn; lb.parent = nn; R_(nn).setValue(c[6]);
		}
		smallT("H5 nho", "mà video ra vẫn", 540, 1104); markerT("H5 khong giong", "không giống", 124, FB, WH, RD, 540, 1196);

		// 06 · A2 17,53–18,40 (f548): "sau này / mình mới biết" — chỉ chữ + marker (đoạn 0,9 s)
		sf("06_moi-biet", 548);
		smallT("A2 nho", "sau này", 540, 1104); markerT("A2 moi biet", "mình mới biết", 118, FB, INK, GR, 540, 1196);

		// 07 · A3 25,03–26,57 (f794): "không nằm ở / dài hay ngắn" — gạch đỏ ngang chữ + thẻ 2 prompt dài / ngắn bị gạch
		sf("07_dai-ngan", 794);
		var d1 = docCard("A3 prompt dai", 540, 240, 720, { hh: 80, t1: "PROMPT", t2: "dài", tSize: 34, rows: [["", ""], ["", ""], ["", ""]], rh: 34, bodyH: 130 });
		var d2 = docCard("A3 prompt ngan", 540, 470, 520, { hh: 80, t1: "PROMPT", t2: "ngắn", tSize: 34, rows: [["", ""]], rh: 34, bodyH: 60 });
		badgeS("A3 sai dai", 905, 175, 64, "x"); badgeS("A3 sai ngan", 805, 432, 64, "x");
		smallT("A3 nho", "không nằm ở", 540, 1104); var dn = bigT("A3 dai ngan", "dài hay ngắn", 540, 1236, WH, 124);
		var rd = dn ? rect(dn) : null; var st = rectL(C, "A3 gach do", { w: rd.w + 40, h: 14, r: 7, fill: RD, px: 540, py: 1236 + rd.t + rd.h * 0.56 }); R_(st).setValue(-3);

		// 08 · A3 26,67–27,47 (f821): "mà nằm ở / CẤU TRÚC" — xấp 3 thẻ tầng (01 OUTPUT · 02 SCENE · 03 REFERENCES) xoè ra
		sf("08_cau-truc", 821);
		var DK = [["01", "OUTPUT", "", -7, 290, 330], ["02", "SCENE", "Context", 0, 540, 300], ["03", "ACTIVE", "Refs", 7, 790, 330]];   /* tạo trái → phải: thẻ phải nằm trên, tiêu đề trái của mọi thẻ đều lộ */
		for (k = 0; k < 3; k++) docCard("A3 tang " + DK[k][0], DK[k][4], DK[k][5], 400, { hh: 120, num: DK[k][0], numSize: 120, t1: DK[k][1], t2: DK[k][2], tSize: 32, rows: [["", ""], ["", ""], ["", ""]], rh: 34, bodyH: 130, rot: DK[k][3] });
		smallT("A3 nho 2", "mà nằm ở", 540, 1104); markerT("A3 cau truc", "cấu trúc", 124, FB, INK, GR, 540, 1196);

		// 09 · A4 34,90–36,93 (f1100): "mỗi tầng một việc · nên AI / KHÔNG PHẢI ĐOÁN" — bảng tầng style tài liệu, quét sáng từng hàng
		sf("09_moi-tang", 1100);
		var RW = [["07 · OPTICS", "ống kính, cỡ cảnh"], ["08 · CAMERA", "máy đặt ở đâu"], ["10 · ACTING", "diễn viên diễn gì"], ["12 · LIGHTING", "ánh sáng từ phía nào"], ["13 · AUDIO", "thoại, âm thanh"], ["14 · STYLE", "màu, chất phim"]];
		var t9 = docCard("A4 bang", 540, 300, 700, { hh: 110, num: "14", numSize: 120, t1: "PROMPT", t2: "phân tầng", tSize: 42, rows: RW, rh: 48 });
		var hi = rectL(C, "A4 hang sang", { w: 660, h: 40, r: 12, fill: GR, px: 540, py: 300 - t9.h / 2 + 110 + 28 + 48 / 2 + 48 * 1 }); op(hi, 40);
		smallT("A4 nho", "nên AI", 540, 1104); markerT("A4 khong doan", "không phải đoán", 112, FB, INK, GR, 540, 1196);

		// 10 · A4 37,00–38,80 (f1158): "sai tầng nào / SỬA ĐÚNG TẦNG ĐÓ" — hàng LIGHTING đỏ → xanh + ✓ "chỉ sửa tầng này"
		sf("10_sua-tang", 1158);
		var t10 = docCard("A4 bang 2", 540, 300, 700, { hh: 110, num: "14", numSize: 120, t1: "PROMPT", t2: "phân tầng", tSize: 42, rows: [RW[0], RW[1], RW[2], ["12 · LIGHTING", "ánh sáng từ phía nào", RD], RW[4], RW[5]], rh: 48 });
		var ry3 = 300 - t10.h / 2 + 110 + 28 + 48 / 2 + 48 * 3; var hl = rectL(C, "A4 hang sua", { w: 660, h: 40, r: 12, fill: GR, px: 540, py: ry3 }); op(hl, 45);
		badgeS("A4 tich sua", 860, ry3, 46, "v"); markerT("A4 chip sua", "chỉ sửa tầng này", 26, FB, INK, GR, 750, 300 - t10.h / 2 - 6, { trk: -10 });
		var s10 = smallT("A4 nho 2", "sai tầng nào", 540, 1104); paint(s10, "sai", RD); markerT("A4 sua dung", "sửa đúng tầng đó", 108, FB, INK, GR, 540, 1196);

		// 11 · A5 43,00–44,27 (f1320): nền sau Trâm tách đôi 2 output (clean kiểu Apple): trái "prompt đi xin" | phải "prompt phân tầng"
		sf("11_khac-han", 1320);
		var bgk = solid(C, "A5 nen toi", "#0B1416"); op(bgk, 100);
		// lần 2b (Việt: "giấu phần bị cắt ở dưới cho chuyên nghiệp, làm hình Trâm nhỏ lại") → Trâm 80 % quanh mặt + nửa dưới mờ dần vào nền tối
		var PN = [["A5 xin", 270, true, "prompt đi xin", RD, WH], ["A5 phan tang", 810, false, "prompt phân tầng", GR, INK]];
		for (k = 0; k < 2; k++) {
			var q = PN[k], vq = vcardS(C, q[0], OUTD, 440, 920, 40, { mosaic: q[2] ? 30 : 0, blur: q[2] ? 3 : 0, dy: 60 }); vq.clip.startTime = -4.6; var lq = add(C, vq.comp, q[0] + " · panel"); pos(lq, q[1], 630);
			fx(lq, "ADBE Drop Shadow", { "Opacity": 0.45 * 255, "Distance": 20, "Softness": 90, "Shadow Color": hex("#000000"), "Direction": 180 });
			markerT(q[0] + " · nhan", q[3], 34, FB, q[5], q[4], q[1], 225, { trk: -15 });
		}
		var pc5 = personCut("A5", G, A5M, 1320, 1280), FC = [565, 470];
		for (i = 0; i < 2; i++) { var lp = [pc5.p, pc5.m][i]; T(lp).property("ADBE Anchor Point").setValue(FC); pos(lp, FC[0], FC[1] + 40); sc(lp, 80); }
		fx(pc5.p, "ADBE Drop Shadow", { "Opacity": 0.5 * 255, "Distance": 0, "Softness": 80, "Shadow Color": hex("#000000"), "Direction": 180 });
		var fade = solid(C, "A5 mo day (giau vet cat)", "#0B1416"); fx(fade, "ADBE Linear Wipe", { "Transition Completion": 58, "Wipe Angle": 180, "Feather": 420 });
		smallT("A5 nho", "khác hẳn nhau", 540, 1104); markerT("A5 dung khong", "đúng không?", 124, FB, INK, GR, 540, 1196);

		// 12 · A6 47,07–48,50 (f1450): "bộ này được / TẶNG KÈM" — thẻ tài liệu tối "PROMPT 14 tầng" (số 14 viền) + chip
		sf("12_tang-kem", 1450);
		docCard("A6 bo 14", 540, 300, 720, { hh: 150, num: "14", numSize: 170, t1: "PROMPT", t2: "14 tầng", tSize: 50, sub: "bộ đầy đủ của anh Hiếu", rows: [["01 · OUTPUT", ""], ["02 · SCENE", ""], ["…", ""]], rh: 40, bodyH: 150 });
		markerT("A6 chip", "tặng kèm", 34, FB, WH, RD, 840, 118, { trk: -10 });
		smallT("A6 nho 1", "bộ này được", 540, 1104); markerT("A6 tang kem", "tặng kèm", 124, FB, INK, GR, 540, 1196);

		// 13 · A6 48,53–50,97 (f1528): "khi đăng ký combo" + 3 pill level + 2 polaroid lớp học
		sf("13_combo", 1528);
		// lần 2b (Việt: "2 ảnh polaroid ko hợp lí, trực quan hoá bằng cái khác") → 3 thẻ level với badge thật của khoá (Typo), sáng lần lượt ở "1 · 2 · 3"
		var LVI = [imp(R5 + "_AE/logo/Lv1_1_trim.png", "Lv1_1_trim.png"), imp(R5 + "_AE/logo/Lv2_trim.png", "Lv2_trim.png"), imp(R5 + "_AE/logo/Lv3_1_trim.png", "Lv3_1_trim.png")];
		for (k = 0; k < 3; k++) levelCard("A6 lv " + (k + 1), LVI[k], k + 1, 190 + k * 350, 255, 320, 200);
		smallT("A6 nho 2", "khi đăng ký combo", 540, 1104); markerT("A6 lv chu", "level 1 · 2 · 3", 112, FB, INK, GR, 540, 1196);

		// 14 · A6 51,07–51,80 (f1550): "comment / COMBO" — ô comment gõ "combo"
		sf("14_comment", 1550);
		var cb = rectL(C, "A6 o comment", { w: 840, h: 124, r: 62, fill: "#FFFFFF", px: 540, py: 300 }); fx(cb, "ADBE Drop Shadow", { "Opacity": 0.3 * 255, "Distance": 16, "Softness": 70, "Shadow Color": hex("#06191A"), "Direction": 180 });
		ellL(C, "A6 avatar", { w: 76, fill: "#CFE9E0", px: 186, py: 300 }); var ct = T4("A6 go chu", "combo", 46, FS, INK, 0, 0, "l", -20); var rct = rect(ct); pos(ct, 240 - rct.l, 300 - (rct.t + rct.h / 2));
		rectL(C, "A6 con nhay", { w: 4, h: 50, r: 2, fill: GR, px: 240 + rct.w + 10, py: 300 }); ellL(C, "A6 nut gui", { w: 88, fill: GR, px: 900, py: 300 });
		var sa = shp(C, "A6 nut gui mui ten"); addPath(sa, [[-14, 0], [14, 0]], { closed: false, stroke: INK, sw: 7, cap: 1, name: "a" }); addPath(sa, [[2, -13], [15, 0], [2, 13]], { closed: false, stroke: INK, sw: 7, cap: 1, join: 1, name: "b" }); pos(sa, 900, 300);
		smallT("A6 nho 3", "comment", 540, 1104); markerT("A6 combo", "combo", 130, FB, INK, GR, 540, 1196);

		// 15 · A6 51,87–54,00 (f1600): "hoặc nhấp vào / LINK DƯỚI ĐÂY" — nút AI Media Mastery ↗ + con trỏ + mũi tên xuống
		sf("15_link", 1600);
		var bn = rectL(C, "A6 nut link", { w: 720, h: 130, r: 65, fill: "#FFFFFF", px: 540, py: 300 }); fx(bn, "ADBE Drop Shadow", { "Opacity": 0.3 * 255, "Distance": 16, "Softness": 70, "Shadow Color": hex("#06191A"), "Direction": 180 });
		var bt = T4("A6 nut chu", "AI Media Mastery", 50, FB, INK, 0, 0, "c", -30); centerAt(bt, 505, 300);
		var aw = shp(C, "A6 mui ten cheo"); addPath(aw, [[-14, 14], [14, -14]], { closed: false, stroke: INK, sw: 7, cap: 1, name: "a" }); addPath(aw, [[-6, -14], [14, -14], [14, 6]], { closed: false, stroke: INK, sw: 7, cap: 1, join: 1, name: "b" }); pos(aw, 830, 300);
		var cur = cursorS(C, "A6 con tro"); pos(cur, 640, 330);
		smallT("A6 nho 4", "hoặc nhấp vào", 540, 1104); markerT("A6 link", "link dưới đây", 118, FB, INK, GR, 540, 1196);
		var ar = shp(C, "A6 mui ten xuong"); addPath(ar, [[0, -30], [0, 28]], { closed: false, stroke: GR, sw: 10, cap: 1, name: "than" }); addPath(ar, [[-19, 10], [0, 30], [19, 10]], { closed: false, stroke: GR, sw: 10, cap: 1, join: 1, name: "dau" }); pos(ar, 540, 1330);

		// 16 · A6 54,07–56,30 (f1665): "và nhận / ƯU ĐÃI" — nút + chip đỏ "ưu đãi"
		sf("16_uu-dai", 1665);
		var bn2 = rectL(C, "A6 nut link 2", { w: 720, h: 130, r: 65, fill: "#FFFFFF", px: 540, py: 300 }); fx(bn2, "ADBE Drop Shadow", { "Opacity": 0.3 * 255, "Distance": 16, "Softness": 70, "Shadow Color": hex("#06191A"), "Direction": 180 });
		var bt2 = T4("A6 nut chu 2", "AI Media Mastery", 50, FB, INK, 0, 0, "c", -30); centerAt(bt2, 505, 300);
		markerT("A6 chip uu dai", "ưu đãi", 34, FB, WH, RD, 850, 222, { trk: -10 });
		smallT("A6 nho 5", "và nhận", 540, 1104); markerT("A6 uu dai", "ưu đãi", 140, FB, INK, GR, 540, 1196);

		// chữ A-roll: glow mức 2 (giữ như TRAM 4) + bóng mức 2; xuất PNG từng khung
		for (k = 0; k < SF.length; k++) {
			var cc = SF[k][0]; C = cc;
			for (i = 1; i <= cc.numLayers; i++) { var tl = cc.layer(i); if (tl instanceof TextLayer && /^(H\d|A\d) (nho|dai ngan)/.test(tl.name)) textGlow9(tl, GLOW_CHU); }
			shadowsV4(cc);
			cc.saveFrameToPng(0.001, new File(OUT + "SF5_" + SF[k][1] + ".png"));
		}
		app.project.save(); log("SF lan 2: " + SF.length + " khung → " + OUT);
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("sf2");
})();
