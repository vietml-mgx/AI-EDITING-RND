// Soát: lưu frame ra PNG. Việc đọc từ scratchpad qc_job.json:
//   {comp, frames[], dir, div}                    → nhiều frame của 1 comp, tên file f<frame 4 số>.png
//   {jobs:[{comp, frame}], dir, div}              → mỗi việc 1 frame của 1 comp, tên file f<số thứ tự 4 số>.png
$.evalFile("G:/Duc Viet/MagentX/TEST ANIMATION/1311/AIMM_BAT-DEN_AE-test/05_SCRIPT/kit.jsx");
(function () {
	try {
		var J = readJSON(SCR + "qc_job.json"), jobs = [], i;
		if (J.jobs) for (i = 0; i < J.jobs.length; i++) jobs.push([J.jobs[i].comp, J.jobs[i].frame, i]);
		else for (i = 0; i < J.frames.length; i++) jobs.push([J.comp, J.frames[i], J.frames[i]]);
		for (i = 0; i < jobs.length; i++) {
			var c = findItem(jobs[i][0]); if (!c) { log("khong thay comp " + jobs[i][0]); continue; }
			var old = c.resolutionFactor; c.resolutionFactor = [J.div || 2, J.div || 2];
			var n = "0000" + jobs[i][2]; n = n.substr(n.length - 4);
			c.saveFrameToPng(F(jobs[i][1]) + 0.001, new File(J.dir + "/f" + n + ".png"));
			c.resolutionFactor = old;
		}
		log("qc " + jobs.length + " frame");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("qc");
})();
