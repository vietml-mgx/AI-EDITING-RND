// TRAM 4 · Phase 2 · chữ + UI kính trên 6 đoạn A-roll (14/11 khuya). Ref A = 062 Trắng iOS (chữ "ma → đặc", tô màu trái → phải, UI iOS), easing kiểu Apple.
// Việt chốt: cụm 2 tầng dưới cằm (nhỏ 64 trắng / to 130), Bricolage Grotesque khít, xanh #00F7A9 = đúng, đỏ #EE254F = sai, gần đủ câu bỏ từ đệm,
// danh sách = 3 pill bật lần lượt, A-roll giữ màu gốc (không gradient, chữ có bóng mềm), UI kính mờ iOS cạnh đầu / 2 bên vai.
// Frame = frame timeline (30 fps), mốc từ Whisper (C:\Users\ceomg\viet-work\tram4\loi\giong_16k.json).
$.evalFile("G:/Duc Viet/MagentX/TRAM/2/QC/_AE/script/jsx/kitSaaS.jsx");
var D4 = 1632, FS = "BricolageGrotesque24pt-SemiBold", FB = "BricolageGrotesque36pt-Bold", FM = "BricolageGrotesque24pt-Medium";
var WH = "#FFFFFF", GR = "#00F7A9", RD = "#EE254F", INK = "#07211F", GRD = "#007A55", YS = 1330, YB = 1462, TRK = -35;
var C = null;   // comp đang dựng

// ---------- chữ ----------
function shadowT(l, o) { fx(l, "ADBE Drop Shadow", { "Opacity": (o || 0.62) * 255, "Distance": 3, "Softness": 30, "Shadow Color": hex("#000000"), "Direction": 180 }); return l; }
function T4(nm, s, size, font, col, x, y, al, track) { return tline(C, nm, s, { size: size, font: font, color: col, track: track === undefined ? TRK : track, x: x, y: y, al: al || "c" }); }
function paint(l, word, col) { try { var d = srcText(l), v = d.value, i0 = v.text.indexOf(word); if (i0 < 0) { log("paint khong thay [" + word + "]"); return l; } var cr = v.characterRange(i0, i0 + word.length); cr.fillColor = hex(col); d.setValue(v); } catch (e) { log("paint: " + e.toString()); } return l; }
function selX(l, nm, props, code, by) {   // animator + Expression Selector (theo từ / ký tự)
	var a = _anim(l, nm); for (var k in props) if (props.hasOwnProperty(k)) _aprop(a, k, props[k]);
	var sel = a.property("ADBE Text Selectors").addProperty("ADBE Text Expressible Selector"); try { sel.property("ADBE Text Range Type2").setValue(by || 3); } catch (e1) { }
	try { sel.property("ADBE Text Expressible Amount").expression = code; } catch (e2) { log("selX " + nm + ": " + e2.toString()); } return a;
}
function head(T) { return "var T = [" + T.join(",") + "]; var i = Math.min(textIndex - 1, T.length - 1); var f = time * 30; "; }
// 062 "ma → đặc": từ hiện ở 40 % rồi đặc trong 3 frame
function anMa(l, T) { selX(l, "MA -> DAC", { "ADBE Text Opacity": 0, "ADBE Text Blur": [4, 4] }, head(T) + "f < T[i] ? 100 : 60 * (1 - Math.min(1, (f - T[i]) / 3));"); return l; }
// trồi + nét: mờ, thấp 16 px → nét trong 7 frame, ease-out
function anRise4(l, T) { selX(l, "TROI LEN", { "ADBE Text Opacity": 0, "ADBE Text Blur": [10, 10], "ADBE Text Position 3D": [0, 18, 0] }, head(T) + "var k = Math.max(0, Math.min(1, (f - T[i]) / 7)); k = 1 - Math.pow(1 - k, 3); 100 * (1 - k);"); return l; }
// bật nảy theo từ (easeOutBack nhẹ, kiểu iOS spring)
function anPop4(l, T) {
	selX(l, "HIEN", { "ADBE Text Opacity": 0 }, head(T) + "f < T[i] ? 100 : 0;");
	selX(l, "NAY", { "ADBE Text Scale 3D": [62, 62, 100] }, head(T) + "var k = Math.max(0, Math.min(1, (f - T[i]) / 9)); var c1 = 1.7, c3 = c1 + 1; var p = 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); 100 * (1 - p);");
	try { var mo = l.property("ADBE Text Properties").property("ADBE Text More Options"); mo.property("ADBE Text Anchor Point Option").setValue(2); mo.property("ADBE Text Anchor Point Align").setValue([0, -38]); } catch (e) { log("pop anchor: " + e.toString()); }
	return l;
}
function anCut(l, T) { selX(l, "BAT TAT", { "ADBE Text Opacity": 0 }, head(T) + "f < T[i] ? 100 : 0;"); return l; }
// 062: tô màu chạy trái → phải trên cả dòng (chữ trắng → màu nhấn)
function anSweep(l, col, f0, n) {
	var a = _anim(l, "TO MAU TRAI-PHAI"); _aprop(a, "ADBE Text Fill Color", hex(col)); var s = a.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
	K(s.property("ADBE Text Percent End"), [[f0, 0, "x"], [f0 + (n || 14), 100, "h"]]); return l;
}
// cụm ra: mờ + nhích lên 4 frame (trước khi cụm mới vào)
function outUp(ls, f, n) { n = n || 4; for (var i = 0; i < ls.length; i++) { var l = ls[i]; var p = P_(l).valueAtTime(F(f), true), q = p.slice(0); q[1] -= 22; K(P_(l), [[f, p, "a"], [f + n, q, "h"]]); K(O_(l), [[f, 100, "a"], [f + n, 0, "h"]]); l.outPoint = F(f + n); } }
function small(nm, s, T, an, f0, f1) { var l = T4(nm, s, 64, FS, WH, 540, YS); shadowT(l); (an || anMa)(l, T); span(l, f0, f1); return l; }
function big(nm, s, T, an, f0, f1, col) { var l = T4(nm, s, 130, FB, col || WH, 540, YB, "c", -40); shadowT(l, 0.55); (an || anRise4)(l, T); span(l, f0, f1); return l; }

// ---------- UI kính mờ iOS ----------
function grp(nm, x, y, ls) { var n = nul(C, nm + " · cum"); pos(n, x, y); for (var i = 0; i < ls.length; i++) if (ls[i]) ls[i].parent = n; return n; }
function glass(nm, w, h, r, x, y) { var g = glassS(C, nm, w, h, r, x, y, { fill: "#FFFFFF", fillOp: 60, rim: "#FFFFFF", rimOp: 90, blur: 34 }); return g; }
function popG(n, kids, f, f1, s0) {   // bật kiểu iOS: 82 → 103 → 100 trong 10 frame + hiện 3 frame; trôi nổi nhẹ
	K(S_c(n), [[f, s3(s0 || 82), "x"], [f + 5, s3(103), "m"], [f + 11, s3(100), "h"]]);
	for (var i = 0; i < kids.length; i++) if (kids[i]) { K(O_(kids[i]), [[f, 0, "l"], [f + 3, 100, "h"]]); span(kids[i], f, f1); }
	span(n, f, f1); expr(R_(n), "Math.sin(time * 1.7 + " + (f % 7) + ") * 0.6"); return n;
}
function fadeG(kids, f, n) { for (var i = 0; i < kids.length; i++) if (kids[i]) { try { K(O_(kids[i]), [[f, 100, "a"], [f + (n || 5), 0, "h"]]); } catch (e) { } } }
function uiT(nm, s, size, font, col, x, y, al) { return T4(nm, s, size, font || FS, col || INK, x, y, al || "l", -20); }
function dot(nm, x, y, d, col) { return ellL(C, nm, { w: d, fill: col, px: x, py: y }); }
function badge(nm, x, y, f, kind) {   // ✓ xanh / ✕ đỏ
	var b = tickS(C, nm, x, y, 64, f, kind);
	if (kind == "x") { try { b.property("ADBE Root Vectors Group").property("nen").property("ADBE Vectors Group").property("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(hex(RD)); } catch (e) { log("badge do: " + e.toString()); } }
	fx(b, "ADBE Drop Shadow", { "Opacity": 60, "Distance": 4, "Softness": 18, "Shadow Color": hex("#000000"), "Direction": 180 }); return b;
}
function vcard(nm, item, w, h, x, y, f, t0, bad) {   // thẻ video mini trong khung kính
	var g = glass(nm + " kinh", w + 16, h + 16, 30, x, y);
	var v = vcardS(C, nm, item, w, h, 24, { mosaic: bad ? 26 : 0, blur: bad ? 2.5 : 0 }); v.clip.startTime = F(f) - (t0 || 0); var l = add(C, v.comp, nm + " · clip"); pos(l, x, y);
	return [g[0], g[1], l];
}
function pillRow(id, labels, Tf, y, fill, tcol, f1) {   // 3 pill bật lần lượt, canh giữa
	var pad = 34, h = 94, gap = 18, ts = [], ws = [], tot = 0, i;
	for (i = 0; i < labels.length; i++) { var t = T4(id + " chu " + i, labels[i], 48, FS, tcol, 0, 0, "l", -25); var r = rect(t); ts.push([t, r]); ws.push(r.w + 2 * pad); tot += r.w + 2 * pad; }
	tot += gap * (labels.length - 1); var x = 540 - tot / 2, out = [];
	for (i = 0; i < labels.length; i++) {
		var cx = x + ws[i] / 2, t2 = ts[i][0], r2 = ts[i][1], bg = rectL(C, id + " nen " + i, { w: ws[i], h: h, r: h / 2, fill: fill, px: cx, py: y });
		fx(bg, "ADBE Drop Shadow", { "Opacity": 70, "Distance": 6, "Softness": 30, "Shadow Color": hex("#000000"), "Direction": 180 });
		pos(t2, cx - (r2.l + r2.w / 2), y - (r2.t + r2.h / 2)); t2.moveBefore(bg);
		var n = grp(id + " " + i, cx, y, [bg, t2]); K(S_c(n), [[Tf[i], s3(55), "x"], [Tf[i] + 5, s3(106), "m"], [Tf[i] + 10, s3(100), "h"]]);
		K(O_(bg), [[Tf[i], 0, "l"], [Tf[i] + 2, 100, "h"]]); K(O_(t2), [[Tf[i] + 1, 0, "l"], [Tf[i] + 4, 100, "h"]]); span(bg, Tf[i], f1); span(t2, Tf[i], f1); span(n, Tf[i], f1);
		out.push(bg); out.push(t2); x += ws[i] + gap;
	}
	return out;
}

(function () {
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/4/_AE/TRAM4.aep");
		if (!(app.project.file && app.project.file.fsName == pf.fsName)) {
			if (pf.exists) app.open(pf);
			else {
				if (app.project.file) { app.project.save(); app.newProject(); }
				if (app.project.numItems != 0) { log("ERROR project dang mo khong trong: " + (app.project.file ? app.project.file.fsName : "untitled") + " — dung lai"); done("p2"); return; }
				app.project.save(pf);
			}
		}
		FPS = 30; W = 1080; H = 1920;
		try { app.project.bitsPerChannel = 16; } catch (e0) { }
		var goc = findItem("cat_tho.mp4") || importFile("G:/Duc Viet/MagentX/TRAM/4/cat_tho.mp4", "0_FOOTAGE");
		var A = findItem("tram_ai_draft480_A.mp4") || importFile("G:/Duc Viet/MagentX/ELEMENTS/1108 (1)/tram_ai_draft480_A.mp4", "0_FOOTAGE");
		var B = findItem("tram_ai_hd1080_B.mp4") || importFile("G:/Duc Viet/MagentX/ELEMENTS/1108 (1)/tram_ai_hd1080_B.mp4", "0_FOOTAGE");
		var G = newComp("GOC", W, H, D4, "1_GOC"); var gl0 = add(G, goc, "cat_tho (4K → 50 %)"); sc(gl0, 50); pos(gl0, 540, 960);
		C = newComp("P2_AROLL", W, H, D4, "2_PHASE2"); C.motionBlur = true; C.shutterAngle = 180; C.shutterPhase = -90;
		var gL = add(C, G, "GOC"); gL.audioEnabled = false;
		var all = [], L, E;
		// ===== A1 · 0–129 · hook =====
		var s1 = small("A1 nho 1", "học khoá", [0, 8], anMa, 0, 44);
		var b1 = big("A1 to 1", "AI Media Mastery", [12, 19, 26], anRise4, 10, 66, GR); try { var d1 = srcText(b1), v1d = d1.value; v1d.fontSize = 112; d1.setValue(v1d); var rb = rect(b1); pos(b1, 540 - (rb.l + rb.w / 2), YB - 8); } catch (eF) { log("A1 co chu: " + eF.toString()); }   /* ngoại lệ 3 từ: nhỏ hơn để không chạm mép */
		var s1b = small("A1 nho 2", "rồi mới biết", [42, 46, 50], anRise4, 42, 66); outUp([s1], 40, 4); outUp([s1b, b1], 62, 4);
		var s2 = small("A1 nho 3", "model xịn chưa chắc", [67, 73, 82, 86], anMa, 66, 129);
		var b2 = big("A1 to 2", "video đẹp", [98, 103], anPop4, 97, 129, RD);
		// UI: chip chọn model (trái) + thẻ video "chưa đẹp" có ✕ đỏ (phải)
		var c1 = glass("A1 chip model", 300, 128, 64, 200, 640); var c1d = dot("A1 chip cham", 92, 640, 22, GR);
		var c1a = uiT("A1 chip nhan", "model", 30, FM, "#4C5E5C", 118, 618); var c1b = uiT("A1 chip ten", "Seedance 2.5", 40, FS, INK, 118, 668);
		popG(grp("A1 chip", 200, 640, [c1[0], c1[1], c1d, c1a, c1b]), [c1[0], c1[1], c1d, c1a, c1b], 67, 129);
		var v1 = vcard("A1 the video", A, 220, 300, 905, 690, 96, 0.4, true); var x1 = badge("A1 dau x", 1000, 548, 106, "x");
		popG(grp("A1 video", 905, 690, v1), v1, 96, 129); span(x1, 106, 129);
		// ===== A2 · 316–461 · đẹp hay xấu → phụ thuộc vào 3 pill =====
		var s3_ = small("A2 nho 1", "video AI", [318, 325], anMa, 316, 349);
		var b3 = big("A2 to 1", "đẹp hay xấu", [331, 337, 340], anRise4, 330, 349, WH); paint(b3, "đẹp", GR); paint(b3, "xấu", RD);
		outUp([s3_, b3], 345, 4);
		var s4 = small("A2 nho 2", "phụ thuộc vào", [347, 353, 357], anRise4, 347, 461);
		pillRow("A2 pill", ["ảnh input", "prompt", "model"], [386, 416, 445], 1440, GR, INK, 461);
		var v2 = vcard("A2 the dep", B, 210, 290, 190, 660, 329, 1.0, false); var t2 = badge("A2 dau tich", 280, 525, 333, "v");
		var v3 = vcard("A2 the xau", A, 210, 290, 895, 660, 338, 1.4, true); var x2 = badge("A2 dau x", 985, 525, 342, "x");
		popG(grp("A2 dep", 190, 660, v2), v2, 329, 461); popG(grp("A2 xau", 895, 660, v3), v3, 338, 461); span(t2, 333, 461); span(x2, 342, 461);
		// ===== A3 · 671–761 · input chuẩn → chọn model xịn nhất? =====
		var s5 = small("A3 nho 1", "input", [677], anMa, 673, 704);
		var b5 = big("A3 to 1", "chuẩn rồi", [683, 689], anPop4, 682, 704, GR); outUp([s5, b5], 701, 4);
		var s6 = small("A3 nho 2", "cứ chọn model", [706, 710, 717], anMa, 705, 761);
		var b6 = big("A3 to 2", "xịn nhất?", [724, 731], anCut, 723, 761, RD);
		var g3 = glass("A3 the input", 320, 132, 40, 195, 630); var g3a = uiT("A3 the nhan", "ảnh input", 40, FS, INK, 60, 645); var tg3 = toggleS(C, "A3 cong tac", 285, 630, false, 683);
		popG(grp("A3 input", 195, 630, [g3[0], g3[1], g3a].concat(tg3.all)), [g3[0], g3[1], g3a].concat(tg3.all), 673, 761);
		var g4 = glass("A3 danh sach", 300, 300, 36, 890, 660), rowsY = [565, 660, 755], RN = ["Seedance 2.5", "Omni Flash 1.2", "Kling"], rl = [g4[0], g4[1]];
		var hl = rectL(C, "A3 dong chon", { w: 268, h: 78, r: 22, fill: GR, px: 890, py: 565 }); op(hl, 45); rl.push(hl); K(P_(hl), [[716, [890, 565], "m"], [726, [890, 660], "m"], [736, [890, 755], "m"], [744, [890, 565], "h"]]);
		for (var r = 0; r < 3; r++) { rl.push(dot("A3 cham " + r, 785, rowsY[r], 18, GRD)); rl.push(uiT("A3 dong " + r, RN[r], 36, FS, INK, 808, rowsY[r] + 13)); }
		popG(grp("A3 list", 890, 660, rl), rl, 708, 761);
		var q3 = ellL(C, "A3 hoi nen", { w: 70, fill: RD, px: 1018, py: 520 }); var q3t = T4("A3 hoi chu", "?", 46, FB, WH, 1018, 537, "c", 0); var qn = grp("A3 hoi", 1018, 520, [q3, q3t]);
		K(S_c(qn), [[746, s3(30), "x"], [751, s3(110), "m"], [757, s3(100), "h"]]); span(q3, 746, 761); span(q3t, 746, 761); span(qn, 746, 761);
		// ===== A4 · 839–884 · mỗi model một thế mạnh =====
		var s7 = small("A4 nho", "mỗi model", [840, 844], anMa, 839, 884);
		var b7 = big("A4 to", "thế mạnh riêng", [862, 866, 871], anRise4, 861, 884, WH); anSweep(b7, GR, 866, 12);
		var CH = [["Seedance 2.5", 230, 600, 846], ["Omni Flash 1.2", 875, 650, 851], ["Kling", 215, 790, 856]];
		for (var k = 0; k < 3; k++) { var w = CH[k][0].length * 21 + 90, gk = glass("A4 chip " + k, w, 96, 48, CH[k][1], CH[k][2]), dk = dot("A4 cham " + k, CH[k][1] - w / 2 + 40, CH[k][2], 20, GR), tk = uiT("A4 ten " + k, CH[k][0], 38, FS, INK, CH[k][1] - w / 2 + 62, CH[k][2] + 13);
			popG(grp("A4 chip " + k, CH[k][1], CH[k][2], [gk[0], gk[1], dk, tk]), [gk[0], gk[1], dk, tk], CH[k][3], 884); }
		// ===== A5 · 1215–1375 · tiết kiệm credit, thời gian → lỗi nằm ở đâu → 3 pill đỏ =====
		var s8 = small("A5 nho 1", "muốn tiết kiệm", [1233, 1239, 1245], anMa, 1231, 1280);
		var b8 = big("A5 to 1", "credit, thời gian", [1249, 1261, 1267], anRise4, 1248, 1280, GR); outUp([s8, b8], 1277, 4);
		var s9 = small("A5 nho 2", "phải biết lỗi", [1285, 1289, 1295], anMa, 1282, 1375);
		var b9 = big("A5 to 2", "nằm ở đâu", [1302, 1308, 1311], anPop4, 1301, 1322, RD); outUp([b9], 1317, 4);
		pillRow("A5 pill", ["input", "prompt", "model"], [1322, 1342, 1360], 1440, RD, WH, 1375);
		var g8 = glass("A5 credit", 290, 150, 40, 200, 640), g8a = uiT("A5 credit nhan", "credit", 32, FM, "#4C5E5C", 82, 610), g8b = T4("A5 credit so", "1.250", 56, FB, INK, 82, 675, "l", -30);
		try { srcText(g8b).expression = "var f = time * 30; var v = Math.round(1250 - Math.max(0, Math.min(1, (f - 1252) / 24)) * 120); var s = String(v); s.length > 3 ? s.slice(0, -3) + '.' + s.slice(-3) : s;"; } catch (e3) { log("credit expr: " + e3.toString()); }
		var g8d = dot("A5 credit cham", 300, 600, 18, GR); popG(grp("A5 credit", 200, 640, [g8[0], g8[1], g8a, g8b, g8d]), [g8[0], g8[1], g8a, g8b, g8d], 1249, 1300);
		fadeG([g8[0], g8[1], g8a, g8b, g8d], 1292, 6);
		var g9 = glass("A5 thoi gian", 300, 150, 40, 880, 640), g9r = ringS(C, "A5 vong gio", 790, 640, 38, 1262, 1290), g9a = uiT("A5 gio nhan", "thời gian", 34, FS, INK, 842, 652);
		popG(grp("A5 gio", 880, 640, [g9[0], g9[1], g9r, g9a]), [g9[0], g9[1], g9r, g9a], 1261, 1300); fadeG([g9[0], g9[1], g9r, g9a], 1292, 6);
		var wb = ellL(C, "A5 canh bao nen", { w: 150, fill: RD, px: 885, py: 640 }); fx(wb, "ADBE Drop Shadow", { "Opacity": 80, "Distance": 6, "Softness": 30, "Shadow Color": hex("#000000"), "Direction": 180 });
		var wt = T4("A5 canh bao chu", "!", 96, FB, WH, 885, 674, "c", 0); var wn = grp("A5 canh bao", 885, 640, [wb, wt]);
		K(S_c(wn), [[1300, s3(40), "x"], [1306, s3(108), "m"], [1313, s3(100), "h"]]); expr(R_(wn), "var f = time * 30 - 1300; f < 0 ? 0 : Math.sin(f * 0.9) * 8 * Math.exp(-f / 14)"); span(wb, 1300, 1375); span(wt, 1300, 1375); span(wn, 1300, 1375);
		// ===== A6 · 1520–1632 · comment Mastery → nhấn link bên dưới =====
		var s10 = small("A6 nho 1", "comment", [1520], anMa, 1520, 1550);
		var b10 = big("A6 to 1", "Mastery", [1531], anPop4, 1530, 1550, GR); outUp([s10, b10], 1546, 4);
		var s11 = small("A6 nho 2", "hoặc nhấn vào", [1549, 1553, 1559], anMa, 1548, 1580);
		var b11 = big("A6 to 2", "link bên dưới", [1562, 1566, 1569], anRise4, 1561, 1632, GR); outUp([s11], 1577, 4);
		var s12 = small("A6 nho 3", "để biết thêm thông tin", [1579, 1584, 1588, 1591, 1595], anMa, 1579, 1632);
		var ar = shp(C, "A6 mui ten"); addPath(ar, [[0, -34], [0, 30]], { closed: false, stroke: GR, sw: 9, cap: 1, name: "than" }); addPath(ar, [[-20, 12], [0, 32], [20, 12]], { closed: false, stroke: GR, sw: 9, cap: 1, join: 1, name: "dau" });
		pos(ar, 540, 1560); expr(P_(ar), "var f = time * 30 - 1572; value + [0, f < 0 ? 0 : Math.abs(Math.sin(f * 0.16)) * 16]"); fx(ar, "ADBE Drop Shadow", { "Opacity": 100, "Distance": 3, "Softness": 20, "Shadow Color": hex("#000000"), "Direction": 180 });
		K(O_(ar), [[1572, 0, "l"], [1576, 100, "h"]]); span(ar, 1572, 1632);
		var gc = glass("A6 o comment", 360, 116, 58, 225, 640), av = dot("A6 avatar", 88, 640, 62, "#C9D3D1"), tc = uiT("A6 go chu", "Mastery", 40, FS, INK, 134, 654);
		selX(tc, "GO CHU", { "ADBE Text Opacity": 0 }, "var f = time * 30; var T = 1532 + (textIndex - 1) * 2; f < T ? 100 : 0;", 1);
		var sb = ellL(C, "A6 nut gui", { w: 70, fill: GR, px: 358, py: 640 }); var sa = shp(C, "A6 nut gui mui ten"); addPath(sa, [[-12, 0], [12, 0]], { closed: false, stroke: INK, sw: 6, cap: 1, name: "a" }); addPath(sa, [[2, -11], [13, 0], [2, 11]], { closed: false, stroke: INK, sw: 6, cap: 1, join: 1, name: "b" }); pos(sa, 358, 640);
		popG(grp("A6 comment", 225, 640, [gc[0], gc[1], av, tc, sb, sa]), [gc[0], gc[1], av, tc, sb, sa], 1520, 1632);
		var gb = glass("A6 nut link", 330, 108, 54, 880, 700), bt = uiT("A6 nut chu", "AI Media Mastery", 34, FS, INK, 742, 712);
		var bnN = grp("A6 nut", 880, 700, [gb[0], gb[1], bt]); popG(bnN, [gb[0], gb[1], bt], 1556, 1632); pressN(C, [bnN], 880, 700, [1566], 93, "A6 nut bam");
		var cur = cursorS(C, "A6 con tro"); cursorGo(C, cur, [[1556, [1010, 860]], [1566, [905, 715]], [1584, [960, 800]]], [1566]); span(cur, 1556, 1632);
		app.project.save(); log("P2_AROLL: " + C.numLayers + " layer");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("p2");
})();
