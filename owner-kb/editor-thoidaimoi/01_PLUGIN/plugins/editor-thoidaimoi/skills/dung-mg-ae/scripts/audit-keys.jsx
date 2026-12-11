// audit-keys.jsx: soát keyframe toàn project (hoặc các comp có tên trong $.global.__ARGS = "Comp A|Comp B").
// Báo: expression còn sót · đoạn Linear chưa ghi lý do · đoạn F9 thô (33/33) · nhiều layer khởi động cùng frame
//      · layer có mọi property cùng một ease.
// Lý do Linear hợp lệ: ghi vào Layer > Comment dòng "linear: <lý do>" → bỏ qua layer đó.
// Chạy qua ae-run.ps1:  Invoke-AE "<...>\audit-keys.jsx" "audit" -ArgsText "Comp A|Comp B"
(function () {
	var out = [], nExp = 0, nLin = 0, nF9 = 0, nSame = 0, nSync = 0;
	var only = $.global.__ARGS ? String($.global.__ARGS).split("|") : null;
	function want(c) { if (!only) return true; for (var i = 0; i < only.length; i++) if (only[i] == c.name) return true; return false; }
	function near(a, b) { return Math.abs(a - b) < 0.6; }
	function walk(g, cb) {
		for (var i = 1; i <= g.numProperties; i++) {
			var p = g.property(i);
			if (p.propertyType == PropertyType.PROPERTY) cb(p); else walk(p, cb);
		}
	}
	for (var ci = 1; ci <= app.project.numItems; ci++) {
		var c = app.project.item(ci);
		if (!(c instanceof CompItem) || !want(c)) continue;
		var fd = c.frameDuration, starts = {};
		for (var li = 1; li <= c.numLayers; li++) {
			var l = c.layer(li), linOK = /linear\s*:/i.test(l.comment || ""), sigs = [], first = null;
			walk(l, function (p) {
				var mn = p.matchName;
				if (mn == "ADBE Marker") return;
				try { if (p.canSetExpression && p.expressionEnabled && p.expression !== "") { nExp++; out.push("EXPRESSION  | " + c.name + " > " + l.name + " > " + p.name); } } catch (e) { }
				if (!p.numKeys || p.numKeys < 2) return;
				if (p.propertyValueType == PropertyValueType.SHAPE || p.propertyValueType == PropertyValueType.TEXT_DOCUMENT) return; // path/text: không soát ease ở đây
				var t0 = p.keyTime(1); if (first === null || t0 < first) first = t0;
				var sig = [];
				for (var k = 1; k < p.numKeys; k++) {
					var oT = p.keyOutInterpolationType(k), iT = p.keyInInterpolationType(k + 1);
					var fA = Math.round(p.keyTime(k) / fd), fB = Math.round(p.keyTime(k + 1) / fd);
					if (oT == KeyframeInterpolationType.HOLD) continue;
					if (p.keyValue(k).toString() == p.keyValue(k + 1).toString()) continue; // đoạn đứng yên: ease không có tác dụng
					if (oT == KeyframeInterpolationType.LINEAR && iT == KeyframeInterpolationType.LINEAR) {
						if (mn != "ADBE Time Remapping" && !linOK) { nLin++; out.push("LINEAR      | " + c.name + " > " + l.name + " > " + p.name + " f" + fA + "-" + fB); }
						continue;
					}
					var eo = p.keyOutTemporalEase(k)[0], ei = p.keyInTemporalEase(k + 1)[0];
					if (near(eo.influence, 33.33) && near(ei.influence, 33.33) && Math.abs(eo.speed) < 1e-6 && Math.abs(ei.speed) < 1e-6) {
						nF9++; out.push("F9 THÔ      | " + c.name + " > " + l.name + " > " + p.name + " f" + fA + "-" + fB);
					}
					sig.push(Math.round(eo.influence) + "/" + Math.round(ei.influence));
				}
				if (sig.length) sigs.push(sig.join(","));
			});
			if (sigs.length >= 2) {
				var same = true; for (var s = 1; s < sigs.length; s++) if (sigs[s] != sigs[0]) same = false;
				if (same) { nSame++; out.push("CÙNG EASE   | " + c.name + " > " + l.name + " (" + sigs.length + " property cùng " + sigs[0] + ")"); }
			}
			if (first !== null) { var f = Math.round(first / fd); if (!starts[f]) starts[f] = []; starts[f].push(l.name); }
		}
		for (var f in starts) if (starts[f].length >= 2) { nSync++; out.push("CÙNG FRAME  | " + c.name + " f" + f + ": " + starts[f].join(", ")); }
	}
	var head = "AUDIT: expression " + nExp + " · linear " + nLin + " · F9 thô " + nF9 + " · cùng ease " + nSame + " · nhóm khởi động cùng frame " + nSync +
		((nExp + nLin + nF9 + nSame + nSync) ? "  → CHƯA SẠCH" : "  → SẠCH");
	var p = $.global.__DONE; if (p) { var fo = new File(p); fo.encoding = "UTF-8"; fo.open("w"); fo.write(head + "\n" + out.join("\n")); fo.close(); }
})();
