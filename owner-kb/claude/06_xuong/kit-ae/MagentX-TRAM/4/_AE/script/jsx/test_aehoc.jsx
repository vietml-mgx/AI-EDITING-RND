// TEST 5,4 s — áp kiến thức học YouTube 15/11 (refs\_KIEN-THUC-AE-transition-tracking-3D-talkinghead.md):
//  · chữ đứng SAU người (matte RVM → luma track matte cho bản sao footage đặt trên chữ)            [C6, A-kỹ thuật 1]
//  · thẻ bám đầu (đường đầu tính từ matte → keyframe vào Null, parent thẻ vào Null, lọc mượt)       [A6, C-tự động hoá]
//  · cắt cứng punch-in "camera switch" + pound + shake tắt dần + Directional Blur 2–3 frame        [B "multicam", D1–D4, D9]
// Nguồn: TRAM 4 A-roll 40,5–45,9 s ("nếu bạn muốn tiết kiệm credit và thời gian, bạn phải biết lỗi nằm ở đâu: input, prompt hay là model")
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/kit4.jsx");
var FOLD = "8_TEST AE hoc YouTube";
$.evalFile("G:/Duc Viet/MagentX/TRAM/4/_AE/script/jsx/p3_sf_kit.jsx");
FOLD = "8_TEST AE hoc YouTube";
var W0 = "C:/Users/ceomg/viet-work/test_aehoc/";
function readJSON(p) { var f = new File(p); f.open("r"); var s = f.read(); f.close(); return eval("(" + s + ")"); }
(function () {
	try {
		var pf = new File("G:/Duc Viet/MagentX/TRAM/4/_AE/TRAM4.aep"); if (!(app.project.file && app.project.file.fsName == pf.fsName)) app.open(pf);
		FPS = 30; W = 1080; H = 1920; var N = 162, T0 = 40.5;
		var MOV = findItem("cat_tho_1080_AE-sach.mov");
		var MT = findItem("a00000.png");
		if (!MT) { var io = new ImportOptions(new File(W0 + "alpha/a00000.png")); io.sequence = true; MT = app.project.importFile(io); MT.parentFolder = folder(FOLD); }
		MT.mainSource.conformFrameRate = 30;
		var HD = readJSON(W0 + "dau.json").pts;
		// ---------- cảnh (chưa punch): footage · chữ sau người · bản sao người (luma matte) · thẻ bám đầu ----------
		var sc0 = C = newComp("TEST_AEHOC · canh", W, H, N, FOLD);
		var bg = add(C, MOV, "footage"); bg.startTime = -T0; bg.audioEnabled = false;
		// chữ to SAU người: "lỗi" + "ở đâu?" — đặt ngang đầu (đỉnh đầu ~460, đầu ~460–760)
		// đặt TRÊN đầu, dòng 2 lấn xuống sau tóc ~60 px → vẫn đọc được mà có chiều sâu (đầu che chân chữ)
		var t1 = T4("chu sau · loi", "lỗi", 300, FX, WH, 540, 335, "c", -40); var t2 = T4("chu sau · o dau", "ở đâu?", 200, FX, GR, 540, 497, "c", -40);
		anRise4(t1, [80]); anRise4(t2, [93, 96]); centerAnchor(t1); centerAnchor(t2); live(t1, 1.2); live(t2, 1.0); shT(t1); shT(t2);
		var mt = add(C, MT, "matte nguoi (RVM)"); var pr = add(C, MOV, "nguoi (truoc chu)"); pr.startTime = -T0; pr.audioEnabled = false; pr.setTrackMatte(mt, TrackMatteType.LUMA); mt.enabled = false;
		// Null bám đầu: keyframe từ JSON (cx, top) — 1 key / frame
		var hn = nul(C, "DAU (bam tu matte)"), ts = [], vs = [];
		for (var i = 2; i < N; i++) { ts.push(i / 30); vs.push([HD[i][0], HD[i][3]]); }
		P_(hn).setValuesAtTimes(ts, vs);
		// thẻ kính "credit · thời gian" ngay trên đầu, đi theo đầu (parent Null) — vào @30 ("credit"), ra trước cú cắt
		var gN = nul(C, "the bam dau"); pos(gN, HD[40][0], HD[40][3] - 120);
		var g = glass("the credit", 470, 112, 56, HD[40][0], HD[40][3] - 120); shUI(g[1]);
		var ic = icon3("icon dong xu", "icon_05_coin.png", HD[40][0] - 175, HD[40][3] - 120, 74, 0);
		var tt = uiT("chu credit", "credit · thời gian", 40, FS, INK, HD[40][0] - 125, HD[40][3] - 106);
		var kids = [g[0], g[1], ic, tt]; for (i = 0; i < kids.length; i++) kids[i].parent = gN;
		gN.parent = hn;   /* parent sau khi đặt chỗ ở frame hiện tại (0) → thẻ giữ khoảng cách cố định với đầu */
		K(S_c(gN), [[30, s3(70), "g"], [41, s3(100), "h"]]); for (i = 0; i < kids.length; i++) K(O_(kids[i]), [[30, 0, "l"], [33, 100, "h"], [58, 100, "a"], [63, 0, "h"]]);
		// 3 pill trước người, bám đầu 1 phần (parallax 50 %): input @107, prompt @127, model @145
		var PL = [["input", 107, -250], ["prompt", 127, 0], ["model", 145, 250]], pn = nul(C, "pill · theo dau 50%");
		expr(P_(pn), 'var h = thisComp.layer("DAU (bam tu matte)").transform.position; [540 + (h[0] - 575) * 0.5, 1250 + (h[1] - 460) * 0.5]');
		for (i = 0; i < 3; i++) { var p = pillS(C, "pill " + PL[i][0], PL[i][0], 540 + PL[i][2], 1250, { h: 96, size: 44, fill: i == 2 ? GR : "#FFFFFF", tcol: INK }); shUI(p.bg);
			var nn = grp("pill " + i, 540 + PL[i][2], 1250, [p.bg, p.t]); K(S_c(nn), [[PL[i][1], s3(55), "g"], [PL[i][1] + 11, s3(100), "h"]]); K(O_(p.bg), [[PL[i][1], 0, "l"], [PL[i][1] + 3, 100, "h"]]); K(O_(p.t), [[PL[i][1], 0, "l"], [PL[i][1] + 3, 100, "h"]]); nn.parent = pn; }
		mblurAll(C);
		// ---------- comp chính: PUNCH-IN KEYFRAME NẢY (Việt 15/11: "cú punch in dùng keyframe nảy ko dùng jumpcut tránh khựng") ----------
		// bản cũ (cắt cứng 103 → 129 % + shake + Directional Blur) bị khựng → thay bằng lò xo tắt dần (spring):
		//  · tốc độ liên tục ở MỌI frame (không nhảy cóc, không frame đứng chết) — đúng luật "đỉnh tốc độ ở giữa cú, không Easy Ease giữa chừng"
		//  · bỏ shake + Directional Blur (rung trên cú zoom = giật); motion blur 180° phủ đoạn nhanh 2–5 frame đầu
		//  · nền "luôn trôi": × 1 → 1,012 cả clip để trước/sau cú punch không đứng chết
		// A "nảy": ζ 0,55, đỉnh @+7f → 100 → 124,8 → 121,7 → 122     B "mượt": ζ 1 (critically damped), không vượt, 90 % @+9f
		// neo = mặt (575, 610) → mặt trượt về (540, 700) cùng tiến độ p của scale
		var face = [575, 610], FTO = [540, 700], STO = 122, TP = 62;   /* vào mềm trễ ~1,5 frame → bắt đầu sớm 1 frame để đỉnh vẫn ~@70 */
		function punch(name, zeta, w0) {
			var c = C = newComp(name, W, H, N, FOLD); c.bgColor = [0, 0, 0];
			var l = add(C, sc0, "canh · punch-in keyframe (spring z " + zeta + ")"); l.motionBlur = true;
			T(l).property("ADBE Anchor Point").setValue(face);
			// vào mềm 3 frame: đích của lò xo tăng dần trong 3 frame (trung bình 8 mẫu của đáp ứng bậc) → gia tốc không bật 0 → max trong 1 frame
			var SP = "var z = " + zeta + ", w = " + w0 + ", r = 3 / 30, t = time - " + TP + " / 30, p = 0;\n" +
				"function sp(u) { if (u <= 0) return 0; if (z < 1) { var wd = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * u) * (Math.cos(wd * u) + z * w / wd * Math.sin(wd * u)); } return 1 - Math.exp(-w * u) * (1 + w * u); }\n" +
				"for (var i = 0; i < 8; i++) p += sp(t - i * r / 7); p /= 8;\n" +
				"var d = 1 + 0.012 * time / thisComp.duration;\n";
			expr(S_c(l), SP + "var k = (100 + " + (STO - 100) + " * p) * d; [k, k]");
			expr(P_(l), SP + "[" + face[0] + " + (" + (FTO[0] - face[0]) + ") * p, " + face[1] + " + (" + (FTO[1] - face[1]) + ") * p]");
			c.motionBlur = true; c.shutterAngle = 180; c.shutterPhase = -90;
			return c;
		}
		var wdA = Math.PI / (7 / 30), zA = 0.55;
		var mA = punch("TEST_AEHOC A nay", zA, (wdA / Math.sqrt(1 - zA * zA)).toFixed(4));
		var mB = punch("TEST_AEHOC B muot", 1, 13);
		delItem("TEST_AEHOC");
		sc0.motionBlur = true; sc0.shutterAngle = 180; sc0.shutterPhase = -90;
		app.project.save();
		var OUT = W0 + "qc2/"; new Folder(OUT).create(); var SH = [60, 63, 65, 67, 70, 73, 77, 82];
		var MM = [[mA, "A"], [mB, "B"]];
		for (var m = 0; m < 2; m++) { var cc = MM[m][0]; cc.resolutionFactor = [2, 2]; for (i = 0; i < SH.length; i++) cc.saveFrameToPng(F(SH[i]) + 0.001, new File(OUT + MM[m][1] + "_s" + i + "_f" + SH[i] + ".png")); cc.resolutionFactor = [1, 1]; }
		log("ok TEST_AEHOC A+B");
	} catch (e) { log("ERROR " + e.toString() + " @line " + e.line + " file " + e.fileName + "\n" + $.stack); }
	done("aehoc");
})();
