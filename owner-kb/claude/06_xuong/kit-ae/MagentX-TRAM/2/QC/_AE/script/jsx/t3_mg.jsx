// t3 — PHASE 3: 5 cảnh MG full khung + 1 ô B-roll nền đen. Look theo MG clip "4 cú cắt" của Việt Mỏi Lưng, màu MagentX.
// Mỗi cảnh là 1 comp riêng (xuất thành 1 file ProRes), dài đúng đoạn nó thay trên timeline chính (frame @30):
//   MG1 252–322 "sai góc máy, sai diễn xuất, sai đủ thứ hết"        MG2 591–812 "gen bản thấp → ưng → gen lại full hd → khác hẳn → mất tiền 2 lần → mất tiêu"
//   MG3 918–1108 "giữ y nguyên bản nháp … chỉ là nét hơn"            MG4 1171–1264 "rẻ hơn ≠ ít đi" (cảnh sáng)
//   BR1 1326–1402 ô B-roll nền đen (anh Hiếu)                         MG5 1402–1468 "hiểu lỗi nằm ở đâu"
$.evalFile("G:/Duc Viet/MagentX/TRAM/2/QC/_AE/script/jsx/kitMG.jsx");
(function () {
	try {
		var EL = "G:/Duc Viet/MagentX/ELEMENTS/1108 (1)/";
		function imp(name, path) { var it = findItem(name); if (it) return it; it = importFile(path, "0_FOOTAGE"); it.name = name; return it; }
		var clipA = imp("EL_draft480_A", EL + "tram_ai_draft480_A.mp4"), clipB = imp("EL_hd1080_B", EL + "tram_ai_hd1080_B.mp4");
		var SEG = [["MG1", 252, 322], ["MG2", 591, 812], ["MG3", 918, 1108], ["MG4", 1171, 1264], ["BR1", 1326, 1402], ["MG5", 1402, 1468]];
		// cụm chữ trong MG: L = [{t, k:'s'|'B'|'P', size, x, y, al, col, w:[frame trong comp]}]
		function mgText(c, id, L, f0, f1, o) {
			o = o || {}; var out = [];
			for (var i = 0; i < L.length; i++) {
				var q = L[i], big = q.k != "s", size = q.size || (big ? 170 : 50);
				var l = tline(c, id + "." + (i + 1) + " " + q.t.replace(/\*/g, ""), q.t, { size: size, font: q.k == "P" ? PLAY : FUT, color: q.col || (o.ink || KEM), track: q.k == "P" ? -14 : (big ? -46 : -22), x: q.x, y: q.y, al: q.al, em: q.em });
				reveal(l, q.w, big ? { dy: size * 0.09, blur: 14, dur: 6, scale: 116 } : { dy: 11, blur: 6, dur: 5 });
				if (big && !o.noGlow) kwGlow(l, size, q.w, q.col == MINT ? 0.8 : 0.35);
				span(l, Math.max(f0, q.w[0] - 1), f1); out.push(l);
			}
			outAll(out, f1, o.out === undefined ? 4 : o.out); return out;
		}
		function loopClip(v, item, n) { try { v.timeRemapEnabled = true; var tr = v.property("ADBE Time Remapping"); var d = item.duration - item.frameDuration; tr.setValueAtTime(d, d); tr.removeKey(tr.numKeys); tr.expression = "loopOut('cycle')"; v.outPoint = F(n); } catch (e) { log("loop: " + e.toString()); } }
		function intro(c, cam) {   // cú vào cảnh: loé mint 4 frame
			var fl = solid(c, "loe vao canh", "#BFFFE9"); fl.blendingMode = BlendingMode.ADD; K(O_(fl), [[0, 34, "o"], [5, 0, "h"]]); span(fl, 0, 6); return fl;
		}

		// ================= MG1 · "sai góc máy, sai diễn xuất, sai đủ thứ hết" =================
		(function () {
			var g0 = 252, n = 70, c = newComp("MG1", W, H, n, "3_MG"); mgStage(c, n, { cy: 980 });
			var gh = ghost(c, "sai", n, { font: PLAY, size: 900, y: 1560, op: 6, drift: -30 });
			var cam = mgCam(c, n, 100, 106, [22, 44]);
			var lead = tline(c, "dan: lan gen dau tien", "lần gen đầu tiên", { size: 50, x: 150, y: 430, track: -22 }); op(lead, 70); span(lead, 0, n);
			var rows = [["sai *góc máy*", [0, 6, 12], 0], ["sai *diễn xuất*", [22, 26, 34], 22], ["sai *đủ thứ*", [44, 49, 54], 44]], all = [lead, gh];
			for (var i = 0; i < 3; i++) {
				var y = 740 + i * 300, f = rows[i][2];
				var mk = mark(c, "dau sai " + (i + 1), "x", 200, y - 44, 140, "#FFFFFF"); popIn(mk, f, 40); glow(mk, 40, 22, 0.5);
				var t = tline(c, "dong " + (i + 1), rows[i][0], { size: 114, x: 300, y: y, track: -40, em: { color: MINT, mult: 1.12 } });
				reveal(t, rows[i][1], { dy: 12, blur: 12, dur: 6, scale: 112 }); kwGlow(t, 114, [f], 0.45); span(t, f, n);
				if (i < 2) { var fn = rows[i + 1][2]; K(O_(t), [[fn - 1, 100, "s"], [fn + 5, 42, "h"]]); K(O_(mk), [[f, 0, "l"], [f + 2, 100, "h"], [fn - 1, 100, "s"], [fn + 5, 42, "h"]]); }
				all.push(mk); all.push(t);
			}
			parentAll(all, cam); intro(c);
		})();

		// ================= MG2 · bản thấp → ưng → gen lại full hd → khác hẳn → mất tiền 2 lần → mất tiêu =================
		(function () {
			var g0 = 591, n = 221, c = newComp("MG2", W, H, n, "3_MG"); mgStage(c, n, { cy: 1080 });
			var gh = ghost(c, "gen lại", n, { size: 520, y: 1830, op: 5, drift: -22 });
			var cam = mgCam(c, n, 100, 107, [76, 115, 200]), all = [gh];
			var CW = 404, CH = 620, AX = 300, BX = 780, CY = 1150;
			// ô chờ của thẻ B (nét đứt)
			var slot = rectL(c, "o cho the B", { w: CW, h: CH, r: 36, stroke: "#CFFFF2", sw: 3, strokeOp: 30, dash: [16, 14], px: BX, py: CY }); span(slot, 0, 78); K(O_(slot), [[0, 0, "l"], [8, 100, "h"], [72, 100, "l"], [78, 0, "h"]]); all.push(slot);
			// THẺ A: bản nháp (clip có sẵn của Việt, thêm mosaic + nhoè cho rõ "chất lượng thấp")
			var A = videoCard(c, "A ban nhap", { w: CW, h: CH, item: clipA, mosaic: 44, blur: 4, stretch: 126 });
			pos(A.layer, AX, CY); popIn(A.layer, 2, 70); all.push(A.layer);
			var rimA = cardRim(c, "vien the A", CW, CH, 36, "#CFFFF2", 3); pos(rimA, AX, CY); span(rimA, 4, n); all.push(rimA);
			var rimA2 = cardRim(c, "vien the A (ung: mint)", CW + 10, CH + 10, 40, MINT, 6); pos(rimA2, AX, CY); glow(rimA2, 20, 30, 1.4); K(O_(rimA2), [[41, 0, "l"], [44, 100, "h"]]); span(rimA2, 41, n); all.push(rimA2);
			var cA = chip(c, "chip A", "chất lượng *thấp*", AX, CY + CH / 2 + 58, { size: 40, stroke: "#7DFFD9" }); popIn(cA[0], 17, 50); all.push(cA[0]);
			// tim "ưng rồi" ở góc thẻ A
			var hr = shp(c, "tim ung"); addPath(hr, [[0, 30], [-38, -6], [-22, -34], [0, -16], [22, -34], [38, -6]], { closed: true, fill: MINT, round: 12, name: "tim" });
			pos(hr, AX + CW / 2 - 56, CY - CH / 2 + 62); popIn(hr, 41, 30); glow(hr, 20, 26, 1.2); all.push(hr);
			// nút "gen lại" + đường nối sang B
			var bt = chip(c, "nut gen lai", "gen lại", 540, CY + CH / 2 + 150, { size: 40, box: "#00B37A", color: "#01211F" }); K(S_c(bt[0]), [[50, s3(50), "x"], [55, s3(105), "s"], [59, s3(100), "h"], [61, s3(100), "h"], [62, s3(90), "x"], [66, s3(104), "s"], [71, s3(100), "h"]]); span(bt[0], 50, 132); K(O_(bt[0]), [[50, 0, "l"], [52, 100, "h"], [126, 100, "a"], [131, 0, "h"]]); all.push(bt[0]);
			// THẺ B: bản full hd (clip khác hẳn)
			var B = videoCard(c, "B full hd", { w: CW, h: CH, item: clipB, stretch: 126, t0: -2.3 });
			pos(B.layer, BX, CY); popIn(B.layer, 76, 70); var bb = blur(B.layer, 0); K(bb.property("Blurriness"), [[76, 40, "x"], [84, 0, "h"]]); all.push(B.layer);
			var rimB = cardRim(c, "vien the B", CW, CH, 36, "#FFFFFF", 3); pos(rimB, BX, CY); span(rimB, 78, n); all.push(rimB);
			var cB = chip(c, "chip B", "full hd", BX, CY + CH / 2 + 58, { size: 40, stroke: "#7DFFD9" }); popIn(cB[0], 78, 50); all.push(cB[0]);
			// dấu ≠ giữa 2 thẻ
			var nb = ellL(c, "huy hieu khac", { w: 168, fill: "#022A32", px: 540, py: CY }); fx(nb, "ADBE Drop Shadow", { "Opacity": 150, "Distance": 10, "Softness": 50, "Shadow Color": hex("#000809") }); var nr = ellL(c, "vien huy hieu", { w: 168, stroke: MINT, sw: 5, px: 540, py: CY }); glow(nr, 20, 26, 1.3); nr.parent = nb;
			var ne = tline(c, "dau khac", "≠", { size: 150, font: FUT, color: MINT, x: 540, y: CY + 48, al: "c" }); ne.parent = nb; popIn(nb, 115, 40); span(nb, 115, 170); K(O_(nb), [[115, 0, "l"], [117, 100, "h"], [164, 100, "a"], [169, 0, "h"]]); span(nr, 115, 170); span(ne, 115, 170); all.push(nb);
			K(P_(B.layer), [[114, [BX, CY], "h"], [115, [BX + 16, CY], "x"], [119, [BX - 10, CY], "s"], [124, [BX, CY], "h"]]);
			// 2 đồng credit bay mất ("mất tiền 2 lần")
			function coin(nm, x, y, f) {
				var co = chip(c, nm, "− credit", x, y, { size: 34, box: MINT, color: "#01211F" })[0];
				K(P_(co), [[f, [x, y], "x"], [f + 24, [x + 40, y - 150], "h"]], { arc: true }); K(S_c(co), [[f, s3(40), "x"], [f + 6, s3(104), "s"], [f + 24, s3(84), "h"]]); K(O_(co), [[f, 0, "l"], [f + 2, 100, "s"], [f + 16, 100, "a"], [f + 24, 0, "h"]]);
				span(co, f, f + 25); all.push(co);
			}
			coin("credit 1", AX + 60, CY - CH / 2 - 6, 144); coin("credit 2", BX + 60, CY - CH / 2 - 6, 155);
			// bản mình thích "mất tiêu": thẻ A tan (nhoè + thu + mờ), viền + tim tắt theo
			var ba = blur(A.layer, 0); K(ba.property("Blurriness"), [[198, 0, "a"], [212, 46, "h"]]);
			K(O_(A.layer), [[2, 0, "l"], [4, 100, "h"], [198, 100, "a"], [212, 0, "h"]]); K(S_c(A.layer), [[2, s3(70), "x"], [7, s3(105), "s"], [11, s3(100), "h"], [198, s3(100), "a"], [212, s3(88), "h"]]);
			var fade = [rimA, rimA2, hr, cA[0]]; for (var i = 0; i < fade.length; i++) { var p = O_(fade[i]); p.setValueAtTime(F(198), p.valueAtTime(F(198), true)); p.setValueAtTime(F(210), 0); }
			var slot2 = rectL(c, "o trong con lai", { w: CW, h: CH, r: 36, stroke: "#CFFFF2", sw: 3, strokeOp: 28, dash: [16, 14], px: AX, py: CY }); span(slot2, 204, n); K(O_(slot2), [[204, 0, "l"], [212, 100, "h"]]); all.push(slot2);
			// chữ (đổi theo từng nhịp), vùng trên y 300–640
			var T = [];
			T = T.concat(mgText(c, "T1", [{ t: "mình gen ở bản", k: "s", x: 140, y: 392, w: [0, 2, 9, 13] }, { t: "chất lượng thấp", k: "P", size: 132, col: MINT, x: 128, y: 540, w: [17, 22, 27] }], 0, 40));
			T = T.concat(mgText(c, "T2", [{ t: "ưng rồi", k: "P", size: 190, col: MINT, x: 128, y: 540, w: [41, 47] }, { t: "thì", k: "s", x: 760, y: 600, w: [55] }], 41, 61));
			T = T.concat(mgText(c, "T3", [{ t: "gen lại bản", k: "s", x: 140, y: 392, w: [62, 66, 73] }, { t: "full hd", k: "B", size: 190, col: MINT, x: 128, y: 560, w: [76, 81] }], 62, 90));
			T = T.concat(mgText(c, "T4", [{ t: "nhưng lại ra video", k: "s", x: 140, y: 392, w: [91, 97, 103, 108] }, { t: "khác hẳn", k: "P", size: 196, col: MINT, x: 128, y: 560, w: [115, 125] }], 91, 138));
			T = T.concat(mgText(c, "T5", [{ t: "vừa", k: "s", x: 140, y: 392, w: [140] }, { t: "mất tiền", k: "B", size: 172, x: 128, y: 546, w: [144, 151] }, { t: "2 *lần*", k: "B", size: 144, col: MINT, x: 600, y: 640, w: [155, 161], em: { color: MINT, mult: 1.04 } }], 140, 170));
			T = T.concat(mgText(c, "T6", [{ t: "mà bản mình thích", k: "s", x: 140, y: 392, w: [172, 175, 182, 187] }, { t: "mất tiêu luôn", k: "P", size: 150, col: MINT, x: 128, y: 548, w: [200, 204, 211] }], 172, n, { out: 0 }));
			all = all.concat(T); parentAll(all, cam); intro(c);
		})();

		// ================= MG3 · bản nháp → bản nét GIỮ Y NGUYÊN, chỉ là nét hơn =================
		(function () {
			var g0 = 918, n = 190, c = newComp("MG3", W, H, n, "3_MG"); mgStage(c, n, { cy: 1100 });
			var gh = ghost(c, "y nguyên", n, { font: PLAY, size: 480, y: 1800, op: 5, drift: -20 });
			var cam = mgCam(c, n, 100, 104, [53, 165]), all = [gh];
			var CW = 500, CH = 760, CX = 350, CY = 1075;
			// thẻ dưới: bản NÉT; thẻ trên: bản NHÁP (mosaic + nhoè) bị kéo mất dần từ trái → phải bằng 1 vạch quét
			var S1 = videoCard(c, "net", { w: CW, h: CH, item: clipA, stretch: 150 }); fx(S1.clip, "ADBE Sharpen", { "Sharpen Amount": 26 }); pos(S1.layer, CX, CY); popIn(S1.layer, 1, 80); all.push(S1.layer);
			var S0 = videoCard(c, "nhap", { w: CW, h: CH, item: clipA, mosaic: 40, blur: 5, stretch: 150 }); pos(S0.layer, CX, CY); popIn(S0.layer, 1, 80);
			var wp = fx(S0.layer, "ADBE Linear Wipe", { "Wipe Angle": 90, "Feather": 0 }); K(wp.property("Transition Completion"), [[52, 0, "e"], [92, 100, "h"]]); all.push(S0.layer);
			var rim = cardRim(c, "vien the", CW, CH, 36, "#CFFFF2", 3); pos(rim, CX, CY); span(rim, 3, n); all.push(rim);
			var bar = rectL(c, "vach quet", { w: 5, h: CH + 40, r: 2, fill: MINT }); glow(bar, 10, 30, 2); K(P_(bar), [[52, [CX - CW / 2, CY], "e"], [92, [CX + CW / 2, CY], "h"]]); K(O_(bar), [[50, 0, "l"], [53, 100, "h"], [92, 100, "l"], [98, 0, "h"]]); span(bar, 50, 99); all.push(bar);
			var c0 = chip(c, "chip nhap", "bản nháp", CX, CY + CH / 2 - 62, { size: 40, stroke: "#7DFFD9" }); popIn(c0[0], 8, 50); K(O_(c0[0]), [[8, 0, "l"], [10, 100, "h"], [86, 100, "l"], [92, 0, "h"]]); c0[0].outPoint = F(93); all.push(c0[0]);
			var c1 = chip(c, "chip net", "bản *nét*", CX, CY + CH / 2 - 62, { size: 40, stroke: MINT }); popIn(c1[0], 92, 50); all.push(c1[0]);
			// checklist bên phải: góc máy · chuyển động · diễn xuất
			var items = [["góc máy", 98], ["chuyển động", 120], ["diễn xuất", 138]];
			for (var i = 0; i < 3; i++) {
				var y = CY - 160 + i * 160, f = items[i][1];
				var m = mark(c, "tich " + (i + 1), "v", 672, y, 84, MINT); popIn(m, f, 40); glow(m, 30, 20, 0.9); all.push(m);
				var t = tline(c, "muc " + (i + 1), items[i][0], { size: 50, x: 730, y: y + 17, track: -16 }); reveal(t, [f + 1, f + 4], { dy: 8, blur: 6, dur: 5 }); span(t, f, n); all.push(t);
			}
			// "chỉ là nét hơn": vệt sáng quét qua thẻ đúng chữ "nét"
			var sh = rectL(c, "vet sang", { w: 150, h: CH * 1.5, fill: "#FFFFFF" }); T(sh).property("ADBE Rotate Z").setValue(18); blur(sh, 60); sh.blendingMode = BlendingMode.ADD; op(sh, 40);
			var mm = rectL(c, "matte vet sang", { w: CW, h: CH, r: 36, fill: "#FFFFFF", px: CX, py: CY }); sh.setTrackMatte(mm, TrackMatteType.ALPHA); mm.enabled = false; all.push(mm);
			K(P_(sh), [[163, [CX - CW, CY], "e"], [178, [CX + CW, CY], "h"]]); span(sh, 163, 179); all.push(sh);
			K(S_c(rim), [[164, s3(100), "h"], [165, s3(103), "o"], [173, s3(100), "h"]]);
			var Tx = [];
			Tx = Tx.concat(mgText(c, "T1", [{ t: "mà bất ngờ là nó giữ gần như", k: "s", x: 140, y: 380, w: [3, 7, 13, 20, 26, 31, 37, 46] }, { t: "y nguyên", k: "P", size: 200, col: MINT, x: 128, y: 552, w: [53, 59] }, { t: "cái bản nháp của mình luôn", k: "s", x: 946, y: 630, al: "r", w: [67, 70, 75, 81, 84, 90] }], 0, 152));
			Tx = Tx.concat(mgText(c, "T2", [{ t: "chỉ là", k: "s", x: 140, y: 400, w: [156, 160] }, { t: "nét hơn", k: "P", size: 210, col: MINT, x: 128, y: 570, w: [165, 170] }, { t: "thôi.", k: "s", x: 846, y: 590, w: [176] }], 156, n, { out: 0 }));
			all = all.concat(Tx); parentAll(all, cam); intro(c);
		})();

		// ================= MG4 · cảnh SÁNG: "rẻ hơn" (đúng) ≠ "ít đi" (không) =================
		(function () {
			var g0 = 1171, n = 93, c = newComp("MG4", W, H, n, "3_MG"); mgStage(c, n, { light: true, cy: 940 });
			var gh = ghost(c, "thử", n, { size: 700, y: 1840, op: 5, color: "#0B7C66", drift: -24 });
			var cam = mgCam(c, n, 100, 104, [40, 80]), all = [gh], DEEP = "#00765A";
			var Tx = mgText(c, "T", [
				{ t: "bản nháp chỉ làm mỗi lần thử", k: "s", size: 52, x: 132, y: 470, w: [1, 6, 16, 20, 25, 30, 35] },
				{ t: "rẻ hơn", k: "P", size: 236, col: DEEP, x: 116, y: 668, w: [40, 45] },
				{ t: "chứ *không* giúp mình thử", k: "s", size: 52, x: 132, y: 1040, w: [52, 57, 62, 68, 72], em: { color: INK, mult: 1.55 } },
				{ t: "ít đi", k: "B", size: 230, x: 124, y: 1240, w: [80, 84] }
			], 0, n, { ink: INK, noGlow: true, out: 0 });
			all = all.concat(Tx);
			// dấu tích cho "rẻ hơn", dấu gạch cho "ít đi" (cùng bộ icon với MG1 / MG3)
			var ok = mark(c, "tich re hon", "v", 900, 596, 128, MINT_D); popIn(ok, 46, 40); all.push(ok);
			var no = mark(c, "sai it di", "x", 640, 1166, 128, INK); popIn(no, 85, 40); all.push(no);
			// 6 đồng credit = 6 lần thử: mỗi đồng CO NHỎ lại (rẻ hơn) …
			for (var i = 0; i < 6; i++) {
				var co = shp(c, "credit " + (i + 1)); addEll(co, { w: 70, fill: MINT_D, name: "dong" }); addEll(co, { w: 44, stroke: "#FFFFFF", sw: 4, strokeOp: 75, name: "vanh" }); pos(co, 168 + i * 96, 790);
				K(S_c(co), [[24 + i * 2, s3(0), "x"], [30 + i * 2, s3(104), "s"], [34 + i * 2, s3(100), "h"], [40 + i, s3(100), "x"], [48 + i, s3(54), "s"], [54 + i, s3(58), "h"]]); span(co, 24 + i * 2, n); all.push(co);
			}
			var ln = rectL(c, "vach chia", { w: 820, h: 3, fill: INK, px: 540, py: 905 }); op(ln, 22); K(S_c(ln), [[48, [0, 100, 100], "x"], [60, [100, 100, 100], "h"]]); span(ln, 48, n); all.push(ln);
			// … nhưng số lần thử vẫn đủ 6 (chấm cuối định tắt rồi bật lại)
			for (i = 0; i < 6; i++) {
				var d = ellL(c, "lan thu " + (i + 1), { w: 58, fill: INK, px: 168 + i * 96, py: 1362 }); popIn(d, 62 + i * 2, 30);
				if (i == 5) K(O_(d), [[72, 0, "l"], [74, 100, "h"], [80, 100, "a"], [84, 26, "x"], [90, 100, "h"]]);
				all.push(d);
			}
			var lb = tline(c, "nhan van 6 lan", "vẫn 6 lần thử", { size: 42, color: INK, x: 760, y: 1378, track: -14 }); reveal(lb, [86, 87, 88, 89], { dy: 8, blur: 5, dur: 4 }); span(lb, 85, n); all.push(lb);
			parentAll(all, cam); var fl = intro(c); fl.blendingMode = BlendingMode.NORMAL; K(O_(fl), [[0, 60, "o"], [5, 0, "h"]]);
		})();

		// ================= BR1 · ô B-ROLL nền đen (chờ footage anh Hiếu) =================
		(function () {
			var n = 76, c = newComp("BR1", W, H, n, "3_MG"); var bg = solid(c, "nen den", "#000000"); span(bg, 0, n);
			var a = tline(c, "nhan 1", "B-ROLL", { size: 60, color: MINT, x: 540, y: 900, al: "c", track: 60 }); span(a, 0, n);
			var b = tline(c, "nhan 2", "anh hiếu đang giảng / chỉ lỗi trên màn hình", { size: 40, x: 540, y: 980, al: "c", track: -10 }); span(b, 0, n);
			var d = tline(c, "nhan 3", "44,20 → 46,73 s · 76 frame · thay bằng footage thật", { size: 32, color: "#8FA3A5", x: 540, y: 1050, al: "c", track: 0 }); span(d, 0, n);
			var fr = rectL(c, "khung", { w: 940, h: 1700, r: 30, stroke: "#1E4A50", sw: 3, dash: [20, 16], px: 540, py: 960 }); span(fr, 0, n);
		})();

		// ================= MG5 · "hiểu lỗi nằm ở đâu" =================
		(function () {
			var g0 = 1402, n = 66, c = newComp("MG5", W, H, n, "3_MG"); mgStage(c, n, { cy: 1120 });
			var gh = ghost(c, "lỗi", n, { font: PLAY, size: 880, y: 1740, op: 6, drift: -26 });
			var cam = mgCam(c, n, 100, 106, [39]), all = [gh];
			var PX = 540, PY = 1160, PW = 800, PH = 620;
			var pn = rectL(c, "bang prompt", { w: PW, h: PH, r: 40, fill: "#06343A", px: PX, py: PY }); op(pn, 92); fx(pn, "ADBE Drop Shadow", { "Opacity": 150, "Distance": 22, "Softness": 90, "Shadow Color": hex("#000809") }); popIn(pn, 2, 80); all.push(pn);
			var pr = rectL(c, "vien bang", { w: PW, h: PH, r: 40, stroke: "#CFFFF2", sw: 2.5, strokeOp: 45, px: PX, py: PY }); span(pr, 4, n); all.push(pr);
			for (var k = 0; k < 3; k++) { var dt = ellL(c, "cham " + k, { w: 16, fill: "#CFFFF2", px: PX - PW / 2 + 50 + k * 30, py: PY - PH / 2 + 46 }); op(dt, 40); span(dt, 4, n); all.push(dt); }
			var widths = [560, 640, 420, 600, 330], lines = [];
			for (var i = 0; i < 5; i++) {
				var w = widths[i], y = PY - PH / 2 + 140 + i * 92;
				var b = rectL(c, "dong prompt " + (i + 1), { w: w, h: 30, r: 15, fill: "#CFFFF2", px: PX - PW / 2 + 70 + w / 2, py: y }); op(b, 26);
				T(b).property("ADBE Anchor Point").setValue([-w / 2, 0]); pos(b, PX - PW / 2 + 70, y); K(S_c(b), [[5 + i * 2, [0, 100, 100], "x"], [13 + i * 2, [100, 100, 100], "h"]]); span(b, 5 + i * 2, n); lines.push(b); all.push(b);
			}
			// vạch dò chạy xuống rồi khoá vào dòng 3 đúng chữ "lỗi"
			var y3 = PY - PH / 2 + 140 + 2 * 92;
			var sc0 = rectL(c, "vach do", { w: PW - 60, h: 62, r: 16, fill: MINT }); op(sc0, 16); K(P_(sc0), [[14, [PX, PY - PH / 2 + 140], "s"], [38, [PX, y3], "h"]]); K(O_(sc0), [[14, 0, "l"], [17, 16, "h"], [38, 16, "l"], [41, 0, "h"]]); span(sc0, 14, 42); all.push(sc0);
			var hl = rectL(c, "dong LOI (mint)", { w: widths[2], h: 30, r: 15, fill: MINT, px: PX - PW / 2 + 70 + widths[2] / 2, py: y3 }); glow(hl, 20, 30, 1.6); K(O_(hl), [[38, 0, "l"], [40, 100, "h"]]); K(S_c(hl), [[38, s3(100), "h"], [39, [108, 150, 100], "x"], [47, s3(100), "h"]]); span(hl, 38, n); all.push(hl);
			var bx = rectL(c, "khung khoa loi", { w: widths[2] + 56, h: 86, r: 22, stroke: MINT, sw: 4, px: PX - PW / 2 + 70 + widths[2] / 2, py: y3 }); glow(bx, 20, 22, 1.2); popIn(bx, 39, 130); all.push(bx);
			var tg = chip(c, "tag loi", "lỗi ở *đây*", PX + 190, y3 - 96, { size: 46, box: "#00B37A", color: "#01211F", em: "#01211F" }); popIn(tg[0], 45, 50); all.push(tg[0]);
			var Tx = mgText(c, "T", [
				{ t: "mà giúp bạn hiểu", k: "s", x: 140, y: 344, w: [1, 19, 22, 34] },
				{ t: "lỗi", k: "P", size: 250, col: MINT, x: 124, y: 640, w: [39] },
				{ t: "nằm ở đâu", k: "B", size: 150, x: 370, y: 722, w: [45, 51, 54] }
			], 0, n, { out: 0 });
			all = all.concat(Tx); parentAll(all, cam); intro(c);
		})();

		// ====== comp xem tổng: GOC + CHU + MG đặt đúng chỗ ======
		var xem = newComp("XEM_P3", W, H, DUR, "9_XEM"); add(xem, findItem("GOC"), "GOC"); var cl = add(xem, findItem("CHU"), "CHU"); cl.audioEnabled = false;
		for (var s = 0; s < SEG.length; s++) { var it = findItem(SEG[s][0]); var l = add(xem, it, SEG[s][0] + " @" + SEG[s][1]); l.startTime = F(SEG[s][1]); l.audioEnabled = false; }
		log("MG xong: " + SEG.length + " comp"); app.project.save();
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line + " " + (e.fileName || "")); }
	done("t3");
})();
