// c9_master.jsx — v03 · bản ráp TEST 8 s (frame 120–312 trên lưới 960 frame): cảnh hổ phách → tắt/bật đèn → khối kính. Chữ phủ ngoài + look + âm thanh.
$.evalFile("G:/Duc Viet/MagentX/TEST ANIMATION/1311/AIMM_BAT-DEN_AE-test/05_SCRIPT/v03/kit3.jsx");
(function () {
	app.beginUndoGroup("V3 MASTER");
	try {
		var C = readJSON(ROOT + "05_SCRIPT/copy.json");
		var m = newComp("V3_MASTER", W, H, 960, null);
		span(add(m, findItem("V3_GEN"), "BAR 3–4 · generate lan thu 47 (ho phach)"), 80, 160);
		span(add(m, findItem("V3_ON"), "BAR 5–8 · tat/bat den → khoi kinh"), 160, 320);
		var EM = { color: LIME, mult: 1.12 };
		// T5b sau DROP: bay từ dưới lên CÙNG CHIỀU với khối kính đang trồi (khớp chuyển động), bung ở frame 200 rồi hãm dài; thoát lên nhanh
		var t5 = txt(m, "T5b · ban thieu quy trinh", C.t5b, { size: 86, color: "#FFFFFF", x: 540, y: 392, em: EM }); span(t5, 200, 237);
		K(P_(t5), [[200, [540, 392 + 560], "x"], [211, [540, 392], "h"]]);
		var b5 = fx(t5, "ADBE Motion Blur", null, "nhoe doc"); b5.property("Direction").setValue(0); K(b5.property("Blur Length"), [[200, 150, "x"], [208, 0, "h"]]);
		K(O_(t5), [[200, 0, "l"], [202, 100, "h"]]); txtGlow(t5, null, 44, 0.7); creep(t5, 1.4);
		outFast(t5, 237, 4, 0, -260);
		// T7: headline 2 dòng ở 1/3 trên (shot cận đã chừa chỗ): dòng 1 gõ dần theo ký tự, dòng 2 theo từng từ đúng lúc cầu sáng nhập vào kính
		var t7a = txt(m, "T7a · van la AI", C.t7a, { size: 82, color: "#FFFFFF", x: 540, y: 372, em: EM }); span(t7a, 245, 280);
		typeIn(t7a, 245, 8, { by: "char", dy: 12, blur: 10 }); txtGlow(t7a, null, 40, 0.65); creep(t7a, 1.3); outFast(t7a, 280, 3, 0, -200);
		var t7b = txt(m, "T7b · khac o nguoi lam", C.t7b, { size: 82, color: "#FFFFFF", x: 540, y: 474, em: EM }); span(t7b, 254, 280);
		typeIn(t7b, 254, 10, { by: "word", dy: 16, blur: 10 }); txtGlow(t7b, null, 40, 0.65); creep(t7b, 1.3); outFast(t7b, 280, 3, 0, -200);
		// T8: "tua lại." bật to cắt cứng đúng phách (ref 2: "not" 36,3 s), dòng 2 vào theo từng từ
		var t8a = txt(m, "T8a · tua lai", C.t8a, { size: 96, color: "#FFFFFF", x: 540, y: 372, em: EM }); span(t8a, 281, 320);
		landIn(t8a, 281, 3, 128, 22); txtGlow(t8a, null, 46, 0.75); creep(t8a, 1.6);
		var t8b = txt(m, "T8b · tung quyet dinh mot", C.t8b, { size: 74, color: "#FFFFFF", x: 540, y: 478, em: EM }); span(t8b, 289, 320);
		typeIn(t8b, 289, 11, { by: "word", dy: 16, blur: 10 }); txtGlow(t8b, null, 38, 0.65); creep(t8b, 1.6);
		// look chung: bloom + grain + vignette
		var lk = adj(m, "LOOK · bloom + grain + vignette"); span(lk, 0, 960);
		glow(lk, 90, 56, 0.22); fx(lk, "ADBE Noise", { "Amount of Noise": 3.5, "Noise Type": 0 }); fx(lk, "CC Vignette", { "Amount": 60 });
		var mixPath = ROOT + "04_AM-THANH/BATDEN_MIX_nhac+SFX_-14LUFS.wav", au = findItem("BATDEN_MIX_nhac+SFX_-14LUFS.wav");
		if (!au && (new File(mixPath)).exists) au = importFile(mixPath, "4_AM-THANH");
		if (au) add(m, au, "AM THANH · mix v02 (tam, se lam lai SFX)");
		m.motionBlur = true; m.shutterAngle = 180;
		m.workAreaStart = F(120); m.workAreaDuration = F(192);
		m.openInViewer();
		app.project.save(new File(ROOT + "02_PROJECT-AE/BATDEN_v03.aep"));
		log("V3_MASTER xong: " + m.numLayers + " layer · da luu BATDEN_v03.aep");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line + " " + (e.fileName || "")); }
	app.endUndoGroup();
	done("c9");
})();
