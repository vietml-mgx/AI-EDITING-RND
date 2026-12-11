// TRAM 5 · PHASE 1 · LẦN 3 — ANIMATION (góp ý lần 2: comment quay 3D quanh đầu, thẻ lớp học bay xuống rồi quay quanh đầu, nhiều "?" nảy từ sau đầu, giây 43 dời xuống nửa dưới, không chuyển động chết, viền mint loé ở "ưu đãi")
// (gốc) LẦN 2 — ANIMATION (theo thẻ layout lần 2 + góp ý Việt: 02 ô video đối xứng, 04 thẻ + toast, 11 Trâm nhỏ + mờ đáy, 13 thẻ level thật;
// "clean, hiện đại, premium; chữ animation đa dạng: pound up, down…"). Comp P1v2_AROLL (1689 frame), mốc từ Whisper từng từ.
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5_anim.jsx");
(function () {
	try {
		var pf = new File(R5 + "_AE/TRAM5.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; W = 1080; H = 1920;
		var G = findItem("GOC"), OUTD = findItem("OUTPUT DEP.mp4");
		var E13 = imp(R5 + "_AE/tiktok/tiktok_ep13_7683554587982286087_HD.mp4", "tiktok_ep13_7683554587982286087_HD.mp4");
		var E20 = imp(R5 + "_AE/tiktok/tiktok_ep20_7700966870710635777_SD.mp4", "tiktok_ep20_7700966870710635777_SD.mp4");
		var LOGOM = imp("G:/Duc Viet/MagentX/MAGENTX LOGO/AIMM_Logo_Intro_10s_9x16_2.mov", "AIMM_Logo_Intro_10s_9x16_2.mov");
		var AH = seqImport("C:/Users/ceomg/viet-work/tram5/rvm/hook/alpha/a00000.png", "RVM hook 0-64");
		var A5M = seqImport("C:/Users/ceomg/viet-work/tram5/rvm/a5/alpha/a00000.png", "RVM a5 1280-1332");
		var AH23 = seqImport("C:/Users/ceomg/viet-work/tram5/rvm/h23/alpha/a00000.png", "RVM h23 56-160"), ACTA = seqImport("C:/Users/ceomg/viet-work/tram5/rvm/cta/alpha/a00000.png", "RVM cta 1600-1688");
		var LVI = [imp(R5 + "_AE/logo/Lv1_1_trim.png", "Lv1_1_trim.png"), imp(R5 + "_AE/logo/Lv2_trim.png", "Lv2_trim.png"), imp(R5 + "_AE/logo/Lv3_1_trim.png", "Lv3_1_trim.png")];
		C = newComp("P1v3_AROLL", W, H, D5, "2_PHASE1"); C.motionBlur = true;
		var gL = add(C, G, "GOC"); gL.audioEnabled = false; T(gL).property("ADBE Anchor Point").setValue([540, 700]); pos(gL, 540, 700);
		var i, k, m, n, l;
		// ---- A-roll: punch-in nảy ở từ chốt + rung tắt dần (luôn ≥ 101,5 % khi rung để không lộ mép) ----
		var BUMP = [[30, 104], [83, 102.5], [219, 104], [812, 103], [1082, 103], [1111, 102], [1142, 103], [1442, 103], [1544, 104], [1640, 103]];
		var sk = [[0, s3(112), "x"], [12, s3(100), "h"]];
		for (i = 0; i < BUMP.length; i++) { var bf = BUMP[i][0]; sk.push([bf - 1, s3(100), "h"]); sk.push([bf, s3(100), "x"]); sk.push([bf + 3, s3(BUMP[i][1]), "e"]); sk.push([bf + 16, s3(100), "h"]); }
		K(S_c(gL), sk);
		expr(P_(gL), "var E = [[30, 11], [219, 9], [1111, 6], [1544, 6]]; var o = [0, 0], f = time * 30; for (var i = 0; i < E.length; i++) { var d = f - E[i][0]; if (d >= 0 && d < 12) { var a = E[i][1] * Math.exp(-d / 3.2); o[0] += a * Math.sin(d * 2.1 + i); o[1] += a * Math.cos(d * 2.7 + i); } } value + o");
		function stackAboveGoc(ls) { var below = gL; for (var j = 0; j < ls.length; j++) { if (!ls[j]) continue; ls[j].moveBefore(below); below = ls[j]; } }   /* xếp từ dưới lên, ngay trên GOC (dưới mọi chữ / UI) */
		function linkGoc(ly) { expr(T(ly).property("ADBE Anchor Point"), "thisComp.layer(\"GOC\").transform.anchorPoint"); expr(P_(ly), "thisComp.layer(\"GOC\").transform.position"); expr(S_c(ly), "thisComp.layer(\"GOC\").transform.scale"); }

		// ===== 01 · HOOK 0–56: flash + punch-in, bão comment bật tung, PROMPT khổng lồ đập vào SAU đầu =====
		var P = T4("H1 PROMPT", "PROMPT", 236, FB, GR, 540, 420, "c", -50); centerAnchor(P); fx(P, "ADBE Drop Shadow", { "Opacity": 0.30 * 255, "Distance": 10, "Softness": 60, "Shadow Color": hex("#06191A"), "Direction": 180 });
		slamIn(P, 30, 150); opIO(P, 30, 56, 2, 2);
		// lần 3 (Việt: "các comment bung ra rồi quay cung quanh đầu nhân vật, motion blur tự nhiên"): 6 bong bóng bung từ sau đầu (582, 520) rồi quay 2 vòng
		// quanh đầu — vòng trên = hào quang trên đầu (y 200), vòng dưới = quanh cổ / vai (y 940), ngược chiều nhau. Mỗi bong bóng 2 bản SAU / TRƯỚC lớp người.
		var HB = [["xin prompt ạ", false, 200, 70, 440, 0.6, 0.085, 3], ["cho mình xin prompt với", true, 940, 80, 470, 1.7, -0.07, 6], ["prompt đâu rồi ạ", false, 200, 70, 440, 2.7, 0.085, 9], ["ib prompt giúp mình", false, 940, 80, 470, 3.8, -0.07, 12], ["xin prompt video này", true, 200, 70, 440, 4.8, 0.085, 15], ["prompt pls", false, 940, 80, 470, 5.9, -0.07, 18]];
		function hookBub(j, front) { var q = HB[j], b = bubble("H1 cmt " + j + (front ? " truoc" : " sau"), q[0], 582, 520, 100, 0, q[1]);
			orbitApply(b.n, b.all, { cx: 582, cy: q[2], ry: q[3], rx: q[4], tilt: 0, th0: q[5], w: q[6], f0: q[7], nIn: 11, from: [582, 520], s0: 104, persp: 0.24, rot0: (j % 2 ? 5 : -5), f1: 56 }, front); return [b.n].concat(b.all); }
		var HBK = [], HFR = []; for (i = 0; i < HB.length; i++) HBK = HBK.concat(hookBub(i, false));
		var pc = personCut("H1", G, AH, 0, 0); linkGoc(pc.p); linkGoc(pc.m); span(pc.p, 0, 56); span(pc.m, 0, 56);
		for (i = 0; i < HB.length; i++) HFR = HFR.concat(hookBub(i, true));
		stackAboveGoc([P].concat(HBK).concat([pc.m, pc.p]).concat(HFR));
		var s1 = smallT("H1 nho", "mình từng đi xin", 540, 1104); anMa(s1, [0, 9, 22, 27]); span(s1, 0, 56); live(s1, 1.0);
		m = markerT("H1 khap noi", "khắp nơi", 118, FB, INK, GR, 540, 1196); markerSweep(m, 37, 9); spanAll([m.box, m.t], 37, 56);
		var fl = solid(C, "H1 flash", "#FFFFFF"); K(O_(fl), [[0, 70, "o"], [5, 0, "h"]]); span(fl, 0, 6);

		// ===== 02 · 58–117: logo AIMM ĐỘNG ở chỗ chữ (kéo 60 %, "AI MEDIA" khớp lời), 2 ô video lớp học trồi lên =====
		var s2 = smallT("H2 nho", "cho tới khi đi học", 540, 1022); anMa(s2, [58, 61, 64, 71, 79]); span(s2, 58, 117);
		var lg = add(C, LOGOM, "H2 logo AIMM dong"); lg.stretch = 60; lg.startTime = 1.59; sc(lg, 60); pos(lg, 540, 1233); lg.audioEnabled = false;
		fx(lg, "ADBE Glo2", { "Glow Threshold": 55, "Glow Radius": 36, "Glow Intensity": 0.55, "Composite Original": 1 }); lg.inPoint = F(58); lg.outPoint = F(117);
		// lần 3 (Việt: "nhiều thẻ hơn, kích thước to hơn, bay từ trên xuống rồi cũng xoay 3D quanh đầu"): 6 thẻ lớp học bay từ trên xuống rồi quay thành vòng
		// hào quang quanh đỉnh đầu (đầu ở x 421–711, đỉnh 544) — đi qua trước ở mức trán, phía sau bị đầu che. Logo + chữ luôn nằm trên.
		var TL = [[E13, 30.0], [E20, 2.0], [E13, 36.0], [E20, 12.0], [E13, 46.0], [E20, 51.0]];
		function h2Tile(j, front) { var nm2 = "H2 lop " + j + (front ? " truoc" : " sau"), ct = classTile(nm2, TL[j][0], TL[j][1], 566, 380, 230, 300, 60 + j * 3), nn2 = grpA(nm2, 566, 380, ct.all);
			orbitApply(nn2, ct.all, { cx: 566, cy: 330, ry: 110, rx: 470, tilt: 0, th0: j * 1.047 + 0.3, w: 0.05, f0: 60 + j * 3, nIn: 16, from: [150 + j * 156, -360], s0: 100, persp: 0.22, rot0: 0, f1: 154 }, front); return [nn2].concat(ct.all); }   /* lần 3d: quay tới hết "mình mới hiểu vì sao" (f154) */
		var TBK = [], TFR = []; for (i = 0; i < 6; i++) TBK = TBK.concat(h2Tile(i, false));
		var pc2 = personCut("H2", G, AH23, 0, 56); linkGoc(pc2.p); linkGoc(pc2.m); pc2.p.inPoint = F(58); pc2.p.outPoint = F(154); pc2.m.inPoint = F(58); pc2.m.outPoint = F(154);
		for (i = 0; i < 6; i++) TFR = TFR.concat(h2Tile(i, true));
		stackAboveGoc(TBK.concat([pc2.m, pc2.p]).concat(TFR));

		// (lần 3d: Việt bỏ các dấu "?" — thẻ lớp học quay tiếp qua câu "mình mới hiểu vì sao")

		// ===== 03 · 118–154 "mình mới hiểu / VÌ SAO?" — marker trắng pound DOWN =====
		var s3_ = smallT("H3 nho", "mình mới hiểu", 540, 1104); anMa(s3_, [118, 122, 125]); span(s3_, 118, 154);
		m = markerT("H3 vi sao", "vì sao?", 124, FB, INK, WH, 540, 1196); n = grpA("H3 vi sao", 540, 1196, [m.box, m.t]); poundIn(n, 133, -80); opAll([m.box, m.t], 133, 154, 2, 3); span(n, 133, 154);

		// ===== 04 · 154–186 "copy prompt / Y CHANG": thẻ prompt rơi xuống, toast "đã sao chép" thả xuống ở "copy" =====
		var dc = docCard("H4 prompt", 540, 335, 660, { hh: 96, t1: "PROMPT", t2: "copy", tSize: 40, rows: [["NHÂN VẬT", ""], ["BỐI CẢNH", ""], ["ÁNH SÁNG", ""]], rh: 44, bodyH: 160 });
		drop(dc.n, dc.all, 154, 186, 182); K(S_c(dc.n), [[156, s3(100), "h"], [157, s3(100), "x"], [159, s3(96.5), "e"], [165, s3(100), "h"]]);
		var to = toastS("H4 toast", "đã sao chép prompt", 540, 150); n = grpA("H4 toast", 540, 150, to.all); poundIn(n, 160, -60, 108); opAll(to.all, 160, 186, 2, 4); span(n, 160, 186);
		var s4 = smallT("H4 nho", "copy prompt", 540, 1104); anMa(s4, [156, 166]); span(s4, 156, 186);
		m = markerT("H4 y chang", "y chang", 124, FB, INK, GR, 540, 1196); markerSweep(m, 173, 7); spanAll([m.box, m.t], 173, 186);

		// ===== 05 · 187–239 "mà video ra vẫn / KHÔNG GIỐNG": 2 thẻ video lật vào, thẻ "của mình" giật + ✕ đóng dấu, marker đỏ SLAM =====
		var CD = [["H5 video goc", 315, false, "video gốc", PDF_GREEN, "v", -4, 189, 205], ["H5 video minh", 765, true, "của mình", RD, "x", 4, 195, 219]];
		for (k = 0; k < 2; k++) {
			var c = CD[k], fr = rectL(C, c[0] + " khung", { w: 380, h: 330, r: 30, fill: "#FFFFFF", px: c[1], py: 300 }); fx(fr, "ADBE Drop Shadow", { "Opacity": 0.32 * 255, "Distance": 18, "Softness": 70, "Shadow Color": hex("#06191A"), "Direction": 180 });
			var v = vcardS(C, c[0], OUTD, 344, 240, 20, { mosaic: c[2] ? 22 : 0, blur: c[2] ? 2.5 : 0, dy: 80 }); v.clip.startTime = F(c[7]) - 4.0; var cl = add(C, v.comp, c[0] + " clip"); pos(cl, c[1], 268);
			var lb = T4(c[0] + " nhan", c[3], 38, FS, c[4], c[1], 438, "c", -20); var bd = badgeS(c[0] + " dau", c[1] + 165, 150, 64, c[5]); stampIn(bd, c[8]); span(bd, c[8], 239);
			var kid5 = [fr, cl, lb], rr = null; if (c[2]) { rr = shp(C, "H5 vien do"); addRect(rr, { w: 380, h: 330, r: 30, stroke: RD, sw: 6 }); pos(rr, c[1], 300); kid5.push(rr); }
			var nn = grpA(c[0], c[1], 300, kid5); R_(nn).setValue(c[6]); K(S_c(nn), [[c[7], [0, 100, 100], "x"], [c[7] + 9, s3(100), "h"]]); opAll([fr, cl, lb], c[7], 239, 2, 3); span(nn, c[7], 239);
			if (c[2]) { expr(P_(nn), "var d = time * 30 - 219; value + (d >= 0 && d < 9 ? [Math.sin(d * 3.1) * 14 * Math.exp(-d / 4), Math.cos(d * 2.3) * 6 * Math.exp(-d / 4)] : [0, 0])"); K(O_(rr), [[219, 0, "l"], [221, 100, "e"], [232, 0, "h"]]); span(rr, 219, 239); }
		}
		var s5 = smallT("H5 nho", "mà video ra vẫn", 540, 1104); anMa(s5, [187, 197, 205, 212]); span(s5, 187, 239);
		m = markerT("H5 khong giong", "không giống", 124, FB, WH, RD, 540, 1196); n = grpA("H5 khong giong", 540, 1196, [m.box, m.t]); slamIn(n, 219, 170); opAll([m.box, m.t], 219, 239, 2, 1); span(n, 219, 239);

		// ===== 06 · A2 526–552 "sau này / MÌNH MỚI BIẾT" — marker nở từ giữa =====
		var s6 = smallT("A2 nho", "sau này", 540, 1104); anMa(s6, [527, 532]); span(s6, 526, 552);
		m = markerT("A2 moi biet", "mình mới biết", 118, FB, INK, GR, 540, 1196); markerExpand(m, 535); spanAll([m.box, m.t], 535, 552);

		// ===== 07 · A3 752–800 "không nằm ở / dài hay ngắn": 2 thẻ trượt vào từ 2 bên, ✕ đóng dấu, gạch đỏ tự vẽ =====
		var d1 = docCard("A3 prompt dai", 540, 240, 720, { hh: 80, t1: "PROMPT", t2: "dài", tSize: 34, rows: [["", ""], ["", ""], ["", ""]], rh: 34, bodyH: 130 });
		var d2 = docCard("A3 prompt ngan", 540, 470, 520, { hh: 80, t1: "PROMPT", t2: "ngắn", tSize: 34, rows: [["", ""]], rh: 34, bodyH: 60 });
		K(P_(d1.n), [[752, [-420, 240], "x"], [766, [540, 240], "h"], [797, [540, 240], "a"], [802, [540, 150], "h"]]); K(P_(d2.n), [[760, [1500, 470], "x"], [774, [540, 470], "h"], [797, [540, 470], "a"], [802, [540, 380], "h"]]);
		opAll(d1.all, 752, 802, 2, 5); opAll(d2.all, 760, 802, 2, 5); span(d1.n, 752, 802); span(d2.n, 760, 802);
		var x1 = badgeS("A3 sai dai", 905, 175, 64, "x"), x2 = badgeS("A3 sai ngan", 805, 432, 64, "x"); stampIn(x1, 784); stampIn(x2, 790); K(O_(x1), [[797, 100, "a"], [802, 0, "h"]]); K(O_(x2), [[797, 100, "a"], [802, 0, "h"]]); span(x1, 784, 802); span(x2, 790, 802);
		var s7 = smallT("A3 nho", "không nằm ở", 540, 1104); anMa(s7, [763, 769, 775]); span(s7, 752, 800); outUp([s7], 797, 3);
		var dn = bigT("A3 dai ngan", "dài hay ngắn", 540, 1236, WH, 124); centerAnchor(dn); anRise4(dn, [779, 784, 788]); span(dn, 778, 800); outUp([dn], 797, 3);
		var rd = rect(dn), st = rectL(C, "A3 gach do", { w: rd.w + 40, h: 14, r: 7, fill: RD, px: 540, py: 1236 - 50 }); R_(st).setValue(-3);
		T(st).property("ADBE Anchor Point").setValue([-(rd.w + 40) / 2, 0]); pos(st, 540 - (rd.w + 40) / 2, 1236 - 50); K(S_c(st), [[790, [0, 100, 100], "x"], [797, s3(100), "h"]]); opIO(st, 790, 800, 1, 3);

		// ===== 08 · A3 800–824 "mà nằm ở / CẤU TRÚC": 3 thẻ tầng xoè ra từ 1 xấp, marker pound UP =====
		var DK = [["01", "OUTPUT", "", -7, 290, 330], ["02", "SCENE", "Context", 0, 540, 300], ["03", "ACTIVE", "Refs", 7, 790, 330]];
		for (k = 0; k < 3; k++) {
			var dk = docCard("A3 tang " + DK[k][0], DK[k][4], DK[k][5], 400, { hh: 120, num: DK[k][0], numSize: 120, t1: DK[k][1], t2: DK[k][2], tSize: 32, rows: [["", ""], ["", ""], ["", ""]], rh: 34, bodyH: 130, rot: DK[k][3] });
			var f8 = 810 + k * 2; K(P_(dk.n), [[f8, [540, 360], "x"], [f8 + 10, [DK[k][4], DK[k][5]], "h"]]); K(R_(dk.n), [[f8, 0, "x"], [f8 + 10, DK[k][3], "h"]]); K(S_c(dk.n), [[f8, s3(80), "x"], [f8 + 10, s3(100), "h"]]); opAll(dk.all, f8, 824, 2, 2); span(dk.n, f8, 824);
		}
		var s8 = smallT("A3 nho 2", "mà nằm ở", 540, 1104); anMa(s8, [800, 803, 809]); span(s8, 800, 824);
		m = markerT("A3 cau truc", "cấu trúc", 124, FB, INK, GR, 540, 1196); n = grpA("A3 cau truc", 540, 1196, [m.box, m.t]); poundIn(n, 812, 80); opAll([m.box, m.t], 812, 824, 2, 1); span(n, 812, 824);

		// ===== 09–10 · A4 1047–1164: bảng "PROMPT phân tầng" rơi xuống, vệt sáng chạy từng tầng, LIGHTING đỏ → sửa xanh =====
		var RW = [["07 · OPTICS", "ống kính, cỡ cảnh"], ["08 · CAMERA", "máy đặt ở đâu"], ["10 · ACTING", "diễn viên diễn gì"], ["12 · LIGHTING", "ánh sáng từ phía nào"], ["13 · AUDIO", "thoại, âm thanh"], ["14 · STYLE", "màu, chất phim"]];
		var tb = docCard("A4 bang", 540, 300, 700, { hh: 110, num: "14", numSize: 120, t1: "PROMPT", t2: "phân tầng", tSize: 42, rows: RW, rh: 48 });
		// lớp phủ (vệt sáng, hàng đỏ/xanh, dấu, chip) gắn vào thẻ TRƯỚC khi thẻ có keyframe → chạy theo thẻ (rơi + trôi nổi); toạ độ trong hệ thẻ = thế giới − (540, 300)
		var ry = function (j) { return -tb.h / 2 + 110 + 28 + 48 / 2 + 48 * j; };
		var hi = rectL(C, "A4 vet sang", { w: 660, h: 40, r: 12, fill: GR, px: 540, py: 300 + ry(0) });
		var ok9 = badgeS("A4 dau khong doan", 838, 140, 62, "v");
		var red = rectL(C, "A4 tang sai", { w: 660, h: 40, r: 12, fill: RD, px: 540, py: 300 + ry(3) });
		var xx = badgeS("A4 dau sai", 860, 300 + ry(3), 46, "x");
		var grn = rectL(C, "A4 tang sua", { w: 660, h: 40, r: 12, fill: GR, px: 540, py: 300 + ry(3) });
		var vv = badgeS("A4 dau sua", 860, 300 + ry(3), 46, "v");
		var cs = markerT("A4 chip sua", "chỉ sửa tầng này", 26, FB, INK, GR, 750, 300 - tb.h / 2 - 6, { trk: -10 }); var ncs = grpA("A4 chip sua", 750, 300 - tb.h / 2 - 6, [cs.box, cs.t]);
		var OV = [hi, ok9, red, xx, grn, vv, ncs]; for (i = 0; i < OV.length; i++) OV[i].parent = tb.n;
		var hk = []; for (i = 0; i < 6; i++) hk.push([1049 + i * 3, [0, ry(i)], i == 5 ? "h" : "e"]); K(P_(hi), hk); K(O_(hi), [[1049, 0, "l"], [1051, 45, "h"], [1066, 45, "a"], [1072, 0, "h"]]); span(hi, 1049, 1072);
		stampIn(ok9, 1084); K(O_(ok9), [[1104, 100, "a"], [1108, 0, "h"]]); span(ok9, 1084, 1108);
		K(O_(red), [[1111, 0, "l"], [1113, 55, "h"], [1140, 55, "a"], [1143, 0, "h"]]); span(red, 1111, 1143);
		expr(P_(red), "var d = time * 30 - 1111; value + (d >= 0 && d < 10 ? [Math.sin(d * 3) * 10 * Math.exp(-d / 3.5), 0] : [0, 0])");
		stampIn(xx, 1112); span(xx, 1112, 1142);
		K(O_(grn), [[1142, 0, "l"], [1144, 50, "h"]]); span(grn, 1142, 1164);
		stampIn(vv, 1143); span(vv, 1143, 1164);
		popIn(ncs, 1146); opAll([cs.box, cs.t], 1146, 1164, 2, 1); span(ncs, 1146, 1164);
		drop(tb.n, tb.all, 1047, 1164);
		var s9a = smallT("A4 nho 1", "mỗi tầng", 540, 1104); anMa(s9a, [1049, 1054]); span(s9a, 1048, 1068); outUp([s9a], 1065, 3);
		m = markerT("A4 mot viec", "một việc", 118, FB, INK, GR, 540, 1196); markerSweep(m, 1058, 6); spanAll([m.box, m.t], 1058, 1068); outUp([m.box, m.t], 1065, 3);
		var s9b = smallT("A4 nho 2", "nên AI", 540, 1104); anMa(s9b, [1068, 1075]); span(s9b, 1068, 1109); outUp([s9b], 1106, 3);
		m = markerT("A4 khong doan", "không phải đoán", 112, FB, INK, GR, 540, 1196); n = grpA("A4 khong doan", 540, 1196, [m.box, m.t]); poundIn(n, 1082, 80); opAll([m.box, m.t], 1082, 1109, 2, 3); span(n, 1082, 1109);
		var s10 = smallT("A4 nho 3", "sai tầng nào", 540, 1104); paint(s10, "sai", RD); anMa(s10, [1111, 1118, 1123]); span(s10, 1110, 1164);
		m = markerT("A4 sua dung", "sửa đúng tầng đó", 108, FB, INK, GR, 540, 1196); markerSweep(m, 1136, 10); spanAll([m.box, m.t], 1136, 1164);

		// ===== 11 · A5 1290–1328 "khác hẳn nhau / ĐÚNG KHÔNG?": nền tách đôi 2 output, Trâm thu nhỏ vào giữa, đáy mờ dần (clean kiểu Apple) =====
		var bgk = solid(C, "A5 nen toi", "#0B1416"); K(O_(bgk), [[1290, 0, "o"], [1296, 100, "h"]]); span(bgk, 1290, 1328);
		var PN = [["A5 xin", 270, true, "prompt đi xin", RD, WH, 1292], ["A5 phan tang", 810, false, "prompt phân tầng", GR, INK, 1295]];
		for (k = 0; k < 2; k++) {
			// lần 3 (Việt: "di chuyển cụm chữ và nhân vật xuống nửa khung hình dưới, để lộ nửa khung hình trên"): 2 panel chiếm nửa trên (y 130–890)
			var q = PN[k], vq = vcardS(C, q[0], OUTD, 440, 760, 40, { mosaic: q[2] ? 30 : 0, blur: q[2] ? 3 : 0, dy: 0 }); vq.clip.startTime = F(1290) - 4.0; var lq = add(C, vq.comp, q[0] + " · panel"); pos(lq, q[1], 510);
			fx(lq, "ADBE Drop Shadow", { "Opacity": 0.45 * 255, "Distance": 20, "Softness": 90, "Shadow Color": hex("#000000"), "Direction": 180 });
			K(P_(lq), [[q[6], [540, 900], "x"], [q[6] + 13, [q[1], 510], "h"]]); K(S_c(lq), [[q[6], s3(86), "x"], [q[6] + 13, s3(100), "h"]]); opIO(lq, q[6], 1328, 3, 1);
			expr(S_c(lq), "var k = 1 + 0.02 * Math.max(0, time - inPoint - 0.45); [value[0] * k, value[1] * k]");
			var lbm = markerT(q[0] + " · nhan", q[3], 34, FB, q[5], q[4], q[1], 165, { trk: -15 }); n = grpA(q[0] + " nhan", q[1], 165, [lbm.box, lbm.t]); popIn(n, q[6] + 10); opAll([lbm.box, lbm.t], q[6] + 10, 1328, 2, 1); span(n, q[6] + 10, 1328);
		}
		// Trâm thu 80 % quanh mặt (567, 527) và trượt xuống nửa dưới (mặt về y 1180); đáy mờ dần từ ~1500
		var pc5 = personCut("A5", G, A5M, 0, 1280), FC = [567, 527];
		for (i = 0; i < 2; i++) { l = [pc5.p, pc5.m][i]; T(l).property("ADBE Anchor Point").setValue(FC); K(P_(l), [[1290, [FC[0], FC[1]], "x"], [1305, [567, 1180], "h"]]); K(S_c(l), [[1290, s3(100), "x"], [1305, s3(80), "h"]]); l.inPoint = F(1290); l.outPoint = F(1328); }   /* KHÔNG dùng span(): span đặt startTime = 0 làm lệch matte RVM */
		fx(pc5.p, "ADBE Drop Shadow", { "Opacity": 0.5 * 255, "Distance": 0, "Softness": 80, "Shadow Color": hex("#000000"), "Direction": 180 });
		var fade = solid(C, "A5 mo day (giau vet cat)", "#0B1416"); fx(fade, "ADBE Linear Wipe", { "Transition Completion": 80, "Wipe Angle": 180, "Feather": 360 }); K(O_(fade), [[1290, 0, "o"], [1298, 100, "h"]]); span(fade, 1290, 1328);
		var fl5 = solid(C, "A5 flash nhe", "#FFFFFF"); K(O_(fl5), [[1290, 28, "o"], [1295, 0, "h"]]); span(fl5, 1290, 1296);
		var s11 = smallT("A5 nho", "khác hẳn nhau", 540, 1478); anRise4(s11, [1290, 1295, 1303]); span(s11, 1290, 1328);
		m = markerT("A5 dung khong", "đúng không?", 124, FB, INK, GR, 540, 1570); n = grpA("A5 dung khong", 540, 1570, [m.box, m.t]); poundIn(n, 1310, 80); opAll([m.box, m.t], 1310, 1328, 2, 1); span(n, 1310, 1328);

		// ===== 12 · A6 1412–1455 "bộ này được / TẶNG KÈM": thẻ PROMPT 14 tầng mở ra như nắp hộp, chip đỏ đóng dấu =====
		var b14 = docCard("A6 bo 14", 540, 300, 720, { hh: 150, num: "14", numSize: 170, t1: "PROMPT", t2: "14 tầng", tSize: 50, sub: "bộ đầy đủ của anh Hiếu", rows: [["01 · OUTPUT", ""], ["02 · SCENE", ""], ["…", ""]], rh: 40, bodyH: 150 });
		K(S_c(b14.n), [[1416, [100, 0, 100], "x"], [1428, s3(100), "h"]]); K(P_(b14.n), [[1416, [540, 240], "x"], [1428, [540, 300], "h"], [1452, [540, 300], "a"], [1457, [540, 210], "h"]]); opAll(b14.all, 1416, 1457, 2, 5); span(b14.n, 1416, 1457);
		var ck = markerT("A6 chip", "tặng kèm", 34, FB, WH, RD, 840, 118, { trk: -10 }); n = grpA("A6 chip", 840, 118, [ck.box, ck.t]); stampIn(n, 1442); opAll([ck.box, ck.t], 1442, 1457, 2, 5); span(n, 1442, 1457);
		var s12 = smallT("A6 nho 1", "bộ này được", 540, 1104); anMa(s12, [1418, 1423, 1439]); span(s12, 1413, 1455); outUp([s12], 1452, 3);
		m = markerT("A6 tang kem", "tặng kèm", 124, FB, INK, GR, 540, 1196); n = grpA("A6 tang kem", 540, 1196, [m.box, m.t]); poundIn(n, 1442, -80); opAll([m.box, m.t], 1442, 1455, 2, 3); span(n, 1442, 1455);

		// ===== 13 · A6 1456–1531 "khi đăng ký combo · level 1 · 2 · 3": 3 thẻ level (badge thật) trồi lên mờ, sáng lần lượt đúng số =====
		var LF = [1495, 1512, 1525];
		for (k = 0; k < 3; k++) {
			var lc = levelCard("A6 lv " + (k + 1), LVI[k], k + 1, 190 + k * 350, 255, 320, 200); var rim = shp(C, "A6 lv vien " + (k + 1)); addRect(rim, { w: 320, h: 200, r: 26, stroke: GR, sw: 5 }); pos(rim, 190 + k * 350, 255);
			n = grpA("A6 lv " + (k + 1), 190 + k * 350, 255, lc.all.concat([rim])); riseIn(n, 1456 + k * 3, 70);
			for (i = 0; i < lc.all.length; i++) { K(O_(lc.all[i]), [[1456 + k * 3, 0, "l"], [1459 + k * 3, 38, "h"], [LF[k], 38, "x"], [LF[k] + 3, 100, "h"], [1528, 100, "a"], [1531, 0, "h"]]); span(lc.all[i], 1456 + k * 3, 1531); }
			K(S_c(n), [[1456 + k * 3, s3(92), "x"], [1468 + k * 3, s3(100), "h"], [LF[k] - 1, s3(100), "h"], [LF[k], s3(100), "x"], [LF[k] + 4, s3(108), "e"], [LF[k] + 11, s3(100), "h"]]); span(n, 1456 + k * 3, 1531);
			K(O_(rim), [[LF[k], 0, "l"], [LF[k] + 2, 100, "h"], [1528, 100, "a"], [1531, 0, "h"]]); span(rim, LF[k], 1531);
		}
		var s13 = smallT("A6 nho 2", "khi đăng ký combo", 540, 1104); anMa(s13, [1456, 1460, 1466, 1473]); span(s13, 1456, 1531);
		var LT = ["level 1", "level 1 · 2", "level 1 · 2 · 3"];
		for (k = 0; k < 3; k++) { m = markerT("A6 lv chu " + k, LT[k], 112, FB, INK, GR, 540, 1196); n = grpA("A6 lv chu " + k, 540, 1196, [m.box, m.t]); if (k == 0) poundIn(n, LF[0], 80); else popIn(n, LF[k], 92); var f1 = k < 2 ? LF[k + 1] : 1531; spanAll([m.box, m.t, n], LF[k], f1); if (k == 0) opAll([m.box, m.t], LF[0], f1, 2, 0.01); }

		// ===== 14 · 1532–1555 "comment / COMBO": ô comment rơi xuống, gõ "combo", bấm gửi; marker pound DOWN =====
		var cb = rectL(C, "A6 o comment", { w: 840, h: 124, r: 62, fill: "#FFFFFF", px: 540, py: 300 }); fx(cb, "ADBE Drop Shadow", { "Opacity": 0.3 * 255, "Distance": 16, "Softness": 70, "Shadow Color": hex("#06191A"), "Direction": 180 });
		var av = ellL(C, "A6 avatar", { w: 76, fill: "#CFE9E0", px: 186, py: 300 }), ctx = T4("A6 go chu", "combo", 46, FS, INK, 0, 0, "l", -20), rct = rect(ctx); pos(ctx, 240 - rct.l, 300 - (rct.t + rct.h / 2)); typeOn(ctx, 1536, 2);
		var sbt = ellL(C, "A6 nut gui", { w: 88, fill: GR, px: 900, py: 300 }), sa = shp(C, "A6 nut gui mui ten"); addPath(sa, [[-14, 0], [14, 0]], { closed: false, stroke: INK, sw: 7, cap: 1, name: "a" }); addPath(sa, [[2, -13], [15, 0], [2, 13]], { closed: false, stroke: INK, sw: 7, cap: 1, join: 1, name: "b" }); pos(sa, 900, 300);
		var kc = [cb, av, ctx, sbt, sa]; var ncb = grpA("A6 comment", 540, 300, kc); var pgn = pressN(C, [sbt, sa], 900, 300, [1548], 88, "A6 gui bam"); pgn.parent = ncb; drop(ncb, kc, 1532, 1556, 1553); span(pgn, 1532, 1556);
		var s14 = smallT("A6 nho 3", "comment", 540, 1104); anMa(s14, [1532]); span(s14, 1532, 1556); outUp([s14], 1553, 3);
		m = markerT("A6 combo", "combo", 130, FB, INK, GR, 540, 1196); n = grpA("A6 combo", 540, 1196, [m.box, m.t]); poundIn(n, 1544, -90, 120); opAll([m.box, m.t], 1544, 1556, 2, 3); span(n, 1544, 1556);

		// ===== 15–16 · 1556–1689 link + ưu đãi =====
		var bn = rectL(C, "A6 nut link", { w: 720, h: 130, r: 65, fill: "#FFFFFF", px: 540, py: 300 }); fx(bn, "ADBE Drop Shadow", { "Opacity": 0.3 * 255, "Distance": 16, "Softness": 70, "Shadow Color": hex("#06191A"), "Direction": 180 });
		var bt = T4("A6 nut chu", "AI Media Mastery", 50, FB, INK, 0, 0, "c", -30); centerAt(bt, 505, 300);
		var aw = shp(C, "A6 mui ten cheo"); addPath(aw, [[-14, 14], [14, -14]], { closed: false, stroke: INK, sw: 7, cap: 1, name: "a" }); addPath(aw, [[-6, -14], [14, -14], [14, 6]], { closed: false, stroke: INK, sw: 7, cap: 1, join: 1, name: "b" }); pos(aw, 830, 300);
		var kb = [bn, bt, aw], nbn = grpA("A6 nut", 540, 300, kb); drop(nbn, kb, 1558, 1689); pressN(C, [nbn], 540, 300, [1579], 93, "A6 nut bam");
		var cur = cursorS(C, "A6 con tro"); cursorGo(C, cur, [[1562, [930, 560]], [1579, [600, 318]], [1600, [760, 470]]], [1579]); span(cur, 1562, 1625); K(O_(cur), [[1562, 0, "l"], [1565, 100, "h"], [1620, 100, "a"], [1625, 0, "h"]]);
		var ud = markerT("A6 chip uu dai", "ưu đãi", 34, FB, WH, RD, 850, 222, { trk: -10 }); n = grpA("A6 chip uu dai", 850, 222, [ud.box, ud.t]); stampIn(n, 1640); spanAll([ud.box, ud.t, n], 1640, 1689);
		var s15 = smallT("A6 nho 4", "hoặc nhấp vào", 540, 1104); anMa(s15, [1556, 1568, 1574]); span(s15, 1556, 1596); outUp([s15], 1592, 3);
		m = markerT("A6 link", "link dưới đây", 118, FB, INK, GR, 540, 1196); markerSweep(m, 1579, 9); spanAll([m.box, m.t], 1579, 1624); outUp([m.box, m.t], 1620, 4);
		var ar = shp(C, "A6 mui ten xuong"); addPath(ar, [[0, -30], [0, 28]], { closed: false, stroke: GR, sw: 10, cap: 1, name: "than" }); addPath(ar, [[-19, 10], [0, 30], [19, 10]], { closed: false, stroke: GR, sw: 10, cap: 1, join: 1, name: "dau" });
		pos(ar, 540, 1330); expr(P_(ar), "var f = time * 30 - 1590; value + [0, f < 0 ? 0 : Math.abs(Math.sin(f * 0.16)) * 14]"); opIO(ar, 1590, 1622, 3, 3);
		var s16 = smallT("A6 nho 5", "để được tư vấn thêm", 540, 1104); anMa(s16, [1594, 1598, 1604, 1609, 1613]); span(s16, 1594, 1624); outUp([s16], 1620, 4);
		var s17 = smallT("A6 nho 6", "và nhận", 540, 1104); anMa(s17, [1622, 1630]); span(s17, 1622, 1689);
		m = markerT("A6 uu dai", "ưu đãi", 140, FB, INK, GR, 540, 1196); n = grpA("A6 uu dai", 540, 1196, [m.box, m.t]); poundIn(n, 1640, 90, 120); spanAll([m.box, m.t, n], 1640, 1689); K(O_(m.box), [[1640, 0, "l"], [1642, 100, "h"]]); K(O_(m.t), [[1640, 0, "l"], [1642, 100, "h"]]);

		// ===== lần 3c · CHUYỂN CẢNH giữa 2 đoạn A-roll liền nhau (cắt khung 1,87 s = f56 và 51,23 s = f1537) — Việt: "sửa transition cho mượt, có thể match cut
		// hoặc lấy dấu x trong logo magentx bay ngang chắn màn hình cho mask transition, từ đoạn hook về đoạn sau hơi khựng"
		// → chữ X brand (3 mảnh) bay ngang từ trái vào, phóng to theo hàm mũ quanh THÂN cánh lớn (200, 220) tới 1800 % (cánh phủ kín khung):
		//   trước cắt: trong X là khung MỚI (giữ ở frame cắt), sau cắt: ngoài X là khung CŨ (giữ ở frame trước cắt) → không khựng; viền mint mảnh + motion blur.
		$.evalFile(R5 + "_AE/script/jsx/xpoly.jsx");
		function xShape(nm, fill, strokeCol) { var xl = shp(C, nm); for (var a = 0; a < XPOLY.length; a++) addPath(xl, XPOLY[a], fill ? { closed: true, fill: fill, name: "manh " + a } : { closed: true, stroke: strokeCol, sw: 5, join: 1, name: "manh " + a }); T(xl).property("ADBE Anchor Point").setValue([200, 220]); return xl; }
		function xMotion(xl, f0, f1) {
			var p = "var f = time * 30, p = Math.min(1, Math.max(0, (f - " + f0 + ") / " + (f1 - f0) + ")); var q = 1 - Math.pow(1 - p, 3); ";
			expr(P_(xl), p + "[-350 + 890 * q, 1100 - 140 * q]"); expr(S_c(xl), p + "var s = 22 * Math.pow(1800 / 22, p * p * (3 - 2 * p)); [s, s]"); expr(R_(xl), p + "-25 + 25 * q");
			xl.inPoint = F(f0); xl.outPoint = F(f1);
		}
		function stackAbove(base, ls) { var below = base; for (var j = 0; j < ls.length; j++) { if (!ls[j]) continue; ls[j].moveBefore(below); below = ls[j]; } }
		function xWipe(fc, base) {
			var f0 = fc - 7, f1 = fc + 8;
			var xm = xShape("XW " + fc + " · X matte", "#FFFFFF"); xMotion(xm, f0, f1);
			var bF = add(C, G, "XW " + fc + " · khung moi (giu)"); bF.audioEnabled = false; bF.timeRemapEnabled = true; bF.property("ADBE Time Remapping").expression = "" + F(fc); linkGoc(bF); bF.inPoint = F(f0); bF.outPoint = F(fc); bF.setTrackMatte(xm, TrackMatteType.ALPHA);
			var aF = add(C, G, "XW " + fc + " · khung cu (giu)"); aF.audioEnabled = false; aF.timeRemapEnabled = true; aF.property("ADBE Time Remapping").expression = "" + F(fc - 1); linkGoc(aF); aF.inPoint = F(fc); aF.outPoint = F(f1); aF.setTrackMatte(xm, TrackMatteType.ALPHA_INVERTED);
			var rim = xShape("XW " + fc + " · vien mint", null, GR); xMotion(rim, f0, f1);
			for (var a = 1; a <= XPOLY.length; a++) { try { rim.property("ADBE Root Vectors Group").property(a).property("ADBE Vectors Group").property("ADBE Vector Graphic - Stroke").property("ADBE Vector Stroke Width").expression = "5 * 100 / Math.max(1, transform.scale[0])"; } catch (e7) { log("vien X: " + e7.toString()); } }
			fx(rim, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 24, "Glow Intensity": 1.1, "Composite Original": 1 });
			expr(O_(rim), "var f = time * 30; 100 * Math.min(1, Math.max(0, (" + f1 + " - 3 - f) / 4))");
			xm.enabled = false; stackAbove(base, [bF, aF, rim]);
			return [xm, bF, aF, rim];
		}
		xWipe(56, HFR[HFR.length - 1]); xWipe(1537, gL);

		// ===== CTA lần 3 (Việt: "glow viền nhân vật loé sáng màu xanh mint lúc nói đến từ ưu đãi" — "ưu" 54,68 s = f1640) =====
		// silhouette từ matte RVM → tô mint (Tint) + blur + glow, hoà Screen; lớp người cắt đặt ngay trên nên chỉ còn quầng sáng quanh viền
		var halo = add(C, ACTA, "A6 vien sang mint (matte RVM)"); halo.startTime = F(1600); linkGoc(halo); halo.inPoint = F(1630); halo.outPoint = F(1689);
		fx(halo, "ADBE Tint", { "Map Black To": hex("#000000"), "Map White To": hex("#00F7A9"), "Amount to Tint": 100 });
		fx(halo, "ADBE Gaussian Blur 2", { "Blurriness": 26, "Repeat Edge Pixels": 0 }); fx(halo, "ADBE Glo2", { "Glow Threshold": 30, "Glow Radius": 60, "Glow Intensity": 1.4, "Composite Original": 1 });
		// lần 3b (Việt: "glow quét từ trên xuống 1 lượt chứ ko phải sáng lên rồi đứng yên"): quầng mint chỉ hiện trong 1 dải sáng mềm chạy từ trên đỉnh đầu xuống hết người
		halo.blendingMode = BlendingMode.SCREEN;
		var band = rectL(C, "A6 dai quet glow (matte)", { w: 1500, h: 320, r: 0, fill: "#FFFFFF", px: 540, py: 180 }); fx(band, "ADBE Gaussian Blur 2", { "Blurriness": 120, "Repeat Edge Pixels": 0 });
		K(P_(band), [[1638, [540, 180], "s"], [1664, [540, 2150], "h"]]); band.inPoint = F(1636); band.outPoint = F(1668);
		halo.setTrackMatte(band, TrackMatteType.ALPHA); band.enabled = false; halo.inPoint = F(1636); halo.outPoint = F(1668);
		var pc6 = personCut("A6", G, ACTA, 0, 1600); linkGoc(pc6.p); linkGoc(pc6.m); pc6.p.inPoint = F(1630); pc6.p.outPoint = F(1689); pc6.m.inPoint = F(1630); pc6.m.outPoint = F(1689);
		stackAboveGoc([halo, pc6.m, pc6.p]);

		// ---- lần 3 · KHÔNG CHUYỂN ĐỘNG CHẾT: chữ nhỏ trôi lên chậm; mọi cụm marker / thẻ UI phóng chậm + trôi nổi (bỏ qua lớp đã có expression quỹ đạo) ----
		var NL = [];
		for (i = 1; i <= C.numLayers; i++) { l = C.layer(i); if (/· marker$/.test(l.name) && !l.parent) NL.push(l); }
		for (i = 0; i < NL.length; i++) { var bx = NL[i], tn = bx.name.replace(/ · marker$/, ""), tx = null; for (k = 1; k <= C.numLayers; k++) if (C.layer(k).name == tn && C.layer(k) instanceof TextLayer) { tx = C.layer(k); break; }
			var bp = bx.sourceRectAtTime(bx.inPoint, false), gp = P_(bx).valueAtTime(bx.inPoint, false); var gn = nul(C, tn + " · cum"); pos(gn, 540, gp[1]); gn.inPoint = bx.inPoint; gn.outPoint = bx.outPoint; bx.parent = gn; if (tx) tx.parent = gn; }
		var nlv = 0, nfl = 0;
		for (i = 1; i <= C.numLayers; i++) {
			l = C.layer(i);
			if (l instanceof TextLayer && /^(H\d|A\d) nho/.test(l.name)) { expr(P_(l), "value + [0, -Math.max(0, time - inPoint) * 6]"); continue; }
			if (!l.nullLayer) continue;
			if (/· (cum|the)$/.test(l.name)) {
				if (S_c(l).expression == "") { live(l, 1.2); nlv++; }
				if (P_(l).expression == "") { floatE(l, 3, 1.1, i % 7); nfl++; }
			}
		}
		log("song: live " + nlv + ", troi " + nfl);

		// ---- hoàn thiện: glow mức 2 cho chữ trắng nhỏ / to, motion blur (trừ người cắt + matte), bóng mức 2 ----
		var ng = 0; for (i = 1; i <= C.numLayers; i++) { var tl = C.layer(i); if (tl instanceof TextLayer && /^(H\d|A\d) (nho|dai ngan)/.test(tl.name)) { textGlow9(tl, GLOW_CHU); ng++; } }
		mblurAll(C); C.shutterAngle = 120; C.shutterPhase = -60;   /* lần 3d: motion blur nhẹ hơn (Việt) */
		for (i = 1; i <= C.numLayers; i++) { l = C.layer(i); if (/· (nguoi|matte RVM)$/.test(l.name) || /flash|nen toi|mo day/.test(l.name) || /^XW \d+ · (X matte|khung)/.test(l.name)) l.motionBlur = false; }   /* matte X phóng to rất nhanh: motion blur làm nhoè alpha cả khung → tắt */
		var nb = shadowsV4(C); app.project.save(); log("P1v3_AROLL: " + C.numLayers + " layer, glow chu " + ng + ", bong " + nb);
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("p1v2");
})();
