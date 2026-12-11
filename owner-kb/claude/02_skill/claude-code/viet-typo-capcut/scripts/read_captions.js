// READ-ONLY: read CapCut AUTO CAPTIONS from a project -> cues + per-word times (seconds on that timeline).
// Usage: node read_captions.js "<CapCut project dir>" [--timeline <name|id>] [--tsv words.tsv]
// Prints timelines with caption counts, then cue list; --tsv writes idx/start/end/word/cue for planning.
// Word times: CapCut "words" data when present (format auto-detected), else split by syllable length.
const fs = require('fs'), path = require('path');
const proj = process.argv[2]; const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const read = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^﻿/, ''));
const PJ = read(path.join(proj, 'Timelines', 'project.json'));
const isCaption = m => m && (m.type === 'subtitle' || m.sub_type === 'subtitle');
const rows = [];
for (const t of PJ.timelines.filter(t => !t.is_marked_delete)) {
  const f = path.join(proj, 'Timelines', t.id, 'draft_content.json'); if (!fs.existsSync(f)) continue;
  const d = read(f); const ix = {}; for (const m of d.materials.texts || []) ix[m.id] = m;
  const caps = d.tracks.filter(x => x.type === 'text').flatMap(x => x.segments).filter(s => isCaption(ix[s.material_id])).map(s => ({ s, m: ix[s.material_id] }));
  const texts = d.tracks.filter(x => x.type === 'text').flatMap(x => x.segments).length;
  rows.push({ t, d, caps, texts });
  console.log(`timeline "${t.name}" ${t.id}${t.id === PJ.main_timeline_id ? ' (chính)' : ''}: ${d.canvas_config.width}x${d.canvas_config.height}@${d.fps}, ${(d.duration / 1e6).toFixed(1)}s, text segs=${texts}, auto captions=${caps.length}`);
}
const want = arg('--timeline');
const pick = want ? rows.find(r => r.t.id === want || r.t.name.normalize('NFC') === want.normalize('NFC')) : rows.filter(r => r.caps.length).sort((a, b) => b.caps.length - a.caps.length)[0];
if (!pick || !pick.caps.length) { console.log('\nKHÔNG thấy auto caption (text type "subtitle"). Nhờ Việt bấm Auto captions trong CapCut, lưu, đóng project rồi chạy lại.'); process.exit(1); }
console.log(`\n== captions from "${pick.t.name}" ==`);
const words = []; let n = 0;
pick.caps.sort((a, b) => a.s.target_timerange.start - b.s.target_timerange.start).forEach((x, ci) => {
  const st = x.s.target_timerange.start / 1e6, du = x.s.target_timerange.duration / 1e6;
  let text = ''; try { text = JSON.parse(x.m.content).text; } catch { text = x.m.content || ''; }
  text = text.normalize('NFC').replace(/\s+/g, ' ').trim();
  console.log(`${String(ci + 1).padStart(3)}  ${st.toFixed(2)} → ${(st + du).toFixed(2)}  ${text}`);
  const w = x.m.words; let done = false;
  if (w && Array.isArray(w.text) && w.text.length && Array.isArray(w.start_time) && w.start_time.length === w.text.length) {
    const s0 = w.start_time.map(Number), e0 = (w.end_time || []).map(Number); const maxE = Math.max(...e0, ...s0);
    // detect units: relative ms, absolute ms, relative µs, absolute µs
    const cand = [[1e-3, 0], [1e-3, -st], [1e-6, 0], [1e-6, -st]].map(([k, o]) => ({ k, o, ok: s0.every((v, i) => { const a = v * k + o; return a >= -0.05 && a <= du + 0.05; }) }));
    const c = cand.find(z => z.ok);
    if (c) { w.text.forEach((tx, i) => { const a = st + s0[i] * c.k + c.o, b = st + (e0[i] ?? s0[i + 1] ?? (maxE)) * c.k + c.o; if (tx.trim()) words.push([n++, a, Math.max(a, b), tx.trim().normalize('NFC'), ci + 1]); }); done = true; }
  }
  if (!done) { const ws = text.split(' ').filter(Boolean); const wt = s => Math.max(1, s.replace(/[^\p{L}\p{N}]/gu, '').length); const tot = ws.reduce((a, s) => a + wt(s), 0); let acc = 0; for (const s of ws) { const a = st + du * acc / tot; acc += wt(s); words.push([n++, a, st + du * acc / tot, s, ci + 1]); } }
});
const tsv = arg('--tsv');
if (tsv) { fs.writeFileSync(tsv, 'idx\tstart\tend\tword\tcue\n' + words.map(r => [r[0], r[1].toFixed(2), r[2].toFixed(2), r[3], r[4]].join('\t')).join('\n')); console.log(`\n${words.length} từ → ${tsv}`); }
