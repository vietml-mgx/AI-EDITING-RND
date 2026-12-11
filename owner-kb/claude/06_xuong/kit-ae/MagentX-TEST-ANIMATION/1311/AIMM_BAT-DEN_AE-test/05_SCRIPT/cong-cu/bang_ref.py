# Ghép bảng 5 ref (tờ frame chụp từ Pinterest) thành 1 ảnh dọc xem trên điện thoại
import sys
from PIL import Image, ImageDraw, ImageFont

SS = r"C:\Users\ceomg\AppData\Local\Temp\claude-chrome-screenshots-eZXNLD"
OUT = sys.argv[1]
W = 1080
F = lambda s: ImageFont.truetype(r"C:\Windows\Fonts\arial.ttf", s)
FB = lambda s: ImageFont.truetype(r"C:\Windows\Fonts\arialbd.ttf", s)
REFS = [
    ("screenshot-1794570487922-12.jpg", (0, 0, 792, 402), "1 · KÍNH PHÁT SÁNG TRONG KHÔNG GIAN ĐEN",
     "Pinterest · Omar Faruq “Glassy Playlist UI” · 9:16 · 10s",
     ["Nền đen tuyệt đối, 1 vệt sáng trên sàn. UI là vật thể kính có độ dày,",
      "tự phát sáng, bay ra như đồ vật thật. Sát luật “bật đèn” của brief nhất."]),
    ("screenshot-1794570487923-13.jpg", (0, 0, 792, 333), "2 · SECUREFRAME — TỐI + KÍNH 3D (kho ref 027)",
     "Kho ref 027 (board Philipp) · 16:9 · 41s · look đích MagentX",
     ["Mở bằng 1 cung sáng ấm trong bóng tối (nêu vấn đề) → hỗn loạn chữ vỡ",
      "→ kính 3D, panel UI trong không gian tối → end card nút CTA. Đủ 3 hồi."]),
    ("screenshot-1794570487922-11.jpg", (0, 0, 792, 333), "3 · “EVERYTHING STARTS WITH A CURSOR” — LIME + CON TRỎ",
     "Pinterest · board Philipp · 16:9 · 47s",
     ["Con trỏ lime là nhân vật chính, quầng sáng lime trên nền tối, icon kính,",
      "dashboard tối nhấn lime, xen cảnh sáng ↔ tối. Hợp luật màu lime của brief."]),
    ("screenshot-1794570578542-15.jpg", (0, 0, 765, 574), "4 · DASHBOARD TỐI — MÁY LƯỚT QUA PANEL",
     "Pinterest · intorque “Property Dashboard” · 1:1 · 46s",
     ["Panel matte tối nghiêng trong không gian 3D, máy trôi dọc từng panel,",
      "nhấn vàng chanh rất ít. Hợp đoạn quy trình 4 bước (Brief → Final)."]),
    ("screenshot-1794570578544-17.jpg", (0, 0, 792, 402), "5 · CHỮ SERIF NGHIÊNG XANH TRÊN NỀN ĐEN",
     "Pinterest · 2eyes “Minimal graphic / motion design” · 9:16 · 35s",
     ["Từ khoá serif to phát sáng + chữ sans nhỏ + con trỏ, dấu cộng 3D mờ.",
      "Đúng cặp Futura + Playfair Italic Việt chọn. Chỉ lấy hệ chữ, không lấy người."]),
]
blocks = []
for fn, box, title, src, lines in REFS:
    im = Image.open(f"{SS}\\{fn}").convert("RGB").crop(box)
    im = im.resize((W, round(im.height * W / im.width)), Image.LANCZOS)
    head = Image.new("RGB", (W, 178), (12, 12, 12))
    d = ImageDraw.Draw(head)
    d.text((28, 16), title, font=FB(36), fill=(198, 255, 61))
    d.text((28, 64), src, font=F(25), fill=(150, 150, 150))
    for i, ln in enumerate(lines):
        d.text((28, 100 + i * 34), ln, font=F(27), fill=(235, 235, 235))
    blocks += [head, im]
top = Image.new("RGB", (W, 150), (0, 0, 0))
d = ImageDraw.Draw(top)
d.text((28, 22), "BẬT ĐÈN · 5 REF ĐỂ VIỆT CHỌN DNA", font=FB(44), fill=(255, 255, 255))
d.text((28, 84), "Trả lời 1 số (hoặc trộn, vd “1 + 3”). 20 phút không trả lời → mình làm theo số 1.", font=F(25), fill=(170, 170, 170))
H = top.height + sum(b.height for b in blocks)
board = Image.new("RGB", (W, H), (0, 0, 0))
y = 0
for b in [top] + blocks:
    board.paste(b, (0, y)); y += b.height
board.save(OUT, quality=90)
print(board.size)
