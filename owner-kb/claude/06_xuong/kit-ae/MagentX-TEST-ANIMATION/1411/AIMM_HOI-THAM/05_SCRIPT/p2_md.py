# Phase 2 · viết P2v<lần>_BANG-NHIP.md từ bang.json + luoi.json
# chạy: python -I -X utf8 p2_md.py <bang.json> <luoi.json> <out.md> <lần> "<ghi chú lần này>"
import sys, json
B = json.load(open(sys.argv[1], encoding='utf-8')); L = json.load(open(sys.argv[2], encoding='utf-8'))
out, lan, note = sys.argv[3], sys.argv[4], sys.argv[5]
f = lambda x: f"{x:.2f}".replace('.', ',')
o = [f"# PHASE 2 · NHẠC + BẢNG NHỊP · lần {lan} (14/11/2026)\n", f"**Lần này:** {note}\n",
     "Nhạc Việt chọn: `04_AM-THANH\\AIMM hoi tham - nu-disco 124 A.m4a` (Suno v6-mini). **Đo thật ≈ 126,6 BPM** (nửa sau bài nhích ~129) → mọi mốc lấy theo phách đo từng cái (beat_this + bám transient kick), không dùng lưới đều.\n",
     "## File\n",
     f"- `P2v{lan}_nhac-ghep.wav` / `.m4a` — nhạc đã ghép {f(L['dai_video'])} s.",
     f"- `P2v{lan}_nhac-ghep_TICK.m4a` — cùng nhạc + tick: cao = vết cắt showcase, thấp = tin nhắn, vừa = end card / CTA.",
     f"- `P2v{lan}_BANG-NHIP.jpg` — dòng thời gian + storyboard {len(B['show'])} shot.",
     "- `bang.json`, `luoi.json` — số liệu dựng AE (Phase 3–4).\n",
     "## Cách ghép nhạc (theo vạch downbeat)\n", "| Đoạn | Bài gốc (s) | Video (s) |", "|---|---|---|"]
nm = {'intro': 'Intro filter mở dần (4 bar)', 'don': 'Dồn trước drop (2 bar)', 'lang': 'Câm 1 phách', 'drop': 'DROP + groove (10 bar)', 'ket': 'Bar kết + đuôi vang'}
for s in L['doan']:
    o.append(f"| {nm[s['ten']]} | {f(s['bai_a'])}–{f(s['bai_b'])} | {f(s['video_a'])}–{f(s['video_a'] + s['dai'])} |")
o += ["\nBỏ đoạn bài gốc 7,8–26,8 s (phần đệm vừa) để intro → dồn → drop gọn trong 11,4 s như ref.\n",
      "## Mốc chính\n", f"- **DROP: {f(B['drop'])} s** = shot showcase đầu (S35).",
      f"- **End card: {f(B['ket'])} s** · **CTA comment \"MASTERY\": {f(B['cta'])} s** (cú dừng cuối bài) · nhạc tắt ~{f(L['dai_video'])} s.\n",
      "## Tin nhắn (đề xuất — chữ chốt ở Phase 3)\n", "| # | Giây | Bar · phách | Ai | Nội dung |", "|---|---|---|---|---|"]
who = {'mx': 'MagentX', 'hv': 'học viên', 'cam': 'camera', 'drop': '—'}
for k, e in enumerate(B['chat']):
    o.append(f"| {k + 1} | {f(max(0, e['t']))} | {e['bar']} · {e['beat']} | {who[e['ai']]} | {e['noi_dung']} |")
o += [f"\n## Showcase · {len(B['show'])} shot\n", "| # | Mã | Vào (s) | Dài | Phách | Nguồn · đoạn lấy (s) | Cảnh |", "|---|---|---|---|---|---|---|"]
for s in B['show']:
    ph = {0.5: '½', 1: '1', 2: '2'}.get(s['phach'], str(s['phach']))
    o.append(f"| {s['n']:02d} | **{s['ma']}** | {f(s['t0'])} | {f(s['dai'])} | {ph} | {s['clip']}.mp4 · {f(s['src_in'])}–{f(s['src_out'])} | {s['canh']}{' (kéo dài 0,14 s quá cửa sổ)' if s['thieu'] else ''} |")
o += ["\nNhịp: mỗi câu nhạc 2 bar mở bằng 1 shot hero 2 phách (0,94 s), giữa là shot 1 phách (0,47 s), cuối câu B và D có cụm ½ phách dồn. Xen sáng / tối, ấm / lạnh như ref.\n",
      "**Bản quyền:** nhạc Suno Free (v6-mini) chỉ để dựng nháp. Trước khi chạy ads: nâng Pro → gen lại v6 cùng prompt → thay và khớp lại theo bar."]
open(out, 'w', encoding='utf-8').write('\n'.join(o) + '\n'); print('ok')
