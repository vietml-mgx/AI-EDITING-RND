// TRAM 4 · Phase 2 lần 2 — sửa theo QC Việt: "cách sắp xếp các UI CHƯA HỢP LÍ, chữ đặt quá thấp và quá xa nhau, tự qc lại so với trong các ref trong kho insta".
// Đối chiếu ref IG (118 ant.lon, 064, 060, 112 tseily): chữ lên NGỰC (dòng nhỏ 1104 / dòng to 1236 ≈ 57–64 % cao), 2 dòng sát nhau;
// UI gom thành 1 khối kính iOS rõ ràng ở dải TRÊN ĐẦU (y ~140–430), rơi xuống kiểu thông báo, đổi cùng lúc với cụm chữ.
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
// Phase 3 lần 9 (15/11, Việt chọn bản A + glow chữ mức 2): đoạn A5 dựng bằng buildA5_9 của p3_a5_lan9.jsx (chỉ nạp hàm), chữ A-roll CẢ VIDEO glow mức 2
$.global.A5_LIB = true; $.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/p3_a5_lan9.jsx"); $.global.A5_LIB = false;
var GLOW_CHU = 2;
(function () {
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/4/_AE/TRAM4.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; W = 1080; H = 1920;
		var A = findItem("tram_ai_draft480_A.mp4"), B = findItem("tram_ai_hd1080_B.mp4"), G = findItem("GOC");
		C = newComp("P2_AROLL", W, H, D4, "2_PHASE2"); C.motionBlur = true; C.shutterAngle = 180; C.shutterPhase = -90;
		var gL = add(C, G, "GOC"); gL.audioEnabled = false;
		var k, i;
		// ===== A1 · 0–129 =====
		var s1 = small("A1 nho 1", "học khoá", [0, 8], anMa, 0, 44);
		var b1 = big("A1 to 1", "AI Media Mastery", [12, 19, 26], anRise4, 10, 66, GR, 112);
		var s1b = small("A1 nho 2", "rồi mới biết", [42, 46, 50], anRise4, 42, 66); outUp([s1], 40, 4); outUp([s1b, b1], 62, 4);
		small("A1 nho 3", "model xịn chưa chắc", [67, 73, 82, 86], anMa, 66, 129);
		big("A1 to 2", "video đẹp", [98, 103], anPop4, 97, 129, RD);
		var g = glass("A1 the ket qua", 860, 210, 48, 540, 300), th = clipIn("A1 the clip", A, 160, 160, 28, 218, 300, 67, 0.4, true);
		var t1 = uiT("A1 the ten", "Seedance 2.5", 48, FS, INK, 322, 292), t2 = uiT("A1 the phu", "1080p · 10 giây", 34, FM, GREY, 322, 342);
		var pr = rectL(C, "A1 nhan do", { w: 210, h: 76, r: 38, fill: RD, px: 840, py: 300 }), prt = T4("A1 nhan do chu", "chưa đẹp", 36, FS, WH, 840, 313, "c", -20);
		var pn = grp("A1 nhan", 840, 300, [pr, prt]); K(S_c(pn), [[103, s3(50), "g"], [113, s3(100), "h"]]); K(O_(pr), [[103, 0, "l"], [105, 100, "h"]]); K(O_(prt), [[103, 0, "l"], [105, 100, "h"]]);
		var kA1 = [g[0], g[1], th, t1, t2]; drop(grp("A1 the", 540, 300, [g[0], g[1], th, t1, t2, pn]), kA1, 67, 129); span(pr, 103, 129); span(prt, 103, 129); span(pn, 103, 129);
		// ===== A2 · 316–461 =====
		var s3_ = small("A2 nho 1", "video AI", [318, 325], anMa, 316, 349);
		var b3 = big("A2 to 1", "đẹp hay xấu", [331, 337, 340], anRise4, 330, 349, WH); paint(b3, "đẹp", GR); paint(b3, "xấu", RD); outUp([s3_, b3], 345, 4);
		small("A2 nho 2", "phụ thuộc vào", [347, 353, 357], anRise4, 347, 461);
		pillRow("A2 pill", ["ảnh input", "prompt", "model"], [386, 416, 445], YS + 84, GR, INK, 461);
		var CD = [["A2 dep", 350, B, 1.0, false, "đẹp", GRD, "v", 329], ["A2 xau", 730, A, 1.4, true, "xấu", RD, "x", 338]];
		for (k = 0; k < 2; k++) {
			var q = CD[k], x = q[1], gg = glass(q[0] + " kinh", 340, 280, 40, x, 285), cl = clipIn(q[0] + " clip", q[2], 308, 196, 26, x, 255, q[8], q[3], q[4]);
			var lb = T4(q[0] + " nhan", q[5], 44, FS, q[6], x, 400, "c", -20), bd = badge(q[0] + " dau", x + 150, 152, q[8] + 4, q[7], 60);
			var kk = [gg[0], gg[1], cl, lb, bd]; drop(grp(q[0], x, 285, kk), kk, q[8], 461, 380);
		}
		// ===== A3 · 671–761 =====
		var s5 = small("A3 nho 1", "input", [677], anMa, 673, 704);
		var b5 = big("A3 to 1", "chuẩn rồi", [683, 689], anPop4, 682, 704, GR); outUp([s5, b5], 701, 4);
		small("A3 nho 2", "cứ chọn model", [706, 710, 717], anMa, 705, 761);
		big("A3 to 2", "xịn nhất?", [724, 731], anCut, 723, 761, RD);
		var g3 = glass("A3 the input", 640, 150, 75, 540, 300), g3t = uiT("A3 the chu", "ảnh input", 50, FS, INK, 268, 318), tg = toggleS(C, "A3 cong tac", 720, 300, false, 683);
		var tgn = grp("A3 cong tac to", 720, 300, tg.all); sc(tgn, 135);
		var k3 = [g3[0], g3[1], g3t].concat(tg.all); drop(grp("A3 input", 540, 300, [g3[0], g3[1], g3t, tgn]), k3, 673, 761, 701);
		var g4 = glass("A3 danh sach", 640, 290, 44, 540, 285), hd = uiT("A3 tieu de", "chọn model", 32, FM, GREY, 252, 186), RN = ["Seedance 2.5", "Omni Flash 1.2", "Kling"], RY = [240, 307, 374];
		var hl = rectL(C, "A3 dong chon", { w: 596, h: 60, r: 30, fill: GR, px: 540, py: RY[0] }); op(hl, 42); K(P_(hl), [[716, [540, RY[0]], "m"], [726, [540, RY[1]], "m"], [736, [540, RY[2]], "m"], [744, [540, RY[0]], "h"]]);
		var k4 = [g4[0], g4[1], hd, hl];
		for (i = 0; i < 3; i++) { k4.push(dot("A3 cham " + i, 268, RY[i], 20, GRD)); k4.push(uiT("A3 dong " + i, RN[i], 44, FS, INK, 294, RY[i] + 15)); }
		var q3 = ellL(C, "A3 hoi nen", { w: 78, fill: RD, px: 846, py: 152 }), q3t = T4("A3 hoi chu", "?", 50, FB, WH, 846, 170, "c", 0), qn = grp("A3 hoi", 846, 152, [q3, q3t]);
		K(S_c(qn), [[746, s3(40), "g"], [756, s3(100), "h"]]); K(O_(q3), [[746, 0, "l"], [748, 100, "h"]]); K(O_(q3t), [[746, 0, "l"], [748, 100, "h"]]);
		drop(grp("A3 list", 540, 285, k4.concat([qn])), k4, 706, 761); span(q3, 746, 761); span(q3t, 746, 761); span(qn, 746, 761);
		// ===== A4 · 839–884 =====
		small("A4 nho", "mỗi model", [840, 844], anMa, 839, 884);
		var b7 = big("A4 to", "thế mạnh riêng", [862, 866, 871], anRise4, 861, 884, WH); anSweep(b7, GR, 866, 12);
		var CH = ["Seedance 2.5", "Omni Flash 1.2", "Kling"], ws = [], tot = 0;
		for (i = 0; i < 3; i++) { ws.push(chipW(CH[i], 38)); tot += ws[i]; } tot += 2 * 16; var cx = 540 - tot / 2;
		for (i = 0; i < 3; i++) {
			var mx = cx + ws[i] / 2, gk = glass("A4 chip " + i, ws[i], 100, 50, mx, 340), dk = dot("A4 cham " + i, mx - ws[i] / 2 + 40, 340, 22, GRD), tk = uiT("A4 ten " + i, CH[i], 38, FS, INK, mx - ws[i] / 2 + 62, 353);
			drop(grp("A4 chip " + i, mx, 340, [gk[0], gk[1], dk, tk]), [gk[0], gk[1], dk, tk], 846 + i * 5, 884); cx += ws[i] + 16;
		}
		// ===== A5 · 1215–1375 — LẦN 9 bản A (Việt chọn 15/11): thẻ to + kính đặc, credit đỏ + chip, vòng giờ dày + kim, thẻ lỗi lật đỏ SAU ĐẦU + pound,
		//        zoom nhẹ quanh giữa người @1301 (lò xo êm), pill đang nói = đỏ. Bản lần 8 cũ: xem p2_aroll_v2.jsx trước 15/11 9h40 (QC\PHASE 3\9)
		buildA5_9(ST9.A, true, GLOW_CHU, G); punchA5_9(gL);
		// ===== A6 · 1520–1632 =====
		var s10 = small("A6 nho 1", "comment", [1520], anMa, 1520, 1550);
		var b10 = big("A6 to 1", "Mastery", [1531], anPop4, 1530, 1550, GR); outUp([s10, b10], 1546, 4);
		var s11 = small("A6 nho 2", "hoặc nhấn vào", [1549, 1553, 1559], anMa, 1548, 1580);
		big("A6 to 2", "link bên dưới", [1562, 1566, 1569], anRise4, 1561, 1632, GR); outUp([s11], 1577, 4);
		small("A6 nho 3", "để biết thêm thông tin", [1579, 1584, 1588, 1591, 1595], anMa, 1579, 1632);
		var ar = shp(C, "A6 mui ten"); addPath(ar, [[0, -30], [0, 28]], { closed: false, stroke: GR, sw: 9, cap: 1, name: "than" }); addPath(ar, [[-19, 10], [0, 30], [19, 10]], { closed: false, stroke: GR, sw: 9, cap: 1, join: 1, name: "dau" });
		pos(ar, 540, 1322); expr(P_(ar), "var f = time * 30 - 1572; value + [0, f < 0 ? 0 : Math.abs(Math.sin(f * 0.16)) * 14]"); fx(ar, "ADBE Drop Shadow", { "Opacity": 100, "Distance": 3, "Softness": 20, "Shadow Color": hex("#000000"), "Direction": 180 });
		K(O_(ar), [[1572, 0, "l"], [1576, 100, "h"]]); span(ar, 1572, 1632);
		var gc = glass("A6 o comment", 820, 130, 65, 540, 300), av = dot("A6 avatar", 196, 300, 76, "#C9D3D1"), tc = uiT("A6 go chu", "Mastery", 48, FS, INK, 252, 317);
		selX(tc, "GO CHU", { "ADBE Text Opacity": 0 }, "var f = time * 30; var T = 1532 + (textIndex - 1) * 2; f < T ? 100 : 0;", 1);
		var sb = ellL(C, "A6 nut gui", { w: 84, fill: GR, px: 884, py: 300 }), sa = shp(C, "A6 nut gui mui ten"); addPath(sa, [[-14, 0], [14, 0]], { closed: false, stroke: INK, sw: 7, cap: 1, name: "a" }); addPath(sa, [[2, -13], [15, 0], [2, 13]], { closed: false, stroke: INK, sw: 7, cap: 1, join: 1, name: "b" }); pos(sa, 884, 300);
		var k10 = [gc[0], gc[1], av, tc, sb, sa]; drop(grp("A6 comment", 540, 300, k10), k10, 1520, 1632, 1549);
		var gb = glass("A6 nut link", 700, 130, 65, 540, 300), bt = T4("A6 nut chu", "AI Media Mastery", 50, FB, INK, 505, 318, "c", -30);
		var aw = shp(C, "A6 nut mui ten cheo"); addPath(aw, [[-14, 14], [14, -14]], { closed: false, stroke: INK, sw: 7, cap: 1, name: "a" }); addPath(aw, [[-6, -14], [14, -14], [14, 6]], { closed: false, stroke: INK, sw: 7, cap: 1, join: 1, name: "b" }); pos(aw, 810, 300);
		var bnN = grp("A6 nut", 540, 300, [gb[0], gb[1], bt, aw]); drop(bnN, [gb[0], gb[1], bt, aw], 1554, 1632); pressN(C, [bnN], 540, 300, [1567], 93, "A6 nut bam");
		var cur = cursorS(C, "A6 con tro"); cursorGo(C, cur, [[1556, [930, 560]], [1567, [600, 318]], [1586, [760, 470]]], [1567]); span(cur, 1556, 1632);
		// chữ A-roll cả video: blur viền nhẹ + glow quầng rộng mức 2 (Việt chốt 15/11) — A5 đã có trong buildA5_9
		var ng = 0; for (i = 1; i <= C.numLayers; i++) { var tl = C.layer(i); if (!(tl instanceof TextLayer) || !/^A\d (nho|to)( |$)/.test(tl.name)) continue; if (tl.property("ADBE Effect Parade").property("GLOW NHE (Viet)")) continue; textGlow9(tl, GLOW_CHU); ng++; }
		mblurAll(C); try { C.layer("A5 nguoi truoc the loi").motionBlur = false; C.layer("A5 matte nguoi (RVM)").motionBlur = false; } catch (e6) { log("mb nguoi: " + e6.toString()); }
		var nb = shadowsV4(C); app.project.save(); log("P2_AROLL v5 (lan 9): " + C.numLayers + " layer, " + nb + " drop shadow muc 2, glow chu them " + ng);
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("p2v2");
})();
