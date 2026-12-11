// =====================================================================================
// keyframe-taste-test_v1.jsx  ·  MOTION LAB  ·  cycle01-keyframe-taste  ·  2026-12-11
// TRANG THAI: NOT RUN  (chua tung chay trong After Effects; AE khong dung duoc dem 2026-12-11)
// Da lam: kiem cu phap + chay thu tren MO HINH GIA (mock) ngoai AE. Do KHONG phai ket qua AE.
//
// Muc dich: dung "bo test gu keyframe" de kiem 5 con so gu cua owner (L1) bang After Effects.
//   T1  3 card UI vao co stagger 3 frame            (bien the A = bung expo, B = preset "vao" 18/85)
//   T2  pop overshoot 108 % (trai) va 115 % (phai)  (bien the A = POP 5 frame, B = PopOver 15 frame)
//   T3  giu + troi 20 px/giay roi ra trong 4 frame  (bien the A = tang toc, B = F9 doi chung)
// Comp 1080x1920, 30 fps, chi 2 mau #022A32 va #00F7A9. KHONG co chu (viec cua TYPE LAB), KHONG expression.
// Nhan dien khong can font: 1 cham goc tren-trai = bien the A, 2 cham = bien the B.
//
// Cach chay (khi AE hoat dong lai, xem recipes/02_bo-test-gu-keyframe.md muc "Runbook"):
//   - Surehand MCP: ae_run_script voi noi dung file nay;  hoac  File > Scripts > Run Script File...
//   - Can bat: Edit > Preferences > Scripting & Expressions > "Allow Scripts to Write Files and Access Network".
// Script KHONG bao gio dong project dang co thay doi chua luu: gap thi DUNG va bao.
// ES3 thuan: khong let/const, khong arrow function, khong template string, khong map/forEach.
// =====================================================================================
var KTT_RESULT = (function KTT_main() {

	// ------------------------------ CAU HINH (sua o day) ------------------------------
	var CFG = {
		W: 1080, H: 1920, FPS: 30,
		BG: [2, 42, 50],          // #022A32
		MINT: [0, 247, 169],      // #00F7A9
		VAULT: "D:/r&d OpenClaw/EDITING LAB/02_MOTION-LAB/2026-12-11_cycle01-keyframe-taste",
		AEP_REL: "02_projects/2026-12-11_motion-lab_keyframe-taste-test_v1.aep",
		RENDER_REL: "06_renders",
		SHOW_RULER: true,         // thanh thuoc thoi gian o day khung (tat khi render ban cho owner xem gu)
		SAVE_SHEETS: true,        // xuat 3 to contact sheet PNG bang saveFrameToPng
		SAVE_PROJECT: true,       // luu .aep vao VAULT/02_projects
		MB: true,                 // motion blur that (ngu phap blur duy nhat cua bo test)
		SHUTTER_ANGLE: 180,       // do
		SHUTTER_PHASE: -90,       // do (blur can giua frame)
		MB_SAMPLES: 32,           // Samples Per Frame (shape layer)
		MB_ADAPTIVE: 128,         // Adaptive Sample Limit
		THUMB: 25                 // % thu nho moi o trong contact sheet (270x480)
	};

	// ------------------------------ tien ich chung ------------------------------
	var LOG = [];
	function log(s) { LOG.push(String(s)); }
	function rgb(a) { return [a[0] / 255, a[1] / 255, a[2] / 255]; }
	function r3(x) { return Math.round(x * 1000) / 1000; }
	function fmt(v) {
		if (!(v instanceof Array)) return String(r3(v));
		var o = []; for (var i = 0; i < v.length; i++) o.push(r3(v[i]));
		return "[" + o.join(", ") + "]";
	}
	function tOf(comp, f) { return f * comp.frameDuration; }
	function tr(l) { return l.property("ADBE Transform Group"); }
	function P(l) { return tr(l).property("ADBE Position"); }
	function S(l) { return tr(l).property("ADBE Scale"); }
	function O(l) { return tr(l).property("ADBE Opacity"); }

	// so phan tu cua mang ease: spatial = 1; TwoD = 2; ThreeD (Scale) = 3; con lai = 1
	function nEase(p) {
		var T = p.propertyValueType;
		if (T == PropertyValueType.TwoD_SPATIAL || T == PropertyValueType.ThreeD_SPATIAL) return 1;
		if (T == PropertyValueType.TwoD) return 2;
		if (T == PropertyValueType.ThreeD) return 3;
		return 1;
	}
	// ep so chieu dung voi property (Position/Scale cua layer luon 3 phan tu)
	function fit(p, v) {
		if (!(v instanceof Array)) return v;
		var cur = p.valueAtTime(0, true);
		if (!(cur instanceof Array)) return v[0];
		var o = []; for (var i = 0; i < cur.length; i++) o.push(i < v.length ? v[i] : cur[i]);
		return o;
	}
	function mkEase(n, speed, inf) {
		var a = [], i, sp;
		inf = Math.max(0.1, Math.min(100, inf));
		for (i = 0; i < n; i++) {
			sp = (n == 3 && i == 2) ? 0 : speed;   // chieu Z cua Scale khong doi -> toc do 0
			a.push(new KeyframeEase(sp, inf));
		}
		return a;
	}
	// Dat key + ease.  frames: [f0,f1,...]  values: [v0,v1,...]
	// segs[i] = doan giua key i va key i+1:  { o: influence RA cua key dau (%), so: toc do RA (don vi/giay),
	//                                          i: influence VAO cua key cuoi (%), si: toc do VAO (don vi/giay) }
	// Toc do: Position = px/giay doc duong di (luon duong); Scale = %/giay (co dau); Opacity = %/giay.
	function setKeys(comp, p, frames, values, segs) {
		var n = frames.length, ts = [], vs = [], i, k, sIn, sOut, inE, outE, dim, z;
		for (i = 0; i < n; i++) { ts.push(tOf(comp, frames[i])); vs.push(fit(p, values[i])); }
		p.setValuesAtTimes(ts, vs);
		dim = nEase(p);
		for (i = 0; i < n; i++) {
			k = p.nearestKeyIndex(ts[i]);
			sIn = (i > 0) ? segs[i - 1] : null;
			sOut = (i < n - 1) ? segs[i] : null;
			inE = mkEase(dim, sIn ? (sIn.si || 0) : 0, sIn ? sIn.i : 33.33);
			outE = mkEase(dim, sOut ? (sOut.so || 0) : 0, sOut ? sOut.o : 33.33);
			p.setInterpolationTypeAtKey(k, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.BEZIER); // TRUOC khi ease
			try { p.setTemporalAutoBezierAtKey(k, false); p.setTemporalContinuousAtKey(k, false); } catch (e1) { log("WARN continuous: " + e1.toString()); }
			p.setTemporalEaseAtKey(k, inE, outE);
			if (p.isSpatial) {   // ep duong di thang (tangent khong gian = 0)
				try {
					z = (vs[i].length == 3) ? [0, 0, 0] : [0, 0];
					p.setSpatialAutoBezierAtKey(k, false);
					p.setSpatialTangentsAtKey(k, z, z);
				} catch (e2) { log("WARN spatial tangent: " + e2.toString()); }
			}
		}
	}

	// ------------------------------ shape layer ------------------------------
	// Bay da ghi: them group/effect moi lam tham chieu cu mat hieu luc -> luon lay lai theo chi so.
	// Trong shape layer, nhom them TRUOC nam TREN -> ve chi tiet truoc, nen card sau cung.
	function vecRoot(l) { return l.property("ADBE Root Vectors Group"); }
	function addGroup(l, name) {
		var g = vecRoot(l).addProperty("ADBE Vector Group");
		g.name = name;
		return vecRoot(l).numProperties;
	}
	function grp(l, idx) { return vecRoot(l).property(idx).property("ADBE Vectors Group"); }
	function addFill(l, idx, color, opacityPct) {
		grp(l, idx).addProperty("ADBE Vector Graphic - Fill");
		var f = grp(l, idx).property("ADBE Vector Graphic - Fill");
		f.property("ADBE Vector Fill Color").setValue([color[0], color[1], color[2], 1]);
		f.property("ADBE Vector Fill Opacity").setValue(opacityPct);
	}
	function addRect(l, name, w, h, x, y, round, color, opacityPct) {
		var idx = addGroup(l, name);
		grp(l, idx).addProperty("ADBE Vector Shape - Rect");
		var r = grp(l, idx).property("ADBE Vector Shape - Rect");
		r.property("ADBE Vector Rect Size").setValue([w, h]);
		r.property("ADBE Vector Rect Position").setValue([x, y]);
		r.property("ADBE Vector Rect Roundness").setValue(round);
		addFill(l, idx, color, opacityPct);
		return idx;
	}
	function addEllipse(l, name, d, x, y, color, opacityPct) {
		var idx = addGroup(l, name);
		grp(l, idx).addProperty("ADBE Vector Shape - Ellipse");
		var e = grp(l, idx).property("ADBE Vector Shape - Ellipse");
		e.property("ADBE Vector Ellipse Size").setValue([d, d]);
		e.property("ADBE Vector Ellipse Position").setValue([x, y]);
		addFill(l, idx, color, opacityPct);
		return idx;
	}

	var cBG = rgb(CFG.BG), cMINT = rgb(CFG.MINT);

	function makeComp(name, frames) {
		var c = app.project.items.addComp(name, CFG.W, CFG.H, 1, frames / CFG.FPS, CFG.FPS);
		c.bgColor = cBG;
		c.motionBlur = CFG.MB;
		c.shutterAngle = CFG.SHUTTER_ANGLE;
		c.shutterPhase = CFG.SHUTTER_PHASE;
		try { c.motionBlurSamplesPerFrame = CFG.MB_SAMPLES; c.motionBlurAdaptiveSampleLimit = CFG.MB_ADAPTIVE; }
		catch (e) { log("WARN motion blur samples: " + e.toString()); }
		c.layers.addSolid(cBG, "BG 022A32", CFG.W, CFG.H, 1, frames / CFG.FPS);   // nen that (PNG khong phu thuoc bgColor)
		return c;
	}
	// cham nhan dien bien the (A = 1 cham, B = 2 cham) + vach danh dau tuy chon
	function addId(c, variant, marks) {
		var l = c.layers.addShape(), i;
		l.name = "ID bien the " + variant;
		P(l).setValue(fit(P(l), [0, 0]));            // ve bang toa do tuyet doi cua comp
		addEllipse(l, "cham 1", 28, 60, 60, cMINT, 100);
		if (variant == "B") addEllipse(l, "cham 2", 28, 104, 60, cMINT, 100);
		if (marks) { for (i = 0; i < marks.length; i++) addRect(l, "vach " + i, marks[i][2], 10, marks[i][0], marks[i][1], 5, cMINT, 60); }
		return l;
	}
	// thuoc thoi gian: thanh ngang lon dan deu tu trai sang phai suot comp (doc frame tren contact sheet)
	function addRuler(c, frames) {
		if (!CFG.SHOW_RULER) return null;
		var l = c.layers.addShape(), p, k;
		l.name = "RULER thoi gian";
		l.comment = "linear: thuoc thoi gian de doc frame, khong phai chuyen dong thiet ke";
		P(l).setValue(fit(P(l), [0, CFG.H - 20]));
		addRect(l, "thanh", CFG.W, 12, CFG.W / 2, 0, 0, cMINT, 45);
		p = S(l);
		p.setValuesAtTimes([0, tOf(c, frames - 1)], [fit(p, [0, 100]), fit(p, [100, 100])]);
		for (k = 1; k <= p.numKeys; k++) p.setInterpolationTypeAtKey(k, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
		return l;
	}
	// card UI gia: nen mint + avatar tron + 2 thanh "noi dung" mau nen toi (chi 2 mau brand)
	function makeCard(c, name, cx, cy, w, h, round) {
		var l = c.layers.addShape();
		l.name = name;
		addEllipse(l, "avatar", 120, -w / 2 + 110, 0, cBG, 100);
		addRect(l, "dong 1", w * 0.45, 36, -w / 2 + 210 + (w * 0.45) / 2, -30, 18, cBG, 100);
		addRect(l, "dong 2", w * 0.30, 28, -w / 2 + 210 + (w * 0.30) / 2, 34, 14, cBG, 55);
		addRect(l, "nen card", w, h, 0, 0, round, cMINT, 100);
		P(l).setValue(fit(P(l), [cx, cy]));
		l.motionBlur = CFG.MB;
		return l;
	}
	// huy hieu vuong bo goc + cham tron toi (cho bai pop)
	function makeBadge(c, name, cx, cy, size, round) {
		var l = c.layers.addShape();
		l.name = name;
		addEllipse(l, "loi", size * 0.4, 0, 0, cBG, 100);
		addRect(l, "nen huy hieu", size, size, 0, 0, round, cMINT, 100);
		P(l).setValue(fit(P(l), [cx, cy]));
		l.motionBlur = CFG.MB;
		return l;
	}

	var MOVERS = [];   // {comp, layer, f0, f1} de doc lai gia tri tung frame

	// ------------------------------ T1: 3 card vao co stagger ------------------------------
	// Ca 2 bien the: quang 140 px (tu duoi len), 10 frame, stagger 3 frame, opacity 0->100 trong 2 frame,
	// scale 94->100 tre 1 frame. CHI KHAC easing cua Position va Scale:
	//   A "bung expo": toc do cao nhat ngay frame dau. cubic-bezier(0.16, 1, 0.3, 1)
	//                  = key dau RA influence 16 %, toc do 6.25 x toc do trung binh; key cuoi VAO influence 70 %, toc do 0
	//   B "vao 18/85": preset "vao" cua skill dung-mg-ae. cubic-bezier(0.18, 0, 0.15, 1), toc do 0 o 2 dau
	function buildT1(variant) {
		var FR = 60, c = makeComp("T1_stagger_" + variant, FR);
		addId(c, variant, null); addRuler(c, FR);
		var ys = [660, 960, 1260], D = 140, N = 10, STAG = 3, F0 = 6, i, l, f0;
		var avgP = D / (N / CFG.FPS);              // 420 px/giay
		var avgS = 6 / ((N - 1) / CFG.FPS);        // 20 %/giay
		for (i = 0; i < 3; i++) {
			l = makeCard(c, "card " + (i + 1), 540, ys[i] + D, 840, 240, 48);
			f0 = F0 + i * STAG;
			if (variant == "A") {
				setKeys(c, P(l), [f0, f0 + N], [[540, ys[i] + D], [540, ys[i]]], [{ o: 16, so: 6.25 * avgP, i: 70, si: 0 }]);
				setKeys(c, S(l), [f0 + 1, f0 + N], [[94, 94], [100, 100]], [{ o: 16, so: 6.25 * avgS, i: 70, si: 0 }]);
			} else {
				setKeys(c, P(l), [f0, f0 + N], [[540, ys[i] + D], [540, ys[i]]], [{ o: 18, so: 0, i: 85, si: 0 }]);
				setKeys(c, S(l), [f0 + 1, f0 + N], [[94, 94], [100, 100]], [{ o: 18, so: 0, i: 85, si: 0 }]);
			}
			setKeys(c, O(l), [f0, f0 + 2], [0, 100], [{ o: 30, so: 0, i: 60, si: 0 }]);   // 2 frame (nhu POP-IN goc) de thay duoc vet nhoe o frame nhanh nhat
			MOVERS.push({ comp: c, layer: l, f0: f0 - 1, f1: f0 + N + 1 });
		}
		return c;
	}

	// ------------------------------ T2: pop overshoot 108 % (trai) va 115 % (phai) ------------------------------
	//   A "POP 5 frame" (luat xuong cu): f0 scale 70, opacity 0 -> f2 opacity 100 -> f3 dinh -> f5 100
	//        doan len: RA 15 / VAO 60; doan lang: RA 30 / VAO 90
	//   B "PopOver 15 frame" (HIEU4): f0 scale 70 -> f11 dinh -> f15 100; doan len RA 15 / VAO 90; doan lang RA 30 / VAO 85
	// Vach duoi huy hieu: 1 vach = 108 %, 2 vach = 115 %.
	function buildT2(variant) {
		var FR = 60, c = makeComp("T2_pop_" + variant, FR);
		addId(c, variant, [[300, 1160, 60], [750, 1160, 60], [830, 1160, 60]]); addRuler(c, FR);
		var peaks = [108, 115], xs = [300, 780], F0 = 6, j, l, pk;
		for (j = 0; j < 2; j++) {
			pk = peaks[j];
			l = makeBadge(c, "pop " + pk, xs[j], 900, 300, 64);
			if (variant == "A") {
				setKeys(c, S(l), [F0, F0 + 3, F0 + 5], [[70, 70], [pk, pk], [100, 100]], [{ o: 15, so: 0, i: 60, si: 0 }, { o: 30, so: 0, i: 90, si: 0 }]);
				setKeys(c, O(l), [F0, F0 + 2], [0, 100], [{ o: 30, so: 0, i: 60, si: 0 }]);
				MOVERS.push({ comp: c, layer: l, f0: F0 - 1, f1: F0 + 6 });
			} else {
				setKeys(c, S(l), [F0, F0 + 11, F0 + 15], [[70, 70], [pk, pk], [100, 100]], [{ o: 15, so: 0, i: 90, si: 0 }, { o: 30, so: 0, i: 85, si: 0 }]);
				setKeys(c, O(l), [F0, F0 + 4], [0, 100], [{ o: 30, so: 0, i: 60, si: 0 }]);
				MOVERS.push({ comp: c, layer: l, f0: F0 - 1, f1: F0 + 16 });
			}
		}
		return c;
	}

	// ------------------------------ T3: giu + troi 20 px/giay, roi ra trong 4 frame ------------------------------
	// f0-f60: troi len deu 20 px/giay (40 px). f60-f64: ra 432 px (0.4 x be ngang) cung huong + opacity 100->0 o 2 frame cuoi.
	//   A "tang toc": key f60 RA influence 70, toc do = 20 px/giay (lien voi toc do troi); key f64 VAO influence 10, toc do = 2 x trung binh
	//   B "F9 doi chung": key f60 RA 33.33 toc do 0 (khung nhe truoc khi di); key f64 VAO 33.33 toc do 0 (ham lai truoc khi bien mat)
	function buildT3(variant) {
		var FR = 75, c = makeComp("T3_hold-drift-exit_" + variant, FR);
		addId(c, variant, null); addRuler(c, FR);
		var V = 20, HOLD = 60, EX = 4, DIST = 432, y0 = 980;
		var y1 = y0 - V * HOLD / CFG.FPS;          // 940
		var y2 = y1 - DIST;                        // 508
		var avgE = DIST / (EX / CFG.FPS);          // 3240 px/giay
		var l = makeCard(c, "card giu-troi-ra", 540, y0, 840, 480, 56);
		var drift = { o: 33.33, so: V, i: 33.33, si: V };   // bezier co tay cam thang hang = toc do deu dung 20 px/giay
		var exitSeg = (variant == "A") ? { o: 70, so: V, i: 10, si: 2 * avgE } : { o: 33.33, so: 0, i: 33.33, si: 0 };
		setKeys(c, P(l), [0, HOLD, HOLD + EX], [[540, y0], [540, y1], [540, y2]], [drift, exitSeg]);
		setKeys(c, O(l), [HOLD + 2, HOLD + EX], [100, 0], [{ o: 33.33, so: 0, i: 33.33, si: 0 }]);
		MOVERS.push({ comp: c, layer: l, f0: HOLD - 3, f1: HOLD + EX });
		return c;
	}

	// ------------------------------ contact sheet dung ngay trong AE ------------------------------
	// Moi frame can soi = 1 layer comp long, startTime = -frame/fps (o thoi diem 0 cua sheet no hien dung frame do).
	// Hang le = bien the A, hang chan ngay duoi = bien the B, cung cot = cung frame.
	var SHEETMAP = [];
	function buildSheet(name, compA, compB, frames, cols) {
		var tw = Math.round(CFG.W * CFG.THUMB / 100), th = Math.round(CFG.H * CFG.THUMB / 100), gap = 6;
		var blocks = Math.ceil(frames.length / cols);
		var W = cols * tw + (cols + 1) * gap, H = blocks * 2 * th + (blocks * 2 + 1) * gap;
		var s = app.project.items.addComp(name, W, H, 1, 2 / CFG.FPS, CFG.FPS);
		var k, v, col, blk, src, l, x, y;
		s.motionBlur = CFG.MB; s.shutterAngle = CFG.SHUTTER_ANGLE; s.shutterPhase = CFG.SHUTTER_PHASE;
		try { s.motionBlurSamplesPerFrame = CFG.MB_SAMPLES; s.motionBlurAdaptiveSampleLimit = CFG.MB_ADAPTIVE; } catch (e) { }
		s.layers.addSolid([0.04, 0.04, 0.04], "nen sheet", W, H, 1, 2 / CFG.FPS);
		for (k = 0; k < frames.length; k++) {
			col = k % cols; blk = Math.floor(k / cols);
			for (v = 0; v < 2; v++) {
				src = (v == 0) ? compA : compB;
				l = s.layers.add(src);
				l.startTime = -frames[k] * src.frameDuration;
				x = gap + col * (tw + gap) + tw / 2;
				y = gap + (blk * 2 + v) * (th + gap) + th / 2;
				S(l).setValue(fit(S(l), [CFG.THUMB, CFG.THUMB]));
				P(l).setValue(fit(P(l), [x, y]));
				SHEETMAP.push(name + " | hang " + (blk * 2 + v + 1) + " cot " + (col + 1) + " | " + src.name + " | frame " + frames[k]);
			}
		}
		return s;
	}
	function range(a, b) { var o = [], i; for (i = a; i <= b; i++) o.push(i); return o; }

	// ------------------------------ doc lai gia tri (bang chung so) ------------------------------
	function ityp(x) {
		if (x == KeyframeInterpolationType.LINEAR) return "LINEAR";
		if (x == KeyframeInterpolationType.HOLD) return "HOLD";
		return "BEZIER";
	}
	function readProp(comp, layer, label, p) {
		var k, inE, outE;
		log(comp.name + " | " + layer.name + " | " + label + " | so key = " + p.numKeys);
		for (k = 1; k <= p.numKeys; k++) {
			inE = p.keyInTemporalEase(k); outE = p.keyOutTemporalEase(k);
			log("    key " + k + "  frame " + Math.round(p.keyTime(k) / comp.frameDuration) + "  gia tri " + fmt(p.keyValue(k)) +
				"  VAO(toc do " + r3(inE[0].speed) + ", influence " + r3(inE[0].influence) + ")" +
				"  RA(toc do " + r3(outE[0].speed) + ", influence " + r3(outE[0].influence) + ")" +
				"  kieu " + ityp(p.keyInInterpolationType(k)) + "/" + ityp(p.keyOutInterpolationType(k)));
		}
	}
	function readMovers() {
		var i, m, f, line, pv, sv;
		for (i = 0; i < MOVERS.length; i++) {
			m = MOVERS[i];
			readProp(m.comp, m.layer, "Position", P(m.layer));
			readProp(m.comp, m.layer, "Scale", S(m.layer));
			readProp(m.comp, m.layer, "Opacity", O(m.layer));
			log("    tung frame (frame: y px | scale % | opacity %):");
			for (f = m.f0; f <= m.f1; f++) {
				if (f < 0) continue;
				pv = P(m.layer).valueAtTime(tOf(m.comp, f), true);
				sv = S(m.layer).valueAtTime(tOf(m.comp, f), true);
				line = "      " + f + ": " + r3(pv[1]) + " | " + r3(sv[0]) + " | " + r3(O(m.layer).valueAtTime(tOf(m.comp, f), true));
				log(line);
			}
		}
	}
	function writeText(path, text) {
		var f = new File(path);
		f.encoding = "UTF-8";
		if (!f.open("w")) return false;
		f.write(text); f.close();
		return true;
	}
	function ensureFolder(path) { var d = new Folder(path); if (!d.exists) d.create(); return d.exists; }

	// ------------------------------ CHAY ------------------------------
	try {
		log("keyframe-taste-test_v1 | AE " + app.version + " | " + (new Date()).toString());

		// 1) An toan: khong bao gio bo thay doi chua luu cua nguoi khac
		var proj = app.project, hasStuff = false, isDirty = false;
		if (proj) {
			hasStuff = (proj.numItems > 0) || (proj.file !== null);
			try { isDirty = proj.dirty; } catch (eD) { isDirty = hasStuff; }
		}
		if (hasStuff && isDirty) {
			return "ABORT: project dang mo co thay doi chua luu (" + (proj.file ? proj.file.fsName : "chua dat ten") + "). Khong dung vao. Bao THE DIRECTOR.";
		}
		app.newProject();

		// 2) Dung 6 comp test + 3 comp contact sheet
		app.beginUndoGroup("KTT build keyframe taste test v1");
		var t1a = buildT1("A"), t1b = buildT1("B");
		var t2a = buildT2("A"), t2b = buildT2("B");
		var t3a = buildT3("A"), t3b = buildT3("B");
		var sh1 = buildSheet("SHEET_T1_stagger", t1a, t1b, range(4, 24), 7);                                   // 21 frame lien tiep
		var sh2 = buildSheet("SHEET_T2_pop", t2a, t2b, range(4, 23), 5);                                       // 20 frame lien tiep
		var sh3 = buildSheet("SHEET_T3_hold-drift-exit", t3a, t3b, [0, 10, 20, 30, 40, 50].concat(range(56, 67)), 6); // 6 moc giu + 12 frame quanh cu ra
		app.endUndoGroup();

		// 3) Doc lai gia tri TRUOC khi luu project (luu xong tham chieu mat hieu luc)
		readMovers();
		log("--- ban do contact sheet (hang, cot -> comp, frame) ---");
		var i;
		for (i = 0; i < SHEETMAP.length; i++) log(SHEETMAP[i]);

		// 4) Xuat contact sheet + log
		var outDir = CFG.VAULT + "/" + CFG.RENDER_REL;
		var okDir = ensureFolder(outDir);
		log("thu muc xuat " + outDir + " ton tai: " + okDir);
		if (CFG.SAVE_SHEETS && okDir) {
			var sheets = [sh1, sh2, sh3];
			for (i = 0; i < sheets.length; i++) {
				try {
					sheets[i].resolutionFactor = [1, 1];
					sheets[i].saveFrameToPng(0, new File(outDir + "/2026-12-11_motion-lab_ktt-v1_" + sheets[i].name + ".png"));
					log("da goi saveFrameToPng: " + sheets[i].name + " (AE co the ghi file tre vai chuc giay)");
				} catch (eS) { log("LOI saveFrameToPng " + sheets[i].name + ": " + eS.toString()); }
			}
		}
		var okLog = writeText(outDir + "/2026-12-11_motion-lab_ktt-v1_readback.txt", LOG.join("\n"));

		// 5) Luu project (sau cung)
		var saved = "khong luu";
		if (CFG.SAVE_PROJECT) {
			ensureFolder(CFG.VAULT + "/02_projects");
			try { app.project.save(new File(CFG.VAULT + "/" + CFG.AEP_REL)); saved = CFG.AEP_REL; }
			catch (eP) { saved = "LOI luu: " + eP.toString(); }
		}
		return "OK | 6 comp test + 3 sheet | readback ghi file: " + okLog + " | project: " + saved + "\n" + LOG.join("\n");
	} catch (err) {
		return "LOI: " + err.toString() + (err.line ? " @dong " + err.line : "") + "\n" + LOG.join("\n");
	}
})();
KTT_RESULT;
