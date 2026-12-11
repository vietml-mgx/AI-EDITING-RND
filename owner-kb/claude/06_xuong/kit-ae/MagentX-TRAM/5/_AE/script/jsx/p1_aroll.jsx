// TRAM 5 · PHASE 1 · A-roll: chữ 2 tầng ở ngực + UI kính iOS ở dải trên đầu — giữ DNA bản chốt TRAM 4 (Việt chốt 15/11)
//  · chữ Bricolage: nhỏ 64 trắng (y 1104) + to 130/112 (y 1236), xanh = đúng #00F7A9, đỏ = sai #EE254F, glow chữ mức 2, bóng mức 2
//  · UI = 1 khối kính trắng đặc (ST9.A, bản Việt chọn ở TRAM 4 lần 9) rơi xuống kiểu thông báo, đổi cùng cụm chữ, easing gia tốc rồi thả
//  · MG / thẻ tròn (nền đen trong bản cắt thô) để Phase 2
// Mốc frame (30 fps) lấy từ Whisper từng từ (giong_16k.json). Bản cắt thô 1440×2560 → comp 1080×1920 (75 %).
$.global.A5_LIB = true; $.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/p3_a5_lan9.jsx"); $.global.A5_LIB = false;
var D5 = 1689, GLOW_CHU = 2, R5 = "G:/Duc Viet/MagentX/TRAM/5/";
function glassA(nm, w, h, r, x, y) { return glass9(nm, w, h, r, x, y, ST9.A); }
function bar(nm, w, x, y, col, o) { var l = rectL(C, nm, { w: w, h: 14, r: 7, fill: col || GREY, px: x, py: y }); op(l, o === undefined ? 32 : o); return l; }
function ln(nm, pts, col, sw) { var l = shp(C, nm); addPath(l, pts, { closed: false, stroke: col, sw: sw || 8, cap: 1, join: 1, name: "net" }); return l; }
function clipIn5(nm, item, w, h, r, x, y, f, t0, bad, dy) { var v = vcardS(C, nm, item, w, h, r, { mosaic: bad ? 22 : 0, blur: bad ? 2.5 : 0, dy: dy || 0 }); v.clip.startTime = F(f) - (t0 || 0); var l = add(C, v.comp, nm + " · clip"); pos(l, x, y); return l; }
function fitImg(nm, item, maxW, maxH, x, y) { var l = add(C, item, nm); sc(l, Math.min(maxW / item.width, maxH / item.height) * 100); pos(l, x, y); return l; }
(function () {
	try {
		var pf = new File(R5 + "_AE/TRAM5.aep");
		if (pf.exists) { if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf); }
		else { try { if (app.project) app.project.close(CloseOptions.SAVE_CHANGES); } catch (e0) { } app.newProject(); app.project.save(pf); }
		FPS = 30; W = 1080; H = 1920;
		try { app.project.bitsPerChannel = 16; } catch (e1) { }
		// ---- nguồn ----
		var src = findItem("cat_tho.mp4") || importFile(R5 + "cat_tho.mp4", "1_NGUON");
		var OUTD = findItem("OUTPUT DEP.mp4") || importFile(R5 + "OUTPUT DEP.mp4", "1_NGUON");
		var LOGO = findItem("AIMM_decor2_trim.png") || importFile(R5 + "_AE/logo/AIMM_decor2_trim.png", "1_NGUON");
		var G = findItem("GOC");
		if (!G) { G = newComp("GOC", W, H, D5, "1_NGUON"); var gs = add(G, src, "cat_tho"); sc(gs, W / src.width * 100); pos(gs, W / 2, H / 2); }
		C = newComp("P1_AROLL", W, H, D5, "2_PHASE1"); C.motionBlur = true;
		var gL = add(C, G, "GOC"); gL.audioEnabled = false;
		var k, i;

		// ===== A1 · 0–239 (hook) — cận 0–56 chỉ chữ (đầu sát mép trên); từ 58 có UI =====
		var s1 = small("A1 nho 1", "mình từng đi xin", [0, 9, 22, 27], anMa, 0, 60);
		var b1 = big("A1 to 1", "prompt khắp nơi", [30, 37, 44], anRise4, 29, 60, WH, 112); outUp([s1, b1], 55, 4);
		var s2 = small("A1 nho 2", "cho tới khi đi học", [58, 61, 64, 71, 79], anMa, 58, 117);
		var b2 = big("A1 to 2", "AI Media Mastery", [83, 89, 100], anRise4, 82, 117, GR, 112); outUp([s2, b2], 113, 4);
		var gA = glass9("A1 the AIMM", 600, 190, 56, 540, 300, ST9.B), lg = fitImg("A1 logo AIMM", LOGO, 480, 130, 540, 300);   /* logo màu chữ trắng → kính tối MagentX (ST9.B) */
		fx(lg, "ADBE Glo2", { "Glow Threshold": 55, "Glow Radius": 30, "Glow Intensity": 0.6, "Composite Original": 1 });
		drop(grp("A1 AIMM", 540, 300, [gA[0], gA[1], lg]), [gA[0], gA[1], lg], 80, 117, 112);
		var s3a = small("A1 nho 3", "mình mới hiểu", [118, 122, 125], anMa, 118, 154);
		var b3a = big("A1 to 3", "vì sao", [133, 149], anRise4, 132, 154, WH); outUp([s3a, b3a], 152, 4);
		var s3b = small("A1 nho 4", "copy prompt", [156, 166], anMa, 156, 186);
		var b3b = big("A1 to 4", "y chang", [173, 179], anPop4, 172, 186, GR); outUp([s3b, b3b], 184, 4);
		// 2 thẻ prompt: thẻ trái hiện ở "vì sao", thẻ phải trượt ra ở "copy", chip "=" ở "y chang"
		var PC = [["A1 prompt goc", 300, 133], ["A1 prompt copy", 780, 158]];
		for (k = 0; k < 2; k++) {
			var q = PC[k], gq = glassA(q[0] + " kinh", 420, 230, 44, q[1], 300);
			var hq = uiT(q[0] + " tieu de", "prompt", 34, FS, INK, q[1] - 170, 238), bq = [bar(q[0] + " dong 1", 330, q[1] - 15, 290), bar(q[0] + " dong 2", 290, q[1] - 35, 322), bar(q[0] + " dong 3", 200, q[1] - 80, 354)];
			var kq = [gq[0], gq[1], hq].concat(bq), nq = grp(q[0], q[1], 300, kq);
			if (k == 0) drop(nq, kq, q[2], 186, 184);
			else { K(P_(nq), [[q[2], [300, 300], "g"], [q[2] + 12, [780, 300], "h"]]); K(S_c(nq), [[q[2], s3(92), "g"], [q[2] + 12, s3(100), "h"]]); for (i = 0; i < kq.length; i++) { K(O_(kq[i]), [[q[2], 0, "l"], [q[2] + 4, 100, "h"], [184, 100, "a"], [189, 0, "h"]]); span(kq[i], q[2], 189); } span(nq, q[2], 189); }
		}
		var eqB = ellL(C, "A1 bang nen", { w: 76, fill: GR, px: 540, py: 300 }), eqT = T4("A1 bang chu", "=", 58, FB, INK, 540, 320, "c", 0), eqN = grp("A1 bang", 540, 300, [eqB, eqT]);
		K(S_c(eqN), [[173, s3(40), "g"], [183, s3(100), "h"]]); for (i = 0; i < 2; i++) { var le = [eqB, eqT][i]; K(O_(le), [[173, 0, "l"], [175, 100, "h"], [184, 100, "a"], [189, 0, "h"]]); span(le, 173, 189); } span(eqN, 173, 189);
		var s3c = small("A1 nho 5", "mà video ra vẫn", [187, 197, 205, 212], anMa, 187, 239);
		big("A1 to 5", "không giống", [219, 226], anPop4, 218, 239, RD);
		// 2 thẻ video: gốc (đẹp) ↔ của mình (placeholder vỡ ô — Việt thay sau)
		var CD = [["A1 video goc", 330, OUTD, 4.0, false, "video gốc", GRD, "v", 189, 205], ["A1 video minh", 750, OUTD, 4.0, true, "của mình", RD, "x", 197, 219]];   /* shot 3 của OUTPUT ĐẸP (cận mặt nắng ấm) */
		for (k = 0; k < 2; k++) {
			var c = CD[k], gg = glassA(c[0] + " kinh", 360, 290, 40, c[1], 290), cl = clipIn5(c[0] + " clip", c[2], 326, 206, 26, c[1], 258, c[8], c[3], c[4], 80);
			var lb = T4(c[0] + " nhan", c[5], 42, FS, c[6], c[1], 410, "c", -20), bd = badge(c[0] + " dau", c[1] + 158, 158, c[9], c[7], 60);
			var kk = [gg[0], gg[1], cl, lb]; drop(grp(c[0], c[1], 290, kk.concat([bd])), kk, c[8], 239); span(bd, c[9], 239);
		}

		// ===== A2 · 526–552 "sau này mình mới biết" — bóng đèn kính =====
		small("A2 nho", "sau này", [527, 532], anMa, 526, 552);
		big("A2 to", "mình mới biết", [535, 538, 543], anRise4, 534, 552, WH);
		var gb = glassA("A2 den kinh", 170, 170, 85, 540, 290), bu = ellL(C, "A2 bong den", { w: 70, fill: GR, px: 540, py: 280 }), bs = rectL(C, "A2 de den", { w: 34, h: 18, r: 6, fill: INK, px: 540, py: 330 });
		fx(bu, "ADBE Glo2", { "Glow Threshold": 30, "Glow Radius": 40, "Glow Intensity": 1.2, "Composite Original": 1 }); K(O_(bu), [[535, 30, "h"], [536, 100, "h"]]);
		var kb = [gb[0], gb[1], bu, bs]; drop(grp("A2 den", 540, 290, kb), kb, 529, 552);

		// ===== A3 · 751–824 "vấn đề không nằm ở dài hay ngắn, mà nằm ở cấu trúc" =====
		var s5 = small("A3 nho 1", "không nằm ở", [763, 769, 775], anMa, 752, 800);
		var b5 = big("A3 to 1", "dài hay ngắn", [779, 784, 788], anRise4, 778, 800, WH); outUp([s5, b5], 797, 4);
		small("A3 nho 2", "mà nằm ở", [800, 803, 809], anMa, 800, 824);
		var b6 = big("A3 to 2", "cấu trúc", [812, 817], anPop4, 811, 824, GR);
		var g3 = glassA("A3 the", 720, 250, 50, 540, 290);
		var d1 = uiT("A3 nhan dai", "dài", 38, FS, INK, 220, 262), d2 = uiT("A3 nhan ngan", "ngắn", 38, FS, INK, 220, 336);
		var r1 = rectL(C, "A3 thanh dai", { w: 400, h: 30, r: 15, fill: GREY, px: 530, py: 250 }), r2 = rectL(C, "A3 thanh ngan", { w: 150, h: 30, r: 15, fill: GREY, px: 405, py: 324 });
		op(r1, 45); op(r2, 45); K(S_c(r1), [[779, [0, 100, 100], "g"], [791, [100, 100, 100], "h"]]); K(S_c(r2), [[788, [0, 100, 100], "g"], [798, [100, 100, 100], "h"]]);
		try { T(r1).property("ADBE Anchor Point").setValue([-200, 0]); pos(r1, 330, 250); T(r2).property("ADBE Anchor Point").setValue([-75, 0]); pos(r2, 330, 324); } catch (e3) { log("anchor thanh: " + e3.toString()); }
		var xb = badge("A3 dau sai", 800, 290, 796, "x", 70);
		var grp1 = [d1, d2, r1, r2]; for (i = 0; i < grp1.length; i++) { K(O_(grp1[i]), [[752, 0, "l"], [756, 100, "h"], [806, 100, "a"], [810, 0, "h"]]); span(grp1[i], 752, 810); }
		K(O_(xb), [[806, 100, "a"], [810, 0, "h"]]); span(xb, 796, 810); grp1.push(xb);
		// cấu trúc: 3 lớp xếp tầng (xanh) + dấu tích
		var ly = [];
		for (i = 0; i < 3; i++) { var lr = rectL(C, "A3 tang " + (i + 1), { w: 300 - i * 40, h: 46, r: 14, fill: i == 0 ? GR : (i == 1 ? "#7FF2CB" : "#C4F7E5"), px: 470, py: 350 - i * 58 }); K(O_(lr), [[812 + i * 3, 0, "l"], [815 + i * 3, 100, "h"]]); K(P_(lr), [[812 + i * 3, [470, 380 - i * 58], "g"], [824 + i * 3, [470, 350 - i * 58], "h"]]); span(lr, 812, 824); ly.push(lr); }
		var vb = badge("A3 dau dung", 760, 290, 818, "v", 76); span(vb, 818, 824);
		var k3 = [g3[0], g3[1]].concat(grp1).concat(ly).concat([vb]); drop(grp("A3 cau truc", 540, 290, k3), [g3[0], g3[1]], 752, 824);

		// ===== A4 · 1047–1164 "mỗi tầng một việc nên AI không phải đoán. sai tầng nào thì sửa đúng tầng đó" =====
		var s7 = small("A4 nho 1", "mỗi tầng", [1049, 1054], anMa, 1048, 1067);
		var b7 = big("A4 to 1", "một việc", [1058, 1062], anRise4, 1057, 1067, WH); outUp([s7, b7], 1065, 4);
		var s8 = small("A4 nho 2", "nên AI", [1068, 1075], anMa, 1068, 1108);
		var b8 = big("A4 to 2", "không phải đoán", [1082, 1090, 1095], anRise4, 1081, 1108, GR, 112); outUp([s8, b8], 1106, 4);
		var s9 = small("A4 nho 3", "sai tầng nào", [1111, 1118, 1123], anMa, 1110, 1164); paint(s9, "sai", RD);
		var b9 = big("A4 to 3", "sửa đúng tầng đó", [1136, 1142, 1148, 1154], anRise4, 1135, 1164, WH, 112); paint(b9, "đúng", GR);
		var TN = ["nhân vật", "bối cảnh", "ánh sáng", "góc máy", "diễn xuất", "âm thanh"], RY4 = [], g4 = glassA("A4 the tang", 640, 340, 44, 540, 280), k4 = [g4[0], g4[1]];
		var h4 = uiT("A4 tieu de", "prompt phân tầng", 30, FM, GREY, 250, 148); k4.push(h4);
		for (i = 0; i < 6; i++) {
			var yy = 186 + i * 46; RY4.push(yy);
			var hlr = rectL(C, "A4 nen tang " + i, { w: 580, h: 40, r: 20, fill: GR, px: 540, py: yy }); op(hlr, 0);
			var fl = 1049 + i * 3; K(O_(hlr), [[fl, 0, "l"], [fl + 3, 34, "m"], [fl + 12, 14, "h"]]);
			var dt = dot("A4 cham " + i, 272, yy, 16, GRD), tt = uiT("A4 ten " + i, (i + 1) + " · " + TN[i], 32, FS, INK, 292, yy + 11);
			k4.push(hlr); k4.push(dt); k4.push(tt);
			if (i == 2) {   // tầng "ánh sáng": sai → đỏ ở "sai tầng nào", sửa → xanh ở "sửa đúng tầng đó"
				K(fillColor(hlr), [[1111, hex(GR), "h"], [1112, hex(RD), "h"], [1142, hex(RD), "h"], [1143, hex(GR), "h"]]);
				K(O_(hlr), [[fl, 0, "l"], [fl + 3, 34, "m"], [fl + 12, 14, "h"], [1111, 14, "h"], [1112, 40, "h"], [1142, 40, "a"], [1150, 30, "h"]]);
				K(fillColor(dt), [[1111, hex(GRD), "h"], [1112, hex(RD), "h"], [1142, hex(RD), "h"], [1143, hex(GRD), "h"]]);
			}
		}
		var bx = badge("A4 dau sai", 800, RY4[2], 1112, "x", 46), bv = badge("A4 dau sua", 800, RY4[2], 1143, "v", 46); span(bx, 1112, 1142); span(bv, 1143, 1164);
		var allV = badge("A4 dau khong doan", 838, 140, 1084, "v", 62); span(allV, 1084, 1108);
		drop(grp("A4 tang", 540, 280, k4.concat([bx, bv, allV])), k4, 1047, 1164);

		// ===== A5 · 1290–1328 "khác hẳn nhau đúng không?" (cận — chỉ 1 bong bóng "?" cạnh đầu, nhạc đang nghỉ) =====
		small("A5 nho", "khác hẳn nhau", [1290, 1295, 1303], anMa, 1290, 1328);
		big("A5 to", "đúng không?", [1310, 1315], anPop4, 1309, 1328, GR);
		var qb = glassA("A5 bong hoi", 116, 116, 58, 900, 340), qt = T4("A5 hoi chu", "?", 64, FB, GRD, 900, 362, "c", 0), qn = grp("A5 hoi", 900, 340, [qb[0], qb[1], qt]);
		K(S_c(qn), [[1310, s3(40), "g"], [1320, s3(100), "h"]]); for (i = 0; i < 3; i++) { K(O_([qb[0], qb[1], qt][i]), [[1310, 0, "l"], [1313, 100, "h"]]); span([qb[0], qb[1], qt][i], 1310, 1328); } span(qn, 1310, 1328);
		expr(R_(qn), "var t = Math.max(0, time - inPoint); Math.sin(t * 6) * 6 * Math.exp(-t * 2)");

		// ===== A6 · 1412–1689 CTA =====
		var s10 = small("A6 nho 1", "bộ này được", [1418, 1423, 1439], anMa, 1413, 1455);
		var b10 = big("A6 to 1", "tặng kèm", [1442, 1449], anPop4, 1441, 1455, GR); outUp([s10, b10], 1452, 4);
		small("A6 nho 2", "khi đăng ký combo", [1456, 1460, 1466, 1473], anMa, 1456, 1531);
		pillRow("A6 pill", ["level 1", "level 2", "level 3"], [1495, 1512, 1525], YS + 120, GR, INK, 1531);
		// thẻ quà: bộ prompt 14 tầng của anh Hiếu + chip "tặng kèm"
		var gq6 = glassA("A6 the qua", 780, 210, 52, 540, 290), k6 = [gq6[0], gq6[1]];
		var bx6 = rectL(C, "A6 hop qua", { w: 96, h: 80, r: 14, fill: GR, px: 238, py: 306 }), lid = rectL(C, "A6 nap qua", { w: 112, h: 30, r: 10, fill: GRD, px: 238, py: 258 }), rb = rectL(C, "A6 ruy bang", { w: 18, h: 110, r: 4, fill: RD, px: 238, py: 292 });
		var t61 = uiT("A6 the ten", "bộ prompt 14 tầng", 46, FS, INK, 318, 290), t62 = uiT("A6 the phu", "của anh Hiếu", 32, FM, GREY, 318, 336);
		k6 = k6.concat([bx6, lid, rb, t61, t62]);
		var cp = rectL(C, "A6 chip tang", { w: 190, h: 64, r: 32, fill: RD, px: 820, py: 190 }), cpt = T4("A6 chip tang chu", "tặng kèm", 32, FS, WH, 820, 201, "c", -20), cpn = grp("A6 chip", 820, 190, [cp, cpt]);
		K(S_c(cpn), [[1442, s3(40), "g"], [1452, s3(100), "h"]]); K(O_(cp), [[1442, 0, "l"], [1444, 100, "h"]]); K(O_(cpt), [[1442, 0, "l"], [1444, 100, "h"]]); span(cp, 1442, 1534); span(cpt, 1442, 1534); span(cpn, 1442, 1534);
		var nq6 = grp("A6 qua", 540, 290, k6.concat([cpn])); drop(nq6, k6, 1416, 1534, 1529);
		// CTA: comment "combo" → nút link + con trỏ → "ưu đãi"
		var s11 = small("A6 nho 3", "comment", [1532], anMa, 1532, 1556);
		var b11 = big("A6 to 2", "combo", [1544], anPop4, 1543, 1556, GR); outUp([s11, b11], 1553, 4);
		var s12 = small("A6 nho 4", "hoặc nhấp vào", [1556, 1568, 1574], anMa, 1556, 1596); outUp([s12], 1592, 4);
		var b12 = big("A6 to 3", "link dưới đây", [1579, 1582, 1588], anRise4, 1578, 1625, GR); outUp([b12], 1620, 4);
		var s13 = small("A6 nho 5", "để được tư vấn thêm", [1594, 1598, 1604, 1609, 1613], anMa, 1594, 1625); outUp([s13], 1620, 4);
		small("A6 nho 6", "và nhận", [1622, 1630], anMa, 1622, 1689);
		big("A6 to 4", "ưu đãi", [1640, 1648], anPop4, 1639, 1689, GR);
		var ar = shp(C, "A6 mui ten"); addPath(ar, [[0, -30], [0, 28]], { closed: false, stroke: GR, sw: 9, cap: 1, name: "than" }); addPath(ar, [[-19, 10], [0, 30], [19, 10]], { closed: false, stroke: GR, sw: 9, cap: 1, join: 1, name: "dau" });
		pos(ar, 540, 1330); expr(P_(ar), "var f = time * 30 - 1590; value + [0, f < 0 ? 0 : Math.abs(Math.sin(f * 0.16)) * 14]"); fx(ar, "ADBE Drop Shadow", { "Opacity": 100, "Distance": 3, "Softness": 20, "Shadow Color": hex("#000000"), "Direction": 180 });
		K(O_(ar), [[1590, 0, "l"], [1594, 100, "h"], [1618, 100, "a"], [1622, 0, "h"]]); span(ar, 1590, 1622);
		var gc = glassA("A6 o comment", 820, 130, 65, 540, 300), av = dot("A6 avatar", 196, 300, 76, "#C9D3D1"), tc = uiT("A6 go chu", "combo", 48, FS, INK, 252, 317);
		selX(tc, "GO CHU", { "ADBE Text Opacity": 0 }, "var f = time * 30; var T = 1536 + (textIndex - 1) * 2; f < T ? 100 : 0;", 1);
		var sb = ellL(C, "A6 nut gui", { w: 84, fill: GR, px: 884, py: 300 }), sa = shp(C, "A6 nut gui mui ten"); addPath(sa, [[-14, 0], [14, 0]], { closed: false, stroke: INK, sw: 7, cap: 1, name: "a" }); addPath(sa, [[2, -13], [15, 0], [2, 13]], { closed: false, stroke: INK, sw: 7, cap: 1, join: 1, name: "b" }); pos(sa, 884, 300);
		var k11 = [gc[0], gc[1], av, tc, sb, sa]; drop(grp("A6 comment", 540, 300, k11), k11, 1532, 1689, 1553);
		var gb2 = glassA("A6 nut link", 700, 130, 65, 540, 300), bt = T4("A6 nut chu", "AI Media Mastery", 50, FB, INK, 505, 318, "c", -30);
		var aw = shp(C, "A6 nut mui ten cheo"); addPath(aw, [[-14, 14], [14, -14]], { closed: false, stroke: INK, sw: 7, cap: 1, name: "a" }); addPath(aw, [[-6, -14], [14, -14], [14, 6]], { closed: false, stroke: INK, sw: 7, cap: 1, join: 1, name: "b" }); pos(aw, 810, 300);
		var bnN = grp("A6 nut", 540, 300, [gb2[0], gb2[1], bt, aw]); drop(bnN, [gb2[0], gb2[1], bt, aw], 1558, 1689); pressN(C, [bnN], 540, 300, [1579], 93, "A6 nut bam");
		var cur = cursorS(C, "A6 con tro"); cursorGo(C, cur, [[1562, [930, 560]], [1579, [600, 318]], [1600, [760, 470]]], [1579]); span(cur, 1562, 1625);
		var ud = rectL(C, "A6 chip uu dai", { w: 170, h: 60, r: 30, fill: RD, px: 830, py: 226 }), udt = T4("A6 chip uu dai chu", "ưu đãi", 32, FS, WH, 830, 237, "c", -20), udn = grp("A6 uu dai", 830, 226, [ud, udt]);
		K(S_c(udn), [[1640, s3(40), "g"], [1650, s3(100), "h"]]); K(O_(ud), [[1640, 0, "l"], [1642, 100, "h"]]); K(O_(udt), [[1640, 0, "l"], [1642, 100, "h"]]); span(ud, 1640, 1689); span(udt, 1640, 1689); span(udn, 1640, 1689);

		// chữ A-roll cả video: blur viền nhẹ + glow quầng rộng mức 2 (Việt chốt ở TRAM 4)
		var ng = 0; for (i = 1; i <= C.numLayers; i++) { var tl = C.layer(i); if (!(tl instanceof TextLayer) || !/^A\d (nho|to)( |$)/.test(tl.name)) continue; textGlow9(tl, GLOW_CHU); ng++; }
		mblurAll(C);
		var nb = shadowsV4(C); app.project.save(); log("P1_AROLL: " + C.numLayers + " layer, " + nb + " bong muc 2, glow chu " + ng);
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("p1");
})();
