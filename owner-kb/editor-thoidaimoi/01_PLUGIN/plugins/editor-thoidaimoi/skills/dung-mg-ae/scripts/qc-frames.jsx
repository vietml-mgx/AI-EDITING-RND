// qc-frames.jsx: xuất PNG tại các frame để làm tờ soát.
// $.global.__ARGS = đường dẫn file JSON: {"div":2,"jobs":[{"comp":"TÊN COMP","frame":120,"out":"D:/.../q000.png"}, ...]}
// Lưu ý: AE có thể ghi PNG trễ vài chục giây sau khi script báo xong → chờ đủ số file. resolutionFactor được trả lại như cũ.
(function () {
	var log = [], n = 0;
	function find(name) { for (var i = 1; i <= app.project.numItems; i++) { var it = app.project.item(i); if (it instanceof CompItem && it.name == name) return it; } return null; }
	try {
		var f = new File($.global.__ARGS); f.encoding = "UTF-8"; f.open("r"); var J = eval("(" + f.read() + ")"); f.close();
		for (var i = 0; i < J.jobs.length; i++) {
			var jb = J.jobs[i], c = find(jb.comp);
			if (!c) { log.push("không thấy comp " + jb.comp); continue; }
			var old = c.resolutionFactor;
			c.resolutionFactor = [J.div || 2, J.div || 2];
			try { c.saveFrameToPng(jb.frame * c.frameDuration, new File(jb.out)); n++; } catch (e) { log.push("lỗi " + jb.comp + " f" + jb.frame + ": " + e.toString()); }
			c.resolutionFactor = old;
		}
	} catch (e) { log.push("LỖI QC: " + e.toString() + " @" + e.line); }
	log.unshift("qc " + n + " khung");
	var p = $.global.__DONE; if (p) { var fo = new File(p); fo.encoding = "UTF-8"; fo.open("w"); fo.write(log.join("\n")); fo.close(); }
})();