// kitMG.jsx — bộ dựng MG full khung cho TRAM 2, look theo MG dự án "4 cú cắt" của Việt Mỏi Lưng (không gian tối xanh có quầng sáng + vòng mờ,
// chữ dẫn trắng nhỏ, từ khoá glow, chữ "ma" khổng lồ phía sau, cảnh sáng đảo tông) nhưng đổi sang màu MagentX: nền #022A32, nhấn mint #00F7A9, chữ trắng.
// Mọi comp MG dài đúng số frame của đoạn; f = frame TRONG comp MG; g0 = frame bắt đầu trên timeline chính (để lấy mốc từ).
$.evalFile("G:/Duc Viet/MagentX/TRAM/2/QC/_AE/script/jsx/kitT.jsx");
var MINT_D = "#00B37A", INK = "#022A32", PAPER = "#E9FBF4";
// glow của kit gốc kiểu Add làm mint ngả cyan → luôn để chữ / vật gốc nằm trên (Composite Original = On Top)
glow = function (l, thr, rad, inten) { return fx(l, "ADBE Glo2", { "Glow Threshold": thr, "Glow Radius": rad, "Glow Intensity": inten, "Composite Original": 1 }); };
// nền tối: gradient tròn teal + 2 quầng mint mờ thở chậm + vòng mờ lớn + hạt bụi. o.light = true → cảnh sáng (đảo tông)
function mgStage(c, n, o) {
	o = o || {}; var light = o.light, cx = o.cx || 540, cy = o.cy || 900;
	var bg = solid(c, "nen", light ? PAPER : "#011C21"); span(bg, 0, n);
	fx(bg, "ADBE Ramp", { "Start of Ramp": [cx, cy], "Start Color": hex(light ? "#F6FFFB" : "#063A40"), "End of Ramp": [cx + 1150, cy + 1250], "End Color": hex(light ? "#CDEFE2" : "#010F13"), "Ramp Shape": 2 });
	function blob(name, w, h, col, x, y, bl, o0, sway) {
		var l = ellL(c, name, { w: w, h: h, fill: col, px: x, py: y }); blur(l, bl); l.blendingMode = light ? BlendingMode.MULTIPLY : BlendingMode.SCREEN; span(l, 0, n);
		expr(O_(l), o0 + " + " + (o0 * 0.14) + " * Math.sin(time * " + sway[2] + ")"); expr(P_(l), "value + [" + sway[0] + " * Math.sin(time * " + sway[3] + "), " + sway[1] + " * Math.sin(time * " + sway[2] + " + 1)]"); return l;
	}
	if (!light) {
		blob("quang mint duoi trai", 1200, 900, "#0FA57E", cx - 520, cy + 820, 260, 32, [60, 30, 0.7, 0.5]);
		blob("quang teal tren phai", 1000, 900, "#0B7C86", cx + 560, cy - 760, 240, 26, [40, 40, 0.6, 0.45]);
		blob("loi sang", 420, 380, "#BFFFE9", cx - 610, cy + 930, 170, 13, [70, 20, 0.8, 0.55]);
	} else {
		blob("bong mint", 1300, 1000, "#9FE7CC", cx + 480, cy + 860, 280, 55, [50, 30, 0.7, 0.5]);
		blob("bong teal", 900, 800, "#B9E9E0", cx - 560, cy - 800, 240, 45, [40, 40, 0.6, 0.45]);
	}
	// vòng mờ lớn (chữ ký MG 4 cú cắt): 1 vòng dày nhoè + 2 cung mảnh quay rất chậm
	var ring = shp(c, "vong mo lon"); addEll(ring, { w: 1500, stroke: light ? "#57C9A3" : "#7DFFD9", sw: 46, strokeOp: light ? 26 : 16, name: "vong" }); pos(ring, cx - 380, cy + 760); blur(ring, 46); span(ring, 0, n);
	expr(S_c(ring), "k = 100 + 2.5 * Math.sin(time * 0.6); [k, k]");
	var arcs = shp(c, "cung manh"); var R = [760, 1180];
	for (var i = 0; i < 2; i++) { var g = addEll(arcs, { w: R[i] * 2, stroke: light ? "#0B7C66" : "#CFFFF2", sw: 2, strokeOp: light ? 20 : 15, name: "cung " + i }); var tr = g.property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim"); tr.property("ADBE Vector Trim End").setValue(38 - i * 10); expr(tr.property("ADBE Vector Trim Offset"), "time * " + (8 - i * 5) + " + " + (i * 150 + 40)); }
	pos(arcs, cx + 120, cy - 40); span(arcs, 0, n);
	for (i = 0; i < 12; i++) {
		var d = ellL(c, "bui " + (i + 1), { w: 5 + (i % 4) * 3, fill: light ? "#0B7C66" : "#CFFFF2" });
		expr(P_(d), "seedRandom(" + (i + 31) + ", true); p = [random(60, 1020), random(120, 1800)]; [p[0] + 18 * Math.sin(time * 0.6 + " + i + "), p[1] - time * " + (9 + (i % 4) * 5) + "]");
		op(d, light ? 30 : (i % 3 == 0 ? 55 : 30)); span(d, 0, n);
	}
	return bg;
}
// chữ "ma" khổng lồ phía sau (mờ 6–8 %), trôi ngang rất chậm
function ghost(c, s, n, o) {
	o = o || {}; var l = tline(c, "chu ma " + s, s, { size: o.size || 620, font: o.font || PLAY, color: o.color || "#FFFFFF", x: o.x === undefined ? 540 : o.x, y: o.y || 1500, al: "c", track: -40 });
	op(l, o.op || 7); span(l, 0, n); expr(P_(l), "value + [" + (o.drift || -26) + " * time, 0]"); return l;
}
// dòng chữ trong MG: như tline + reveal theo mốc từ (đã trừ g0)
function mline(c, name, s, o, wfr, big) {
	var l = tline(c, name, s, o);
	if (wfr) reveal(l, wfr, big ? { dy: o.size * 0.09, blur: 14, dur: 6, scale: 116 } : { dy: 11, blur: 6, dur: 5 });
	return l;
}
function kwGlow(l, size, wfr, base) { var gw = fx(l, "ADBE Glo2", { "Glow Threshold": 45, "Glow Radius": size * 0.24, "Glow Intensity": base || 0.8, "Composite Original": 1 }); if (gw && wfr) { var gk = []; for (var j = 0; j < wfr.length; j++) { gk.push([wfr[j], 2.0, "o"]); gk.push([wfr[j] + 5, base || 0.8, "h"]); } K(gw.property("Glow Intensity"), gk); } return l; }
// mốc từ của đoạn seg (a..b) đổi sang frame trong comp MG
function wl(seg, a, b, g0) { var w = wf(seg, a, b), out = []; for (var i = 0; i < w.length; i++) out.push(w[i] - g0); return out; }
// THẺ VIDEO bo góc: precomp chứa clip (cover), viền sáng + bóng; trả về layer thẻ trong comp c. o: {w, h, r, item, t0 (giây bắt đầu clip), blur, mosaic}
function videoCard(c, name, o) {
	var w = o.w, h = o.h, pc = newComp("THE " + name, w, h, c.duration * FPS, "3_MG-PHAN-TU");
	var v = add(pc, o.item, "clip"); v.audioEnabled = false; var k = Math.max(w / o.item.width, h / o.item.height) * 100 * (o.zoom || 1); sc(v, k); pos(v, w / 2 + (o.dx || 0), h / 2 + (o.dy || 0));
	if (o.stretch) v.stretch = o.stretch;   // kéo chậm clip cho đủ dài cảnh (không lặp)
	v.startTime = -(o.t0 || 0);
	if (o.loopHold) { }   // clip ngắn hơn comp thì frame cuối tự giữ đen → chọn t0 cho đủ dài
	if (o.mosaic) fx(v, "ADBE Mosaic", { "Horizontal Blocks": o.mosaic, "Vertical Blocks": Math.round(o.mosaic * h / w), "Sharp Colors": 0 });
	if (o.blur) blur(v, o.blur);
	var m = rectL(pc, "matte bo goc", { w: w, h: h, r: o.r || 36, fill: "#FFFFFF", px: w / 2, py: h / 2 }); v.setTrackMatte(m, TrackMatteType.ALPHA); m.enabled = false;
	var l = add(c, pc, name); l.audioEnabled = false;
	fx(l, "ADBE Drop Shadow", { "Opacity": 150, "Distance": 22, "Softness": 90, "Shadow Color": hex("#000809") });
	return { layer: l, comp: pc, clip: v };
}
// viền thẻ (shape riêng để đổi màu / glow): trả về layer
function cardRim(c, name, w, h, r, col, sw) { var l = rectL(c, name, { w: w, h: h, r: r || 36, stroke: col || "#CFFFF2", sw: sw || 3 }); return l; }
// chip nhãn nhỏ (pill) — chữ trong pill; trả về [pill, chữ]
function chip(c, name, s, cx, cy, o) {
	o = o || {}; var size = o.size || 36;
	var t = txt(c, name + " chu", s, { size: size, font: FUT, color: o.color || "#FFFFFF", track: -10, just: "l", em: { color: o.em || MINT, mult: 1.1 } });
	var r = rect(t), bw = r.w + size * 1.3, bh = size * 1.9;
	var b = rectL(c, name + " pill", { w: bw, h: bh, r: bh / 2, fill: o.box || "#03363D", px: cx, py: cy }); if (o.stroke) { var st = rectL(c, name + " vien", { w: bw, h: bh, r: bh / 2, stroke: o.stroke, sw: 2, strokeOp: 70, px: cx, py: cy }); st.parent = b; expr(O_(st), 'thisComp.layer("' + b.name + '").transform.opacity'); }
	t.moveToBeginning(); pos(t, cx - r.l - r.w / 2, cy + size * 0.33); t.parent = b; expr(O_(t), 'thisComp.layer("' + b.name + '").transform.opacity');   // chữ mờ / hiện theo pill
	return [b, t];
}
// bật vào kiểu pound: 0 → 106 → 100 %, đỉnh tốc độ ở frame đầu (layer có anchor ở tâm)
function popIn(l, f, s0) { K(S_c(l), [[f, s3(s0 === undefined ? 60 : s0), "x"], [f + 5, s3(105), "s"], [f + 9, s3(100), "h"]]); K(O_(l), [[f, 0, "l"], [f + 2, 100, "h"]]); l.inPoint = F(f); return l; }
// dấu tích / dấu sai trong vòng tròn; kind 'v' | 'x'
function mark(c, name, kind, x, y, size, col) {
	var l = shp(c, name); addEll(l, { w: size, stroke: col || MINT, sw: size * 0.07, name: "vong" });
	var s = size * 0.2;
	if (kind == "v") addPath(l, [[-s * 1.1, 0], [-s * 0.25, s * 0.85], [s * 1.2, -s * 0.8]], { closed: false, stroke: col || MINT, sw: size * 0.09, cap: 1, join: 1, name: "tich" });
	else { addPath(l, [[-s, -s], [s, s]], { closed: false, stroke: col || "#FFFFFF", sw: size * 0.09, cap: 1, name: "x1" }); addPath(l, [[s, -s], [-s, s]], { closed: false, stroke: col || "#FFFFFF", sw: size * 0.09, cap: 1, name: "x2" }); }
	pos(l, x, y); return l;
}
// máy đẩy nhẹ cả cảnh: mọi layer nội dung parent vào null "MAY", null phóng từ z0 → z1 (đường liền, không dừng) + nảy nhẹ ở các frame punch
function mgCam(c, n, z0, z1, punches) {
	var nl = nul(c, "MAY (day ca canh)"); pos(nl, 540, 960); span(nl, 0, n);
	var ks = [[0, s3(z0), "l"]], i; if (punches) for (i = 0; i < punches.length; i++) { var k = z0 + (z1 - z0) * punches[i] / n; ks.push([punches[i] - 1, s3(k), "h"]); ks.push([punches[i], s3(k * 1.035), "o"]); ks.push([punches[i] + 7, s3(k + (z1 - z0) * 7 / n), "l"]); }
	ks.push([n - 1, s3(z1), "h"]); K(S_c(nl), ks); return nl;
}
function parentAll(ls, p) { for (var i = 0; i < ls.length; i++) if (ls[i]) ls[i].parent = p; }
