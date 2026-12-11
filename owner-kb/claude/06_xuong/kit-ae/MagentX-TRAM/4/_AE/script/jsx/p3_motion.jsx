// TRAM 4 · PHASE 3 · MOTION (Việt duyệt styleframe lần 4: "ok duyệt làm motion đi, nhớ là làm clean giống hệt apple, không được để chuyển động chết,
// sử dụng match cut và mask transition làm chuyển cảnh").
// Dựng: 6 comp MG (P3M_MG1, P3M_THE, P3M_MG2, P3M_MG3, P3M_MG4, P3M_MG5) theo bố cục styleframe lần 4 + comp tổng P3_FULL (A-roll = P2_AROLL cắt khúc, có mask).
// Chuyển cảnh: A-roll ra → khung co theo mask bo góc vào đúng vật của cảnh sau (tăng tốc vào điểm cắt, mode "a"), vật đó đáp tiếp (mode "x");
//              A-roll vào → mask nở từ vật của cảnh trước ra full khung; trong MG: iris từ sticker, rect nở từ thẻ, vuốt ngang kiểu iOS, camera 3D lao tới.
// Thời gian: frame toàn cục @30 fps; trong comp MG: L(x) = PRE + x (x = frame tính từ đầu đoạn MG).
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
var FOLD = "7_MG P3 motion";
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/p3_sf_kit.jsx");
FOLD = "7_MG P3 motion";
var PRE = 14, POST = 14, PAT;   /* PRE 14: A-roll co trong 12 frame trước điểm cắt (Việt: "các transition t thấy chưa mượt lắm") */
PRO["ao"] = [0, 55, 3.2, 18];   /* A-roll ra: nhích sớm hơn "a" (ảnh hưởng 55 thay 80), vẫn tới điểm cắt ở ~3,2× vận tốc trung bình */
var SEG = { MG1: [129, 244], THE: [244, 316], MG2: [461, 671], MG3: [761, 839], MG4: [884, 1215], MG5: [1375, 1520] };
function L(x) { return PRE + x; }
function mgComp(name, seg) { return newComp(name, W, H, seg[1] - seg[0] + PRE + POST, FOLD); }
function subComp(name, parent) { return newComp(name, W, H, Math.round(parent.duration * FPS), FOLD); }
function addPattern(c) { var l = add(c, PAT, "pattern X MagentX (rat mo)"); pos(l, 540, 960); sc(l, 112); R_(l).setValue(-12); op(l, 4); expr(R_(l), "value + time * 0.6"); return l; }
// ---------- chuyển động ----------
function popK(l, f, s0) { return popS(l, f, s0 === undefined ? 85 : s0); }
function fadeK(ls, f, n) { for (var i = 0; i < ls.length; i++) if (ls[i]) K(O_(ls[i]), [[f, 0, "l"], [f + (n || 4), 100, "h"]]); }
function riseIn(l, f, dy, n) { var p = P_(l).value, p0 = p.slice(0); p0[1] += (dy === undefined ? 60 : dy); K(P_(l), [[f, p0, "g"], [f + (n || 12), p.slice(0), "h"]]); return l; }
function gPop(n, kids, f, s0, rot0) { K(S_c(n), [[f, s3(s0 === undefined ? 70 : s0), "g"], [f + 11, s3(100), "h"]]); if (rot0 !== undefined) { var r = R_(n).value; K(R_(n), [[f, rot0, "g"], [f + 12, r, "h"]]); } fadeK(kids, f, 3); return n; }
function floatE(l, amp, sp, ph) { expr(P_(l), "value + [0, Math.sin(time * " + (sp || 1.2) + " + " + (ph || 0) + ") * " + (amp || 5) + "]"); return l; }
function title(nm, s, x, y, al, col, size, font, T, sky, track) { var l = T4(nm, s, size, font, col, x, y, al, track === undefined ? (size > 100 ? -45 : -30) : track); if (sky) shT(l); anRise4(l, T); centerAnchor(l); live(l, size > 100 ? 0.8 : 0.6); return l; }
function stickerM(nm, s, x, y, fill, tcol, size, rot, o) {
	o = o || {}; var t = T4(nm + " chu", s, size || 40, o.font || FB, tcol || WH, 0, 0, "c", -25), r = rect(t), h = (size || 40) * 2.1, w = o.w || (r.w + h * 0.9);
	var b = shUI(rectL(C, nm + " nen", { w: w, h: h, r: o.r === undefined ? h / 2 : o.r, fill: fill, stroke: "#FFFFFF", sw: 9, px: x, py: y }));
	pos(t, x - (r.l + r.w / 2), y - (r.t + r.h / 2)); t.moveBefore(b); var n = grpR(nm, x, y, [b, t], rot); return { n: n, kids: [b, t] };
}
function stickerIn(st, f, rot0) { gPop(st.n, st.kids, f, 55, rot0); floatE(st.n, 4, 1.6, f % 7); return st; }
function trimPath(l, gname, f, n) { try { var g = l.property("ADBE Root Vectors Group").property(gname).property("ADBE Vectors Group"); var tr = g.property("ADBE Vector Filter - Trim") || g.addProperty("ADBE Vector Filter - Trim"); K(tr.property("ADBE Vector Trim End"), [[f, 0, "g"], [f + (n || 12), 100, "h"]]); } catch (e) { log("trim " + gname + ": " + e); } }
// rect nguồn (toạ độ comp) của 1 layer tại frame Lf: kích thước gốc w×h × scale hiện tại
function rectAt(l, w, h, r, Lf) { var p = P_(l).valueAtTime(F(Lf), false), s = S_c(l).valueAtTime(F(Lf), false); return { x: p[0], y: p[1], w: w * s[0] / 100, h: h * s[1] / 100, r: r * s[0] / 100 }; }
// matte chữ nhật bo góc (shape) cho mask transition: trả về layer; keyRect(l, f, rect, mode)
function matteRect(c, nm) { var m = rectL(c, nm, { w: 1080, h: 1920, r: 0, fill: "#FFFFFF", px: 540, py: 960 }); return m; }
function mR(m) { return m.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property("ADBE Vector Shape - Rect"); }
function keyRect(m, ks) { var sz = [], rd = [], ps = []; for (var i = 0; i < ks.length; i++) { var k = ks[i]; sz.push([k[0], [k[1].w, k[1].h], k[2]]); rd.push([k[0], k[1].r, k[2]]); ps.push([k[0], [k[1].x, k[1].y], k[2]]); }
	K(mR(m).property("ADBE Vector Rect Size"), sz); K(mR(m).property("ADBE Vector Rect Roundness"), rd); K(P_(m), ps); }
var FULL = { x: 540, y: 960, w: 1080, h: 1920, r: 0 };
function grow(rc, k) { return { x: rc.x, y: rc.y, w: rc.w * k, h: rc.h * k, r: rc.r * k }; }
// khớp nội dung A-roll vào rect đích: cắt vùng quanh mặt (cy) cùng tỉ lệ rect → scale s, vị trí P (anchor 540,960)
function fitA(rc, cy) { var cw = Math.min(1080, 1920 * rc.w / rc.h), s = rc.w / cw; cy = cy || 760; var ch = cw * rc.h / rc.w; cy = Math.max(ch / 2, Math.min(1920 - ch / 2, cy)); return { s: s * 100, P: [rc.x, rc.y - s * (cy - 960)] }; }
function glassWin(name, w, h, draw) {
	var M = 70, pc = newComp(name, w + 2 * M, h + 2 * M, 120, FOLD);
	inC(pc, function () {
		var body = rectL(C, "kinh", { w: w, h: h, r: 52, fill: "#FFFFFF", fillOp: 80, px: M + w / 2, py: M + h / 2 });
		fx(body, "ADBE Ramp", { "Start of Ramp": [M, M], "Start Color": hex("#FFFFFF"), "End of Ramp": [M + w, M + h], "End Color": hex("#E1EDF2") });
		shUI(body, 1.3); rectL(C, "vien", { w: w - 2, h: h - 2, r: 52, stroke: "#FFFFFF", sw: 2.5, strokeOp: 95, px: M + w / 2, py: M + h / 2 });
		draw(M, M, w, h);
	});
	return pc;
}
function dotL(nm, x, y, d, col) { return ellL(C, nm, { w: d, fill: col, px: x, py: y }); }   /* dot() của kit4 bị kitSaaS ghi đè (hoisting) → không trả về layer */
function clearK(p) { while (p.numKeys > 0) p.removeKey(1); }
function rePop(l, f, s0) { if (!l) return l; clearK(S_c(l)); clearK(O_(l)); return popS(l, f, s0 === undefined ? 40 : s0); }
function settle(l, f, k) { var s = S_c(l).value; K(S_c(l), [[f, [s[0] * k, s[1] * k, 100], "x"], [f + 9, s.slice(0), "h"]]); return l; }
// ---------- chi tiết nhỏ cho vui mắt (Việt: "thêm mấy chi tiết nhỏ nhỏ chuyển động nhìn cho vui mắt, đừng để chuyển động chết") ----------
// sao 4 cánh nhấp nháy (phóng – thu theo sin^3, xoay chậm), hiện từ frame f
function twinkle(nm, x, y, size, col, f, ph, sp) {
	var l = shp(C, nm), P = [[0, -1], [0.2, -0.2], [1, 0], [0.2, 0.2], [0, 1], [-0.2, 0.2], [-1, 0], [-0.2, -0.2]], v = [];
	for (var i = 0; i < P.length; i++) v.push([P[i][0] * size / 2, P[i][1] * size / 2]);
	addPath(l, v, { closed: true, fill: col, name: "sao" }); pos(l, x, y);
	expr(S_c(l), "var t = Math.max(0, time - " + F(f) + "); var s = Math.max(0, Math.sin(t * " + (sp || 3.2) + " + " + (ph || 0) + ")); s = Math.pow(s, 2) * Math.min(1, t * 4); [value[0] * s, value[1] * s]");
	expr(R_(l), "value + time * 50"); fx(l, "ADBE Glo2", { "Glow Threshold": 30, "Glow Radius": 12, "Glow Intensity": 0.8, "Composite Original": 1 }); return l;
}
// tim nhỏ bay lên rồi tan (lặp), hiện từ frame f
function heartFloat(nm, x, y, k, f, ph) {
	var l = heartPath(nm, x, y, k, RD);
	expr(P_(l), "var t = Math.max(0, time - " + F(f) + ") + " + (ph || 0) + "; var c = (t % 1.8) / 1.8; value + [Math.sin(t * 3) * 10, -c * 180]");
	expr(O_(l), "var t = time - " + F(f) + "; var c = ((Math.max(0, t) + " + (ph || 0) + ") % 1.8) / 1.8; t < 0 ? 0 : 100 * Math.min(1, c * 6) * (1 - c);");
	expr(S_c(l), "var t = Math.max(0, time - " + F(f) + ") + " + (ph || 0) + "; var c = (t % 1.8) / 1.8; var s = 0.6 + 0.5 * c; [value[0] * s, value[1] * s]"); return l;
}
// con trỏ bấm vào dòng model trong bảng Higgsfield (đi tới – bấm – gợn vòng mint – trôi ra)
function clickRow(f) { var cur = cursorS(C, "con tro"); pos(cur, 1010, 930); cursorGo(C, cur, [[f, [1010, 930], "g"], [f + 12, [935, 660]], [f + 34, [880, 780], "h"]], [f + 14]); K(O_(cur), [[f, 0, "l"], [f + 4, 100, "h"], [f + 40, 100, "l"], [f + 48, 0, "h"]]); return cur; }
// pixelate (DNA ref Facebook "Flow": thẻ vỡ ô pixel lớn sáng xanh lơ rồi nét dần trái → phải)
function pixOut(l, T) { var e = fx(l, "ADBE Mosaic", { "Horizontal Blocks": 540, "Vertical Blocks": 960, "Sharp Colors": 1 }); var M = l.property("ADBE Effect Parade").property("ADBE Mosaic");
	K(M.property("Horizontal Blocks"), [[T - 8, 540, "a"], [T, 14, "h"]]); K(M.property("Vertical Blocks"), [[T - 8, 960, "a"], [T, 25, "h"]]); }
function pixIn(clean, pix, T) {
	fx(pix, "ADBE Mosaic", { "Horizontal Blocks": 14, "Vertical Blocks": 25, "Sharp Colors": 1 }); var M = pix.property("ADBE Effect Parade").property("ADBE Mosaic");
	K(M.property("Horizontal Blocks"), [[T, 14, "x"], [T + 12, 90, "h"]]); K(M.property("Vertical Blocks"), [[T, 25, "x"], [T + 12, 160, "h"]]);
	fx(pix, "ADBE Tint", { "Map Black To": hex("#0B5566"), "Map White To": hex("#BFF6FF"), "Amount to Tint": 65 }); K(pix.property("ADBE Effect Parade").property("ADBE Tint").property("Amount to Tint"), [[T, 65, "l"], [T + 12, 0, "h"]]);   /* nền trắng ngà → ô pixel phải xanh lơ rõ như ref */
	fx(clean, "ADBE Linear Wipe", { "Transition Completion": 100, "Wipe Angle": 270, "Feather": 260 }); K(clean.property("ADBE Effect Parade").property("ADBE Linear Wipe").property("Transition Completion"), [[T + 1, 100, "x"], [T + 13, 0, "h"]]);
}

var A, B, G, T2, T4i, LOGO, HIEU, SHEET, SRC = {};
// ======================= MG1 · 4,30–8,13 s · "model chỉ là phần nhỏ, phần lớn nằm ở chỗ ít ai để ý" =======================
function buildMG1() {
	var c = C = mgComp("P3M_MG1", SEG.MG1); bgIvory(c); addPattern(c);
	var big = T4("tieu de to", "phần nhỏ", 170, FX, INK, 0, 430, "l", -50), rb = rect(big);
	var tmp = T4("_do", "nhỏ", 170, FX, INK, 0, 430, "l", -50), rn0 = rect(tmp); tmp.remove();
	var nX = rb.w - rn0.w, sm = T4("tieu de nho", "model chỉ là", 66, FS, GR, 0, 0, "l"), rs = rect(sm);
	var Lx = Math.min(0, nX), Rx = Math.max(rb.w, nX + rs.w), off = 540 - (Lx + Rx) / 2;
	pos(big, off - rb.l, 430); pos(sm, off + nX - rs.l, 430 + 16 - rs.t); shT(sm);
	anRise4(sm, [L(5), L(13), L(20)]); anRise4(big, [L(27), L(31)]); centerAnchor(big); centerAnchor(sm); live(big, 0.8); live(sm, 0.6);
	var wd = card("widget toi", 900, 640, 60, 540, 1100, DK, { stroke: "#FFFFFF", sop: 8 });
	var dn = shp(C, "donut"); addEll(dn, { w: 330, stroke: GR, sw: 46, name: "model" }); addEll(dn, { w: 330, stroke: "#2A3B3B", sw: 46, name: "nen" });
	var tr = dn.property("ADBE Root Vectors Group").property("model").property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim"); tr.moveTo(2);
	K(dn.property("ADBE Root Vectors Group").property("model").property("ADBE Vectors Group").property("ADBE Vector Filter - Trim").property("ADBE Vector Trim End"), [[L(27), 0, "g"], [L(40), 14, "h"]]);
	var trn = dn.property("ADBE Root Vectors Group").property("nen").property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim"); K(trn.property("ADBE Vector Trim End"), [[L(2), 0, "g"], [L(20), 100, "h"]]);
	pos(dn, 330, 1100); expr(R_(dn), "value + time * 6"); fx(dn, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 22, "Glow Intensity": 0.6, "Composite Original": 1 });
	var q = T4("trong donut", "?", 120, FX, "#5E7270", 330, 1142, "c", 0); centerAnchor(q); popK(q, L(69), 60); live(q, 2);
	var r1 = [dotL("cham model", 590, 1000, 24, GR), uiT("nhan model", "model", 44, FS, WH, 620, 1015), uiT("nhan model phu", "phần nhỏ", 32, FM, "#8FA3A0", 620, 1062)];
	var r2 = [dotL("cham an", 590, 1160, 24, "#4A5C5B"), uiT("nhan an", "phần lớn", 44, FS, WH, 620, 1175), uiT("nhan an phu", "nằm ở chỗ khác", 32, FM, "#8FA3A0", 620, 1222)];
	for (var i = 0; i < 3; i++) { riseIn(r1[i], L(8 + i * 2), 24, 12); fadeK([r1[i]], L(8 + i * 2)); riseIn(r2[i], L(52 + i * 3), 24, 12); fadeK([r2[i]], L(52 + i * 3)); }
	var st = stickerM("st it ai", "ít ai để ý", 760, 1422, RD, WH, 40, -6); stickerIn(st, L(91), -16);
	var dr = ellL(C, "vong cham xoay", { w: 412, stroke: "#46605E", sw: 5, cap: 1, dash: [1, 17], px: 330, py: 1100 }); expr(R_(dr), "value - time * 22"); fadeK([dr], L(4), 12);
	var tw = [twinkle("sao 1", 880, 300, 36, GR, L(31), 0), twinkle("sao 2", 200, 560, 22, GR, L(36), 1.7), twinkle("sao 3", 960, 900, 26, WH, L(20), 0.8)];
	// widget = đích của A-roll (đáp tiếp 106 → 100), rồi cuối đoạn bay lên hoá thẻ Trâm (match cut sang P3M_THE)
	K(S_c(wd), [[L(0), s3(106), "x"], [L(9), s3(100), "e"], [L(107), s3(100), "a"], [L(115), [88.9, 90.6, 100], "h"]]);
	K(P_(wd), [[L(0), [540, 1100], "l"], [L(107), [540, 1100], "a"], [L(115), [540, 930], "h"]]);
	var inner = [dn, q, dr].concat(r1).concat(r2).concat(st.kids).concat(tw);
	for (i = 0; i < inner.length; i++) { var ok = O_(inner[i]); var v = ok.numKeys ? ok.keyValue(ok.numKeys) : 100; ok.setValueAtTime(F(L(103)), v); ok.setValueAtTime(F(L(109)), 0); }
	outUp([big, sm], L(105), 6);
	mblurAll(c); return c;
}
// ======================= THẺ TRÂM · 8,13–10,53 s · "và hello, mình là Trâm đến từ MagentX" =======================
function buildTHE() {
	var c = C = mgComp("P3M_THE", SEG.THE); bgSky(c, T2, 2);
	var gl = add(C, G, "Tram (the)"); gl.startTime = -F(SEG.THE[0] - PRE);
	var mt = rectL(C, "matte the", { w: 742, h: 538, r: 52, fill: "#FFFFFF", px: 539.5, py: 847.5 }); gl.setTrackMatte(mt, TrackMatteType.ALPHA); mt.enabled = false;
	var dk = rectL(C, "toi (tu widget)", { w: 742, h: 538, r: 52, fill: DK, px: 539.5, py: 847.5 }); K(O_(dk), [[L(1), 100, "l"], [L(6), 0, "h"]]);
	var bd = shUI(rectL(C, "vien the", { w: 742, h: 538, r: 52, stroke: "#FFFFFF", sw: 9, px: 539.5, py: 847.5 }), 1.3);
	var cardN = nul(C, "the · cum"); pos(cardN, 539.5, 847.5); gl.parent = cardN; mt.parent = cardN; dk.parent = cardN; bd.parent = cardN;
	K(S_c(cardN), [[L(0), s3(107.8), "x"], [L(9), s3(100), "h"]]); K(P_(cardN), [[L(0), [540, 930], "x"], [L(9), [539.5, 847.5], "h"]]);
	expr(S_c(cardN), "var k = 1 + 0.008 * Math.max(0, time - " + F(L(9)) + "); [value[0] * k, value[1] * k, value[2]]");
	K(O_(bd), [[L(0), 0, "l"], [L(4), 100, "h"]]);
	var lb = shUI(rectL(C, "st logo nen", { w: 430, h: 132, r: 66, fill: "#FFFFFF", stroke: "#FFFFFF", sw: 9, px: 790, py: 1112 }));
	var lgm = logoL("st logo", "Logo-57_trim.png", 790, 1112, 350, 0), lg = grpR("st logo MagentX", 790, 1112, [lb, lgm], -6); gPop(lg, [lb, lgm], L(52), 55, -16); floatE(lg, 4, 1.4, 1);
	var bub = shp(C, "st hello nen"); addRect(bub, { w: 270, h: 116, r: 58, fill: GR, stroke: "#FFFFFF", sw: 9, name: "bong" }); addPath(bub, [[-60, 50], [-96, 92], [-24, 56]], { closed: true, fill: GR, stroke: "#FFFFFF", sw: 9, join: 1, name: "duoi" });
	addPath(bub, [[-64, 40], [-96, 92], [-20, 46]], { closed: true, fill: GR, name: "duoi phu" }); try { bub.property("ADBE Root Vectors Group").property("duoi phu").moveTo(1); } catch (eM) { }
	pos(bub, 270, 560); shUI(bub); var bt = T4("st hello chu", "hello!", 56, FX, INK, 0, 0, "c", -20), rbt = rect(bt); pos(bt, 270 - (rbt.l + rbt.w / 2), 560 - (rbt.t + rbt.h / 2));
	var hn = grpR("st hello", 270, 560, [bub, bt], -10); gPop(hn, [bub, bt], L(6), 40, 4); floatE(hn, 5, 1.7, 0);
	var ml = uiT("minh la", "mình là", 64, FS, INK, 164, 1222); anRise4(ml, [L(23), L(27)]); centerAnchor(ml); live(ml, 0.6);
	var ten = T4("ten Tram", "Trâm", 230, FX, INK, 0, 0, "l", -45), rt = rect(ten), bw = rt.w + 120, bh = rt.h + 80, bx = 150 + bw / 2, by = 1390;
	var hb = shUI(rectL(C, "nen ten Tram", { w: bw, h: bh, r: 46, fill: GR, stroke: "#FFFFFF", sw: 10, px: bx, py: by }), 1.3);
	pos(ten, bx - (rt.l + rt.w / 2), by - (rt.t + rt.h / 2)); ten.moveBefore(hb); var tn = grpR("ten Tram sticker", bx, by, [hb, ten], -4); gPop(tn, [hb, ten], L(32), 60, -12); floatE(tn, 4, 1.1, 2);
	var sp = icon3("st sparkle", "icon_10_sparkle.png", 905, 610, 150, 14), spN = grp("st sparkle", 905, 610, [sp]); popK(spN, L(10), 40); expr(R_(sp), "value + Math.sin(time * 1.5) * 8"); floatE(spN, 6, 1.3, 3);   /* pop trên null: icon có scale gốc ≠ 100 */
	var ht = heartPath("st tim", bx + bw / 2 - 10, by - bh / 2 + 6, 2.3, RD); popK(ht, L(37), 30); expr(S_c(ht), "var k = 1 + 0.06 * Math.max(0, Math.sin(time * 6)); [value[0] * k, value[1] * k, value[2]]");
	heartFloat("tim bay 1", bx + bw / 2 - 30, by - bh / 2 - 10, 1.0, L(40), 0); heartFloat("tim bay 2", bx + bw / 2 + 10, by - bh / 2 - 20, 0.8, L(40), 0.9);
	twinkle("sao the 1", 170, 470, 30, WH, L(8), 0.4); twinkle("sao the 2", 975, 1010, 34, GR, L(20), 1.9); twinkle("sao the 3", 420, 1180, 20, WH, L(30), 2.6);
	SRC.the = { l: cardN, w: 742, h: 538, r: 52, k: 1 + 0.008 * (SEG.THE[1] - SEG.THE[0] - 9) / 30 };   /* valueAtTime không tính expression "sống" → nhân tay */
	mblurAll(c); return c;
}
// ======================= MG2 · 15,37–22,37 s · 3 cảnh con: polaroid → (iris) character sheet → (thẻ nở) app tối =======================
function buildMG2() {
	var c = mgComp("P3M_MG2", SEG.MG2), i;
	// --- S3 · "ảnh input mờ thì video chất lượng kém"
	var s3c = C = subComp("P3M_MG2 · S3 polaroid", c); bgIvory(C); addPattern(C);
	var t1 = title("tieu de nho", "ảnh input mờ", 540, 330, "c", INK, 64, FS, [L(0), L(4), L(9)]);
	var t2 = title("tieu de to", "video kém", 540, 470, "c", RD, 140, FX, [L(23), L(40)]);
	var P1a = card("polaroid 1", 430, 530, 14, 340, 960, "#FFFFFF"); var P1b = vclip("m3 polaroid 1 anh", B, 386, 400, 6, 340, 912, 1.2 - F(L(0)), { zoom: 1.6, dy: 230 });   /* clip AI chỉ 6 s → t0 tính từ lúc xuất hiện */ var P1c = uiT("polaroid 1 chu", "ảnh input", 38, FS, GREY, 340, 1180, "c");
	var bl = blur(P1b, 0); K(bl.property("Blurriness"), [[L(9), 0, "g"], [L(22), 16, "h"]]);
	var pg1 = grpR("polaroid input", 340, 960, [P1a, P1b, P1c], 0);
	K(R_(pg1), [[L(0), 0, "x"], [L(12), -7, "h"]]); K(S_c(pg1), [[L(0), s3(106), "x"], [L(10), s3(100), "h"]]); fadeK([P1a, P1c], L(0), 4); floatE(pg1, 5, 1.0, 0); live(pg1, 0.8);
	var P2a = card("polaroid 2", 430, 530, 14, 735, 1330, "#FFFFFF"); var P2b = vclip("m3 polaroid 2 anh", A, 386, 400, 6, 735, 1282, 2.0 - F(L(23)), { mosaic: 16, zoom: 1.5, dy: 240 }); var P2c = uiT("polaroid 2 chu", "video", 38, FS, GREY, 735, 1550, "c");
	var pg2 = grpR("polaroid video", 735, 1330, [P2a, P2b, P2c], 6); K(P_(pg2), [[L(23), [1080, 1260], "g"], [L(37), [735, 1330], "h"]]); K(R_(pg2), [[L(23), 18, "g"], [L(37), 6, "h"]]); fadeK([P2a, P2b, P2c], L(23), 4); floatE(pg2, 5, 1.1, 2);
	var ar = shp(C, "mui ten cong"); addPath(ar, [[0, 0], [150, 120]], { closed: false, tin: [[0, 0], [-10, -90]], tout: [[90, -20], [0, 0]], stroke: INK, sw: 7, cap: 1, dash: [16, 12], name: "than" }); addPath(ar, [[132, 92], [152, 122], [118, 122]], { closed: false, stroke: INK, sw: 7, cap: 1, join: 1, name: "dau" }); pos(ar, 470, 1180);
	trimPath(ar, "than", L(18), 12); trimPath(ar, "dau", L(28), 6);
	twinkle("sao kem", 1000, 1020, 32, RD, L(42), 0.5); twinkle("sao anh", 150, 760, 24, GR, L(6), 1.4);
	var kc = ellL(C, "st kem nen", { w: 160, fill: RD, stroke: "#FFFFFF", sw: 9, px: 905, py: 1120 }); shUI(kc); var kt = T4("st kem chu", "kém", 54, FX, WH, 0, 0, "c", -20), rk = rect(kt); pos(kt, 905 - (rk.l + rk.w / 2), 1120 - (rk.t + rk.h / 2));
	var kn = grpR("st kem", 905, 1120, [kc, kt], 12); gPop(kn, [kc, kt], L(40), 40, -10); K(S_c(kn), [[L(47), s3(100), "a"], [L(53), s3(118), "h"]]);
	mblurAll(C);
	// --- S4 · "thiếu character sheet thì mỗi cảnh một khuôn mặt" (iris mở từ sticker "kém")
	var s4c = C = subComp("P3M_MG2 · S4 character sheet", c); bgSky(C, T4i, 3);
	title("tieu de nho", "thiếu character sheet", 90, 290, "l", WH, 60, FS, [L(54), L(59), L(67)], true);
	title("tieu de to", "mỗi cảnh 1 mặt", 84, 420, "l", RD, 120, FX, [L(86), L(96), L(103), L(112)], true);
	var shc = card("the sheet", 940, 600, 44, 540, 820, "#FFFFFF", { sop: 0 }), shlb = uiT("nhan sheet", "character sheet", 34, FB, INK, 100, 572);
	var shm = rectL(C, "matte sheet", { w: 880, h: 497, r: 22, fill: "#FFFFFF", px: 540, py: 852 }); var shl = add(C, SHEET, "character sheet Tram (that)"); sc(shl, 880 / SHEET.width * 100); pos(shl, 540, 852); shl.moveAfter(shm); shl.setTrackMatte(shm, TrackMatteType.ALPHA); shm.enabled = false;
	var shN = nul(C, "the sheet · cum"); pos(shN, 540, 820); shc.parent = shN; shlb.parent = shN; shm.parent = shN; shl.parent = shN;
	K(P_(shN), [[L(56), [540, 900], "g"], [L(70), [540, 820], "h"]]); fadeK([shc, shlb, shl], L(56), 5); floatE(shN, 4, 0.9, 1); live(shN, 0.5);
	var sth = stickerM("st thieu", "thiếu", 920, 540, RD, WH, 40, 10); stickerIn(sth, L(67), -8);
	var SHOT = [[B, 0.5, 1.9, 233, 0], [A, 3.8, 1.3, 60, 12], [A, 2.5, 2.0, 300, -10]], faces = [];
	for (i = 0; i < 3; i++) { var ff = [L(88), L(97), L(104)][i], cx4 = 190 + i * 350, fb = shUI(rectL(C, "nen trang " + i, { w: 310, h: 450, r: 34, fill: "#FFFFFF", px: cx4, py: 1420 }), 1.3), fc = vclip("m3 canh clip " + i, SHOT[i][0], 290, 430, 24, cx4, 1420, SHOT[i][1] - F(ff), { zoom: SHOT[i][2], dy: SHOT[i][3], hue: SHOT[i][4] });
		var fn = grp("canh " + i, cx4, 1420, [fb, fc]); K(P_(fn), [[ff, [cx4, 1500], "g"], [ff + 12, [cx4, 1420], "h"]]); K(S_c(fn), [[ff, s3(90), "g"], [ff + 12, s3(100), "h"]]); fadeK([fb, fc], ff, 4); floatE(fn, 4, 1.2, i * 2); faces.push(fn); }
	stickerIn(stickerM("st khac 1", "≠", 365, 1420, RD, WH, 40, -8, { w: 88, r: 44 }), L(107), -20); stickerIn(stickerM("st khac 2", "≠", 715, 1420, RD, WH, 40, 8, { w: 88, r: 44 }), L(112), 20);
	K(S_c(faces[1]), [[L(117), s3(100), "a"], [L(123), s3(104), "h"]]);
	twinkle("sao sheet 1", 120, 1080, 28, WH, L(70), 0.3); twinkle("sao sheet 2", 990, 1170, 24, GR, L(90), 1.1);
	mblurAll(C);
	// --- S5 · "hai video này cùng một model, chỉ khác ảnh input thôi" (nở từ thẻ mặt giữa)
	var s5c = C = subComp("P3M_MG2 · S5 app toi", c); bgIvory(C); addPattern(C);
	title("tieu de nho", "cùng một model", 540, 330, "c", INK, 64, FS, [L(140), L(149), L(156)]);
	title("tieu de to", "khác ảnh input", 540, 466, "c", GRD, 124, FX, [L(174), L(180), L(186)]);
	var app = card("app toi", 960, 1060, 48, 540, 1180, "#121516", { stroke: "#FFFFFF", sop: 7 }); riseIn(app, L(123), 50, 14); live(app, 0.4);
	var ch = chipAt("chip model", "Seedance 2.5", 110, 742, "#23292B", WH, 32); var chN = grp("chip model", P_(ch.bg).value[0], 742, [ch.bg, ch.t]); gPop(chN, [ch.bg, ch.t], L(156), 70);
	var cm = uiT("cung model", "cùng model", 32, FM, "#8FA3A0", 970, 754, "r"); fadeK([cm], L(158), 6);
	var V2 = [[302, B, 1.0, false, "input nét", "v", 0], [778, A, 1.4, true, "input mờ", "x", 14]], tiles = [];
	for (i = 0; i < 2; i++) {
		var fT = i ? L(131) : L(113);   /* ô 0 = vật bàn giao từ thẻ mặt giữa → phải hiện sẵn trước lúc mask nở (L123) */
		var tl = vclip("m3 o ket qua " + i, V2[i][1], 430, 600, 24, V2[i][0], 1110, V2[i][2] - F(fT), { mosaic: V2[i][3] ? 18 : 0, zoom: 1.3, dy: 120 }); popK(tl, fT, 88); live(tl, 0.8); tiles.push(tl);
		var tk = tick("dau " + i, V2[i][0] + 182, 838, V2[i][5], 60); rePop(tk, L(i ? 194 : 186), 40);
		var th = vclip("m3 anh input " + i, B, 76, 76, 14, V2[i][0] - 160, 1494, 1.2 - F(L(i ? 186 : 180)), { blur: V2[i][6], zoom: 2, dy: 60 }); popK(th, L(i ? 186 : 180), 60);
		var tt = uiT("chu input " + i, V2[i][4], 34, FS, WH, V2[i][0] - 106, 1506); fadeK([tt], L(i ? 188 : 182), 5); riseIn(tt, L(i ? 188 : 182), 14, 10);
	}
	K(S_c(tiles[0]), [[L(204), S_c(tiles[0]).valueAtTime(F(L(204)), true), "a"], [L(210), [103, 103, 100], "h"]]);
	sweepS(tiles[0], L(186), L(200), -120, 560, 300);   /* vệt sáng quét qua ô "input nét" đúng lúc nói "ảnh input" */
	twinkle("sao app 1", 940, 410, 30, GR, L(186), 0.6); twinkle("sao app 2", 120, 1630, 22, WH, L(150), 1.8);
	mblurAll(C);
	// --- ghép 3 cảnh con trong MG2: S3 dưới · S4 iris từ sticker "kém" · S5 nở từ thẻ mặt giữa
	C = c;
	var l3 = add(c, s3c, "S3 polaroid"); span(l3, 0, L(64));
	var l4 = add(c, s4c, "S4 character sheet"); span(l4, L(53), L(135));
	var iris = ellL(c, "matte iris (tu sticker kem)", { w: 100, fill: "#FFFFFF", px: 905, py: 1120 }); span(iris, L(53), L(135));
	K(S_c(iris), [[L(53), s3(189), "x"], [L(65), s3(3000), "h"]]); l4.setTrackMatte(iris, TrackMatteType.ALPHA); iris.enabled = false;
	var l5 = add(c, s5c, "S5 app toi"); span(l5, L(123), Math.round(c.duration * FPS));
	var mr5 = matteRect(c, "matte S5 (tu the mat giua)"); span(mr5, L(123), Math.round(c.duration * FPS));
	keyRect(mr5, [[L(123), { x: 540, y: 1420, w: 322, h: 468, r: 35 }, "x"], [L(135), FULL, "h"]]); l5.setTrackMatte(mr5, TrackMatteType.ALPHA); mr5.enabled = false;
	// match cut: thẻ mặt giữa = ô video "input nét" của cảnh sau (thu 72 %, đặt trùng thẻ) rồi cả cảnh lùi về 100 % cùng lúc mask nở → không lộ khối tối
	var k5 = 310 / 430; K(S_c(l5), [[L(123), s3(k5 * 100 * 1.04), "x"], [L(135), s3(100), "h"]]); K(P_(l5), [[L(123), [540 - k5 * 1.04 * (302 - 540), 1420 - k5 * 1.04 * (1110 - 960)], "x"], [L(135), [540, 960], "h"]]);
	c.motionBlur = true; c.shutterAngle = 160; c.shutterPhase = -80; l3.motionBlur = l4.motionBlur = l5.motionBlur = true;
	SRC.mg2 = { l: tiles[0], w: 430, h: 600, r: 24, k: 1 + 0.008 * L(SEG.MG2[1] - SEG.MG2[0]) / 30 };
	return c;
}
// ======================= MG3 · 25,37–27,97 s · cửa sổ kính phẳng nhiều độ sâu, camera 3D lùi ra từ cửa sổ Omni (đích A-roll) rồi lao tới (match cut sang A-roll) =======================
function buildMG3() {
	var c = C = mgComp("P3M_MG3", SEG.MG3); bgSky(c, T2, 6);
	var WN = [["Seedance 2.5", "giữ mặt ổn định", 0], ["Omni Flash 1.2", "thoại tiếng Việt", 2], ["Kling 4.0", "chuyển động mạnh", 1]], wins = [], k;
	for (k = 0; k < 3; k++) (function (j) { wins.push(glassWin("m3 cua so " + j, 560, 340, function (x0, y0) {
		rectL(C, "o icon", { w: 88, h: 88, r: 24, fill: "#16181B", px: x0 + 84, py: y0 + 84 }); modelGlyph(WN[j][2], x0 + 84, y0 + 84, 1.35);
		T4("ten", WN[j][0], 64, FX, INK, x0 + 40, y0 + 232, "l", -45); uiT("the manh", WN[j][1], 32, FM, GREY, x0 + 42, y0 + 288); dot("cham", x0 + 500, y0 + 64, 18, GR); })); })(k);
	var crownW = glassWin("m3 cua so vuong mien", 220, 220, function (x0, y0) {
		var cw = shp(C, "mien"); addPath(cw, [[-66, 33], [-66, -28], [-33, 3], [0, -44], [33, 3], [66, -28], [66, 33]], { closed: true, fill: INK, stroke: INK, sw: 5, join: 1, name: "mien" }); pos(cw, x0 + 110, y0 + 118);
		var st = shp(C, "gach do"); addPath(st, [[-80, -58], [80, 58]], { closed: false, stroke: RD, sw: 13, cap: 1, name: "g" }); pos(st, x0 + 110, y0 + 110); trimPath(st, "g", L(63), 8);
	});
	C = c;
	var cam = cam3(C, 2000, [705, 1300, -1244], [705, 1300, 0]), co = cam.property("ADBE Camera Options Group");
	co.property("ADBE Camera Depth of Field").setValue(1); co.property("ADBE Camera Aperture").setValue(500); co.property("ADBE Camera Blur Level").setValue(100);
	K(CP(cam, "pos"), [[L(0), [705, 1300, -1244], "x"], [L(40), [560, 1015, -1985], "e"], [L(70), [660, 1040, -1880], "a"], [L(78), [600, 1120, -1150], "h"]]);
	K(CP(cam, "poi"), [[L(0), [705, 1300, 0], "x"], [L(40), [545, 1180, 0], "e"], [L(70), [535, 1195, 0], "a"], [L(78), [560, 1210, 0], "h"]]);
	var PL = [[289, 936, 450, 12], [705, 1300, 0, 0], [417, 1572, -380, 10]];
	for (k = 0; k < 3; k++) { var wl = add(C, wins[k], "cua so " + WN[k][0]); set3D(wl, PL[k][0], PL[k][1], PL[k][2], 0, PL[k][3]); expr(P_(wl), "value + [0, Math.sin(time * 1.1 + " + k * 2 + ") * 8, 0]"); if (k != 1) fadeK([wl], L(6 + k * 4), 10); }
	var cr = add(C, crownW, "cua so vuong mien"); set3D(cr, 825, 951, -300, 0, -14); expr(P_(cr), "value + [0, Math.sin(time * 1.3 + 5) * 10, 0]"); fadeK([cr], L(14), 10);
	expr(co.property("ADBE Camera Focus Distance"), 'function d(n) { return length(thisComp.layer(n).transform.position, transform.position); }\n' +
		'var a = d("cua so Seedance 2.5"), b = d("cua so Omni Flash 1.2"), k = d("cua so Kling 4.0"), f = time * 30;\n' +
		'f < ' + L(36) + ' ? b : (f < ' + L(56) + ' ? ease(f, ' + L(36) + ', ' + L(46) + ', b, a) : ease(f, ' + L(56) + ', ' + L(66) + ', a, k));');
	// bụi sáng 3D nhiều độ sâu (nhoè theo DOF → bokeh), trôi lên chậm
	for (k = 0; k < 14; k++) { var zz = [-700, -420, -160, 200, 520, 820, 1100][k % 7], du = ellL(C, "bui sang " + k, { w: 7 + (k % 4) * 3, fill: "#FFFFFF" }); set3D(du, 0, 0, zz);
		expr(P_(du), "seedRandom(" + (k + 11) + ", true); var p = [random(150, 980), random(560, 1820)]; [p[0] + 22 * Math.sin(time * 0.7 + " + k + "), p[1] - time * " + (16 + (k % 4) * 7) + ", " + zz + "]"); op(du, 45 + (k % 3) * 10); }
	title("tieu de nho", "không có model nào", 540, 300, "c", WH, 64, FS, [L(27), L(35), L(41), L(47)], true);
	title("tieu de to", "xịn nhất", 540, 470, "c", RD, 170, FX, [L(57), L(63)], true, -50);
	mblurAll(c); return c;
}
// ======================= MG4 · 29,47–40,50 s · Seedance (sáng) → (dòng model nở) Omni (tối) → (vuốt ngang) Kling (mây) =======================
function mg4Scene(c, m, name) {
	// clip mẫu: [item, t0, …, zoom, dy, glyph, stretch %] — slow-mo để cả đoạn chỉ thấy phần có mặt (B 0–3 s trung cảnh, A 3,5–6 s cận mặt)
	var D = [["Seedance 2.5", ["1080p", "4–30 s"], ["giữ mặt tốt qua nhiều cảnh", "gen được tới 30 giây"], B, 0.2, "sang", "phai", 1.5, 186, 0, 200],
		["Gemini Omni Flash 1.2", ["4K", "3–15 s"], ["thoại tiếng Việt cực tốt", "nghe rất là thật"], A, 3.6, "toi", "trai", 1.0, 0, 2, 160],
		["Kling 4.0", ["1080p", "3–30 s"], ["chuyển động mạnh", "hợp test nhiều bản"], A, 0.3, "may", "trai", 2.0, 372, 1, 200]][m];
	var FA = [L(0), L(113), L(205)][m];   /* frame clip mẫu bắt đầu hiện → t0 tính từ đó (clip AI chỉ 6 s) */
	// mốc lời (frame đoạn): tên, chip, gạch 1, gạch 2, phụ
	var TM = [[[0, 9], 12, 30, 77, 84], [[109, 109, 112, 121], 126, 149, 191, 149], [[225, 231], 232, 242, 294, 265]][m], i;
	var sc0 = C = subComp(name, c); bgIvory(C); addPattern(C);
	blob("quang bang", 540, 560, 860, 360, GR, 14, 120);
	var hp = add(C, hfSingle(D[9], "P3M " + m, Math.round(c.duration * FPS)), "bang chon model (ve lai, 1 model)"); pos(hp, 540, 560); sc(hp, 115); shUI(hp, 1.4); floatE(hp, 3, 0.9, m);
	var f0 = L(TM[0][0]);
	if (m == 0) { K(P_(hp), [[L(2), [540, 500], "g"], [L(15), [540, 560], "h"]]); fadeK([hp], L(2), 5); }
	var dark = D[5] == "toi", tc = dark ? WH : INK, clipX = D[6] == "phai" ? 800 : 280, txX = D[6] == "phai" ? 130 : (D[5] == "may" ? 495 : 480), cardL = [];
	if (D[5] == "may") { var sk = add(C, T4i, "the may · troi"); sk.audioEnabled = false; sc(sk, 70); pos(sk, 540, 1250); sk.startTime = -5; var skm = rectL(C, "the may matte", { w: 960, h: 740, r: 52, fill: "#FFFFFF", px: 540, py: 1250 }); sk.setTrackMatte(skm, TrackMatteType.ALPHA); skm.enabled = false;
		var skb = shUI(rectL(C, "the may bong", { w: 960, h: 740, r: 52, fill: "#9EC3E6", px: 540, py: 1250 })); skb.moveAfter(sk); var g = gcard("the may kinh", 540, 620, 40, 722, 1250); cardL = [sk, skm, skb, g[0], g[1]]; }
	else cardL = [card("the model", 960, 740, 52, 540, 1250, dark ? DK : "#FFFFFF", { stroke: dark ? "#FFFFFF" : "#07211F", sop: dark ? 8 : 9 })];
	var cN = nul(C, "the model · cum"); pos(cN, 540, 1250); for (i = 0; i < cardL.length; i++) cardL[i].parent = cN;
	if (m != 2) { K(P_(cN), [[f0, [540, 1320], "g"], [f0 + 13, [540, 1250], "h"]]); fadeK(cardL.slice(0, 1).concat(cardL.length > 1 ? [] : []), f0, 5); }
	live(cN, 0.4);
	var vv = vcardS(C, "m3 clip mau " + m, D[3], 340, 620, 30, { zoom: D[7], dy: D[8] }); vv.clip.stretch = D[10]; vv.clip.startTime = F(FA) - D[4] * D[10] / 100;
	var clip = add(C, vv.comp, "m3 clip mau " + m + " · clip"); pos(clip, clipX, 1250); live(clip, 0.3);
	if (m == 0) settle(clip, L(0), 1.06); else if (m == 1) popK(clip, f0 + 4, 90);   /* S9 trượt vào cả trang → clip có sẵn */
	var lb = uiT("nhan clip " + m, "clip mẫu (thay sau)", 22, FM, dark ? "#8FA3A0" : GREY, clipX, 1592, "c"); fadeK([lb], f0 + 10, 6);
	var nm = uiT("ten model", D[0], D[0].length > 14 ? 42 : 66, FB, tc, txX, 1000);
	var Tn = []; for (i = 0; i < TM[0].length; i++) Tn.push(L(TM[0][i])); anRise4(nm, Tn); centerAnchor(nm); live(nm, 0.5);
	var px = txX; for (i = 0; i < D[1].length; i++) { var cp = chipAt("chip " + i, D[1][i], px, 1066, dark ? "#23292B" : "#E6EEEB", dark ? "#B9C8C3" : GREY, 28); var cn = grp("chip " + i, px + cp.w / 2, 1066, [cp.bg, cp.t]); gPop(cn, [cp.bg, cp.t], L(TM[1]) + i * 4, 70); px += cp.w + 12; }
	for (i = 0; i < D[2].length; i++) { var bt = bullet("y " + i, D[2][i], txX, 1170 + i * 80, "v", tc, 34); var fb = L(i ? TM[3] : TM[2]); try { rePop(C.layer("y " + i + " dau"), fb, 40); } catch (eT) { log("tick " + eT); } fadeK([bt], fb + 2, 5); riseIn(bt, fb + 2, 14, 10); }
	if (m == 0) { rectL(C, "thoi luong nen", { w: 400, h: 20, r: 10, fill: "#DCE6E2", x: 200, px: txX, py: 1400 }); var bar = rectL(C, "thoi luong", { w: 400, h: 20, r: 10, fill: GR, x: 200, px: txX, py: 1400 });
		K(S_c(bar), [[L(84), [0, 100, 100], "g"], [L(100), [100, 100, 100], "h"]]); fx(bar, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 14, "Glow Intensity": 0.5, "Composite Original": 1 });
		fadeK([C.layer("thoi luong nen")], L(80), 6); var l30 = uiT("nhan 30s", "30 giây", 30, FS, GRD, txX + 400, 1446, "r"); fadeK([l30], L(92), 6); riseIn(l30, L(92), 12, 10); }
	if (m == 1) { for (i = 0; i < 18; i++) { var hh = 20 + Math.abs(Math.sin(i * 1.7)) * 80, br = rectL(C, "song " + i, { w: 12, h: hh, r: 6, fill: GR, px: txX + 10 + i * 24, py: 1420 });
		K(S_c(br), [[L(TM[4]) + i, [100, 0, 100], "g"], [L(TM[4]) + i + 10, [100, 100, 100], "h"]]); expr(S_c(br), "[value[0], value[1] * (0.55 + 0.45 * Math.abs(Math.sin(time * " + (5 + (i % 5)) + " + " + i + "))), value[2]]"); } }
	if (m == 2) stickerIn(stickerM("st gia mem", "giá mềm hơn", 820, 1500, GR, INK, 34, -7), L(TM[4]), -18);
	clickRow([L(12), L(121), L(225)][m]);   /* con trỏ bấm chọn đúng dòng model */
	if (m == 0) twinkle("sao 30s", txX + 445, 1392, 30, GR, L(95), 0.2);
	if (m == 1) twinkle("sao song", txX + 465, 1350, 28, GR, L(150), 0.9);
	if (m == 2) twinkle("sao gia", 975, 1440, 30, GR, L(268), 0.5);
	mblurAll(C);
	return { comp: sc0, clip: clip };
}
function buildMG4() {
	var c = mgComp("P3M_MG4", SEG.MG4), end = Math.round(c.duration * FPS);
	var s7 = mg4Scene(c, 0, "P3M_MG4 · S7 Seedance"), s8 = mg4Scene(c, 1, "P3M_MG4 · S8 Omni"), s9 = mg4Scene(c, 2, "P3M_MG4 · S9 Kling");
	C = c;
	// Việt (15/11): "đoạn nói về các model thì thẻ model transform pixelate như (ref Facebook Flow) kết hợp punch in pound"
	// → T1 (Omni), T2 (Kling): trang cũ vỡ ô pixel lớn (8 frame tăng tốc) · trang mới hiện dưới dạng ô pixel xanh lơ rồi nét dần trái → phải (12 frame) · punch-in pound + rung ở P3_FINAL
	var T1 = L(109), T2 = L(213);
	var l7 = add(c, s7.comp, "S7 Seedance"); span(l7, 0, T1 + 1); pixOut(l7, T1);
	var p8 = add(c, s8.comp, "S8 Omni · pixel"); span(p8, T1, T1 + 13); var l8 = add(c, s8.comp, "S8 Omni"); span(l8, T1, T2 + 1); pixIn(l8, p8, T1); pixOut(l8, T2);
	var p9 = add(c, s9.comp, "S9 Kling · pixel"); span(p9, T2, T2 + 13); var l9 = add(c, s9.comp, "S9 Kling"); span(l9, T2, end); pixIn(l9, p9, T2);
	c.motionBlur = true; c.shutterAngle = 160; c.shutterPhase = -80; l7.motionBlur = l8.motionBlur = l9.motionBlur = true;
	SRC.mg4 = { l: s9.clip, comp: s9.comp, w: 340, h: 620, r: 30, k: 1 + 0.003 * L(SEG.MG4[1] - SEG.MG4[0]) / 30 };
	return c;
}
// ======================= MG5 · 45,83–50,67 s · logo AIMM + thẻ hồ sơ anh Hiếu (ảnh tròn = đích A-roll) =======================
// Việt (15/11): "bỏ cái trắng trắng phía sau logo ai media mastery, đổi logo thành bản có sắc màu hơn, thêm glow và blur viền nhẹ"
// → logo màu Typo\Typo decor 2.png (cắt viền: _AE\logo\AIMM_decor2_trim.png), không còn mảng trắng; glow + quầng mờ (bản sao blur phía sau) + blur viền nhẹ trên bản chính
// mức: halo [blur, opacity %], glow [radius, intensity], edge = blur viền bản chính
var MG5_LV = { name: "P3M_MG5", halo: [28, 55], glow: [45, 0.7], edge: 1.0 };
function buildMG5(o) {
	o = o || MG5_LV;
	var c = C = mgComp(o.name || "P3M_MG5", SEG.MG5), i; bgSky(c, T4i, 8);
	// Việt (15/11): "dùng bản motion logo của ai media mastery đi, tìm trong folder MagentX LoGo" → MAGENTX LOGO\AIMM_Logo_Intro_10s_9x16_2.mov (ProRes 4444 alpha, 60 fps, 5,67 s)
	// logo cuối nằm giữa khung: bbox x 61–1020, y 681–1249 (tâm 540,965, rộng 959) → thu về rộng 860 tại (540,430); hiện từ 0,4 s nguồn; chạy 60 % (nhanh ~1,7×) để dựng xong ~L(79)
	var LM = findItem("AIMM_Logo_Intro_10s_9x16_2.mov") || importFile("G:/Duc Viet/MagentX/MAGENTX LOGO/AIMM_Logo_Intro_10s_9x16_2.mov", "0_FOOTAGE");
	try { LM.mainSource.guessAlphaMode(); } catch (eA) { }
	// precomp "P3M logo AIMM dong": file động chạy 60 % (nhanh ~1,7×), bắt đầu sớm 12 frame để chữ "AI MEDIA" hiện ~L(23) khớp lời;
	// file chỉ 5,67 s → nối ảnh frame cuối có alpha (_AE\logo\AIMM_intro_khung-cuoi.png) để GIỮ logo hoàn chỉnh tới hết đoạn (time remap qua script bị AE chặn)
	var sL = 860 / 959 * 100, pL = [540 - sL / 100 * (540.5 - 540), 430 - sL / 100 * (965 - 960)], ST = 60, t0L = F(L(5)) - 0.4 * ST / 100 - 0.4;
	var LE = findItem("AIMM_intro_khung-cuoi.png") || importFile(LOGO_DIR + "AIMM_intro_khung-cuoi.png", "0_FOOTAGE");
	var nF = Math.round(c.duration * FPS), lp = newComp("P3M logo AIMM dong", 1080, 1920, nF, FOLD);
	var mv = add(lp, LM, "logo dong (60 %)"); mv.audioEnabled = false; mv.stretch = ST; mv.startTime = t0L;
	var fEnd = Math.floor((t0L + LM.duration * ST / 100) * FPS) - 1, en = add(lp, LE, "logo cuoi (giu)"); span(en, fEnd, nF);
	var hl = add(C, lp, "logo AIMM motion · quang mo (blur)"), lg = add(C, lp, "logo AIMM motion (mau)");
	for (var q = 0; q < 2; q++) { var ly = [hl, lg][q]; sc(ly, sL); pos(ly, pL[0], pL[1]); }
	blur(hl, o.halo[0]); op(hl, o.halo[1]);
	if (o.edge) fx(lg, "ADBE Gaussian Blur 2", { "Blurriness": o.edge, "Repeat Edge Pixels": 0 });
	fx(lg, "ADBE Glo2", { "Glow Threshold": 55, "Glow Radius": o.glow[0], "Glow Intensity": o.glow[1], "Composite Original": 1 });
	var lgN = grp("logo AIMM", 540, 430, [hl, lg]); live(lgN, 0.6);
	twinkle("sao logo 1", 110, 250, 34, WH, L(45), 0.3); twinkle("sao logo 2", 985, 640, 28, GR, L(60), 1.2); twinkle("sao logo 3", 930, 205, 22, WH, L(70), 2.1);
	var cd = card("the ho so", 880, 760, 56, 540, 1290, "#FFFFFF", { op: 95 }); K(P_(cd), [[L(28), [540, 1380], "g"], [L(42), [540, 1290], "h"]]); fadeK([cd], L(28), 5); live(cd, 0.5);
	var hpc = newComp("P3M avatar Hieu", 260, 260, Math.round(c.duration * FPS), FOLD); var hl2 = add(hpc, HIEU, "anh"); sc(hl2, 260 / Math.min(HIEU.width, HIEU.height) * 100); pos(hl2, 130, 130);   /* ảnh mới (15/11) đã cắt vuông từ ngực lên, mặt giữa → vừa khít vòng */ var hmk = ellL(hpc, "matte", { w: 260, fill: "#FFFFFF", px: 130, py: 130 }); hl2.setTrackMatte(hmk, TrackMatteType.ALPHA); hmk.enabled = false;
	var ring = shUI(ellL(C, "vien anh", { w: 280, fill: "#FFFFFF", px: 540, py: 920 })); var av = add(C, hpc, "anh hieu tron"); pos(av, 540, 920);
	var avN = grp("anh tron", 540, 920, [ring, av]); settle(avN, L(0), 1.06); live(avN, 0.6);
	var n1 = uiT("ten hieu", "anh Hiếu", 60, FX, INK, 540, 1126, "c"); anRise4(n1, [L(37), L(42)]); centerAnchor(n1);
	var n2 = uiT("ten khoa", "AI Media Mastery", 34, FM, GREY, 540, 1176, "c"); fadeK([n2], L(46), 6); riseIn(n2, L(46), 12, 10);
	var CK = ["đánh giá được output", "biết sai ở đâu", "sửa đúng chỗ"], FT = [62, 96, 121];
	for (i = 0; i < 3; i++) { var rw = rectL(C, "hang " + i, { w: 760, h: 90, r: 45, fill: "#EEF4F2", px: 540, py: 1268 + i * 106 }); var bt = bullet("ck " + i, CK[i], 190, 1282 + i * 106, "v", INK, 38);
		var rn = grp("hang " + i, 540, 1268 + i * 106, [rw, bt]); K(P_(rn), [[L(FT[i]), [500, 1268 + i * 106], "g"], [L(FT[i]) + 12, [540, 1268 + i * 106], "h"]]); fadeK([rw, bt], L(FT[i]), 5); try { rePop(C.layer("ck " + i + " dau"), L(FT[i]) + 3, 40); } catch (e) { log("ck " + e); } }
	var lm = shT(logoL("logo MagentX", "Logo-56_trim.png", 540, 1770, 320, 0)); fadeK([lm], L(128), 6); riseIn(lm, L(128), 20, 12); live(lm, 0.6);
	mblurAll(c);
	SRC.mg5 = { l: cd, w: 880, h: 760, r: 56, k: 1 + 0.005 * L(SEG.MG5[1] - SEG.MG5[0]) / 30 };
	return c;
}
// ======================= COMP TỔNG =======================
function arollSeg(full, k, f0, f1, inT, outT) {
	var AR = findItem("P2_AROLL"), m = matteRect(full, "A" + k + " matte"), a = add(full, AR, "A" + k + " A-roll"); span(m, f0, f1); span(a, f0, f1);
	a.setTrackMatte(m, TrackMatteType.ALPHA); m.enabled = false; a.motionBlur = true;
	var rk = [], sk = [], pk = [], ok = [];
	// vào: mask nở từ rect nguồn, nội dung đục ngay từ frame đầu (không fade → không bóng ma)
	// lần 8 (Việt: "transition chưa mượt") → co / nở 12 frame thay 10, tan 2 frame cuối; cú pound + rung ở điểm cắt nằm ở P3_FINAL
	var NI = 12, NO = 12;
	if (inT && inT.type == "rect") { var fi = fitA(inT, inT.cy); rk.push([f0, inT, "x"], [f0 + NI, FULL, "h"]); sk.push([f0, s3(fi.s), "x"], [f0 + NI, s3(100), "h"]); pk.push([f0, fi.P, "x"], [f0 + NI, [540, 960], "h"]); }
	if (inT && inT.type == "zoom") { sk.push([f0, s3(inT.s0), "x"], [f0 + NI, s3(100), "h"]); }
	if (outT) { var fo = fitA(outT, outT.cy); var t0 = f1 - NO;
		rk.push([t0, FULL, "ao"]); rk.push([f1, outT, "h"]);
		sk.push([t0, s3(100), "ao"], [f1, s3(fo.s), "h"]); pk.push([t0, [540, 960], "ao"], [f1, fo.P, "h"]); ok.push([f1 - 2, 100, "l"], [f1, 0, "h"]); }
	if (rk.length) keyRect(m, rk); if (sk.length) K(S_c(a), sk); if (pk.length) K(P_(a), pk); if (ok.length) K(O_(a), ok);
	return a;
}
if (!$.global.P3_NO_MAIN) (function () {   /* script khác (vd p3_mg5_thu.jsx) đặt P3_NO_MAIN = true để chỉ mượn hàm */
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/4/_AE/TRAM4.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; W = 1080; H = 1920;
		A = findItem("tram_ai_draft480_A.mp4"); B = findItem("tram_ai_hd1080_B.mp4"); G = findItem("GOC");
		T2 = findItem("T2_cumulus-bank_32985126_2560.mp4"); T4i = findItem("T4_moving-white-clouds_33764940_2560.mp4"); LOGO = findItem("Typo-07.png"); HIEU = findItem("hieu_v2_nguc-len.png") || importFile("G:/Duc Viet/MagentX/TRAM/4/_AE/anh/hieu_v2_nguc-len.png", "0_FOOTAGE");   /* Việt 15/11: thay ảnh anh Hiếu (cắt bằng py\cat_anh_hieu.py 620 680 640) */
		SHEET = findItem("hf_20261019_081334_79b3690c-7410-4d4d-a877-60e52a27bc5c.png");
		PAT = patternX("m3 PATTERN X", 600);
		var THU = ["P3M_MG5 thu 1 nhe", "P3M_MG5 thu 2 vua", "P3M_MG5 thu 3 dam"]; for (var t = 0; t < THU.length; t++) delItem(THU[t]);   /* Việt chọn mức 2 · Vừa (MG5_LV) */
		var mg1 = buildMG1(); log("MG1 ok"); var the = buildTHE(); log("THE ok"); var mg2 = buildMG2(); log("MG2 ok"); var mg3 = buildMG3(); log("MG3 ok"); var mg4 = buildMG4(); log("MG4 ok"); var mg5 = buildMG5(); log("MG5 ok");
		var full = C = newComp("P3_FULL", W, H, D4, FOLD); full.bgColor = [0, 0, 0];
		var place = function (cm, seg, inH, outH) { var l = add(full, cm, cm.name); l.startTime = F(seg[0] - PRE); l.inPoint = F(seg[0] - inH); l.outPoint = F(seg[1] + outH); l.motionBlur = true; return l; }
		place(mg1, SEG.MG1, 13, 0); place(the, SEG.THE, 0, 13); place(mg2, SEG.MG2, 13, 13); place(mg3, SEG.MG3, 13, 0); place(mg4, SEG.MG4, 13, 13); place(mg5, SEG.MG5, 13, 13);
		// rect nguồn tính tại đúng frame cắt (đã gồm phóng chậm "sống")
		var srcG = function (o, seg) { var rr = rectAt(o.l, o.w, o.h, o.r, seg[1] - seg[0] + PRE); return grow(rr, o.k || 1); };
		var rThe = srcG(SRC.the, SEG.THE), rMg2 = srcG(SRC.mg2, SEG.MG2), rMg4 = srcG(SRC.mg4, SEG.MG4), rMg5 = srcG(SRC.mg5, SEG.MG5);
		rThe.type = rMg2.type = rMg4.type = rMg5.type = "rect"; rThe.cy = 960; rThe.noScale = true;
		log("src the " + rThe.toSource() + " mg2 " + rMg2.toSource() + " mg4 " + rMg4.toSource() + " mg5 " + rMg5.toSource());
		// đích A-roll ra (×1.06, vật đáp tiếp trong MG)
		var tMG1 = grow({ x: 540, y: 1100, w: 900, h: 640, r: 60 }, 1.06), tMG2 = { x: 340, y: 960 - 48 * 1.06, w: 386 * 1.06, h: 400 * 1.06, r: 6 }, tMG3 = { x: 540, y: 960, w: 900, h: 547, r: 84 }, tMG4 = grow({ x: 800, y: 1250, w: 340, h: 620, r: 30 }, 1.06), tMG5 = grow({ x: 540, y: 920, w: 280, h: 280, r: 140 }, 1.06);
		tMG1.cy = 760; tMG2.cy = 740; tMG3.cy = 720; tMG4.cy = 960; tMG5.cy = 675;   /* lần 9: A5 zoom 106,3 % quanh (540, 1100) → điểm y 700 cũ nằm ở ~675 */
		arollSeg(full, 1, 0, 129, null, tMG1);
		var a2 = arollSeg(full, 2, 316, 461, null, tMG2);
		// A2 vào từ thẻ Trâm: thẻ là cắt khung từ chính A-roll (cùng tỉ lệ) → chỉ nở mask, nội dung giữ 100 %
		var m2 = full.layer("A2 matte"); var rkTmp = [[316, rThe, "x"], [328, FULL, "h"]];
		keyRect(m2, rkTmp); K(O_(a2), [[316, 100, "h"]]);
		arollSeg(full, 3, 671, 761, rMg2, tMG3);
		arollSeg(full, 4, 839, 884, { type: "zoom", s0: 112 }, tMG4);
		arollSeg(full, 5, 1215, 1375, rMg4, tMG5);
		arollSeg(full, 6, 1520, D4, rMg5, null);
		full.motionBlur = true; full.shutterAngle = 160; full.shutterPhase = -80;
		// P3_FINAL = P3_FULL + cú "pound" (phóng nhẹ dồn vào điểm cắt rồi thả) + rung tắt dần ở mọi điểm chuyển cảnh (Việt: "easing kết hợp pound hoặc shake để engaging hơn")
		// rung luôn nhỏ hơn biên phóng → không lộ mép đen
		var IMP = [[129, 1.0], [244, 0.7], [316, 0.6], [461, 0.8], [514, 0.6], [584, 0.6], [671, 0.7], [761, 0.8], [839, 1.0], [884, 0.8], [SEG.MG4[0] + 109, 0.9], [SEG.MG4[0] + 213, 0.9], [1215, 0.7], [1375, 0.8], [1520, 0.7]];
		var TT = [], SS = []; for (var ii = 0; ii < IMP.length; ii++) { TT.push(IMP[ii][0]); SS.push(IMP[ii][1]); }
		var EH = "var T = [" + TT.join(",") + "], S = [" + SS.join(",") + "], f = time * 30, e = 0, sh = 0;\n" +
			"for (var i = 0; i < T.length; i++) { var d = f - T[i]; if (d > -3 && d < 26) { e = Math.max(e, S[i] * (d < 0 ? (d + 3) / 3 : Math.exp(-d / 4.5))); if (d >= 0) sh = Math.max(sh, S[i] * Math.exp(-d / 3.2)); } }\n";
		var fin = newComp("P3_FINAL", W, H, D4, FOLD); fin.bgColor = [0, 0, 0];
		var lf = add(fin, full, "P3_FULL · pound + rung"); lf.motionBlur = true; fin.motionBlur = true; fin.shutterAngle = 180; fin.shutterPhase = -90;
		expr(S_c(lf), EH + "var k = 100 * (1 + 0.045 * e); [k, k]");
		expr(P_(lf), EH + "value + [Math.sin(f * 2.7 + 1) * 16 * sh, Math.cos(f * 3.3) * 12 * sh]");
		app.project.save();
		var OUT = "C:/Users/ceomg/viet-work/tram4/mot/"; new Folder(OUT).create();
		var SH = [124, 129, 131, 133, 990, 993, 995, 997, 999, 1001, 1004, 1094, 1097, 1099, 1101, 1103, 1106, 140, 300, 520, 640, 800, 960, 1050, 1150, 1180, 1460];
		fin.resolutionFactor = [2, 2];
		for (var i = 0; i < SH.length; i++) fin.saveFrameToPng(F(SH[i]) + 0.001, new File(OUT + "s" + (i < 10 ? "0" : "") + i + "_f" + SH[i] + ".png"));
		fin.resolutionFactor = [1, 1];
		log("ok P3_FULL");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line + " file " + e.fileName + " · C=" + (C ? C.name : "-") + " · lop cuoi=" + (C && C.numLayers ? C.layer(1).name : "-") + "\n" + $.stack); }
	done("p3mot");
})();
