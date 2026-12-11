import json
L = json.load(open(r"C:\Users\ceomg\viet-work\hoitham\audio3\ghep\luoi.json", encoding="utf-8"))
S = json.load(open(r"C:\Users\ceomg\viet-work\hoitham\pub\shots\shots.json", encoding="utf-8"))
rows = ",".join(f"[{p['bar']},{p['phach']},{p['t']}]" for p in L['phach'])
sh = ",".join(f"{k}:{{in:{v['goi_y_vao']},dai:{v['dai']},clip:'{v['clip']}'}}" for k, v in S.items())
ts = f"""// TỰ SINH từ luoi.json (nhạc AIMM v3 ghép) + shots.json — đừng sửa tay
export const DAI = {L['dai_video']};
export const BEATS: [number, number, number][] = [{rows}];
export const SHOTS: Record<string, {{in: number; dai: number; clip: string}}> = {{{sh}}};
"""
open(r"G:\Duc Viet\setup\CLAUDE\xuong-thu\src\lab\hoitham\v2data.ts", "w", encoding="utf-8").write(ts); print("ok", len(L['phach']), "beats", len(S), "shots")