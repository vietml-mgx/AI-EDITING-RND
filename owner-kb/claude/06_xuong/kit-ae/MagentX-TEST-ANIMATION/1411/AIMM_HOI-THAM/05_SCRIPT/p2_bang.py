# Phase 2 · bảng nhịp: tin nhắn + slot showcase đặt lên lưới phách VIDEO (từ luoi.json) + bản nhạc có tiếng tick soát nhịp
# chạy ($PY): python -I -X utf8 p2_bang.py <luoi.json> <P1v1_shortlist.json> <P2_nhac-ghep.wav> <outdir>
import sys, json, os
import numpy as np, soundfile as sf

L = json.load(open(sys.argv[1], encoding='utf-8'))
SL = json.load(open(sys.argv[2], encoding='utf-8'))
wav, outdir = sys.argv[3], sys.argv[4]
ph = [p for p in L['phach'] if not p.get('cam')]
# lưới (bar, phách) → giây video; phách câm thêm tay
grid = {(p['bar'], p['phach']): p['t'] for p in ph}
if L.get('lang') is not None: grid[(6, 4)] = L['lang']
def T(bar, beat):
    """beat có thể lẻ .5 = nửa phách"""
    b0 = int(beat); fr = beat - b0
    t0 = grid[(bar, b0)]
    if fr == 0: return max(0.0, t0)
    nb = grid.get((bar, b0 + 1)) or grid.get((bar + 1, 1))
    return t0 + (nb - t0) * fr

# ---- tin nhắn (đề xuất) ----
CHAT = [
    (1, 1,   'cam',   'mở khung chat, camera sát, nhạc intro thưa'),
    (1, 2,   'mx',    'chào bạn 👋'),
    (1, 4,   'mx',    'khoá level 3 xong rồi'),
    (2, 2,   'mx',    'bạn làm được gì chưa?'),
    (3, 1,   'cam',   'camera lùi ra toàn cảnh (như ref 3,2 s)'),
    (3, 2,   'hv',    '… (đang gõ)'),
    (4, 1,   'hv',    'cũng tạm thôi...'),
    (4, 3,   'hv',    '… (đang gõ tiếp)'),
    (5, 1,   'hv',    '[▶ video 1 · S06 cánh thiên thần]'),
    (5, 2,   'hv',    '[▶ video 2 · S35 khỉ đột VR]'),
    (5, 3,   'hv',    '[▶ video 3 · S21 du thuyền Hạ Long]'),
    (5, 4,   'hv',    '… (đang gõ)'),
    (6, 1,   'hv',    'MÌNH KHÔNG TIN MÌNH LÀM RA MẤY CÁI NÀY 🔥  (camera đẩy sát)'),
    (6, 4,   'cam',   'zoom xuyên vào video 2 (nhạc dồn chạy liền vào drop)'),
    (7, 1,   'drop',  'DROP = shot showcase đầu (S35, nối liền từ video 2)'),
]
# ---- showcase: (shot, số phách) theo từng câu nhạc 2 bar ----
SHOW = [
    # câu A · bar 7–8
    ('S35', 2), ('S08', 1), ('S16', 1), ('S21', 1), ('S28', 1), ('S06', 2),
    # câu B · bar 9–10
    ('S33', 2), ('S13', 1), ('S39', 1), ('S38', 1), ('S17', .5), ('S09', .5), ('S24', 2),
    # câu C · bar 11–12
    ('S27', 2), ('S05', 1), ('S22', 1), ('S34', 1), ('S40', 1), ('S04', 2),
    # câu D · bar 13–14
    ('S30', 2), ('S12', 1), ('S01', 1), ('S02', .5), ('S15', .5), ('S23', 1), ('S32', 2),
    # câu E · bar 15–16
    ('S43', 1), ('S41', 1), ('S31', 1), ('S25', 1), ('S18', 1), ('S03', 1), ('S26', 2),
]
src = {p[0]: p for p in SL['pick']}
assert abs(sum(n for _, n in SHOW) - 40) < 1e-6, sum(n for _, n in SHOW)
slots = []; pos = 0.0  # tính bằng phách kể từ bar 7 phách 1
def at(pos):
    bar = 7 + int(pos // 4); beat = 1 + (pos % 4)
    if bar >= 17: return L['ket']
    return T(bar, beat)
for k, (code, n) in enumerate(SHOW):
    t0, t1 = at(pos), at(pos + n)
    p = src[code]; a, b = p[3], p[4]
    dur = t1 - t0
    # lấy đoạn giữa cửa sổ đề xuất; thiếu thì kéo dài về sau (ghi chú)
    if b - a >= dur: si = a + (b - a - dur) / 2
    else: si = a
    slots.append({'n': k + 1, 'ma': code, 'shot': p[1], 'clip': p[2], 'phach': n, 'bar': 7 + int(pos // 4), 'beat': 1 + pos % 4,
                  't0': round(t0, 3), 't1': round(t1, 3), 'dai': round(dur, 3), 'src_in': round(si, 3), 'src_out': round(si + dur, 3),
                  'thieu': round(max(0, dur - (b - a)), 3), 'canh': p[5], 'tong': p[6]})
    pos += n
events = [{'bar': b, 'beat': bt, 't': round(T(b, bt), 3), 'ai': who, 'noi_dung': txt} for b, bt, who, txt in CHAT]
endcard = [{'t': L['ket'], 'noi_dung': 'END CARD: logo AI MEDIA MASTERY + badge LV3 vào (bar kết)'},
           {'t': grid[(17, 1)] if (17, 1) in grid else L['ket'], 'noi_dung': ''}]
btn = [p['t'] for p in L['phach'] if p.get('down') and p['t'] > L['ket'] + 1.0]
cta_t = btn[0] if btn else L['ket'] + 1.85
out = {'dai_video': L['dai_video'], 'drop': L['drop'], 'lang': L.get('lang'), 'ket': L['ket'], 'cta': round(cta_t, 3),
       'chat': events, 'show': slots}
json.dump(out, open(os.path.join(outdir, 'bang.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

# ---- bản nhạc có tick: cắt showcase = tick cao, tin nhắn = tick thấp ----
y, sr = sf.read(wav, always_2d=True)
def blip(f, ms=10, db=-16):
    n = int(sr * ms / 1000); t = np.arange(n) / sr
    return (np.sin(2 * np.pi * f * t) * np.hanning(n) * 10 ** (db / 20))[:, None]
yc = y.copy()
for e in events:
    i = max(0, int(e['t'] * sr)); b = blip(1000); yc[i:i + len(b)] += b[:len(yc) - i]
for s in slots:
    i = int(s['t0'] * sr); b = blip(2400, 8, -14); yc[i:i + len(b)] += b[:len(yc) - i]
for t in (L['ket'], cta_t):
    i = int(t * sr); b = blip(1600, 12, -14); yc[i:i + len(b)] += b[:len(yc) - i]
sf.write(os.path.join(outdir, 'P2_nhac-ghep_TICK.wav'), np.clip(yc, -1, 1).astype(np.float32), sr, subtype='PCM_24')
print(f"{len(slots)} shot · trung bình {np.mean([s['dai'] for s in slots]):.2f}s · ngắn nhất {min(s['dai'] for s in slots):.2f}s · dài nhất {max(s['dai'] for s in slots):.2f}s · CTA {cta_t:.2f}s")
for e in events: print(f"{e['t']:6.2f}  bar {e['bar']} phách {e['beat']}  {e['ai']:4s} {e['noi_dung']}")
for s in slots: print(f"#{s['n']:02d} {s['ma']} {s['t0']:6.2f}–{s['t1']:6.2f} ({s['dai']:.2f}s, {s['phach']} ph)  src {s['clip']}.mp4 {s['src_in']:.2f}–{s['src_out']:.2f}{'  THIẾU '+str(s['thieu']) if s['thieu'] else ''}")
