// READ-ONLY: list every B-roll of a timeline (a sample of Việt's, or a built one) with the subtitles under it, and grab the
// frame actually used → <out>/NN.jpg + table.txt.   node broll_logic.js --project "<dir>" --timeline "<name>" --aroll <basename> --out <dir>
const fs = require('fs'), path = require('path'), cp = require('child_process');
const A = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith('--')) { A[process.argv[i].slice(2)] = process.argv[i + 1]; i++; }
const P = A.project.replace(/\\/g, '/'), read = f => JSON.parse(fs.readFileSync(f, 'utf8').replace(/^﻿/, ''));
const pj = read(P + '/Timelines/project.json'); const id = pj.timelines.find(t => t.name === A.timeline).id;
const d = read(`${P}/Timelines/${id}/draft_content.json`);
const ix = {}; for (const a of Object.values(d.materials)) if (Array.isArray(a)) for (const m of a) if (m?.id) ix[m.id] = m;
const subs = d.tracks.filter(t => t.type === 'text').flatMap(t => t.segments).map(s => ({ s: s.target_timerange.start / 1e6, e: (s.target_timerange.start + s.target_timerange.duration) / 1e6, t: JSON.parse(ix[s.material_id].content).text.replace(/\n/g, ' / ') }));
const env = Object.assign({}, process.env, { Path: [process.env.Path, cp.execSync('powershell -NoProfile -Command "[Environment]::GetEnvironmentVariable(\'Path\',\'Machine\') + \';\' + [Environment]::GetEnvironmentVariable(\'Path\',\'User\')"').toString().trim()].join(';') });
fs.mkdirSync(A.out, { recursive: true }); const rows = []; let n = 0;
for (const s of d.tracks[0].segments) {
  const m = ix[s.material_id]; if (!m || !m.path || m.path.includes(A.aroll) || /draft\.mp4|Logo|placeholder/i.test(m.path)) continue;
  const P0 = s.target_timerange.start / 1e6, P1 = P0 + s.target_timerange.duration / 1e6, mid = (s.source_timerange.start + s.source_timerange.duration / 2) / 1e6;
  const said = subs.filter(x => x.e > P0 && x.s < P1).map(x => x.t).join(' | ');
  const f = `${A.out}/${String(++n).padStart(2, '0')}.jpg`;
  try { cp.execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(mid), '-i', m.path, '-frames:v', '1', '-vf', 'scale=-2:480', f], { env }); } catch { }
  rows.push(`${String(n).padStart(2, '0')}  ${P0.toFixed(1)}–${P1.toFixed(1)}s (${(P1 - P0).toFixed(1)}s)  ${path.basename(m.path)} @${mid.toFixed(1)}  sc${s.clip.scale.x.toFixed(2)}\n     nói: ${said || '(không phụ đề)'}`);
}
fs.writeFileSync(A.out + '/table.txt', rows.join('\n')); console.log(rows.join('\n'));
