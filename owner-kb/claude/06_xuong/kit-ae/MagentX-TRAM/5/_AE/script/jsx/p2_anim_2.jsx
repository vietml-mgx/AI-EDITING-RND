// TRAM 5 · PHASE 2 · ANIMATION phần 2: P2_MG3 (ống ngắm máy quay) · P2_MG4 (thanh trượt so sánh) · P2_MG5 (anh Hiếu rig + 14 thẻ xoắn quanh đầu)
// LUẬT DỰNG: tạo lớp → gom vào null → RỒI MỚI keyframe null.
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5_p2.jsx");
function relK(l, f0, f1, d, mode) { var v = P_(l).value; K(P_(l), [[f0, v, mode || "l"], [f1, [v[0] + d[0], v[1] + d[1]], "h"]]); return l; }
// mask elip cho layer (toạ độ pixel nguồn): cx, cy, w, h; mode ADD/SUBTRACT; feather; expansion
function maskEll(l, nm, cx, cy, w, h, mode, fe, ex) {
	var k = 0.5523, rx = w / 2, ry = h / 2, s = new Shape();
	s.vertices = [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]];
	s.inTangents = [[-rx * k, 0], [0, -ry * k], [rx * k, 0], [0, ry * k]]; s.outTangents = [[rx * k, 0], [0, ry * k], [-rx * k, 0], [0, -ry * k]]; s.closed = true;
	var m = l.property("ADBE Mask Parade").addProperty("ADBE Mask Atom"); m.name = nm; m.property("ADBE Mask Shape").setValue(s); m.maskMode = mode;
	if (fe) m.property("ADBE Mask Feather").setValue([fe, fe]); if (ex) m.property("ADBE Mask Offset").setValue(ex); return m;
}
(function () {
	try {
		var pf = new File(R5 + "_AE/TRAM5.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; W = 1080; H = 1920;
		log("xoa cu: " + cleanComps(/^P2_(MG3|MG4|MG5)$/));
		var OUTD = findItem("OUTPUT DEP.mp4"), AIN = imp(R5 + "ANH INPUT.png", "ANH INPUT.png");
		var SKY2 = imp("G:/Duc Viet/MagentX/TEST ANIMATION/1411/AIMM_HOI-THAM/02_PROJECT-AE/footage/troi/T2_cumulus-bank_32985126_2560.mp4", "T2_cumulus-bank_32985126_2560.mp4");
		var HCUT = imp(R5 + "_AE/hieu/hieu_cutout.png", "hieu_cutout.png");
		var i, k, n, m, t, l, END;

		// ================= MG3 · 27,47–34,90 · ỐNG NGẮM MÁY QUAY =================
		seg("P2_MG3", "MG3"); END = C.duration * 30;
		// footage: 3a chạy thường (cảnh phố 0,2→3,25 s), 3b chậm 0,58× trên cảnh mặt (3,45→6,0 s) — time remap bằng biểu thức (xoá hết key time remap thì AE ẩn thuộc tính)
		var v = coverVideo("M3 video", OUTD, 0); v.timeRemapEnabled = true; v.outPoint = C.duration;
		v.property("ADBE Time Remapping").expression = "var f = time * 30; f < " + L(915) + " ? linear(f, 0, " + L(914) + ", 0.2, 3.25) : linear(f, " + L(915) + ", " + END + ", 3.45, 6.0)";
		var sh1 = softShade("M3 bong tren", 110, 340, 38), sh2 = softShade("M3 bong duoi", 1800, 420, 42);
		var bk = brackets("M3 khung ngam", 540, 960, 960, 1720, 70, 5, "#FFFFFF"); op(bk, 85); K(S_c(bk), [[0, s3(112), "x"], [10, s3(100), "h"]]); fadeInK(bk, 0, 4);
		var rd = ellL(C, "M3 rec cham", { w: 22, fill: RD, px: 96, py: 130 }); expr(O_(rd), "Math.floor(time * 2) % 2 ? 25 : 100");
		var rt = tx("M3 rec", "REC", 30, FB, WH, 120, 141, "l", 20), tc = tx("M3 tc", "00:00:27:14", 30, FS, WH, 984, 141, "r", 10);
		srcText(tc).expression = "var t = 27 + 14 / 30 + time, s = Math.floor(t), fr = Math.floor((t - s) * 30); '00:00:' + (s < 10 ? '0' : '') + s + ':' + (fr < 10 ? '0' : '') + fr";
		var spx = tx("M3 thong so", "4K · 24 fps · 50 mm · f/1.8", 26, FS, WH, 540, 1840, "c", 10); op(spx, 80);
		var hud = [rd, rt, tc, spx]; for (i = 0; i < hud.length; i++) fadeInK(hud[i], 3, 4);
		// 3a: chip brief + phụ đề
		var chp = markerT("M3 brief", "PROMPT = brief cho ekip quay", 36, FB, INK, GR, 540, 280, { trk: -10, rad: 30 }), chpN = grpA("M3 brief", 540, 280, [chp.box, chp.t]);
		var cpn = smallI("M3 cap nho", "prompt viết như", 540, 1590, WH); shadowT(cpn, 0.45);
		var cpm = markerT("M3 cap to", "brief ekip quay", 104, FB, INK, GR, 540, 1680), cpmN = grpA("M3 cap to", 540, 1680, [cpm.box, cpm.t]);
		markerSweep(chp, L(848), 12); anMa(cpn, [L(848), L(858), L(866)]); markerSweep(cpm, L(875), 10);
		var e3a = L(912); outUpN(chpN, [chp.box, chp.t], e3a, 5); outUpN(cpmN, [cpm.box, cpm.t], e3a, 5); outUp([cpn], e3a, 5);
		spanAll([chp.box, chp.t, chpN], L(848), e3a + 6); spanAll([cpm.box, cpm.t, cpmN], L(875), e3a + 6); span(cpn, L(848), e3a + 6);
		// 3b: khung mặt (diễn viên) → lưới 1/3 (quay phim) → nguồn sáng + hướng (ánh sáng)
		var fD = L(919), fQ = L(961), fA = L(1005);
		var fb = brackets("M3 khung mat", 550, 640, 460, 560, 54, 7, GR);   /* đo trên frame 3b: mặt ~ y 330–900 */ K(S_c(fb), [[fD, s3(150), "x"], [fD + 8, s3(100), "h"]]); fadeInK(fb, fD, 3); expr(P_(fb), "value + [Math.sin(time * 2.1) * 5, Math.cos(time * 1.7) * 4]"); span(fb, fD, END);
		var tD = markerT("M3 tag dien", "DIỄN VIÊN · diễn gì", 30, FB, INK, GR, 440, 975, { trk: -5, rad: 24 }); markerSweep(tD, fD + 2, 8); spanAll([tD.box, tD.t], fD + 2, END);
		var GLN = [];
		for (k = 1; k < 3; k++) { var gv = rr("M3 luoi doc " + k, 2, 1920, 0, k * 360, 960, "#FFFFFF"); op(gv, 32); K(S_c(gv), [[fQ + k * 2, [100, 0, 100], "x"], [fQ + k * 2 + 10, s3(100), "h"]]); span(gv, fQ + k * 2, END);
			var gh = rr("M3 luoi ngang " + k, 1080, 2, 0, 540, k * 640, "#FFFFFF"); op(gh, 32); K(S_c(gh), [[fQ + 3 + k * 2, [0, 100, 100], "x"], [fQ + 3 + k * 2 + 10, s3(100), "h"]]); span(gh, fQ + 3 + k * 2, END); }
		var tQ = markerT("M3 tag may", "QUAY PHIM · đặt máy ở đâu", 30, FB, WH, "#0C0F10", 720, 1340, { trk: -5, rad: 24 }); markerSweep(tQ, fQ + 4, 8); spanAll([tQ.box, tQ.t], fQ + 4, END);
		var leak = ellL(C, "M3 nang chieu", { w: 1500, h: 1300, fill: "#FFB45A", px: 120, py: 260 }); blur(leak, 300); leak.blendingMode = BlendingMode.SCREEN; K(O_(leak), [[fA, 0, "s"], [fA + 16, 42, "h"]]); span(leak, fA, END);
		var sun = ellL(C, "M3 nguon sang", { w: 96, fill: "#FFE7A6", px: 140, py: 420 }); fx(sun, "ADBE Glo2", { "Glow Threshold": 20, "Glow Radius": 80, "Glow Intensity": 1.6, "Composite Original": 1 }); popK(sun, fA, 100); expr(S_c(sun), "value * (1 + 0.04 * Math.sin(time * 6))"); span(sun, fA, END);
		var ar = shp(C, "M3 huong sang"); addPath(ar, [[0, 0], [150, 150]], { closed: false, stroke: "#FFE7A6", sw: 7, cap: 1, trim: true, name: "than" }); addPath(ar, [[118, 142], [150, 150], [142, 118]], { closed: false, stroke: "#FFE7A6", sw: 7, cap: 1, join: 1, name: "dau" }); pos(ar, 190, 470);
		drawOn(ar, "than", fA + 4, 9); K(O_(ar), [[fA + 4, 0, "h"], [fA + 5, 100, "h"]]); span(ar, fA + 4, END);
		var tA = markerT("M3 tag sang", "ÁNH SÁNG · đánh từ phía nào", 30, FB, INK, AMBER_L, 330, 300, { trk: -5, rad: 24 }); markerSweep(tA, fA + 3, 9); spanAll([tA.box, tA.t], fA + 3, END);
		mblurAll(C); v.motionBlur = false; shadowsV4(C);

		// ================= MG4 · 38,80–43,00 · THANH TRƯỢT SO SÁNH =================
		seg("P2_MG4", "MG4"); END = C.duration * 30; bgIvory("M4");
		var ah = Math.round(560 * AIN.height / AIN.width), a1 = imgCard("M4 input", AIN, 560, ah, 18, 540, 230); shadowOn(a1, 0.2, 14, 60);
		var aN = grpA("M4 input", 540, 230, [a1]);
		var chI = markerT("M4 chip", "cùng 1 ảnh input", 30, FB, WH, INK, 540, 230 + ah / 2 + 44, { trk: -10, rad: 28 }), chIN = grpA("M4 chip", 540, 230 + ah / 2 + 44, [chI.box, chI.t]);
		var gd = vclipK("M4 tot", OUTD, 900, 1260, 44, 540, 1150, 3.3); gd.stretch = 170; shadowOn(gd, 0.25, 22, 90);
		var bd = vclipK("M4 xau", OUTD, 900, 1260, 44, 540, 1150, 3.3, { mosaic: 28, blur: 3 }); bd.stretch = 170;
		var sl = nul(C, "M4 slider"); pos(sl, 540, 1150);
		var mh = rr("M4 matte trai", 900, 1260, 0, 90, 1150, "#FFFFFF"); bd.moveBefore(mh); bd.setTrackMatte(mh, TrackMatteType.ALPHA); mh.enabled = false;
		var vl = rr("M4 vach", 6, 1260, 0, 540, 1150, "#FFFFFF"), hd = ellL(C, "M4 nut keo", { w: 100, fill: "#FFFFFF", px: 540, py: 1150 }); shadowOn(hd, 0.3, 8, 30);
		var tri = shp(C, "M4 mui"); addPath(tri, [[-14, -14], [-30, 0], [-14, 14]], { closed: true, fill: INK, name: "trai" }); addPath(tri, [[14, -14], [30, 0], [14, 14]], { closed: true, fill: INK, name: "phai" }); pos(tri, 540, 1150);
		vl.parent = sl; hd.parent = sl; tri.parent = sl;
		var lX = markerT("M4 nhan xau", "prompt đi xin", 34, FB, WH, RD, 270, 590, { trk: -10, rad: 28 }), lXN = grpA("M4 nhan xau", 270, 590, [lX.box, lX.t]);
		var lT = markerT("M4 nhan tot", "prompt phân tầng", 34, FB, INK, GR, 800, 590, { trk: -10, rad: 28 }), lTN = grpA("M4 nhan tot", 800, 590, [lT.box, lT.t]);
		var fN = grpA("M4 khung", 540, 1150, [gd, bd, mh, sl, lXN, lTN]);
		expr(P_(mh), "var p = thisComp.layer(\"M4 slider\").transform.position; [p[0] - 450, p[1]]");
		// keyframe sau khi gom
		enterY(aN, L(1166), -280, 12); stampIn(chIN, L(1194)); spanAll([chI.box, chI.t, chIN], L(1194), END);
		enterY(fN, L(1170), 360, 14); expr(P_(fN), "var t = Math.max(0, time - " + F(L(1170) + 15) + "); value + [0, -t * 3]");
		var sv = P_(sl).value; K(P_(sl), [[L(1221), sv, "e"], [L(1236), [sv[0] + 330, sv[1]], "h"], [L(1256), [sv[0] + 330, sv[1]], "e"], [L(1272), [sv[0] - 330, sv[1]], "h"], [L(1280), [sv[0] - 330, sv[1]], "e"], [L(1292), sv, "h"]]);
		expr(S_c(hd), "var sp = Math.abs(thisComp.layer(\"M4 slider\").transform.position.velocity[0]); value * (1 + Math.min(0.25, sp / 6000))");
		stampIn(lXN, L(1238)); spanAll([lX.box, lX.t, lXN], L(1238), END); stampIn(lTN, L(1272)); spanAll([lT.box, lT.t, lTN], L(1272), END);
		mblurAll(C); mh.motionBlur = false; shadowsV4(C);

		// ================= MG5 · 44,27–47,07 · anh Hiếu (rig đầu–thân) + 14 thẻ tầng xoắn quanh đầu =================
		seg("P2_MG5", "MG5"); END = C.duration * 30; var b5 = bgSky("M5", SKY2, 8); live(b5, 2);
		var HK = 0.95, HX = 540 - (620 - HCUT.width / 2) * HK, HY = 1060 - (280 - HCUT.height / 2) * HK;
		var TT = ["SCENE", "REFERENCES", "LOCATION", "BLOCKING", "FORMAT", "OPTICS", "CAMERA", "TIMING", "ACTING", "PHYSICS", "LIGHTING", "AUDIO", "STYLE", "QUALITY"];
		function layerCard(i, tag) {
			var nm = "M5 the " + (i + 2) + " " + tag, bg = rr(nm + " nen", 330, 96, 30, 0, 0, "#FFFFFF", { fillOp: 92 }); shadowOn(bg, 0.2, 10, 40);
			var dot = ellL(C, nm + " so nen", { w: 62, fill: i == 0 ? GR : INK, px: -117, py: 0 }), nt = T4(nm + " so", (i + 2 < 10 ? "0" : "") + (i + 2), 26, FB, i == 0 ? INK : GR, 0, 0, "c", 0); centerAt(nt, -117, 0);
			var tt = T4(nm + " ten", TT[i], 30, FB, INK, -67, 11, "l", 20); blur(tt, 9);
			var kids = [bg, dot, nt, tt], nn = nul(C, nm + " · cum"); pos(nn, 0, 0); for (var j = 0; j < kids.length; j++) kids[j].parent = nn; return { n: nn, kids: kids };
		}
		function orbO(i) { return { cx: 540, cy: 850 - i * 48, rx: 370, ry: 30, tilt: 0, th0: (200 + i * 52) * Math.PI / 180, w: 0.04, f0: 4 + Math.round(i * 3.4), nIn: 11, from: [540, 920],   /* xoắn bắt đầu từ đỉnh đầu trở lên: thẻ trước không che mặt (mặt ~ y 875–1170) */ s0: 92, persp: 0.2, rot0: 0, f1: END }; }
		for (i = 0; i < 14; i++) { var cb = layerCard(i, "sau"); orbitApply(cb.n, cb.kids, orbO(i), false); }
		// rig: gốc (null) → thân (thở, neo đáy) → đầu (xoay quanh cổ, đung đưa)
		var rg = nul(C, "M5 Hieu goc"); pos(rg, 540, 1920);
		var hB = add(C, HCUT, "M5 Hieu than"); T(hB).property("ADBE Anchor Point").setValue([645, 1500]); sc(hB, HK * 100); pos(hB, HX + (645 - HCUT.width / 2) * HK, HY + (1500 - HCUT.height / 2) * HK);
		maskEll(hB, "khoet dau", 620, 258, 380, 400, MaskMode.SUBTRACT, 4, -10);
		var hH = add(C, HCUT, "M5 Hieu dau"); T(hH).property("ADBE Anchor Point").setValue([620, 440]); sc(hH, HK * 100); pos(hH, HX + (620 - HCUT.width / 2) * HK, HY + (440 - HCUT.height / 2) * HK);
		maskEll(hH, "dau", 620, 258, 380, 400, MaskMode.ADD, 8, 0);
		hH.parent = hB; hB.parent = rg;
		expr(S_c(hB), "var b = Math.sin(time * 2.6); [value[0] * (1 - 0.004 * b), value[1] * (1 + 0.009 * b)]");
		expr(R_(hH), "Math.sin(time * 2.3) * 1.8 + Math.sin(time * 5.3 + 1) * 0.5");
		expr(P_(hH), "value + [Math.sin(time * 1.7) * 2.5, Math.cos(time * 2.3) * 2]");
		expr(R_(rg), "Math.sin(time * 1.2) * 0.5");
		K(P_(rg), [[0, [540, 2500], "x"], [14, [540, 1920], "h"]]);
		for (i = 0; i < 14; i++) { var cf = layerCard(i, "truoc"); orbitApply(cf.n, cf.kids, orbO(i), true); }
		var c5 = smallI("M5 nho", "bộ prompt của anh Hiếu", 540, 1650, WH); shadowT(c5, 0.5); anMa(c5, [L(1333), L(1337), L(1354), L(1358), L(1361)]);
		var m5 = markerT("M5 to", "14 tầng", 130, FB, INK, GR, 540, 1770), m5N = grpA("M5 to", 540, 1770, [m5.box, m5.t]); slamIn(m5N, L(1382), 170); spanAll([m5.box, m5.t, m5N], L(1382), END);
		mblurAll(C); hB.motionBlur = false; hH.motionBlur = false; shadowsV4(C);

		app.project.save(); log("xong phan 2: P2_MG3, P2_MG4, P2_MG5");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("p2a2");
})();
