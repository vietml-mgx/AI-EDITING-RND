// Giá trị cuối sau 4 vòng chấm chéo (comp gốc 4096x2304, comp chính 1920x1080 25fps 18,5 s)
// Chạy sau ae-lib.jsx. Tên layer/comp theo project đã dựng lại; đây là tài liệu tham chiếu thông số.

// --- Scene 3: chân dung tròn -> "Gặp" -> bảng tên
var s3=C("Scene-03"); var ci=s3.layer("B Circle Viet");
keys(ci.transform.position,[[0.82,[2048,1152],33,45],[1.28,[2048,768],85,33]]);
keys(ci.transform.scale,[[0.16,[0,0,100],33,20],[0.66,[436,436,100],88,33],[0.82,[436,436,100],33,45],[1.28,[341,341,100],85,33]]);
var gp=s3.layer("B Gap"); gp.transform.scale.setValue([82,82,100]); gp.transform.opacity.setValue(94);
keys(gp.transform.position,[[gp.inPoint,[2048,1472],33,20],[gp.inPoint+0.36,[2048,1430],88,33]]); // opacity + trượt 42px, không scale từ nhỏ
var np=s3.layer("B Name Plate"); var t0=np.inPoint;
keys(np.transform.position,[[t0,[2048,1862],33,20],[t0+0.45,[2048,1806],88,33]]);
keys(np.transform.scale,[[t0,[66,66,100],33,20],[t0+0.45,[74,74,100],88,33]]);
// tracking "Gặp": 0 -> 12 (không giãn rộng); vignette navy blur 280, opacity 58% sau cụm chân dung + bảng tên

// --- Scene 4: pill gõ lời hứa -> con trỏ -> bấm
var p=C("Plashka-typewrite"); var c=p.layer("D Cursor"); var P=c.transform.position;
keys(P,[[1.56,[3990,1960],33,40],[1.98,[3699,1194],62,33]]);           // tới nút 1,98 s, nghỉ 6 frame, bấm 2,22 s
P.setSpatialTangentsAtKey(1,[0,0,0],[-60,-380,0]); P.setSpatialTangentsAtKey(2,[220,150,0],[0,0,0]); // đường cong từ dưới-phải
keys(c.transform.opacity,[[1.56,0],[1.64,100],[2.56,100],[2.72,0]]);     // con trỏ mờ đi sau click
// điểm đáp lệch tâm nút (+46,+42) trên nút bán kính 170: mũi tên "→" vẫn đọc được
// nút: scale 100 -> 88 -> 105 -> 100 (2,22 / 2,32 / 2,48 / 2,64); ripple tím nhạt [0.77,0.71,0.99] scale 100 -> 132, opacity 70 -> 0
// đuôi màu khi gõ: selector end 28%, offset -28 -> 100 trong 1,08 s (chỉ từ đang gõ có màu tím)
keys(C("Scene-04").layer("Plashka-typewrite").transform.opacity,[[2.70,100,33,40],[2.92,0,70,33]]); // pill tắt trước khi panel scene 5 vào

// --- Nền: quầng tím gần như đứng yên trong từng scene (time remap tốc độ 0,1)
// Scene-04/Circle-01 neo 1,5 s; Scene-05/Circle-01 neo 1,8 s; END/Circle-02 neo 2,0 s

// --- END: "editor thời đại mới" một dòng + rule + tagline
// 'title N' (serif nghiêng): gradient dọc [0.953,0.925,1] -> [0.718,0.608,1], lớp chữ nét (không blur);
// 'title N halo' bên dưới: blur 9, opacity 70 (glow nằm ở bản sao, không làm nhoè dấu)
// rule: dài 780, nét 6, trắng 80 %, trim 0,9 -> 1,5 s, kết thúc đúng mép phải "editor"
// tagline "AI EDITING LAB": tracking 485, mép trái thẳng chữ "t" của "thời", mép phải thẳng "mới"
// nền navy sau tiêu đề: [0.078,0.102,0.18], blur 260, opacity 40 %
// tắt 2 layer 'Touch Light-01 Comp 1' (gây khối elip có banding ở khung chuyển cảnh)
