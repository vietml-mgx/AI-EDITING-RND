// READ-ONLY analysis for the rough cut: speech regions from the raw clip's audio (ffmpeg), tightened keep ranges,
// caption words per range, and suggestions (repeated takes, false starts, filler words).
// Usage: node analyze_cut.js "<CapCut project dir>" --out cut_analysis.json [--timeline <name|id>] [--threshold dB]
//        [--pause-sentence 0.22] [--pause-mid 0.14]
// Times printed/saved: "tl" = seconds on the SOURCE timeline (where the raw clip + auto captions are), "src" = media seconds.
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const proj = process.argv[2]; const OUT = arg('--out');
if (!proj || !OUT) { console.error('usage: node analyze_cut.js <project> --out cut_analysis.json [--timeline name|id]'); process.exit(2); }
// Pause rules calibrated on Việt's own cut of this recording (CLAUDE HỌC, 35 voice cuts, 2026-11-08):
// he cuts tight before speech (lead 0.06 s) but leaves ~0.17 s of air after the last word (0.24 s at a sentence end).
const P = { tailMid: +arg('--tail-mid', 0.17), tailSentence: +arg('--tail-sentence', 0.24), lead: +arg('--lead', 0.06), minExtra: 0.12, trail: 0.30, merge: 0.12, minRegion: 0.05 };
const read = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^﻿/, ''));
const NFC = s => (s || '').normalize('NFC');
const PJ = read(path.join(proj, 'Timelines', 'project.json'));
const live = PJ.timelines.filter(t => !t.is_marked_delete);
const isCaption = m => m && (m.type === 'subtitle' || m.sub_type === 'subtitle');
const load = t => { const f = path.join(proj, 'Timelines', t.id, 'draft_content.json'); return fs.existsSync(f) ? read(f) : null; };
const idxOf = d => { const o = {}; for (const [k, a] of Object.entries(d.materials || {})) if (Array.isArray(a)) for (const m of a) if (m?.id) o[m.id] = { kind: k, m }; return o; };
// pick source timeline: --timeline, else most captions, else main
let tl = null, d = null; const want = arg('--timeline');
if (want) { tl = live.find(t => t.id === want || NFC(t.name) === NFC(want)); d = tl && load(tl); }
else { const SKILL_TL = /^(TYPO|CẮT THÔ|CAT THO|MG|B-ROLL|BROLL)(\s|\(|-|$)/i; let best = -1; for (const t of live) { if (SKILL_TL.test(NFC(t.name))) continue; const x = load(t); if (!x) continue; const ix = idxOf(x); const n = x.tracks.filter(k => k.type === 'text').flatMap(k => k.segments).filter(s => isCaption(ix[s.material_id]?.m)).length; if (n > best || (n === best && t.id === PJ.main_timeline_id)) { best = n; tl = t; d = x; } } }
if (!d) { console.error('không thấy timeline nguồn'); process.exit(1); }
const ix = idxOf(d); const fps = d.fps;
// captions -> words (timeline seconds)
const caps = d.tracks.filter(k => k.type === 'text').flatMap(k => k.segments).filter(s => isCaption(ix[s.material_id]?.m)).sort((a, b) => a.target_timerange.start - b.target_timerange.start);
const cues = [], words = [];
for (const s of caps) {
  const m = ix[s.material_id].m; const st = s.target_timerange.start / 1e6, du = s.target_timerange.duration / 1e6;
  let text = ''; try { text = JSON.parse(m.content).text; } catch { text = m.content || ''; } text = NFC(text).replace(/\s+/g, ' ').trim();
  cues.push({ tl0: st, tl1: st + du, text, segId: s.id });
  const w = m.words; let done = false;
  if (w && Array.isArray(w.text) && w.text.length && Array.isArray(w.start_time) && w.start_time.length === w.text.length) {
    const s0 = w.start_time.map(Number), e0 = (w.end_time || []).map(Number);
    const c = [[1e-3, 0], [1e-3, -st], [1e-6, 0], [1e-6, -st]].map(([k, o]) => ({ k, o, ok: s0.every(v => { const a = v * k + o; return a >= -0.05 && a <= du + 0.05; }) })).find(z => z.ok);
    if (c) { w.text.forEach((tx, i) => { if (!tx.trim()) return; const a = st + s0[i] * c.k + c.o; const b = st + (e0[i] ?? s0[i + 1] ?? s0[i]) * c.k + c.o; words.push({ tl0: a, tl1: Math.max(a, b), w: NFC(tx.trim()), cue: cues.length - 1 }); }); done = true; }
  }
  if (!done) { const ws = text.split(' ').filter(Boolean); const wt = x => Math.max(1, x.replace(/[^\p{L}\p{N}]/gu, '').length); const tot = ws.reduce((a, x) => a + wt(x), 0); let acc = 0; for (const x of ws) { const a = st + du * acc / tot; acc += wt(x); words.push({ tl0: a, tl1: st + du * acc / tot, w: x, cue: cues.length - 1, est: true }); } }
}
// main track clips
const mainTrack = d.tracks.find(t => t.type === 'video'); if (!mainTrack) { console.error('timeline không có track video'); process.exit(1); }
const ff = process.env.FFMPEG || 'ffmpeg';
const clips = [];
mainTrack.segments.forEach((s, si) => {
  const refs = [s.material_id, ...(s.extra_material_refs || [])].map(r => ix[r]).filter(Boolean);
  const vm = ix[s.material_id]?.kind === 'videos' ? ix[s.material_id].m : null;
  if (!vm || refs.some(x => x.kind === 'drafts') || /Resources[\\/]combination/.test(vm.path || '')) { console.log(`WARN đoạn ${si} trên track chính là compound/không phải clip thường → bỏ qua`); return; }
  let file = (vm.path || '').replace(/##_draftpath_placeholder_[^#]+_##/, proj);
  if (!fs.existsSync(file)) { console.log(`WARN không thấy file media: ${file}`); return; }
  const srcStart = s.source_timerange.start / 1e6, srcDur = s.source_timerange.duration / 1e6, tStart = s.target_timerange.start / 1e6, speed = s.speed || 1;
  const r = spawnSync(ff, ['-v', 'error', '-ss', String(srcStart), '-t', String(srcDur), '-i', file, '-vn', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], { maxBuffer: 1 << 30 });
  if (r.status !== 0 || !r.stdout?.length) { console.log(`WARN không đọc được audio: ${file} ${r.stderr}`); return; }
  const buf = r.stdout, hop = 160, n = Math.floor(buf.length / 2 / hop); const db = new Float32Array(n);
  for (let i = 0; i < n; i++) { let acc = 0; for (let j = 0; j < hop; j++) { const v = buf.readInt16LE((i * hop + j) * 2) / 32768; acc += v * v; } db[i] = 10 * Math.log10(acc / hop + 1e-12); }
  const sorted = Array.from(db).sort((a, b) => a - b); const p5 = sorted[Math.floor(n * 0.05)], p95 = sorted[Math.floor(n * 0.95)];
  const thr = arg('--threshold') ? +arg('--threshold') : p5 + 0.5 * (p95 - p5);
  let regs = []; for (let i = 0; i < n;) { if (db[i] > thr) { let j = i; while (j < n && db[j] > thr) j++; regs.push([i / 100, j / 100]); i = j; } else i++; }
  const m = []; for (const g of regs) { if (m.length && g[0] - m[m.length - 1][1] < P.merge) m[m.length - 1][1] = g[1]; else m.push([...g]); }
  const sp = m.filter(g => g[1] - g[0] >= P.minRegion); if (!sp.length) { console.log(`WARN không thấy tiếng nói (ngưỡng ${thr.toFixed(1)} dB)`); return; }
  const toTl = x => tStart + x / speed;                  // x = seconds from srcStart
  const cueEndNear = (g0, g1) => cues.some(c => c.tl1 >= toTl(g0) - 0.25 && c.tl1 <= toTl(g1) + 0.1);
  const keeps = []; let cur = [Math.max(0, sp[0][0] - P.lead), null];
  for (let k = 1; k < sp.length; k++) {
    const g0 = sp[k - 1][1], g1 = sp[k][0], gap = g1 - g0;
    const tail = (cues.length ? cueEndNear(g0, g1) : gap > 0.6) ? P.tailSentence : P.tailMid;
    if (gap - (tail + P.lead) < P.minExtra) continue;          // only cut silences clearly longer than the kept air
    cur[1] = g0 + tail; keeps.push(cur); cur = [g1 - P.lead, null];
  }
  cur[1] = Math.min(srcDur, sp[sp.length - 1][1] + P.trail); keeps.push(cur);
  const kk = keeps.map(([a, b]) => ({ src0: +(srcStart + a).toFixed(3), src1: +(srcStart + b).toFixed(3), tl0: +toTl(a).toFixed(3), tl1: +toTl(b).toFixed(3) }));
  for (const k of kk) k.text = words.filter(w => (w.tl0 + w.tl1) / 2 >= k.tl0 - 0.02 && (w.tl0 + w.tl1) / 2 < k.tl1).map(w => w.w).join(' ');
  clips.push({ segIndex: si, segId: s.id, file, tStart, tDur: s.target_timerange.duration / 1e6, srcStart, srcDur, speed, thresholdDb: +thr.toFixed(1), roomDb: +p5.toFixed(1), speechDb: +p95.toFixed(1), keeps: kk });
});
// suggestions: repeated takes / false starts / fillers
const norm = s => NFC(s).toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').split(/\s+/).filter(Boolean);
const lcs = (a, b) => { const dp = Array(b.length + 1).fill(0); for (let i = 1; i <= a.length; i++) { let prev = 0; for (let j = 1; j <= b.length; j++) { const tmp = dp[j]; dp[j] = a[i - 1] === b[j - 1] ? prev + 1 : Math.max(dp[j], dp[j - 1]); prev = tmp; } } return dp[b.length]; };
const sugg = [];
for (let i = 0; i < cues.length; i++) for (let j = i + 1; j < cues.length && cues[j].tl0 - cues[i].tl1 < 15; j++) {
  const a = norm(cues[i].text), b = norm(cues[j].text); if (a.length < 2 || b.length < 2) continue;
  const sim = 2 * lcs(a, b) / (a.length + b.length);
  const prefix = a.length <= b.length && a.every((w, k) => b[k] === w);
  if (sim >= 0.6 || prefix) { sugg.push({ type: prefix ? 'false-start' : 'retake', tl0: +cues[i].tl0.toFixed(2), tl1: +cues[i].tl1.toFixed(2), text: cues[i].text, reason: `giống câu sau (${(sim * 100).toFixed(0)}%) lúc ${cues[j].tl0.toFixed(2)}s: "${cues[j].text}" → giữ lần nói SAU` }); break; }
}
const FILLERS = new Set(['ờ', 'ừ', 'à', 'ừm', 'ờm', 'ơ', 'ạ', 'hmm', 'um', 'uh', 'ừa']);
for (const w of words) if (FILLERS.has(norm(w.w).join(''))) sugg.push({ type: 'filler', tl0: +w.tl0.toFixed(2), tl1: +w.tl1.toFixed(2), text: w.w, reason: 'từ đệm' });
const before = clips.reduce((a, c) => a + c.tDur, 0), after = clips.reduce((a, c) => a + c.keeps.reduce((x, k) => x + (k.tl1 - k.tl0), 0), 0);
const out = { project: path.resolve(proj), timelineId: tl.id, timelineName: tl.name, fps, canvas: [d.canvas_config.width, d.canvas_config.height], pauses: P, clips, cues, words, suggestions: sugg, stats: { before: +before.toFixed(2), afterPauses: +after.toFixed(2), captions: cues.length } };
fs.writeFileSync(OUT, JSON.stringify(out, null, 1));
console.log(`timeline "${tl.name}" ${d.canvas_config.width}x${d.canvas_config.height}@${fps} | clip: ${clips.length} | caption: ${cues.length}${words.some(w => w.est) ? ' (thời gian từ ước lượng)' : ''}`);
for (const c of clips) {
  console.log(`\nclip #${c.segIndex} ${path.basename(c.file)}  ngưỡng ${c.thresholdDb} dB (nền ${c.roomDb}, giọng ${c.speechDb})  ${c.keeps.length} đoạn giữ`);
  for (const k of c.keeps) console.log(`  tl ${k.tl0.toFixed(2)}–${k.tl1.toFixed(2)} (${(k.tl1 - k.tl0).toFixed(2)}s)  ${k.text.slice(0, 90)}`);
}
if (sugg.length) { console.log(`\nGỢI Ý BỎ (${sugg.length}):`); for (const s of sugg) console.log(`  [${s.type}] tl ${s.tl0}–${s.tl1}  "${s.text}"  — ${s.reason}`); }
console.log(`\nTổng: ${before.toFixed(1)}s → ${after.toFixed(1)}s sau khi siết khoảng lặng (chưa tính phần bỏ vấp/lặp). → ${OUT}`);
