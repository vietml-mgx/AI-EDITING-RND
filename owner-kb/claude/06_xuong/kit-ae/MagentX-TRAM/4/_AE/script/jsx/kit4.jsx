// kit4.jsx — đồ nghề TRAM 4 (chữ Bricolage 2 tầng + UI kính iOS trên A-roll). Nạp kitSaaS (K(), tline, glassS, pillS, toggleS, cursorS, tickS…).
// v2 (14/11 khuya, sau QC Việt: "UI chưa hợp lí, chữ quá thấp và quá xa nhau") — đối chiếu ref IG trong kho:
//  · chữ ở NGỰC ~57–64 % cao (ant.lon 118: 55–65 %, 064: 52–62 %, 060: ~60 %), dòng nhỏ ĐẶT SÁT trên dòng to (leading âm, gần chạm — 118 "If you're stuck / earning")
//  · UI = 1 khối rõ ràng ở KHOẢNG TRỐNG TRÊN ĐẦU (060: icon / pill ở dải 10–25 % cao; 112 tseily: thẻ thông báo iOS kính bật xuống) — không rải chip nhỏ 2 bên mặt
//  · UI rơi xuống kiểu thông báo iOS (từ trên, spring nhẹ), đi cùng cụm chữ, đổi cùng lúc cụm chữ đổi
$.evalFile("G:/Duc Viet/MagentX/TRAM/2/QC/_AE/script/jsx/kitSaaS.jsx");
var D4 = 1632, FS = "BricolageGrotesque24pt-SemiBold", FB = "BricolageGrotesque36pt-Bold", FM = "BricolageGrotesque24pt-Medium";
var WH = "#FFFFFF", GR = "#00F7A9", RD = "#EE254F", INK = "#07211F", GRD = "#007A55", GREY = "#4C5E5C";
var YS = 1104, YB = 1236, TRK = -35;
// v3 (Việt: "thêm motion blur nhẹ nữa đi và ko để chuyển động chết, easing gia tốc rồi thả ra"):
//  · PRO.g = gia tốc rồi thả: vận tốc đầu 0 (ảnh hưởng 40 % → tăng tốc nhanh), vận tốc cuối 0 với ảnh hưởng 85 % (thả dài, đáp mềm)
//  · chữ / khối UI đã vào chỗ vẫn sống: chữ phóng chậm ~1 %/s quanh tâm, khối UI trôi nổi + phóng chậm
//  · motion blur nhẹ cho mọi lớp chữ / UI (màn trập 160°)
PRO["g"] = [0, 40, 0, 85];
popS = function (l, f, s0) { K(S_c(l), [[f, s3(s0 === undefined ? 40 : s0), "g"], [f + 10, s3(100), "h"]]); K(O_(l), [[f, 0, "l"], [f + 3, 100, "h"]]); return l; };   /* ghi đè kitSaaS: bật = gia tốc rồi thả, không nảy (gán SAU evalFile để không bị hoisting đè) */   // v1: 1330 / 1462 (quá thấp, 2 dòng cách xa)
var C = null;

// ---------- chữ ----------
function shadowT(l, o) { fx(l, "ADBE Drop Shadow", { "Opacity": (o || 0.62) * 255, "Distance": 3, "Softness": 30, "Shadow Color": hex("#000000"), "Direction": 180 }); return l; }
function T4(nm, s, size, font, col, x, y, al, track) { return tline(C, nm, s, { size: size, font: font, color: col, track: track === undefined ? TRK : track, x: x, y: y, al: al || "c" }); }
function paint(l, word, col) { try { var d = srcText(l), v = d.value, i0 = v.text.indexOf(word); if (i0 < 0) { log("paint khong thay [" + word + "]"); return l; } var cr = v.characterRange(i0, i0 + word.length); cr.fillColor = hex(col); d.setValue(v); } catch (e) { log("paint: " + e.toString()); } return l; }
function selX(l, nm, props, code, by) {
	var a = _anim(l, nm); for (var k in props) if (props.hasOwnProperty(k)) _aprop(a, k, props[k]);
	var sel = a.property("ADBE Text Selectors").addProperty("ADBE Text Expressible Selector"); try { sel.property("ADBE Text Range Type2").setValue(by || 3); } catch (e1) { }
	try { sel.property("ADBE Text Expressible Amount").expression = code; } catch (e2) { log("selX " + nm + ": " + e2.toString()); } return a;
}
function head(T) { return "var T = [" + T.join(",") + "]; var i = Math.min(textIndex - 1, T.length - 1); var f = time * 30; "; }
function anMa(l, T) { selX(l, "MA -> DAC", { "ADBE Text Opacity": 0, "ADBE Text Blur": [4, 4] }, head(T) + "f < T[i] ? 100 : 60 * (1 - Math.min(1, (f - T[i]) / 3));"); return l; }
function anRise4(l, T) { selX(l, "TROI LEN", { "ADBE Text Opacity": 0, "ADBE Text Blur": [10, 10], "ADBE Text Position 3D": [0, 18, 0] }, head(T) + "var k = Math.max(0, Math.min(1, (f - T[i]) / 9)); k = 1 - Math.pow(1 - Math.pow(k, 1.6), 3); 100 * (1 - k);"); return l; }   /* gia tốc (k^1.6) rồi thả dài */
function anPop4(l, T) {
	selX(l, "HIEN", { "ADBE Text Opacity": 0 }, head(T) + "f < T[i] ? 100 : 0;");
	selX(l, "NAY", { "ADBE Text Scale 3D": [62, 62, 100] }, head(T) + "var k = Math.max(0, Math.min(1, (f - T[i]) / 9)); var p = 1 - Math.pow(1 - Math.pow(k, 1.6), 3); 100 * (1 - p);");
	try { var mo = l.property("ADBE Text Properties").property("ADBE Text More Options"); mo.property("ADBE Text Anchor Point Option").setValue(2); mo.property("ADBE Text Anchor Point Align").setValue([0, -38]); } catch (e) { log("pop anchor: " + e.toString()); }
	return l;
}
function anCut(l, T) { selX(l, "BAT TAT", { "ADBE Text Opacity": 0 }, head(T) + "f < T[i] ? 100 : 0;"); return l; }
function anSweep(l, col, f0, n) { var a = _anim(l, "TO MAU TRAI-PHAI"); _aprop(a, "ADBE Text Fill Color", hex(col)); var s = a.property("ADBE Text Selectors").addProperty("ADBE Text Selector"); K(s.property("ADBE Text Percent End"), [[f0, 0, "x"], [f0 + (n || 14), 100, "h"]]); return l; }
function outUp(ls, f, n) { n = n || 4; for (var i = 0; i < ls.length; i++) { var l = ls[i]; var p = P_(l).valueAtTime(F(f), true), q = p.slice(0); q[1] -= 22; K(P_(l), [[f, p, "a"], [f + n, q, "h"]]); K(O_(l), [[f, 100, "a"], [f + n, 0, "h"]]); l.outPoint = F(f + n); } }
function live(l, pct) { expr(S_c(l), "var k = 1 + " + ((pct || 1) / 100) + " * Math.max(0, time - inPoint); [value[0] * k, value[1] * k, value[2]]"); return l; }   /* không đứng chết: phóng chậm quanh tâm */
function small(nm, s, T, an, f0, f1) { var l = T4(nm, s, 64, FS, WH, 540, YS); centerAnchor(l); shadowT(l); (an || anMa)(l, T); span(l, f0, f1); live(l, 1.0); return l; }
function big(nm, s, T, an, f0, f1, col, size) { var l = T4(nm, s, size || 130, FB, col || WH, 540, YB, "c", -40); centerAnchor(l); shadowT(l, 0.55); (an || anRise4)(l, T); span(l, f0, f1); live(l, 1.2); return l; }

// ---------- UI kính mờ iOS (dải trên đầu) ----------
function grp(nm, x, y, ls) { var n = nul(C, nm + " · cum"); pos(n, x, y); for (var i = 0; i < ls.length; i++) if (ls[i]) ls[i].parent = n; return n; }
function glass(nm, w, h, r, x, y) { return glassS(C, nm, w, h, r, x, y, { fill: "#FFFFFF", fillOp: 64, rim: "#FFFFFF", rimOp: 92, blur: 36 }); }
// rơi xuống kiểu thông báo iOS: từ y−60 + 94 % → chỗ, spring nhẹ (vào 10 frame); ra: trượt lên + mờ (5 frame) nếu fo
function drop(n, kids, f, f1, fo) {
	var p = P_(n).value, p0 = p.slice(0); p0[1] -= 60;
	var pk = [[f, p0, "g"], [f + 12, p.slice(0), "h"]], sk = [[f, s3(93), "g"], [f + 12, s3(100), "h"]];   /* gia tốc rồi thả, không nảy */
	if (fo) { var p1 = p.slice(0); p1[1] -= 50; pk.push([fo, p.slice(0), "a"]); pk.push([fo + 5, p1, "h"]); }
	K(P_(n), pk); K(S_c(n), sk);
	for (var i = 0; i < kids.length; i++) if (kids[i]) { var ok = [[f, 0, "l"], [f + 4, 100, "h"]]; if (fo) { ok.push([fo, 100, "a"]); ok.push([fo + 5, 0, "h"]); } K(O_(kids[i]), ok); span(kids[i], f, fo ? fo + 5 : f1); }
	span(n, f, fo ? fo + 5 : f1);
	expr(P_(n), "var t = Math.max(0, time - inPoint - 0.4); value + [0, Math.sin(t * 1.3) * 4 - t * 3]");   /* trôi nổi nhẹ, nhích lên dần */
	expr(S_c(n), "var k = 1 + 0.008 * Math.max(0, time - inPoint - 0.4); [value[0] * k, value[1] * k, value[2]]");
	return n;
}
function mblurAll(c) { for (var i = 1; i <= c.numLayers; i++) { var l = c.layer(i); try { if (!l.adjustmentLayer && l.name != "GOC") l.motionBlur = true; } catch (e) { } } c.motionBlur = true; c.shutterAngle = 160; c.shutterPhase = -80; }
function uiT(nm, s, size, font, col, x, y, al) { return T4(nm, s, size, font || FS, col || INK, x, y, al || "l", -20); }
function dot(nm, x, y, d, col) { return ellL(C, nm, { w: d, fill: col, px: x, py: y }); }
function badge(nm, x, y, f, kind, size) {
	var b = tickS(C, nm, x, y, size || 64, f, kind);
	if (kind == "x") { try { b.property("ADBE Root Vectors Group").property("nen").property("ADBE Vectors Group").property("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(hex(RD)); } catch (e) { log("badge do: " + e.toString()); } }
	fx(b, "ADBE Drop Shadow", { "Opacity": 60, "Distance": 4, "Softness": 18, "Shadow Color": hex("#000000"), "Direction": 180 }); return b;
}
function clipIn(nm, item, w, h, r, x, y, f, t0, bad) { var v = vcardS(C, nm, item, w, h, r, { mosaic: bad ? 22 : 0, blur: bad ? 2.5 : 0 }); v.clip.startTime = F(f) - (t0 || 0); var l = add(C, v.comp, nm + " · clip"); pos(l, x, y); return l; }
function pillRow(id, labels, Tf, y, fill, tcol, f1) {
	var pad = 34, h = 94, gap = 18, ts = [], ws = [], tot = 0, i;
	for (i = 0; i < labels.length; i++) { var t = T4(id + " chu " + i, labels[i], 48, FS, tcol, 0, 0, "l", -25); var r = rect(t); ts.push([t, r]); ws.push(r.w + 2 * pad); tot += r.w + 2 * pad; }
	tot += gap * (labels.length - 1); var x = 540 - tot / 2, out = [];
	for (i = 0; i < labels.length; i++) {
		var cx = x + ws[i] / 2, t2 = ts[i][0], r2 = ts[i][1], bg = rectL(C, id + " nen " + i, { w: ws[i], h: h, r: h / 2, fill: fill, px: cx, py: y });
		fx(bg, "ADBE Drop Shadow", { "Opacity": 70, "Distance": 6, "Softness": 30, "Shadow Color": hex("#000000"), "Direction": 180 });
		pos(t2, cx - (r2.l + r2.w / 2), y - (r2.t + r2.h / 2)); t2.moveBefore(bg);
		var n = grp(id + " " + i, cx, y, [bg, t2]); K(S_c(n), [[Tf[i], s3(60), "g"], [Tf[i] + 11, s3(100), "h"]]);
		K(O_(bg), [[Tf[i], 0, "l"], [Tf[i] + 2, 100, "h"]]); K(O_(t2), [[Tf[i] + 1, 0, "l"], [Tf[i] + 4, 100, "h"]]); span(bg, Tf[i], f1); span(t2, Tf[i], f1); span(n, Tf[i], f1);
		out.push(bg); out.push(t2); x += ws[i] + gap;
	}
	return out;
}
// chip nhãn kính có chấm màu (A4)
function chipW(s, size) { return s.length * size * 0.52 + 96; }

// v4 (Việt chọn mức đổ bóng "2 · Nhẹ" trên tờ so 4 mức): chữ A-roll 38 % / lệch 5 / mờ 44 · UI (thẻ kính, pill, nhãn, dấu) 18 % / lệch 16 / mờ 80 · màu #06191A, hướng xuống
var BONG_CHU = { o: 38, d: 5, s: 44 }, BONG_UI = { o: 18, d: 16, s: 80 };
function shadowsV4(c) {
	var n = 0;
	for (var i = 1; i <= c.numLayers; i++) {
		var l = c.layer(i), fxp = l.property("ADBE Effect Parade"); if (!fxp) continue;
		if (l.comment == "SH9") continue;   /* lần 9: bóng riêng của UI A5 (setSh9) — giữ nguyên */
		for (var j = 1; j <= fxp.numProperties; j++) {
			var e = fxp.property(j); if (e.matchName != "ADBE Drop Shadow") continue;
			var p = (l instanceof TextLayer || l.name.indexOf("mui ten") >= 0) ? BONG_CHU : BONG_UI;
			e.property("Opacity").setValue(p.o * 2.55); e.property("Distance").setValue(p.d); e.property("Softness").setValue(p.s); e.property("Direction").setValue(180); e.property("Shadow Color").setValue(hex("#06191A")); n++;
		}
	}
	return n;
}