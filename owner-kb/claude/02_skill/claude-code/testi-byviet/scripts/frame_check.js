// READ-ONLY: render what the 9:16 canvas shows for each main-track video segment (crop by scale/transform) at its middle
//   node frame_check.js <draft_content.json> <outDir> [maxSegs] [pathFilter]   → <outDir>/NNN_0.jpg + index.txt (then sheet.ps1)
const fs = require('fs'), cp = require('child_process');
const [DC, OUT, MAX = '80', FILT = ''] = process.argv.slice(2);
const d = JSON.parse(fs.readFileSync(DC, 'utf8').replace(/^﻿/, ''));
const ix = {}; for (const a of Object.values(d.materials)) if (Array.isArray(a)) for (const m of a) if (m?.id) ix[m.id] = m;
const env = Object.assign({}, process.env, { Path: [process.env.Path, cp.execSync('powershell -NoProfile -Command "[Environment]::GetEnvironmentVariable(\'Path\',\'Machine\') + \';\' + [Environment]::GetEnvironmentVariable(\'Path\',\'User\')"').toString().trim()].join(';') });
fs.mkdirSync(OUT, { recursive: true });
const tr = d.tracks.find(t => t.type === 'video'); let n = 0; const rows = [];
for (const s of tr.segments) {
  const m = ix[s.material_id]; if (!m?.path || (FILT && !m.path.includes(FILT))) continue; if (n >= +MAX) break;
  const W = m.width, H = m.height, sc = s.clip.scale.x, x = s.clip.transform.x, y = s.clip.transform.y;
  const fit = Math.min(1080 / W, 1920 / H) * sc, vw = 1080 / fit, vh = 1920 / fit;      // visible window in source px (transform 1 = half canvas)
  const cx = W / 2 - (x * 540) / fit, cy = H / 2 + (y * 960) / fit;
  const cw = Math.min(W, vw), ch = Math.min(H, vh), x0 = Math.max(0, Math.min(W - cw, cx - cw / 2)), y0 = Math.max(0, Math.min(H - ch, cy - ch / 2));
  const t = (s.source_timerange.start + s.source_timerange.duration / 2) / 1e6, P = s.target_timerange.start / 1e6;
  const f = `${OUT}/${String(++n).padStart(3, '0')}_0.jpg`;
  try { cp.execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(t), '-i', m.path, '-frames:v', '1', '-vf', `crop=${cw.toFixed(0)}:${ch.toFixed(0)}:${x0.toFixed(0)}:${y0.toFixed(0)},scale=-2:360`, f], { env }); } catch (e) { }
  rows.push(`${String(n).padStart(3, '0')} @${P.toFixed(1)}s sc${sc.toFixed(2)} x${x.toFixed(2)} y${y.toFixed(2)} ${m.path.split('/').pop()}`);
}
fs.writeFileSync(OUT + '/index.txt', rows.join('\n')); console.log(rows.join('\n'));
