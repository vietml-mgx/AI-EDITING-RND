# V2 · bảng cảnh + chuyển cảnh theo lưới phách nhạc "AIMM v3" ghép (luoi.json) → .md + .json + bản nhạc có tick
# chạy ($PY: numpy + soundfile): python -I -X utf8 v2_bangcanh.py <luoi.json> <V2_nhac-ghep.wav> <outdir>
import sys, json, os
import numpy as np, soundfile as sf

L = json.load(open(sys.argv[1], encoding='utf-8')); wav, out = sys.argv[2], sys.argv[3]
os.makedirs(out, exist_ok=True)
G = {(p['bar'], p['phach']): p['t'] for p in L['phach']}
def T(bar, beat=1.0):
    b0 = int(beat); fr = beat - b0; t0 = G[(bar, b0)]
    if fr == 0: return max(0.0, t0)
    nb = G.get((bar, b0 + 1)) or G.get((bar + 1, 1)); return t0 + (nb - t0) * fr
# (bar, phách, khối, loại, mô tả) — loại: MASK / WHIP / MATCH / POP / CUT / CLICK / '' (sự kiện thường)
EV = [
    (1, 1, 'CHAT', 'MASK', 'chữ X MagentX mint phóng to làm mặt nạ → mở ra màn chat nền trắng ngà (thẻ chat nghiêng 3D vừa)'),
    (1, 2, 'CHAT', 'POP', 'MagentX: "chào bạn 👋"'),
    (1, 4, 'CHAT', 'POP', 'MagentX: "khoá level 3 xong rồi"'),
    (2, 2, 'CHAT', 'POP', 'MagentX: "bạn làm được gì chưa?" + sticker mint "MagentX" dán lệch'),
    (2, 4, 'CHAT', '', 'học viên đang gõ …'),
    (3, 1, 'CHAT', 'WHIP', 'WHIP PAN ngang sang phía học viên (nhoè hướng 3–4 frame) → "cũng tạm thôi..."'),
    (3, 3, 'CHAT', '', 'đang gõ … lần 2'),
    (4, 1, 'CHAT', 'POP', 'ô video 1 tải xong (S06 cánh thiên thần)'),
    (4, 2, 'CHAT', 'POP', 'ô video 2 tải xong (S35 khỉ đột VR)'),
    (4, 3, 'CHAT', 'POP', 'ô video 3 tải xong (S21 du thuyền)'),
    (5, 1, 'CHAT', 'POP', 'CÂU CHỐT bong bóng ĐỎ: "MÌNH KHÔNG TIN MÌNH LÀM RA MẤY CÁI NÀY 🔥"'),
    (5, 3, 'CHAT', 'POP', 'sticker đỏ "Result" đập vào góc câu chốt'),
    (5, 4, 'CHAT', '', 'riser: máy lao vào ô video giữa'),
    (6, 1, 'SHOWCASE', 'MATCH', 'DROP · MATCH CUT: ô video giữa thành full khung S35 (cùng khung hình, cùng chuyển động)'),
    (6, 3, 'SHOWCASE', 'MASK', 'MASK: khung S35 co lại thành thẻ viền trắng, lộ BẦU TRỜI thật phía sau → máy lùi ra'),
    (6, 4, 'SHOWCASE', '', 'carousel 14 thẻ bay vòng quanh tiêu đề "AI Media Mastery." + kicker LEVEL 3 · SHOWCASE HỌC VIÊN'),
    (8, 1, 'SHOWCASE', 'WHIP', 'WHIP PAN ngang thoát carousel → chuỗi cắt nhanh full khung (1 phách / ½ phách)'),
    (8, 3, 'SHOWCASE', 'MATCH', 'MATCH CUT 2 bàn tay: S33 xé cầu → S34 bẻ toà nhà'),
    (9, 1, 'SHOWCASE', 'WHIP', 'WHIP PAN dọc'),
    (9, 3, 'SHOWCASE', 'MATCH', 'MATCH CUT tai: S02 macro tai nghe → S04 tai nghe trên tai bà cụ'),
    (10, 1, 'SHOWCASE', 'MATCH', 'MATCH CUT vệt sáng: S25 lướt sen → S24 xuyên hang → S26 máy bay (vệt sáng giữ nguyên vị trí qua 3 cú cắt, ½ phách)'),
    (10, 3, 'SHOWCASE', 'MATCH', 'MATCH CUT khung tròn: S19 đĩa than → S17 fisheye'),
    (11, 1, 'SHOWCASE', 'MASK', 'DỰ ÁN THẬT → THÀNH PHẨM: phiếu dự án (kiểu thẻ vé web, tên dự án thật: TVC Nhóm 3 / AI KitKat · Hero Film / Mini TVC · Du lịch thú cưng) bay vào; sticker mint "Dự án"'),
    (11, 3, 'SHOWCASE', 'MASK', 'MASK: tên dự án mở ra thành video thành phẩm của chính dự án đó; sticker đỏ "Thành phẩm" đập · 3 cặp × ~0,8 s'),
    (12, 1, 'SHOWCASE', 'MASK', 'cắt nhanh vòng 2 nối bằng MASK: mây trôi ngang làm mặt nạ (cloud wipe)'),
    (12, 3, 'SHOWCASE', 'MASK', 'MASK iris tròn mở từ chấm mint'),
    (13, 1, 'SHOWCASE', 'MATCH', 'MATCH CUT khỉ đột: S29 gầm → S31 hất xe (cùng hướng chuyển động)'),
    (13, 3, 'SHOWCASE', 'MASK', 'MASK luma theo vệt sáng'),
    (14, 1, 'SHOWCASE', 'WHIP', 'WHIP PAN dọc lên → tường thẻ (masonry) nền trắng ngà + quầng đỏ'),
    (14, 3, 'SHOWCASE', 'CLICK', 'con trỏ chọn 1 thẻ → phóng to'),
    (15, 1, 'SHOWCASE', 'POP', 'HOOK: thẻ số liệu "600+ học viên" bật (số liệu lấy từ web magentx.ai)'),
    (15, 3, 'SHOWCASE', 'POP', 'thẻ "11+ thương hiệu" bật; đường tăng trưởng đỏ tự vẽ'),
    (16, 1, 'SHOWCASE', 'MATCH', 'MATCH CUT: đường đỏ thành vệt sáng S26 máy bay lao lên (full khung)'),
    (17, 1, 'END', 'WHIP', 'OUTRO · WHIP PAN lên trời → end card: logo MagentX (58) + "AI Media Mastery."'),
    (18, 1, 'END', 'POP', 'thẻ vé "COMMENT ĐỂ NHẬN LỘ TRÌNH HỌC" trồi lên, gõ "MASTERY" theo ½ phách'),
    (19, 1, 'END', 'CLICK', 'con trỏ BẤM GỬI đúng cú đánh cuối của nhạc · loé mint + gợn'),
]
rows = [{'t': round(T(b, p), 3), 'bar': b, 'phach': p, 'khoi': k, 'loai': l, 'mo_ta': m} for b, p, k, l, m in EV]
json.dump({'bpm': L['bpm'], 'dai': L['dai_video'], 'drop': L['drop'], 'hook': L['hook'], 'outro': L['outro'], 'click': L['cu_danh_cuoi'], 'canh': rows}, open(os.path.join(out, 'bang-canh.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
f = lambda x: f"{x:.2f}".replace('.', ',')
md = ['| Giây | Bar · phách | Khối | Chuyển | Nội dung |', '|---|---|---|---|---|']
for r in rows:
    md.append(f"| {f(r['t'])} | {r['bar']} · {r['phach']} | {r['khoi']} | {('**' + r['loai'] + '**') if r['loai'] in ('MASK', 'WHIP', 'MATCH') else r['loai']} | {r['mo_ta']} |")
open(os.path.join(out, '_bang.md'), 'w', encoding='utf-8').write('\n'.join(md) + '\n')
# tick: chuyển cảnh = tick cao, pop = tick vừa, click = chime ngắn
y, sr = sf.read(wav, always_2d=True); yc = y.copy()
def blip(fq, ms, db):
    n = int(sr * ms / 1000); t = np.arange(n) / sr
    return (np.sin(2 * np.pi * fq * t) * np.hanning(n) * 10 ** (db / 20))[:, None]
for r in rows:
    b = blip(2600, 9, -13) if r['loai'] in ('MASK', 'WHIP', 'MATCH') else blip(1300, 9, -16) if r['loai'] in ('POP', 'CLICK') else blip(800, 8, -20)
    i = int(r['t'] * sr); yc[i:i + len(b)] += b[:len(yc) - i]
sf.write(os.path.join(out, 'V2_nhac-ghep_TICK.wav'), np.clip(yc, -1, 1).astype(np.float32), sr, subtype='PCM_24')
print(len(rows), 'mốc ·', sum(r['loai'] in ('MASK', 'WHIP', 'MATCH') for r in rows), 'chuyển cảnh')
