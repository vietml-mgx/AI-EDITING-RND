# Tách thô PDF bằng thư viện chuẩn (không cần poppler): ảnh JPEG (DCTDecode) + ảnh Flate (lưu PNG nếu RGB/Gray 8 bit) + chữ trong content stream
# chạy: python -I -X utf8 pdf_tach.py <file.pdf> <out_dir>
import sys, os, re, zlib, struct
src, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
data = open(src, "rb").read()
objs = {}
for m in re.finditer(rb"(\d+)\s+(\d+)\s+obj\b(.*?)\bendobj", data, re.S):
    objs[int(m.group(1))] = m.group(3)
print("so obj:", len(objs))
def stream_of(body):
    m = re.search(rb"stream\r?\n", body)
    if not m: return None, body
    head = body[:m.start()]; s = body[m.end():]
    e = s.rfind(b"endstream"); s = s[:e].rstrip(b"\r\n")
    return s, head
def png_write(path, w, h, ch, raw):
    def chunk(t, d): return struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xffffffff)
    rows = b"".join(b"\x00" + raw[y * w * ch:(y + 1) * w * ch] for y in range(h))
    ct = {1: 0, 3: 2, 4: 6}[ch]
    open(path, "wb").write(b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, ct, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(rows, 6)) + chunk(b"IEND", b""))
ni = 0; texts = []
for k in sorted(objs):
    s, head = stream_of(objs[k])
    if s is None: continue
    if b"/Image" in head:
        w = re.search(rb"/Width\s+(\d+)", head); h = re.search(rb"/Height\s+(\d+)", head)
        w = int(w.group(1)) if w else 0; h = int(h.group(1)) if h else 0
        if b"/DCTDecode" in head:
            open(os.path.join(out, f"img_{k:05d}_{w}x{h}.jpg"), "wb").write(s); ni += 1
        elif b"/FlateDecode" in head and w and h:
            try:
                raw = zlib.decompress(s); ch = len(raw) // (w * h) if w * h else 0
                if ch in (1, 3, 4) and len(raw) == w * h * ch and w * h > 40000: png_write(os.path.join(out, f"img_{k:05d}_{w}x{h}.png"), w, h, ch, raw); ni += 1
            except Exception as e: pass
    elif b"/FlateDecode" in head:
        try: t = zlib.decompress(s)
        except Exception: continue
        if b"Tj" in t or b"TJ" in t: texts.append((k, t))
print("anh:", ni, "· content stream co chu:", len(texts))
with open(os.path.join(out, "_content_streams.txt"), "w", encoding="utf-8") as f:
    for k, t in texts: f.write(f"=== obj {k} ===\n" + t.decode("latin-1")[:4000] + "\n")
