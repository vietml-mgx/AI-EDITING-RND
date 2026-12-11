// t2c — PHASE 2 lần 3 (feedback Việt 14/11 chiều). Comp "CHU" (1080×1920, nền trong suốt; footage là guide layer, KHÔNG vào bản xuất).
// Việt dặn: chữ TRẮNG = SF Pro Display Bold, chữ sát nhau · chữ XANH vẫn Playfair Display (nghiêng) + viền mềm (gaussian nhẹ) + glow · KHÔNG shadow cho mọi chữ
//   · cả clip dùng kỹ thuật CHỒNG CHỮ của ant.lon · chữ chỉ ở TRÊN ĐẦU phần hook, còn lại nằm DƯỚI CẰM · animation chữ đa dạng hơn.
// Chồng chữ (reel ant.lon DfSfE67Mrtf): 2 dòng chồng mép; lớp nằm TRƯỚC giữ nguyên, lớp nằm SAU bị khoét 1 viền hở theo hình lớp trước (track matte đảo của bản sao có stroke).
//   Ant.lon cho dòng TRÊN nằm trước; với dấu tiếng Việt thì dòng DƯỚI phải nằm trước (dấu của dòng dưới còn nguyên, dòng trên chỉ mất khấc ở chân) → luật ở đây: DÒNG DƯỚI ĐÈ DÒNG TRÊN.
// Matte = bản sao CHÍNH lớp trước (copyToComp: khớp vị trí + animator) + stroke góc tròn + blur nhẹ (viền khoét mềm). Khoét TRƯỚC, blur viền + glow SAU.
$.evalFile("G:/Duc Viet/MagentX/TRAM/2/QC/_AE/script/jsx/kitT.jsx");
(function () {
	try {
		var SF = "SFProDisplay-Semibold", BOLDK = 0.015;   // AE KHÔNG nạp được file SF-Pro-Display-Bold.otf của máy (file gắn usWeightClass 600, trùng Semibold → AE chỉ giữ Semibold). Đo nét thật: Semibold + viền cùng màu rộng 0,015 × cỡ chữ = đúng độ đậm của Bold.
		try { purgeFolder("2_CHU-KO"); } catch (e0) { }
		var c = newComp("CHU", W, H, DUR, "2_CHU"); c.motionBlur = true; c.shutterAngle = 180; c.shutterPhase = -90;
		var g = add(c, findItem("GOC"), "GOC (guide — khong xuat)"); g.guideLayer = true; g.audioEnabled = false;
		var SM = 80, CX = 540, YH = 458, YW = 1368, YC = 1300;   // cỡ chữ trắng · tâm ngang · đường chân TỪ KHOÁ: hook (trên đầu) / cảnh rộng (dưới cằm) / cảnh cận (dưới cằm)
		var TRW = -28, TRK = -14, KN = 0, KN_LOG = 0, fontLogged = false;

		// ---------- tiện ích ----------
		function selExp(a, by, code) {   // by: 1 ký tự · 2 ký tự không tính dấu cách · 3 từ · 4 dòng
			var sel = a.property("ADBE Text Selectors").addProperty("ADBE Text Expressible Selector");
			try { sel.property("ADBE Text Range Type2").setValue(by); } catch (e1) { log("selExp basedOn: " + e1.toString()); }
			try { sel.property("ADBE Text Expressible Amount").expression = code; } catch (e2) { log("selExp amount: " + e2.toString()); }
			return sel;
		}
		function pre(T, dur) { return "var T = [" + T.join(",") + "]; var i = Math.min(textIndex - 1, T.length - 1); var k = (time * " + FPS + " - T[i]) / " + dur + "; k = Math.max(0, Math.min(1, k)); "; }
		function charT(text, wfr, step) {   // mốc frame cho từng ký tự (không tính dấu cách): từ thứ j bắt đầu ở wfr[j], mỗi ký tự cách nhau 'step' frame
			var ws = text.split(" "), T = [];
			for (var j = 0; j < ws.length; j++) for (var i = 0; i < ws[j].length; i++) T.push(Math.round((wfr[Math.min(j, wfr.length - 1)] + i * step) * 100) / 100);
			return T;
		}
		function white(name, q, x, y, al, size) {
			var l = tline(c, name, q.t, { size: size, font: SF, color: KEM, track: q.track === undefined ? TRW : q.track, x: x, y: y, al: al });
			var sp0 = srcText(l), d0 = sp0.value; d0.applyStroke = true; d0.strokeColor = hex(KEM); d0.strokeWidth = size * BOLDK; try { d0.strokeOverFill = false; } catch (e1) { } try { d0.lineJoin = LineJoinType.LINE_JOIN_ROUND; } catch (e2) { } sp0.setValue(d0);
			if (!fontLogged) { fontLogged = true; log("font chu trang AE nhan: " + srcText(l).value.font + " | file: " + (function () { try { return app.fonts.getFontsByPostScriptName(SF)[0].location; } catch (e3) { return "?"; } })()); }
			return l;
		}
		// khoét 'victim' (lớp SAU) theo hình 'front' (lớp TRƯỚC) với viền hở khe px → trả về lớp precomp thay cho victim
		function knock(victim, front, khe) {
			KN++; var tag = KN + " " + victim.name.substr(0, 22);
			var k = newComp("KO " + tag, W, H, DUR, "2_CHU-KO"); front.copyToComp(k); var d = k.layer(1); d.name = "ban sao lop truoc (no vien)";
			var sp = srcText(d), doc = sp.value, base = doc.applyStroke ? doc.strokeWidth : 0; doc.applyStroke = true; doc.strokeColor = [1, 1, 1]; doc.strokeWidth = khe * 2 + base; try { doc.strokeOverFill = true; } catch (e1) { }
			try { doc.lineJoin = LineJoinType.LINE_JOIN_ROUND; } catch (e2) { log("lineJoin: " + e2.toString()); } sp.setValue(doc);
			fx(d, "ADBE Gaussian Blur 2", { "Blurriness": khe * 0.5, "Repeat Edge Pixels": 0 });   // viền khoét mềm
			var t = newComp("TOP " + tag, W, H, DUR, "2_CHU-KO"); victim.copyToComp(t); var tl = t.layer(1);
			var m = add(t, k, "KO (matte dao)"); m.enabled = false; try { m.audioEnabled = false; } catch (e3) { } tl.setTrackMatte(m, TrackMatteType.ALPHA_INVERTED);
			var nm = victim.name; victim.remove(); var nl = add(c, t, nm + " (da khoet)"); try { nl.audioEnabled = false; } catch (e4) { }
			return nl;
		}

		// ---------- ANIMATION TỪ KHOÁ (đa dạng — tham khảo Pinterest "unique text animation": mask rise editorial, bar wipe "The Titles", outline → fill, roll, đếm số) ----------
		// mỗi hàm nhận lớp chữ l (chưa có effect) và trả về { extra: [lớp phụ], post: function(L) áp effect lên lớp cuối }
		var AN = {
			rise: function (l, q, w) { reveal(l, w, { dy: q.size * 0.09, blur: q.blur0 || 14, dur: q.dur || 6, scale: 116 }); return {}; },
			// trượt lên từ sau mặt nạ, từng từ, nét căng (kiểu tiêu đề editorial)
			mask: function (l, q, w) {
				var r = rect(l), a = _anim(l, "TRUOT LEN SAU MAT NA"); _aprop(a, "ADBE Text Position 3D", [0, r.h + 24, 0]);
				selExp(a, 3, pre(w, 8) + "k = 1 - Math.pow(1 - k, 4); var v = 100 * (1 - k); [v, v, v]");
				var m = l.property("ADBE Mask Parade").addProperty("ADBE Mask Atom"), s = new Shape(), b = r.t + r.h + 5;
				s.vertices = [[r.l - 80, r.t - 80], [r.l + r.w + 80, r.t - 80], [r.l + r.w + 80, b], [r.l - 80, b]]; s.closed = true; m.property("ADBE Mask Shape").setValue(s);
				return {};
			},
			// giãn chữ → khép lại + nhoè → nét (từ giữa khối)
			track: function (l, q, w, ctx) {
				var sp = srcText(l), d = sp.value; d.justification = ParagraphJustification.CENTER_JUSTIFY; sp.setValue(d); var r2 = rect(l), p = P_(l).value; pos(l, ctx.Lx - r2.l, p[1]);
				var a = _anim(l, "KHEP CHU"); _aprop(a, "ADBE Text Tracking Amount", q.tr0 || 110); _aprop(a, "ADBE Text Opacity", 0); _aprop(a, "ADBE Text Blur", [14, 2]);
				selExp(a, 3, pre(w, 10) + "k = 1 - Math.pow(1 - k, 3.4); var v = 100 * (1 - k); [v, v, v]");
				return {};
			},
			// đập xuống rồi lệch nghiêng như tấm biển hỏng ("fail")
			slam: function (l, q, w) {
				var f = w[0]; centerAnchor(l); var p = P_(l).value;
				K(S_c(l), [[f, s3(172), "x"], [f + 4, s3(100), "h"]]); K(O_(l), [[f - 1, 0, "h"], [f, 100, "h"]]);
				K(R_(l), [[f + 6, 0, "a"], [f + 9, -6.5, "x"], [f + 14, -4.5, "h"]]); K(P_(l), [[f + 6, [p[0], p[1]], "a"], [f + 9, [p[0] - 6, p[1] + 14], "h"]]);
				return { post: function (L) { var b = blur(L, 0); K(b.property("Blurriness"), [[f, 22, "x"], [f + 4, 0, "h"]]); } };
			},
			// vạch mảnh quét ngang, chữ hiện theo sau vạch
			wipe: function (l, q, w, ctx) {
				var ws = q.t.split(" "), T = [], pk = [], cy = ctx.by - q.size * 0.3, acc = "", xs = ctx.Lx - 14, j, i;
				for (j = 0; j < ws.length; j++) {   // mỗi từ: vạch quét qua đúng lúc từ đó được nói
					var f = w[Math.min(j, w.length - 1)], dd = Math.min(6, ws[j].length * 0.7);
					for (i = 0; i < ws[j].length; i++) T.push(Math.round((f + i * dd / ws[j].length) * 100) / 100);
					acc += (j ? " " : "") + ws[j]; var tmp = tline(c, "tmp", acc, ctx.bo), xe = ctx.Lx + rect(tmp).w + 14; tmp.remove();
					pk.push([f - 1, [xs, cy], "l"]); pk.push([Math.round(f + dd), [xe, cy], "h"]); xs = xe;
				}
				var a = _anim(l, "HIEN SAU VACH"); _aprop(a, "ADBE Text Opacity", 0); _aprop(a, "ADBE Text Position 3D", [-16, 0, 0]); _aprop(a, "ADBE Text Blur", [8, 0]);
				selExp(a, 2, pre(T, 2.5) + "k = 1 - Math.pow(1 - k, 2); var v = 100 * (1 - k); [v, v, v]");
				var bar = solid(c, ctx.id + " vach quet", MINT, 6, Math.round(q.size * 0.9)), e = pk[pk.length - 1][0];
				K(P_(bar), pk); K(O_(bar), [[w[0] - 2, 0, "h"], [w[0] - 1, 100, "h"], [e, 100, "l"], [e + 3, 0, "h"]]);
				fx(bar, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 26, "Glow Intensity": 1.2, "Composite Original": 1 });
				return { extra: [bar] };
			},
			// hiện ở dạng vỡ ô (chất lượng thấp) rồi nét dần
			mosaic: function (l, q, w) {
				reveal(l, w, { dy: 0, blur: 0, dur: 2 }); var f = w[0], e = w[w.length - 1];
				return { post: function (L) {
					var mz = fx(L, "ADBE Mosaic", { "Horizontal Blocks": 1080, "Vertical Blocks": 1920, "Sharp Colors": 1 });
					if (mz) { var hk = [[f - 1, 34, "h"], [f + 3, 52, "h"], [e, 80, "h"], [e + 3, 130, "h"], [e + 6, 1080, "h"]], vk = [];
						for (var i = 0; i < hk.length; i++) vk.push([hk[i][0], Math.round(hk[i][1] * 1920 / 1080), "h"]);
						K(mz.property("Horizontal Blocks"), hk); K(mz.property("Vertical Blocks"), vk); }
				} };
			},
			// viền nét mảnh hiện trước (bản nháp), rồi đổ đặc
			outline: function (l, q, w) {
				var dup = l.duplicate(); dup.name = l.name + " (vien)"; var sp = srcText(dup), d = sp.value; d.applyFill = false; d.applyStroke = true; d.strokeColor = hex(MINT); d.strokeWidth = 3; sp.setValue(d);
				var we = []; for (var i = 0; i < w.length; i++) we.push(w[i] - 6);
				reveal(dup, we, { dy: 0, blur: 0, dur: 3, scale: 108 }); var e = w[w.length - 1]; K(O_(dup), [[e + 1, 100, "a"], [e + 6, 0, "h"]]);
				reveal(l, w, { dy: 0, blur: 10, dur: 5 });
				return { extra: [dup] };
			},
			// số nhảy 1 → 5
			count: function (l, q, w) {
				reveal(l, w, { dy: q.size * 0.09, blur: 12, dur: 5, scale: 116 });
				try { srcText(l).expression = "var f = time * " + FPS + ", n = " + q.n + "; if (f < " + (w[0] + 9) + ") n = Math.max(1, Math.min(" + q.n + ", 1 + Math.floor((f - " + w[0] + ") / 1.8))); n + \"" + q.t.replace(/^\d+/, "") + "\""; } catch (e1) { log("count expr: " + e1.toString()); }
				return {};
			},
			// trượt từ trái vào, vượt nhẹ rồi khớp đúng chỗ
			snap: function (l, q, w) {
				var a = _anim(l, "TRUOT VAO KHOP"); _aprop(a, "ADBE Text Position 3D", [-q.size * 0.5, 0, 0]);
				selExp(a, 3, pre(w, 9) + "var s = 2.1, u = k - 1; var e = 1 + (s + 1) * u * u * u + s * u * u; var v = 100 * (1 - e); [v, v, v]");
				var a2 = _anim(l, "HIEN"); _aprop(a2, "ADBE Text Opacity", 0); _aprop(a2, "ADBE Text Blur", [18, 0]);
				selExp(a2, 3, pre(w, 5) + "k = 1 - Math.pow(1 - k, 2); var v = 100 * (1 - k); [v, v, v]");
				return {};
			},
			// từng ký tự cuộn lên, nhoè dọc
			roll: function (l, q, w) {
				var T = charT(q.t, w, 0.8), a = _anim(l, "CUON LEN"); _aprop(a, "ADBE Text Position 3D", [0, q.size * 0.85, 0]); _aprop(a, "ADBE Text Opacity", 0); _aprop(a, "ADBE Text Blur", [0, 22]);
				selExp(a, 2, pre(T, 6) + "k = 1 - Math.pow(1 - k, 4); var v = 100 * (1 - k); [v, v, v]");
				return {};
			},
			// gõ từng ký tự có con trỏ (nhắn tin)
			type: function (l, q, w, ctx) {
				var T = charT(q.t, w, 1.4), a = _anim(l, "GO CHU"); _aprop(a, "ADBE Text Opacity", 0);
				selExp(a, 2, pre(T, 1) + "var v = k >= 1 ? 0 : 100; [v, v, v]");
				var car = solid(c, ctx.id + " con tro", MINT, 7, Math.round(q.size * 0.74)), cy = ctx.by - q.size * 0.27, pk = [[T[0] - 9, [ctx.Lx - 12, cy], "h"]], n = 0, idx;
				for (idx = 0; idx < q.t.length; idx++) { if (q.t.charAt(idx) == " ") continue; var tmp = tline(c, "tmp", q.t.substring(0, idx + 1), ctx.bo), rw = rect(tmp).w; tmp.remove(); pk.push([Math.round(T[n]), [ctx.Lx + rw + 12, cy], "h"]); n++; }
				var uniq = [], last = -999; for (var i = 0; i < pk.length; i++) { if (pk[i][0] <= last) pk[i][0] = last + 1; last = pk[i][0]; uniq.push(pk[i]); }
				K(P_(car), uniq); var e = uniq[uniq.length - 1][0];
				K(O_(car), [[T[0] - 9, 100, "h"], [T[0] - 5, 0, "h"], [T[0] - 1, 100, "h"], [e + 7, 0, "h"], [e + 13, 100, "h"], [e + 19, 0, "h"], [e + 25, 100, "h"], [e + 31, 0, "h"]]);
				fx(car, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 22, "Glow Intensity": 1.0, "Composite Original": 1 });
				return { extra: [car] };
			}
		};
		// rơi từng ký tự lúc ra (mất tiền)
		function fallOut(l, q, f1) {
			var a = _anim(l, "ROI RA"); _aprop(a, "ADBE Text Position 3D", [0, q.size * 0.55, 0]); _aprop(a, "ADBE Text Opacity", 0); _aprop(a, "ADBE Text Rotation", 16); _aprop(a, "ADBE Text Blur", [0, 10]);
			selExp(a, 2, "var k = (time * " + FPS + " - (" + (f1 - 12) + " + (textIndex - 1) * 0.9)) / 6; k = Math.max(0, Math.min(1, k)); k = k * k; var v = 100 * k; [v, v, v]");
		}

		// ---------- 1 CỤM ----------
		// K = {t, size, seg,a,b | w, dx, an: kiểu animation, ...}; TL / BR = {t, seg,a,b | w, dx, dy, size, ov (px chồng; 0 = không chồng), front (TL đè lên từ khoá)}
		// o: {y, out, khe, big2: {t, size, seg,a,b, dx, dy}}
		function LK(id, Kq, TL, BR, f0, f1, o) {
			o = o || {}; var out = [], by = o.y || YW, i, khe = o.khe || 5.5;
			var bo = { size: Kq.size, font: PLAY, color: Kq.col || MINT, track: TRK, x: CX + (Kq.dx || 0), y: by, al: "c" };
			var kl = tline(c, id + " TO " + Kq.t, Kq.t, bo), rb = rect(kl), pb = P_(kl).value;
			var Lx = pb[0] + rb.l, Rx = Lx + rb.w, top = by + rb.t, wB = Kq.w || wf(Kq.seg, Kq.a, Kq.b);
			var ctx = { id: id, Lx: Lx, Rx: Rx, by: by, top: top, bo: bo };
			var tlL = null, brL = null, b2 = null, w2 = null;
			if (TL) {
				var st = TL.size || SM, ovT = TL.ov === undefined ? st * 0.27 : TL.ov;
				tlL = white(id + " tren " + TL.t, TL, Lx + (TL.dx || 0), top + ovT + (TL.dy || 0), "l", st);
				reveal(tlL, TL.w || wf(TL.seg, TL.a, TL.b), { dy: 12, blur: 6, dur: 4 });
			}
			if (o.big2) {
				var q2 = o.big2;
				b2 = white(id + " TO2 " + q2.t, q2, CX + (q2.dx || 0), by + q2.dy, "c", q2.size); w2 = q2.w || wf(q2.seg, q2.a, q2.b);
				AN.mask(b2, q2, w2);
			}
			if (BR) {
				var sb = BR.size || SM, ovB = BR.ov === undefined ? sb * 0.24 : BR.ov, base = b2 ? (by + o.big2.dy + o.big2.size * 0.26) : by;
				brL = white(id + " duoi " + BR.t, BR, Rx + (BR.dx || 0), base + sb * 0.74 - ovB + (BR.dy || 0), "r", sb);
				reveal(brL, BR.w || wf(BR.seg, BR.a, BR.b), { dy: 12, blur: 6, dur: 4 });
			}
			// animation từ khoá
			var res = (AN[Kq.an || "rise"])(kl, Kq, wB, ctx) || {};
			if (Kq.fall) fallOut(kl, Kq, f1);
			// khoét: dòng dưới đè dòng trên
			if (tlL && !(TL.ov === 0)) { if (TL.front) kl = knock(kl, tlL, khe); else tlL = knock(tlL, kl, khe); }
			if (b2) kl = knock(kl, b2, o.khe2 || 8);
			else if (brL && !(BR.ov === 0) && !(TL && TL.front)) kl = knock(kl, brL, khe);
			// chữ xanh: viền mềm (gaussian nhẹ) + glow, loé lúc từng từ đáp. KHÔNG shadow.
			if (res.post) res.post(kl);
			// "blur viền bằng gaussian blur nhẹ, feather 50%": Gaussian Blur ~2 % cỡ chữ ở Effect Opacity 50 % (Compositing Options) → lõi chữ vẫn nét, mép mềm lan 50 %
			var gb = fx(kl, "ADBE Gaussian Blur 2", { "Blurriness": Kq.size * 0.022, "Repeat Edge Pixels": 0 }), eo = null;
			try { eo = gb.property("ADBE Effect Built In Params").property("ADBE Effect Mask Opacity"); } catch (e5) { }
			if (!eo) try { eo = gb.property("Compositing Options").property("Effect Opacity"); } catch (e6) { }
			if (eo) { eo.setValue(50); if (!KN_LOG) { KN_LOG = 1; log("feather: Effect Opacity = 50 %"); } } else { gb.property("Blurriness").setValue(Math.max(1.1, Kq.size * 0.0075)); log("khong tim thay Effect Opacity → blur nhe toan phan"); }
			var gw = fx(kl, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": Kq.size * 0.3, "Glow Intensity": 0.95, "Composite Original": 1 });
			if (gw) { var gk = []; for (i = 0; i < wB.length; i++) { gk.push([wB[i], 2.3, "o"]); gk.push([wB[i] + 6, 0.95, "h"]); } K(gw.property("Glow Intensity"), gk); }
			var all = [kl]; if (tlL) all.push(tlL); if (brL) all.push(brL); if (b2) all.push(b2); if (res.extra) for (i = 0; i < res.extra.length; i++) all.push(res.extra[i]);
			for (i = 0; i < all.length; i++) span(all[i], f0, f1);
			if (o.out !== 0) { var fade = []; for (i = 0; i < all.length; i++) if (!(Kq.fall && all[i] === kl)) fade.push(all[i]); outAll(fade, f1, o.out === undefined ? 4 : o.out); }
			group(c, id + " CUM", all, CX, by - Kq.size * 0.3, f0, f1, 1.0);
			kl.moveToEnd();
			return all;
		}

		// ===== 0,0–3,6 · HOOK (rộng, TRÊN ĐẦU): "càng mờ" vào nhoè → nét; "càng tốt" trượt lên nét căng, đè lên chân "càng mờ" =====
		LK("H1", { t: "càng mờ", size: 210, seg: "S01", a: 3, b: 4, dx: -14, an: "rise", blur0: 34, dur: 10 }, { t: "video AI mà", seg: "S01", a: 0, b: 2, size: 66, ov: 0, dy: -14 }, { t: "nghe sai sai ha.", seg: "S01", a: 8, b: 11, size: 66, ov: 0, dx: 30, dy: 16 },
			0, 109, { y: YH, out: 3, big2: { t: "càng tốt", size: 156, seg: "S01", a: 6, b: 7, dx: 14, dy: 116 } });
		// ===== 4,3–6,0 · chào (cận) =====
		LK("N2", { t: "trâm", size: 240, seg: "S02", a: 4, b: 4, an: "track" }, { t: "mình là", seg: "S02", a: 2, b: 3, size: 96 }, { t: "đến từ magentx", seg: "S02", a: 5, b: 7 }, 127, 181, { y: YC, out: 3 });
		// ===== 6,6–8,4 (rộng) =====
		LK("F3", { t: "fail", size: 300, seg: "S03", a: 11, b: 11, an: "slam" }, { t: "lần gen đầu tiên", seg: "S03", a: 3, b: 6, dx: -120 }, null, 196, 252, { y: YW + 20 });
		// ===== 11,4–13,1 (rộng) =====
		LK("K3", { t: "seedance 2.5", size: 150, seg: "S03", a: 30, b: 31, an: "wipe" }, { t: "model xịn như", w: [344, 352, 357] }, null, 342, 392, { y: YW - 20, out: 3 });
		// ===== 13,8–15,4 (cận) =====
		LK("B4", { t: "chất lượng thấp", size: 142, seg: "S04", a: 7, b: 9, an: "mosaic" }, { t: "cứ thử bản", w: [413, 422, 429] }, { t: "trước", seg: "S04", a: 10, b: 10, size: 96 }, 411, 461, { y: YC - 20, out: 3 });
		// ===== 15,9–17,2 và 17,3–18,7 (rộng) =====
		LK("D5", { t: "đúng cách", size: 208, seg: "S05", a: 5, b: 6, an: "mask" }, { t: "thử cũng phải", seg: "S05", a: 2, b: 4 }, null, 476, 516, { y: YW });
		LK("M5", { t: "mất tiền", size: 214, seg: "S05", a: 11, b: 12, an: "rise", fall: true }, null, { t: "2 lần á nha.", seg: "S05", a: 13, b: 16 }, 519, 562, { y: YW - 20 });
		// ===== 27,5–29,1 và 29,1–30,6 (cận) =====
		LK("S6a", { t: "bản nháp", size: 214, seg: "S07", a: 8, b: 9, an: "outline" }, { t: "anh hiếu chỉ mình", seg: "S07", a: 2, b: 5, size: 76 }, null, 826, 874, { y: YC });
		LK("S6b", { t: "5 lần", size: 240, seg: "S07", a: 13, b: 14, an: "count", n: 5 }, { t: "rẻ hơn khoảng", seg: "S07", a: 10, b: 12 }, null, 874, 918, { y: YC, out: 3 });
		// ===== 37,7–39,0 (cận) =====
		LK("B8", { t: "chưa đủ", size: 220, seg: "S09", a: 7, b: 8, an: "roll" }, { t: "nhiêu đó thôi thì", seg: "S09", a: 3, b: 6, size: 76 }, null, 1131, 1171, { y: YC, out: 3 });
		// ===== 43,0–44,2 (rộng): logo AI MEDIA MASTERY, dưới cằm =====
		var lg = findItem("Typo-07.png") || importFile("G:/Duc Viet/MagentX/Typo/Typo-07.png", "0_FOOTAGE"); var ll = add(c, lg, "A9 logo AI MEDIA MASTERY");
		var k9 = 640 / lg.width * 100; pos(ll, 540, 1300);
		K(S_c(ll), [[1289, s3(k9 * 1.22), "x"], [1297, s3(k9), "s"], [1325, s3(k9 * 1.03), "h"]]); K(O_(ll), [[1289, 0, "l"], [1292, 100, "h"], [1322, 100, "a"], [1326, 0, "h"]]);
		var bl9 = blur(ll, 0); K(bl9.property("Blurriness"), [[1289, 30, "x"], [1294, 0, "h"]]); span(ll, 1289, 1326);
		// ===== 49,0–52,4 (cận): 3 cụm nối nhau cùng 1 chỗ =====
		LK("X1", { t: "đúng chỗ", size: 214, seg: "S12", a: 1, b: 2, an: "snap" }, { t: "sửa", seg: "S12", a: 0, b: 0, size: 112 }, null, 1471, 1498, { y: YC, out: 3 });
		LK("X2", { t: "ít lần", size: 226, seg: "S12", a: 4, b: 5, an: "roll" }, { t: "thử", seg: "S12", a: 3, b: 3, size: 112 }, null, 1498, 1535, { y: YC, out: 3 });
		LK("X3", { t: "tiết kiệm", size: 206, seg: "S12", a: 10, b: 11, an: "track", tr0: 150 }, { t: "vậy mới là", seg: "S12", a: 7, b: 9 }, { t: "thiệt nha.", seg: "S12", a: 12, b: 13 }, 1535, 1572, { y: YC, out: 2 });
		// ===== 52,5–55,8 · CTA (rộng) =====
		LK("C11", { t: "nhắn tin", size: 224, seg: "S13", a: 2, b: 3, an: "type" }, { t: "và hãy", seg: "S13", a: 0, b: 1, size: 96 }, { t: "cho tụi mình", seg: "S13", a: 4, b: 6 }, 1575, 1675, { y: YW, out: 0 });
		g.moveToEnd();
		log("CHU: " + c.numLayers + " layer, " + KN + " cho khoet");
		var xem = newComp("XEM_P2", W, H, DUR, "9_XEM"); add(xem, findItem("GOC"), "GOC"); var cl = add(xem, c, "CHU"); cl.audioEnabled = false;
		app.project.save();
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("t2");
})();
