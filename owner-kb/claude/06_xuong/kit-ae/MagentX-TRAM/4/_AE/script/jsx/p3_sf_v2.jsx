// TRAM 4 · Phase 3 · STYLEFRAME lần 2 — Việt: "thẻ nhân vật làm nổi bật tên Trâm + thêm element sticker cute tí với dùng logo MagentX luôn;
// các thẻ đa dạng hơn về light / dark / cloud ui và đa dạng hơn về layout, sáng tạo hơn".
// Mỗi khung 1 kiểu UI (sáng / tối / mây) + 1 kiểu bố cục khác nhau (canh trái, chữ dưới, polaroid nghiêng, donut, cuộn phim, bục, app tối, hồ sơ…).
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
var OUT = "C:/Users/ceomg/viet-work/tram4/sf3v2/", FX = "BricolageGrotesque36pt-ExtraBold", DK = "#0F1C1D";
function bgIvory(c) { var s = solid(c, "nen trang nga", "#F6F9F8"); fx(s, "ADBE Ramp", { "Start of Ramp": [540, 620], "Start Color": hex("#FFFFFF"), "End of Ramp": [540, 2200], "End Color": hex("#E4ECE9"), "Ramp Shape": 2 }); return s; }
function bgSky(c, item, t0) { var l = add(c, item, "troi that"); l.audioEnabled = false; sc(l, 1920 / item.height * 100); pos(l, 540, 960); l.startTime = -t0; return l; }
function shUI(l, k) { k = k || 1; fx(l, "ADBE Drop Shadow", { "Opacity": BONG_UI.o * 2.55 * k, "Distance": BONG_UI.d, "Softness": BONG_UI.s, "Shadow Color": hex("#06191A"), "Direction": 180 }); return l; }
function shT(l) { fx(l, "ADBE Drop Shadow", { "Opacity": BONG_CHU.o * 2.55, "Distance": BONG_CHU.d, "Softness": BONG_CHU.s, "Shadow Color": hex("#06191A"), "Direction": 180 }); return l; }
function card(nm, w, h, r, x, y, fill, o) { o = o || {}; return shUI(rectL(C, nm, { w: w, h: h, r: r, fill: fill, fillOp: o.op, stroke: o.stroke || "#07211F", sw: o.sw || 2, strokeOp: o.sop === undefined ? 9 : o.sop, px: x, py: y })); }
function gcard(nm, w, h, r, x, y) { var g = glass(nm, w, h, r, x, y); shUI(g[1]); return g; }
function tick(nm, x, y, kind, size) { var b = tickS(C, nm, x, y, size || 54, -20, kind); if (kind == "x") { try { b.property("ADBE Root Vectors Group").property("nen").property("ADBE Vectors Group").property("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(hex(RD)); } catch (e) { } } return b; }
function vclip(nm, item, w, h, r, x, y, t0, o) { o = o || {}; var v = vcardS(C, nm, item, w, h, r, { mosaic: o.mosaic, blur: o.blur }); v.clip.startTime = -(t0 || 0); var l = add(C, v.comp, nm + " · clip"); pos(l, x, y); if (o.hue) fx(l, "ADBE HUE SATURATION", { "Master Hue": o.hue }); return l; }
function sf(name) { C = newComp(name, W, H, 30, "6_STYLEFRAME P3 v2"); return C; }
function grpR(nm, x, y, ls, rot) { var n = grp(nm, x, y, ls); R_(n).setValue(rot || 0); return n; }
// sticker: khối màu + viền trắng dày kiểu decal + bóng mềm, có thể xoay
function sticker(nm, s, x, y, fill, tcol, size, rot, o) {
	o = o || {}; var t = T4(nm + " chu", s, size || 40, o.font || FB, tcol || WH, 0, 0, "c", -25), r = rect(t), h = (size || 40) * 2.1, w = o.w || (r.w + h * 0.9);
	var b = shUI(rectL(C, nm + " nen", { w: w, h: h, r: o.r === undefined ? h / 2 : o.r, fill: fill, stroke: "#FFFFFF", sw: 9, px: x, py: y }));
	pos(t, x - (r.l + r.w / 2), y - (r.t + r.h / 2)); t.moveBefore(b); return grpR(nm, x, y, [b, t], rot);
}
function heartPath(nm, x, y, k, fill) { var l = shp(C, nm), V = [[0, 16], [-18, -5], [0, -9], [18, -5]], TI = [[4, -6], [3, 8], [-6, -10], [0, -12]], TO = [[-4, -6], [0, -12], [6, -10], [-3, 8]], v = [], ti = [], to = [];
	for (var i = 0; i < 4; i++) { v.push([V[i][0] * k, V[i][1] * k]); ti.push([TI[i][0] * k, TI[i][1] * k]); to.push([TO[i][0] * k, TO[i][1] * k]); }
	addPath(l, v, { closed: true, tin: ti, tout: to, fill: fill, stroke: "#FFFFFF", sw: 8, join: 1, name: "tim" }); pos(l, x, y); return shUI(l); }
function icon3(nm, file, x, y, w, rot) { var it = findItem(file) || importFile("G:/Duc Viet/MagentX/TRAM/2/SAAS/_AE/icons/" + file, "0_ICON"); var l = add(C, it, nm); sc(l, w / it.width * 100); pos(l, x, y); R_(l).setValue(rot || 0); shUI(l); return l; }
function logoL(nm, file, x, y, w, rot) { var it = findItem(file) || importFile("G:/Duc Viet/MagentX/MAGENTX LOGO/" + file, "0_FOOTAGE"); var l = add(C, it, nm); var bb = l.sourceRectAtTime(0, false); sc(l, w / bb.width * 100); var k = w / bb.width; T(l).property("ADBE Anchor Point").setValue([bb.left + bb.width / 2, bb.top + bb.height / 2]); pos(l, x, y); R_(l).setValue(rot || 0); return l; }
function bullet(nm, s, x, y, kind, col, size) { tick(nm + " dau", x + 25, y - 13, kind || "v", 44); return uiT(nm, s, size || 36, FS, col || INK, x + 62, y); }
function chipAt(nm, s, x, y, fill, tcol, size) { var p = pillS(C, nm, s, 0, y, { h: (size || 30) * 2.1, size: size || 30, fill: fill, tcol: tcol }); P_(p.bg).setValue([x + p.w / 2, y]); var tp = P_(p.t).value; P_(p.t).setValue([tp[0] + x + p.w / 2, tp[1]]); return p; }

(function () {
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/4/_AE/TRAM4.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; W = 1080; H = 1920; new Folder(OUT).create();
		var A = findItem("tram_ai_draft480_A.mp4"), B = findItem("tram_ai_hd1080_B.mp4"), G = findItem("GOC");
		var T2 = findItem("T2_cumulus-bank_32985126_2560.mp4"), T4i = findItem("T4_moving-white-clouds_33764940_2560.mp4"), HF3 = findItem("hf_chon-model_3-model.png");
		var LOGO = findItem("Typo-07.png"), HIEU = findItem("face_hieu.png");
		var list = [], i, c, n;
		// ===== 1 · MG1 · TỐI · tiêu đề canh trái trên + widget donut tối =====
		c = sf("SF3v2_01_MG1_donut-toi"); bgIvory(c);
		T4("tieu de nho", "model chỉ là", 64, FS, INK, 92, 330, "l"); T4("tieu de to", "phần nhỏ", 160, FX, INK, 82, 486, "l", -50);
		card("widget toi", 900, 640, 60, 540, 1130, DK, { stroke: "#FFFFFF", sop: 8 });
		var dn = shp(C, "donut"); var g2 = addEll(dn, { w: 330, stroke: GR, sw: 46, name: "model" }); addEll(dn, { w: 330, stroke: "#2A3B3B", sw: 46, name: "nen" });   // nhóm đầu vẽ trên cùng → cung xanh nằm trên vòng nền
		var tr = dn.property("ADBE Root Vectors Group").property("model").property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim"); tr.property("ADBE Vector Trim End").setValue(14); tr.moveTo(2); pos(dn, 330, 1130); R_(dn).setValue(0);
		fx(dn, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 22, "Glow Intensity": 0.6, "Composite Original": 1 });
		T4("trong donut", "?", 120, FX, "#5E7270", 330, 1172, "c", 0);
		dot("cham model", 590, 1030, 24, GR); uiT("nhan model", "model", 44, FS, WH, 620, 1045); uiT("nhan model phu", "phần nhỏ", 32, FM, "#8FA3A0", 620, 1092);
		dot("cham an", 590, 1190, 24, "#4A5C5B"); uiT("nhan an", "phần lớn", 44, FS, WH, 620, 1205); uiT("nhan an phu", "nằm ở chỗ khác", 32, FM, "#8FA3A0", 620, 1252);
		sticker("st it ai", "ít ai để ý", 760, 1452, RD, WH, 40, -6);
		list.push(c);
		// ===== 2 · THẺ NHÂN VẬT · MÂY · tên to + sticker + logo MagentX =====
		c = sf("SF3v2_02_the-nhan-vat"); bgSky(c, T2, 2);
		var gl = add(C, G, "Tram (the)"); gl.startTime = -9.3; var mt = rectL(C, "matte the", { w: 742, h: 538, r: 52, fill: "#FFFFFF", px: 539.5, py: 847.5 }); gl.setTrackMatte(mt, TrackMatteType.ALPHA); mt.enabled = false;
		shUI(rectL(C, "vien the", { w: 742, h: 538, r: 52, stroke: "#FFFFFF", sw: 9, px: 539.5, py: 847.5 }), 1.3);
		var lb = shUI(rectL(C, "st logo nen", { w: 400, h: 128, r: 64, fill: "#FFFFFF", stroke: "#FFFFFF", sw: 9, px: 0, py: 0 })); pos(lb, 790, 1112); var lgm = logoL("st logo", "Logo-57.png", 790, 1112, 300, 0); grpR("st logo MagentX", 790, 1112, [lb, lgm], -6);
		var bub = shp(C, "st hello nen"); addRect(bub, { w: 270, h: 116, r: 58, fill: GR, stroke: "#FFFFFF", sw: 9, name: "bong" }); addPath(bub, [[-60, 50], [-96, 92], [-24, 56]], { closed: true, fill: GR, stroke: "#FFFFFF", sw: 9, join: 1, name: "duoi" });
		addPath(bub, [[-64, 40], [-96, 92], [-20, 46]], { closed: true, fill: GR, name: "duoi phu" });
		try { var RG = bub.property("ADBE Root Vectors Group"); RG.property("duoi phu").moveTo(1); } catch (eM) { log("bub moveTo " + eM); }
		pos(bub, 270, 560); shUI(bub); var bt = T4("st hello chu", "hello!", 56, FX, INK, 0, 0, "c", -20); var rb = rect(bt); pos(bt, 270 - (rb.l + rb.w / 2), 560 - (rb.t + rb.h / 2)); grpR("st hello", 270, 560, [bub, bt], -10);
		var hel = T4("chao", "hello, mình là", 60, FS, INK, 160, 1196, "l");
		// tên Trâm = sticker khối mint viền trắng, chữ mực, nghiêng nhẹ
		var ten = T4("ten Tram", "Trâm", 230, FX, INK, 0, 0, "l", -45), rt = rect(ten), bw = rt.w + 120, bh = rt.h + 80, bx = 150 + bw / 2, by = 1400;
		var hb = shUI(rectL(C, "nen ten Tram", { w: bw, h: bh, r: 46, fill: GR, stroke: "#FFFFFF", sw: 10, px: bx, py: by }), 1.3);
		pos(ten, bx - (rt.l + rt.w / 2), by - (rt.t + rt.h / 2)); ten.moveBefore(hb); grpR("ten Tram sticker", bx, by, [hb, ten], -4);
		icon3("st sparkle", "icon_10_sparkle.png", 905, 610, 150, 14); heartPath("st tim", bx + bw / 2 - 10, by - bh / 2 + 6, 2.3, RD);
		list.push(c);
		// ===== 3 · MG2a · SÁNG · 2 polaroid nghiêng + mũi tên cong + sticker tròn "kém" =====
		c = sf("SF3v2_03_MG2_polaroid"); bgIvory(c);
		T4("tieu de nho", "ảnh input mờ", 64, FS, INK, 540, 330); T4("tieu de to", "video kém", 140, FX, RD, 540, 470, "c", -45);
		var P1a = card("polaroid 1", 430, 530, 14, 0, 0, "#FFFFFF"); pos(P1a, 340, 960); var P1b = vclip("polaroid 1 anh", B, 386, 400, 6, 340, 912, 1.2, { blur: 16 }); var P1c = uiT("polaroid 1 chu", "ảnh input", 38, FS, GREY, 340, 1180, "c");
		grpR("polaroid input", 340, 960, [P1a, P1b, P1c], -7);
		var P2a = card("polaroid 2", 430, 530, 14, 0, 0, "#FFFFFF"); pos(P2a, 735, 1330); var P2b = vclip("polaroid 2 anh", A, 386, 400, 6, 735, 1282, 2.0, { mosaic: 16 }); var P2c = uiT("polaroid 2 chu", "video", 38, FS, GREY, 735, 1550, "c");
		grpR("polaroid video", 735, 1330, [P2a, P2b, P2c], 6);
		var ar = shp(C, "mui ten cong"); addPath(ar, [[0, 0], [150, 120]], { closed: false, tin: [[0, 0], [-10, -90]], tout: [[90, -20], [0, 0]], stroke: INK, sw: 7, cap: 1, dash: [16, 12], name: "than" }); addPath(ar, [[132, 92], [152, 122], [118, 122]], { closed: false, stroke: INK, sw: 7, cap: 1, join: 1, name: "dau" }); pos(ar, 470, 1180);
		var kc = ellL(C, "st kem nen", { w: 160, fill: RD, stroke: "#FFFFFF", sw: 9, px: 905, py: 1120 }); shUI(kc); var kt = T4("st kem chu", "kém", 54, FX, WH, 0, 0, "c", -20); var rk = rect(kt); pos(kt, 905 - (rk.l + rk.w / 2), 1120 - (rk.t + rk.h / 2)); grpR("st kem", 905, 1120, [kc, kt], 12);
		list.push(c);
		// ===== 4 · MG2b · MÂY · tiêu đề canh trái + bảng character sheet kính (3 ô trống) + cuộn phim tối 3 mặt =====
		c = sf("SF3v2_04_MG2_cuon-phim"); bgSky(c, T4i, 3);
		shT(T4("tieu de nho", "thiếu character sheet", 60, FS, WH, 90, 290, "l")); shT(T4("tieu de to", "mỗi cảnh 1 mặt", 120, FX, RD, 84, 420, "l", -45));
		gcard("bang sheet", 920, 400, 44, 540, 760); uiT("bang sheet chu", "character sheet", 40, FB, INK, 110, 618);
		var SL = ["trước", "sau", "mặt"]; for (i = 0; i < 3; i++) { var sx = 250 + i * 290; rectL(C, "o trong " + i, { w: 240, h: 230, r: 22, stroke: "#7D8F8B", sw: 4, dash: [14, 10], px: sx, py: 790 }); uiT("o chu " + i, SL[i], 32, FS, "#5E7270", sx, 803, "c"); }
		sticker("st thieu", "thiếu", 905, 590, RD, WH, 40, 10);
		rectL(C, "phim nen", { w: 1010, h: 430, r: 22, fill: "#111416", px: 540, py: 1300 }); shUI(C.layer(1));
		for (i = 0; i < 13; i++) { rectL(C, "lo tren " + i, { w: 36, h: 20, r: 5, fill: "#FFFFFF", fillOp: 80, px: 80 + i * 77, py: 1112 }); rectL(C, "lo duoi " + i, { w: 36, h: 20, r: 5, fill: "#FFFFFF", fillOp: 80, px: 80 + i * 77, py: 1488 }); }
		var FR = [[210, B, 0.5, 0], [540, A, 3.0, 28], [870, B, 3.6, -20]]; for (i = 0; i < 3; i++) vclip("phim khung " + i, FR[i][1], 300, 330, 10, FR[i][0], 1300, FR[i][2], { hue: FR[i][3] });
		for (i = 0; i < 2; i++) sticker("st khac " + i, "≠", 375 + i * 330, 1300, RD, WH, 44, i ? 8 : -8, { w: 96, r: 48 });
		list.push(c);
		// ===== 5 · MG2c · SÁNG nền + APP TỐI · bảng kết quả gen giả lập 2 ô cùng model =====
		c = sf("SF3v2_05_MG2_app-toi"); bgIvory(c);
		T4("tieu de nho", "cùng một model", 64, FS, INK, 540, 330); T4("tieu de to", "khác ảnh input", 124, FX, GRD, 540, 466, "c", -45);
		card("app toi", 960, 1060, 48, 540, 1180, "#121516", { stroke: "#FFFFFF", sop: 7 });
		var mc = chipAt("chip model", "Seedance 2.5", 110, 742, "#23292B", WH, 32); uiT("cung model", "cùng model", 32, FM, "#8FA3A0", 970, 754, "r");
		var V2 = [[302, B, 1.0, false, "input nét", "v", 0], [778, A, 1.4, true, "input mờ", "x", 14]];
		for (i = 0; i < 2; i++) { vclip("o ket qua " + i, V2[i][1], 430, 600, 24, V2[i][0], 1110, V2[i][2], { mosaic: V2[i][3] ? 18 : 0 }); tick("dau " + i, V2[i][0] + 182, 838, V2[i][5], 60);
			vclip("anh input " + i, B, 76, 76, 14, V2[i][0] - 160, 1494, 1.2, { blur: V2[i][6] }); uiT("chu input " + i, V2[i][4], 34, FS, WH, V2[i][0] - 106, 1506); }
		list.push(c);
		// ===== 6 · MG3 · MÂY · bục 3 cột kính ngang nhau + vương miện bị gạch, tiêu đề ở DƯỚI =====
		c = sf("SF3v2_06_MG3_buc"); bgSky(c, T2, 6);
		var MD = ["Seedance 2.5", "Omni Flash 1.2", "Kling 4.0"];
		for (i = 0; i < 3; i++) { var bx = 210 + i * 330; gcard("cot " + i, 280, 470, 36, bx, 1110); uiT("cot ten " + i, MD[i], 32, FS, INK, bx, 950, "c"); T4("cot so " + i, "=", 110, FX, "#5E7270", bx, 1180, "c", 0); }
		var cw = shp(C, "vuong mien"); addPath(cw, [[-110, 60], [-110, -40], [-55, 10], [0, -70], [55, 10], [110, -40], [110, 60]], { closed: true, fill: "#FFFFFF", stroke: "#FFFFFF", sw: 6, join: 1, name: "mien" }); pos(cw, 540, 700); shUI(cw);
		var cx1 = shp(C, "gach mien"); addPath(cx1, [[-140, -90], [140, 90]], { closed: false, stroke: RD, sw: 16, cap: 1, name: "g1" }); pos(cx1, 540, 690);
		sticker("st xin nhat", "xịn nhất?", 760, 600, RD, WH, 36, 9);
		T4("tieu de nho", "không có model nào", 64, FS, INK, 540, 1500); shT(T4("tieu de to", "xịn nhất", 160, FX, RD, 540, 1660, "c", -50));
		list.push(c);
		// ===== 7–9 · MG4 · bảng chọn model Higgsfield thật + thẻ SÁNG / TỐI / MÂY, đổi bên clip =====
		var M4 = [["SF3v2_07_MG4_seedance-sang", 100, "Seedance 2.5", ["1080p", "4–30 s"], ["giữ mặt tốt qua nhiều cảnh", "gen được tới 30 giây"], B, 1.0, "sang", "phai"],
			["SF3v2_08_MG4_omni-toi", 212, "Gemini Omni Flash 1.2", ["4K", "3–15 s"], ["thoại tiếng Việt cực tốt", "nghe rất là thật"], A, 2.0, "toi", "trai"],
			["SF3v2_09_MG4_kling-may", 156, "Kling 4.0", ["1080p", "3–30 s"], ["chuyển động mạnh", "hợp test nhiều bản"], B, 3.0, "may", "trai"]];
		for (var m = 0; m < 3; m++) {
			var q = M4[m]; c = sf(q[0]); bgIvory(c);
			var hl = add(C, HF3, "bang chon model Higgsfield (that)"); sc(hl, 200); pos(hl, 540, 450); var hm = rectL(C, "matte bang", { w: 798, h: 504, r: 28, fill: "#FFFFFF", px: 540, py: 450 }); hl.setTrackMatte(hm, TrackMatteType.ALPHA); hm.enabled = false; shUI(rectL(C, "bong bang", { w: 798, h: 504, r: 28, fill: "#16171A", px: 540, py: 450 })).moveAfter(hl);
			var ring = rectL(C, "vong chon", { w: 776, h: 108, r: 24, stroke: GR, sw: 5, px: 540, py: 450 + (q[1] - 126) * 2 }); fx(ring, "ADBE Glo2", { "Glow Threshold": 30, "Glow Radius": 24, "Glow Intensity": 0.9, "Composite Original": 1 });
			var dark = q[7] == "toi", tc = dark ? WH : INK, sub = dark ? "#8FA3A0" : GREY, clipX = q[8] == "phai" ? 800 : 280, txX = q[8] == "phai" ? 130 : (q[7] == "may" ? 495 : 480);
			if (q[7] == "may") { var sk = add(C, T4i, "the may · troi"); sk.audioEnabled = false; sc(sk, 70); pos(sk, 540, 1250); sk.startTime = -5; var skm = rectL(C, "the may matte", { w: 960, h: 740, r: 52, fill: "#FFFFFF", px: 540, py: 1250 }); sk.setTrackMatte(skm, TrackMatteType.ALPHA); skm.enabled = false; shUI(rectL(C, "the may bong", { w: 960, h: 740, r: 52, fill: "#9EC3E6", px: 540, py: 1250 })).moveAfter(sk); gcard("the may kinh", 540, 620, 40, 722, 1250); }
			else card("the model", 960, 740, 52, 540, 1250, dark ? DK : "#FFFFFF", { stroke: dark ? "#FFFFFF" : "#07211F", sop: dark ? 8 : 9 });
			vclip("v2 clip mau " + m, q[5], 340, 620, 30, clipX, 1250, q[6]); uiT("nhan clip " + m, "clip mẫu (thay sau)", 22, FM, dark ? "#8FA3A0" : GREY, clipX, 1592, "c");
			uiT("ten model", q[2], q[2].length > 14 ? 42 : 66, FB, tc, txX, 1000);
			var px = txX; for (i = 0; i < q[3].length; i++) { var cp = chipAt("chip " + i, q[3][i], px, 1066, dark ? "#23292B" : "#E6EEEB", dark ? "#B9C8C3" : GREY, 28); px += cp.w + 12; }
			for (i = 0; i < q[4].length; i++) bullet("y " + i, q[4][i], txX, 1170 + i * 80, "v", tc, 34);
			if (m == 0) { rectL(C, "thoi luong nen", { w: 400, h: 20, r: 10, fill: "#DCE6E2", x: 200, px: txX, py: 1400 }); rectL(C, "thoi luong", { w: 400, h: 20, r: 10, fill: GR, x: 200, px: txX, py: 1400 }); uiT("nhan 30s", "30 giây", 30, FS, GRD, txX + 400, 1446, "r"); }
			if (m == 1) { for (i = 0; i < 18; i++) { var hh = 20 + Math.abs(Math.sin(i * 1.7)) * 80; var bar = rectL(C, "song " + i, { w: 12, h: hh, r: 6, fill: GR, px: txX + 10 + i * 24, py: 1420 }); } }
			if (m == 2) { sticker("st gia mem", "giá mềm hơn", 820, 1500, GR, INK, 34, -7); }
			list.push(c);
		}
		// ===== 10 · MG5 · MÂY + thẻ SÁNG kiểu hồ sơ: ảnh tròn đè mép trên, checklist, logo MagentX =====
		c = sf("SF3v2_10_MG5_ho-so"); bgSky(c, T4i, 8);
		var lg = add(C, LOGO, "logo AIMM"); sc(lg, 640 / LOGO.width * 100); pos(lg, 540, 380); fx(lg, "ADBE Tint", { "Map White To": hex("#FFFFFF"), "Map Black To": hex("#FFFFFF") }); shT(lg);
		card("the ho so", 880, 780, 56, 540, 1200, "#FFFFFF", { op: 94 });
		var hp = newComp("SF3v2 avatar", 260, 260, 30, "6_STYLEFRAME P3 v2"); var hl2 = add(hp, HIEU, "anh"); sc(hl2, 260 / Math.min(HIEU.width, HIEU.height) * 100 * 1.25); pos(hl2, 130, 150); var hmk = ellL(hp, "matte", { w: 260, fill: "#FFFFFF", px: 130, py: 130 }); hl2.setTrackMatte(hmk, TrackMatteType.ALPHA); hmk.enabled = false;
		shUI(ellL(C, "vien anh", { w: 280, fill: "#FFFFFF", px: 540, py: 830 })); add(C, hp, "anh hieu tron"); pos(C.layer(1), 540, 830);
		uiT("ten hieu", "anh Hiếu", 60, FX, INK, 540, 1036, "c"); uiT("ten khoa", "AI Media Mastery", 34, FM, GREY, 540, 1086, "c");
		var CK = ["đánh giá được output", "biết sai ở đâu", "sửa đúng chỗ"]; for (i = 0; i < 3; i++) { rectL(C, "hang " + i, { w: 760, h: 90, r: 45, fill: "#EEF4F2", px: 540, py: 1180 + i * 106 }); bullet("ck " + i, CK[i], 190, 1194 + i * 106, "v", INK, 38); }
		var lgx = logoL("logo MagentX", "Logo-56.png", 540, 1700, 330, 0); shT(lgx);
		list.push(c);
		app.project.save();
		for (i = 0; i < list.length; i++) { list[i].resolutionFactor = [1, 1]; list[i].saveFrameToPng(0.001, new File(OUT + list[i].name + ".png")); }
		log("ok " + list.length + " styleframe v2");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("p3sf2");
})();
