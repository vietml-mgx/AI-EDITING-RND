// s1 — TRAM 2 bản SaaS: tách project mới (Save As từ TRAM2_v01 để dùng lại footage / comp GOC), dựng comp tổng "SAAS" (1675 f) với A1, A2, M1
// = đoạn test 8,4 s (frame 0–252) Việt duyệt hướng. Frame = frame trên timeline tổng (30 fps). Bảng cảnh: SAAS\_AE\script\_BANG-CANH.md
$.evalFile("G:/Duc Viet/MagentX/TRAM/2/SAAS/_AE/script/jsx/kitFlow.jsx");
(function () {
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/2/SAAS/_AE/TRAM2_SAAS.aep");
		var cur = app.project.file ? app.project.file.fsName : "";
		if (cur != pf.fsName) {
			if (pf.exists) app.open(pf);
			else if (cur.indexOf("TRAM2_v01") >= 0) { app.project.save(); app.project.save(pf); }
			else if (cur == "" && app.project.numItems == 0) { app.open(new File("G:/Duc Viet/MagentX/TRAM/2/QC/_AE/TRAM2_v01.aep")); app.project.save(pf); }
			else { log("ERROR: project dang mo la " + cur + " — khong phai TRAM2_v01, dung lai."); done("s1"); return; }
		}
		log("project: " + app.project.file.fsName);
		var A = findItem("EL_draft480_A");
		var M = newComp("SAAS", W, H, DUR, "5_SAAS"); M.motionBlur = true; M.shutterAngle = 180; M.shutterPhase = -90;

		// ================= M1 · 181–252 "lần gen đầu tiên nào cũng fail" (comp riêng, bắt đầu sớm 8 f để lộ nền khi khung A2 co lại) =================
		var G1 = 173, n1 = 252 - G1, c1 = newComp("M1_fail", W, H, n1, "5_SAAS-CANH"); c1.motionBlur = true; c1.shutterAngle = 180; c1.shutterPhase = -90;
		bgFlow(c1, n1, true, { cy: 820 });
		// thẻ video: cùng cỡ / vị trí / bo góc với khung A2 ở frame cắt (181), co tiếp rồi hãm → vật bàn giao
		var k0 = 181 - G1, CW = 600, CH = 780, CY = 900;
		var clip = add(c1, A, "the · clip AI (tram_ai_draft480_A)"); clip.audioEnabled = false; sc(clip, 1350 / A.height * 100 * 1.02); pos(clip, 540, CY); clip.startTime = F(k0) - 0.4;
		var mt = shp(c1, "the · khung"); addRect(mt, { w: 760, h: 1350, r: 40, fill: "#FFFFFF", name: "khung" }); pos(mt, 540, 880); mt.moveBefore(clip);
		var rr = mt.property("ADBE Root Vectors Group").property("khung").property("ADBE Vectors Group").property("ADBE Vector Shape - Rect");
		K(rr.property("ADBE Vector Rect Size"), [[k0, [760, 1350], "x"], [k0 + 8, [CW, CH], "h"]]); K(rr.property("ADBE Vector Rect Roundness"), [[k0, 40, "x"], [k0 + 8, 44, "h"]]); K(P_(mt), [[k0, [540, 880], "x"], [k0 + 8, [540, CY], "h"]]);
		clip.setTrackMatte(mt, TrackMatteType.ALPHA); mt.enabled = false;
		var rim = shp(c1, "the · vien"); addRect(rim, { w: 760, h: 1350, r: 40, stroke: "#DFFFF4", sw: 2.5, strokeOp: 30, name: "vien" }); pos(rim, 540, 880);
		var rv = rim.property("ADBE Root Vectors Group").property("vien").property("ADBE Vectors Group").property("ADBE Vector Shape - Rect");
		K(rv.property("ADBE Vector Rect Size"), [[k0, [760, 1350], "x"], [k0 + 8, [CW, CH], "h"]]); K(rv.property("ADBE Vector Rect Roundness"), [[k0, 40, "x"], [k0 + 8, 44, "h"]]); K(P_(rim), [[k0, [540, 880], "x"], [k0 + 8, [540, CY], "h"]]);
		span(clip, k0, n1); span(mt, k0, n1); span(rim, k0, n1);
		var cardN = nul(c1, "the · rung khi fail"); pos(cardN, 540, CY); clip.parent = cardN; mt.parent = cardN; rim.parent = cardN; span(cardN, 0, n1);
		var ff = 238 - G1;   // "fail"
		K(R_(cardN), [[ff, 0, "x"], [ff + 3, -4, "m"], [ff + 7, 2.5, "m"], [ff + 12, 0, "h"]]);
		var tnt = fx(clip, "ADBE Tint", { "Amount to Tint": 0 }); if (tnt) K(tnt.property("Amount to Tint"), [[ff, 0, "x"], [ff + 4, 70, "h"]]);
		// chữ: "lần gen đầu tiên" trên thẻ, "fail" + icon cảnh báo dưới thẻ
		var t1 = fTxt(c1, "chu lan gen dau tien", "lần gen đầu tiên", { size: 68, x: 540, y: 400 }); wordIn(t1, [198 - G1, 203 - G1, 208 - G1, 214 - G1]); span(t1, 196 - G1, n1);
		var t2 = fTxt(c1, "chu fail", "fail", { size: 150, x: 540 + 60, y: 1470, color: MINT, font: "SFProDisplay-Semibold", track: -20 }); centerAnchor(t2);
		K(S_c(t2), [[ff, s3(135), "x"], [ff + 6, s3(100), "h"]]); K(O_(t2), [[ff - 1, 0, "h"], [ff, 100, "h"]]); var bt2 = blur(t2, 0); K(bt2.property("Blurriness"), [[ff, 18, "x"], [ff + 5, 0, "h"]]); span(t2, ff, n1);
		fx(t2, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 40, "Glow Intensity": 0.4, "Composite Original": 1 });
		var wi = icon(c1, "icon canh bao", "icon_04_warning.png", 540 - 150, 1418, 170); icPop(wi, ff - 2, n1);
		var ic = icon(c1, "icon clapperboard", "icon_01_clapperboard.png", 540 + 300 - 40, CY - 390 + 30, 170); icPop(ic, k0 + 6, n1); K(R_(ic), [[k0 + 6, -20, "x"], [k0 + 14, -8, "h"]]);
		var cam1 = camS(c1, n1, 104, [ff]); var top1 = [cardN, t1, t2, wi, ic]; for (var i = 0; i < top1.length; i++) top1[i].parent = cam1.inner;

		// ================= TỔNG: M1 dưới, A-roll + chữ trên =================
		var lM1 = add(M, c1, "M1 · fail (6,0–8,4)"); lM1.startTime = F(G1); lM1.inPoint = F(G1); lM1.outPoint = F(252);   // span() đặt startTime = 0 → không dùng cho precomp lệch giờ
		// A1 · 0–109 hook: Trâm mờ → nét, đẩy chậm rồi tăng tốc phóng vào cú cắt (phình → phình qua cú drop)
		var a1 = arollIn(M, "A1 · hook (0–3,6)", 0, 109, { zx: 540, zy: 860, zoom: [[0, 100, "m"], [104, 104, "c"], [109, 112, "h"]] });
		var b1 = blur(a1.layer, 0); K(b1.property("Blurriness"), [[0, 34, "h"], [42, 34, "m"], [56, 0, "h"]]);
		// A2 · 109–181 chào: nối đà phóng rồi hãm; cuối co thành thẻ (bàn giao cho thẻ M1)
		var a2 = arollIn(M, "A2 · chao (3,6–6,0)", 109, 181, { zx: 540, zy: 700, zoom: [[109, 100, "x"], [121, 105, "m"], [181, 107, "h"]],
			box: [[109, [1080, 1920], 0, [540, 960], "h"], [173, [1080, 1920], 0, [540, 960], "a"], [181, [760, 1350], 40, [540, 880], "h"]] });
		// chữ A-roll: bóng tối mềm từ dưới + từ khoá ngắn kiểu ref
		var shd = bottomShade(M, 0, 181, { op: 64, top: 52 }); K(O_(shd), [[173, 64, "a"], [181, 0, "h"]]);   // tan dần khi khung A2 co lại (không bật sáng đột ngột)
		var h1 = fTxt(M, "A1 chu cang mo", "càng mờ", { size: 92, x: 540, y: 1420 }); wordIn(h1, [26, 33]); var hb = blur(h1, 3.5); span(h1, 24, 109);   // dòng "mờ" để hơi nhoè: đúng nghĩa
		var h2 = fTxt(M, "A1 chu cang tot", "càng *tốt*", { size: 92, x: 540, y: 1532, em: { color: MINT, mult: 1.0 } }); wordIn(h2, [44, 53]); span(h2, 42, 109);
		try { var d2 = srcText(h2), doc2 = d2.value; var cr = doc2.characterRange(5, 8); cr.font = SFM; cr.fillColor = hex(MINT); cr.fontSize = 92; d2.setValue(doc2); } catch (e6) { log("em tot: " + e6.toString()); }
		outAll([h1, h2], 109, 3);
		var pl = pillGrow(M, "A2 pill tram magentx", "trâm · magentx", 540, 1440, 138, { h: 104, size: 44 }); for (i = 0; i < pl.all.length; i++) { span(pl.all[i], 137, 181); }
		var plN = nul(M, "A2 pill · co theo khung"); pos(plN, 540, 960); pl.bg.parent = plN; pl.t.parent = plN; span(plN, 137, 181); K(S_c(plN), [[173, s3(100), "a"], [181, s3(70), "h"]]); K(P_(plN), [[173, [540, 960], "a"], [181, [540, 880], "h"]]);
		seamBlur(M, 109, 2, 22); seamBlur(M, 181, 2, 20);
		// đoạn test 8,4 s
		var T = newComp("TEST_8s", W, H, 252, "5_SAAS"); var tl = add(T, M, "SAAS"); tl.audioEnabled = false;
		log("SAAS: " + M.numLayers + " layer · M1: " + c1.numLayers + " layer");
		app.project.save();
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("s1");
})();
