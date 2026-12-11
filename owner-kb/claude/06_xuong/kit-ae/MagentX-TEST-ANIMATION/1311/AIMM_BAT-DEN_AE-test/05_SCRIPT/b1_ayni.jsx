// "THƯỚC PHIM AYNI" vẽ tay bằng shape (Việt: footage thiếu thì vẽ trong AE, trực quan hoá là được) + PREVIEW (đổi phiên bản theo timeline) + CON TRỎ "bạn".
// 5 phiên bản đúng mục 9 của brief: v0 AI look · v1 sửa bố cục (3/4, lệch khung, sáng phẳng) · v2 thêm đèn phía xa máy · v3 máy cầm tay + micro-action, chưa grade · v4 đã grade.
// Mọi comp dài 960 frame và dùng đồng hồ của MASTER (frame trong comp = frame của phim).
$.evalFile("G:/Duc Viet/MagentX/TEST ANIMATION/1311/AIMM_BAT-DEN_AE-test/05_SCRIPT/kit.jsx");
(function () {
	app.beginUndoGroup("BATDEN B1");
	try {
		var C = readJSON(ROOT + "05_SCRIPT/copy.json");
		var N = 960, i;
		function ramp(l, p0, c0, p1, c1) { return fx(l, "ADBE Ramp", { "Start of Ramp": p0, "Start Color": hex(c0), "End of Ramp": p1, "End Color": hex(c1) }); }
		// ---------- v0 khổ lớn: chính diện, đối xứng, sáng phẳng, da nhựa ----------
		(function () {
			var c = newComp("AYNI_v0", W, H, N, "2_PHAN-TU");
			var bg = solid(c, "phong chung chung", "#CFC6BC"); ramp(bg, [540, 300], "#DDD5CC", [540, 1900], "#B5ABA0");
			ellL(c, "quang sang", { w: 1000, h: 1100, fill: "#FFFFFF", fillOp: 26, px: 540, py: 820 });
			ellL(c, "toc sau", { w: 470, h: 620, fill: "#2B211C", px: 540, py: 930 });
			ellL(c, "vai", { w: 980, h: 620, fill: "#44506A", px: 540, py: 1760 });
			rectL(c, "co", { w: 130, h: 200, fill: "#EBC8AE", px: 540, py: 1180 });
			ellL(c, "mat", { w: 360, h: 450, fill: "#EBC8AE", px: 540, py: 920 });
			ellL(c, "toc mai", { w: 384, h: 190, fill: "#2B211C", px: 540, py: 742 });
			ellL(c, "bong nhua 1", { w: 86, h: 190, fill: "#FFFFFF", fillOp: 40, px: 452, py: 900 });
			ellL(c, "bong nhua 2", { w: 46, h: 46, fill: "#FFFFFF", fillOp: 55, px: 622, py: 1006 });
			ellL(c, "mat trai", { w: 54, h: 30, fill: "#1A1410", px: 468, py: 930 });
			ellL(c, "mat phai", { w: 54, h: 30, fill: "#1A1410", px: 612, py: 930 });
			rectL(c, "may trai", { w: 78, h: 9, r: 4, fill: "#3A2C24", px: 468, py: 884 });
			rectL(c, "may phai", { w: 78, h: 9, r: 4, fill: "#3A2C24", px: 612, py: 884 });
			rectL(c, "mieng", { w: 78, h: 15, r: 7, fill: "#B96A6A", px: 540, py: 1046 });
		})();
		// ---------- cảnh quán cà phê (v1–v4) ----------
		function scene(name, o) {
			var c = newComp(name, W, H, N, "2_PHAN-TU"), L = o.light, made = [];
			function A(l) { made.push(l); return l; }
			var SK = L ? "#5A3B2C" : "#C79C82", SW = L ? "#15100E" : "#5E5049", HAIR = L ? "#0A0706" : "#2B211C";
			var wall = A(solid(c, "tuong", "#1A110C", 1300, 2200)); pos(wall, 540, 960);
			if (L) ramp(wall, [1150, 250], "#4D2E19", [200, 1900], "#060404"); else ramp(wall, [650, 100], "#8A7B70", [650, 2100], "#6A5D55");
			if (L) {
				var win = A(rectL(c, "cua so (nguon sang)", { w: 300, h: 980, fill: "#FFD7A3", px: 1090, py: 640 })); blur(win, 110); op(win, 78); win.blendingMode = BlendingMode.SCREEN;
				var sh = shp(c, "nang xien qua khe cua");
				for (i = 0; i < 5; i++) { var y0 = 250 + i * 150; addPath(sh, [[1100, y0], [1100, y0 + 62], [-40, y0 + 62 + 470], [-40, y0 + 470]], { fill: "#FFB870", name: "vet nang " + (i + 1) }); }
				pos(sh, 0, 0); T(sh).property("ADBE Anchor Point").setValue([0, 0]); blur(sh, 16); op(sh, 27); sh.blendingMode = BlendingMode.SCREEN; A(sh);
			} else { A(rectL(c, "cua so nhat", { w: 300, h: 980, fill: "#A89A8E", px: 1050, py: 640 })); }
			A(rectL(c, "mat ban", { w: 1400, h: 520, fill: L ? "#0D0806" : "#4A3F39", px: 540, py: 1772 }));
			if (L) { var ed = A(rectL(c, "mep ban bat sang", { w: 1400, h: 5, fill: "#E08E48", px: 540, py: 1513 })); op(ed, 75); glow(ed, 30, 26, 1.1); }
			// nhân vật: góc 3/4 từ phía bóng, lệch trái, nhìn xuống điện thoại (không nhìn máy)
			var BODY = [[60, 1980], [92, 1340], [196, 1170], [400, 1104], [604, 1170], [708, 1340], [740, 1980]];
			if (L) { var rb = shp(c, "vien sang vai"); addPath(rb, BODY, { fill: "#F2A968", round: 120, name: "vai" }); pos(rb, 13, -9); A(rb); }
			var bd = shp(c, "than"); addPath(bd, BODY, { fill: SW, round: 120, name: "vai" }); pos(bd, 0, 0); A(bd);			A(rectL(c, "co", { w: 92, h: 150, fill: L ? "#472D21" : "#B98E76", px: 432, py: 1090 }));
			A(ellL(c, "toc sau", { w: 280, h: 340, fill: HAIR, px: 476, py: 858 }));
			if (L) A(ellL(c, "vien sang bui toc", { w: 118, h: 118, fill: "#D98A3E", px: 574, py: 708 }));
			A(ellL(c, "bui toc", { w: 118, h: 118, fill: HAIR, px: 564, py: 714 }));
			if (L) A(ellL(c, "vien sang ma", { w: 238, h: 304, fill: "#FFC48A", px: 441, py: 878 }));
			A(ellL(c, "mat", { w: 238, h: 304, fill: SK, px: 430, py: 882 }));
			A(ellL(c, "mui", { w: 34, h: 50, fill: SK, px: 322, py: 912 }));
			A(ellL(c, "toc tren", { w: 262, h: 176, fill: HAIR, px: 458, py: 772 }));
			var eye = shp(c, "mat nham xuong"); addPath(eye, [[-16, 0], [0, 7], [16, 0]], { closed: false, stroke: L ? "#1E120C" : "#3A2A22", sw: 5, cap: 1, name: "mi" }); pos(eye, 372, 896); A(eye);
			A(rectL(c, "moi", { w: 30, h: 7, r: 3, fill: L ? "#7A3F36" : "#B26A64", px: 352, py: 978 }));
			var arm = A(rectL(c, "canh tay", { w: 380, h: 96, r: 48, fill: SW, px: 590, py: 1512 })); rot(arm, -9);
			A(ellL(c, "ban tay", { w: 86, h: 66, fill: L ? "#6B4533" : "#C79C82", px: 742, py: 1470 }));
			// ly cà phê đá (micro-action: xoay ly) + điện thoại úp
			var ly = nul(c, "LY (xoay)"); pos(ly, 800, 1505); made.push(ly);
			var g1 = rectL(c, "ly", { w: 104, h: 190, r: 14, fill: L ? "#2A170D" : "#6E5444", px: 800, py: 1410 }); g1.parent = ly; made.push(g1);
			var g2 = rectL(c, "da 1", { w: 34, h: 34, r: 7, fill: L ? "#C9B39E" : "#E4D8CC", px: 786, py: 1352 }); rot(g2, 14); g2.parent = ly; made.push(g2);
			var g3 = rectL(c, "da 2", { w: 30, h: 30, r: 7, fill: L ? "#B39A84" : "#D9CBBE", px: 818, py: 1372 }); rot(g3, -20); g3.parent = ly; made.push(g3);
			if (L) { var g4 = rectL(c, "vien sang ly", { w: 6, h: 168, r: 3, fill: "#FFD9A8", px: 848, py: 1410 }); g4.parent = ly; glow(g4, 30, 20, 1); made.push(g4); }
			var st = rectL(c, "ong hut", { w: 7, h: 150, r: 3, fill: L ? "#3C2A20" : "#8A7566", px: 812, py: 1300 }); rot(st, 12); st.parent = ly; made.push(st);
			A(rectL(c, "dien thoai up", { w: 150, h: 20, r: 9, fill: L ? "#1B1B1D" : "#3A3A3E", px: 250, py: 1503 }));
			if (L) { var pe = A(rectL(c, "mep dien thoai", { w: 150, h: 3, fill: "#FFC48A", px: 250, py: 1493 })); op(pe, 70); }
			if (L) {
				for (i = 0; i < 12; i++) {
					var m = ellL(c, "bui " + (i + 1), { w: 5 + (i % 4) * 2, fill: "#FFD9A8", px: 500, py: 800 });
					expr(T(m).property("ADBE Position"), 'seedRandom(' + (i + 3) + ', true); x0 = random(240, 960); y0 = random(420, 1380); sp = random(7, 18); [x0 + Math.sin(time * 0.7 + ' + i + ') * 20, y0 - (time * sp) % 260]');
					expr(T(m).property("ADBE Opacity"), '34 + 28 * Math.sin(time * 1.3 + ' + (i * 1.7) + ')'); blur(m, 3); made.push(m);
				}
				var fg = A(ellL(c, "tien canh mo", { w: 760, h: 560, fill: "#040302", px: 40, py: 1900 })); blur(fg, 46);
			}
			if (o.motion) {
				var may = nul(c, "MAY CAM TAY"); pos(may, 540, 960);
				expr(T(may).property("ADBE Position"), 'seedRandom(11, true); a = wiggle(0.42, 11) - value; b = wiggle(2.1, 1.5) - value; value + a + b');
				expr(T(may).property("ADBE Rotate Z"), 'seedRandom(5, true); wiggle(0.33, 0.45)');
				sc(may, 107);
				for (i = 0; i < made.length; i++) if (!made[i].parent) made[i].parent = may;
				expr(T(ly).property("ADBE Rotate Z"), 'Math.sin(time * 2.2) * 3.2');
			}
			if (L && o.grade) {
				var gr = adj(c, "GRADE (am, tuong phan, halation)"); fx(gr, "ADBE Brightness & Contrast 2", { "Contrast": 9 }); glow(gr, 82, 44, 0.28);
				var gn = adj(c, "GRAIN + VIGNETTE"); fx(gn, "ADBE Noise", { "Amount of Noise": 6, "Noise Type": 0 }); fx(gn, "CC Vignette", { "Amount": 70 });
			} else if (L) {
				var ug = adj(c, "CHUA GRADE (phang, nhat mau)"); fx(ug, "ADBE Tint", { "Amount to Tint": 55 }); fx(ug, "ADBE Brightness & Contrast 2", { "Brightness": 10, "Contrast": -24 });
			}
			return c;
		}
		scene("AYNI_v1", { light: false }); scene("AYNI_v2", { light: true }); scene("AYNI_v3", { light: true, motion: true }); scene("AYNI_v4", { light: true, motion: true, grade: true });
		// ---------- FOOTAGE THẬT (Việt chọn 13/11: dùng footage Ayni có sẵn của MagentX thay hình vẽ). Có file trong 02_PROJECT-AE/footage thì ghi đè 5 comp AYNI_v0…v4 ----------
		(function () {
			var FD = ROOT + "02_PROJECT-AE/footage/";
			if (!(new File(FD + "ayni_v4.mp4")).exists) return;
			function imp(n) { return findItem(n) || importFile(FD + n, "5_FOOTAGE"); }
			var clip = imp("ayni_v4.mp4"), still = imp("ayni_v4_still.png"), v0 = imp("ayni_v0_1.png");
			var c0 = newComp("AYNI_v0", W, H, N, "2_PHAN-TU"); add(c0, v0, "v0 · AI look (da nhua, sang phang, nhin may)");
			var c1 = newComp("AYNI_v1", W, H, N, "2_PHAN-TU"); add(c1, still, "khung hinh da sua bo cuc"); var f1 = adj(c1, "SANG PHANG (chua dat den)"); fx(f1, "ADBE Brightness & Contrast 2", { "Brightness": 34, "Contrast": -52 }); fx(f1, "ADBE Tint", { "Amount to Tint": 24 });
			var c2 = newComp("AYNI_v2", W, H, N, "2_PHAN-TU"); add(c2, still, "da dat den (dung yen)");
			var c3 = newComp("AYNI_v3", W, H, N, "2_PHAN-TU"); add(c3, still, "nen"); var l3 = add(c3, clip, "clip may cam tay"); l3.startTime = F(400); var u3 = adj(c3, "CHUA GRADE (phang, nhat mau)"); fx(u3, "ADBE Tint", { "Amount to Tint": 48 }); fx(u3, "ADBE Brightness & Contrast 2", { "Brightness": 8, "Contrast": -22 });
			var c4 = newComp("AYNI_v4", W, H, N, "2_PHAN-TU"); add(c4, still, "nen"); var la = add(c4, clip, "clip · breakout (tu frame 160)"); la.startTime = F(160); var lb = add(c4, clip, "clip · final (tu frame 452)"); lb.startTime = F(452);
			log("AYNI: dung footage that");
		})();
		// ---------- PREVIEW: khung xem trước đổi phiên bản theo đồng hồ MASTER ----------
		(function () {
			var c = newComp("PREVIEW", W, H, N, "2_PHAN-TU");
			function Lr(n, name, f0, f1) { var l = add(c, findItem("AYNI_v" + n), name); span(l, f0, f1); return l; }
			var a4 = Lr(4, "v4 · breakout (dung hinh tai 280)", 160, 305);
			try { a4.timeRemapEnabled = true; var tr = a4.property("ADBE Time Remapping"); tr.setValueAtTime(F(280), F(280)); while (tr.numKeys > 2) tr.removeKey(tr.numKeys); tr.setInterpolationTypeAtKey(2, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.HOLD); } catch (e1) { log("dung hinh loi: " + e1); }
			Lr(3, "v3 · tua", 305, 308); Lr(2, "v2 · tua", 308, 310); Lr(1, "v1 · tua", 310, 313);
			var a0 = Lr(0, "v0 · AI look", 313, 351); keys(T(a0).property("ADBE Position"), [[338, [540, 960], "out"], [350, [-560, 960], "hold"]]);
			var b1 = Lr(1, "v1 · sua bo cuc (truot vao)", 338, 393); keys(T(b1).property("ADBE Position"), [[338, [1640, 960], "out"], [350, [540, 960], "hold"]]);
			var b2 = Lr(2, "v2 · dat den (wipe)", 378, 421); var wp = fx(b2, "ADBE Linear Wipe", { "Wipe Angle": 90, "Feather": 50 }); keys(wp.property("Transition Completion"), [[378, 100, "ease"], [392, 0, "hold"]]);
			var b3 = Lr(3, "v3 · may cam tay", 416, 463); keys(T(b3).property("ADBE Opacity"), [[416, 0, "lin"], [420, 100, "hold"]]);
			var b4 = Lr(4, "v4 · final", 452, 960); keys(T(b4).property("ADBE Opacity"), [[452, 0, "ease"], [462, 100, "hold"]]);
			var dim = solid(c, "toi truoc khi nhac vao", "#000000"); span(dim, 160, 208); keys(T(dim).property("ADBE Opacity"), [[160, 64, "hold"], [200, 64, "out"], [207, 0, "hold"]]);
			var r = newComp("PREVIEW_R", W, H, N, "2_PHAN-TU");
			var pl = add(r, c, "PREVIEW");
			var m = shp(r, "bo goc"); addRect(m, { w: W, h: H, r: 44, fill: "#FFFFFF", name: "khuon" }); pos(m, 540, 960);
			keys(m.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property("ADBE Vector Shape - Rect").property("ADBE Vector Rect Roundness"), [[160, 44, "hold"], [222, 44, "ease"], [238, 0, "hold"], [282, 0, "ease"], [292, 44, "hold"]]);
			matte(pl, m);
		})();		// ---------- CON TRỎ "bạn" (tag multiplayer màu lime). Điểm neo = mũi con trỏ ----------
		(function () {
			var c = newComp("CURSOR_BAN", 260, 150, N, "2_PHAN-TU");
			var t = txt(c, "chu ban", C.ban, { size: 34, color: "#0A0A0A", just: "l", x: 78, y: 96, track: 0 });
			var w = t.sourceRectAtTime(0, false).width + 40;
			var tag = rectL(c, "tag lime", { w: w, h: 54, r: 27, fill: LIME, px: 58 + w / 2, py: 84 }); t.moveBefore(tag);
			var a = shp(c, "mui ten"); addPath(a, [[0, 0], [0, 44], [11, 33], [20, 52], [29, 48], [20, 30], [34, 30]], { fill: "#FFFFFF", stroke: "#0A0A0A", sw: 3, join: 1, name: "mui ten" }); pos(a, 22, 20); T(a).property("ADBE Anchor Point").setValue([0, 0]);
		})();
		log("B1 xong");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	app.endUndoGroup();
	done("b1");
})();
