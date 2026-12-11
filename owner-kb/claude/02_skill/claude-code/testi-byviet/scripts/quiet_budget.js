// READ-ONLY: how much dead air (quiet runs) is inside the kept pieces of a built edit → savings estimate per section.
//   node quiet_budget.js <A-roll.mp4> <edit.txt> [minRun 0.3] [leave 0.15]
const fs = require('fs'), cp = require('child_process');
const [V, E, MR = '0.3', LV = '0.15'] = process.argv.slice(2);
const env = Object.assign({}, process.env, { Path: [process.env.Path, cp.execSync('powershell -NoProfile -Command "[Environment]::GetEnvironmentVariable(\'Path\',\'Machine\') + \';\' + [Environment]::GetEnvironmentVariable(\'Path\',\'User\')"').toString().trim()].join(';') });
const raw = cp.execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-i', V, '-vn', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], { env, maxBuffer: 1 << 30 });
const db = []; for (let i = 0; i + 160 <= raw.length / 2; i += 160) { let s = 0; for (let k = 0; k < 160; k++) { const v = raw.readInt16LE((i + k) * 2) / 32768; s += v * v; } db.push(10 * Math.log10(s / 160 + 1e-12)); }
const so = [...db].sort((a, b) => a - b), pq = q => so[Math.floor(q * (so.length - 1))];
const TH = { S: pq(0.05) + 0.3 * (pq(0.95) - pq(0.05)), M: pq(0.05) + 0.5 * (pq(0.95) - pq(0.05)) };
const pieces = fs.readFileSync(E, 'utf8').split(/\r?\n/).map(l => l.match(/^\s*[\d.]+–\s*[\d.]+\s+(\w+)\s+\S+\s+src ([\d.]+)–([\d.]+)/)).filter(Boolean).map(m => ({ sec: m[1], a: +m[2], b: +m[3] }));
const merged = []; for (const p of pieces) { const l = merged.at(-1); if (l && l.sec === p.sec && Math.abs(p.a - l.b) < 0.05) l.b = p.b; else merged.push({ ...p }); }
const out = {};
for (const k of ['S', 'M']) { const T = TH[k];
  for (const p of merged) { let run = 0; const runs = [];
    for (let t = p.a + 0.1; t <= p.b - 0.1; t += 0.01) { if ((db[Math.floor(t * 100)] ?? -99) <= T) run += 0.01; else { if (run >= +MR) runs.push(run); run = 0; } } if (run >= +MR) runs.push(run);
    const o = (out[p.sec] ||= { len: 0, S: [0, 0], M: [0, 0] }); if (k === 'S') o.len += p.b - p.a; o[k][0] += runs.length; o[k][1] += runs.reduce((s, r) => s + r - +LV, 0); } }
let tot = 0, sS = 0, sM = 0; for (const [s, o] of Object.entries(out)) { tot += o.len; sS += o.S[1]; sM += o.M[1]; console.log(`${s.padEnd(6)} src ${o.len.toFixed(1)}s | silent runs ${o.S[0]} save ${o.S[1].toFixed(1)}s | quiet(incl. soft ờ/breath) ${o.M[0]} save ${o.M[1].toFixed(1)}s`); }
console.log(`TOTAL src ${tot.toFixed(1)}s (=${(tot / 1.1).toFixed(1)}s out) | save silent ${(sS / 1.1).toFixed(1)}s out | save quiet ${(sM / 1.1).toFixed(1)}s out`);
