// TRAM 5 · PHASE 2 · ANIMATION phần 1: P2_T1 · P2_MG1 (TikTok → Higgsfield Create → History) · P2_MG2 (app thuốc) · P2_T2 (gõ prompt)
// Layout đã chốt 15/11 ~22h40. Keyframe: vào 2–4 frame có đà → giữ nhưng luôn trôi → ra tăng tốc; mốc theo Whisper từng từ (giong_16k.json).
// LUẬT DỰNG: tạo lớp → gom vào null (grpA) → RỒI MỚI keyframe null (gán parent sau khi null đã có key sẽ lệch vị trí).
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5_p2.jsx");
function relK(l, f0, f1, d, mode) { var v = P_(l).value; K(P_(l), [[f0, v, mode || "l"], [f1, [v[0] + d[0], v[1] + d[1]], "h"]]); return l; }
(function () {
	try {
		var pf = new File(R5 + "_AE/TRAM5.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; W = 1080; H = 1920;
		log("xoa cu: " + cleanComps(/^(P2_(T1|MG1|MG2|T2)$|P2s MG1)/));
		var G = findItem("GOC"), OUTD = findItem("OUTPUT DEP.mp4");
		var SKY2 = imp("G:/Duc Viet/MagentX/TEST ANIMATION/1411/AIMM_HOI-THAM/02_PROJECT-AE/footage/troi/T2_cumulus-bank_32985126_2560.mp4", "T2_cumulus-bank_32985126_2560.mp4");
		var SKY4 = imp("G:/Duc Viet/MagentX/TEST ANIMATION/1411/AIMM_HOI-THAM/02_PROJECT-AE/footage/troi/T4_moving-white-clouds_33764940_2560.mp4", "T4_moving-white-clouds_33764940_2560.mp4");
		var i, k, n, m, t, l, END;

		// ================= T1 · 7,97–10,47 =================
		seg("P2_T1", "T1"); END = C.duration * 30;
		var b1 = bgSky("T1", SKY2, 3); live(b1, 2);
		var hello = smallI("T1 nho", "hello, mình là", 540, 330, WH); shadowT(hello, 0.4); anMa(hello, [L(245), L(264), L(267)]);
		var NM = T4("T1 Tram chu", "Trâm", 430, FB, GR, 540, 800, "c", -60); fx(NM, "ADBE Glo2", { "Glow Threshold": 45, "Glow Radius": 55, "Glow Intensity": 0.9, "Composite Original": 1 }); fx(NM, "ADBE Drop Shadow", { "Opacity": 0.22 * 255, "Distance": 18, "Softness": 90, "Shadow Color": hex("#06191A"), "Direction": 180 });
		var nmN = grpA("T1 Tram chu", 540, 640, [NM]); poundIn(nmN, L(272), 170, 122); K(O_(NM), [[L(272), 0, "l"], [L(274), 100, "h"]]); live(nmN, 1.2);
		var cr = trCircle("T1 Tram tron", G, 239, 535.4, 1184.6, 621, 540, 1085, 1.1);
		K(S_c(cr.n), [[0, s3(14), "x"], [8, s3(116), "e"], [14, s3(110), "h"]]); expr(P_(cr.n), "value + [Math.sin(time * 1.3) * 4, Math.cos(time * 1.1) * 5]");
		var sk = shp(C, "T1 sticker hi"); addRect(sk, { w: 250, h: 150, r: 70, fill: GR, name: "bong" }); addPath(sk, [[-70, 50], [-110, 112], [-20, 66]], { closed: true, fill: GR, round: 8, name: "duoi" });
		addRect(sk, { w: 250, h: 150, r: 70, fill: "#FFFFFF", stroke: "#FFFFFF", sw: 26, name: "vien bong" }); addPath(sk, [[-70, 50], [-110, 112], [-20, 66]], { closed: true, fill: "#FFFFFF", stroke: "#FFFFFF", sw: 26, round: 8, name: "vien duoi" });
		fx(sk, "ADBE Drop Shadow", { "Opacity": 0.25 * 255, "Distance": 12, "Softness": 30, "Shadow Color": hex("#06191A"), "Direction": 180 }); pos(sk, 0, 0);
		var skt = T4("T1 sticker hi chu", "hi!", 84, FB, INK, 0, 0, "c", -20); centerAt(skt, 0, -4);
		var skN = nul(C, "T1 sticker hi · cum"); pos(skN, 0, 0); sk.parent = skN; skt.parent = skN; pos(skN, 900, 470);
		var fh = L(245); popK(skN, fh, 100); K(R_(skN), [[fh, -28, "x"], [fh + 8, 18, "e"], [fh + 14, 12, "h"]]); expr(R_(skN), "value + Math.sin(Math.max(0, time * 30 - " + (fh + 14) + ") * 0.12) * 3"); spanAll([sk, skt, skN], fh, END);
		var HP = [[0, 26], [-34, -4], [-30, -24], [-14, -32], [0, -18], [14, -32], [30, -24], [34, -4]], HP2 = []; for (i = 0; i < HP.length; i++) HP2.push([HP[i][0] * 2.6, HP[i][1] * 2.6]);
		var ht = shp(C, "T1 sticker tim"); addPath(ht, HP2, { closed: true, fill: RD, round: 24, name: "tim" }); addPath(ht, HP2, { closed: true, fill: "#FFFFFF", stroke: "#FFFFFF", sw: 26, round: 24, name: "vien" });
		fx(ht, "ADBE Drop Shadow", { "Opacity": 0.25 * 255, "Distance": 12, "Softness": 30, "Shadow Color": hex("#06191A"), "Direction": 180 }); pos(ht, 215, 1330);
		var fhe = L(277); popK(ht, fhe, 100); K(R_(ht), [[fhe, 20, "x"], [fhe + 9, -22, "e"], [fhe + 15, -16, "h"]]); expr(S_c(ht), "var f = time * 30 - " + (fhe + 15) + "; f < 0 ? value : value * (1 + 0.05 * Math.max(0, Math.sin(f * 0.35)))"); span(ht, fhe, END);
		var sp1 = star4("T1 sticker sao", 880, 1330, 46, "#FFFFFF"); fx(sp1, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 30, "Glow Intensity": 1, "Composite Original": 1 }); popK(sp1, L(281), 100); expr(R_(sp1), "(time * 30 - " + L(281) + ") * 2.2"); span(sp1, L(281), END);
		var sp2 = star4("T1 sticker sao nho", 945, 1255, 22, GR); popK(sp2, L(285), 100); expr(R_(sp2), "-(time * 30) * 3"); span(sp2, L(285), END);
		var pt = tx("T1 pill chu", "MagentX", 44, FB, WH, 0, 0, "l", -10), rp = rect(pt), pw = 50 + 18 + rp.w + 80, px0 = 540 - pw / 2;
		var pl = rr("T1 pill MagentX", pw, 100, 50, 540, 1515, INK); fx(pl, "ADBE Drop Shadow", { "Opacity": 0.25 * 255, "Distance": 14, "Softness": 60, "Shadow Color": hex("#06191A"), "Direction": 180 });
		var xm = xMark("T1 X", px0 + 65, 1515, 50, GR); centerAt(pt, px0 + 108 + rp.w / 2, 1515); pt.moveToBeginning();
		var plN = grpA("T1 pill", 540, 1515, [pl, xm, pt]); enterY(plN, L(282), 140, 12); popK(plN, L(282), 100); spanAll([pl, xm, pt, plN], L(282), END);
		K(R_(xm), [[L(293), -140, "x"], [L(293) + 12, 0, "h"]]); K(S_c(xm), [[L(293), s3(5), "x"], [L(293) + 7, s3(6.2), "e"], [L(293) + 12, s3(5), "h"]]);
		mblurAll(C); cr.video.motionBlur = false; shadowsV4(C);

		// ================= MG1 · 10,47–17,53 (3 cảnh trong 1 comp) =================
		seg("P2_MG1", "MG1"); var MG1 = C;
		var bS = L(408), cS = L(452);   // cảnh b bắt đầu (đẩy trái 10 f), cảnh c bắt đầu (đẩy lên 10 f)
		// --- cảnh a · TikTok (frame cảnh = frame MG1) ---
		var SA = preScene("P2s MG1a TikTok", bS + 12); C = SA; END = C.duration * 30;
		coverVideo("M1a video", OUTD, 0); ttChrome();
		var tim = null; for (i = 1; i <= C.numLayers; i++) if (C.layer(i).name == "TT icon tim") tim = C.layer(i);
		if (tim) { var fd = L(352); K(fillColor(tim, 1), [[fd, [1, 1, 1], "h"], [fd + 1, hex(TT_RED), "h"]]); K(S_c(tim), [[fd, s3(100), "x"], [fd + 4, s3(145), "e"], [fd + 10, s3(100), "h"]]); }
		var fT = L(360); ripple("M1a cham binh luan", 990, 1200, fT, "#FFFFFF", 120);
		var shd = ttSheet(600, [{ u: "Trâm · MagentX", t: "xin prompt ạ", m: "vừa xong   Trả lời", hl: true, avc: GR, ini: "T", n: "" }, { u: "aicreator.studio · Tác giả", t: "prompt nè: asian girl, cinematic, 8k…", m: "vừa xong   Trả lời", avc: INK, ini: "A", n: "" }, { u: "user284", t: "đẹp quá, xin prompt với", n: "312" }, { u: "user519", t: "cho mình xin prompt nha", n: "158" }, { u: "user77", t: "prompt đâu ạ", n: "96" }, { u: "user902", t: "ib prompt với ạ", n: "41" }]);
		var R0 = shd.rows[0], R1 = shd.rows[1];
		for (i = 0; i < R1.length; i++) { var pp = P_(R1[i]).value; P_(R1[i]).setValue([pp[0] + 70, pp[1]]); }
		var hl = rr("M1a nhan giu", 1080, 146, 0, 540, 934, "#000000"); hl.moveAfter(R1[0]);
		var dimL = shd.all[0], shL = shd.all.slice(1).concat([hl]), shN = grpA("M1a sheet", 540, 960, shL);
		K(O_(dimL), [[fT + 2, 0, "l"], [fT + 10, 32, "h"]]); K(P_(shN), [[fT + 2, [540, 960 + 1400], "x"], [fT + 14, [540, 960], "h"]]);
		for (i = 0; i < R1.length; i++) K(O_(R1[i]), [[L(386), 0, "l"], [L(386) + 5, 100, "h"]]);
		for (i = 0; i < R0.length; i++) if (R0[i] instanceof TextLayer && /dong chu/.test(R0[i].name)) typeK(R0[i], L(373), 1);
		K(O_(hl), [[L(396), 0, "l"], [L(398), 10, "h"]]); ripple("M1a cham giu", 300, 920, L(396), "#8A8B91", 110);
		var tst = toastS("M1a toast", "Đã sao chép", 540, 1660), tsN = grpA("M1a toast", 540, 1660, tst.all); popK(tsN, L(400), 100); spanAll(tst.all.concat([tsN]), L(400), END);
		// --- cảnh b · Higgsfield Create (frame cảnh 0 = MG1 bS) ---
		var SB = preScene("P2s MG1b Higgsfield", cS - bS + 14); C = SB; END = C.duration * 30;
		bgHfMint("M1b"); hfTabs(130); hfModelCard(OUTD, 0.6, 360);
		rr("HF upload", 960, 220, 26, 540, 680, "#121416", { stroke: HF_LINE, sw: 3, fillOp: 80 }); rr("HF upload icon", 76, 76, 20, 540, 632, "#24272A"); var ua = shp(C, "HF upload mui ten"); addPath(ua, [[0, 16], [0, -16]], { closed: false, stroke: WH, sw: 5, cap: 1, name: "a" }); addPath(ua, [[-12, -4], [0, -16], [12, -4]], { closed: false, stroke: WH, sw: 5, cap: 1, join: 1, name: "b" }); pos(ua, 540, 632);
		tx("HF upload chu", "Upload media", 32, FB, WH, 540, 720, "c", -10); tx("HF upload phu", "Image, Video or Audio", 24, FS, HF_GREY, 540, 756, "c", -5);
		rr("HF prompt hop", 960, 470, 26, 540, 1065, HF_PANEL, { fillOp: 88 }); tx("HF prompt nhan", "Prompt", 34, FB, WH, 92, 880, "l", -10);
		var fP = L(422) - bS, ph = tx("HF goi y", "Describe any visual idea. We will generate a video.", 30, FS, HF_GREY, 96, 966, "l", -12); K(O_(ph), [[fP + 1, 100, "h"], [fP + 2, 0, "h"]]);
		var PRL = ["beautiful asian girl, cinematic, ultra realistic,", "8k, masterpiece, best quality, golden hour,", "bokeh, film grain, trending on artstation,", "award winning, highly detailed, sharp focus,", "4k uhd, dramatic lighting, epic composition"];
		for (i = 0; i < PRL.length; i++) { var sel = rr("HF chon " + i, 880, 46, 6, 540, 952 + i * 52, "#2F6BFF"); K(O_(sel), [[fP + 2 + i, 0, "h"], [fP + 3 + i, 32, "h"], [fP + 14, 32, "l"], [fP + 18, 0, "h"]]);
			var pl2 = tx("HF prompt dong " + i, PRL[i], 30, FS, "#E8EAEC", 96, 966 + i * 52, "l", -12); K(O_(pl2), [[fP + 2 + i, 0, "h"], [fP + 3 + i, 100, "h"]]); }
		rr("HF chip elements", 190, 56, 16, 200, 1240, "#24272A"); tx("HF chip elements chu", "@ Elements", 26, FS, WH, 200, 1249, "c", -5); rr("HF chip on", 110, 56, 16, 360, 1240, "#24272A"); tx("HF chip on chu", "On", 26, FS, WH, 360, 1249, "c", -5);
		var ts2 = toastS("HF toast", "đã dán prompt", 760, 840), ts2N = grpA("HF toast", 760, 840, ts2.all); popK(ts2N, fP + 4, 100); spanAll(ts2.all.concat([ts2N]), fP + 4, END);
		hfTile("HF o model", "Model", "Seedance 2.5", 212, 1385, 304); hfTile("HF o thoi luong", "Duration", "5s", 540, 1385, 304); hfTile("HF o chat luong", "Quality", "720p", 868, 1385, 304);
		var gb = hfGenerate(1560, "36"), gbN = grpA("HF generate", 540, 1560, gb), fG = L(446) - bS; pressK(gbN, fG); ripple("HF generate gon", 640, 1580, fG, HF_LIME, 160);
		var cur = cursorS(C, "HF con tro"); cursorGo(C, cur, [[0, [930, 1780]], [fP - 2, [620, 1010]], [fP + 12, [640, 1080]], [fG - 1, [640, 1580]]], [fP, fG]);
		// --- cảnh c · History (frame cảnh 0 = MG1 cS) ---
		var SC = preScene("P2s MG1c History", L(526) + P2PAD - cS); C = SC; END = C.duration * 30;
		bgHfMint("M1c");
		rr("HF history chip", 190, 64, 18, 150, 130, HF_PANEL); tx("HF history chu", "History", 30, FB, WH, 150, 141, "c", -5); tx("HF how", "How it works", 28, FS, HF_GREY, 270, 141, "l", -5);
		rr("HF credit nen", 230, 70, 35, 900, 130, HF_PANEL); star4("HF credit sao", 830, 130, 15, HF_LIME); var cct = tx("HF credit so", "36", 40, FB, HF_LIME, 858, 145, "l", 0); countK(cct, 8, 52, 36, 4); tx("HF credit phu", "còn lại", 24, FS, HF_GREY, 912, 141, "l", -5);
		var fV = L(509) - cS, gc = vclipK("M1c goc", OUTD, 980, 520, 28, 540, 520, 3.2, { dy: 180 }), gm = markerT("M1c nhan goc", "video gốc", 32, FB, INK, GR, 175, 300, { trk: -10, rad: 26 }), gbd = badgeS("M1c dau goc", 990, 300, 60, "v");
		var gl = rr("M1c goc vien sang", 996, 536, 34, 540, 520, "#000000", { stroke: GR, sw: 6, fillOp: 0 }); fx(gl, "ADBE Glo2", { "Glow Threshold": 30, "Glow Radius": 40, "Glow Intensity": 1.2, "Composite Original": 1 }); K(O_(gl), [[fV, 0, "l"], [fV + 4, 100, "h"]]);
		var gN = grpA("M1c goc", 540, 520, [gc, gm.box, gm.t, gbd, gl]); enterY(gN, 0, -300, 12); pressK(gN, fV);
		tx("M1c ghim", "đã ghim để so", 24, FS, HF_GREY, 540, 830, "c", -5);
		var GV = [[22, 2.5, 1.0, 1], [0, 6, 3.0, 1.6], [30, 0, 0.3, 1], [12, 3, 3.2, 1.3], [0, 0, 2.2, 2.2], [0, 0, 0, 1]];   /* OUTPUT ĐẸP chỉ 6,04 s: t0 + 2,8 s cảnh ≤ 6 */
		for (i = 0; i < 6; i++) { var gx = 212 + (i % 3) * 328, gy = 1110 + Math.floor(i / 3) * 440, fi = L(461) - cS + i * 6, G6 = [];
			var tl = vclipK("M1c gen " + i, OUTD, 304, 410, 22, gx, gy, GV[i][2], { mosaic: GV[i][0], blur: GV[i][1], zoom: GV[i][3] }); G6.push(tl); if (i == 4) fx(tl, "ADBE Tint", { "Amount to Tint": 70 });
			var pc = rr("M1c preview " + i, 190, 44, 14, gx - 50, gy - 168, "#000000"); op(pc, 55); G6.push(pc, tx("M1c preview chu " + i, "Preview · 480p", 20, FS, WH, gx - 50, gy - 161, "c", -5));
			if (i == 5) { var dk = rr("M1c dang gen toi", 304, 410, 22, gx, gy, "#000000"); op(dk, 60); var spn = spinner("M1c dang gen", gx, gy, 90); expr(R_(spn), "time * 400"); G6.push(dk, spn, tx("M1c dang gen chu", "đang gen…", 26, FS, WH, gx, gy + 90, "c", -5)); }
			var tn = grpA("M1c o " + i, gx, gy, G6); popK(tn, fi, 100); spanAll(G6.concat([tn]), fi, END);
			if (i < 5) { var kg = markerT("M1c khong giong " + i, "không giống", 24, FB, WH, RD, gx, gy + 172, { trk: -5, rad: 18 }), kgN = grpA("M1c khong giong " + i, gx, gy + 172, [kg.box, kg.t]); stampIn(kgN, fi + 7); spanAll([kg.box, kg.t, kgN], fi + 7, END); } }
		// --- ghép 3 cảnh trong MG1: TikTok → (đẩy trái) → Create → (đẩy lên) → History ---
		C = MG1;
		var la = add(C, SA, "M1 canh a TikTok"), lb = add(C, SB, "M1 canh b Higgsfield", bS), lc = add(C, SC, "M1 canh c History", cS);
		K(P_(la), [[bS, [540, 960], "e"], [bS + 10, [-540, 960], "h"]]); la.outPoint = F(bS + 10);
		K(P_(lb), [[bS, [1620, 960], "e"], [bS + 10, [540, 960], "h"], [cS, [540, 960], "e"], [cS + 10, [540, -960], "h"]]); lb.outPoint = F(cS + 10);
		K(P_(lc), [[cS, [540, 2880], "e"], [cS + 10, [540, 960], "h"]]);
		live(la, 1.2); live(lb, 1.2); live(lc, 1.2);
		mblurAll(SA); mblurAll(SB); mblurAll(SC); mblurAll(MG1); shadowsV4(SA); shadowsV4(SB); shadowsV4(SC);

		// ================= MG2 · 18,40–23,20 · app thuốc (ít chữ, khớp lời) =================
		seg("P2_MG2", "MG2"); END = C.duration * 30; bgIvory("B"); var oy = 110;
		var tt2 = tx("B tieu de", "Đơn thuốc", 104, FB, INK, 86, 520 + oy, "l", -40), ttN = grpA("B tieu de", 300, 490 + oy, [tt2]);
		// thẻ thuốc + chip + các dòng (dựng hết rồi mới gom + keyframe)
		var card = rr("B the", 920, 300, 50, 540, 760 + oy, "#FFFFFF"); shadowOn(card, 0.18, 16, 80); card.comment = "SH9";
		var ibg = ellL(C, "B icon nen", { w: 150, fill: "#DDFBF0", px: 200, py: 700 + oy }), icap = capsule2("B icon vien", 200, 700 + oy, 130, 52, -35, GR, "#FFFFFF"), iten = tx("B ten", "Prompt đi xin", 66, FB, INK, 310, 698 + oy, "l", -25);
		var ct = tx("B chip", "của người khác", 38, FB, RD, 0, 0, "l", -10), rc = rect(ct), cw = rc.w + 56, chb = rr("B chip nen", cw, 70, 35, 310 + cw / 2, 785 + oy, "#FDE3E8"); centerAt(ct, 310 + cw / 2, 785 + oy); ct.moveToBeginning();
		var chN = grpA("B chip", 310 + cw / 2, 785 + oy, [chb, ct]);
		var kl = rr("B ke", 840, 2, 0, 540, 860 + oy, "#E6EBE9");
		var RW = [["ảnh input", 930 + oy, L(617), L(628)], ["nhân vật", 1020 + oy, L(640), L(648)]], RT = [], PK = [];
		for (i = 0; i < 2; i++) { RT.push(tx("B dong " + i, RW[i][0], 46, FS, INK, 120, RW[i][1] + 16, "l", -15)); var pk = markerT("B khac " + i, "khác", 36, FB, WH, RD, 880, RW[i][1], { trk: -5, rad: 30, px: 26, py: 10 }); PK.push([pk, grpA("B khac " + i, 880, RW[i][1], [pk.box, pk.t])]); }
		var cN = grpA("B the", 540, 760 + oy, [card, ibg, icap, iten, chN, kl, RT[0], RT[1], PK[0][1], PK[1][1]]);
		// keyframe sau khi gom
		poundIn(ttN, L(586), -110, 116); fadeInK(tt2, L(586), 2); span(tt2, L(586), END);
		enterY(cN, L(553), 260, 13); var CF = [card, ibg, icap, iten]; for (i = 0; i < CF.length; i++) fadeInK(CF[i], L(553), 3); expr(P_(cN), "var t = Math.max(0, time - " + F(L(553) + 14) + "); value + [0, -t * 3]");
		var fexp = L(612); K(rectSize(card, 1), [[fexp, [920, 300], "x"], [fexp + 9, [920, 480], "h"]]); relK(card, fexp, fexp + 9, [0, 90], "x");
		stampIn(chN, L(598)); spanAll([chb, ct, chN], L(598), END);
		fadeInK(kl, fexp + 4, 4); span(kl, fexp + 4, END);
		for (i = 0; i < 2; i++) { typeK(RT[i], RW[i][2], 2); span(RT[i], RW[i][2], END); stampIn(PK[i][1], RW[i][3]); spanAll([PK[i][0].box, PK[i][0].t, PK[i][1]], RW[i][3], END); }
		// sheet iOS "uống sao mà / khỏi được?" + nút "Tự kê đơn"
		var fS = L(659), dm = rr("B toi nen", 1080, 1920, 0, 540, 960, "#06191A"); K(O_(dm), [[fS - 3, 0, "l"], [fS + 6, 34, "h"]]); span(dm, fS - 3, END);
		var shb = rr("B sheet", 1080, 640, 56, 540, 1680, "#FFFFFF"); shadowOn(shb, 0.25, 0, 90); shb.comment = "SH9"; var grb = rr("B sheet gach", 90, 10, 5, 540, 1392, "#D5DAD8");
		var ic = ellL(C, "B icon do", { w: 96, fill: RD, px: 540, py: 1475 }), ex = tx("B icon do chu", "!", 66, FB, WH, 0, 0, "c", 0); centerAt(ex, 540, 1475); var icN = grpA("B icon do", 540, 1475, [ic, ex]);
		var q1 = tx("B hoi nho", "uống sao mà", 40, FS, GREY, 540, 1580, "c", -10), q2 = tx("B hoi to", "khỏi được?", 84, FB, INK, 540, 1672, "c", -30), q2N = grpA("B hoi to", 540, 1645, [q2]);
		var bt = rr("B nut", 900, 110, 55, 540, 1790, GR), btt = tx("B nut chu", "Tự kê đơn", 40, FB, INK, 540, 1804, "c", -10), btN = grpA("B nut", 540, 1790, [bt, btt]);
		var sN = grpA("B sheet", 540, 1680, [shb, grb, icN, q1, q2N, btN]);
		K(P_(sN), [[fS - 3, [540, 1680 + 700], "x"], [fS + 9, [540, 1680], "h"]]); spanAll([shb, grb, ic, ex, icN, q1, q2, q2N, bt, btt, btN, sN], fS - 3, END);
		popK(icN, fS + 4, 100); anMa(q1, [L(659), L(665), L(670)]); slamIn(q2N, L(673), 150); K(O_(q2), [[L(673), 0, "l"], [L(673) + 2, 100, "h"]]);
		K(O_(bt), [[L(682), 0, "l"], [L(682) + 4, 100, "h"]]); K(O_(btt), [[L(682), 0, "l"], [L(682) + 4, 100, "h"]]); pressK(btN, L(690)); ripple("B nut gon", 540, 1790, L(690), GR, 200);
		mblurAll(C); shadowsV4(C);

		// ================= T2 · 23,20–25,03 · gõ "viết sao cho đúng?" vào ô =================
		seg("P2_T2", "T2"); END = C.duration * 30; var b2 = bgSky("T2", SKY4, 2); live(b2, 2);
		var cp = rr("T2 o soan", 960, 500, 58, 540, 1190, "#FFFFFF"); fx(cp, "ADBE Drop Shadow", { "Opacity": 0.22 * 255, "Distance": 24, "Softness": 110, "Shadow Color": hex("#06191A"), "Direction": 180 });
		var mc = rr("T2 chip model", 230, 58, 29, 860, 1000, "#EEF2F1"), mct = tx("T2 chip model chu", "Seedance 2.5", 26, FS, INK, 860, 1009, "c", -5);
		var l1 = tx("T2 dong 1", "tự viết thì", 48, FS, "#9AA3A1", 110, 1135, "l", -15), r1 = rect(l1);
		var l2 = tx("T2 dong 2 go", "viết sao cho đúng?", 84, FB, INK, 110, 1245, "l", -30), r2 = rect(l2);
		var c1 = rr("T2 con nhay 1", 5, 58, 2, 110, 1117, GR), c2 = rr("T2 con nhay 2", 7, 92, 3, 110, 1215, GR);
		var ca = rr("T2 chip anh", 140, 64, 32, 165, 1365, "#EEF2F1"), cat = tx("T2 chip anh chu", "+ ảnh", 28, FS, INK, 165, 1375, "c", -5);
		var sb = ellL(C, "T2 nut gui", { w: 92, fill: INK, px: 950, py: 1365 }), sa = shp(C, "T2 nut gui mui ten"); addPath(sa, [[0, 16], [0, -16]], { closed: false, stroke: WH, sw: 7, cap: 1, name: "a" }); addPath(sa, [[-13, -3], [0, -16], [13, -3]], { closed: false, stroke: WH, sw: 7, cap: 1, join: 1, name: "b" }); pos(sa, 950, 1365);
		var sbN = grpA("T2 nut gui", 950, 1365, [sb, sa]);
		var cpN = grpA("T2 o soan", 540, 1190, [cp, mc, mct, l1, l2, c1, c2, ca, cat, sbN]);
		typeK(l1, L(715), 1); typeK(l2, L(732), 1);
		relK(c1, L(715), L(715) + 11, [r1.l + r1.w + 12, 0]); expr(O_(c1), "var f = time * 30; f > " + (L(732) - 1) + " ? 0 : (f > " + L(715) + " && f < " + (L(715) + 12) + " ? 100 : (Math.floor(f / 8) % 2 ? 0 : 100))");
		relK(c2, L(732), L(732) + 18, [r2.l + r2.w + 16, 0]); expr(O_(c2), "var f = time * 30; f < " + (L(732) - 1) + " ? 0 : (f < " + (L(732) + 19) + " ? 100 : (Math.floor(f / 8) % 2 ? 0 : 100))");
		K(fillColor(sb, 1), [[L(749), hex(INK), "h"], [L(750), hex(GR), "h"]]); pressK(sbN, L(750));
		enterY(cpN, 0, 160, 12); expr(P_(cpN), "var t = Math.max(0, time - 0.45); value + [0, -t * 4]");
		var tr2 = trCircle("T2 Tram", G, 696, 539.3, 748.0, 524, 330, 790, 0.86);
		K(P_(tr2.n), [[2, [130, 420], "x"], [14, [330, 790], "h"]]); K(S_c(tr2.n), [[2, s3(20), "x"], [9, s3(90), "e"], [14, s3(86), "h"]]); expr(P_(tr2.n), "value + [Math.sin(time * 1.4) * 3, Math.cos(time * 1.2) * 4]");
		mblurAll(C); tr2.video.motionBlur = false; shadowsV4(C);

		app.project.save(); log("xong phan 1: P2_T1, P2_MG1 (+3 canh), P2_MG2, P2_T2");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("p2a1");
})();
