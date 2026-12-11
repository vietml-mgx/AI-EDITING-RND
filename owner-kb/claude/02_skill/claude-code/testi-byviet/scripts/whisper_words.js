// whisper.cpp (-ojf, full JSON with tokens) → "caps" JSON the testi builder understands:
//   [{ n, text, words: [{ t, s, e }] }]   (n = câu #, s/e = seconds in the raw interview clip)
// Also prints words.txt-style lines (with gaps) so plan.json can quote phrases exactly.
//   node whisper_words.js <whisper.json> <out caps.json> [--offset <s>]   (offset = where the clip starts inside the raw timeline)
const fs = require('fs');
const [IN, OUT] = process.argv.slice(2); const oi = process.argv.indexOf('--offset'); const OFF = oi > 0 ? +process.argv[oi + 1] : 0;
const j = JSON.parse(fs.readFileSync(IN, 'utf8').replace(/^﻿/, ''));
const caps = [];
for (const seg of j.transcription || []) {
  const words = []; let cur = null, brk = false;
  for (const tk of seg.tokens || []) {
    const txt = tk.text || ''; if (/^\[_/.test(txt.trim()) || /^<\|/.test(txt)) continue;
    if (!txt.trim()) { brk = true; continue; }                    // a lone space token → the next token starts a new word
    const s = (tk.offsets?.from ?? 0) / 1000 + OFF, e = (tk.offsets?.to ?? 0) / 1000 + OFF;
    const dtw = tk.t_dtw != null && tk.t_dtw >= 0 ? tk.t_dtw / 100 + OFF : null;
    if (/^\s/.test(txt) || brk || !cur) { if (cur) words.push(cur); cur = { t: txt.trim(), s: dtw ?? s, e }; }
    else { cur.t += txt; cur.e = e; }
    brk = false;
  }
  if (cur) words.push(cur);
  const strip = t => t.replace(/^[,.!?…"“”:;]+|[,.!?…"“”:;]+$/g, '');
  let clean = words.map(w => ({ ...w, t: strip(w.t) })).filter(w => w.t);
  // token text can split a UTF-8 character (→ "ch��") — take the words from the segment text when the counts line up
  const segWords = (seg.text || '').trim().split(/\s+/).map(strip).filter(Boolean);
  if (segWords.length === clean.length) clean = clean.map((w, i) => ({ ...w, t: segWords[i] }));
  else clean = clean.map(w => (/�/.test(w.t) ? { ...w, t: (segWords.find(x => x.length >= w.t.replace(/�/g, '').length && x.startsWith(w.t.split('�')[0])) || w.t) } : w));
  for (let i = 0; i < clean.length; i++) { if (clean[i].e <= clean[i].s) clean[i].e = clean[i].s + 0.08; if (clean[i + 1] && clean[i].e > clean[i + 1].s) clean[i].e = Math.max(clean[i].s + 0.04, clean[i + 1].s); }
  if (clean.length) caps.push({ n: caps.length + 1, text: seg.text.trim(), words: clean });
}
fs.writeFileSync(OUT, JSON.stringify(caps, null, 1));
for (const c of caps) console.log(`#${c.n} ` + c.words.map((w, i) => { const nx = c.words[i + 1]; return `${w.t}[${w.s.toFixed(2)}-${w.e.toFixed(2)}]` + (nx && nx.s - w.e >= 0.15 ? ` <${(nx.s - w.e).toFixed(2)}s>` : ''); }).join(' '));
