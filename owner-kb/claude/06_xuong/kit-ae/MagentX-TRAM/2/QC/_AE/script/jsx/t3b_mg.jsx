// t3b — PHASE 3 lần 2 (14/11): 3 cảnh MG kiểu SaaS đúng 3 ô "MG" trong marker của Việt (ELEMENTS\1108 (1)\markers):
//   marker 05 "so sánh bản nháp và full HD: ra video khác hẳn"  → MGA  frame 591–731 (4,67 s)
//   marker 10 "checklist: góc máy, chuyển động, diễn xuất / chỉ nét hơn" → MGB  frame 1010–1108 (3,27 s)
//   marker 11 "RẺ HƠN khác ÍT HƠN"                                 → MGC  frame 1171–1264 (3,10 s)
// Mọi frame trong file này là frame TRONG comp MG (0 = đầu đoạn). Mốc từ lấy từ words.json (đã trừ frame đầu đoạn); từ máy không bắt được thì nội suy (ghi chú "~").
$.evalFile("G:/Duc Viet/MagentX/TRAM/2/QC/_AE/script/jsx/kitSaaS.jsx");
(function () {
	try {
		try { purgeFolder("3_MG-KO"); purgeFolder("3_MG-PHAN-TU"); } catch (e0) { }
		var EL = "G:/Duc Viet/MagentX/ELEMENTS/1108 (1)/";
		var clipA = findItem("tram_ai_draft480_A.mp4") || findItem("EL_draft480_A") || importFile(EL + "tram_ai_draft480_A.mp4", "0_FOOTAGE");
		var clipB = findItem("tram_ai_hd1080_B.mp4") || findItem("EL_hd1080_B") || importFile(EL + "tram_ai_hd1080_B.mp4", "0_FOOTAGE");
		log("clip A: " + clipA.name + " · clip B: " + clipB.name);
		function all(arr) { var o = []; for (var i = 0; i < arr.length; i++) { if (arr[i] instanceof Array) { var s = all(arr[i]); for (var j = 0; j < s.length; j++) o.push(s[j]); } else if (arr[i]) o.push(arr[i]); } return o; }

		// =====================================================================================================
		// MGA · "gen ở bản chất lượng thấp, ưng rồi thì gen lại bản full hd, nhưng lại ra video khác hẳn"
		// gen 2 · (ở ~8 bản ~12 chất ~17 lượng ~22) thấp 27 · ưng 41 · (rồi ~46) gen 62 (lại ~66) · full 76 hd 81 · nhưng 91 (lại ~95 ra ~100) video 108 · khác 115 hẳn 125
		// =====================================================================================================
		(function () {
			var n = 140, c = newComp("MGA_khac-han", W, H, n, "3_MG"); c.motionBlur = true; c.shutterAngle = 180; c.shutterPhase = -90;
			bgS(c, n, { cy: 900, rot0: 20 }); var cam = camS(c, n, 105, [13, 41, 63, 115]);
			var PX = 540, PY = 1150, PW = 940, PH = 1000, AX = 320, BX = 760, CY = 1105, CW = 400, CH = 560;
			var panel = glassS(c, "A khung app", PW, PH, 48, PX, PY);
			var hd = sTxt(c, "A tieu de seedance", "seedance 2.5", { size: 36, x: 112, y: 712, al: "l", ui: true, op: 85 });
			var lb1 = sTxt(c, "A nhan ban nhap", "bản nháp", { size: 32, x: 800, y: 712, al: "r", ui: true, color: MINT }); K(O_(lb1), [[52, 100, "l"], [56, 0, "h"]]);
			var lb2 = sTxt(c, "A nhan full hd", "full hd", { size: 32, x: 800, y: 712, al: "r", ui: true }); K(O_(lb2), [[54, 0, "l"], [58, 100, "h"]]);
			var tg = toggleS(c, "A cong tac", 872, 701, true, 55);
			var dv = rectL(c, "A ke ngang", { w: 860, h: 2, fill: "#FFFFFF", fillOp: 10, px: PX, py: 768 });
			// ô trống (skeleton) + vệt sáng chạy trong lúc chờ
			var skA = rectL(c, "A o trong A", { w: CW, h: CH, r: 30, fill: "#0F3F46", fillOp: 70, stroke: "#FFFFFF", sw: 2, strokeOp: 12, px: AX, py: CY }); sweepS(skA, 13, 26, -260, 260, 0);
			var skB = rectL(c, "A o trong B", { w: CW, h: CH, r: 30, fill: "#0F3F46", fillOp: 70, stroke: "#FFFFFF", sw: 2, strokeOp: 12, px: BX, py: CY });
			// thẻ A: bản nháp (clip có sẵn của Việt)
			var vA = vcardS(c, "MGA ban nhap", clipA, CW, CH, 30, { t0: 0.6 }); var cA = add(c, vA.comp, "A the A · ban nhap (tram_ai_draft480_A)"); pos(cA, AX, CY);
			fIn(cA, 24, 3); var bA = blur(cA, 0); K(bA.property("Blurriness"), [[24, 22, "x"], [31, 0, "h"]]);
			var rimA = cardRimS(c, "A vien the A", CW, CH, 30, AX, CY, LINE, 2.5, 26); fIn(rimA, 24, 3);
			var rimAc = rimA.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property("ADBE Vector Graphic - Stroke");
			K(rimAc.property("ADBE Vector Stroke Color"), [[41, hex(LINE), "h"], [42, hex(MINT), "h"]]); K(rimAc.property("ADBE Vector Stroke Opacity"), [[41, 26, "h"], [42, 95, "m"], [52, 70, "h"]]); K(rimAc.property("ADBE Vector Stroke Width"), [[41, 2.5, "h"], [42, 5, "m"], [52, 3.5, "h"]]);
			var gA = fx(rimA, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 24, "Glow Intensity": 0, "Composite Original": 1 }); K(gA.property("Glow Intensity"), [[41, 0, "h"], [42, 1.6, "m"], [52, 0.8, "h"]]);
			var bdA = pillS(c, "A nhan 480p", "480p", 182, 862, { h: 46, size: 24, fill: "#011C21", fillOp: 75 }); fadesIn(bdA.all, 26, 3);
			var hbg = ellL(c, "A nen tim", { w: 66, fill: "#011C21", fillOp: 65, px: 466, py: 1334 }); fIn(hbg, 28, 3);
			var ht = heartS(c, "A tim", 466, 1336, 34, 41); fIn(ht, 28, 3);
			// thẻ B: bản full hd ra KHÁC HẲN
			var ring = ringS(c, "A vong tien do", BX, CY, 66, 64, 98); K(O_(ring), [[63, 0, "l"], [66, 100, "h"], [98, 100, "a"], [102, 0, "h"]]); K(S_c(ring), [[98, s3(100), "a"], [102, s3(70), "h"]]);
			var vB = vcardS(c, "MGA full hd", clipB, CW, CH, 30, { t0: 0.9 }); var cB = add(c, vB.comp, "A the B · full hd (tram_ai_hd1080_B)"); pos(cB, BX, CY);
			fIn(cB, 100, 3); var bB = blur(cB, 0); K(bB.property("Blurriness"), [[100, 24, "x"], [107, 0, "h"]]);
			var rimB = cardRimS(c, "A vien the B", CW, CH, 30, BX, CY, LINE, 2.5, 26); fIn(rimB, 100, 3);
			var bdB = pillS(c, "A nhan 1080p", "1080p", 628, 862, { h: 46, size: 24, fill: "#011C21", fillOp: 75 }); for (var i = 0; i < bdB.all.length; i++) fIn(bdB.all[i], 104, 3);
			var bdBn = nul(c, "A nhan 1080p · bat"); pos(bdBn, 628, 862); bdB.bg.parent = bdBn; bdB.t.parent = bdBn; K(S_c(bdBn), [[104, s3(40), "x"], [109, s3(112), "m"], [114, s3(100), "h"]]);
			// dấu ≠ giữa 2 thẻ
			var ne = shp(c, "A dau khac"); addPath(ne, [[-46, -18], [46, -18]], { closed: false, stroke: "#FFFFFF", sw: 13, cap: 1, name: "ngang 1" }); addPath(ne, [[-46, 18], [46, 18]], { closed: false, stroke: "#FFFFFF", sw: 13, cap: 1, name: "ngang 2" }); addPath(ne, [[22, -52], [-22, 52]], { closed: false, stroke: MINT, sw: 13, cap: 1, name: "gach" });
			pos(ne, 540, CY); popS(ne, 115, 0); fx(ne, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 30, "Glow Intensity": 1.1, "Composite Original": 1 });
			var neBg = ellL(c, "A nen dau khac", { w: 150, fill: "#011418", fillOp: 85, px: 540, py: CY }); popS(neBg, 114, 0); neBg.moveAfter(ne);
			// nút tạo video
			var bt = pillS(c, "A nut tao video", "tạo video", 540, 1562, { w: 470, h: 106, size: 40, fill: MINT, tcol: "#022A32" });
			var btN = pressN(c, bt.all, 540, 1562, [13, 63], 93, "A nut");
			// thẻ A / B phản ứng ở "khác hẳn": nghiêng tách ra
			var nA = nstack(c, [cA, rimA, bdA.bg, bdA.t, hbg, ht], AX, CY, [{ f0: 24, f1: 34, s: 94 }, { f0: 115, f1: 124, r: -3, dx: -14, dir: "out" }], "A the A");
			var nB = nstack(c, [cB, rimB, bdBn], BX, CY, [{ f0: 100, f1: 110, s: 94 }, { f0: 115, f1: 124, r: 3, dx: 14, dir: "out" }], "A the B");
			// con trỏ
			var cur = cursorS(c, "A con tro");
			cursorGo(c, cur, [[0, [1160, 1990], "x"], [11, [566, 1572]], [16, [574, 1560]], [37, [470, 1346]], [44, [500, 1300]], [53, [876, 712]], [57, [880, 720]], [62, [566, 1572]], [72, [640, 1640]], [96, [720, 1700]], [118, [820, 1760]], [139, [900, 1820]]], [13, 41, 55, 63]);
			// ráp khung app: vào nhanh → chậm từ dưới lên + trôi lên rất chậm suốt cảnh
			var pAll = all([panel, hd, lb1, lb2, tg.all, dv, skA, skB, ring, ne, neBg, btN, nA, nB, cur]);
			var ripples = []; for (i = 1; i <= c.numLayers; i++) if (c.layer(i).name.indexOf("A con tro · gon") == 0) ripples.push(c.layer(i)); for (i = 0; i < ripples.length; i++) pAll.push(ripples[i]);
			var pn = nstack(c, pAll, PX, PY, [{ f0: 0, f1: 14, dy: 170, s: 93 }, { f0: 4, f1: 139, dy: -28, dir: "out", mode: "m" }], "A khung app");
			fadesIn([panel[0], panel[1], hd, lb1, tg.track, tg.knob, dv, skA, skB, bt.bg, bt.t], 0, 3, 45);   /* frame đầu đã hiện 45 %: cắt vào giữa chuyển động, không chớp nền trống */ fIn(cur, 2, 3);
			// chữ (chồng kiểu ant.lon) ở vùng trên
			var L1 = lockS(c, "A1", { tl: "gen ở bản", tlw: [2, 8, 12], k: "chất lượng thấp", kw: [17, 22, 27], ks: 112, an: "mask", y: 470, f0: 0, f1: 40, out: 4 });
			var L2 = lockS(c, "A2", { tl: "ưng rồi gen lại", tlw: [41, 46, 62, 66], k: "full hd", kw: [76, 81], ks: 196, an: "rise", ov: 0.05, y: 470, f0: 40, f1: 100, out: 4 });
			var L3 = lockS(c, "A3", { tl: "ra video", tlw: [100, 108], k: "khác hẳn", kw: [115, 125], ks: 200, an: "roll", y: 470, f0: 100, f1: n });
			var top = all([pn, L1, L2, L3]); for (i = 0; i < top.length; i++) top[i].parent = cam.inner;
			cur.moveToBeginning(); for (i = 0; i < ripples.length; i++) ripples[i].moveAfter(cur);
			log("MGA: " + c.numLayers + " layer");
		})();

		// =====================================================================================================
		// MGB · "(giữ y nguyên…) góc máy, chuyển động, rồi diễn xuất. chỉ là nét hơn thôi."
		// góc 6 máy 18 · chuyển 28 động 39 · diễn 46 xuất 51 · chỉ 64 (là ~68) nét 73 hơn 78 thôi 84
		// =====================================================================================================
		(function () {
			var n = 98, c = newComp("MGB_y-nguyen-net-hon", W, H, n, "3_MG"); c.motionBlur = true; c.shutterAngle = 180; c.shutterPhase = -90;
			bgS(c, n, { cy: 820, rot0: 140 }); var cam = camS(c, n, 104, [6, 28, 46, 73]);
			var X = 540, Y = 900, CW = 540, CH = 700, i;
			var fr = glassS(c, "B khung the", CW + 36, CH + 36, 44, X, Y, { fillOp: 30 });
			// thẻ: bản nét (dưới) + bản nháp vỡ ô (trên) bị quét dần từ trái sang phải → cùng 1 hình, chỉ nét hơn
			var SC = [[0, 4, "m"], [62, 56, "c"], [76, 100, "h"]];
			var vS = vcardS(c, "MGB ban net", clipA, CW, CH, 32, { t0: 0.2, sharpen: 22 });
			var dr = add(vS.comp, clipA, "ban nhap (vo o)"); dr.audioEnabled = false; sc(dr, Math.max(CW / clipA.width, CH / clipA.height) * 100); pos(dr, CW / 2, CH / 2); dr.startTime = -0.2;
			fx(dr, "ADBE Mosaic", { "Horizontal Blocks": 46, "Vertical Blocks": 60, "Sharp Colors": 0 }); blur(dr, 1.6);
			var lw = fx(dr, "ADBE Linear Wipe", { "Wipe Angle": 90, "Feather": 0 }); if (lw) K(lw.property("Transition Completion"), SC);
			var mm = rectL(vS.comp, "matte bo goc 2", { w: CW, h: CH, r: 32, fill: "#FFFFFF", px: CW / 2, py: CH / 2 }); dr.setTrackMatte(mm, TrackMatteType.ALPHA); mm.enabled = false; mm.moveBefore(dr);
			var cd = add(c, vS.comp, "B the · clip (tram_ai_draft480_A)"); pos(cd, X, Y); sweepS(cd, 73, 87, -120, CW + 120, CH / 2);
			var rim = cardRimS(c, "B vien the", CW, CH, 32, X, Y, LINE, 2.5, 28);
			// vạch quét mint đi cùng ranh giới nháp / nét
			var sl = rectL(c, "B vach quet", { w: 5, h: CH - 8, fill: MINT, px: X - CW / 2, py: Y }); var sk = []; for (i = 0; i < SC.length; i++) sk.push([SC[i][0], [X - CW / 2 + CW * SC[i][1] / 100, Y], SC[i][2]]); K(P_(sl), sk, {}); K(O_(sl), [[0, 100, "h"], [76, 100, "l"], [80, 0, "h"]]);
			fx(sl, "ADBE Glo2", { "Glow Threshold": 30, "Glow Radius": 34, "Glow Intensity": 1.4, "Composite Original": 1 });
			var c1 = pillS(c, "B nhan ban net", "bản nét", X - CW / 2 + 92, Y - CH / 2 + 46, { h: 48, size: 25, fill: "#011C21", fillOp: 75 });
			var c2 = pillS(c, "B nhan ban nhap", "bản nháp", X + CW / 2 - 104, Y - CH / 2 + 46, { h: 48, size: 25, fill: "#011C21", fillOp: 75 }); for (i = 0; i < c2.all.length; i++) K(O_(c2.all[i]), [[0, 100, "h"], [72, 100, "l"], [76, 0, "h"]]);
			var nC = nstack(c, all([fr, cd, rim, sl, c1.all, c2.all]), X, Y, [{ f0: 0, f1: 12, dy: 120, s: 90 }, { f0: 73, f1: 82, s: 103.5, dir: "out", mode: "x" }, { f0: 82, f1: 97, s: 97.5, dir: "out", mode: "m" }], "B the");
			// checklist 3 dòng: dòng trượt vào ngay trước từ, dấu tích vẽ đúng lúc nói
			var RW = 600, RH = 92, R0 = 1340, items = [["góc máy", 6], ["chuyển động", 28], ["diễn xuất", 46]], rowsTop = [];
			for (i = 0; i < items.length; i++) {
				var ry = R0 + i * 108, f = items[i][1], gl = glassS(c, "B dong " + (i + 1), RW, RH, RH / 2, X, ry, { fillOp: 38 });
				var tk = tickS(c, "B tich " + (i + 1), X - RW / 2 + 52, ry, 58, f);
				var tx = sTxt(c, "B chu " + items[i][0], items[i][0], { size: 40, x: X - RW / 2 + 102, y: ry + 14, al: "l", ui: true });
				fadesIn([gl[0], gl[1], tx], f - 6, 3);
				rowsTop.push(nstack(c, [gl[0], gl[1], tk, tx], X, ry, [{ f0: f - 6, f1: f + 4, dx: -60 }], "B dong " + (i + 1)));
			}
			fadesIn(all([fr, cd, rim, c1.all]), 0, 2, 50);
			var L1 = lockS(c, "B1", { tl: "vẫn giữ", tlw: [0, 2], k: "y nguyên", kw: [3, 8], ks: 168, an: "mask", y: 450, f0: 0, f1: 60, out: 4 });
			var L2 = lockS(c, "B2", { tl: "chỉ là", tlw: [64, 68], k: "nét hơn", kw: [73, 78], ks: 190, an: "rise", y: 450, f0: 60, f1: n });
			var top = all([nC, rowsTop, L1, L2]); for (i = 0; i < top.length; i++) top[i].parent = cam.inner;
			log("MGB: " + c.numLayers + " layer");
		})();

		// =====================================================================================================
		// MGC · "bản nháp chỉ làm mỗi lần thử rẻ hơn, chứ không giúp mình thử ít đi"
		// bản 1 nháp 6 chỉ 16 (làm ~20) mỗi 25 (lần ~30) thử 35 rẻ 40 hơn 45 chứ 52 không 57 (giúp ~62 mình ~67) thử 72 ít 80 đi 84
		// =====================================================================================================
		(function () {
			var n = 93, c = newComp("MGC_re-hon-khac-it-di", W, H, n, "3_MG"); c.motionBlur = true; c.shutterAngle = 180; c.shutterPhase = -90;
			bgS(c, n, { cy: 980, rot0: 260 }); var cam = camS(c, n, 104, [40, 57, 80]), i;
			var X = 540, Y1 = 830, Y2 = 1350, CW = 900, CH = 440;
			// thẻ 1: giá mỗi lần thử — 5 đồng còn 1
			var g1 = glassS(c, "C the 1", CW, CH, 46, X, Y1);
			var h1 = sTxt(c, "C nhan gia", "giá mỗi lần thử", { size: 40, x: X - CW / 2 + 54, y: Y1 - CH / 2 + 76, al: "l", ui: true, op: 78 });
			var coins = [];
			for (i = 0; i < 5; i++) {
				var cx = 220 + i * 160, co = shp(c, "C dong " + (i + 1)); addEll(co, { w: 104, fill: "#0B6B66", stroke: MINT, sw: 5, name: "dong" }); addEll(co, { w: 62, stroke: MINT, sw: 3, strokeOp: 65, name: "vong trong" }); co.property("ADBE Root Vectors Group").property("dong").moveTo(2); pos(co, cx, Y1 - 8);
				fx(co, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 18, "Glow Intensity": 0.7, "Composite Original": 1 });
				var f0 = 14 + i * 2; K(S_c(co), i == 0 ? [[f0, s3(30), "x"], [f0 + 5, s3(112), "m"], [f0 + 10, s3(100), "h"], [41, s3(100), "x"], [46, s3(118), "m"], [52, s3(108), "h"]] : [[f0, s3(30), "x"], [f0 + 5, s3(112), "m"], [f0 + 10, s3(100), "h"], [39 + i * 2, s3(100), "a"], [45 + i * 2, s3(0), "h"]]);
				K(O_(co), i == 0 ? [[f0, 0, "l"], [f0 + 2, 100, "h"]] : [[f0, 0, "l"], [f0 + 2, 100, "h"], [41 + i * 2, 100, "l"], [45 + i * 2, 0, "h"]]);
				if (i == 0) K(P_(co), [[40, [cx, Y1 - 8], "m"], [50, [X - 250, Y1 + 70], "h"]]);
				coins.push(co);
			}
			var re = pTxt(c, "C TO re hon", "rẻ hơn", { size: 150, x: X + 40, y: Y1 + 120 }); anRise(re, [40, 45], 150); greenFx(re, 150, [40, 45]); span(re, 38, n);
			var t1 = tickS(c, "C tich re hon", X + 320, Y1 + 72, 70, 46);
			// thẻ 2: số lần thử — vẫn 6
			var g2 = glassS(c, "C the 2", CW, CH, 46, X, Y2);
			var h2 = sTxt(c, "C nhan so lan", "số lần thử", { size: 40, x: X - CW / 2 + 54, y: Y2 - CH / 2 + 76, al: "l", ui: true, op: 78 });
			var h3 = sTxt(c, "C nhan van 6", "vẫn 6 lần", { size: 40, x: X + CW / 2 - 54, y: Y2 - CH / 2 + 76, al: "r", ui: true, color: MINT }); K(O_(h3), [[84, 0, "l"], [88, 100, "h"]]);
			var tiles = [];
			for (i = 0; i < 6; i++) {
				var tx = 165 + i * 150, tl = shp(c, "C lan thu " + (i + 1)); addRect(tl, { w: 104, h: 128, r: 20, fill: "#0F4A52", stroke: LINE, sw: 2, strokeOp: 35, name: "o" }); addPath(tl, [[-12, -17], [-12, 17], [17, 0]], { closed: true, fill: "#FFFFFF", fillOp: 80, name: "tam giac play" }); tl.property("ADBE Root Vectors Group").property("o").moveTo(2); pos(tl, tx, Y2 - 22);
				var ft = 50 + i * 2; K(S_c(tl), [[ft, s3(30), "x"], [ft + 5, s3(112), "m"], [ft + 10, s3(100), "h"], [71 + i, s3(100), "x"], [74 + i, s3(108), "m"], [80 + i, s3(100), "h"]]); K(O_(tl), [[ft, 0, "l"], [ft + 2, 100, "h"]]);
				tiles.push(tl);
			}
			var it = pTxt(c, "C TO it di", "ít đi", { size: 150, x: X - 40, y: Y2 + 175 }); anRoll(it, "ít đi", [80, 84], 150); greenFx(it, 150, [80, 84]); span(it, 78, n);
			var t2 = tickS(c, "C dau sai it di", X + 200, Y2 + 128, 70, 84, "x");
			fadesIn([g1[0], g1[1], h1], 0, 3, 45); fadesIn([g2[0], g2[1], h2], 46, 3);
			var n1 = nstack(c, all([g1, h1, coins, re, t1]), X, Y1, [{ f0: 0, f1: 12, dy: 140, s: 92 }], "C the 1");
			var n2 = nstack(c, all([g2, h2, h3, tiles, it, t2]), X, Y2, [{ f0: 46, f1: 58, dy: 140, s: 92 }], "C the 2");
			var L1 = lockS(c, "C1", { tl: "bản nháp chỉ làm", tlw: [1, 6, 16, 20], k: "mỗi lần thử", kw: [25, 30, 35], ks: 120, an: "mask", y: 480, f0: 0, f1: n });
			var top = all([n1, n2, L1]); for (i = 0; i < top.length; i++) top[i].parent = cam.inner;
			log("MGC: " + c.numLayers + " layer");
		})();
		app.project.save();
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("t3b");
})();
