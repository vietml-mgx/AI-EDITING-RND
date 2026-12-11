// READ-ONLY: how tightly did Việt cut the interview in a sample timeline?  For every audio piece: silence kept before the first
// voiced frame (lead) and after the last (tail); for every removed source gap: its length and how much of it was speech.
//   node measure_cuts.js <video.mp4> <timeline draft_content.json> <audioTrackIndex>
const fs = require('fs'), cp = require('child_process');
const [VID, TL, TI] = process.argv.slice(2);
const env = Object.assign({}, process.env, { Path: [process.env.Path, cp.execSync('powershell -NoProfile -Command "[Environment]::GetEnvironmentVariable(\'Path\',\'Machine\') + \';\' + [Environment]::GetEnvironmentVariable(\'Path\',\'User\')"').toString().trim()].join(';') });
const raw = cp.execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-i', VID, '-vn', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], { env, maxBuffer: 1 << 30 });
const N = raw.length / 2, HOP = 160, db = [];
for (let i = 0; i + HOP <= N; i += HOP) { let s = 0; for (let k = 0; k < HOP; k++) { const v = raw.readInt16LE((i + k) * 2) / 32768; s += v * v; } db.push(10 * Math.log10(s / HOP + 1e-12)); }
const sorted = [...db].sort((a, b) => a - b), p = q => sorted[Math.floor(q * (sorted.length - 1))];
const TH = p(0.05) + 0.5 * (p(0.95) - p(0.05)); const voiced = t => db[Math.floor(t * 100)] > TH;
const d = JSON.parse(fs.readFileSync(TL, 'utf8')); const segs = d.tracks[+TI].segments.map(s => ({ a: s.source_timerange.start / 1e6, b: (s.source_timerange.start + s.source_timerange.duration) / 1e6, P: s.target_timerange.start / 1e6 }));
const firstV = (a, b) => { for (let t = a; t < b; t += 0.01) if (voiced(t)) return t - a; return null; }, lastV = (a, b) => { for (let t = b; t > a; t -= 0.01) if (voiced(t)) return b - t; return null; };
const leads = [], tails = [], gaps = [];
segs.forEach((s, i) => { const l = firstV(s.a, s.b), t = lastV(s.a, s.b); if (l !== null) leads.push(l); if (t !== null) tails.push(t);
  const n = segs[i + 1]; if (n && n.a > s.b && n.a - s.b < 8) { let sp = 0; for (let x = s.b; x < n.a; x += 0.01) if (voiced(x)) sp += 0.01; gaps.push({ at: s.P, len: n.a - s.b, speech: sp }); } });
const st = a => { const b = [...a].sort((x, y) => x - y); return `median ${b[b.length >> 1]?.toFixed(2)}  p25 ${b[Math.floor(b.length * 0.25)]?.toFixed(2)}  p75 ${b[Math.floor(b.length * 0.75)]?.toFixed(2)}`; };
console.log(`threshold ${TH.toFixed(1)} dB | pieces ${segs.length}`);
console.log('lead (silence kept before speech):', st(leads)); console.log('tail (silence kept after speech): ', st(tails));
console.log(`removed gaps <8 s: ${gaps.length}  | silent-only ${gaps.filter(g => g.speech < 0.1).length} | with speech (fillers/stutters/retakes) ${gaps.filter(g => g.speech >= 0.1).length}`);
console.log('gap lengths:', st(gaps.map(g => g.len)), '| speech inside:', st(gaps.map(g => g.speech)));
console.log(gaps.map(g => `@${g.at.toFixed(1)} ${g.len.toFixed(2)}s(speech ${g.speech.toFixed(2)})`).join('  '));
