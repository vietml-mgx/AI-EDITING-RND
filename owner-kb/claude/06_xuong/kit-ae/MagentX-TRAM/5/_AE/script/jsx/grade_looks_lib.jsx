// grade_looks_lib.jsx — 3 look + colorFx (tách từ grade_looks.jsx để script khác dùng lại; sửa số liệu look ở đây)
var LOOKS = [
	// lần 2 (tự soát tờ so sánh): bloom quá tay (cột trắng / cửa sổ loé) → glow ngưỡng cao, cường độ nhỏ; áo xanh quá rực → bỏ vibrance, hạ saturation;
	// look 2 bị bệt sữa (film look bạc) → "neo độ đặc": đen chắc lại, faded ít hơn, highlight hạ
	{ id: 1, ten: "teal toi style nha", lum: { "0007": -6, "0008": 2, "0011": -0.25, "0012": 18, "0013": -22, "0014": -10, "0015": 0, "0016": -18, "0020": 86, "0030": 0, "0028": 0, "0029": 6 }, vig: [-1.2, 45, 0, 70],
	  cb: [-12, 2, 14, 1, 0, -2, 7, 2, -7], glow: [94, 30, 0.12], grain: 3 },
	{ id: 2, ten: "film am mem", lum: { "0007": 7, "0008": 3, "0011": -0.05, "0012": 0, "0013": -30, "0014": 8, "0015": -10, "0016": -4, "0020": 86, "0030": 0, "0028": 12, "0029": 0 }, vig: [-0.8, 48, 0, 75],
	  cb: [-4, 4, 4, 2, 0, -2, 5, 3, -5], glow: [90, 45, 0.15], grain: 4 },
	{ id: 3, ten: "moody tuong phan", lum: { "0007": -10, "0008": -2, "0011": -0.4, "0012": 30, "0013": -30, "0014": -25, "0015": 5, "0016": -25, "0020": 76, "0030": 0, "0028": 0, "0029": 8 }, vig: [-2.0, 38, 0, 60],
	  cb: [-8, 0, 10, 4, 1, -3, 6, 0, -4], glow: [95, 25, 0.1], grain: 3 }
];
function colorFx(l, L, forLut) {
	var fxp = l.property("ADBE Effect Parade"), lu = fxp.addProperty("ADBE Lumetri");
	for (var k in L.lum) { if (forLut && k == "0029") continue; try { lu.property("ADBE Lumetri-" + k).setValue(L.lum[k]); } catch (e) { log("lumetri " + k + ": " + e.toString()); } }
	if (!forLut) { lu.property("ADBE Lumetri-0051").setValue(L.vig[0]); lu.property("ADBE Lumetri-0052").setValue(L.vig[1]); lu.property("ADBE Lumetri-0053").setValue(L.vig[2]); lu.property("ADBE Lumetri-0054").setValue(L.vig[3]); }
	var cb = fxp.addProperty("ADBE Color Balance 2"), N = ["Shadow Red Balance", "Shadow Green Balance", "Shadow Blue Balance", "Midtone Red Balance", "Midtone Green Balance", "Midtone Blue Balance", "Highlight Red Balance", "Highlight Green Balance", "Highlight Blue Balance"];
	for (var j = 0; j < 9; j++) { try { cb.property(N[j]).setValue(L.cb[j]); } catch (e2) { log("color balance " + N[j] + ": " + e2.toString()); } }
	try { cb.property("Preserve Luminosity").setValue(1); } catch (e3) { }
	return l;
}
