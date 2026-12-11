# V3 · sinh v3data.ts (DAI + BEATS) từ luoi.json của nhạc V3 (intro 3 bar)
# Bar ĐÁNH SỐ LỆCH +2 so với thực tế: intro = bar 3–5, DROP = bar 6 → mọi mốc F(6,1)… của V2 dùng lại được, chỉ dời giờ.
# chạy: python -I -X utf8 v3_data.py <luoi.json> <v3data.ts>
import sys, json

L = json.load(open(sys.argv[1], encoding='utf-8'))
OFS = 2
b = ','.join(f"[{x['bar'] + OFS},{x['phach']},{x['t']}]" for x in L['phach'])
open(sys.argv[2], 'w', encoding='utf-8').write(
    '// TỰ SINH từ luoi.json (nhạc AIMM v3 ghép, intro 3 bar) bằng 05_SCRIPT\\v3_data.py — đừng sửa tay\n'
    '// bar đánh số lệch +2: intro = bar 3–5, DROP = bar 6 (khớp số bar của V2 từ drop trở đi)\n'
    f"export const DAI = {L['dai_video']};\n"
    f'export const BEATS: [number, number, number][] = [{b}];\n')
print('drop', L['drop'], '· dài', L['dai_video'], '· số phách', len(L['phach']))
