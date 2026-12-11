// kit.jsx — bộ đồ nghề ExtendScript dựng "BẬT ĐÈN" (AIMM) trong After Effects. Mọi script cảnh đều $.evalFile file này trước.
// Quy ước: thời gian tính bằng FRAME (24 fps), 1 bar nhạc = 40 frame, 1 phách = 10 frame (144 BPM). Màu viết hex.
var FPS = 24, W = 1080, H = 1920;
var ROOT = "G:/Duc Viet/MagentX/TEST ANIMATION/1311/AIMM_BAT-DEN_AE-test/";
var SCR = "C:/Users/ceomg/AppData/Local/Temp/claude/345157b07edba9f2/d2ddeb26-1fdd-4f2e-bd8e-184ef08b96ba/scratchpad/ae/";
var FUT = "SFUFuturaBook";            // AE không nạp được file Regular (trùng thông số với Book) → dùng Book, xem ghi chú bàn giao
var PLAY = "PlayfairDisplay-Italic";
var LIME = "#D5F512", PINK = "#F84088", INK = "#141414", GRAY = "#6B6B6B", WARM = "#FFE9CF";
var LOG = [];
function log(s) { LOG.push(String(s)); }
function F(n) { return n / FPS; }
function hex(h) { h = h.replace("#", ""); return [parseInt(h.substr(0, 2), 16) / 255, parseInt(h.substr(2, 2), 16) / 255, parseInt(h.substr(4, 2), 16) / 255]; }
function readText(path) { var f = new File(path); f.encoding = "UTF-8"; f.open("r"); var s = f.read(); f.close(); return s; }
function writeText(path, s) { var f = new File(path); f.encoding = "UTF-8"; f.open("w"); f.write(s); f.close(); }
function readJSON(path) { return eval("(" + readText(path) + ")"); }
function findItem(name) { for (var i = 1; i <= app.project.numItems; i++) if (app.project.item(i).name == name) return app.project.item(i); return null; }
function delItem(name) { var it; while ((it = findItem(name))) it.remove(); }
function folder(name) { var it = findItem(name); if (it && it instanceof FolderItem) return it; return app.project.items.addFolder(name); }
function newComp(name, w, h, frames, fold) {
	delItem(name);
	var c = app.project.items.addComp(name, w, h, 1, frames / FPS, FPS);
	c.bgColor = [0, 0, 0];
	try { c.renderer = "ADBE Advanced 3d"; } catch (e) { }   // "ADBE Advanced 3d" = Classic 3D (có DOF, motion blur, blend mode, matte); "ADBE Ernst" = Cinema 4D; "ADBE Calder" = Advanced 3D mới
	if (fold) c.parentFolder = folder(fold);
	return c;
}
function T(l) { return l.property("ADBE Transform Group"); }
function pos(l, x, y, z) { T(l).property("ADBE Position").setValue(z === undefined ? [x, y] : [x, y, z]); return l; }
function op(l, v) { T(l).property("ADBE Opacity").setValue(v); return l; }
function sc(l, v, v2) { T(l).property("ADBE Scale").setValue([v, v2 === undefined ? v : v2, 100]); return l; }
function rot(l, v) { T(l).property(l.threeDLayer ? "ADBE Rotate Z" : "ADBE Rotate Z").setValue(v); return l; }
function span(l, f0, f1) { l.startTime = 0; l.inPoint = F(f0); l.outPoint = F(f1); return l; }
function solid(comp, name, color, w, h) { var l = comp.layers.addSolid(hex(color), name, w || comp.width, h || comp.height, 1); return l; }
function adj(comp, name) { var l = solid(comp, name, "#FFFFFF"); l.adjustmentLayer = true; return l; }
function nul(comp, name, threeD) { var l = comp.layers.addNull(); l.name = name; if (threeD) l.threeDLayer = true; return l; }

// ---------- SHAPE ----------
function shp(comp, name) { var l = comp.layers.addShape(); l.name = name; return l; }
function _grp(l, name) { var g = l.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group"); g.name = name || "g"; return g; }
function _paint(c, o) {
	if (o.stroke) { var s = c.addProperty("ADBE Vector Graphic - Stroke"); s.property("ADBE Vector Stroke Color").setValue(hex(o.stroke)); s.property("ADBE Vector Stroke Width").setValue(o.sw || 2); if (o.strokeOp !== undefined) s.property("ADBE Vector Stroke Opacity").setValue(o.strokeOp); if (o.cap) s.property("ADBE Vector Stroke Line Cap").setValue(2); if (o.join) s.property("ADBE Vector Stroke Line Join").setValue(2); if (o.dash) { var d = s.property("ADBE Vector Stroke Dashes"); d.addProperty("ADBE Vector Stroke Dash 1").setValue(o.dash[0]); d.addProperty("ADBE Vector Stroke Gap 1").setValue(o.dash[1]); } }
	if (o.fill) { var f = c.addProperty("ADBE Vector Graphic - Fill"); f.property("ADBE Vector Fill Color").setValue(hex(o.fill)); if (o.fillOp !== undefined) f.property("ADBE Vector Fill Opacity").setValue(o.fillOp); }
}
// o: {w,h,r,x,y,fill,fillOp,stroke,sw,strokeOp,name}
function addRect(l, o) {
	var g = _grp(l, o.name || "rect"), c = g.property("ADBE Vectors Group");
	var r = c.addProperty("ADBE Vector Shape - Rect");
	r.property("ADBE Vector Rect Size").setValue([o.w, o.h]);
	r.property("ADBE Vector Rect Position").setValue([o.x || 0, o.y || 0]);
	r.property("ADBE Vector Rect Roundness").setValue(o.r || 0);
	_paint(c, o); return g;
}
function addEll(l, o) {
	var g = _grp(l, o.name || "ell"), c = g.property("ADBE Vectors Group");
	var e = c.addProperty("ADBE Vector Shape - Ellipse");
	e.property("ADBE Vector Ellipse Size").setValue([o.w, o.h === undefined ? o.w : o.h]);
	e.property("ADBE Vector Ellipse Position").setValue([o.x || 0, o.y || 0]);
	_paint(c, o); return g;
}
// pts: [[x,y],...]; o.closed, o.tin/o.tout (tiếp tuyến), o.trim → trả về group
function addPath(l, pts, o) {
	var g = _grp(l, o.name || "path"), c = g.property("ADBE Vectors Group");
	var p = c.addProperty("ADBE Vector Shape - Group");
	var s = new Shape(); s.vertices = pts; if (o.tin) s.inTangents = o.tin; if (o.tout) s.outTangents = o.tout; s.closed = o.closed !== false;
	p.property("ADBE Vector Shape").setValue(s);
	if (o.round) c.addProperty("ADBE Vector Filter - RC").property("ADBE Vector RoundCorner Radius").setValue(o.round);
	if (o.trim) c.addProperty("ADBE Vector Filter - Trim");
	_paint(c, o); return g;
}
function gT(g) { return g.property("ADBE Vector Transform Group"); }
function rectL(comp, name, o) { var l = shp(comp, name); addRect(l, o); if (o.px !== undefined) pos(l, o.px, o.py); return l; }
function ellL(comp, name, o) { var l = shp(comp, name); addEll(l, o); if (o.px !== undefined) pos(l, o.px, o.py); return l; }
function rectSize(l, gi) { return l.property("ADBE Root Vectors Group").property(gi || 1).property("ADBE Vectors Group").property("ADBE Vector Shape - Rect").property("ADBE Vector Rect Size"); }
function fillColor(l, gi) { return l.property("ADBE Root Vectors Group").property(gi || 1).property("ADBE Vectors Group").property("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color"); }
function trimOf(l, gi) { return l.property("ADBE Root Vectors Group").property(gi || 1).property("ADBE Vectors Group").property("ADBE Vector Filter - Trim"); }

// ---------- TEXT ----------  s có thể chứa *từ nhấn* → Playfair Italic (o.em: {color,size mult})
function parseEm(s) { var out = "", spans = [], open = -1; for (var i = 0; i < s.length; i++) { var ch = s.charAt(i); if (ch == "*") { if (open < 0) open = out.length; else { spans.push([open, out.length]); open = -1; } } else out += ch; } return { text: out, spans: spans }; }
function styleDoc(d, s, o) {
	d.resetCharStyle(); try { d.resetParagraphStyle(); } catch (e) { }
	d.font = o.font || FUT; d.fontSize = o.size; d.applyFill = true; d.fillColor = hex(o.color || "#FFFFFF"); d.applyStroke = false;
	d.tracking = o.track === undefined ? -15 : o.track;
	d.justification = o.just == "l" ? ParagraphJustification.LEFT_JUSTIFY : (o.just == "r" ? ParagraphJustification.RIGHT_JUSTIFY : ParagraphJustification.CENTER_JUSTIFY);
	if (o.lead) { try { d.autoLeading = false; } catch (e2) { } d.leading = o.lead; }
	var p = parseEm(s); d.text = p.text;
	for (var i = 0; i < p.spans.length; i++) {
		try { var cr = d.characterRange(p.spans[i][0], p.spans[i][1]); cr.font = PLAY; cr.fontSize = o.size * ((o.em && o.em.mult) || 1.12); cr.fillColor = hex((o.em && o.em.color) || o.color || "#FFFFFF"); cr.tracking = 0; } catch (e3) { log("characterRange lỗi: " + e3); }
	}
	return d;
}
function txt(comp, name, s, o) {
	var l = o.box ? comp.layers.addBoxText(o.box, "x") : comp.layers.addText("x"); l.name = name;
	var sp = l.property("ADBE Text Properties").property("ADBE Text Document");
	sp.setValue(styleDoc(sp.value, s, o));
	if (o.x !== undefined) pos(l, o.x, o.y);
	return l;
}
function srcText(l) { return l.property("ADBE Text Properties").property("ADBE Text Document"); }

// ---------- KEYFRAME ----------  ks: [[frame, value, mode]] mode áp cho ĐOẠN bắt đầu từ key đó: 'ease'|'out'|'in'|'lin'|'hold'|'soft'
var EZ = { "ease": [33, 33], "out": [12, 88], "in": [80, 12], "soft": [50, 75], "snap": [5, 95] };   // [influence ra ở key đầu, influence vào ở key cuối]
function _dims(p) { var t = p.propertyValueType; if (t == PropertyValueType.TwoD) return 2; if (t == PropertyValueType.ThreeD) return 3; return 1; }
function keys(p, ks, flatPath) {
	var i, n = ks.length;
	for (i = 0; i < n; i++) p.setValueAtTime(F(ks[i][0]), ks[i][1]);
	var d = _dims(p);
	for (i = 0; i < n; i++) {
		var k = p.nearestKeyIndex(F(ks[i][0]));
		var mOut = ks[i][2] || "ease", mIn = i > 0 ? (ks[i - 1][2] || "ease") : mOut;
		var inf_in = EZ[mIn] ? EZ[mIn][1] : 33, inf_out = EZ[mOut] ? EZ[mOut][0] : 33;
		var ein = [], eout = [];
		for (var j = 0; j < d; j++) { ein.push(new KeyframeEase(0, inf_in)); eout.push(new KeyframeEase(0, inf_out)); }
		try { p.setTemporalEaseAtKey(k, ein, eout); } catch (e) { }
		var ti = mIn == "lin" ? KeyframeInterpolationType.LINEAR : KeyframeInterpolationType.BEZIER;
		var to = mOut == "lin" ? KeyframeInterpolationType.LINEAR : (mOut == "hold" ? KeyframeInterpolationType.HOLD : KeyframeInterpolationType.BEZIER);
		if (mIn == "hold") ti = KeyframeInterpolationType.LINEAR;
		try { p.setInterpolationTypeAtKey(k, ti, to); } catch (e2) { }
		if (flatPath !== false && p.isSpatial) { try { var z = p.value.length == 3 ? [0, 0, 0] : [0, 0]; p.setSpatialTangentsAtKey(k, z, z); p.setSpatialAutoBezierAtKey(k, false); } catch (e3) { } }
	}
	return p;
}
// đáp có vượt đà: f0→f1 (nhanh ra, đáp chậm), vượt os (0.03 = 3 %), lắng trong 'settle' frame
function land(p, f0, v0, f1, v1, os, settle) {
	var over;
	if (v1 instanceof Array) { over = []; for (var i = 0; i < v1.length; i++) over.push(v1[i] + (v1[i] - v0[i]) * (os || 0.03)); } else over = v1 + (v1 - v0) * (os || 0.03);
	return keys(p, [[f0, v0, "out"], [f1, over, "ease"], [f1 + (settle || 8), v1, "ease"]]);
}
function expr(p, code) { p.expression = code; return p; }
// ---------- EFFECT ----------  props: {"Tên thuộc tính": giá trị}
function fx(l, match, props, name) {
	var eff = l.property("ADBE Effect Parade").addProperty(match); if (name) eff.name = name;
	if (props) for (var key in props) {
		if (!props.hasOwnProperty(key)) continue;
		var pr = null; try { pr = eff.property(key); } catch (x1) { pr = null; }
		if (!pr) { log("fx " + match + ": khong co thuoc tinh [" + key + "]"); continue; }
		try { pr.setValue(props[key]); } catch (x2) { log("fx " + match + " [" + key + "]: " + x2.toString()); }
	}
	return eff;
}function slider(l, name, v) { var e = l.property("ADBE Effect Parade").addProperty("ADBE Slider Control"); e.name = name; e.property(1).setValue(v || 0); return e.property(1); }
function glow(l, thr, rad, inten) { return fx(l, "ADBE Glo2", { "Glow Threshold": thr, "Glow Radius": rad, "Glow Intensity": inten }); }
function blur(l, v) { return fx(l, "ADBE Gaussian Blur 2", { "Blurriness": v, "Repeat Edge Pixels": 0 }); }
function matte(l, m, inv) { l.setTrackMatte(m, inv ? TrackMatteType.ALPHA_INVERTED : TrackMatteType.ALPHA); return l; }
function add(comp, item, name, f0) { var l = comp.layers.add(item); if (name) l.name = name; if (f0) l.startTime = F(f0); return l; }
function importFile(path, fold) { var io = new ImportOptions(new File(path)); var it = app.project.importFile(io); if (fold) it.parentFolder = folder(fold); return it; }
// ---------- 3D: camera có DOF + sân khấu tối (DNA ref 2 Secureframe + ref 3 "cursor") ----------
function set3D(l, x, y, z, rx, ry, rz) { l.threeDLayer = true; pos(l, x, y, z || 0); if (rx) T(l).property("ADBE Rotate X").setValue(rx); if (ry) T(l).property("ADBE Rotate Y").setValue(ry); if (rz) T(l).property("ADBE Rotate Z").setValue(rz); return l; }
function CP(cam, n) { return T(cam).property(n == "poi" ? "ADBE Anchor Point" : "ADBE Position"); }
// ZOOM 1870 px ≈ ống 35 mm trên khung dọc; ctrl = null "CTRL" có slider focusZ (mặt phẳng nét, toạ độ z thế giới), rung (độ rung cầm tay), khau (khẩu độ)
function camera(c, ctrl, zoom) {
	var cam = c.layers.addCamera("MAY QUAY 3D", [c.width / 2, c.height / 2]);
	var o = cam.property("ADBE Camera Options Group");
	o.property("ADBE Camera Zoom").setValue(zoom || 1870);
	o.property("ADBE Camera Depth of Field").setValue(1);
	o.property("ADBE Camera Blur Level").setValue(100);
	expr(o.property("ADBE Camera Focus Distance"), 'fz = thisComp.layer("' + ctrl.name + '").effect("focusZ")(1); Math.max(50, Math.abs(fz - transform.position[2]))');
	expr(o.property("ADBE Camera Aperture"), 'thisComp.layer("' + ctrl.name + '").effect("khau")(1)');
	expr(CP(cam, "pos"), 'seedRandom(3, true); k = thisComp.layer("' + ctrl.name + '").effect("rung")(1); a = wiggle(0.4, 8 * k) - value; b = wiggle(2, 1.2 * k) - value; value + a + b');
	expr(CP(cam, "poi"), 'seedRandom(8, true); k = thisComp.layer("' + ctrl.name + '").effect("rung")(1); value + (wiggle(0.33, 5 * k) - value)');
	return cam;
}
function ctrlNull(c) { var n = nul(c, "CTRL"); slider(n, "focusZ", 0); slider(n, "rung", 1); slider(n, "khau", 70); slider(n, "am", 0); return n; }
function S_(ctrl, n) { return ctrl.property("ADBE Effect Parade").property(n).property(1); }
// sân khấu: nền gần đen teal + lưới ô rất mờ (xa) + aurora teal lớn (và bản hổ phách cho pha "bật đèn") + vòng cung mảnh + bụi sáng ở nhiều độ sâu (bokeh nhờ DOF)
// f0,f1: khoảng frame hiển thị; o.cx,o.cy: tâm bố cục; o.amber: có pha hổ phách (slider "am" 0..100 trên CTRL)
function stage(c, ctrl, f0, f1, o) {
	o = o || {}; var cx = o.cx || 540, cy = o.cy || 960, i, made = [];
	var bg = solid(c, "nen toi", "#03161A"); fx(bg, "ADBE Ramp", { "Start of Ramp": [cx, cy], "Start Color": hex("#062A2E"), "End of Ramp": [cx + 1300, cy + 900], "End Color": hex("#010708"), "Ramp Shape": 2 }); span(bg, f0, f1);
	var amE = 'thisComp.layer("' + ctrl.name + '").effect("am")(1)';
	var au1 = ellL(c, "aurora teal", { w: 1500, h: 1300, fill: "#0FA58F", px: cx + 160, py: cy - 120 }); blur(au1, 280); au1.blendingMode = BlendingMode.SCREEN; span(au1, f0, f1);
	expr(T(au1).property("ADBE Opacity"), '(30 + 6 * Math.sin(time * 0.9)) * (1 - ' + amE + ' / 100)');
	expr(T(au1).property("ADBE Position"), 'value + [60 * Math.sin(time * 0.37), 46 * Math.sin(time * 0.29 + 1)]');
	var au2 = ellL(c, "aurora xanh sau", { w: 1100, h: 900, fill: "#0A6B7A", px: cx - 420, py: cy + 560 }); blur(au2, 240); au2.blendingMode = BlendingMode.SCREEN; span(au2, f0, f1);
	expr(T(au2).property("ADBE Opacity"), '(24 + 5 * Math.sin(time * 0.7 + 2)) * (1 - ' + amE + ' / 100)');
	if (o.amber) {
		var am = ellL(c, "aurora ho phach (bat den)", { w: 1200, h: 1100, fill: "#FF8A2B", px: cx + 560, py: cy - 760 }); blur(am, 250); am.blendingMode = BlendingMode.SCREEN; span(am, f0, f1);
		expr(T(am).property("ADBE Opacity"), '48 * ' + amE + ' / 100');
		var am2 = ellL(c, "loi sang den", { w: 520, h: 480, fill: "#FFD9A0", px: cx + 610, py: cy - 900 }); blur(am2, 170); am2.blendingMode = BlendingMode.SCREEN; span(am2, f0, f1);
		expr(T(am2).property("ADBE Opacity"), '52 * ' + amE + ' / 100');
	}
	var gh = o.gridH || 4200, dy0 = o.dustY0 === undefined ? cy - 1500 : o.dustY0, dy1 = o.dustY1 === undefined ? cy + 1500 : o.dustY1;	var gr = solid(c, "luoi o mo", "#000000", 4200, gh); fx(gr, "ADBE Grid", { "Size From": 2, "Width": 150, "Border": 2.2, "Color": hex("#BFFFF0"), "Opacity": 100 }); set3D(gr, cx, o.gridY || cy, 2400); op(gr, 9); gr.blendingMode = BlendingMode.ADD; span(gr, f0, f1); made.push(gr);
	var rg = shp(c, "vong cung manh");
	var R = [620, 900, 1240];
	for (i = 0; i < 3; i++) { var g = addEll(rg, { w: R[i] * 2, stroke: "#CFFFF2", sw: 2.5, strokeOp: 22 - i * 5, name: "vong " + (i + 1) }); var tr = g.property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim"); tr.property("ADBE Vector Trim End").setValue(62 - i * 12); expr(tr.property("ADBE Vector Trim Offset"), 'time * ' + (9 - i * 5) + ' + ' + (i * 130)); }
	set3D(rg, cx, cy, 700); span(rg, f0, f1); made.push(rg);
	for (i = 0; i < 22; i++) {
		var d = ellL(c, "bui sang " + (i + 1), { w: 7 + (i % 5) * 3, fill: i % 4 == 0 ? LIME : "#CFFFF2" });
		var zz = (o.dustZ || [-1250, -900, -500, -100, 300, 700, 1200, 1700])[i % 8];   // không đặt bụi sát đường đi của máy: DOF phình quá lớn làm AE hết bộ nhớ blur → frame đen
		set3D(d, 0, 0, zz);
		expr(T(d).property("ADBE Position"), 'seedRandom(' + (i + 21) + ', true); p = [random(' + (cx - 900) + ', ' + (cx + 900) + '), random(' + dy0 + ', ' + dy1 + ')]; [p[0] + 26 * Math.sin(time * 0.5 + ' + i + '), p[1] - time * ' + (8 + (i % 4) * 5) + ', ' + zz + ']');
		op(d, i % 4 == 0 ? 55 : 38); span(d, f0, f1); made.push(d);
	}
	return made;
}
// tấm panel kính tối có độ dày + viền sáng phía đèn (trên–phải). draw(c, x0, y0): vẽ nội dung, gốc toạ độ = góc trên trái panel. Trả về comp.
function panelComp(name, w, h, r, draw, o) {
	o = o || {}; var M = 50, c = newComp(name, w + 2 * M, h + 2 * M, 960, "2_PHAN-TU"), cx = M + w / 2, cy = M + h / 2;
	rectL(c, "do day", { w: w, h: h, r: r, fill: "#01080A", px: cx - 9, py: cy + 9 });
	var body = rectL(c, "than kinh", { w: w, h: h, r: r, fill: "#0A1A1D", px: cx, py: cy });
	fx(body, "ADBE Ramp", { "Start of Ramp": [M + w, M], "Start Color": hex(o.top || "#153236"), "End of Ramp": [M, M + h], "End Color": hex("#060F11") }); op(body, o.op || 96);
	if (draw) draw(c, M, M);
	rectL(c, "vien mo", { w: w, h: h, r: r, stroke: "#FFFFFF", sw: 1.5, strokeOp: 12, px: cx, py: cy });
	var rim = rectL(c, "vien sang phia den", { w: w, h: h, r: r, stroke: o.rim || "#DFFFF6", sw: 3.5, px: cx, py: cy });
	fx(rim, "ADBE Linear Wipe", { "Transition Completion": 58, "Wipe Angle": 45, "Feather": 420 }); glow(rim, 30, 26, 1.3);
	var act = rectL(c, "VIEN LIME (active)", { w: w, h: h, r: r, stroke: LIME, sw: 4, px: cx, py: cy }); glow(act, 20, 34, 1.5); op(act, 0);
	return c;
}
// chữ headline 2 dòng trên nền tối: hiện dần 7 frame (opacity + nhoè → nét + trồi 12 px), tắt 4 frame. Trả về [l1, l2]
function fadeIn(l, f0, f1, dy) {
	var y = T(l).property("ADBE Position").value;
	keys(T(l).property("ADBE Opacity"), [[f0, 0, "lin"], [f0 + 7, 100, "hold"], [f1 - 4, 100, "lin"], [f1, 0, "hold"]]);
	keys(T(l).property("ADBE Position"), [[f0, [y[0], y[1] + (dy === undefined ? 14 : dy)], "out"], [f0 + 9, [y[0], y[1]], "hold"]]);
	var b = blur(l, 0); keys(b.property("Blurriness"), [[f0, 14, "out"], [f0 + 8, 0, "hold"]]);
	span(l, f0, f1); return l;
}
function headline(c, a, b, f0, f1, o) {
	o = o || {}; var size = o.size || 80, y = o.y || 372, col = o.color || "#FFFFFF", out = [];
	if (a) out.push(fadeIn(txt(c, "CHU " + f0 + " a", a, { size: size, color: col, x: 540, y: y, em: { color: o.em || LIME, mult: 1.12 } }), f0, f1));
	if (b) out.push(fadeIn(txt(c, "CHU " + f0 + " b", b, { size: size, color: col, x: 540, y: y + (o.gap || size * 1.22), em: { color: o.em || LIME, mult: 1.12 } }), f0 + (o.lag === undefined ? 10 : o.lag), f1));
	return out;
}
function done(tag) { writeText(SCR + "_done_" + tag + ".txt", LOG.join("\n")); }
