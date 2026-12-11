// READ-ONLY: silences (≥ MIN s) left INSIDE the kept audio pieces of a timeline → count, total, list at timeline time
//   node measure_inner.js <video.mp4> <draft_content.json> <audioTrackIdx> [minSec=0.25]
const fs = require('fs'), cp = require('child_process');
const [VID, TL, TI, MIN = '0.25'] = process.argv.slice(2);
const env = Object.assign({}, process.env, { Path: [process.env.Path, cp.execSync('powershell -NoProfile -Command "[Environment]::GetEnvironmentVariable(\'Path\',\'Machine\') + \';\' + [Environment]::GetEnvironmentVariable(\'Path\',\'User\')"').toString().trim()].join(';') });
const raw = cp.execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-i', VID, '-vn', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], { env, maxBuffer: 1 << 30 });
const HOP = 160, db = []; for (let i = 0; i + HOP <= raw.length / 2; i += HOP) { let s = 0; for (let k = 0; k < HOP; k++) { const v = raw.readInt16LE((i + k) * 2) / 32768; s += v * v; } db.push(10 * Math.log10(s / HOP + 1e-12)); }
const so = [...db].sort((a, b) => a - b), p = q => so[Math.floor(q * (so.length - 1))], TH = p(0.05) + 0.5 * (p(0.95) - p(0.05));
const d = JSON.parse(fs.readFileSync(TL, 'utf8')); const out = []; let total = 0, kept = 0;
for (const s of d.tracks[+TI].segments) {
  const a = s.source_timerange.start / 1e6, b = a + s.source_timerange.duration / 1e6, P = s.target_timerange.start / 1e6, sp = s.speed || 1; kept += b - a;
  let run = 0, st = 0; for (let t = a; t <= b; t += 0.01) { const v = db[Math.floor(t * 100)] > TH; if (!v) { if (!run) st = t; run += 0.01; } else { if (run >= +MIN && st > a + 0.001) { out.push(`@${(P + (st - a) / sp).toFixed(1)} ${run.toFixed(2)}s`); total += run; } run = 0; } }
}
console.log(`kept ${kept.toFixed(1)} s source | inner silences ≥${MIN}s: ${out.length}, total ${total.toFixed(1)} s (${(100 * total / kept).toFixed(0)}% of kept)`); console.log(out.join('  '));
