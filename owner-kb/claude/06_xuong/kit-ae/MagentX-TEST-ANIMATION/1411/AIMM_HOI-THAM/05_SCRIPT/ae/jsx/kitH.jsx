// kitH.jsx — After Effects cho AIMM "HỎI THĂM HỌC VIÊN" (16:9, 30 fps). Nạp kit.jsx + kit3.jsx (chép từ TRAM 2 / BẬT ĐÈN) rồi đổi hằng số.
// Đường dẫn + chuỗi tiếng Việt đọc từ h_cfg.json (UTF-8) để tránh lỗi mã hoá trong .jsx.
$.evalFile("G:/Duc Viet/MagentX/TEST ANIMATION/1411/AIMM_HOI-THAM/05_SCRIPT/ae/jsx/kit3.jsx");
FPS = 30; W = 1920; H = 1080;
ROOT = "G:/Duc Viet/MagentX/TEST ANIMATION/1411/AIMM_HOI-THAM/";
SCR = "C:/Users/ceomg/viet-work/hoitham/ae/";
var DUR = 1045;          // 34,833 s (nhạc 34,808 s)
var CUT = 342;           // frame đầu showcase (drop 11,417 s nằm trong frame này)
var ENDF = 908;          // frame đầu end card (30,271 s)
// SF Pro Display Bold trên máy này AE trỏ nhầm sang times.ttf → dùng Heavy cho chữ đậm
var SFB = "SFProDisplay-Heavy", SFS = "SFProDisplay-Semibold", SFM = "SFProDisplay-Medium";
var MINTH = "#00F7A9", TEALD = "#022A32";
var CFG = readJSON(SCR + "h_cfg.json");
function fr(t) { return Math.floor(t * FPS + 0.5); }
function imp(name, path, fold) { var it = findItem(name); if (it) return it; it = importFile(path, fold); it.name = name; return it; }
