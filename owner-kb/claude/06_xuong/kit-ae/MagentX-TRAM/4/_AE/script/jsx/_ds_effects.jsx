// Chỉ đọc: liệt kê effect có sẵn trong AE 2027 (matchName + tên hiển thị) để xác nhận các matchName khi viết kit tracking / transition
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
(function () {
	try {
		var out = [], re = /track|stabil|samurai|roto|mocha|tile|blur|displace|wave|ripple|glitch|pixel|mosaic|corner|bulge|grid|turbulent|lens|optics|shake|warp|offset|card|shatter|light sweep|ball|bend|liquid|scatter|vector|venetian|echo|time|rgb|channel|chromatic|glow|grain|noise|keylight|matte|refine/i;
		for (var i = 0; i < app.effects.length; i++) { var e = app.effects[i]; if (re.test(e.displayName) || re.test(e.matchName)) out.push(e.matchName + " | " + e.displayName + " | " + e.category); }
		var f = new File("C:/Users/ceomg/viet-work/tram4/_ae_effects_2027.txt"); f.encoding = "UTF-8"; f.open("w"); f.write(out.join("\n")); f.close();
		log("ok " + out.length + " / " + app.effects.length);
	} catch (e) { log("ERROR " + e.toString()); }
	done("dsfx");
})();
