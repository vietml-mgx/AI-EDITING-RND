// READ-ONLY (phase 1): every caption word of the raw interview timeline with timings + voicing of gaps → words.txt
//   node dump_words.js --project "<CapCut project dir>" [--raw "Timeline 01"] > words.txt
// Line format: #<caption no> word[start-end vXX] <gap s vXX> …   (vXX = % of 10 ms frames above the speech threshold)
const fs = require('fs'), path = require('path'), cp = require('child_process');
const A = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith('--')) { A[process.argv[i].slice(2)] = process.argv[i + 1]; i++; }
const PROJECT = (A.project || '').replace(/\\/g, '/'); if (!PROJECT) throw new Error('--project <dir>');
const read = f => JSON.parse(fs.readFileSync(f, 'utf8').replace(/^﻿/, ''));
const PJ = read(PROJECT + '/Timelines/project.json');
const tl = PJ.timelines.find(t => t.name === (A.raw || 'Timeline 01')); if (!tl) throw new Error('không có timeline ' + (A.raw || 'Timeline 01') + '. Có: ' + PJ.timelines.map(t => t.name).join(' | '));
const T1 = read(`${PROJECT}/Timelines/${tl.id}/draft_content.json`);
const ix = {}; for (const a of Object.values(T1.materials)) if (Array.isArray(a)) for (const m of a) if (m?.id) ix[m.id] = m;
const VID = A.video || T1.tracks.filter(t => t.type === 'video').flatMap(t => t.segments).map(s => ix[s.material_id]).find(m => m?.path && /\.(mp4|mov)$/i.test(m.path))?.path;
const env = Object.assign({}, process.env, { Path: [process.env.Path, cp.execSync('powershell -NoProfile -Command "[Environment]::GetEnvironmentVariable(\'Path\',\'Machine\') + \';\' + [Environment]::GetEnvironmentVariable(\'Path\',\'User\')"').toString().trim()].join(';') });
const raw = cp.execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-i', VID, '-vn', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], { env, maxBuffer: 1 << 30 });
const db = []; for (let i = 0; i + 160 <= raw.length / 2; i += 160) { let s = 0; for (let k = 0; k < 160; k++) { const v = raw.readInt16LE((i + k) * 2) / 32768; s += v * v; } db.push(10 * Math.log10(s / 160 + 1e-12)); }
const so = [...db].sort((a, b) => a - b), p = q => so[Math.floor(q * (so.length - 1))], TH = p(0.05) + 0.5 * (p(0.95) - p(0.05));
const vf = (a, b) => { let n = 0, v = 0; for (let t = a; t < b; t += 0.01) { n++; if (db[Math.floor(t * 100)] > TH) v++; } return n ? v / n : 0; };
const caps = T1.tracks.filter(t => t.type === 'text').flatMap(t => t.segments).sort((a, b) => a.target_timerange.start - b.target_timerange.start);
if (!caps.length) throw new Error('timeline thô chưa có auto caption → nhờ Việt bấm Auto captions trong CapCut rồi lưu');
const all = [];
caps.forEach((s, i) => { const m = ix[s.material_id], st = s.target_timerange.start / 1e6, w = m.words || { text: [] };
  w.text.forEach((t, k) => { if (t.trim()) all.push({ c: i + 1, t: t.trim(), s: st + w.start_time[k] / 1000, e: st + w.end_time[k] / 1000 }); }); });
const out = [`VIDEO ${VID}`, `TH ${TH.toFixed(1)} dB | ${caps.length} câu | ${all.length} từ`]; let cur = 0, line = '';
all.forEach((w, i) => {
  if (w.c !== cur) { if (line) out.push(line); cur = w.c; line = `#${w.c} `; }
  line += `${w.t}[${w.s.toFixed(2)}-${w.e.toFixed(2)} v${Math.round(vf(w.s, w.e) * 100)}] `;
  const n = all[i + 1]; if (n && n.s - w.e >= 0.15) line += `<${(n.s - w.e).toFixed(2)}s v${Math.round(vf(w.e, n.s) * 100)}> `;
});
out.push(line); console.log(out.join('\n'));
