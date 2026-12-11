// t2 — PHASE 2 (lần 2, sau feedback Việt 14/11): chữ trên A-roll. Comp "CHU" (1080×1920, nền trong suốt; footage là guide layer, KHÔNG vào bản xuất).
// Việt chê lần 1: chữ quá dày · chữ trắng quá nhỏ · hộp xấu · phải căn chữ TO ở GIỮA, chữ trắng xếp CHÉO 2 góc (trên-trái + dưới-phải, hoặc ngược lại), cả cụm gọn · không cần sub mọi chữ.
// Hệ: mỗi ý 1 cụm = [chữ trắng nhỏ góc trên-trái] + [TỪ KHOÁ to, mint, glow, căn giữa] + [chữ trắng nhỏ góc dưới-phải]. Cỡ nhỏ 74 px ≈ 0,35 cỡ to (bản VML 10_11: ≈ 0,4).
// Kỹ thuật chồng chữ của @ant.lon (reel DfSfE67Mrtf: 2 dòng chồng mép, 1 dòng khoét viền vào dòng kia bằng track matte đảo của bản sao có stroke):
//   với DẤU TIẾNG VIỆT chỉ an toàn khi dòng DƯỚI khoét vào CHÂN dòng trên (dấu của dòng dưới còn nguyên, dòng trên chỉ mất vài khấc ở chân) → dùng ở HOOK.
//   Thử chiều ngược lại thì "càng" bị khoét mất dấu thành "cang" → các cụm khác xếp khít, KHÔNG chồng.
// Cảnh cận (áo kem): không dùng hộp; chữ có bóng đổ đậm 2 lớp để đọc được (o.nen = "bong").
$.evalFile("G:/Duc Viet/MagentX/TRAM/2/QC/_AE/script/jsx/kitT.jsx");
(function () {
	try {
		var c = newComp("CHU", W, H, DUR, "2_CHU"); c.motionBlur = true; c.shutterAngle = 180; c.shutterPhase = -90;
		var g = add(c, findItem("GOC"), "GOC (guide — khong xuat)"); g.guideLayer = true; g.audioEnabled = false;
		var SM = 74, CX = 540, YW = 590, YC = 1318;   // cỡ chữ nhỏ · tâm ngang · đường chân chữ to ở cảnh RỘNG (trên đầu) / cảnh CẬN (ngực)
		var DESC = /[gypqj]|[ạặậẹệịọộợụựỵ]/;         // chữ to có nét / dấu thò dưới chân → dòng nhỏ phía dưới lùi xuống thêm
		// 1 cụm. B = {t, f:'P' Playfair nghiêng | 'F' Futura, size, col, seg,a,b | w, em, dx}; TL / BR = {t, seg,a,b | w, dx, dy}; o: {y, flip, nen, big2:{t,size,seg,a,b,dx,dy}}
		function LK(id, B, TL, BR, f0, f1, o) {
			o = o || {}; var out = [], by = o.y || YW, sm = o.sm || SM, i;
			var bo = { size: B.size, font: B.f == "F" ? FUT : PLAY, color: B.col || MINT, track: B.f == "F" ? -44 : -14, x: CX + (B.dx || 0), y: by, al: "c", em: B.em };
			var bl = tline(c, id + " TO " + B.t.replace(/\*/g, ""), B.t, bo), rb = rect(bl), pb = T(bl).property("ADBE Position").value;
			var Lx = pb[0] + rb.l, Rx = Lx + rb.w, top = by + rb.t, wB = B.w || wf(B.seg, B.a, B.b);
			var under = (o.big2 ? (o.big2.dy + o.big2.size * 0.24) : (DESC.test(B.t) ? B.size * 0.2 : 0));
			function small(q, corner, nm) {   // corner: 'tl' | 'tr' | 'bl' | 'br'
				var topSide = corner.charAt(0) == "t", left = corner.charAt(1) == "l";
				var so = { size: sm, font: FUT, color: KEM, track: -26, x: (left ? Lx - 4 : Rx + 4) + (q.dx || 0), y: (topSide ? top - 12 : by + under + sm * 0.98) + (q.dy || 0), al: left ? "l" : "r", em: q.em };
				var l = tline(c, id + " nho " + nm + " " + q.t, q.t, so), w = q.w || wf(q.seg, q.a, q.b);
				reveal(l, w, { dy: 12, blur: 7, dur: 5 }); shade(l, 100, 0, 14); if (o.nen == "bong") shade(l, 100, 0, 44);
				span(l, Math.max(f0, w[0] - 1), f1); out.push(l); return l;
			}
			if (TL) small(TL, o.flip ? "tr" : "tl", "tren");
			if (BR) small(BR, o.flip ? "bl" : "br", "duoi");
			// chữ TO: hiện theo từ + glow dày kiểu VML (loé lúc đáp)
			reveal(bl, wB, { dy: B.size * 0.09, blur: 14, dur: 6, scale: 116 });
			// dòng to thứ 2 (chỉ hook): Futura trắng nằm dưới, dấu của nó chồng lên chân dòng trên và KHOÉT viền vào dòng trên (kỹ thuật ant.lon, chiều an toàn cho dấu).
			// Matte = BẢN SAO CHÍNH LỚP dòng dưới (copyToComp giữ nguyên vị trí + căn lề + animator → khớp tuyệt đối; bản đầu tạo chữ mới bằng txt() bị lệch nửa bề ngang),
			// nở viền bằng stroke góc TRÒN (stroke miter mặc định cho gai nhọn ở dấu; Simple Choker thì không nở đúng số px).
			// Khoét TRƯỚC, glow + bóng SAU (dòng trên + matte nằm trong precomp "TOP id") → quầng sáng không bị cắt cứng.
			var b2 = null, w2 = null;
			if (o.big2) {
				var q2 = o.big2, o2 = { size: q2.size, font: FUT, color: KEM, track: -46, x: CX + (q2.dx || 0), y: by + q2.dy, al: "c" };
				b2 = tline(c, id + " TO2 " + q2.t, q2.t, o2); w2 = q2.w || wf(q2.seg, q2.a, q2.b);
				reveal(b2, w2, { dy: q2.size * 0.09, blur: 14, dur: 6, scale: 116 });
				var k2 = newComp("KO " + id, W, H, DUR, "2_CHU-KO"); b2.copyToComp(k2); var d2 = k2.layer(1); d2.name = "ban sao dong duoi (no vien)";
				var khe = q2.khe || q2.size * 0.045, sp2 = srcText(d2), doc2 = sp2.value;   // khe = bề rộng viền hở quanh chữ dòng dưới (px); stroke nằm giữa mép chữ nên rộng 2 × khe
				doc2.applyStroke = true; doc2.strokeColor = [1, 1, 1]; doc2.strokeWidth = khe * 2; try { doc2.strokeOverFill = true; } catch (e2) { }
				try { doc2.lineJoin = LineJoinType.LINE_JOIN_ROUND; } catch (e3) { log("lineJoin: " + e3.toString()); } sp2.setValue(doc2);   // góc tròn: không còn gai miter ở dấu
				var t2 = newComp("TOP " + id, W, H, DUR, "2_CHU-KO"); bl.copyToComp(t2); var tl = t2.layer(1);
				var m2 = add(t2, k2, "KO (matte dao)"); m2.enabled = false; try { m2.audioEnabled = false; } catch (e0) { } tl.setTrackMatte(m2, TrackMatteType.ALPHA_INVERTED);
				var nm = bl.name; bl.remove(); bl = add(c, t2, nm + " (da khoet)"); try { bl.audioEnabled = false; } catch (e1) { } bl.moveAfter(b2);
			}
			var gw = fx(bl, "ADBE Glo2", { "Glow Threshold": 42, "Glow Radius": B.size * 0.26, "Glow Intensity": 0.8, "Composite Original": 1 });
			if (gw) { var gk = []; for (i = 0; i < wB.length; i++) { gk.push([wB[i], 2.1, "o"]); gk.push([wB[i] + 5, 0.85, "h"]); } K(gw.property("Glow Intensity"), gk); }
			shade(bl, 46, 0, 64); if (o.nen == "bong") { shade(bl, 100, 0, 30); shade(bl, 90, 0, 90); }
			span(bl, Math.max(f0, wB[0] - 1), f1); out.push(bl);
			if (b2) {
				fx(b2, "ADBE Glo2", { "Glow Threshold": 45, "Glow Radius": q2.size * 0.2, "Glow Intensity": 0.35, "Composite Original": 1 }); shade(b2, 60, 0, 44);
				span(b2, Math.max(f0, w2[0] - 1), f1); out.push(b2);
			}
			var vis = []; for (i = 0; i < out.length; i++) if (out[i].enabled) vis.push(out[i]);
			if (o.out !== 0) outAll(vis, f1, o.out === undefined ? 4 : o.out);   // out: 0 = giữ nguyên tới frame cuối (CTA), không tan
			group(c, id + " CUM", out, CX, by - B.size * 0.3, f0, f1, 1.0);
			return out;
		}

		// ===== 0,0–3,6 · HOOK (rộng): 2 dòng to chồng nhau kiểu "outline / effect" của ant.lon =====
		LK("H1", { t: "càng mờ", f: "P", size: 210, seg: "S01", a: 3, b: 4, dx: -14 }, { t: "video AI mà", seg: "S01", a: 0, b: 2 }, { t: "nghe sai sai ha.", seg: "S01", a: 8, b: 11, dx: 30 },
			0, 109, { y: 458, out: 3, big2: { t: "càng tốt", size: 176, seg: "S01", a: 6, b: 7, dx: 10, dy: 118 } });
		// ===== 4,3–6,0 · chào (cận) =====
		LK("N2", { t: "trâm", f: "P", size: 236, seg: "S02", a: 4, b: 4 }, { t: "mình là", seg: "S02", a: 2, b: 3 }, { t: "đến từ magentx", seg: "S02", a: 5, b: 7 }, 127, 181, { y: YC, out: 3, nen: "bong" });
		// ===== 6,6–8,4 (rộng) =====
		LK("F3", { t: "fail", f: "F", size: 280, seg: "S03", a: 11, b: 11 }, { t: "lần gen đầu tiên", seg: "S03", a: 3, b: 6, dx: -150 }, null, 196, 252, { y: 620 });
		// ===== 10,8–13,1 (rộng) =====
		LK("K3", { t: "seedance 2.5", f: "F", size: 128, seg: "S03", a: 30, b: 31 }, { t: "kể cả model xịn như", seg: "S03", a: 22, b: 29, w: [324, 327, 344, 352, 357] }, null, 324, 392, { y: 590, out: 3 });
		// ===== 13,8–15,4 (cận) =====
		LK("B4", { t: "chất lượng thấp", f: "P", size: 138, seg: "S04", a: 7, b: 9 }, { t: "cứ thử bản", seg: "S04", a: 3, b: 6, w: [413, 422, 429] }, { t: "trước", seg: "S04", a: 10, b: 10 }, 411, 461, { y: YC, out: 3, nen: "bong" });
		// ===== 15,9–17,2 và 17,3–18,7 (rộng) =====
		LK("D5", { t: "đúng cách", f: "P", size: 208, seg: "S05", a: 5, b: 6 }, { t: "thử cũng phải", seg: "S05", a: 2, b: 4 }, null, 476, 516, { y: 590 });
		LK("M5", { t: "mất tiền", f: "P", size: 214, seg: "S05", a: 11, b: 12 }, null, { t: "2 lần á nha.", seg: "S05", a: 13, b: 16 }, 519, 562, { y: 580 });
		// ===== 27,5–29,1 và 29,1–30,6 (cận) =====
		LK("S6a", { t: "bản nháp", f: "P", size: 214, seg: "S07", a: 8, b: 9 }, { t: "anh hiếu chỉ mình", seg: "S07", a: 2, b: 5 }, null, 826, 874, { y: YC, nen: "bong" });
		LK("S6b", { t: "5 *lần*", f: "F", size: 232, seg: "S07", a: 13, b: 14, em: { color: MINT, mult: 1.0 } }, { t: "rẻ hơn khoảng", seg: "S07", a: 10, b: 12 }, null, 874, 918, { y: YC, out: 3, nen: "bong" });
		// ===== 37,7–39,0 (cận) =====
		LK("B8", { t: "chưa đủ", f: "P", size: 220, seg: "S09", a: 7, b: 8 }, { t: "nhiêu đó thôi thì", seg: "S09", a: 3, b: 6 }, null, 1131, 1171, { y: YC, out: 3, nen: "bong" });
		// ===== 43,0–44,2 (rộng): logo AI MEDIA MASTERY căn giữa =====
		var lg = findItem("Typo-07.png") || importFile("G:/Duc Viet/MagentX/Typo/Typo-07.png", "0_FOOTAGE"); var ll = add(c, lg, "A9 logo AI MEDIA MASTERY");
		var k9 = 700 / lg.width * 100; pos(ll, 540, 500);
		K(S_c(ll), [[1289, s3(k9 * 1.22), "x"], [1297, s3(k9), "s"], [1325, s3(k9 * 1.03), "h"]]); K(O_(ll), [[1289, 0, "l"], [1292, 100, "h"], [1322, 100, "a"], [1326, 0, "h"]]);
		var bl9 = blur(ll, 0); K(bl9.property("Blurriness"), [[1289, 30, "x"], [1294, 0, "h"]]); shade(ll, 46, 0, 60); span(ll, 1289, 1326);
		// ===== 49,0–52,4 (cận): 3 cụm nối nhau cùng 1 chỗ =====
		LK("X1", { t: "đúng chỗ", f: "P", size: 214, seg: "S12", a: 1, b: 2 }, { t: "sửa", seg: "S12", a: 0, b: 0 }, null, 1471, 1498, { y: YC, out: 3, nen: "bong" });
		LK("X2", { t: "ít lần", f: "P", size: 226, seg: "S12", a: 4, b: 5 }, { t: "thử", seg: "S12", a: 3, b: 3 }, null, 1498, 1535, { y: YC, out: 3, nen: "bong" });
		LK("X3", { t: "tiết kiệm", f: "P", size: 206, seg: "S12", a: 10, b: 11 }, { t: "vậy mới là", seg: "S12", a: 7, b: 9 }, { t: "thiệt nha.", seg: "S12", a: 12, b: 13 }, 1535, 1572, { y: YC, out: 2, nen: "bong" });
		// ===== 52,5–55,8 · CTA (rộng) =====
		LK("C11", { t: "nhắn tin", f: "P", size: 224, seg: "S13", a: 2, b: 3 }, { t: "và hãy", seg: "S13", a: 0, b: 1 }, { t: "cho tụi mình", seg: "S13", a: 4, b: 6 }, 1575, 1675, { y: 580, out: 0 });
		log("CHU: " + c.numLayers + " layer");
		var xem = newComp("XEM_P2", W, H, DUR, "9_XEM"); add(xem, findItem("GOC"), "GOC"); var cl = add(xem, c, "CHU"); cl.audioEnabled = false;
		app.project.save();
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("t2");
})();
