# TEST 12/11 — chữ hiện đúng từng từ theo mốc PhoWhisper + stable-ts align (khớp kịch bản). Dựng bằng PIL (Futura có dấu) → ffmpeg.
# python -I test_phude_tu.py <src jpg dir 24fps> <audio gốc> <out.mp4> <words1.json> <t_src1> <dur1> <words2.json> <t_src2> <dur2>
#   words*.json có mốc tính từ đầu đoạn audio đã cắt (t_src = giây bắt đầu của đoạn trong video gốc).
import sys, os, json, subprocess
import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter

sys.stdout.reconfigure(encoding='utf-8')
src, audio, out = sys.argv[1:4]
parts = [(sys.argv[4], float(sys.argv[5]), float(sys.argv[6])), (sys.argv[7], float(sys.argv[8]), float(sys.argv[9]))]
FPS, W, H = 24, 1664, 1248
FD = r'G:\Duc Viet\setup\CLAUDE\xuong-thu\public\fonts'
REG, BOLD = ImageFont.truetype(os.path.join(FD, 'SFUFuturaRegular.TTF'), 64), ImageFont.truetype(os.path.join(FD, 'SFUFuturaBold.TTF'), 64)
YEL = (244, 199, 15)
NHAN = {'bốn', 'cách', 'thành', 'thạo', 'tài', 'liệu', 'cut', 'ngay'}
CUM = [4, 3, 4, 2, 5, 4, 4, 3, 3, 4, 4]  # số từ mỗi cụm theo ý câu (không tách "tài | liệu")
read = lambda i: cv2.imdecode(np.fromfile(os.path.join(src, f'{i:05d}.jpg'), np.uint8), cv2.IMREAD_COLOR)

frames, words = [], []
t_out = 0.0
for wj, ts, dur in parts:
    ws = json.load(open(wj, encoding='utf-8'))['words']
    for w in ws:
        words.append({'w': w['w'].lower().strip('.,'), 's': w['s'] + t_out})
    for n in range(int(round(dur * FPS))):
        frames.append(int(round(ts * FPS)) + n)
    t_out += round(dur * FPS) / FPS
groups, k = [], 0
for c in CUM:
    groups.append(list(range(k, min(k + c, len(words)))))
    k += c
    if k >= len(words):
        break
if k < len(words):
    groups.append(list(range(k, len(words))))

ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                       '-i', audio, '-filter_complex',
                       f"[1:a]atrim={parts[0][1]}:{parts[0][1] + parts[0][2]},asetpts=PTS-STARTPTS[a0];[1:a]atrim={parts[1][1]}:{parts[1][1] + parts[1][2]},asetpts=PTS-STARTPTS[a1];[a0][a1]concat=n=2:v=0:a=1[a]",
                       '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-crf', '14', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '256k', out], stdin=subprocess.PIPE)
for n, sf in enumerate(frames):
    t = n / FPS
    img = Image.fromarray(cv2.cvtColor(read(min(360, sf)), cv2.COLOR_BGR2RGB))
    said = [i for i, w in enumerate(words) if w['s'] <= t + 1e-6]  # KHÔNG hiện trước khi nói
    if said:
        cur = said[-1]
        g = next(gr for gr in groups if cur in gr)
        shown = [i for i in g if i <= cur]
        fonts = [BOLD if words[i]['w'] in NHAN else REG for i in shown]
        tw = [fonts[j].getlength(words[i]['w']) for j, i in enumerate(shown)]
        gap = 22
        total = sum(tw) + gap * (len(tw) - 1)
        x, y = (W - total) / 2, 1090
        layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        d = ImageDraw.Draw(layer)
        for j, i in enumerate(shown):
            age = t - words[i]['s']
            a = int(255 * min(1, 0.35 + age * 8))
            col = YEL if words[i]['w'] in NHAN else (255, 255, 255)
            d.text((x, y), words[i]['w'], font=fonts[j], fill=col + (a,), anchor='ls')
            x += tw[j] + gap
        sh = layer.split()[3].filter(ImageFilter.GaussianBlur(10)).point(lambda v: int(v * 0.55))
        shadow = Image.new('RGBA', (W, H), (0, 0, 0, 0)); shadow.putalpha(sh)
        glow = layer.filter(ImageFilter.GaussianBlur(7))
        img = Image.alpha_composite(img.convert('RGBA'), shadow)
        img = Image.alpha_composite(img, glow)
        img = Image.alpha_composite(img, layer).convert('RGB')
    d2 = ImageDraw.Draw(img)
    d2.text((40, H - 30), 'test 12/11 · PhoWhisper-large + stable-ts align (khớp kịch bản) · từ hiện đúng lúc nói', font=ImageFont.truetype(os.path.join(FD, 'SFUFuturaRegular.TTF'), 22), fill=(230, 230, 230), anchor='ls')
    ff.stdin.write(np.asarray(img).tobytes())
ff.stdin.close(); ff.wait()
print('xong', len(frames), 'frame')
