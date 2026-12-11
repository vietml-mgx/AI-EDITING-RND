// TRAM 4 · Phase 3 lần 9 — đoạn A5 (A-roll 1215–1375 = 40,5–45,8 s), quay lại lần 8 và làm UI NỔI HƠN + CÓ ĐIỂM NHẤN.
// Việt 15/11: "mà đoạn này t thấy như ở lần 8 sẽ đẹp hơn quay lại lần 8 đi, sửa lại làm sao cho ui nhìn nổi hơn và có điểm nhấn"
//            (trước đó: "cú punch in dùng keyframe nảy ko dùng jumpcut tránh khựng")
// Lần 8 yếu ở đâu: kính trắng 64 % trên nền phòng be sáng → chìm; thẻ nhỏ (380×200), số 76 px, vòng giờ mảnh 8 px; thẻ "lỗi" không có cú nhấn; 3 pill nhỏ, đỏ đều nhau.
// Lần 9 (giữ bố cục + chữ + nhịp lần 8):
//  1. Thẻ TO hơn ~1,25× (460×240, số 124 px), kính ĐẶC hơn, bóng sâu hơn → tách khỏi nền.  A = kính trắng đặc · B = kính tối MagentX
//  2. Credit: số chuyển ĐỎ khi đang trừ + chip "−120" bật lò xo.   Thời gian: vòng dày 16 px + kim đồng hồ quay nhanh.
//  3. ĐIỂM NHẤN CHÍNH @1301 "nằm ở đâu": thẻ lỗi lật sang ĐỎ đặc + pound lò xo + 2 gợn sóng đỏ + quầng đỏ sau thẻ + "!" lắc;
//     A-roll punch-in KEYFRAME NẢY (lò xo ζ 0,55, 100 → 107 % quanh mặt) — không jump cut.
//  4. 3 pill to hơn, bật lò xo; pill ĐANG ĐƯỢC NÓI sáng đỏ, pill trước về màu thường → mắt chạy theo lời, chốt ở "model".
// $.global.A5_LIB = true → chỉ nạp hàm (để p2_aroll dùng lại khi Việt duyệt). Không thì dựng 2 comp styleframe + xuất frame soát.
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
var ST9 = {
	A: { id: "A", name: "A kinh trang dac", fill: "#FFFFFF", fillOp: 90, rim: "#FFFFFF", rimOp: 100, blur: 36, sh: [34, 22, 100], ink: INK, lab: GREY, trk: INK, trkOp: 12, hand: INK, pill: "#FFFFFF", pillOp: 100, pillT: INK, pillRim: null },
	B: { id: "B", name: "B kinh toi MagentX", fill: "#06191A", fillOp: 80, rim: GR, rimOp: 38, blur: 44, sh: [42, 22, 100], ink: WH, lab: "#8FB3AD", trk: "#FFFFFF", trkOp: 16, hand: WH, pill: "#06191A", pillOp: 86, pillT: WH, pillRim: GR }
};
// lò xo tắt dần (đầu vào mềm "ramp" frame) → p: 0 → 1 (có vượt nếu z < 1). pk = frame tới đỉnh đầu tiên.
function SPR9(f0, z, pk, ramp) {
	var wd = Math.PI / (pk / 30), w = z < 1 ? wd / Math.sqrt(1 - z * z) : wd;
	return "function sp(u) { if (u <= 0) return 0; var z = " + z + ", w = " + w.toFixed(4) + "; if (z < 1) { var wd = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * u) * (Math.cos(wd * u) + z * w / wd * Math.sin(wd * u)); } return 1 - Math.exp(-w * u) * (1 + w * u); }\n" +
		"var t = time - " + f0 + " / 30, p = 0; for (var i = 0; i < 6; i++) p += sp(t - i * " + (ramp || 2) + " / 150); p /= 6;\n";
}
// bật lò xo: scale s0 → 100 (vượt ~6 %), opacity 0 → 100 trong 2 frame
function popSpr(l, f, s0) { expr(S_c(l), SPR9(f, 0.5, 6) + "var k = " + (s0 || 55) + " + (100 - " + (s0 || 55) + ") * p; [value[0] * k / 100, value[1] * k / 100, value[2]]"); return l; }
// cú pound lò xo (đá 1 cái rồi về): biên tối đa "amp" (0,1 = +10 %)
function poundSpr(l, f, amp) {
	var code = "function sp(u) { if (u <= 0) return 0; var z = 0.45, w = " + (Math.PI / (4 / 30) / Math.sqrt(1 - 0.2025)).toFixed(4) + ", wd = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * u) * (Math.cos(wd * u) + z * w / wd * Math.sin(wd * u)); }\n" +
		"var t = time - " + f + " / 30, e = sp(t) - sp(t - 3 / 30), k = 1 + " + (amp / 1.25).toFixed(4) + " * e; [value[0] * k, value[1] * k, value[2]]";
	expr(S_c(l), code); return l;
}
function setSh9(l, sh) { var e = l.property("ADBE Effect Parade").property("ADBE Drop Shadow"); if (!e) e = fx(l, "ADBE Drop Shadow", {}); e.property("Opacity").setValue(sh[0] * 2.55); e.property("Distance").setValue(sh[1]); e.property("Softness").setValue(sh[2]); e.property("Direction").setValue(180); e.property("Shadow Color").setValue(hex("#06191A")); l.comment = "SH9"; return l; }
function glass9(nm, w, h, r, x, y, s) { var g = glassS(C, nm, w, h, r, x, y, { fill: s.fill, fillOp: s.fillOp, rim: s.rim, rimOp: s.rimOp, blur: s.blur }); setSh9(g[1], s.sh); return g; }
function fadeK9(l, ks) { K(O_(l), ks); return l; }
function kidOf(n, ls) { for (var i = 0; i < ls.length; i++) ls[i].parent = n; }
// Việt (chọn A): "thêm glow nhẹ và mask blur viền nhẹ feather nhiều, cho text" → mép chữ mềm (Gaussian nhỏ) + quầng glow bán kính lớn, cường độ thấp (feather rộng)
// 3 mức để Việt chọn trên sheet. Thứ tự hiệu ứng: blur viền → glow → bóng đổ (bóng không bị glow).
var TG9 = { 1: { b: 0.5, r: 28, i: 0.35 }, 2: { b: 0.9, r: 46, i: 0.5 }, 3: { b: 1.3, r: 68, i: 0.7 } };
function textGlow9(l, lv) {
	var g = TG9[lv]; if (!g) return l;
	var eb = fx(l, "ADBE Gaussian Blur 2", { "Blurriness": g.b, "Repeat Edge Pixels": 0 }, "BLUR VIEN (Viet)");
	var eg = fx(l, "ADBE Glo2", { "Glow Based On": 1, "Glow Threshold": 50, "Glow Radius": g.r, "Glow Intensity": g.i, "Composite Original": 1 }, "GLOW NHE (Viet)");
	try { l.property("ADBE Effect Parade").property("BLUR VIEN (Viet)").moveTo(1); l.property("ADBE Effect Parade").property("GLOW NHE (Viet)").moveTo(2); } catch (e) { log("textGlow moveTo: " + e.toString()); }
	return l;
}
// thẻ đỏ SAU ĐẦU Trâm: bản sao GOC + matte người RVM (luma) đặt TRÊN thẻ lỗi, DƯỚI pill + chữ; cùng cú zoom với GOC
var MATTE_A5 = "C:/Users/ceomg/viet-work/test_aehoc/alpha/a00000.png";   /* 162 frame = comp 1215–1376 */
function cutoutA5_9(G, f0, f1) {
	var MT = findItem("a00000.png");
	if (!MT) { var io = new ImportOptions(new File(MATTE_A5)); io.sequence = true; MT = app.project.importFile(io); }
	MT.mainSource.conformFrameRate = 30;
	var mt = add(C, MT, "A5 matte nguoi (RVM)"); mt.startTime = F(1215); punchA5_9(mt);
	var pr = add(C, G, "A5 nguoi truoc the loi"); pr.audioEnabled = false; punchA5_9(pr);
	pr.setTrackMatte(mt, TrackMatteType.LUMA); mt.enabled = false;
	span(pr, f0, f1); mt.inPoint = F(f0); mt.outPoint = F(f1);
	return pr;
}

// ===== dựng UI A5 lần 9 vào comp C (chữ A-roll + pill + thẻ). s = ST9.A / ST9.B =====
// lv = mức glow chữ (1–3, 0 = không), G = comp GOC (có thì dựng lớp người đè lên thẻ lỗi → thẻ nằm SAU ĐẦU)
function buildA5_9(s, withText, lv, G) {
	var L = [], TX = [];
	if (withText) {
		var s8 = small("A5 nho 1", "muốn tiết kiệm", [1233, 1239, 1245], anMa, 1231, 1280);
		var b8 = big("A5 to 1", "credit, thời gian", [1249, 1261, 1267], anRise4, 1248, 1280, GR); outUp([s8, b8], 1277, 4);
		var s9 = small("A5 nho 2", "phải biết lỗi", [1285, 1289, 1295], anMa, 1282, 1375);
		var b9 = big("A5 to 2", "nằm ở đâu", [1302, 1308, 1311], anPop4, 1301, 1322, RD); outUp([b9], 1317, 4);
		TX = [s8, b8, s9, b9]; if (lv) for (var t9 = 0; t9 < TX.length; t9++) textGlow9(TX[t9], lv);
	}
	// --- thẻ CREDIT (1249 → ra 1290) ---
	var CX = 300, GX = 780, Y = 290, CW = 460, CH = 240;
	var g8 = glass9("A5 credit", CW, CH, 52, CX, Y, s);
	var la = uiT("A5 credit nhan", "credit", 40, FM, s.lab, CX - CW / 2 + 40, Y - 45);
	var NUM = "var f = time * 30; var v = Math.round(1250 - Math.max(0, Math.min(1, (f - 1252) / 24)) * 120); var s = String(v); s.length > 3 ? s.slice(0, -3) + '.' + s.slice(-3) : s;";
	var n0 = T4("A5 credit so", "1.250", 124, FB, s.ink, CX - CW / 2 + 36, Y + 90, "l", -30), n1 = T4("A5 credit so do", "1.250", 124, FB, RD, CX - CW / 2 + 36, Y + 90, "l", -30);
	srcText(n0).expression = NUM; srcText(n1).expression = NUM;
	var cpB = rectL(C, "A5 chip tru nen", { w: 140, h: 62, r: 31, fill: RD, px: CX + CW / 2 - 96, py: Y - 58 }), cpT = T4("A5 chip tru chu", "–120", 36, FB, WH, CX + CW / 2 - 96, Y - 45, "c", -10);
	setSh9(cpB, [30, 8, 30]); var cp = grp("A5 chip tru", CX + CW / 2 - 96, Y - 58, [cpB, cpT]);
	var k8 = [g8[0], g8[1], la, n0], n8 = grp("A5 credit", CX, Y, k8.concat([n1, cp]));
	drop(n8, k8, 1249, 1375, 1290);
	fadeK9(n1, [[1252, 0, "l"], [1255, 100, "h"], [1290, 100, "a"], [1295, 0, "h"]]); span(n1, 1252, 1295);
	popSpr(cp, 1256, 40); fadeK9(cpB, [[1256, 0, "l"], [1258, 100, "h"], [1290, 100, "a"], [1295, 0, "h"]]); fadeK9(cpT, [[1257, 0, "l"], [1259, 100, "h"], [1290, 100, "a"], [1295, 0, "h"]]); span(cpB, 1256, 1295); span(cpT, 1256, 1295); span(cp, 1256, 1295);
	// --- thẻ THỜI GIAN (1261 → ra 1290): vòng dày 16 + kim quay ---
	var g9 = glass9("A5 thoi gian", CW, CH, 52, GX, Y, s), RX = GX - CW / 2 + 92, R = 56;
	var rg = shp(C, "A5 vong gio"); addEll(rg, { w: R * 2, stroke: s.trk, sw: 16, strokeOp: s.trkOp, name: "nen vong" }); var gp = addEll(rg, { w: R * 2, stroke: GR, sw: 16, name: "tien do" });
	try { gp.property("ADBE Vectors Group").property("ADBE Vector Graphic - Stroke").property("ADBE Vector Stroke Line Cap").setValue(2); } catch (e0) { }
	var tr = gp.property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim"); K(tr.property("ADBE Vector Trim End"), [[1262, 0, "e"], [1290, 100, "h"]]);
	pos(rg, RX, Y); if (s.id == "B") fx(rg, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 26, "Glow Intensity": 0.8, "Composite Original": 1 });
	var hd = shp(C, "A5 kim gio"); addPath(hd, [[0, 0], [0, -36]], { closed: false, stroke: s.hand, sw: 9, cap: 1, name: "kim" }); pos(hd, RX, Y);
	expr(R_(hd), "var f = time * 30 - 1262; f < 0 ? 0 : 720 * (1 - Math.exp(-f / 12))");
	var hc = ellL(C, "A5 tam kim", { w: 16, fill: s.hand, px: RX, py: Y });
	var ga = uiT("A5 gio chu", "thời gian", 58, FS, s.ink, RX + R + 28, Y + 20);
	var k9 = [g9[0], g9[1], rg, hd, hc, ga]; drop(grp("A5 gio", GX, Y, k9), k9, 1261, 1375, 1290);
	// --- thẻ LỖI (1296 →): vào như lần 8, @1301 LẬT ĐỎ + pound + gợn + quầng ---
	var tmp = uiT("A5 tmp do chu", "lỗi nằm ở đâu?", 66, FB, s.ink, 0, 0), txW = rect(tmp).w; tmp.remove();
	// thẻ hạ xuống y 390 (đáy 488) để đầu Trâm (đỉnh tóc ~457 → ~422 khi zoom) che phần đáy thẻ; chữ (baseline 414) vẫn nằm trên tóc, đọc trọn
	var LW = Math.round(190 + txW + 72), LH = 196, LX = 540, LY = 390, IX = LX - LW / 2 + 98, FL = 1301;   /* thẻ ôm chữ: lề trái tới icon 34, lề phải ~72 */
	var glw = rectL(C, "A5 loi quang do", { w: LW, h: LH, r: LH / 2, fill: RD, px: LX, py: LY }); fx(glw, "ADBE Gaussian Blur 2", { "Blurriness": 70, "Repeat Edge Pixels": 0 });
	var gw = glass9("A5 the loi", LW, LH, LH / 2, LX, LY, s);
	var red = rectL(C, "A5 the loi do", { w: LW, h: LH, r: LH / 2, fill: RD, px: LX, py: LY }); setSh9(red, [38, 22, 100]);
	var wb = ellL(C, "A5 canh bao nen", { w: 128, fill: RD, px: IX, py: LY }), wt = T4("A5 canh bao chu", "!", 86, FB, WH, IX, LY + 31, "c", 0);
	var wb2 = ellL(C, "A5 canh bao nen trang", { w: 128, fill: WH, px: IX, py: LY }), wt2 = T4("A5 canh bao chu do", "!", 86, FB, RD, IX, LY + 31, "c", 0);
	var wn = grp("A5 canh bao", IX, LY, [wb, wt, wb2, wt2]); expr(R_(wn), "var f = time * 30 - " + FL + "; f < 0 ? 0 : Math.sin(f * 0.9) * 12 * Math.exp(-f / 12)");
	var wx = uiT("A5 the loi chu", "lỗi nằm ở đâu?", 66, FB, s.ink, IX + 92, LY + 24), wx2 = uiT("A5 the loi chu trang", "lỗi nằm ở đâu?", 66, FB, WH, IX + 92, LY + 24);
	var rp = [];
	for (var q = 0; q < 2; q++) { var r = shp(C, "A5 loi gon " + q); addRect(r, { w: LW, h: LH, r: LH / 2, stroke: RD, sw: 7 }); pos(r, LX, LY); rp.push(r);
		var f0 = FL + q * 5; K(S_c(r), [[f0, s3(100), "x"], [f0 + 16, s3(q ? 128 : 122), "h"]]); fadeK9(r, [[f0, 90, "o"], [f0 + 16, 0, "h"]]); span(r, f0, f0 + 16); }
	var kL = [gw[0], gw[1], wb, wt, wx];   /* drop() chỉ đặt opacity + span cho các lớp này; wb/wt đã là con của wn */
	var nL = grp("A5 loi", LX, LY, [gw[0], gw[1], wx, glw, red, wx2, wn].concat(rp)); drop(nL, kL, 1296, 1375); span(wn, 1296, 1375);
	var nP = nul(C, "A5 loi · pound"); pos(nP, LX, LY); nL.parent = nP; poundSpr(nP, FL, 0.12); span(nP, 1296, 1375);
	if (G) cutoutA5_9(G, 1296, 1376);   /* lớp người đè lên thẻ lỗi (dựng SAU thẻ → nằm trên), pill + chữ dựng sau / đẩy lên trên */
	fadeK9(red, [[FL, 0, "l"], [FL + 2, 100, "h"]]); fadeK9(wx2, [[FL, 0, "l"], [FL + 2, 100, "h"]]); fadeK9(wb2, [[FL, 0, "l"], [FL + 2, 100, "h"]]); fadeK9(wt2, [[FL, 0, "l"], [FL + 2, 100, "h"]]);
	fadeK9(glw, [[FL, 0, "l"], [FL + 3, 70, "o"], [FL + 20, 34, "h"]]);
	var ls9 = [red, wx2, wb2, wt2, glw]; for (q = 0; q < ls9.length; q++) span(ls9[q], FL, 1375);
	// --- 3 PILL (1322 / 1342 / 1360): to hơn, bật lò xo, pill đang nói = đỏ ---
	var LB = ["input", "prompt", "model"], TF = [1322, 1342, 1360], PY = 1236, PH = 118, pad = 46, gap = 22, ws = [], tot = 0, i, tt = [];
	for (i = 0; i < 3; i++) { var t = T4("A5 pill chu " + i, LB[i], 60, FB, s.pillT, 0, 0, "l", -25), rr = rect(t); tt.push([t, rr]); ws.push(rr.w + 2 * pad); tot += rr.w + 2 * pad; }
	tot += gap * 2; var x = 540 - tot / 2;
	for (i = 0; i < 3; i++) {
		var cx = x + ws[i] / 2, t2 = tt[i][0], r2 = tt[i][1];
		var bg = rectL(C, "A5 pill nen " + i, { w: ws[i], h: PH, r: PH / 2, fill: s.pill, fillOp: s.pillOp, stroke: s.pillRim || undefined, sw: 2, strokeOp: 40, px: cx, py: PY }); setSh9(bg, s.sh);
		var rb = rectL(C, "A5 pill do " + i, { w: ws[i], h: PH, r: PH / 2, fill: RD, px: cx, py: PY });
		pos(t2, cx - (r2.l + r2.w / 2), PY - (r2.t + r2.h / 2));
		var tw = T4("A5 pill chu trang " + i, LB[i], 60, FB, WH, 0, 0, "l", -25); pos(tw, cx - (r2.l + r2.w / 2), PY - (r2.t + r2.h / 2));
		t2.moveBefore(bg); rb.moveBefore(t2); tw.moveBefore(rb);
		var n = grp("A5 pill " + i, cx, PY, [bg, t2, rb, tw]); popSpr(n, TF[i], 55);
		fadeK9(bg, [[TF[i], 0, "l"], [TF[i] + 2, 100, "h"]]); fadeK9(t2, [[TF[i] + 1, 0, "l"], [TF[i] + 3, 100, "h"]]);
		var hk = [[TF[i], 0, "l"], [TF[i] + 2, 100, "h"]], hw = [[TF[i] + 1, 0, "l"], [TF[i] + 3, 100, "h"]];
		if (i < 2) { hk.push([TF[i + 1], 100, "l"]); hk.push([TF[i + 1] + 4, 0, "h"]); hw.push([TF[i + 1], 100, "l"]); hw.push([TF[i + 1] + 4, 0, "h"]); }
		fadeK9(rb, hk); fadeK9(tw, hw);
		var ll = [bg, t2, rb, tw, n]; for (var j = 0; j < ll.length; j++) span(ll[j], TF[i], 1375);
		x += ws[i] + gap;
	}
	for (var m9 = TX.length - 1; m9 >= 0; m9--) TX[m9].moveToBeginning();   /* chữ A-roll luôn trên cùng (trên lớp người) */
	return L;
}
// A-roll ZOOM IN NHẸ @1301 (Việt: lần trước "khung hình dịch xuống" vì zoom quanh mặt → mọi thứ dưới mặt trôi xuống):
//  zoom quanh GIỮA NGƯỜI (540, 1100) → đầu nhích lên ~35 px vào sau thẻ, chân nhích xuống ~49 px, không còn cảm giác cả khung trôi.
//  lò xo êm ζ 0,85 (gần như không vượt), đầu vào mềm 4 frame, tới ~105,5 % sau ~12 frame, rồi vẫn trôi chậm thêm 0,8 % tới hết đoạn (không đứng chết).
function punchA5_9(g) {
	var Fc = [540, 1100], code = SPR9(1301, 0.85, 12, 4) + "var f = time * 30, dr = Math.max(0, Math.min(1, (f - 1313) / 62));\nif (f > 1400) { p = 0; dr = 0; } var s = 1 + 0.055 * p + 0.008 * dr * p;\n";
	expr(S_c(g), code + "[value[0] * s, value[1] * s, value[2]]");
	expr(P_(g), code + "[" + Fc[0] + " + s * (value[0] - " + Fc[0] + "), " + Fc[1] + " + s * (value[1] - " + Fc[1] + ")]");
}

if (!$.global.A5_LIB) (function () {
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/4/_AE/TRAM4.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; W = 1080; H = 1920; var FOLD9 = "9_SF lan 9 A5";
		var G = findItem("GOC"), OUT = "C:/Users/ceomg/viet-work/tram4/lan9/sf/"; new Folder(OUT).create();
		// vòng 2 (Việt chọn A): 3 comp = bản A + thẻ sau đầu + zoom mới, chữ glow mức 1 / 2 / 3
		var SH = [1268, 1290, 1300, 1306, 1316, 1330, 1368];
		delItem("SF9 A5 · A kinh trang dac"); delItem("SF9 A5 · B kinh toi MagentX");
		for (var lv = 1; lv <= 3; lv++) {
			C = newComp("SF9b A5 · A · glow chu muc " + lv, W, H, D4, FOLD9); C.motionBlur = true; C.shutterAngle = 180; C.shutterPhase = -90;
			var gL = add(C, G, "GOC"); gL.audioEnabled = false; punchA5_9(gL);
			buildA5_9(ST9.A, true, lv, G); mblurAll(C);
			try { C.layer("A5 nguoi truoc the loi").motionBlur = false; C.layer("A5 matte nguoi (RVM)").motionBlur = false; } catch (e5) { log("mb nguoi: " + e5.toString()); }   /* lớp người phải nhoè y như GOC (GOC không bật) → không lệch viền */
			for (var i = 0; i < SH.length; i++) C.saveFrameToPng(F(SH[i]) + 0.001, new File(OUT + "m" + lv + "_f" + SH[i] + ".png"));
		}
		app.project.save(); log("ok SF9b A5 glow 1-3");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line + "\n" + $.stack); }
	done("sf9");
})();
