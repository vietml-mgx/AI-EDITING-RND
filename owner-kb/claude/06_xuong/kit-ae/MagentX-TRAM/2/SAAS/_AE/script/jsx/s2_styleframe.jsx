// s2 — STYLEFRAME tĩnh cho các cảnh còn lại (mỗi cảnh 1 khung chính, comp SF_xx 30 f, khung đẹp nhất ở f 20) để Việt duyệt look trước khi dựng động.
$.evalFile("G:/Duc Viet/MagentX/TRAM/2/SAAS/_AE/script/jsx/kitFlow.jsx");
(function () {
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/2/SAAS/_AE/TRAM2_SAAS.aep"); if (!app.project.file || app.project.file.fsName != pf.fsName) app.open(pf);
		try { purgeFolder("6_STYLEFRAME"); } catch (e0) { }
		var N = 30, LT = "#F4FFFB", MID = "#0B8F70";
		function sf(name, dark) { var c = newComp(name, W, H, N, "6_STYLEFRAME"); bgFlow(c, N, dark); return c; }
		function img(c, nm, path) { var it = findItem(nm) || importFile(path, "0_ICON"); it.name = nm; return it; }
		function colorWord(l, word, col, font) { try { var d = srcText(l), v = d.value, i0 = v.text.indexOf(word); if (i0 < 0) return; var cr = v.characterRange(i0, i0 + word.length); cr.fillColor = hex(col); if (font) cr.font = font; d.setValue(v); } catch (e) { log("colorWord: " + e.toString()); } }
		function txtC(c, nm, s, x, y, size, col, font, al) { return fTxt(c, nm, s, { size: size, x: x, y: y, color: col, font: font, al: al }); }
		function glassRow(c, nm, x, y, w, h, dark) { var g = glassS(c, nm, w, h, h / 2, x, y, { fill: dark ? GLASS : "#FFFFFF", fillOp: dark ? 42 : 72, rim: dark ? LINE : "#FFFFFF", rimOp: dark ? 24 : 90 }); return g; }
		function splitText(c, nm, a, b, x, y, size, gap, col) {   // "chữ ▢ chữ": 2 từ tách 2 bên 1 khoảng trống (icon / thẻ đặt vào giữa) — DNA ref
			var l1 = txtC(c, nm + " trai", a, x - gap / 2, y, size, col, SFM, "r"), l2 = txtC(c, nm + " phai", b, x + gap / 2, y, size, col, SFM, "l"); return [l1, l2];
		}
		var A = findItem("EL_draft480_A"), B = findItem("EL_hd1080_B"), GOC = findItem("GOC");
		function clipCard(c, nm, item, x, y, w, h, r, t0, o) {
			o = o || {}; var v = vcardS(c, nm, item, w, h, r, { t0: t0 || 0, mosaic: o.mosaic, blur: o.blur, sharpen: o.sharpen }); var l = add(c, v.comp, nm); pos(l, x, y);
			fx(l, "ADBE Drop Shadow", { "Opacity": 0.22 * 255, "Distance": 0, "Softness": 150, "Shadow Color": hex("#000506") }); cardRimS(c, nm + " vien", w, h, r, x, y, "#FFFFFF", 2.5, 40); return l;
		}
		// ---------- M2 · sáng · 3 lỗi ----------
		var c = sf("SF_M2_sai", false);
		var tt = txtC(c, "tieu de", "lần nào cũng sai", 540, 560, 64, DARKT); colorWord(tt, "sai", MID, "SFProDisplay-Semibold");
		var rows = [["góc máy", "icon_02_camera.png"], ["diễn xuất", "icon_03_masks.png"], ["đủ thứ hết", "icon_04_warning.png"]];
		for (var i = 0; i < 3; i++) { var y = 800 + i * 190; glassRow(c, "dong " + i, 540, y, 760, 150, false); icon(c, "icon " + i, rows[i][1], 230, y, 120); txtC(c, "chu " + i, rows[i][0], 330, y + 20, 58, DARKT, SFM, "l"); tickS(c, "x " + i, 840, y, 70, 0, "x"); }
		// ---------- M3 · sáng · dải icon + pill seedance ----------
		c = sf("SF_M3_seedance", false);
		txtC(c, "tieu de", "kể cả model xịn như", 540, 800, 62, DARKT);
		var IC = ["icon_01_clapperboard.png", "icon_10_sparkle.png", "icon_02_camera.png", "icon_08_prompt-doc.png", "icon_05_coin.png", "icon_09_chat.png", "icon_03_masks.png", "icon_07_magnifier.png"];
		for (i = 0; i < 8; i++) { var x = [-20, 120, 260, 820, 960, 1100, 400, 680][i]; if (i >= 6) continue; var cc = ellL(c, "o tron " + i, { w: 128, fill: "#FFFFFF", px: x, py: 990 }); fx(cc, "ADBE Drop Shadow", { "Opacity": 40, "Distance": 4, "Softness": 30, "Shadow Color": hex("#063A40") }); icon(c, "ic " + i, IC[i], x, 990, 84); }
		var p3 = pillS(c, "pill seedance", "seedance 2.5", 540, 990, { h: 128, size: 52, fill: MINT, tcol: DARKT }); fx(p3.bg, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 50, "Glow Intensity": 0.5, "Composite Original": 1 });
		// ---------- M4 · tối · đúng ▢ cách + mất tiền 2 lần ----------
		c = sf("SF_M4_dung-cach", true);
		splitText(c, "dung cach", "đúng", "cách", 540, 900, 118, 250, LT); icon(c, "dong xu giua", "icon_05_coin.png", 540, 860, 200);
		var t4 = txtC(c, "mat tien", "chứ không là mất tiền 2 lần", 540, 1180, 56, LT); colorWord(t4, "mất tiền 2 lần", MINT);
		var co1 = icon(c, "xu bay 1", "icon_05_coin.png", 330, 1420, 130); R_(co1).setValue(-18); var co2 = icon(c, "xu bay 2", "icon_05_coin.png", 760, 1360, 110); R_(co2).setValue(22);
		// ---------- M5 · sáng · màn hình Higgsfield (OBS) ----------
		c = sf("SF_M5_gen-lai", false);
		splitText(c, "gen lai", "gen lại", "full hd", 540, 470, 86, 150, DARKT); icon(c, "sparkle gen lai", "icon_10_sparkle.png", 540, 440, 100);
		var sc5 = glassS(c, "man hinh", 920, 1080, 44, 540, 1080, { fill: "#FFFFFF", fillOp: 80, rim: "#FFFFFF", rimOp: 95 });
		var ph = rectL(c, "cho man hinh OBS", { w: 860, h: 120, r: 26, fill: "#0B3A40", px: 540, py: 640 }); txtC(c, "nhan OBS", "màn hình Higgsfield · Seedance 2.5 (OBS)", 540, 655, 34, LT, SFM);
		clipCard(c, "the nhap", A, 320, 1090, 380, 600, 30, 0.6); clipCard(c, "the full hd", B, 760, 1090, 380, 600, 30, 1.0);
		var tg5 = toggleS(c, "cong tac", 900, 1460, false); txtC(c, "nhan full hd", "full hd", 820, 1475, 36, DARKT, SFM, "r");
		var hb5 = ellL(c, "nen tim", { w: 70, fill: "#FFFFFF", px: 470, py: 1335 }); heartS(c, "tim", 470, 1337, 36, null); var hf = c.layer(1).property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property("ADBE Vector Graphic - Fill"); hf.property("ADBE Vector Fill Color").setValue(hex(MINT)); hf.property("ADBE Vector Fill Opacity").setValue(100);
		var ne = shp(c, "dau khac"); addPath(ne, [[-40, -16], [40, -16]], { closed: false, stroke: DARKT, sw: 12, cap: 1, name: "n1" }); addPath(ne, [[-40, 16], [40, 16]], { closed: false, stroke: DARKT, sw: 12, cap: 1, name: "n2" }); addPath(ne, [[20, -46], [-20, 46]], { closed: false, stroke: MID, sw: 12, cap: 1, name: "g" }); pos(ne, 540, 1090);
		var neb = ellL(c, "nen dau khac", { w: 130, fill: "#FFFFFF", px: 540, py: 1090 }); neb.moveAfter(ne);
		// ---------- M7 · sáng · nháp → nét + checklist ----------
		c = sf("SF_M7_y-nguyen", false);
		splitText(c, "chi net hon", "chỉ", "nét hơn", 540, 330, 90, 120, DARKT); var sp7 = icon(c, "sparkle", "icon_10_sparkle.png", 540 - 25, 300, 90);
		var cd7 = vcardS(c, "MG7 net", A, 600, 780, 36, { t0: 0.2, sharpen: 20 }); var dr7 = add(cd7.comp, A, "nhap"); sc(dr7, 780 / A.height * 100 * 1.02); pos(dr7, 300, 390); dr7.startTime = -0.2;
		fx(dr7, "ADBE Mosaic", { "Horizontal Blocks": 44, "Vertical Blocks": 57, "Sharp Colors": 0 }); fx(dr7, "ADBE Linear Wipe", { "Transition Completion": 52, "Wipe Angle": 90, "Feather": 0 });
		var mm7 = rectL(cd7.comp, "matte 2", { w: 600, h: 780, r: 36, fill: "#FFFFFF", px: 300, py: 390 }); dr7.setTrackMatte(mm7, TrackMatteType.ALPHA); mm7.enabled = false; mm7.moveBefore(dr7);
		var l7 = add(c, cd7.comp, "the nhap → net"); pos(l7, 540, 860); fx(l7, "ADBE Drop Shadow", { "Opacity": 0.22 * 255, "Distance": 0, "Softness": 150, "Shadow Color": hex("#000506") });
		var sl7 = rectL(c, "vach quet", { w: 5, h: 772, fill: MINT, px: 540 - 300 + 600 * 0.52, py: 860 }); fx(sl7, "ADBE Glo2", { "Glow Threshold": 30, "Glow Radius": 30, "Glow Intensity": 1.3, "Composite Original": 1 });
		var items7 = ["góc máy", "chuyển động", "diễn xuất"]; for (i = 0; i < 3; i++) { var y7 = 1380 + i * 118; glassRow(c, "ck " + i, 540, y7, 600, 96, false); tickS(c, "tick " + i, 290, y7, 60, 0); txtC(c, "ck chu " + i, items7[i], 340, y7 + 15, 44, DARKT, SFM, "l"); }
		// ---------- M8 · tối · biểu đồ rẻ hơn ≠ ít đi ----------
		c = sf("SF_M8_re-hon", true);
		splitText(c, "re hon it di", "rẻ hơn", "ít đi", 540, 420, 92, 150, LT); txtC(c, "khac", "≠", 540, 420, 92, MINT, "SFProDisplay-Semibold");
		function chart(cx, cy, title, hs, mark) {
			var g = glassS(c, "bieu do " + title, 820, 470, 44, cx, cy, { fillOp: 46 }); txtC(c, "nhan " + title, title, cx - 360, cy - 165, 40, LT, SFM, "l");
			for (var j = 0; j < hs.length; j++) { var bh = hs[j], bx = cx - 250 + j * 170; var b = rectL(c, "cot " + title + j, { w: 120, h: bh, r: 18, fill: j == hs.length - 1 ? MINT : "#2E8B7E", px: bx, py: cy + 180 - bh / 2 }); }
			tickS(c, "dau " + title, cx + 330, cy - 175, 64, 0, mark);
		}
		chart(540, 820, "giá mỗi lần thử", [300, 230, 150, 60], "v"); chart(540, 1380, "số lần thử", [250, 250, 250, 250], "x");
		// ---------- M9 · sáng · logo AI MEDIA MASTERY ----------
		c = sf("SF_M9_aimm", false);
		var lg = img(c, "Typo-07.png", "G:/Duc Viet/MagentX/Typo/Typo-07.png"); var ll = add(c, lg, "logo AIMM"); sc(ll, 760 / lg.width * 100); pos(ll, 540, 900); fx(ll, "ADBE Tint", { "Map White To": hex(DARKT), "Map Black To": hex(DARKT) });
		var ln = shp(c, "net ve"); addPath(ln, [[-330, 0], [330, 0]], { closed: false, stroke: MID, sw: 6, cap: 1, name: "ke" }); pos(ln, 540, 1130);
		// ---------- M10 · tối · anh Hiếu + ✕ dùng tool / copy prompt ----------
		c = sf("SF_M10_hieu", true);
		var hf10 = img(c, "face_hieu.png", "G:/Duc Viet/MagentX/HIEU/1/hybrid1/face_hieu.png"); var hp = newComp("MG10 avatar", 460, 460, N, "3_MG-PHAN-TU"); var hl = add(hp, hf10, "anh"); sc(hl, 460 / Math.min(hf10.width, hf10.height) * 100 * 1.25); pos(hl, 230, 230 + 40);
		var hm = ellL(hp, "matte tron", { w: 460, fill: "#FFFFFF", px: 230, py: 230 }); hl.setTrackMatte(hm, TrackMatteType.ALPHA); hm.enabled = false; hm.moveBefore(hl);
		var hav = add(c, hp, "anh hieu tron"); pos(hav, 540, 760); var ring = ellL(c, "vien tron", { w: 484, stroke: MINT, sw: 6, px: 540, py: 760 }); fx(ring, "ADBE Glo2", { "Glow Threshold": 30, "Glow Radius": 30, "Glow Intensity": 0.8, "Composite Original": 1 });
		txtC(c, "ten", "anh hiếu", 540, 1080, 52, LT, SFM);
		var p10 = ["dùng tool", "copy prompt"]; for (i = 0; i < 2; i++) { var yy = 1260 + i * 150; var pp = pillS(c, "pill " + i, p10[i], 520, yy, { h: 110, size: 46, fill: "#0B3A40", tcol: LT, w: 520, stroke: "#DFFFF4", strokeOp: 30 }); tickS(c, "x10 " + i, 820, yy, 64, 0, "x"); var st = rectL(c, "gach " + i, { w: 330, h: 5, fill: LT, px: 520, py: yy }); op(st, 70); }
		// ---------- M11 · sáng · bảng prompt + kính lúp ----------
		c = sf("SF_M11_loi", false);
		splitText(c, "loi o dau", "lỗi nằm", "ở đâu", 540, 360, 84, 140, DARKT); icon(c, "canh bao loi", "icon_04_warning.png", 540, 330, 104);
		glassS(c, "bang prompt", 820, 900, 44, 540, 980, { fill: "#FFFFFF", fillOp: 82, rim: "#FFFFFF", rimOp: 95 }); txtC(c, "prompt nhan", "prompt", 180, 610, 36, MID, "SFProDisplay-Semibold", "l");
		var LW = [620, 540, 660, 420, 600, 500, 640, 380]; for (i = 0; i < LW.length; i++) { var ly = 690 + i * 80; var bar = rectL(c, "dong " + i, { w: LW[i], h: 26, r: 13, fill: i == 4 ? MINT : "#CFE9E1", px: 180 + LW[i] / 2, py: ly }); if (i == 4) { fx(bar, "ADBE Glo2", { "Glow Threshold": 30, "Glow Radius": 26, "Glow Intensity": 0.8, "Composite Original": 1 }); } }
		icon(c, "kinh lup", "icon_07_magnifier.png", 760, 1050, 260);
		// ---------- A6 · Trâm cận + 3 pill ----------
		c = newComp("SF_A6_sua-dung-cho", W, H, N, "6_STYLEFRAME"); var g6 = add(c, GOC, "Tram can"); g6.startTime = -F(1530); bottomShade(c, 0, N, { op: 66, top: 50 });
		var P6 = [["sửa đúng chỗ", MINT, DARKT], ["thử ít lần", MINT, DARKT], ["tiết kiệm", "#0B3A40", LT]]; for (i = 0; i < 3; i++) { var pp6 = pillS(c, "pill6 " + i, P6[i][0], 540, 1330 + i * 132, { h: 108, size: 46, fill: P6[i][1], tcol: P6[i][2] }); }
		// ---------- A7 · Trâm rộng + CTA nhắn tin ----------
		c = newComp("SF_A7_nhan-tin", W, H, N, "6_STYLEFRAME"); var g7 = add(c, GOC, "Tram rong"); g7.startTime = -F(1612); bottomShade(c, 0, N, { op: 66, top: 50 });
		icon(c, "chat", "icon_09_chat.png", 540, 1290, 210); var p7 = pillS(c, "pill nhan tin", "nhắn tin cho tụi mình", 540, 1500, { h: 112, size: 48, fill: MINT, tcol: DARKT }); fx(p7.bg, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 44, "Glow Intensity": 0.5, "Composite Original": 1 });
		// ---------- M12 · sáng · logo MagentX ----------
		c = sf("SF_M12_logo", true);
		var lx = img(c, "logo alt1.png", "G:/Duc Viet/MagentX/MAGENTX LOGO/logo alt1.png"); var lxl = add(c, lx, "logo MagentX"); sc(lxl, 1500 / lx.width * 100 * 0.5); pos(lxl, 540, 930);   /* logo alt1 có lề trong suốt rộng: 1500 px ảnh ≈ 760 px chữ */ fx(lxl, "ADBE Glo2", { "Glow Threshold": 40, "Glow Radius": 40, "Glow Intensity": 0.4, "Composite Original": 1 });
		txtC(c, "chu aimm", "ai media mastery", 540, 1120, 44, LT, SFM);
		log("styleframe xong: " + app.project.numItems + " item");
		app.project.save();
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line); }
	done("s2");
})();
