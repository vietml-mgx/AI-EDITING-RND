// h1 — dựng project HOITHAM: nạp footage, SHOWCASE (33 shot theo bang.json Phase 2 lần 2), ENDCARD (logo AIMM + LV3 + ô comment "MASTERY"), MASTER.
$.evalFile("G:/Duc Viet/MagentX/TEST ANIMATION/1411/AIMM_HOI-THAM/05_SCRIPT/ae/jsx/kitH.jsx");
(function () {
	try {
		// ---------- project ----------
		var pf = new File(CFG.proj);
		var cur = app.project.file ? app.project.file.fsName : "";
		if (cur != pf.fsName) {
			if (pf.exists) app.open(pf);
			else {
				if (app.project.numItems > 0) app.newProject();
				if (app.project.numItems > 0) { log("ERROR: AE dang mo project khac (" + cur + ") — khong ghi de, dung lai."); done("h1"); return; }
				app.project.save(pf);
			}
		}
		app.project.bitsPerChannel = 16;
		var B = readJSON(CFG.bang);

		// ---------- footage ----------
		var chat = imp("CHAT_3D_v2 (Remotion)", CFG.chat, "0_FOOTAGE");
		var mus = imp("NHAC P2v2 (ghep 34,8 s)", CFG.music, "0_FOOTAGE");
		var sfx = imp("SFX stem P4", CFG.sfx, "0_FOOTAGE");
		var logo = imp("AIMM logo (Typo decor 2)", CFG.logo, "0_FOOTAGE");
		var badge = imp("LV3 Brand Production", CFG.badge, "0_FOOTAGE");
		var clips = {};
		for (var i = 0; i < B.show.length; i++) {
			var c = B.show[i].clip;
			if (!clips[c]) clips[c] = imp("hoc vien " + c + ".mp4", CFG.src + c + ".mp4", "0_FOOTAGE/WATERMARK");
		}
		log("chat " + chat.width + "x" + chat.height + " " + chat.frameRate + "fps " + (chat.duration * FPS).toFixed(1) + "f");

		// ---------- SHOWCASE: cắt cứng đúng phách ----------
		var S = newComp("SHOWCASE", W, H, DUR, "1_COMP");
		var n = B.show.length;
		var inF = [], outF = [];
		for (i = 0; i < n; i++) inF.push(i == 0 ? CUT : fr(B.show[i].t0));
		for (i = 0; i < n; i++) outF.push(i < n - 1 ? inF[i + 1] : ENDF);
		for (i = 0; i < n; i++) {
			var s = B.show[i];
			var srcIn = (s.ma == "S35") ? 160 / FPS : s.src_in;   // khớp cú dive: frame 159 trong chat → 160 ở đây
			var l = S.layers.add(clips[s.clip]);
			l.name = ("0" + s.n).slice(-2) + " " + s.ma + " · " + s.canh;
			l.audioEnabled = false;
			l.startTime = F(inF[i]) - srcIn;
			l.inPoint = F(inF[i]);
			l.outPoint = F(outF[i]);
			if (s.ma == "S35") {   // nối cú dive: bắt đầu 109 % rồi đẩy tiếp (bung → hãm)
				K(S_c(l), [[inF[i], s3(109), "x"], [outF[i], s3(115)]]);
			}
		}
		log("SHOWCASE " + n + " shot, frame " + inF[0] + " → " + ENDF);

		// ---------- ENDCARD ----------
		var EN = DUR - ENDF;   // 137 frame
		var E = newComp("ENDCARD", W, H, EN, "1_COMP");
		var bg = solid(E, "nen", "#031A1F");
		fx(bg, "ADBE Ramp", { "Start of Ramp": [960, 380], "Start Color": hex("#0B3B41"), "End of Ramp": [960, 1250], "End Color": hex("#020D10"), "Ramp Shape": 2 });
		fx(bg, "ADBE Noise", { "Amount of Noise": 3.5 });
		var blob = ellL(E, "quang mint", { w: 1100, h: 560, fill: MINTH, px: 960, py: 360 });
		blur(blob, 180);
		K(O_(blob), [[0, 0, "x"], [12, 14], [EN - 1, 10]]);
		// logo AIMM
		var lg = E.layers.add(logo); lg.name = "logo AIMM";
		T(lg).property("ADBE Anchor Point").setValue([699.5, 700]);
		pos(lg, 960, 318);
		K(S_c(lg), [[0, s3(74), "x"], [9, s3(67), "c"], [EN - 1, s3(69.5)]]);
		K(O_(lg), [[0, 70, "x"], [3, 100]]);
		var lb = blur(lg, 0); var lbp = lb.property("Blurriness"); K(lbp, [[0, 22, "x"], [7, 0]]);
		// badge LV3
		var bd = E.layers.add(badge); bd.name = "badge LV3";
		T(bd).property("ADBE Anchor Point").setValue([2294.5, 2259.5]);
		sc(bd, 13.4);
		K(P_(bd), [[14, [960, 680], "x"], [22, [960, 640], "c"], [EN - 1, [960, 636]]]);
		K(O_(bd), [[14, 0, "x"], [19, 100]]);
		// nhãn COMMENT
		var lab = txt(E, "nhan COMMENT", CFG.label, { size: 30, font: SFS, color: MINTH, track: 320, just: "c", x: 960, y: 786 });
		K(O_(lab), [[26, 0, "x"], [31, 100]]);
		// ô bình luận (kiểu khung chat)
		var px0 = 960, py0 = 868, pw = 780, ph = 108;
		var pill = rectL(E, "o binh luan", { w: pw, h: ph, r: ph / 2, fill: "#0E2E33", stroke: MINTH, sw: 2, strokeOp: 45, px: px0, py: py0 });
		K(S_c(pill), [[26, s3(92), "x"], [33, s3(100)]]);
		K(O_(pill), [[26, 0, "x"], [30, 100]]);
		var stOp = pill.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property("ADBE Vector Graphic - Stroke").property("ADBE Vector Stroke Opacity");
		K(stOp, [[54, 45, "x"], [56, 100, "c"], [70, 45]]);
		var ph0 = txt(E, "placeholder", CFG.placeholder, { size: 38, font: SFM, color: "#7E9EA2", track: 0, just: "l", x: px0 - pw / 2 + 48, y: py0 + 13 });
		ph0.inPoint = F(26); ph0.outPoint = F(28);
		var tx = txt(E, "MASTERY", "M", { size: 58, font: SFB, color: "#FFFFFF", track: 60, just: "l", x: px0 - pw / 2 + 48, y: py0 + 21 });
		var word = CFG.word, sp = srcText(tx);
		for (i = 1; i <= word.length; i++) { var d = sp.value; d.text = word.substr(0, i); sp.setValueAtTime(F(28 + 2 * (i - 1)), d); }
		tx.inPoint = F(28);
		var fz = app.fonts.getFontsByPostScriptName(sp.value.font); log("font file MASTERY = " + (fz.length ? fz[0].location : "?"));
		log("font MASTERY = " + sp.value.font + " · label = " + srcText(lab).value.font + " · placeholder = " + srcText(ph0).value.font);
		var caret = rectL(E, "con tro go", { w: 4, h: 58, r: 2, fill: MINTH, px: px0 - pw / 2 + 48, py: py0 });
		caret.inPoint = F(26); caret.outPoint = F(EN);
		expr(P_(caret), 'var t = thisComp.layer("MASTERY"); var x = ' + (px0 - pw / 2 + 48) + '; if (time >= t.inPoint) { var r = t.sourceRectAtTime(time, false); x = t.toComp([r.left + r.width, 0])[0] + 9; } [x, value[1]]');
		expr(O_(caret), 'Math.floor((time - inPoint) * 2.6) % 2 == 0 ? 100 : 0');
		// nút gửi
		var bx = px0 + pw / 2 - 58, by = py0;
		var btn = shp(E, "nut gui");
		addEll(btn, { w: 84, fill: MINTH });
		addPath(btn, [[-15, -15], [17, 0], [-15, 15], [-8, 0]], { fill: TEALD, closed: true });
		pos(btn, bx, by);
		K(S_c(btn), [[26, s3(70), "x"], [32, s3(100), "h"], [53, s3(100), "a"], [55, s3(84), "x"], [59, s3(112), "c"], [64, s3(100)]]);
		K(O_(btn), [[26, 0, "x"], [30, 100]]);
		var gl = glow(btn, 40, 40, 0); K(gl.property("Glow Intensity"), [[54, 0, "x"], [56, 2.2, "c"], [72, 0.3]]);
		var rip = ellL(E, "gon song", { w: 84, stroke: MINTH, sw: 3, px: bx, py: by });
		rip.inPoint = F(55);
		K(S_c(rip), [[55, s3(100), "x"], [74, s3(330)]]);
		K(O_(rip), [[55, 90, "x"], [74, 0]]);
		// tối dần cuối
		var fade = solid(E, "toi dan", "#000000");
		K(O_(fade), [[EN - 11, 0, "a"], [EN - 1, 100]]);

		// ---------- MASTER ----------
		var M = newComp("MASTER", W, H, DUR, "0_MASTER");
		var am = M.layers.add(mus); am.name = "nhac";
		var as = M.layers.add(sfx); as.name = "sfx";
		var ls = M.layers.add(S); ls.name = "SHOWCASE";
		ls.inPoint = F(CUT); ls.outPoint = F(ENDF);
		var lc = M.layers.add(chat); lc.name = "CHAT 3D";
		lc.outPoint = F(CUT);
		var le = M.layers.add(E); le.name = "ENDCARD"; le.startTime = F(ENDF);
		M.openInViewer();
		app.project.save();
		log("MASTER " + DUR + "f · project " + app.project.file.fsName);
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("h1");
})();
