# Phase 1 · tờ QC shortlist: 44 shot chọn (3 khung: vào / giữa / ra của đoạn đề xuất) + 20 dự bị (1 khung)
# chạy: venv-depth python -I p1_shortlist.py <src_dir> <out_dir>
import sys, os, json, cv2
from PIL import Image, ImageDraw, ImageFont

src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
FB = lambda s: ImageFont.truetype(r"C:\Windows\Fonts\arialbd.ttf", s)
FR = lambda s: ImageFont.truetype(r"C:\Windows\Fonts\arial.ttf", s)
BG, MINT, WHITE, GREY, ORANGE = (8, 24, 28), (0, 247, 169), (240, 240, 240), (150, 170, 172), (255, 170, 60)

# (mã, shot, clip, vào, ra, ghi chú, tông, cờ)
PICK = [
 ('S01','1.02','1',  2.5, 3.7,'gym, ngược sáng, dáng hero','tối',''),
 ('S02','1.11','1', 11.75,12.45,'đẩy máy vào macro tai nghe đồng','tối',''),
 ('S03','1.14','1', 13.4,14.9,'flycam thẳng đứng, rặng dừa + xuồng','sáng',''),
 ('S04','1.17','1', 34.0,35.6,'bà cụ đeo tai nghe, bokeh concert','tối',''),
 ('S05','1.25','1', 50.15,50.95,'đường băng hồng mở ra','tối',''),
 ('S06','1.27','1', 53.2,54.6,'cánh thiên thần trên runway','tối','chữ mờ phía sau'),
 ('S07','1.20','1', 41.45,42.6,'cửa trượt mở ra phòng spa tương lai','sáng',''),
 ('S08','2.10','2', 24.3,25.6,'cô gái bịt tai lông, núi tuyết','sáng',''),
 ('S09','2.16','2', 49.3,51.3,'macro sợi vải phát nhiệt cam','tối',''),
 ('S10','2.17','2', 54.0,55.6,'2 cô gái, núi tuyết + cáp treo','sáng',''),
 ('S11','2.21','2', 69.3,70.9,'phòng ryokan ấm, tuyết ngoài cửa','ấm',''),
 ('S12','2.22','2', 73.6,75.4,'chạy trên tuyết lúc hoàng hôn','ấm',''),
 ('S13','2.23','2', 75.8,77.4,'2 khuôn mặt ngược nắng vàng','ấm',''),
 ('S14','3.04','3', 11.8,13.2,'sân thượng hoàng hôn, ban nhạc gấu','tối',''),
 ('S15','3.05','3', 14.15,15.0,'macro núm xoay tai nghe','tối',''),
 ('S16','3.09','3', 16.0,17.3,'DJ neon sân thượng','tối',''),
 ('S17','3.13','3', 19.8,20.05,'fisheye guitar + sét','tối','chỉ ~0,25 s đầu, sau đó tóc che'),
 ('S18','3.15','3', 23.85,24.75,'sân thượng graffiti nhìn từ trên','sáng',''),
 ('S19','3.16','3', 25.15,25.85,'đĩa than, cô gái tí hon','sáng',''),
 ('S20','4.05','4',  8.15, 9.3,'bé gái cười cận mặt','ấm',''),
 ('S21','4.13','4', 38.2,39.7,'flycam du thuyền Hạ Long','sáng',''),
 ('S22','4.14','4', 40.0,41.6,'gia đình trên boong, nắng vàng','ấm',''),
 ('S23','4.15','4', 44.4,45.2,'sợi chỉ vàng phát sáng ở cổ tay','ấm',''),
 ('S24','4.22','4', 49.65,50.6,'vệt sáng xuyên hang đá','ấm',''),
 ('S25','4.19','4', 48.25,49.25,'vệt sáng lướt hoa sen trên vịnh','sáng',''),
 ('S26','4.26','4', 57.35,58.15,'máy bay lao ra khỏi biển mây hoàng hôn','ấm','cắt trước khi lộ logo đuôi'),
 ('S27','5.01','5',  0.1, 1.4,'hành lang tối, bóng người ra cửa','tối','logo góc KitKat'),
 ('S28','5.04','5',  5.0, 6.8,'phố gạch, khỉ đột khổng lồ','ấm','logo góc KitKat'),
 ('S29','5.06','5',  8.9,10.2,'khỉ đột gầm, giơ tay','ấm','logo góc KitKat'),
 ('S30','5.07','5', 10.5,12.0,'quý ông đứng giữa phố','ấm','logo góc KitKat'),
 ('S31','7.03','7',  2.1, 3.1,'khỉ đột hất tung xe','sáng',''),
 ('S32','8.08','8', 11.4,13.2,'khỉ đột bẻ thanh bánh, vụn bay, hoàng hôn','ấm',''),
 ('S33','8.01','8',  0.0, 1.0,'tay khổng lồ xé cầu Cổng Vàng','sáng',''),
 ('S34','8.02','8',  1.1, 2.3,'bẻ toà nhà, nổ lửa (top-down)','tối',''),
 ('S35','8.04','8',  5.0, 6.6,'khỉ đột đeo VR gầm, hoàng hôn','ấm',''),
 ('S36','9.01','9',  0.1, 1.4,'thư viện cổ, cầu thang gỗ','tối',''),
 ('S37','9.04','9',  4.55,5.65,'thư viện nhìn từ trên, đèn xanh','tối',''),
 ('S38','9.06','9',  7.4, 8.85,'tóc đỏ thổi kẹo cao su','ấm',''),
 ('S39','9.14','9', 19.6,20.55,'tóc xanh "suỵt"','tối',''),
 ('S40','9.42','9', 55.6,57.4,'macro tai nghe bạc nền teal','tối',''),
 ('S41','11.03','11', 3.85,5.05,'lối đi máy bay đầy chó mèo','sáng',''),
 ('S42','11.06','11',12.0,14.5,'gương trang điểm, husky phản chiếu','sáng',''),
 ('S43','11.17','11',40.0,41.8,'macro mắt chó đính đá hồng','sáng',''),
]
TRIP = ('S44', '12A ×3', [('12A', 7.1, 8.3), ('12A', 14.0, 14.35), ('12A', 39.4, 40.4)],
        'clip dọc: ghép 3 ô (thang máy cam)', 'cam', 'clip dọc → chia 3 ô')
RES = [
 ('R01','1.06','1', 6.4, 7.4,'mặt gồng cận'),
 ('R02','1.16','1',32.1,33.3,'đám đông concert'),
 ('R03','1.29','1',57.35,58.2,'thiên thần sải bước'),
 ('R04','2.14','2',40.2,41.8,'macro sợi vải + giọt nước'),
 ('R05','3.28','3',46.0,48.0,'tai nghe lơ lửng'),
 ('R06','4.06','4',17.5,19.5,'đèn hoa sen trên nước'),
 ('R07','5.10','5',15.0,16.2,'mặt khỉ đột + quý ông'),
 ('R08','5.14','5',22.0,23.6,'khỉ đột vác cột'),
 ('R09','6.02','6', 2.6, 3.7,'khỉ đột đập kính văn phòng'),
 ('R10','7.05','7', 4.6, 6.0,'khỉ đột + trực thăng'),
 ('R11','7.21','7',23.2,24.8,'macro sô-cô-la chảy'),
 ('R12','7.23','7',26.9,28.3,'bánh xốp nổ (logo góc to)'),
 ('R13','9.21','9',26.0,27.4,'đồng hồ bánh răng'),
 ('R14','9.29','9',35.75,36.65,'macro mắt'),
 ('R15','9.31','9',37.85,38.45,'bong bóng kẹo to'),
 ('R16','9.39','9',47.2,48.8,'đeo tai nghe'),
 ('R17','11.01','11',0.2, 1.9,'chân poodle đi giày cao gót'),
 ('R18','11.09','11',21.5,23.5,'cún mặc đồ khủng long'),
 ('R19','11.15','11',36.2,37.8,'poodle chân dung'),
 ('R20','12.07','12',30.0,31.5,'selfie trong cửa hàng (dọc)'),
]

caps = {}
def frame(clip, t):
    if clip not in caps:
        caps[clip] = cv2.VideoCapture(os.path.join(src, clip + '.mp4'))
    cap = caps[clip]; fps = cap.get(cv2.CAP_PROP_FPS)
    cap.set(cv2.CAP_PROP_POS_FRAMES, int(round(t * fps)))
    ok, fr = cap.read()
    return Image.fromarray(cv2.cvtColor(fr, cv2.COLOR_BGR2RGB))

def fit169(im, w, h):  # dọc → đặt giữa nền tối
    if im.width >= im.height: return im.resize((w, h), Image.BILINEAR)
    c = Image.new('RGB', (w, h), (0, 0, 0)); ih = h; iw = int(im.width * ih / im.height)
    c.paste(im.resize((iw, ih), Image.BILINEAR), ((w - iw) // 2, 0)); return c

def trip(parts, w, h, fr=0.5):
    c = Image.new('RGB', (w, h), (0, 0, 0)); cw = (w - 8) // 3
    for i, (cl, a, b) in enumerate(parts):
        im = frame(cl, a + (b - a) * fr); s = max(cw / im.width, h / im.height)
        iw, ih = int(im.width * s + 0.5), int(im.height * s + 0.5)
        im = im.resize((iw, ih), Image.BILINEAR); x = (iw - cw) // 2; y = (ih - h) // 2
        c.paste(im.crop((x, y, x + cw, y + h)), (i * (cw + 4), 0))
    return c

# ---- tờ tổng: 1 khung giữa / shot, lưới 6 cột
def tong():
    tw, th, cols = 320, 180, 6
    items = PICK + [TRIP]
    rows = (len(items) + cols - 1) // cols
    head = 70
    sh = Image.new('RGB', (cols * (tw + 10) + 10, head + rows * (th + 40) + 10), BG); d = ImageDraw.Draw(sh)
    d.text((12, 12), 'PHASE 1 · CHỌN SHOT · lần 1 — 44 shot đề xuất (tờ tổng)', font=FB(28), fill=WHITE)
    d.text((12, 46), 'gạch mã nào thì bỏ mã đó · chi tiết vào/giữa/ra ở tờ P1v1_chitiet_*.jpg · dự bị ở tờ P1v1_dubi.jpg', font=FR(17), fill=GREY)
    for k, it in enumerate(items):
        x = 10 + (k % cols) * (tw + 10); y = head + (k // cols) * (th + 40)
        if it[0] == 'S44': im = trip(it[2], tw, th)
        else: im = fit169(frame(it[2], (it[3] + it[4]) / 2), tw, th)
        sh.paste(im, (x, y))
        d.text((x, y + th + 4), it[0], font=FB(20), fill=MINT)
        note = it[3] if it[0] == 'S44' else it[5]
        d.text((x + 50, y + th + 7), note[:34], font=FR(14), fill=WHITE)
    sh.save(os.path.join(out, 'P1v1_tong.jpg'), quality=90)

# ---- tờ chi tiết: 3 khung (vào / giữa / ra), 2 thẻ / hàng, 16 thẻ / tờ
def chitiet():
    tw, th = 300, 169
    cw, ch = tw * 3 + 6, th + 52
    items = PICK + [TRIP]
    per = 16
    for page in range(0, len(items), per):
        chunk = items[page:page + per]; rows = (len(chunk) + 1) // 2
        sh = Image.new('RGB', (2 * cw + 30, 60 + rows * (ch + 14)), BG); d = ImageDraw.Draw(sh)
        d.text((10, 14), f'PHASE 1 · chi tiết {chunk[0][0]}–{chunk[-1][0]} · 3 khung = vào / giữa / ra của đoạn đề xuất', font=FB(22), fill=WHITE)
        for k, it in enumerate(chunk):
            x = 10 + (k % 2) * (cw + 10); y = 60 + (k // 2) * (ch + 14)
            if it[0] == 'S44':
                for j, fr in enumerate((0.1, 0.5, 0.9)): sh.paste(trip(it[2], tw, th, fr), (x + j * (tw + 3), y + 46))
                src_txt = '12A.mp4 · 7,1–8,3 | 14,0–14,35 | 39,4–40,4 s'; note, flag = it[3], it[5]
            else:
                a, b = it[3], it[4]
                for j, t in enumerate((a + 0.04, (a + b) / 2, b - 0.06)):
                    sh.paste(fit169(frame(it[2], t), tw, th), (x + j * (tw + 3), y + 46))
                src_txt = f'{it[2]}.mp4 · {a:.2f}–{b:.2f} s ({b - a:.1f} s) · shot {it[1]}'.replace('.', ',', 0)
                note, flag = it[5], it[7]
            d.text((x, y), it[0], font=FB(26), fill=MINT)
            d.text((x + 64, y + 2), note, font=FB(17), fill=WHITE)
            d.text((x + 64, y + 24), src_txt, font=FR(14), fill=GREY)
            if flag: d.text((x + cw - 220, y + 24), '[!] ' + flag, font=FR(14), fill=ORANGE)
        sh.save(os.path.join(out, f'P1v1_chitiet_{page // per + 1}.jpg'), quality=90)

# ---- tờ dự bị: 1 khung / shot, lưới 5 cột
def dubi():
    tw, th, cols = 320, 180, 5
    rows = (len(RES) + cols - 1) // cols; head = 60
    sh = Image.new('RGB', (cols * (tw + 10) + 10, head + rows * (th + 40) + 10), BG); d = ImageDraw.Draw(sh)
    d.text((12, 14), 'PHASE 1 · DỰ BỊ — 20 shot đẹp nhưng xếp sau (muốn lấy mã nào thì ghi mã đó)', font=FB(24), fill=WHITE)
    for k, it in enumerate(RES):
        x = 10 + (k % cols) * (tw + 10); y = head + (k // cols) * (th + 40)
        sh.paste(fit169(frame(it[2], (it[3] + it[4]) / 2), tw, th), (x, y))
        d.text((x, y + th + 4), it[0], font=FB(20), fill=ORANGE)
        d.text((x + 50, y + th + 7), f'{it[5]} · {it[1]}', font=FR(14), fill=WHITE)
    sh.save(os.path.join(out, 'P1v1_dubi.jpg'), quality=90)

tong(); chitiet(); dubi()
json.dump({'pick': [list(p) for p in PICK], 'trip': [TRIP[0], TRIP[1], TRIP[2], TRIP[3], TRIP[4]], 'reserve': [list(r) for r in RES]},
          open(os.path.join(out, 'P1v1_shortlist.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
