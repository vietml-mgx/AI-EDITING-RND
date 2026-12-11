// kf.jsx: thư viện KEYFRAME cho After Effects (ExtendScript ES3). KHÔNG bao giờ ghi expression.
// Nạp trong script dự án:  $.evalFile(new File($.global.__KF));   (ae-run.ps1 đặt sẵn $.global.__KF)
// Quy ước: thời gian tính bằng FRAME của comp (KF.use(comp) trước); influence %; tốc độ = 0 ở điểm nghỉ.
//
//   KF.use(comp);
//   KF.clear(KF.P(l));
//   KF.anim(KF.P(l), [10, 20], [[540,1400], [540,960]], ["vao"]);          // vào nhanh, đáp chậm
//   KF.anim(KF.S(l), [12, 21], [[94,94,100], [100,100,100]], ["vao"]);     // scale trễ 2f
//   KF.anim(KF.O(l), [10, 14], [0, 100], [{o:30, i:60}]);                  // opacity ngắn
//   KF.overshoot(KF.P(l), 10, 24, [540,1400], [540,960], 6, 7);            // vượt 6 %, settle 7f
//   KF.done("xong cảnh 1");
//
// Preset đoạn (segment = giữa key n và n+1). o = influence ra của key đầu, i = influence vào của key cuối,
// so/si = tốc độ ở key đầu/cuối tính theo BỘI SỐ tốc độ trung bình của đoạn (0 = dừng).
var KF = (typeof KF !== "undefined") ? KF : {};
KF.EASE = {
	vao:      { o: 18,    i: 85 },              // xuất hiện: vào nhanh, settle chậm (mặc định)
	vao_manh: { o: 10,    i: 92 },              // cú nhấn đúng beat
	ra:       { o: 70,    i: 10, si: 2 },       // rời đi: từ từ rồi vút, rời khung khi còn tốc độ
	troi:     { o: 60,    i: 60 },              // lơ lửng / camera drift
	chuan:    { o: 33.33, i: 33.33 },           // = F9, chỉ để nháp (audit sẽ báo)
	dap:      { o: 30,    i: 90 },              // settle sau overshoot
	va:       { o: 33,    inT: "linear" },      // va chạm: không phanh trước khi chạm
	cat_ra:   { o: 70,    i: 10, si: 2 },       // ra vết cắt khớp chuyển động (tốc độ cuối = 2× TB)
	cat_vao:  { o: 10,    i: 85, so: 2 },       // vào sau vết cắt: bắt đầu ở 2× TB rồi đáp
	linear:   { outT: "linear", inT: "linear" },// CHỈ khi có lý do (ghi vào layer.comment "linear: <lý do>")
	hold:     { outT: "hold" }                  // nhảy giá trị ở key sau
};
KF._c = null; KF._log = [];
KF.use = function (comp) { KF._c = comp; return comp; };
KF.t = function (f) { return f * KF._c.frameDuration; };
KF.f = function (t) { return Math.round(t / KF._c.frameDuration); };
KF.log = function (s) { KF._log.push(String(s)); };

// ---- truy cập property thường dùng ----
KF.tr = function (l) { return l.property("ADBE Transform Group"); };
KF.P = function (l) { return KF.tr(l).property("ADBE Position"); };
KF.PX = function (l) { return KF.tr(l).property("ADBE Position_0"); };   // khi đã tách chiều
KF.PY = function (l) { return KF.tr(l).property("ADBE Position_1"); };
KF.S = function (l) { return KF.tr(l).property("ADBE Scale"); };
KF.O = function (l) { return KF.tr(l).property("ADBE Opacity"); };
KF.R = function (l) { return KF.tr(l).property("ADBE Rotate Z"); };
KF.A = function (l) { return KF.tr(l).property("ADBE Anchor Point"); };
KF.split = function (l, on) { KF.P(l).dimensionsSeparated = (on !== false); };

// ---- tiện ích ----
KF.nDim = function (p) {
	var T = p.propertyValueType;
	if (T == PropertyValueType.TwoD_SPATIAL || T == PropertyValueType.ThreeD_SPATIAL) return 1; // spatial: 1 ease
	if (T == PropertyValueType.TwoD) return 2;
	if (T == PropertyValueType.ThreeD) return 3;
	return 1;
};
KF.isArr = function (v) { return v instanceof Array; };
KF.fit = function (p, v) { // ép số chiều đúng với property (vd scale [94,94] -> [94,94,100])
	if (!KF.isArr(v)) return v;
	var cur = p.valueAtTime(0, true);
	if (!KF.isArr(cur) || cur.length == v.length) return v;
	var o = []; for (var i = 0; i < cur.length; i++) o.push(i < v.length ? v[i] : cur[i]);
	return o;
};
KF.clampInf = function (x) { return Math.max(0.1, Math.min(100, x)); };
KF.spec = function (s) {
	if (typeof s === "string") { if (!KF.EASE[s]) throw new Error("KF: không có preset '" + s + "'"); s = KF.EASE[s]; }
	if (KF.isArr(s)) s = { o: s[0], i: s[1], so: s[2] || 0, si: s[3] || 0 };
	return { o: (s.o == null ? 33.33 : s.o), i: (s.i == null ? 33.33 : s.i), so: s.so || 0, si: s.si || 0,
		outT: s.outT || "bezier", inT: s.inT || (s.outT == "linear" ? "linear" : "bezier") };
};
KF.itype = function (n) {
	return n == "linear" ? KeyframeInterpolationType.LINEAR : (n == "hold" ? KeyframeInterpolationType.HOLD : KeyframeInterpolationType.BEZIER);
};
// tốc độ trung bình của đoạn (đơn vị/giây), từng chiều; spatial = độ dài quãng
KF.avgSpeed = function (p, v0, v1, dur) {
	var n = KF.nDim(p), out = [], i;
	if (!KF.isArr(v0)) return [(v1 - v0) / dur];
	if (n == 1) { var d = 0; for (i = 0; i < v0.length; i++) d += (v1[i] - v0[i]) * (v1[i] - v0[i]); return [Math.sqrt(d) / dur]; }
	for (i = 0; i < n; i++) out.push((v1[i] - v0[i]) / dur);
	return out;
};
KF.keyAt = function (p, t) {
	var k = p.nearestKeyIndex(t);
	if (Math.abs(p.keyTime(k) - t) > KF._c.frameDuration / 4) throw new Error("KF: không tìm thấy key tại " + t);
	return k;
};
KF.mkEase = function (n, speeds, inf) {
	var a = []; for (var i = 0; i < n; i++) a.push(new KeyframeEase(speeds ? speeds[i] : 0, KF.clampInf(inf)));
	return a;
};
KF.mul = function (arr, k) { var o = []; for (var i = 0; i < arr.length; i++) o.push(arr[i] * k); return o; };

// ---- hàm chính ----
// frames: [f0, f1, ...]   values: [v0, v1, ...]   segs: preset cho từng đoạn (độ dài = frames.length-1; thiếu thì lấy phần tử cuối)
// opts: { straight: true }  -> Position đi đường thẳng (tangent 0). false = để AE tự cong.
KF.anim = function (p, frames, values, segs, opts) {
	if (!KF._c) throw new Error("KF: chưa KF.use(comp)");
	if (p.expressionEnabled && p.expression !== "") { KF.log("BỎ QUA: " + p.name + " đang có expression (chỉ dùng expression khi người dùng yêu cầu), không đặt key"); return []; }
	opts = opts || {};
	var n = frames.length, i, ts = [], vs = [], keys = [];
	for (i = 0; i < n; i++) { ts.push(KF.t(frames[i])); vs.push(KF.fit(p, values[i])); }
	p.setValuesAtTimes(ts, vs);
	for (i = 0; i < n; i++) keys.push(KF.keyAt(p, ts[i]));
	var dim = KF.nDim(p);
	var sp = []; for (i = 0; i < n - 1; i++) sp.push(KF.spec(segs[Math.min(i, segs.length - 1)]));
	for (i = 0; i < n; i++) {
		var k = keys[i], sIn = i > 0 ? sp[i - 1] : null, sOut = i < n - 1 ? sp[i] : null;
		var inE = KF.mkEase(dim, null, 33.33), outE = KF.mkEase(dim, null, 33.33);
		if (sIn) {
			var avIn = KF.avgSpeed(p, vs[i - 1], vs[i], ts[i] - ts[i - 1]);
			inE = KF.mkEase(dim, KF.mul(avIn, sIn.si), sIn.i);
		}
		if (sOut) {
			var avOut = KF.avgSpeed(p, vs[i], vs[i + 1], ts[i + 1] - ts[i]);
			outE = KF.mkEase(dim, KF.mul(avOut, sOut.so), sOut.o);
		}
		p.setInterpolationTypeAtKey(k, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.BEZIER);
		p.setTemporalEaseAtKey(k, inE, outE);
		var tIn = sIn ? KF.itype(sIn.inT) : KeyframeInterpolationType.BEZIER;
		var tOut = sOut ? KF.itype(sOut.outT) : KeyframeInterpolationType.BEZIER;
		if (tIn != KeyframeInterpolationType.BEZIER || tOut != KeyframeInterpolationType.BEZIER) p.setInterpolationTypeAtKey(k, tIn, tOut);
		if (p.isSpatial && opts.straight !== false) {
			var z = KF.isArr(vs[i]) && vs[i].length == 3 ? [0, 0, 0] : [0, 0];
			try { p.setSpatialTangentsAtKey(k, z, z); p.setSpatialAutoBezierAtKey(k, false); } catch (e) { }
		}
	}
	return keys;
};

// overshoot tiết chế: vượt pct % quãng đường, settle trong settleF frame
KF.overshoot = function (p, f0, f1, v0, v1, pct, settleF) {
	pct = (pct == null ? 6 : pct); settleF = settleF || 8;
	if (pct > 8) KF.log("CẢNH BÁO overshoot " + pct + "% > 8% (luật tiết chế)");
	var vo;
	if (KF.isArr(v0)) { vo = []; for (var i = 0; i < v0.length; i++) vo.push(v0[i] + (v1[i] - v0[i]) * (1 + pct / 100)); }
	else vo = v0 + (v1 - v0) * (1 + pct / 100);
	return KF.anim(p, [f0, f1 - settleF, f1], [v0, vo, v1], [{ o: 15, i: 60 }, "dap"]);
};
// anticipation: lùi ngược hướng amt (tỉ lệ quãng, mặc định 4 %) trong backF frame rồi đi
KF.anticipate = function (p, f0, f1, v0, v1, amt, backF, seg) {
	amt = amt || 0.04; backF = backF || 3;
	var vb;
	if (KF.isArr(v0)) { vb = []; for (var i = 0; i < v0.length; i++) vb.push(v0[i] - (v1[i] - v0[i]) * amt); }
	else vb = v0 - (v1 - v0) * amt;
	return KF.anim(p, [f0, f0 + backF, f1], [v0, vb, v1], [{ o: 40, i: 40 }, seg || { o: 12, i: 85 }]);
};
// nhảy giá trị (hold) tại frame f
KF.snap = function (p, f, v) {
	p.setValueAtTime(KF.t(f), KF.fit(p, v));
	var k = KF.keyAt(p, KF.t(f));
	p.setInterpolationTypeAtKey(k, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD);
	if (k > 1) p.setInterpolationTypeAtKey(k - 1, p.keyInInterpolationType(k - 1), KeyframeInterpolationType.HOLD);
};
// xoá key (từ cao xuống thấp). f0/f1 tuỳ chọn: chỉ xoá trong khoảng frame
KF.clear = function (p, f0, f1) {
	for (var k = p.numKeys; k >= 1; k--) {
		var f = KF._c ? KF.f(p.keyTime(k)) : 0;
		if (f0 == null || (f >= f0 && f <= f1)) p.removeKey(k);
	}
};
// lệch nhịp: gọi fn(layer, frameLệch, chỉSố) cho từng layer, mỗi layer cách nhau step frame
KF.stagger = function (layers, f0, step, fn) { for (var i = 0; i < layers.length; i++) fn(layers[i], f0 + i * step, i); };

// ---- đọc JSON / báo xong (dùng với ae-run.ps1) ----
KF.readJSON = function (path) {
	var f = new File(path); f.encoding = "UTF-8"; if (!f.open("r")) throw new Error("KF: không mở được " + path);
	var s = f.read(); f.close(); return eval("(" + s + ")");
};
KF.done = function (msg) {
	if (msg) KF.log(msg);
	var p = $.global.__DONE; if (!p) return;
	var f = new File(p); f.encoding = "UTF-8"; f.open("w"); f.write(KF._log.join("\n")); f.close();
};
