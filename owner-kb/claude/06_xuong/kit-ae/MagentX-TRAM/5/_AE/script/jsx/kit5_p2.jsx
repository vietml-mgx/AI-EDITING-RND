// kit5_p2.jsx — đồ nghề ANIMATION Phase 2 TRAM 5 (MG + thẻ tròn). Nạp: kit5_anim → kit5 (A5_LIB, kit4, kitSaaS…) + kit5_ui + xpoly + kit5_sf.
// Quy ước: mỗi đoạn MG là 1 comp riêng, frame 0 = đầu đoạn (S = frame toàn cục). Mốc từ Whisper (frame toàn cục) đổi sang cục bộ bằng L(f).
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5_anim.jsx");
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5_ui.jsx");
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/xpoly.jsx");
$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5_sf.jsx");
var P2FOLD = "12_P2 MG animation", P2PAD = 10;   // comp dài hơn đoạn 10 frame (đuôi cho chuyển cảnh đẩy / zoom)
var SEG = { T1: [239, 314], MG1: [314, 526], MG2: [552, 696], T2: [696, 751], MG3: [824, 1047], MG4: [1164, 1290], MG5: [1328, 1412] };
var S0 = 0;
function L(f) { return f - S0; }
function seg(name, key) { S0 = SEG[key][0]; var n = SEG[key][1] - SEG[key][0] + P2PAD; C = newComp(name, W, H, n, P2FOLD); C.motionBlur = true; return C; }
function preScene(name, n) { var c = newComp(name, W, H, n, P2FOLD); c.motionBlur = true; return c; }
// xoá comp cũ theo tiền tố + precomp THE chỉ chúng dùng
function cleanComps(re) {
	var old = [], pre = [], i, k;
	for (i = app.project.numItems; i >= 1; i--) { var it = app.project.item(i); if (it instanceof CompItem && re.test(it.name)) old.push(it); }
	for (i = 0; i < old.length; i++) { for (k = 1; k <= old[i].numLayers; k++) { var s = old[i].layer(k).source; if (s && s instanceof CompItem && /^THE /.test(s.name)) pre.push(s); } }
	for (i = 0; i < old.length; i++) { try { old[i].remove(); } catch (e) { } }
	for (i = 0; i < pre.length; i++) { try { if (pre[i].usedIn.length == 0) pre[i].remove(); } catch (e2) { } }
	return old.length;
}
// LƯU Ý: kit.jsx cũ đã có fadeIn(l, f0, f1, dy) (đặt in/out point) → hàm ở đây tên fadeInK / fadeOutK. Khai báo hàm bị hoist trước \$.evalFile nên trùng tên là bị kit cũ ghi đè.
// vào: trồi từ dưới (d>0) / rơi từ trên (d<0) có đà, scale 92→100
function enterY(n, f, d, k) { var p = P_(n).value; K(P_(n), [[f, [p[0], p[1] + d], "x"], [f + (k || 12), [p[0], p[1]], "h"]]); return n; }
function enterX(n, f, d, k) { var p = P_(n).value; K(P_(n), [[f, [p[0] + d, p[1]], "x"], [f + (k || 12), [p[0], p[1]], "h"]]); return n; }
function fadeInK(l, f, k) { K(O_(l), [[f, 0, "l"], [f + (k || 4), 100, "h"]]); return l; }
function fadeOutK(l, f, k) { K(O_(l), [[f, 100, "a"], [f + (k || 4), 0, "h"]]); return l; }
function popK(n, f, s1) { s1 = s1 || 100; K(S_c(n), [[f, s3(s1 * 0.2), "x"], [f + 6, s3(s1 * 1.06), "e"], [f + 11, s3(s1), "h"]]); return n; }
// bấm nút: nhún 100 → 94 → 100
function pressK(n, f) { var s = S_c(n).valueAtTime(F(f), false)[0]; K(S_c(n), [[f - 1, s3(s), "h"], [f, s3(s), "a"], [f + 2, s3(s * 0.93), "e"], [f + 7, s3(s), "h"]]); return n; }
// gợn tròn tại điểm chạm
function ripple(nm, x, y, f, col, d) { var r = ellL(C, nm, { w: d || 130, stroke: col || "#FFFFFF", sw: 6, px: x, py: y }); K(S_c(r), [[f, s3(10), "x"], [f + 10, s3(160), "h"]]); K(O_(r), [[f, 90, "l"], [f + 10, 0, "h"]]); span(r, f, f + 11); return r; }
// con trỏ nháy
function caretBlink(l, f0) { expr(O_(l), "var f = time * 30; f < " + f0 + " ? 0 : (Math.floor((f - " + f0 + ") / 8) % 2 ? 0 : 100)"); return l; }
// gõ từng ký tự (comp-local frame), step frame/ký tự
function typeK(t, f, step) { return typeOn(t, f, step || 1); }
// không đứng chết: trôi + phóng chậm (null)
function alive(n, amp, ph) { floatE(n, amp || 3, 1.1, ph || 0); return n; }
// kéo dài lớp tới hết comp
function toEnd(ls) { for (var i = 0; i < ls.length; i++) if (ls[i]) { ls[i].inPoint = 0; ls[i].outPoint = C.duration; } }
// vẽ dần nét (trim end 0→100) cho nhóm tên gname trong shape layer l
function drawOn(l, gname, f, k) { var tr = l.property("ADBE Root Vectors Group").property(gname).property("ADBE Vectors Group").property("ADBE Vector Filter - Trim"); K(tr.property("ADBE Vector Trim End"), [[f, 0, "x"], [f + (k || 10), 100, "h"]]); return l; }
// số đếm (Source Text) a → b trong f0..f1
function countK(t, f0, f1, a, b) { srcText(t).expression = "var f = time * 30; Math.round(linear(f, " + f0 + ", " + f1 + ", " + a + ", " + b + "))"; return t; }
