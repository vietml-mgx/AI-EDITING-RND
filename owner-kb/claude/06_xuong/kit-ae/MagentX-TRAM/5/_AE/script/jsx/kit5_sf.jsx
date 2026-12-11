// kit5_sf.jsx — hàm dựng THẺ LAYOUT (styleframe) Phase 2 TRAM 5, gom từ p2_sf_v2/v3. Nạp sau kit5.jsx + kit5_ui.jsx + xpoly.jsx.
var IVORY = "#F6F9F8", AMBER_L = "#FFC94D", TEAL_D = "#0E6B66";
function bgIvory(nm) { var b = solid(C, nm + " · nen nga", IVORY); var g = ellL(C, nm + " · quang mint", { w: 1300, h: 900, fill: GR, px: 820, py: 420 }); blur(g, 260); op(g, 14); var g2 = ellL(C, nm + " · quang mint 2", { w: 1100, h: 900, fill: "#9BE8D2", px: 160, py: 1500 }); blur(g2, 260); op(g2, 12); return b; }
function bgSky(nm, item, t0) { var s = add(C, item, nm + " · troi"); s.audioEnabled = false; sc(s, Math.max(W / item.width, H / item.height) * 100); pos(s, W / 2, H / 2); s.startTime = -t0; return s; }
// nền đen UI Higgsfield + gradient mint MagentX mờ (Việt: "gradient luôn trên nền đen của ui, mờ thôi")
function bgHfMint(nm) {
	solid(C, nm + " · nen den", HF_BG);
	var B = [[GR, 1300, 900, 960, 160, 16, 320], ["#00B37A", 1200, 1000, 60, 1560, 14, 320], [TEAL_D, 1000, 900, 980, 1200, 24, 280], [GR, 700, 600, 120, 520, 7, 260]];
	for (var i = 0; i < B.length; i++) { var e = ellL(C, nm + " · vet " + i, { w: B[i][1], h: B[i][2], fill: B[i][0], px: B[i][3], py: B[i][4] }); op(e, B[i][5]); blur(e, B[i][6]); }
}
function smallI(nm, s, x, y, col) { return T4(nm, s, 60, FS, col || INK, x, y, "c", -35); }
function trCircle(nm, G, gf, cx, cy, d, x, y, k) {
	var g = add(C, G, nm + " · video"); g.startTime = -F(gf); g.audioEnabled = false;
	var m = ellL(C, nm + " · matte tron", { w: d, fill: "#FFFFFF", px: cx, py: cy }); g.moveBefore(m); g.setTrackMatte(m, TrackMatteType.ALPHA); m.enabled = false;
	var ring = ellL(C, nm + " · vien", { w: d + 16, fill: "#FFFFFF", px: cx, py: cy }); fx(ring, "ADBE Drop Shadow", { "Opacity": 0.26 * 255, "Distance": 26, "Softness": 100, "Shadow Color": hex("#06191A"), "Direction": 180 }); ring.moveAfter(g);
	var n = nul(C, nm + " · cum"); pos(n, cx, cy); g.parent = n; m.parent = n; ring.parent = n; pos(n, x, y); sc(n, k * 100); return { n: n, video: g, ring: ring };
}
function xMark(nm, x, y, h, col) { var l = shp(C, nm); for (var a = 0; a < XPOLY.length; a++) addPath(l, XPOLY[a], { closed: true, fill: col, name: "manh " + a }); pos(l, x, y); sc(l, h / 10); return l; }
function grpN(nm, ls, x, y, rot, k) { var n = nul(C, nm); pos(n, 0, 0); for (var i = 0; i < ls.length; i++) ls[i].parent = n; pos(n, x, y); if (rot) R_(n).setValue(rot); if (k) sc(n, k); return n; }
function capsule2(nm, x, y, w, h, rot, colA, colB) {
	var l = shp(C, nm);
	addRect(l, { w: w - 30, h: h * 0.16, r: h * 0.08, fill: "#FFFFFF", fillOp: 55, y: -h * 0.24, name: "bong sang" });
	addRect(l, { w: w / 2 - h / 2 + 2, h: h, r: 0, fill: colA, x: -(w / 2 - h / 2) / 2, name: "nua trai than" });
	addEll(l, { w: h, fill: colA, x: -w / 2 + h / 2, name: "nua trai dau" });
	addRect(l, { w: w, h: h, r: h / 2, fill: colB, stroke: "#C9D1CE", sw: 1.5, name: "ca vien" });
	pos(l, x, y); R_(l).setValue(rot || 0); return l;
}
function dashL(nm, x0, x1, y, col) { var l = shp(C, nm); addPath(l, [[x0, y], [x1, y]], { closed: false, stroke: col || "#9AA5A2", sw: 3, dash: [10, 8] }); pos(l, 0, 0); return l; }
function shadowOn(l, o, d, s) { fx(l, "ADBE Drop Shadow", { "Opacity": (o || 0.2) * 255, "Distance": d || 16, "Softness": s || 80, "Shadow Color": hex("#06191A"), "Direction": 180 }); return l; }
// icon vector nét đặc (s = cỡ)
function icoPerson(nm, x, y, s, col) { var l = shp(C, nm); addEll(l, { w: 0.42 * s, fill: col, y: -0.22 * s, name: "dau" }); addPath(l, [[-0.38 * s, 0.42 * s], [-0.3 * s, 0.12 * s], [0.3 * s, 0.12 * s], [0.38 * s, 0.42 * s]], { closed: true, fill: col, round: 0.2 * s, name: "than" }); pos(l, x, y); return l; }
function icoCamera(nm, x, y, s, col, lens) { var l = shp(C, nm); addEll(l, { w: 0.3 * s, fill: lens || "#FFFFFF", name: "kinh" }); addRect(l, { w: 0.8 * s, h: 0.52 * s, r: 0.1 * s, fill: col, name: "than" }); addRect(l, { w: 0.22 * s, h: 0.12 * s, r: 0.03 * s, fill: col, y: -0.3 * s, x: -0.18 * s, name: "nut" }); pos(l, x, y); return l; }
function icoLight(nm, x, y, s, col) { var l = shp(C, nm); addPath(l, [[-0.34 * s, -0.12 * s], [0.34 * s, -0.12 * s], [0.2 * s, 0.22 * s], [-0.2 * s, 0.22 * s]], { closed: true, fill: col, name: "den" }); for (var i = 0; i < 3; i++) addPath(l, [[(i - 1) * 0.2 * s, -0.22 * s], [(i - 1) * 0.3 * s, -0.42 * s]], { closed: false, stroke: col, sw: 0.06 * s, cap: 1, name: "tia " + i }); pos(l, x, y); return l; }
// ngoặc góc (khung nhận diện / viewfinder): w×h quanh (x,y), cạnh ngoặc len, nét sw
function brackets(nm, x, y, w, h, len, sw, col) {
	var l = shp(C, nm), B = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
	for (var j = 0; j < 4; j++) { var cx = B[j][0] * w / 2, cy = B[j][1] * h / 2; addPath(l, [[cx, cy - B[j][1] * len], [cx, cy], [cx - B[j][0] * len, cy]], { closed: false, stroke: col, sw: sw, cap: 1, join: 1, name: "g" + j }); }
	pos(l, x, y); return l;
}
// ảnh tĩnh cắt khung bo góc (dùng vcardS của kitSaaS) — trả layer
function imgCard(nm, item, w, h, r, x, y, o) { return vclipK(nm, item, w, h, r, x, y, 0, o); }
// điện thoại: viền mực + màn hình video + đảo động
function phone(nm, item, t0, x, y, w, h, o) {
	var bz = rr(nm + " vien", w, h, w * 0.15, x, y, "#0C0F10"); shadowOn(bz, 0.3, 30, 110); bz.comment = "SH9";
	var sc0 = vclipK(nm + " man", item, w - 24, h - 24, w * 0.13, x, y, t0, o);
	var di = rr(nm + " dao", w * 0.3, 34, 17, x, y - h / 2 + 46, "#000000");
	return [bz, sc0, di];
}
