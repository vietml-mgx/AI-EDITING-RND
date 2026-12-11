// s3 — TRAM 2 bản SaaS: dựng 16 cảnh còn lại (M2 → M12) sau khi Việt duyệt test 8 s + styleframe (14/11 đêm).
// Mỗi cảnh = 1 comp dài bằng cả clip (frame = frame timeline tổng), đặt vào comp "SAAS" và cắt in/out đúng cảnh.
// Match cut theo DNA ref 021: cảnh trước tăng tốc vào cắt ('a'), cảnh sau nối đúng tốc độ rồi hãm ('x'), vật bàn giao cùng cỡ / vị trí.
// Chạy SAU s1_test.jsx (s1 dựng lại SAAS + M1). Chạy lại s3 an toàn: xoá layer comment "s3" trong SAAS rồi dựng lại.
$.evalFile("G:/Duc Viet/MagentX/TRAM/2/SAAS/_AE/script/jsx/kitFlow.jsx");
var LT = "#F4FFFB", MID = "#0B8F70", TAG = "s3", SFS = "SFProDisplay-Semibold";
var M = null, A_ = null, B_ = null;

// ---------- tiện ích ----------
function qComp(name, dark) { var c = newComp(name, W, H, DUR, "5_SAAS-CANH"); c.motionBlur = true; c.shutterAngle = 180; c.shutterPhase = -90; if (dark !== null) bgFlow(c, DUR, dark); return c; }
function qPlace(c, nm, f0, f1) { var l = add(M, c, nm); l.startTime = 0; l.inPoint = F(f0); l.outPoint = F(f1); l.comment = TAG; try { l.audioEnabled = false; } catch (e) { } return l; }
function qRig(c, f0, f1, z) { var k = nul(c, "KHUNG · vao ra"); pos(k, 540, 960); var m = nul(c, "MAY · day cham"); pos(m, 540, 960); m.parent = k; K(S_c(m), [[f0, s3(100), "m"], [f1, s3(z || 103), "h"]]); return { k: k, m: m }; }
// gắn mọi layer mới (chưa có cha) vào null máy; tên bắt đầu bằng "#" thì đứng yên
function qAttAll(c, r, n0) {
	var nNew = c.numLayers - n0, ls = [], i;
	for (i = 1; i <= nNew; i++) ls.push(c.layer(i));
	for (i = 0; i < ls.length; i++) {
		var l = ls[i];
		try { if (l.name.charAt(0) != "#" && !l.parent) l.parent = r.m; } catch (e) { log("att " + l.name + ": " + e.toString()); }
		try { if (!l.adjustmentLayer) l.motionBlur = true; } catch (e2) { }
	}
}
function qColor(l, word, col, font) { try { var d = srcText(l), v = d.value, i0 = v.text.indexOf(word); if (i0 < 0) { log("qColor khong thay [" + word + "]"); return l; } var cr = v.characterRange(i0, i0 + word.length); cr.fillColor = hex(col); if (font) cr.font = font; d.setValue(v); } catch (e) { log("qColor: " + e.toString()); } return l; }
function qT(c, nm, s, x, y, size, col, al) { return fTxt(c, nm, s, { size: size, x: x, y: y, color: col, al: al }); }
function qSplit(c, nm, a, b, x, y, size, gap, col) { return [qT(c, nm + " trai", a, x - gap / 2, y, size, col, "r"), qT(c, nm + " phai", b, x + gap / 2, y, size, col, "l")]; }
function qFade(ls, f, n) { for (var i = 0; i < ls.length; i++) if (ls[i]) { try { K(O_(ls[i]), [[f, 100, "a"], [f + (n || 5), 0, "h"]]); } catch (e) { log("qFade " + ls[i].name + ": " + e.toString()); } } }
function qShow(ls, f, n) { for (var i = 0; i < ls.length; i++) if (ls[i]) K(O_(ls[i]), [[f, 0, "l"], [f + (n || 3), 100, "h"]]); }
function qIn(ls, f0, f1) { for (var i = 0; i < ls.length; i++) if (ls[i]) { ls[i].inPoint = F(f0); if (f1) ls[i].outPoint = F(f1); } }
// thẻ / khung bo góc có keyframe kích thước + bo góc + vị trí: kb = [[f, [w, h], r, [x, y], mode], ...]
function qBoxKeys(l, gname, kb) {
	var rs = l.property("ADBE Root Vectors Group").property(gname).property("ADBE Vectors Group").property("ADBE Vector Shape - Rect"), ks = [], kr = [], kp = [];
	for (var i = 0; i < kb.length; i++) { var b = kb[i]; ks.push([b[0], b[1], b[4] || "m"]); kr.push([b[0], b[2], b[4] || "m"]); kp.push([b[0], b[3], b[4] || "m"]); }
	K(rs.property("ADBE Vector Rect Size"), ks); K(rs.property("ADBE Vector Rect Roundness"), kr); K(P_(l), kp); return l;
}
function qBox(c, nm, kb, o) { var l = shp(c, nm); addRect(l, { w: kb[0][1][0], h: kb[0][1][1], r: kb[0][2], fill: o.fill, fillOp: o.fillOp, stroke: o.stroke, sw: o.sw, strokeOp: o.strokeOp, name: "khung" }); pos(l, kb[0][3][0], kb[0][3][1]); qBoxKeys(l, "khung", kb); return l; }
function qRow(c, nm, x, y, w, h) { return glassS(c, nm, w, h, h / 2, x, y, { fill: "#FFFFFF", fillOp: 72, rim: "#FFFFFF", rimOp: 90 }); }
// cột biểu đồ mọc từ chân (gốc ở đáy)
function qBar(c, nm, x, yb, w, h, col, f) { var l = shp(c, nm); addRect(l, { w: w, h: h, r: 18, fill: col, y: -h / 2 }); pos(l, x, yb); K(S_c(l), [[f, [100, 0, 100], "x"], [f + 9, [100, 100, 100], "h"]]); return l; }
// vạch kẻ mọc từ trái (gốc ở mép trái)
function qLine(c, nm, xl, y, w, h, col, f, n) { var l = shp(c, nm); addRect(l, { w: w, h: h, r: h / 2, fill: col, x: w / 2 }); pos(l, xl, y); K(S_c(l), [[f, [0, 100, 100], "x"], [f + (n || 8), [100, 100, 100], "h"]]); return l; }
function qBadgeHeart(c, nm, x, y, fOn) { var b = ellL(c, nm + " nen", { w: 84, fill: "#FFFFFF", px: x, py: y }); fx(b, "ADBE Drop Shadow", { "Opacity": 50, "Distance": 4, "Softness": 24, "Shadow Color": hex("#063A40") }); var h = heartS(c, nm, x, y + 2, 40, fOn); popS(b, fOn - 3, 30); var n = nul(c, nm + " · dong"); pos(n, x, y); b.parent = n; h.parent = n; return { n: n, all: [b, h] }; }
function qNeq(c, nm, x, y, f) {
	var ne = shp(c, nm); addPath(ne, [[-40, -16], [40, -16]], { closed: false, stroke: DARKT, sw: 12, cap: 1, name: "n1" }); addPath(ne, [[-40, 16], [40, 16]], { closed: false, stroke: DARKT, sw: 12, cap: 1, name: "n2" }); addPath(ne, [[20, -46], [-20, 46]], { closed: false, stroke: MID, sw: 12, cap: 1, name: "g" }); pos(ne, x, y);
	var nb = ellL(c, nm + " nen", { w: 130, fill: "#FFFFFF", px: x, py: y }); nb.moveAfter(ne); fx(nb, "ADBE Drop Shadow", { "Opacity": 60, "Distance": 4, "Softness": 30, "Shadow Color": hex("#063A40") });
	popS(ne, f, 30); popS(nb, f, 30); return [ne, nb];
}
// chữ trượt ra 2 bên từ tâm (khe mở cho icon ở giữa)
function qSlide(l, f, dx, n) { var p = P_(l).value; K(P_(l), [[f, [p[0] + dx, p[1]], "x"], [f + (n || 8), [p[0], p[1]], "h"]]); }
function qSeam(f, n, amt, dir) {
	var a = adj(M, "che moi cat " + f); a.comment = TAG; span(a, f - n, f + n);
	var e = dir ? fx(a, "ADBE Motion Blur", { "Direction": dir == "h" ? 90 : 0, "Blur Length": 0 }) : blur(a, 0);
	K(e.property(dir ? "Blur Length" : "Blurriness"), [[f - n, 0, "a"], [f, amt, "x"], [f + n, 0, "h"]]); return a;
}
function qIris(nm, x, y, kz) { var l = ellL(M, nm, { w: 100, fill: "#FFFFFF", px: x, py: y }); l.comment = TAG; K(S_c(l), kz); return l; }
function rr(l, g) { return l.property("ADBE Root Vectors Group").property(g).property("ADBE Vectors Group").property("ADBE Vector Shape - Rect"); }

var SC = {};   // các bước dựng, chạy lần lượt, lỗi cảnh nào ghi cảnh đó
// ================= M1 · thêm đoạn ra (thẻ co thành viên thuốc → dòng "góc máy" của M2) — comp M1 dùng frame cục bộ (−173) =================
SC.m1 = function () {
	var c1 = findItem("M1_fail"), L = function (g) { return g - 173; };
	var mt = c1.layer("the · khung"), rim = c1.layer("the · vien"), cardN = c1.layer("the · rung khi fail");
	var a = L(246), b = L(252);
	K(rr(mt, "khung").property("ADBE Vector Rect Size"), [[a, [600, 780], "a"], [b, [760, 150], "h"]]); K(rr(mt, "khung").property("ADBE Vector Rect Roundness"), [[a, 44, "a"], [b, 75, "h"]]);
	K(rr(rim, "vien").property("ADBE Vector Rect Size"), [[a, [600, 780], "a"], [b, [760, 150], "h"]]); K(rr(rim, "vien").property("ADBE Vector Rect Roundness"), [[a, 44, "a"], [b, 75, "h"]]);
	var p = P_(cardN).valueAtTime(F(a), true), p2 = p.slice(0); p2[1] -= 100; K(P_(cardN), [[a, p, "a"], [b, p2, "h"]]);
	var outs = ["chu lan gen dau tien", "chu fail", "icon canh bao", "icon clapperboard"];
	for (var i = 0; i < outs.length; i++) { var l = c1.layer(outs[i]); if (l) K(O_(l), [[L(245), 100, "a"], [L(250), 0, "h"]]); else log("M1 thieu layer " + outs[i]); }
};
// ================= M2 · 252–322 · sáng · 3 dòng sai ✕ =================
SC.m2 = function () {
	var c = qComp("M2_sai", false), r = qRig(c, 252, 322, 103), n0 = c.numLayers;
	var tt = qT(c, "tieu de", "lần nào cũng sai", 540, 610, 64, DARKT, "c"); qColor(tt, "sai", MID, SFS); wordIn(tt, [253, 256, 259, 262]);
	var R = [["góc máy", "icon_02_camera.png", [258, 264], 266], ["diễn xuất", "icon_03_masks.png", [278, 285], 289], ["đủ thứ hết", "icon_04_warning.png", [300, 306, 310], 314]], F0 = [252, 271, 294];
	for (var i = 0; i < 3; i++) {
		var y = 800 + i * 190, f = F0[i], g = qRow(c, "dong " + i, 540, y, 760, 150), ic = icon(c, "icon " + i, R[i][1], 230, y, 120); icPop(ic, f + 3, DUR);
		var t = qT(c, "chu " + i, R[i][0], 330, y + 20, 58, DARKT, "l"); wordIn(t, R[i][2]); var x = tickS(c, "x " + i, 840, y, 70, R[i][3], "x");
		var rn = nul(c, "dong " + i + " · dong"); pos(rn, 540, y); g[0].parent = rn; g[1].parent = rn; ic.parent = rn; t.parent = rn; x.parent = rn;
		if (i == 0) K(S_c(rn), [[252, s3(108), "x"], [260, s3(100), "h"]]);   // nhận đà co từ thẻ M1
		else { K(S_c(rn), [[f, s3(92), "x"], [f + 8, s3(100), "h"]]); K(P_(rn), [[f, [540, y + 60], "x"], [f + 8, [540, y], "h"]]); qShow([g[0], g[1]], f, 3); qIn([g[0], g[1]], f); }
	}
	K(P_(r.k), [[312, [540, 960], "a"], [322, [-160, 960], "h"]]);   // ra ngang sang trái → M3 vào ngang
	qAttAll(c, r, n0); return qPlace(c, "M2 · sai (8,4–10,7)", 252, 322);
};
// ================= M3 · 322–402 · sáng · dải icon chạy ngang + pill seedance 2.5 → phình thành khung A3 =================
SC.m3 = function () {
	var c = qComp("M3_seedance", false), r = qRig(c, 322, 402, 103), n0 = c.numLayers;
	var tt = qT(c, "tieu de", "kể cả model xịn như", 540, 800, 62, DARKT, "c"); qColor(tt, "xịn", MID, SFS); wordIn(tt, [324, 327, 344, 352, 357]);
	var tp = P_(tt).value; K(P_(tt), [[322, [tp[0] + 900, tp[1]], "x"], [336, [tp[0], tp[1]], "h"]]); qFade([tt], 384, 6);
	var IC = ["icon_01_clapperboard.png", "icon_10_sparkle.png", "icon_02_camera.png", "icon_08_prompt-doc.png", "icon_05_coin.png", "icon_09_chat.png", "icon_03_masks.png", "icon_07_magnifier.png", "icon_06_wallet.png", "icon_04_warning.png"];
	var st = nul(c, "dai icon · chay ngang"); pos(st, 540, 990);
	for (var j = 0; j < 19; j++) { var x = 540 - 1540 + j * 140, o = ellL(c, "o tron " + j, { w: 128, fill: "#FFFFFF", px: x, py: 990 }); fx(o, "ADBE Drop Shadow", { "Opacity": 40, "Distance": 4, "Softness": 30, "Shadow Color": hex("#063A40") }); var ic = icon(c, "ic " + j, IC[j % 10], x, 990, 84); o.parent = st; ic.parent = st; }
	expr(P_(st), "var f = time * 30 - 322; var d = f < 0 ? 1200 : 1200 * Math.exp(-f / 4); value + [d - 4 * Math.max(f, 0), 0];");   // nối đà ngang từ M2 rồi trôi đều
	var p = pillGrow(c, "pill seedance", "seedance 2.5", 540, 990, 360, { h: 128, size: 52 });
	var pn = nul(c, "pill · dung yen"); pos(pn, 540, 960); pn.parent = r.m; p.bg.parent = pn; p.t.parent = pn;
	var sz = rectSize(p.bg, 1); K(sz, [[384, [p.w, 128], "a"], [392, [760, 1000], "h"]]);   // viên thuốc phình thành thẻ → khung A3
	K(O_(p.t), [[382, 100, "a"], [386, 0, "h"]]);
	qAttAll(c, r, n0); return qPlace(c, "M3 · seedance (10,8–13,1)", 322, 402);
};
// ================= A3 · 392–461 · "chất lượng thấp" → co thành hình tròn (đồng xu M4) =================
SC.a3 = function () {
	var c = qComp("A3_chat-luong-thap", null);
	var a = arollIn(c, "A3", 392, 461, { zx: 540, zy: 690, zoom: [[392, 100, "x"], [402, 103, "m"], [461, 106, "h"]], box: [[392, [760, 1000], 64, [540, 990], "x"], [402, [1080, 1920], 0, [540, 960], "h"], [452, [1080, 1920], 0, [540, 960], "a"], [460, [260, 260], 130, [540, 858], "h"]] });
	K(P_(a.zoom), [[452, [540, 690], "a"], [460, [540, 858], "h"]]);   /* xong hình tròn ở frame trước vết cắt → thấy rõ vật bàn giao */   // mặt về đúng tâm hình tròn
	var shd = bottomShade(c, 392, 461, { op: 64, top: 52 }); K(O_(shd), [[450, 64, "a"], [458, 0, "h"]]);
	var l1 = qT(c, "A3 chu 1", "lần đầu cứ thử", 540, 1420, 64, LT, "c"); wordIn(l1, [400, 406, 413, 422]); span(l1, 398, 461);
	var l2 = qT(c, "A3 chu 2", "chất lượng thấp", 540, 1536, 96, LT, "c"); qColor(l2, "thấp", MINT); wordIn(l2, [436, 439, 442]); span(l2, 434, 461);
	fx(l2, "ADBE Glo2", { "Glow Threshold": 60, "Glow Radius": 30, "Glow Intensity": 0.35, "Composite Original": 1 });
	qFade([l1, l2], 450, 5); return qPlace(c, "A3 · chat luong thap (13,1–15,4)", 392, 461);
};
// ================= M4 · 452–584 · tối · đúng ◉ cách + 2 đồng xu bay mất → đồng xu phình thành iris =================
SC.m4 = function () {
	var c = qComp("M4_dung-cach", true), r = qRig(c, 461, 562, 104), n0 = c.numLayers;
	var co = icon(c, "dong xu chinh", "icon_05_coin.png", 540, 860, 300); qIn([co.__img], 461, 562); K(O_(co.__img), [[561, 100, "h"], [562, 0, "h"]]);
	K(S_c(co), [[461, s3(106), "x"], [469, s3(100), "h"], [486, s3(100), "x"], [494, s3(68), "h"], [552, s3(68), "a"], [562, s3(250), "h"]]);
	expr(R_(co), "Math.sin(time * 2.2) * 6");
	var t0 = qT(c, "M4 thu cung phai", "thử cũng phải", 540, 700, 56, LT, "c"); wordIn(t0, [477, 483, 487]);
	var sp = qSplit(c, "dung cach", "đúng", "cách", 540, 900, 118, 250, LT); wordIn(sp[0], [490]); wordIn(sp[1], [496]); qSlide(sp[0], 488, 70, 9); qSlide(sp[1], 494, -70, 9);
	var t2a = qT(c, "M4 chu khong thoi la", "chứ không thôi là", 540, 1150, 50, LT, "c"); wordIn(t2a, [505, 508, 511, 516]);
	var t2b = qT(c, "M4 mat tien 2 lan", "mất tiền 2 lần", 540, 1268, 84, MINT, "c"); wordIn(t2b, [520, 526, 532, 538]);
	fx(t2b, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 30, "Glow Intensity": 0.5, "Composite Original": 1 });
	var FL = [[526, [250, 1720], -40], [538, [830, 1700], 35]];   /* bay ngang ra 2 bên, không cắt qua chữ */
	for (var i = 0; i < 2; i++) {
		var f = FL[i][0], cf = icon(c, "xu bay " + (i + 1), "icon_05_coin.png", 540, 860, 150);
		K(P_(cf), [[f, [540, 1330], "x"], [f + 20, FL[i][1], "h"]]);   /* rơi ra từ dưới dòng "mất tiền 2 lần" */ K(R_(cf), [[f, 0, "x"], [f + 20, FL[i][2], "h"]]); K(S_c(cf), [[f, s3(60), "x"], [f + 8, s3(100), "h"]]);
		K(O_(cf.__img), [[f, 0, "l"], [f + 2, 100, "h"], [f + 12, 100, "a"], [f + 20, 0, "h"]]); qIn([cf.__img], f, f + 21);
	}
	qFade([t0, sp[0], sp[1], t2a, t2b], 548, 6);
	qAttAll(c, r, n0); return qPlace(c, "M4 · dung cach (15,4–18,7)", 452, 586);
};
// ================= M5 · 562–731 · sáng · màn hình Higgsfield (ghi màn hình) → gen lại full hd → 2 thẻ ≠ =================
SC.m5 = function () {
	// màn hình Higgsfield (chụp tab Seedance 2.5 của Việt, chỉ vùng lịch sử + menu Quality): lưới bản nháp "Preview · 480p" có tim → menu chất lượng 480p / 1080p
	var obs = newComp("M5_OBS_higgsfield", 880, 980, DUR, "3_MG-PHAN-TU"); solid(obs, "nen trang Higgsfield", "#0E0F11", 880, 980);
	var HF = "G:/Duc Viet/MagentX/TRAM/2/SAAS/_AE/higgsfield/";
	var gi = findItem("hf_grid.png") || importFile(HF + "hf_grid.png", "0_ICON"), gl = add(obs, gi, "luoi ban nhap 480p"); T(gl).property("ADBE Anchor Point").setValue([523, 366]); pos(gl, 440, 490);
	K(S_c(gl), [[560, s3(135.5), "m"], [648, s3(142), "h"]]); K(O_(gl), [[640, 100, "l"], [648, 0, "h"]]); span(gl, 0, 650);
	var mi = findItem("hf_menu.png") || importFile(HF + "hf_menu.png", "0_ICON"), ml = add(obs, mi, "menu quality"); T(ml).property("ADBE Anchor Point").setValue([165, 115]); pos(ml, 440, 490);
	K(S_c(ml), [[640, s3(240), "x"], [650, s3(260), "h"]]); K(O_(ml), [[640, 0, "l"], [646, 100, "h"]]); span(ml, 640, DUR); fx(ml, "ADBE Unsharp Mask2", { "Amount": 60, "Radius": 1.2 });
	var wc = newComp("M5_noi-dung-cua-so", W, H, DUR, "3_MG-PHAN-TU");
	var obL = add(wc, obs, "ban ghi Higgsfield"); pos(obL, 540, 1020); span(obL, 560, 700); K(O_(obL), [[686, 100, "l"], [692, 0, "h"]]);
	var aL = add(wc, A_, "clip nhap"); aL.audioEnabled = false; sc(aL, Math.max(500 / A_.width, 760 / A_.height) * 100); pos(aL, 320, 1090); aL.startTime = F(686) - 0.6; aL.inPoint = F(686); aL.outPoint = F(740); K(O_(aL), [[686, 0, "l"], [692, 100, "h"]]);
	var c = qComp("M5_gen-lai", false), r = qRig(c, 562, 731, 103), n0 = c.numLayers;
	var KB = [[562, [800, 900], 40, [540, 1100], "x"], [576, [880, 980], 40, [540, 1020], "h"], [686, [880, 980], 40, [540, 1020], "m"], [696, [380, 600], 30, [320, 1090], "h"]];
	var bgw = qBox(c, "cua so · nen", KB, { fill: "#FFFFFF", fillOp: 92 }); fx(bgw, "ADBE Drop Shadow", { "Opacity": 0.22 * 255, "Distance": 0, "Softness": 150, "Shadow Color": hex("#000506") });
	var wl = add(c, wc, "cua so · noi dung"); span(wl, 562, 731); var mk = qBox(c, "cua so · khung (matte)", KB, { fill: "#FFFFFF" }); wl.setTrackMatte(mk, TrackMatteType.ALPHA); mk.enabled = false;
	var rim = qBox(c, "cua so · vien", KB, { stroke: "#FFFFFF", sw: 3, strokeOp: 95 });
	var t1 = qT(c, "M5 tieu de 1", "bản chất lượng thấp", 540, 430, 64, DARKT, "c"); qColor(t1, "chất lượng thấp", MID, SFS); wordIn(t1, [604, 608, 613, 618]);
	var p1 = P_(t1).value, p1b = p1.slice(0); p1b[1] -= 40; K(P_(t1), [[646, p1, "a"], [652, p1b, "h"]]); qFade([t1], 646, 6);
	var hb = qBadgeHeart(c, "tim ua", 910, 1440, 636); K(P_(hb.n), [[686, [910, 1440], "m"], [696, [460, 1340], "h"]]);
	var sp = qSplit(c, "gen lai", "gen lại", "full hd", 540, 430, 86, 150, DARKT); wordIn(sp[0], [653, 657]); wordIn(sp[1], [667, 672]); qSlide(sp[0], 651, 50, 9); qSlide(sp[1], 664, -50, 9);
	var spk = icon(c, "sparkle gen lai", "icon_10_sparkle.png", 540, 400, 100); icPop(spk, 660, DUR);
	// bấm chọn 1080p trong menu Quality (chỉ là chú thích: viền mint quanh dòng 1080p, không giả trạng thái giao diện)
	var hl = rectL(c, "khung chon 1080p", { w: 380, h: 86, r: 20, stroke: MINT, sw: 5, px: 735, py: 1095 }); fx(hl, "ADBE Glo2", { "Glow Threshold": 30, "Glow Radius": 24, "Glow Intensity": 1, "Composite Original": 1 }); popS(hl, 667, 85); qFade([hl], 681, 4); span(hl, 667, 686);
	var cur = cursorS(c, "con tro"); cursorGo(c, cur, [[646, [820, 1780]], [666, [623, 1100]], [688, [760, 1820]]], [666]); span(cur, 646, 690);
	var vb = vcardS(c, "M5 full hd", B_, 380, 600, 30, {}); vb.clip.startTime = F(690) - 1.0; var bl = add(c, vb.comp, "the full hd"); pos(bl, 760, 1090); span(bl, 690, 731);
	fx(bl, "ADBE Drop Shadow", { "Opacity": 0.22 * 255, "Distance": 0, "Softness": 150, "Shadow Color": hex("#000506") }); var brim = cardRimS(c, "the full hd vien", 380, 600, 30, 760, 1090, "#FFFFFF", 3, 90); span(brim, 690, 731);
	var bn = nul(c, "the full hd · dong"); pos(bn, 760, 1090); bl.parent = bn; brim.parent = bn; K(P_(bn), [[690, [960, 1090], "x"], [700, [760, 1090], "h"]]); qShow([bl, brim], 690, 3);
	var lb1 = qT(c, "nhan ban nhap", "bản nháp", 320, 1452, 38, DARKT, "c"); var lb2 = qT(c, "nhan ban full hd", "full hd", 760, 1452, 38, MID, "c"); qShow([lb1], 694, 4); qShow([lb2], 700, 4);
	qNeq(c, "dau khac", 540, 1090, 706);
	K(P_(r.k), [[723, [540, 960], "a"], [731, [540, 460], "h"]]);   // ra đi lên → M6 vào từ dưới
	qAttAll(c, r, n0); return qPlace(c, "M5 · gen lai full hd (18,7–24,4)", 562, 731);
};
// ================= M6 · 731–822 · tối · ví mất 2 đồng xu + thẻ yêu thích tan → viền thẻ phình thành khung A4 =================
SC.m6 = function () {
	var c = qComp("M6_mat-tieu", true), r = qRig(c, 731, 812, 103), n0 = c.numLayers;
	var vi = icon(c, "vi", "icon_06_wallet.png", 540, 860, 320); K(S_c(vi), [[758, s3(100), "a"], [765, s3(60), "h"]]); qFade([vi.__img], 759, 6);
	var CO = [[737, [330, 470], -30], [747, [760, 500], 30]];
	for (var i = 0; i < 2; i++) { var f = CO[i][0], cf = icon(c, "xu ra " + (i + 1), "icon_05_coin.png", 540, 820, 130); K(P_(cf), [[f, [540, 840], "x"], [f + 16, CO[i][1], "h"]]); K(R_(cf), [[f, 0, "x"], [f + 16, CO[i][2], "h"]]); K(O_(cf.__img), [[f, 0, "l"], [f + 2, 100, "h"], [f + 10, 100, "a"], [f + 18, 0, "h"]]); qIn([cf.__img], f, f + 19); }
	var t1 = qT(c, "M6 mat tien", "mất tiền 2 lần", 540, 1250, 84, LT, "c"); qColor(t1, "2 lần", MINT); wordIn(t1, [735, 742, 746, 752]); qFade([t1], 758, 6);
	var vk = vcardS(c, "M6 thich", A_, 520, 700, 36, {}); vk.clip.startTime = F(760) - 1.5; var kl = add(c, vk.comp, "the yeu thich"); pos(kl, 540, 880); span(kl, 760, 812);
	fx(kl, "ADBE Drop Shadow", { "Opacity": 0.3 * 255, "Distance": 0, "Softness": 150, "Shadow Color": hex("#000506") });
	var kn = nul(c, "the yeu thich · dong"); pos(kn, 540, 880); kl.parent = kn; K(S_c(kn), [[760, s3(86), "x"], [770, s3(100), "h"]]); qShow([kl], 760, 3);
	var mo = fx(kl, "ADBE Mosaic", { "Horizontal Blocks": 260, "Vertical Blocks": 350, "Sharp Colors": 0 }); K(mo.property("Horizontal Blocks"), [[790, 260, "a"], [802, 9, "h"]]); K(mo.property("Vertical Blocks"), [[790, 350, "a"], [802, 12, "h"]]);
	var kb = blur(kl, 0); K(kb.property("Blurriness"), [[792, 0, "a"], [804, 24, "h"]]); K(O_(kl), [[760, 0, "l"], [763, 100, "h"], [794, 100, "a"], [804, 0, "h"]]);
	var rim = cardRimS(c, "the yeu thich vien", 520, 700, 36, 540, 880, "#FFFFFF", 3, 45); span(rim, 760, 822); qShow([rim], 760, 3);
	K(rr(rim, "rect").property("ADBE Vector Rect Size"), [[804, [520, 700], "a"], [812, [860, 1158], "h"]]); K(rr(rim, "rect").property("ADBE Vector Rect Roundness"), [[804, 36, "a"], [812, 60, "h"]]);
	var hb = qBadgeHeart(c, "tim thich", 754, 1184, 776); qIn(hb.all, 773, 822); qFade(hb.all, 790, 6);
	var t2 = qT(c, "M6 ban minh thich", "bản mình thích", 540, 1390, 72, LT, "c"); qColor(t2, "thích", MINT); wordIn(t2, [766, 773, 778]); qFade([t2], 786, 4);
	var t3 = qT(c, "M6 mat tieu luon", "mất tiêu luôn", 540, 1390, 84, LT, "c"); qColor(t3, "mất tiêu", MINT); wordIn(t3, [790, 795, 802]); qFade([t3], 804, 6);
	qAttAll(c, r, n0); K(P_(r.k), [[731, [540, 1460], "x"], [741, [540, 960], "h"]]);   /* vào từ dưới: đặt SAU khi gắn con (gắn cha tính theo vị trí cha ở thời điểm hiện tại) */ return qPlace(c, "M6 · mat tieu (24,4–27,1)", 731, 822);
};
// ================= A4 · 812–918 · "anh hiếu ▸ chế độ bản nháp ▸ rẻ hơn ~5 lần" → co thành thẻ M7 =================
SC.a4 = function () {
	var c = qComp("A4_ban-nhap", null);
	var a = arollIn(c, "A4", 812, 918, { zx: 540, zy: 690, zoom: [[812, 100, "x"], [822, 103, "m"], [918, 106, "h"]], box: [[812, [886, 1193], 62, [540, 880], "x"], [822, [1080, 1920], 0, [540, 960], "h"], [910, [1080, 1920], 0, [540, 960], "a"], [918, [600, 780], 36, [540, 860], "h"]] });
	K(P_(a.zoom), [[910, [540, 690], "a"], [918, [540, 800], "h"]]);
	var shd = bottomShade(c, 812, 918, { op: 64, top: 52 }); K(O_(shd), [[906, 64, "a"], [914, 0, "h"]]);
	var l1 = qT(c, "A4 chu 1", "anh hiếu chỉ mình", 540, 1330, 60, LT, "c"); wordIn(l1, [827, 834, 839, 843]); span(l1, 825, 918);
	var l2 = qT(c, "A4 chu 2", "chế độ bản nháp", 540, 1450, 92, LT, "c"); qColor(l2, "bản nháp", MINT); wordIn(l2, [850, 856, 860, 863]); span(l2, 848, 918);
	fx(l2, "ADBE Glo2", { "Glow Threshold": 60, "Glow Radius": 30, "Glow Intensity": 0.35, "Composite Original": 1 });
	var pl = pillGrow(c, "A4 pill re hon", "rẻ hơn ~5 lần", 540, 1580, 877, { h: 100, size: 44 }); for (var i = 0; i < pl.all.length; i++) span(pl.all[i], 876, 918);
	qFade([l1, l2, pl.bg, pl.t], 905, 5); return qPlace(c, "A4 · ban nhap (27,1–30,6)", 812, 918);
};
// ================= M7 · 910–1118 · sáng · thẻ nháp → nét (quét) + checklist → thẻ phình thành khung A5 =================
SC.m7 = function () {
	var c = qComp("M7_y-nguyen", false), r = qRig(c, 918, 1108, 103), n0 = c.numLayers;
	var cd = vcardS(c, "M7 net", A_, 600, 780, 36, { sharpen: 20 }); cd.clip.startTime = F(918) - 0.2;
	var dr = add(cd.comp, A_, "nhap (mosaic)"); dr.audioEnabled = false; sc(dr, Math.max(600 / A_.width, 780 / A_.height) * 100); pos(dr, 300, 390); dr.startTime = cd.clip.startTime;
	fx(dr, "ADBE Mosaic", { "Horizontal Blocks": 44, "Vertical Blocks": 57, "Sharp Colors": 0 }); var lw = fx(dr, "ADBE Linear Wipe", { "Transition Completion": 0, "Wipe Angle": 90, "Feather": 0 }); K(lw.property("Transition Completion"), [[1080, 0, "m"], [1094, 100, "h"]]);
	var mm = rectL(cd.comp, "matte bo goc 2", { w: 600, h: 780, r: 36, fill: "#FFFFFF", px: 300, py: 390 }); dr.setTrackMatte(mm, TrackMatteType.ALPHA); mm.enabled = false;
	var cl = add(c, cd.comp, "the nhap → net"); pos(cl, 540, 860); span(cl, 918, 1118); fx(cl, "ADBE Drop Shadow", { "Opacity": 0.22 * 255, "Distance": 0, "Softness": 150, "Shadow Color": hex("#000506") });
	var crim = cardRimS(c, "the vien", 600, 780, 36, 540, 860, "#FFFFFF", 2.5, 60); span(crim, 918, 1118);
	var sl = rectL(c, "vach quet", { w: 5, h: 772, fill: MINT, px: 240, py: 860 }); fx(sl, "ADBE Glo2", { "Glow Threshold": 30, "Glow Radius": 30, "Glow Intensity": 1.3, "Composite Original": 1 });
	K(P_(sl), [[1080, [240, 860], "m"], [1094, [840, 860], "h"]]); K(O_(sl), [[1079, 0, "h"], [1080, 100, "h"], [1094, 100, "a"], [1098, 0, "h"]]); span(sl, 1079, 1100);
	var tn = nul(c, "the · phinh"); pos(tn, 540, 860); cl.parent = tn; crim.parent = tn; sl.parent = tn;
	K(S_c(tn), [[918, s3(103), "x"], [926, s3(100), "h"], [1100, s3(100), "a"], [1108, s3(130), "h"]]);   // nhận đà co từ A4; cuối phình → khung A5
	var pn = pillS(c, "nhan nhap", "bản nháp", 330, 510, { h: 56, size: 28, fill: "#0B3A40", tcol: LT }); popS(pn.bg, 990, 40); qShow([pn.t], 992, 3); qFade(pn.all, 1082, 3);
	var pf = pillS(c, "nhan full hd", "full hd", 318, 510, { h: 56, size: 28, fill: MINT, tcol: DARKT }); popS(pf.bg, 1088, 40); qShow([pf.t], 1090, 3);
	var t1 = qT(c, "M7 tieu de 1", "giữ gần như y nguyên", 540, 340, 70, DARKT, "c"); qColor(t1, "y nguyên", MID, SFS); wordIn(t1, [949, 955, 964, 971, 976]);
	var q1 = P_(t1).value, q1b = q1.slice(0); q1b[1] -= 40; K(P_(t1), [[1066, q1, "a"], [1072, q1b, "h"]]); qFade([t1], 1066, 6);
	var CK = [["góc máy", [1017, 1028], 1012, 1022], ["chuyển động", [1038, 1048], 1034, 1046], ["diễn xuất", [1056, 1061], 1052, 1064]];
	for (var i = 0; i < 3; i++) {
		var y = 1360 + i * 118, f = CK[i][2], g = qRow(c, "ck " + i, 540, y, 600, 96), tk = tickS(c, "tick " + i, 290, y, 60, CK[i][3]), tx = qT(c, "ck chu " + i, CK[i][0], 340, y + 15, 44, DARKT, "l"); wordIn(tx, CK[i][1]);
		var rn = nul(c, "ck " + i + " · dong"); pos(rn, 540, y); g[0].parent = rn; g[1].parent = rn; tk.parent = rn; tx.parent = rn;
		K(P_(rn), [[f, [540, y + 50], "x"], [f + 8, [540, y], "h"]]); qShow([g[0], g[1]], f, 3); qIn([g[0], g[1]], f);
		qFade([g[0], g[1], tk, tx], 1098, 5);
	}
	var sp = qSplit(c, "chi net hon", "chỉ", "nét hơn", 540, 340, 90, 120, DARKT); wordIn(sp[0], [1074]); wordIn(sp[1], [1083, 1089]); qSlide(sp[0], 1072, 40, 8); qSlide(sp[1], 1080, -40, 8);
	var spk = icon(c, "sparkle net", "icon_10_sparkle.png", 515, 312, 90); icPop(spk, 1078, DUR);
	qFade([sp[0], sp[1], spk.__img, pf.bg, pf.t], 1099, 5);
	qAttAll(c, r, n0); return qPlace(c, "M7 · y nguyen (30,6–36,9)", 910, 1118);
};
// ================= A5 · 1108–1171 · "chưa đủ" → co thành thẻ biểu đồ M8 =================
SC.a5 = function () {
	var c = qComp("A5_chua-du", null);
	var a = arollIn(c, "A5", 1108, 1171, { zx: 540, zy: 690, zoom: [[1108, 100, "x"], [1118, 103, "m"], [1171, 106, "h"]], box: [[1108, [803, 1044], 48, [540, 860], "x"], [1118, [1080, 1920], 0, [540, 960], "h"], [1165, [1080, 1920], 0, [540, 960], "a"], [1171, [820, 470], 44, [540, 820], "h"]] });
	K(P_(a.zoom), [[1165, [540, 690], "a"], [1171, [540, 820], "h"]]);
	var shd = bottomShade(c, 1108, 1171, { op: 64, top: 52 }); K(O_(shd), [[1163, 64, "a"], [1170, 0, "h"]]);
	var l1 = qT(c, "A5 chu 1", "chỉ nhiêu đó thôi", 540, 1400, 62, LT, "c"); wordIn(l1, [1124, 1132, 1137, 1142]); span(l1, 1122, 1171);
	var l2 = qT(c, "A5 chu 2", "chưa đủ", 540, 1546, 124, LT, "c"); qColor(l2, "đủ", MINT); wordIn(l2, [1152, 1158]); span(l2, 1150, 1171);
	fx(l2, "ADBE Glo2", { "Glow Threshold": 60, "Glow Radius": 34, "Glow Intensity": 0.4, "Composite Original": 1 });
	var tn = nul(c, "chu · co theo khung"); pos(tn, 540, 1460); l1.parent = tn; l2.parent = tn; span(tn, 1108, 1171); K(S_c(tn), [[1165, s3(100), "a"], [1171, s3(55), "h"]]); K(P_(tn), [[1165, [540, 1460], "a"], [1171, [540, 960], "h"]]);
	qFade([l1, l2], 1166, 5); return qPlace(c, "A5 · chua du (36,9–39,0)", 1108, 1171);
};
// ================= M8 · 1165–1264 · tối · 2 biểu đồ: rẻ hơn ≠ ít đi → trôi ngang sang trái =================
SC.m8 = function () {
	var c = qComp("M8_re-hon", true), r = qRig(c, 1171, 1264, 103), n0 = c.numLayers;
	function chart(cx, cy, title, hs, mark, fb, fm, nm) {
		var g = glassS(c, "bieu do " + nm, 820, 470, 44, cx, cy, { fillOp: 46 }), lab = qT(c, "nhan " + nm, title, cx - 360, cy - 165, 40, LT, "l"), ls = [g[0], g[1], lab];
		for (var j = 0; j < hs.length; j++) ls.push(qBar(c, "cot " + nm + " " + j, cx - 255 + j * 170, cy + 180, 120, hs[j], j == hs.length - 1 ? MINT : "#2E8B7E", fb[j]));
		ls.push(tickS(c, "dau " + nm, cx + 330, cy - 175, 64, fm, mark));
		var n = nul(c, "bieu do " + nm + " · dong"); pos(n, cx, cy); for (j = 0; j < ls.length; j++) ls[j].parent = n; return { n: n, ls: ls };
	}
	var c1 = chart(540, 820, "giá mỗi lần thử", [300, 230, 150, 60], "v", [1192, 1197, 1202, 1207], 1213, "1");
	for (var i = 0; i < c1.ls.length; i++) qIn([c1.ls[i]], 1171); K(S_c(c1.n), [[1171, s3(104), "x"], [1179, s3(100), "h"]]);   // nhận đà co từ khung A5
	var c2 = chart(540, 1380, "số lần thử", [250, 250, 250, 250], "x", [1236, 1240, 1244, 1248], 1252, "2");
	K(P_(c2.n), [[1185, [540, 1480], "x"], [1195, [540, 1380], "h"]]); qShow([c2.ls[0], c2.ls[1], c2.ls[2]], 1185, 4); qIn([c2.ls[0], c2.ls[1], c2.ls[2]], 1185);
	var sp = qSplit(c, "re hon it di", "rẻ hơn", "ít đi", 540, 430, 92, 150, LT); wordIn(sp[0], [1211, 1215]); wordIn(sp[1], [1251, 1255]);
	var ne = qT(c, "khac", "≠", 540, 430, 92, MINT, "c"); qColor(ne, "≠", MINT, SFS); centerAnchor(ne); popS(ne, 1228, 30);
	K(P_(r.k), [[1258, [540, 960], "a"], [1264, [-160, 960], "h"]]);
	qAttAll(c, r, n0); return qPlace(c, "M8 · re hon khong it di (39,0–42,1)", 1165, 1264);
};
// ================= M9 · 1264–1350 · sáng · logo AI MEDIA MASTERY trôi vào → vòng tối nở (iris sang M10) =================
SC.m9 = function () {
	var c = qComp("M9_aimm", false), r = qRig(c, 1264, 1326, 103), n0 = c.numLayers;
	var lg = findItem("Typo-07.png") || importFile("G:/Duc Viet/MagentX/Typo/Typo-07.png", "0_ICON"); var ll = add(c, lg, "logo AIMM"); sc(ll, 760 / lg.width * 100); pos(ll, 540, 900); fx(ll, "ADBE Tint", { "Map White To": hex(DARKT), "Map Black To": hex(DARKT) });
	var ln = shp(c, "net ke"); addPath(ln, [[-330, 0], [330, 0]], { closed: false, stroke: MID, sw: 6, cap: 1, name: "ke", trim: true }); pos(ln, 540, 1130); K(trimOf(ln, 1).property("ADBE Vector Trim End"), [[1290, 0, "x"], [1312, 100, "h"]]);
	var lgn = nul(c, "logo · troi vao"); pos(lgn, 540, 960); ll.parent = lgn; ln.parent = lgn;
	expr(P_(lgn), "var f = time * 30 - 1264; var d = f < 0 ? 720 : 720 * Math.exp(-f / 3); value + [d - 0.6 * Math.max(f, 0), 0];");
	var ls0 = S_c(ll).value[0]; K(S_c(ll), [[1311, s3(ls0), "x"], [1314, s3(ls0 * 1.03), "m"], [1322, s3(ls0), "h"]]);
	qFade([ll, ln], 1318, 6);
	var ir = ellL(c, "#vong toi no (iris)", { w: 100, fill: "#07505A", px: 540, py: 760 }); K(S_c(ir), [[1316, s3(0), "a"], [1326, s3(520), "h"]]); span(ir, 1316, DUR);
	qAttAll(c, r, n0); return qPlace(c, "M9 · AI MEDIA MASTERY (42,1–44,2)", 1264, 1350);
};
// ================= M10 · 1326–1410 · tối · anh Hiếu tròn + ✕ dùng tool / copy prompt → đi lên =================
SC.m10 = function () {
	var c = qComp("M10_hieu", true), r = qRig(c, 1326, 1410, 103), n0 = c.numLayers;
	var hf = findItem("face_hieu.png") || importFile("G:/Duc Viet/MagentX/HIEU/1/hybrid1/face_hieu.png", "0_ICON");
	var hp = newComp("M10 avatar (ca clip)", 460, 460, DUR, "3_MG-PHAN-TU"); var hl = add(hp, hf, "anh"); sc(hl, 460 / Math.min(hf.width, hf.height) * 100 * 1.25); pos(hl, 230, 270);
	var hm = ellL(hp, "matte tron", { w: 460, fill: "#FFFFFF", px: 230, py: 230 }); hl.setTrackMatte(hm, TrackMatteType.ALPHA); hm.enabled = false;
	var hav = add(c, hp, "anh hieu tron"); pos(hav, 540, 760); var ring = ellL(c, "vien tron", { w: 484, stroke: MINT, sw: 6, px: 540, py: 760 }); fx(ring, "ADBE Glo2", { "Glow Threshold": 30, "Glow Radius": 30, "Glow Intensity": 0.8, "Composite Original": 1 });
	var an = nul(c, "anh hieu · dong"); pos(an, 540, 760); hav.parent = an; ring.parent = an; K(S_c(an), [[1327, s3(64), "x"], [1338, s3(100), "h"]]); qShow([hav, ring], 1327, 3);
	var nm = qT(c, "ten", "anh hiếu", 540, 1090, 54, LT, "c"); wordIn(nm, [1329, 1340]);
	var PL = [["dùng tool", 1368, [1371, 1379], 1381], ["copy prompt", 1385, [1388, 1396], 1398]];
	for (var i = 0; i < 2; i++) {
		var y = 1260 + i * 150, f = PL[i][1], p = pillGrow(c, "pill " + i, PL[i][0], 520, y, f, { h: 110, size: 46, fill: "#0B3A40", tcol: LT, w: 520 });
		var st = qLine(c, "gach " + i, 355, y, 330, 5, LT, PL[i][3], 6); var xk = tickS(c, "x10 " + i, 820, y, 64, PL[i][3], "x");
		K(O_(p.t), [[PL[i][3], 100, "l"], [PL[i][3] + 4, 55, "h"]]);
	}
	K(P_(r.k), [[1402, [540, 960], "a"], [1410, [540, 460], "h"]]);
	qAttAll(c, r, n0); return qPlace(c, "M10 · anh Hieu (44,2–47,0)", 1326, 1410);
};
// ================= M11 · 1410–1478 · sáng · bảng prompt + kính lúp tìm dòng lỗi → bảng phình thành khung A6 =================
SC.m11 = function () {
	var c = qComp("M11_loi", false), r = qRig(c, 1410, 1478, 103), n0 = c.numLayers;
	var g = glassS(c, "bang prompt", 820, 900, 44, 540, 980, { fill: "#FFFFFF", fillOp: 82, rim: "#FFFFFF", rimOp: 95 });
	var lb = qT(c, "prompt nhan", "prompt", 180, 610, 36, MID, "l"); qColor(lb, "prompt", MID, SFS);
	var LW = [620, 540, 660, 420, 600, 500, 640, 380], LS = [];
	for (var i = 0; i < LW.length; i++) LS.push(qLine(c, "dong " + i, 180, 690 + i * 80, LW[i], 26, "#CFE9E1", 1413 + i * 2, 8));
	var hi = qLine(c, "dong loi (sang)", 180, 690 + 4 * 80, LW[4], 26, MINT, 1442, 6); fx(hi, "ADBE Glo2", { "Glow Threshold": 30, "Glow Radius": 26, "Glow Intensity": 0.8, "Composite Original": 1 });
	var mg = icon(c, "kinh lup", "icon_07_magnifier.png", 760, 1050, 260); K(P_(mg), [[1426, [1010, 1520], "x"], [1441, [760, 1050], "h"]]); K(O_(mg.__img), [[1426, 0, "l"], [1429, 100, "h"]]); expr(R_(mg), "Math.sin(time * 3) * 4");
	var bn = nul(c, "bang · phinh"); pos(bn, 540, 980); g[0].parent = bn; g[1].parent = bn; lb.parent = bn; for (i = 0; i < LS.length; i++) LS[i].parent = bn; hi.parent = bn;
	K(S_c(bn), [[1460, s3(100), "a"], [1468, s3(122), "h"]]);   // bảng phình → khung A6
	var sp = qSplit(c, "loi o dau", "hiểu lỗi nằm", "ở đâu", 540, 370, 78, 140, DARKT); wordIn(sp[0], [1436, 1441, 1446]); wordIn(sp[1], [1453, 1456]); qColor(sp[0], "lỗi", MID, SFS);
	var wi = icon(c, "canh bao loi", "icon_04_warning.png", 540, 340, 104); icPop(wi, 1449, DUR);
	qFade([sp[0], sp[1], wi.__img, mg.__img, lb, hi].concat(LS), 1461, 5);
	qAttAll(c, r, n0); K(P_(r.k), [[1410, [540, 1460], "x"], [1420, [540, 960], "h"]]); return qPlace(c, "M11 · loi o dau (47,0–48,9)", 1410, 1478);
};
// ================= A6 · 1468–1572 · 3 pill: sửa đúng chỗ / thử ít lần / tiết kiệm → đẩy vào cắt sang A7 =================
SC.a6 = function () {
	var c = qComp("A6_sua-dung-cho", null);
	var a = arollIn(c, "A6", 1468, 1572, { zx: 540, zy: 690, zoom: [[1468, 100, "x"], [1478, 102, "m"], [1560, 104, "a"], [1572, 110, "h"]], box: [[1468, [1030, 1131], 55, [540, 981], "x"], [1478, [1080, 1920], 0, [540, 960], "h"]] });
	bottomShade(c, 1468, 1572, { op: 66, top: 50 });
	var P6 = [["sửa đúng chỗ", 1470, MINT, DARKT], ["thử ít lần", 1497, MINT, DARKT], ["tiết kiệm", 1541, "#0B3A40", LT]], all = [];
	for (var i = 0; i < 3; i++) { var p = pillGrow(c, "A6 pill " + i, P6[i][0], 540, 1330 + i * 132, P6[i][1], { h: 108, size: 46, fill: P6[i][2], tcol: P6[i][3] }); for (var j = 0; j < p.all.length; j++) { span(p.all[j], P6[i][1] - 1, 1572); all.push(p.all[j]); } }
	qFade(all, 1564, 6); return qPlace(c, "A6 · sua dung cho (48,9–52,4)", 1468, 1572);
};
// ================= A7 · 1572–1646 · CTA nhắn tin → co thành chấm tròn (M12) =================
SC.a7 = function () {
	var c = qComp("A7_nhan-tin", null);
	var a = arollIn(c, "A7", 1572, 1646, { zx: 540, zy: 900, zoom: [[1572, 100, "x"], [1586, 104, "m"], [1646, 106, "h"]], box: [[1572, [1080, 1920], 0, [540, 960], "h"], [1638, [1080, 1920], 0, [540, 960], "a"], [1645, [220, 220], 110, [540, 930], "h"]] });
	var shd = bottomShade(c, 1572, 1646, { op: 66, top: 50 }); K(O_(shd), [[1636, 66, "a"], [1644, 0, "h"]]);
	var ch = icon(c, "chat", "icon_09_chat.png", 540, 1290, 210); icPop(ch, 1589, 1646);
	var p = pillGrow(c, "A7 pill nhan tin", "nhắn tin cho tụi mình", 540, 1500, 1592, { h: 112, size: 48 }); for (var i = 0; i < p.all.length; i++) span(p.all[i], 1591, 1646);
	var l = qT(c, "A7 chu thong tin", "để biết thêm thông tin", 540, 1618, 42, LT, "c"); wordIn(l, [1620, 1626, 1630, 1635, 1640]); span(l, 1618, 1646);
	qFade([ch.__img, p.bg, p.t, l], 1639, 4); return qPlace(c, "A7 · nhan tin (52,4–54,9)", 1572, 1646);
};
// ================= M12 · 1638–1675 · tối · chấm mint co về tâm → logo MagentX nở ra =================
SC.m12 = function () {
	var c = qComp("M12_logo", true), r = qRig(c, 1646, 1675, 103), n0 = c.numLayers;
	var dot = ellL(c, "cham mint", { w: 100, fill: MINT, px: 540, py: 930 }); span(dot, 1646, 1662); K(S_c(dot), [[1646, s3(220), "x"], [1654, s3(44), "h"], [1656, s3(44), "a"], [1660, s3(0), "h"]]);
	fx(dot, "ADBE Glo2", { "Glow Threshold": 30, "Glow Radius": 40, "Glow Intensity": 0.8, "Composite Original": 1 });
	var lx = findItem("logo alt1.png") || importFile("G:/Duc Viet/MagentX/MAGENTX LOGO/logo alt1.png", "0_ICON"); var lxl = add(c, lx, "logo MagentX"); sc(lxl, 1500 / lx.width * 100 * 0.5); pos(lxl, 540, 930); span(lxl, 1654, DUR);
	fx(lxl, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 40, "Glow Intensity": 0.4, "Composite Original": 1 });
	var ln = nul(c, "logo · no"); pos(ln, 540, 930); lxl.parent = ln; K(S_c(ln), [[1654, s3(70), "x"], [1666, s3(100), "h"]]); K(O_(lxl), [[1654, 0, "l"], [1657, 100, "h"]]); var lb = blur(lxl, 0); K(lb.property("Blurriness"), [[1654, 26, "x"], [1662, 0, "h"]]);
	var t = qT(c, "chu aimm", "ai media mastery", 540, 1120, 44, LT, "c"); wordIn(t, [1660, 1663, 1666]);
	qAttAll(c, r, n0); return qPlace(c, "M12 · logo (54,9–55,8)", 1638, 1675);
};

(function () {
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/2/SAAS/_AE/TRAM2_SAAS.aep"); if (!app.project.file || app.project.file.fsName != pf.fsName) app.open(pf);
		M = findItem("SAAS"); A_ = findItem("EL_draft480_A"); B_ = findItem("EL_hd1080_B");
		if (!M || !A_ || !B_) { log("ERROR thieu SAAS / EL_draft480_A / EL_hd1080_B"); done("s3"); return; }
		try { A_.mainSource.loop = 6; B_.mainSource.loop = 6; } catch (eL) { log("loop: " + eL.toString()); }
		log("A dur " + A_.duration + " · B dur " + B_.duration);
		for (var i = M.numLayers; i >= 1; i--) if (M.layer(i).comment == TAG) M.layer(i).remove();
		var order = ["m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8", "m9", "m10", "m11", "m12", "a3", "a4", "a5", "a6", "a7"], L = {};
		for (i = 0; i < order.length; i++) { try { L[order[i]] = SC[order[i]](); log("ok " + order[i]); } catch (e1) { log("ERROR " + order[i] + ": " + e1.toString() + " @line " + e1.line); } }
		// iris: M5 nở từ đồng xu M4, M10 nở từ vòng tối M9
		try { var i5 = qIris("iris M5 (matte)", 540, 856, [[562, s3(640), "x"], [584, s3(2600), "h"]]); span(i5, 562, 731); L.m5.setTrackMatte(i5, TrackMatteType.ALPHA); i5.enabled = false; } catch (e2) { log("iris M5: " + e2.toString()); }
		try { var i10 = qIris("iris M10 (matte)", 540, 760, [[1326, s3(535), "x"], [1350, s3(2600), "h"]]); span(i10, 1326, 1410); L.m10.setTrackMatte(i10, TrackMatteType.ALPHA); i10.enabled = false; } catch (e3) { log("iris M10: " + e3.toString()); }
		// che mối cắt: nhoè 2 frame theo hướng chuyển động
		var SEAM = [[252, 2, 18, null], [322, 2, 60, "h"], [392, 2, 18, null], [461, 2, 16, null], [562, 2, 14, null], [731, 2, 60, "v"], [812, 2, 18, null], [918, 2, 16, null], [1108, 2, 18, null], [1171, 2, 16, null], [1264, 2, 60, "h"], [1326, 2, 14, null], [1410, 2, 60, "v"], [1468, 2, 18, null], [1572, 2, 20, null], [1646, 2, 16, null]];
		for (i = 0; i < SEAM.length; i++) { try { qSeam(SEAM[i][0], SEAM[i][1], SEAM[i][2], SEAM[i][3]); } catch (e4) { log("seam " + SEAM[i][0] + ": " + e4.toString()); } }
		log("SAAS: " + M.numLayers + " layer");
		app.project.save();
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("s3");
})();
