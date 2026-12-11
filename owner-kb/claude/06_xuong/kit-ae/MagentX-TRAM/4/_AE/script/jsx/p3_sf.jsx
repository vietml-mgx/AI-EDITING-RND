// TRAM 4 · Phase 3 · STYLEFRAME tĩnh cho 5 đoạn MG + thẻ nhân vật (Việt duyệt look trước khi animate).
// Brief đã chốt: nền xen kẽ trắng ngà #F6F9F8 ↔ trời mây thật (Pexels) · xanh = đúng / đỏ = sai · chữ xanh trên nền sáng #007A55, khối #00F7A9 ·
// Bricolage khít · UI trắng (nền sáng) / kính (nền trời) · bóng mức 2 · MG4 = UI Higgsfield thật (bảng chọn model) + clip mẫu (placeholder) · MG2 placeholder.
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
var OUT = "C:/Users/ceomg/viet-work/tram4/sf3/";
function bgIvory(c) { var s = solid(c, "nen trang nga", "#F6F9F8"); fx(s, "ADBE Ramp", { "Start of Ramp": [540, 620], "Start Color": hex("#FFFFFF"), "End of Ramp": [540, 2200], "End Color": hex("#E4ECE9"), "Ramp Shape": 2 }); return s; }
function bgSky(c, item, t0) { var l = add(c, item, "troi that"); l.audioEnabled = false; sc(l, 1920 / item.height * 100); pos(l, 540, 960); l.startTime = -t0; return l; }
function shUI(l) { fx(l, "ADBE Drop Shadow", { "Opacity": BONG_UI.o * 2.55, "Distance": BONG_UI.d, "Softness": BONG_UI.s, "Shadow Color": hex("#06191A"), "Direction": 180 }); return l; }
function shT(l) { fx(l, "ADBE Drop Shadow", { "Opacity": BONG_CHU.o * 2.55, "Distance": BONG_CHU.d, "Softness": BONG_CHU.s, "Shadow Color": hex("#06191A"), "Direction": 180 }); return l; }
function wcard(nm, w, h, r, x, y) { return shUI(rectL(C, nm, { w: w, h: h, r: r, fill: "#FFFFFF", stroke: "#07211F", sw: 2, strokeOp: 9, px: x, py: y })); }
function gcard(nm, w, h, r, x, y) { var g = glass(nm, w, h, r, x, y); shUI(g[1]); return g; }
function title(sm, bg, colS, colB, sky, ys, yb, sizeB) {   // cụm 2 tầng sát nhau (giống A-roll)
	var a = T4("tieu de nho", sm, 64, FS, colS, 540, ys || 400), b = T4("tieu de to", bg, sizeB || 124, FB, colB, 540, yb || 526, "c", -40);
	if (sky) { shT(a); shT(b); } return [a, b];
}
function chipL(nm, s, x, y, fill, tcol, size) { var p = pillS(C, nm, s, x, y, { h: (size || 34) * 2.1, size: size || 34, fill: fill, tcol: tcol }); return p; }
function vclip(nm, item, w, h, r, x, y, t0, o) { o = o || {}; var v = vcardS(C, nm, item, w, h, r, { mosaic: o.mosaic, blur: o.blur }); v.clip.startTime = -(t0 || 0); var l = add(C, v.comp, nm + " · clip"); pos(l, x, y); if (o.hue) fx(l, "ADBE HUE SATURATION", { "Master Hue": 28 }); return l; }
function sf(name) { C = newComp(name, W, H, 30, "6_STYLEFRAME P3"); return C; }
function tickL(nm, x, y, kind, size) { var b = tickS(C, nm, x, y, size || 54, -20, kind); if (kind == "x") { try { b.property("ADBE Root Vectors Group").property("nen").property("ADBE Vectors Group").property("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(hex(RD)); } catch (e) { } } return b; }
function bullet(nm, s, x, y, kind, col, size) { tickL(nm + " dau", x + 25, y - 13, kind || "v", 44); return uiT(nm, s, size || 36, FS, col || INK, x + 62, y); }

(function () {
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/4/_AE/TRAM4.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; W = 1080; H = 1920; new Folder(OUT).create();
		var A = findItem("tram_ai_draft480_A.mp4"), B = findItem("tram_ai_hd1080_B.mp4"), G = findItem("GOC");
		var TR = "G:/Duc Viet/MagentX/TEST ANIMATION/1411/AIMM_HOI-THAM/02_PROJECT-AE/footage/troi/";
		var T2 = findItem("T2_cumulus-bank_32985126_2560.mp4") || importFile(TR + "T2_cumulus-bank_32985126_2560.mp4", "0_FOOTAGE");
		var T4i = findItem("T4_moving-white-clouds_33764940_2560.mp4") || importFile(TR + "T4_moving-white-clouds_33764940_2560.mp4", "0_FOOTAGE");
		var HF3 = findItem("hf_chon-model_3-model.png") || importFile("G:/Duc Viet/MagentX/TRAM/4/_AE/higgsfield/hf_chon-model_3-model.png", "0_FOOTAGE");
		var LOGO = findItem("Typo-07.png") || importFile("G:/Duc Viet/MagentX/Typo/Typo-07.png", "0_FOOTAGE");
		var HIEU = findItem("face_hieu.png") || importFile("G:/Duc Viet/MagentX/HIEU/1/hybrid1/face_hieu.png", "0_FOOTAGE");
		log("A " + A.width + "x" + A.height + " · B " + B.width + "x" + B.height + " · T2 " + T2.width + "x" + T2.height);
		var list = [], i, c;
		// SF1 · MG1 6,4 s · "model chỉ là phần nhỏ, phần lớn nằm ở chỗ ít ai để ý" — thanh dung lượng kiểu iOS
		c = sf("SF3_01_MG1_phan-nho"); bgIvory(c); title("model chỉ là", "phần nhỏ", INK, INK, false);
		wcard("the dung luong", 900, 440, 48, 540, 1020); uiT("tieu de the", "Video đẹp", 52, FB, INK, 130, 880); uiT("phan tram", "100 %", 38, FM, GREY, 950, 878, "r");
		rectL(C, "thanh nen", { w: 820, h: 64, r: 32, fill: "#DCE6E2", px: 540, py: 960 }); rectL(C, "thanh model", { w: 118, h: 64, r: 32, fill: GR, x: 59, px: 130, py: 960 });
		T4("dau hoi", "?", 46, FB, "#7D8F8B", 640, 976, "c", 0);
		dot("cham model", 152, 1070, 24, GR); uiT("nhan model", "model", 42, FS, INK, 182, 1085); uiT("nhan model phu", "phần nhỏ", 36, FM, GREY, 950, 1085, "r");
		dot("cham an", 152, 1150, 24, "#B9C8C3"); uiT("nhan an", "phần lớn", 42, FS, INK, 182, 1165); uiT("nhan an phu", "ít ai để ý", 36, FS, RD, 950, 1165, "r");
		list.push(c);
		// SF2 · thẻ nhân vật 9,3 s · "mình là Trâm đến từ MagentX" — thẻ footage trên trời
		c = sf("SF3_02_the-nhan-vat"); bgSky(c, T2, 2);
		var gl = add(C, G, "Tram (the)"); gl.startTime = -9.3; var mt = rectL(C, "matte the", { w: 742, h: 538, r: 52, fill: "#FFFFFF", px: 539.5, py: 847.5 }); gl.setTrackMatte(mt, TrackMatteType.ALPHA); mt.enabled = false;
		shUI(rectL(C, "vien the", { w: 742, h: 538, r: 52, stroke: "#FFFFFF", sw: 6, strokeOp: 95, px: 539.5, py: 847.5 }));
		var pl = chipL("pill ten", "trâm · magentx", 540, 1200, GR, INK, 40); shUI(pl.bg);
		list.push(c);
		// SF3 · MG2 16,3 s · "ảnh input mờ thì video chất lượng kém"
		c = sf("SF3_03_MG2_input-mo"); bgIvory(c); title("ảnh input mờ", "video kém", INK, RD, false);
		wcard("the input", 400, 560, 40, 285, 1080); vclip("anh input mo", B, 352, 440, 28, 285, 1035, 1.2, { blur: 16 }); uiT("nhan input", "ảnh input", 40, FS, INK, 285, 1318, "c");
		wcard("the video", 400, 560, 40, 795, 1080); vclip("video kem", A, 352, 440, 28, 795, 1035, 2.0, { mosaic: 18 }); var tg = chipL("nhan kem", "chất lượng kém", 795, 1300, RD, WH, 32);
		var ar = shp(C, "mui ten"); addPath(ar, [[-30, 0], [26, 0]], { closed: false, stroke: INK, sw: 8, cap: 1, name: "a" }); addPath(ar, [[8, -18], [28, 0], [8, 18]], { closed: false, stroke: INK, sw: 8, cap: 1, join: 1, name: "b" }); pos(ar, 540, 1060);
		list.push(c);
		// SF4 · MG2 18,5 s · "thiếu character sheet thì mỗi cảnh một khuôn mặt"
		c = sf("SF3_04_MG2_thieu-sheet"); bgIvory(c); title("thiếu character sheet", "mỗi cảnh 1 mặt", INK, RD, false, 400, 526, 112);
		var ds = rectL(C, "the sheet trong", { w: 640, h: 250, r: 40, stroke: "#9AAAA6", sw: 4, dash: [18, 14], px: 540, py: 800 }); uiT("nhan sheet", "character sheet", 46, FS, "#7D8F8B", 540, 815, "c"); tickL("x sheet", 840, 690, "x", 64);
		var SC = [[225, B, 0.5, false], [540, A, 3.0, true], [855, B, 3.6, false]];
		for (i = 0; i < 3; i++) { wcard("canh " + i, 300, 440, 34, SC[i][0], 1240); vclip("canh clip " + i, SC[i][1], 264, 340, 24, SC[i][0], 1210, SC[i][2], { hue: SC[i][3] }); uiT("nhan canh " + i, "cảnh " + (i + 1), 34, FS, INK, SC[i][0], 1428, "c"); }
		T4("khac 1", "≠", 60, FB, RD, 382, 1230, "c", 0); T4("khac 2", "≠", 60, FB, RD, 698, 1230, "c", 0);
		list.push(c);
		// SF5 · MG2 21,0 s · "hai video này cùng một model, chỉ khác ảnh input thôi" (nền trời)
		c = sf("SF3_05_MG2_cung-model"); bgSky(c, T4i, 3); title("cùng một model", "khác ảnh input", WH, GR, true);
		var ch = gcard("chip model chung", 420, 96, 48, 540, 700); dot("cham chung", 395, 700, 22, GRD); uiT("ten chung", "Seedance 2.5", 40, FS, INK, 422, 714);
		var V2 = [[295, B, 1.0, false, "input nét", "v"], [785, A, 1.4, true, "input mờ", "x"]];
		for (i = 0; i < 2; i++) { gcard("the " + i, 420, 700, 44, V2[i][0], 1190); vclip("video " + i, V2[i][1], 380, 560, 30, V2[i][0], 1150, V2[i][2], { mosaic: V2[i][3] ? 18 : 0 }); tickL("dau " + i, V2[i][0] + 175, 860, V2[i][5], 64); uiT("nhan " + i, V2[i][4], 38, FS, V2[i][5] == "v" ? GRD : RD, V2[i][0], 1495, "c"); }
		list.push(c);
		// SF6 · MG3 26,7 s · "không, vì không có model nào là xịn nhất hết" (nền trời)
		c = sf("SF3_06_MG3_khong-co-nhat"); bgSky(c, T2, 6); title("không có model nào", "xịn nhất", WH, RD, true);
		var cr = gcard("nhan xin nhat", 420, 110, 55, 540, 860); uiT("chu xin nhat", "xịn nhất #1", 46, FB, INK, 540, 876, "c"); rectL(C, "gach", { w: 330, h: 7, r: 3, fill: RD, px: 540, py: 860 }); tickL("x nhat", 735, 815, "x", 64);
		var MD = ["Seedance 2.5", "Omni Flash 1.2", "Kling 4.0"], wsum = 0, ws = [];
		for (i = 0; i < 3; i++) { ws.push(chipW(MD[i], 36)); wsum += ws[i]; } wsum += 32; var cx = 540 - wsum / 2;
		for (i = 0; i < 3; i++) { var mx = cx + ws[i] / 2; gcard("chip " + i, ws[i], 96, 48, mx, 1080); dot("cham " + i, mx - ws[i] / 2 + 38, 1080, 20, GRD); uiT("ten " + i, MD[i], 36, FS, INK, mx - ws[i] / 2 + 60, 1093); cx += ws[i] + 16; }
		list.push(c);
		// SF7–9 · MG4 · bảng chọn model Higgsfield thật + thẻ thế mạnh từng model (clip mẫu = placeholder)
		var M4 = [["SF3_07_MG4_seedance", 100, "Seedance 2.5", ["1080p", "4–30 s"], [["giữ mặt tốt qua nhiều cảnh", "v"], ["gen được tới 30 giây", "v"]], B, 1.0, 64],
			["SF3_08_MG4_omni-flash", 212, "Gemini Omni Flash 1.2", ["4K", "3–15 s"], [["thoại tiếng Việt cực tốt", "v"], ["nghe rất là thật", "v"]], A, 2.0, 50],
			["SF3_09_MG4_kling", 156, "Kling 4.0", ["1080p", "3–30 s"], [["chuyển động mạnh", "v"], ["giá mềm hơn", "v"], ["hợp test nhiều bản", "v"]], B, 3.0, 64]];
		for (var m = 0; m < 3; m++) {
			var q = M4[m]; c = sf(q[0]); bgIvory(c);
			var hl = add(C, HF3, "bang chon model Higgsfield (that)"); sc(hl, 200); pos(hl, 540, 450); var hm = rectL(C, "matte bang", { w: 798, h: 504, r: 28, fill: "#FFFFFF", px: 540, py: 450 }); hl.setTrackMatte(hm, TrackMatteType.ALPHA); hm.enabled = false; shUI(rectL(C, "bong bang", { w: 798, h: 504, r: 28, fill: "#16171A", px: 540, py: 450 })).moveAfter(hl);
			var ry = 450 + (q[1] - 126) * 2, ring = rectL(C, "vong chon", { w: 776, h: 108, r: 24, stroke: GR, sw: 5, px: 540, py: ry }); fx(ring, "ADBE Glo2", { "Glow Threshold": 30, "Glow Radius": 24, "Glow Intensity": 0.9, "Composite Original": 1 });
			wcard("the model", 940, 720, 48, 540, 1250); vclip("clip mau " + m, q[5], 340, 600, 30, 265, 1250, q[6]); uiT("nhan clip", "clip mẫu (thay sau)", 24, FM, GREY, 265, 1580, "c");
			uiT("ten model", q[2], q[7], FB, INK, 470, 990); var px = 470;
			for (i = 0; i < q[3].length; i++) { var cp = chipL("chip " + i, q[3][i], 0, 1058, "#E6EEEB", GREY, 30); var w2 = cp.w; P_(cp.bg).setValue([px + w2 / 2, 1058]); var tp = P_(cp.t).value; P_(cp.t).setValue([tp[0] + px + w2 / 2, tp[1]]); px += w2 + 12; }
			for (i = 0; i < q[4].length; i++) bullet("y " + i, q[4][i][0], 470, 1160 + i * 82, q[4][i][1]);
			if (m == 0) { rectL(C, "thoi luong nen", { w: 400, h: 20, r: 10, fill: "#DCE6E2", x: 200, px: 470, py: 1395 }); rectL(C, "thoi luong", { w: 400, h: 20, r: 10, fill: GR, x: 200, px: 470, py: 1395 }); uiT("nhan 30s", "30 giây", 30, FS, GRD, 870, 1440, "r"); }
			if (m == 1) { for (i = 0; i < 18; i++) { var hh = 20 + Math.abs(Math.sin(i * 1.7)) * 70; rectL(C, "song " + i, { w: 12, h: hh, r: 6, fill: GR, px: 480 + i * 22, py: 1400 }); } }
			list.push(c);
		}
		// SF10 · MG5 49,0 s · "ở AI Media Mastery, anh Hiếu giúp bạn đánh giá output, biết sai ở đâu, sửa đúng chỗ" (nền trời)
		c = sf("SF3_10_MG5_anh-hieu"); bgSky(c, T4i, 8);
		var lg = add(C, LOGO, "logo AIMM"); sc(lg, 680 / LOGO.width * 100); pos(lg, 540, 420); fx(lg, "ADBE Tint", { "Map White To": hex("#FFFFFF"), "Map Black To": hex("#FFFFFF") }); shT(lg);
		gcard("the anh hieu", 880, 640, 48, 540, 1130);
		var hp = newComp("SF3 avatar", 220, 220, 30, "6_STYLEFRAME P3"); var hl2 = add(hp, HIEU, "anh"); sc(hl2, 220 / Math.min(HIEU.width, HIEU.height) * 100 * 1.25); pos(hl2, 110, 130); var hmk = ellL(hp, "matte", { w: 220, fill: "#FFFFFF", px: 110, py: 110 }); hl2.setTrackMatte(hmk, TrackMatteType.ALPHA); hmk.enabled = false;
		var av = add(C, hp, "anh hieu tron"); pos(av, 250, 935); shUI(ellL(C, "vien anh", { w: 226, stroke: "#FFFFFF", sw: 6, px: 250, py: 935 }));
		uiT("ten hieu", "anh Hiếu", 52, FB, INK, 390, 925); uiT("ten khoa", "AI Media Mastery", 34, FM, GREY, 392, 972);
		var CK = ["đánh giá được output", "biết sai ở đâu", "sửa đúng chỗ"]; for (i = 0; i < 3; i++) bullet("ck " + i, CK[i], 170, 1150 + i * 96, "v");
		list.push(c);
		app.project.save();
		for (i = 0; i < list.length; i++) { list[i].resolutionFactor = [1, 1]; list[i].saveFrameToPng(0.001, new File(OUT + list[i].name + ".png")); }
		log("ok " + list.length + " styleframe");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("p3sf");
})();
