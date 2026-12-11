// /testi-byviet — ADS TESTIMONIAL builder, phase by phase (Việt's standard, learned from TESTIMONIAL - Copy Timeline 03/04).
// Clones every element from Việt's sample timeline (template) and re-cuts the raw interview by a PLAN (plan.json).
//   node build_testi.js --plan <plan.json> --phase <2..7> --out <staging dir>
// Phases are cumulative (each one a NEW timeline "<name> - P<n> <TÊN>"):
//   2 CẮT THÔ  A-roll + interview audio, word-level cuts, framing     5 EFFECT    hook package (title, logo, blur, adjust, filter,
//   3 B-ROLL   + B-roll (vol 0) over the cut points                                vignettes, Glare II) + body grade / vignette
//   4 CHỮ      + question cards, bars, name/role, subtitles          6 ÂM THANH  + music bed
//                                                                    7 FINAL     + MagentX logo outro + 2.5 s fade-out
const fs = require('fs'), path = require('path'), crypto = require('crypto'), cp = require('child_process');
const A = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith('--')) { A[process.argv[i].slice(2)] = process.argv[i + 1]; i++; }
const read = f => JSON.parse(fs.readFileSync(f, 'utf8').replace(/^﻿/, '')), clone = o => JSON.parse(JSON.stringify(o));
if (!A.plan || !A.phase || !A.out) throw new Error('--plan <plan.json> --phase <2..7> --out <staging>');
const PLAN = read(A.plan), PHASE = +A.phase, OUT = A.out;
if (!(PHASE >= 2 && PHASE <= 7)) throw new Error('--phase 2..7 (phase 1 = kế hoạch chữ, không ghi project)');
if (fs.existsSync(OUT) && fs.readdirSync(OUT).length) throw new Error('staging not empty');
const PHASE_NAME = { 2: 'CẮT THÔ', 3: 'B-ROLL', 4: 'CHỮ', 5: 'EFFECT', 6: 'ÂM THANH', 7: 'FINAL' };
const sha = p => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex').toUpperCase();
const newId = () => { const h = crypto.randomBytes(16).toString('hex').toUpperCase(); return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16).toLowerCase()}-${h.slice(16, 20)}-${h.slice(20)}`; };
const UUID = /^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/;
const KEEP = new Set(['resource_id', 'effect_id', 'third_resource_id', 'category_id', 'music_id', 'formula_id', 'local_material_id', 'graphID']);
function remap(o, map, key) { if (typeof o === 'string') { if (UUID.test(o) && !KEEP.has(key)) { if (!map.has(o)) map.set(o, newId()); return map.get(o); } return o; } if (Array.isArray(o)) return o.map(v => remap(v, map, key)); if (o && typeof o === 'object') { const r = {}; for (const [k, v] of Object.entries(o)) r[k] = remap(v, map, k); return r; } return o; }
const FPS = 30, us = s => Math.round(Math.round(s * FPS) * 1e6 / FPS), SP = PLAN.speed || 1.1;

// ---------------- sources ----------------
const PROJECT = PLAN.project.replace(/\\/g, '/');
const PJ = read(path.join(PROJECT, 'Timelines', 'project.json')), LAY = read(path.join(PROJECT, 'timeline_layout.json'));
const tlIn = (pj, name) => { const t = pj.timelines.find(t => t.name === name); if (!t) throw new Error('không có timeline: ' + name); return t; };
const TPROJ = (PLAN.templateProject || PROJECT).replace(/\\/g, '/'), TPJ = TPROJ === PROJECT ? PJ : read(path.join(TPROJ, 'Timelines', 'project.json'));
const T4 = read(path.join(TPROJ, 'Timelines', tlIn(TPJ, PLAN.template || 'Timeline 04').id, 'draft_content.json'));
const T1 = read(path.join(PROJECT, 'Timelines', tlIn(PJ, PLAN.raw || 'Timeline 01').id, 'draft_content.json'));
const META = read(path.join(PROJECT, 'draft_meta_info.json')), BIN = META.draft_materials.find(x => x.type === 0).value;
const binByName = n => { const b = BIN.find(x => x.extra_info === n || x.extra_info.startsWith(n)); if (!b) throw new Error('không có trong Import của project: ' + n); return b; };
const ix4 = {}; for (const [k, a] of Object.entries(T4.materials)) if (Array.isArray(a)) for (const m of a) if (m?.id) ix4[m.id] = { k, m };
// prototypes: Timeline 04 layout (track, segment) — override in plan.proto if Việt's template differs
const PI = Object.assign({ arollWide: [0, 3], arollHook: [0, 1], broll: [0, 10], audio: [16, 0], sub: [14, 0], q: [12, 1], name: [12, 0], role: [13, 0], bar: [11, 0],
  adjHook: [1, 0], filHook: [2, 0], vigSplitHook: [3, 0], vigCircle: [4, 0], blur: [5, 0], title: [6, 0], logo: [7, 0], adjBody: [8, 0], filBody: [9, 0], vigBody: [10, 0], outro: [15, 0], music: [17, 0] }, PLAN.proto || {});
const PROTO = {}; for (const [k, [t, i]] of Object.entries(PI)) { const s = T4.tracks[t]?.segments[i]; if (!s) throw new Error(`template thiếu prototype ${k} (track ${t}, seg ${i})`); PROTO[k] = { seg: s, track: t }; }
function cloneSeg(seg) {
  const ids = [seg.material_id, ...(seg.extra_material_refs || [])].filter(id => ix4[id]);
  const map = new Map(); const out = remap({ seg: clone(seg), mats: ids.map(id => ({ k: ix4[id].k, m: clone(ix4[id].m) })) }, map, '');
  out.mat = k => out.mats.find(x => x.k === k)?.m; out.main = out.mats.find(x => x.m.id === out.seg.material_id)?.m; return out;
}
// the raw interview = the main video of the raw timeline
const ix1 = {}; for (const [k, a] of Object.entries(T1.materials)) if (Array.isArray(a)) for (const m of a) if (m?.id) ix1[m.id] = m;
const rawVid = T1.tracks.filter(t => t.type === 'video').flatMap(t => t.segments).map(s => ix1[s.material_id]).find(m => m?.path && /\.(mp4|mov)$/i.test(m.path));
const AROLL_BIN = binByName(PLAN.aroll || path.basename(rawVid.path));

// ---------------- raw interview: every caption word ----------------
const WORDS = [], CAPS = [];
if (PLAN.words) {   // lời từ Whisper (whisper_words.js) thay cho auto caption CapCut — times = giây trong clip phỏng vấn thô
  // ss = word starts a sentence inside the Whisper segment (token after . ? !) → subtitle lines break there, never end on it
  read(PLAN.words).forEach((c, i) => { const toks = (c.text || '').trim().split(/\s+/).filter(x => x.replace(/[,.!?…"“”:;]/g, '')), aligned = toks.length === c.words.length;
    const list = []; c.words.forEach((w, k) => { const o = { c: i + 1, t: w.t, s: w.s, e: w.e, g: WORDS.length, ss: k > 0 && aligned && /[.?!…]$/.test(toks[k - 1]) }; WORDS.push(o); list.push(o); }); CAPS.push(list); });
} else
T1.tracks.filter(t => t.type === 'text').flatMap(t => t.segments).sort((a, b) => a.target_timerange.start - b.target_timerange.start).forEach((s, i) => {
  const m = ix1[s.material_id], st = s.target_timerange.start / 1e6, w = m.words || { start_time: [], end_time: [], text: [] }, list = [];
  w.text.forEach((t, k) => { if (t.trim()) { const o = { c: i + 1, t: t.trim(), s: st + w.start_time[k] / 1000, e: st + w.end_time[k] / 1000, g: WORDS.length }; WORDS.push(o); list.push(o); } });
  CAPS.push(list);
});
const FILLER = new Set(PLAN.fillers || ['à', 'ờ', 'ơ', 'ừm', 'ờm', 'a', 'ạ', 'ừ', 'dạ', 'á']);
function pick(n, phrase) {
  const L = CAPS[n - 1]; if (!L) throw new Error('không có câu caption #' + n); if (phrase === '*') return L.filter(w => !FILLER.has(w.t.toLowerCase()));
  const P = phrase.split(/\s+/).map(x => x.toLowerCase());
  for (let i = 0; i + P.length <= L.length; i++) if (P.every((p, k) => L[i + k].t.toLowerCase() === p)) return L.slice(i, i + P.length);
  throw new Error(`#${n}: không thấy "${phrase}" trong "${L.map(w => w.t).join(' ')}"`);
}
const word = (n, t, occ = 1) => { let k = 0; for (const w of CAPS[n - 1]) if (w.t.toLowerCase() === t.toLowerCase() && ++k === occ) return w; throw new Error(`#${n}: không thấy từ "${t}"`); };

// ---------------- audio energy (10 ms) → cut points ----------------
const env = Object.assign({}, process.env, { Path: [process.env.Path, cp.execSync('powershell -NoProfile -Command "[Environment]::GetEnvironmentVariable(\'Path\',\'Machine\') + \';\' + [Environment]::GetEnvironmentVariable(\'Path\',\'User\')"').toString().trim()].join(';') });
const raw = cp.execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-i', AROLL_BIN.file_Path, '-vn', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], { env, maxBuffer: 1 << 30 });
const db = []; for (let i = 0; i + 160 <= raw.length / 2; i += 160) { let s = 0; for (let k = 0; k < 160; k++) { const v = raw.readInt16LE((i + k) * 2) / 32768; s += v * v; } db.push(10 * Math.log10(s / 160 + 1e-12)); }
const so = [...db].sort((a, b) => a - b), pq = q => so[Math.floor(q * (so.length - 1))];
const TS = pq(0.05) + 0.3 * (pq(0.95) - pq(0.05)), TM = pq(0.05) + 0.5 * (pq(0.95) - pq(0.05));
const vS = t => (db[Math.floor(t * 100)] ?? -99) > TS, vM = t => (db[Math.floor(t * 100)] ?? -99) > TM;
// Việt 2026-11-11: "cắt khi nói hết câu, hạn chế khoảng lặng" → plan.cut nới ngưỡng: trong câu chỉ cắt chỗ ngừng dài
const T04CUT = { asr: 0.35, sil: 0.20, inner: 0.22, silMain: 0.28 };   // Việt's own T04: word-level, ~1 % silence
const CUT = Object.assign({ ...T04CUT }, PLAN.cut || {});
// Việt 2026-11-11 (sau bản P7): "CẮT NHIỀU QUÁ … BỊ KHỰNG … để một chút hoặc ậm ừ một chút cũng được, quan trọng phải tự nhiên,
// nhiều khi có vết cắt chưa đến một giây" → plan.cut.natural: only cut dropped content + really long pauses (trimmed, not removed),
// keep fillers inside a sentence, never leave a piece shorter than minPiece, softer lead/tail
const NAT = CUT.natural ? Object.assign({ pause: 0.7, keep: 0.3, minPiece: 1.2, lead: 0.06, tail: 0.12, filler: 1.2 }, CUT.natural) : null;
const LEAD = NAT ? NAT.lead : 0.04, TAIL = NAT ? NAT.tail : (PLAN.tail ?? 0.07), GAP_ASR = CUT.asr, GAP_SIL = CUT.sil, INNER_SIL = CUT.inner;
function refineStart(w) { const prev = WORDS[w.g - 1]; const lo = Math.max(w.s - 0.10, prev ? Math.min(prev.e, w.s) : 0); for (let t = lo; t <= w.e; t += 0.01) if (vS(t)) return Math.max(t - LEAD, lo); return w.s; }
// Whisper word ends are start + 0.08 s (DTW) → look up to the next word's start for the real end of the voice, or the word gets clipped
function refineEnd(w) { const nx = WORDS[w.g + 1]; const hi = PLAN.words ? (nx ? Math.min(Math.max(nx.s, w.e), w.e + 0.8) : w.e + 0.4) : Math.min(w.e + 0.12, nx ? Math.max(nx.s, w.e) : 1e9); for (let t = hi; t >= w.s; t -= 0.01) if (vS(t)) return Math.min(t + TAIL, hi); return w.e; }
function silentRun(a, b, v = vS) { let run = 0, best = 0, bs = 0, st = 0; for (let t = a; t <= b; t += 0.01) { if (!v(t)) { if (!run) st = t; run += 0.01; if (run > best) { best = run; bs = st; } } else run = 0; } return { len: best, s: bs, e: bs + best }; }
const splitByGapT = (p, w, c) => w.s - p.e >= c.asr || silentRun(p.e - 0.08, w.s + 0.08).len >= c.sil || silentRun(p.e - 0.05, w.s + 0.05, vM).len >= c.silMain;
const splitByGap = (p, w) => splitByGapT(p, w, CUT);
// under a B-roll the A-roll picture is hidden → cut audio as tight as T04 (plan.tightUnderBroll, default on when plan.cut.sentence);
// every B-roll edge gets a seam (piece boundary, no time removed) so the B-roll starts/ends exactly on its from/to word
const BRW = PHASE < 3 ? [] : (PLAN.broll || []).map(b => ({ f: word(...b.from).g, t: word(...b.to).g }));
const TIGHT = NAT ? false : (PLAN.tightUnderBroll ?? !!(PLAN.cut && PLAN.cut.sentence));
const inBRW = g => BRW.some(r => g >= r.f && g <= r.t);
const seamAt = (p, w) => BRW.some(r => w.g === r.f || p.g === r.t);
const seamTime = (p, w) => (p.e <= w.s ? (p.e + w.s) / 2 : w.s);
// sentence-aware (plan.cut.sentence): cut freely at sentence ends, at clause starters with a real pause, else only long pauses
const STARTERS = new Set(['thì', 'nhưng', 'tại', 'vì', 'nên', 'và', 'khi', 'cũng', 'còn', 'để', 'mà', 'nghĩa', 'chứ', 'bởi', 'hoặc', 'rồi']);
const pauseLen = (p, w) => Math.max(w.s - p.e, silentRun(p.e - 0.08, w.s + 0.08).len, silentRun(p.e - 0.05, w.s + 0.05, vM).len);
function splitBetween(p, w) {
  if (!CUT.sentence) return splitByGap(p, w);
  const g = pauseLen(p, w), a = p.t.toLowerCase(), b = w.t.toLowerCase();
  if (p.c !== w.c) return g >= CUT.sentence.end;                                  // Whisper sentence boundary
  if (STARTERS.has(b) && !STARTERS.has(a)) return g >= CUT.sentence.clause;        // new clause
  return g >= CUT.sentence.inside;                                                // inside a clause: only a long pause
}
function splitInner(pc, thr = INNER_SIL) {
  const r = silentRun(pc.a + 0.08, pc.b - 0.08); if (r.len < thr) return [pc];
  const L = { ...pc, b: r.s + TAIL, words: pc.words.filter(w => (w.s + w.e) / 2 < r.s) }, R = { ...pc, a: r.e - LEAD, words: pc.words.filter(w => (w.s + w.e) / 2 >= r.s) };
  return [L, R].filter(x => x.words.length).flatMap(x => splitInner(x, thr));
}
// natural mode: a silence the word timings missed is only trimmed when it is really long, and keeps NAT.keep of it
function splitInnerNat(pc, N = NAT, v = vS, hid = false) {
  const r = silentRun(pc.a + 0.15, pc.b - 0.15, v); if (r.len < N.pause) return [pc];
  const L = { ...pc, b: r.s + N.keep / 2, words: pc.words.filter(w => (w.s + w.e) / 2 < r.s) }, R = { ...pc, a: r.e - N.keep / 2, trim: true, hid, seam: false, words: pc.words.filter(w => (w.s + w.e) / 2 >= r.s) };
  if (!L.words.length || !R.words.length) return [pc];
  return [L, R].flatMap(x => splitInnerNat(x, N, v, hid));
}
// Việt 2026-11-13 (anh Tiến nói chậm): "cắt bớt đoạn im lặng, đoạn chết và che bằng b roll … chỉ cần không cắt giữa câu lúc anh tiến
// hoặc người phỏng vấn nói, đúng lúc waveform ở mức thấp nhất" → plan.cut.natural.broll: dead air (silence + soft ờ/breath, energy below
// quietQ) is trimmed ONLY where a B-roll hides the picture (inside a B-roll or exactly at its edge); visible A-roll keeps its rhythm
const NB = NAT && NAT.broll ? Object.assign({ pause: 0.25, keep: 0.15, minPiece: 0.3, quietQ: 0.4 }, NAT.broll) : null;
const TQ = NB ? pq(0.05) + NB.quietQ * (pq(0.95) - pq(0.05)) : TS, vQ = t => (db[Math.floor(t * 100)] ?? -99) > TQ;

// ---------------- the edit (plan.sections, program order) ----------------
const S = PLAN.sections;
const pieces = [];
for (const sec of S) {
  const kept = [...new Set(sec.keep.flatMap(([n, ph]) => pick(n, ph)))].sort((a, b) => a.g - b.g);
  const runs = []; let cur = { w: [] };
  if (NAT) {
    const N = Object.assign({}, NAT, sec.natural || {});   // per-section override (hook: siết hơn)
    // only skipped fillers between two kept words (à, ờ, dạ…) + a short gap → keep them, no cut ("ậm ừ một chút cũng được");
    // skipped words squeezed into < 0.3 s (Whisper duplicates at a segment edge) never cause a micro-cut either
    const fillerGap = (p, w) => w.g > p.g + 1 && (w.s - p.e < 0.3 || (w.s - p.e < N.filler && WORDS.slice(p.g + 1, w.g).every(x => FILLER.has(x.t.toLowerCase()))));
    for (const w of kept) { const p = cur.w.at(-1);
      if (p) { const adj = w.g === p.g + 1 || fillerGap(p, w);
        const hid = !!NB && sec.kind === 'a' && ((inBRW(p.g) && inBRW(w.g)) || seamAt(p, w)), T = hid ? NB : N;      // cut hidden by a B-roll?
        const r = adj ? silentRun(p.e - 0.05, w.s + 0.05, hid ? vQ : vS) : null;
        if (!adj) { runs.push(cur); cur = { w: [] }; }                                                                    // dropped content
        else if (r.len >= T.pause) { cur.sb = r.s + T.keep / 2; runs.push(cur); cur = { w: [], sa: r.e - T.keep / 2, trim: true, hid }; } // pause → trimmed inside the quiet run
        else if (seamAt(p, w)) { const t = seamTime(p, w); cur.sb = t; runs.push(cur); cur = { w: [], sa: t, seam: true }; } }
      cur.w.push(w); }
    if (cur.w.length) runs.push(cur);
  } else {
  for (const w of kept) { const p = cur.w.at(-1);
    if (p) { const tight = TIGHT && ((inBRW(p.g) && inBRW(w.g)) || sec.kind === 'q');   // question audio sits under its card → T04-tight too
      if (w.g !== p.g + 1 || (tight ? splitByGapT(p, w, T04CUT) : splitBetween(p, w))) { runs.push(cur); cur = { w: [] }; }
      else if (seamAt(p, w)) { const t = seamTime(p, w); cur.sb = t; runs.push(cur); cur = { w: [], sa: t }; } }
    cur.w.push(w); }
  if (cur.w.length) runs.push(cur);
  }
  const underB = pc => !!NB && sec.kind === 'a' && pc.words.every(w => inBRW(w.g));
  let ps = runs.map(r => ({ sec, words: r.w, a: r.sa ?? refineStart(r.w[0]), b: r.sb ?? refineEnd(r.w.at(-1)), trim: r.trim, hid: r.hid, seam: r.seam }))
    .flatMap(pc => NAT ? (underB(pc) ? splitInnerNat(pc, NB, vQ, true) : splitInnerNat(pc, Object.assign({}, NAT, sec.natural || {}))) : splitInner(pc, TIGHT && (sec.kind === 'q' || pc.words.every(w => inBRW(w.g))) ? T04CUT.inner : INNER_SIL));
  if (NAT) { // a piece shorter than minPiece behind a trimmed pause → give the pause back (merge) instead of a sub-second jump
    for (let i = 1; i < ps.length; i++) { const q = ps[i], p = ps[i - 1];
      const mp = q.hid ? NB.minPiece : ((sec.natural && sec.natural.minPiece) || NAT.minPiece);
      const edge = BRW.some(r => r.f === q.words[0].g || r.t === p.words.at(-1).g);   // never merge across a B-roll edge
      if (q.trim && !edge && ((q.b - q.a) / SP < mp || (p.b - p.a) / SP < mp)) { p.b = q.b; p.words = [...p.words, ...q.words]; ps.splice(i, 1); i--; } } }
  if (sec.end) while (ps.length > 1 && (ps.at(-1).b - ps.at(-1).a) / SP < 3.0 && ps.at(-1).a - ps.at(-2).b < 0.6 && !BRW.some(r => r.t === ps.at(-2).words.at(-1).g)) { const l = ps.pop(); const p = ps.at(-1); p.b = l.b; p.words = [...p.words, ...l.words]; }
  pieces.push(...ps);
}
let P = 0; for (const p of pieces) { p.P = P; p.len = (p.b - p.a) / SP; P += p.len; }
const TOTAL = P;
const secPieces = id => pieces.filter(p => p.sec.id === id), span = ps => ({ s: ps[0].P, e: ps.at(-1).P + ps.at(-1).len });
const pieceOfWord = w => { const p = pieces.find(p => p.words.includes(w)); if (!p) throw new Error(`từ "${w.t}" (#${w.c}) không nằm trong bản dựng`); return p; };
const hasSec = k => S.some(s => s.kind === k);
if (!hasSec('hook') || !hasSec('intro') || !S.some(s => s.kind === 'q')) console.log('! plan thiếu hook / intro / câu hỏi (q)');

// ---------------- B-roll (phase ≥ 3) ----------------
const BR = PHASE < 3 ? [] : (PLAN.broll || []).map(b => { const i = pieces.indexOf(pieceOfWord(word(...b.from))), j = pieces.indexOf(pieceOfWord(word(...b.to)));
  if (pieces[i].sec.kind !== 'a' || pieces[j].sec !== pieces[i].sec) throw new Error('B-roll phải nằm trong 1 câu trả lời: ' + b.file);
  return { ...b, i, j, bin: binByName(b.file) }; }).sort((x, y) => x.i - y.i);
for (let k = 0; k < BR.length; k++) { const b = BR[k], nb = BR[k + 1]; const lastOfSec = pieces.lastIndexOf(pieces.filter(p => p.sec === pieces[b.i].sec).at(-1));
  const stop = nb && pieces[nb.i].sec === pieces[b.i].sec ? nb.i - 1 : lastOfSec; let gap = 0; for (let x = b.j + 1; x <= stop; x++) gap += pieces[x].len; if (gap > 0 && gap < 0.8) b.j = stop; }
for (let k = 0; k + 1 < BR.length; k++) if (BR[k].j >= BR[k + 1].i) throw new Error(`B-roll chồng nhau: ${BR[k].file} / ${BR[k + 1].file}`);
for (const b of BR) { b.s = pieces[b.i].P; b.e = pieces[b.j].P + pieces[b.j].len; if (b.e - b.s < 1.8 || b.e - b.s > 7.6) console.log(`! B-roll ${b.file} dài ${(b.e - b.s).toFixed(2)} s (chuẩn 2–7 s)`); }

// ---------------- framing ----------------
const FACE = PLAN.face || { x: 0.5, y: 0.33 };
// handheld / panning A-roll: per-piece face from faces.json (tools\faces.ps1). 2 faces → plan.faceSide ('right' = interviewee) ; 1 face → it.
const FT = PLAN.faceTrack ? read(PLAN.faceTrack) : null;
function faceAt(a, b) {
  if (!FT) return FACE; const xs = [], ys = [];
  const side = fc => !PLAN.faceSide || (PLAN.faceSide === 'left' ? fc.x + fc.w / 2 < 0.5 : fc.x + fc.w / 2 >= 0.5);   // a lone face on the wrong side = the interviewer
  for (const f0 of FT) { const f = { ...f0, faces: f0.faces.filter(side) }; if (f.t < a - 0.01 || f.t > b + 0.01 || !f.faces.length) continue; const pickF = f.faces.length > 1 ? f.faces.reduce((p, q) => ((PLAN.faceSide || 'right') === 'right' ? (q.x > p.x ? q : p) : (q.x < p.x ? q : p))) : f.faces[0];
    xs.push(pickF.x + pickF.w / 2); ys.push(pickF.y + pickF.h / 2); }
  if (!xs.length) { const near = FT.reduce((p, q) => (Math.abs(q.t - (a + b) / 2) < Math.abs(p.t - (a + b) / 2) && q.faces.length ? q : p)); if (!near.faces.length) return FACE; const f0 = near.faces.reduce((p, q) => (q.x > p.x ? q : p)); return { x: f0.x + f0.w / 2, y: f0.y + f0.h / 2 }; }
  const med = a2 => a2.sort((p, q) => p - q)[a2.length >> 1]; return { x: med(xs), y: med(ys) };
}
const clampP = (v, s) => Math.max(-(s - 1), Math.min(s - 1, v));   // never uncover the canvas (no black)
// face near the frame edge (handheld camera still panning): zoom in a little more (≤ 1.3×) so the face sits ≤ 66 % across, never black
const edgeZoom = (s0, f) => { const d = Math.max(f, 1 - f); return d <= 0.5 ? s0 : Math.min(s0 * 1.3, Math.max(s0, 0.34 / (1 - d))); };
const frameOf = (kind, F = FACE) => { if (kind === 'wide') return { s: 1.103, x: 0, y: 0 }; const s0 = kind === 'close' ? 1.94 : 1.5, s = +edgeZoom(s0, F.x).toFixed(3); return { s, x: +clampP(-(F.x - 0.5) * 2 * s, s).toFixed(3), y: +clampP(0.35 - (0.5 - F.y) * 2 * s, s).toFixed(3) }; };
const inBR = k => BR.find(b => k >= b.i && k <= b.j);
const mainItems = [];
pieces.forEach((p, k) => {
  const b = inBR(k); if (b) { if (k === b.i) mainItems.push({ kind: 'broll', s: b.s, e: b.e, b }); return; }
  let fr = p.sec.kind === 'hook' || p.sec.kind === 'intro' ? 'close' : 'wide';
  if (p.sec.kind === 'a') { const first = pieces.findIndex(x => x.sec === p.sec); let acc = 0; for (let x = first; x < k; x++) acc += pieces[x].len;
    if (p.sec.midFirst && acc < 2.5 && !BR.some(bb => bb.i <= k && bb.i >= first)) fr = 'mid'; if (p.sec.midCaps && p.words.some(w => p.sec.midCaps.includes(w.c))) fr = 'mid'; }
  mainItems.push({ kind: 'aroll', s: p.P, e: p.P + p.len, src: p.a, frame: fr, p, hookLast: PHASE >= 5 && p.sec.kind === 'hook' && pieces[k + 1]?.sec.kind !== 'hook' });
});
if (PHASE >= 7) mainItems.filter(x => x.kind === 'aroll').at(-1).last = true;

// ---------------- subtitles (phase ≥ 4): answers only, ≤ 32 chars, phrase breaks ----------------
const WFIX = Object.assign({ ra: 'ra', cho: 'cho', sai: 'sai', chi: 'chi', hông: 'không', level: 'Level', matrix: 'MagentX' }, PLAN.wfix || {});
const STRONG = new Set(['thì', 'nên', 'mà', 'và', 'để', 'vì', 'tại', 'nhưng', 'đối', 'thay', 'trước', 'xưa', 'những', 'như']);
const WEAK = new Set(['của', 'về', 'với', 'cho', 'là', 'trong', 'vào', 'được', 'có', 'sẽ', 'đã', 'đang', 'cái', 'một', 'nó', 'mình', 'hay', 'rất']);
const prog = (p, t) => Math.min(Math.max(p.P + (t - p.a) / SP, p.P), p.P + p.len);
const subs = [];
if (PHASE >= 4) for (const sec of S.filter(x => x.kind === 'a')) {
  const tx = u => u.map(t => t.text).join(' ');
  // pieces that follow each other in the source (seams under B-roll, trimmed pauses) read as ONE phrase → subtitle lines may
  // run across those cuts (never break "thị / trường" just because a B-roll starts there)
  const groups = []; for (const p of secPieces(sec.id)) { const g = groups.at(-1); if (g && p.a - g.at(-1).b < 1.0) g.push(p); else groups.push([p]); }
  let units = groups.map(G => { const toks = G.flatMap((p, pk) => p.words.map((w, k) => ({ text: WFIX[w.t.toLowerCase()] ?? w.t, s: k ? prog(p, w.s) : p.P, e: prog(p, w.e), ws: w.s, we: w.e, g: w.g, c: w.c, ss: !!w.ss, pk })));
    for (const [from, to] of Object.entries(PLAN.phraseFix || { 'một 2 BA': '1, 2, 3' })) { const F = from.split(' ');
      const T = to.split(' ');   // same word count → fix word by word (keeps line-break logic per word); else merge into one token
      for (let i = 0; i + F.length <= toks.length; i++) if (F.every((f, k) => toks[i + k].text === f)) { if (T.length <= F.length && T.length > 0) { T.forEach((x, k) => { toks[i + k].text = x; }); const last = toks[i + F.length - 1]; if (T.length < F.length) { toks[i + T.length - 1].e = last.e; toks[i + T.length - 1].we = last.we; toks.splice(i + T.length, F.length - T.length); } continue; } toks[i].text = to; toks[i].e = toks[i + F.length - 1].e; toks[i].we = toks[i + F.length - 1].we; toks.splice(i + 1, F.length - 1); } }
    return toks; });
  const COMP = new Set(['thị trường', 'thương hiệu', 'khoá học', 'khóa học', 'học viên', 'vấn đề', 'kỳ vọng', 'ban đầu', 'mức độ', 'xuất hiện', 'tìm hiểu', 'hướng dẫn',
    'áp dụng', 'ứng dụng', 'brand name', 'trực tiếp', 'sản phẩm', 'mục tiêu', 'vai trò', 'khác nhau', 'mọi người', 'tất cả', 'hiện tại', 'thật ra', 'con số', 'rào cản',
    'lớn nhất', 'thú vị', 'chia nhỏ', 'làm được', 'không được', 'chịu khó', 'có tâm', 'tận tâm', 'lớp học', 'đi học', 'nhiều người', 'ai hết', 'hầu như', 'tiếp xúc',
    'nếu như', 'thông qua', 'cho mình', 'của mình', 'như mà', 'như là', 'khi mà', 'bên đây', 'ở đây', 'vượt xa',
    'phát triển', 'trào lưu', 'doanh nghiệp', 'nhân sự', 'sáng tạo', 'giai đoạn', 'kinh doanh', 'chủ yếu', 'tư duy', 'thời trang', 'chi phí', 'cơ hội',
    'thách thức', 'lĩnh vực', 'công cụ', 'tương lai', 'nói riêng', 'nói chung', 'hôm nay', 'sắp xếp', 'đội ngũ', 'lớn lao', 'yếu kém', 'việt nam',
    'hàng chục', 'hàng trăm', 'chục năm', 'trăm năm', 'liên tục', 'thực hành', 'bây giờ', 'tham gia', 'so với', 'cách ứng', 'nhanh chóng', 'phù hợp',
    'thay đổi', 'nhiều nhất', 'tận dụng', 'sử dụng', 'tiếp theo', 'giải quyết', 'bài toán', 'nội dung', 'sản xuất', 'hi vọng', 'hy vọng', 'cảm thấy',
    'quan trọng', 'đăng ký', 'học viên', 'giảng viên', 'mỗi ngày', 'hiệu quả', 'thời gian', 'chất lượng', 'thực tế', 'trải nghiệm', 'cũng như', 'có thể',
    'không phải', 'thử nhiều', 'nhiều cái', 'nhanh hơn', 'thấp hơn', ...(PLAN.compounds || [])]);
  const DET = new Set(['một', 'những', 'các', 'mỗi', 'cái']), LEADC = new Set(['nhưng', 'và', 'vì', 'nên', 'để', 'tại', 'nếu', 'thông', 'cho', 'của', 'về', 'với', 'trong', 'vào', 'rất']);
  // pause weight: real silence in the audio (Whisper word gaps are not pauses), a dropped stretch of speech = a strong break
  const pauseW = (a, b) => (b.pk !== a.pk && b.g !== a.g + 1 ? 0.6 : Math.min(0.6, silentRun(a.we - 0.03, b.ws + 0.03).len));
  const split = u => { if (tx(u).length <= 32 || u.length < 2) return [u]; let best = -1e9, bi = -1;
    for (let i = 1; i < u.length; i++) { const L = tx(u.slice(0, i)).length, R = tx(u.slice(i)).length; if (L < 8 || R < 6) continue; const w = u[i].text.toLowerCase(), pv = u[i - 1].text.toLowerCase();
      const sc = 2 * pauseW(u[i - 1], u[i]) + (u[i].c !== u[i - 1].c || u[i].ss ? 0.8 : 0) + (STRONG.has(w) ? 0.5 : WEAK.has(w) ? 0.3 : 0) - Math.abs(L - R) / 80 - (Math.max(L, R) > 32 ? 1 : 0)
        - (COMP.has(pv + ' ' + w) ? 1 : 0) - (DET.has(pv) ? 1 : 0) - (LEADC.has(pv) ? 0.5 : 0) - (L < 12 ? 0.15 : 0) - (R < 12 ? 0.15 : 0); if (sc > best) { best = sc; bi = i; } }
    return bi < 0 ? [u] : [...split(u.slice(0, bi)), ...split(u.slice(bi))]; };
  units = units.flatMap(split);
  const lines = [];
  for (const u of units) { const cur = lines.at(-1);
    if (cur) { const L = tx(cur).length, U = tx(u).length, g = u[0].ws - cur.at(-1).we; if ((L + 1 + U <= 28 && g < 0.8) || ((L < 9 || U < 9) && L + 1 + U <= 32 && g < 1.6)) { cur.push(...u); continue; } }
    lines.push(u.slice()); }
  for (let i = 0; i + 1 < lines.length; i++) if (tx(lines[i]).length < 9 && tx(lines[i]).length + 1 + tx(lines[i + 1]).length <= 32) { lines[i + 1] = [...lines[i], ...lines[i + 1]]; lines.splice(i, 1); i--; }
  // tidy line edges: a line never ends on một/cái/những…, a preposition, or the first word of the next sentence; never splits a compound
  const badEnd = (l, nx) => { const a = l.at(-1), t = a.text.toLowerCase(); return DET.has(t) || LEADC.has(t) || (nx && nx[0].c === a.c && COMP.has(t + ' ' + nx[0].text.toLowerCase())) || (l.length > 1 && (a.c !== l.at(-2).c || a.ss)); };
  for (let pass = 0; pass < 3; pass++) for (let i = 0; i + 1 < lines.length; i++) { const l = lines[i], nx = lines[i + 1];
    if (l.length > 1 && badEnd(l, nx) && l.at(-1).pk !== undefined && tx(nx).length + 1 + l.at(-1).text.length <= 36 && nx[0].ws - l.at(-1).we < 1.6) nx.unshift(l.pop()); }
  lines.forEach((l, i) => { const nx = lines[i + 1]; let e = nx && nx[0].s - l.at(-1).e < 0.6 ? nx[0].s : l.at(-1).e + 0.2; const s = l[0].s; if (e - s < 0.5) e = nx ? Math.min(nx[0].s, s + 0.5) : s + 0.5;
    subs.push({ text: tx(l), s, e: Math.min(e, span(secPieces(sec.id)).e) }); });
}
for (let i = 0; i + 1 < subs.length; i++) subs[i].e = Math.min(subs[i].e, subs[i + 1].s);
const cards = PHASE < 4 ? [] : S.filter(x => x.kind === 'q').map(sec => ({ text: sec.card, yellow: !!sec.yellow, ...span(secPieces(sec.id)) }));
const nameCard = hasSec('intro') ? span(secPieces(S.find(s => s.kind === 'intro').id)) : null, HOOK_END = hasSec('hook') ? span(secPieces(S.find(s => s.kind === 'hook').id)).e : 0;

// ---------------- assemble ----------------
const D = clone(T4); D.id = newId(); D.name = ''; for (const k of Object.keys(D.materials)) if (Array.isArray(D.materials[k])) D.materials[k] = []; D.keyframe_graph_list = [];
const add = c => { for (const x of c.mats) (D.materials[x.k] ||= []).push(x.m); return c.seg; };
const setT = (seg, s, e, src) => { seg.target_timerange = { start: us(s), duration: us(e) - us(s) }; if (src !== undefined && seg.source_timerange) seg.source_timerange = { start: us(src), duration: Math.round((us(e) - us(s)) * (seg.speed || 1)) }; return seg; };
const lastMainAnim = T4.tracks[PI.arollWide[0]].segments.at(-1).extra_material_refs.find(id => ix4[id]?.k === 'material_animations');
const FADE = lastMainAnim ? clone(ix4[lastMainAnim].m.animations) : [];
function arollSeg(it) {
  const c = cloneSeg(it.hookLast ? PROTO.arollHook.seg : PROTO.arollWide.seg); const v = c.main;
  Object.assign(v, { path: AROLL_BIN.file_Path, material_name: AROLL_BIN.extra_info, width: AROLL_BIN.width, height: AROLL_BIN.height, duration: AROLL_BIN.duration, local_material_id: AROLL_BIN.id, has_sound_separated: true });
  const s = c.seg; s.speed = SP; const sp = c.mat('speeds'); if (sp) sp.speed = SP;
  const f = frameOf(it.frame, faceAt(it.p.a, it.p.b)); s.clip.scale = { x: f.s, y: f.s }; s.clip.transform = { x: f.x, y: f.y }; s.clip.rotation = 0; s.common_keyframes = [];
  if (!it.hookLast) { const tr = c.mats.filter(x => x.k === 'transitions'); s.extra_material_refs = s.extra_material_refs.filter(id => !tr.some(x => x.m.id === id)); c.mats = c.mats.filter(x => x.k !== 'transitions'); }
  const am = c.mat('material_animations'); if (am) am.animations = it.last ? FADE.map(a => { const d = Math.min(a.duration, us(it.e - it.s) - 300000); return { ...a, duration: d, start: us(it.e - it.s) - d }; }) : [];
  setT(s, it.s, it.e, it.src); return add(c);
}
function brollSeg(it) {
  const c = cloneSeg(PROTO.broll.seg); const v = c.main, b = it.b.bin;
  Object.assign(v, { path: b.file_Path, material_name: b.extra_info, width: b.width, height: b.height, duration: b.duration, local_material_id: b.id });
  const s = c.seg; s.speed = 1; s.volume = 0; const sc = b.width > b.height ? 3.15 : 1; s.clip.scale = { x: sc, y: sc }; s.clip.transform = { x: 0, y: 0 }; s.common_keyframes = [];
  const len = it.e - it.s, src = Math.max(0, Math.min(it.b.at, b.duration / 1e6 - len - 0.1)); it.b.src = src; setT(s, it.s, it.e, src); return add(c);
}
const T = {};   // template track index → segments
const put = (proto, seg) => { (T[PROTO[proto].track] ||= []).push(seg); };
mainItems.forEach(it => put('arollWide', it.kind === 'aroll' ? arollSeg(it) : brollSeg(it)));
pieces.forEach(p => { const c = cloneSeg(PROTO.audio.seg); Object.assign(c.main, { path: AROLL_BIN.file_Path, name: AROLL_BIN.extra_info.replace(/\.[^.]+$/, ''), duration: AROLL_BIN.duration, local_material_id: AROLL_BIN.id }); const s = c.seg; s.speed = SP; const sp = c.mat('speeds'); if (sp) sp.speed = SP; setT(s, p.P, p.P + p.len, p.a); put('audio', add(c)); });
function textSeg(proto, text, s, e, color) {
  const c = cloneSeg(PROTO[proto].seg); const tm = c.main; const cj = JSON.parse(tm.content); const st = cj.styles[0]; const old = cj.text;
  cj.text = text; st.range = [0, [...text].length]; if (color) st.fill.content.solid.color = color; cj.styles = [st]; tm.content = JSON.stringify(cj);
  for (const k of Object.keys(tm)) if (typeof tm[k] === 'string' && tm[k] === old) tm[k] = text;
  if (tm.words) tm.words = { start_time: [], end_time: [], text: [] };
  setT(c.seg, s, e); return add(c);
}
const seg = (proto, s, e) => { const c = cloneSeg(PROTO[proto].seg); setT(c.seg, s, e, c.seg.source_timerange ? (c.seg.source_timerange.start / 1e6) : undefined); return add(c); };
const YEL = [0.95686274766922, 0.7803921699523926, 0.05882352963089943], WHI = [1, 1, 1];
if (PHASE >= 4) {
  subs.forEach(x => put('sub', textSeg('sub', x.text, x.s, x.e)));
  const qSegs = cards.map(c => textSeg('q', c.text, c.s, c.e, c.yellow ? YEL : WHI)); qSegs.forEach(q => put('q', q));
  cards.forEach((c, i) => { const k = cloneSeg(PROTO.bar.seg); setT(k.seg, c.s, c.e); const L = Math.max(...c.text.split('\n').map(l => [...l].length)); k.seg.clip.transform = { x: +(0.0232 * L).toFixed(3), y: qSegs[i].clip.transform.y }; put('bar', add(k)); });
  if (nameCard && PLAN.person) {
    const k = cloneSeg(PROTO.bar.seg); setT(k.seg, nameCard.s, nameCard.e); put('bar', add(k));
    put('name', textSeg('name', PLAN.person.name, nameCard.s, nameCard.e));
    const role = textSeg('role', PLAN.person.role, nameCard.s + 0.33, nameCard.e, YEL); const oldRole = JSON.parse(ix4[PROTO.role.seg.material_id].m.content).text;
    role.clip.transform.x = +(role.clip.transform.x + ([...PLAN.person.role].length - [...oldRole].length) * 0.024).toFixed(3); put('role', role);
  }
}
if (PHASE >= 5 && HOOK_END > 0) {
  for (const k of ['adjHook', 'filHook', 'vigSplitHook', 'vigCircle']) put(k, seg(k, 0, HOOK_END));
  put('blur', seg('blur', 0, Math.min(4.57, HOOK_END))); put('title', seg('title', 0, Math.min(2.17, HOOK_END))); put('logo', seg('logo', 0.3, Math.min(2.17, HOOK_END)));
  for (const k of ['adjBody', 'filBody', 'vigBody']) put(k, seg(k, HOOK_END, TOTAL));
}
if (PHASE >= 6) { const c = cloneSeg(PROTO.music.seg); setT(c.seg, 0, TOTAL, PROTO.music.seg.source_timerange.start / 1e6); put('music', add(c)); }
if (PHASE >= 7) put('outro', seg('outro', TOTAL - 3.83, TOTAL));
const byT = a => a.sort((x, y) => x.target_timerange.start - y.target_timerange.start);
const tracks = Object.keys(T).map(Number).sort((a, b) => a - b).map(i => ({ ...clone(T4.tracks[i]), id: newId(), segments: byT(T[i]) }));
tracks.forEach((t, k) => t.segments.forEach(s => { s.track_render_index = k; }));
D.tracks = tracks; D.duration = us(TOTAL); const nowS = Math.floor(Date.now() / 1000); D.create_time = nowS; D.update_time = nowS;
const allIds = new Set(Object.values(D.materials).filter(Array.isArray).flat().map(m => m.id)); let miss = 0;
for (const t of D.tracks) { for (const s of t.segments) for (const id of [s.material_id, ...(s.extra_material_refs || [])]) if (!allIds.has(id)) { miss++; console.log('MISSING', t.type, id); }
  for (let i = 0; i + 1 < t.segments.length; i++) { const a = t.segments[i].target_timerange, b = t.segments[i + 1].target_timerange; if (a.start + a.duration > b.start) throw new Error(`overlap on ${t.type} track @${b.start / 1e6}`); } }
for (const m of [...(D.materials.videos || []), ...(D.materials.audios || [])]) if (m.path && !/^##/.test(m.path) && !fs.existsSync(m.path)) console.log('! FILE MISSING', m.path);
if (miss) throw new Error(miss + ' missing materials');

// ---------------- staging (install with viet-typo-capcut\scripts\install_typo.ps1) ----------------
const NAME0 = `${PLAN.name} - P${PHASE} ${PHASE_NAME[PHASE]}`;
let NAME = NAME0; { const used = new Set(PJ.timelines.map(t => t.name)); let n = 2; while (used.has(NAME)) NAME = `${NAME0} (${n++})`; }
const tlDir = path.join(OUT, 'Timelines', D.id); fs.mkdirSync(tlDir, { recursive: true });
const js = JSON.stringify(D); for (const f of ['draft_content.json', 'draft_content.json.bak', 'template-2.tmp']) fs.writeFileSync(path.join(tlDir, f), js);
const TF = path.join(__dirname, '..', '..', 'viet-typo-capcut', 'templates', 'timeline_files'); const cpR = (s, d) => { if (fs.statSync(s).isDirectory()) { fs.mkdirSync(d, { recursive: true }); for (const x of fs.readdirSync(s)) cpR(path.join(s, x), path.join(d, x)); } else fs.copyFileSync(s, d); };
for (const e of fs.readdirSync(TF)) cpR(path.join(TF, e), path.join(tlDir, e));
const nowUs = Date.now() * 1000; const PJ2 = clone(PJ); PJ2.timelines.push({ create_time: nowUs, id: D.id, is_marked_delete: false, name: NAME, update_time: nowUs });
fs.writeFileSync(path.join(OUT, 'Timelines', 'project.json'), JSON.stringify(PJ2));
const LAY2 = clone(LAY); LAY2.dockItems[0].timelineIds.push(D.id); LAY2.dockItems[0].timelineNames.push(NAME); fs.writeFileSync(path.join(OUT, 'timeline_layout.json'), JSON.stringify(LAY2));
const countFiles = d => fs.readdirSync(d, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? countFiles(path.join(d, e.name)) : 1), 0);
const info = { project: path.resolve(PROJECT), timelineId: D.id, name: NAME, phase: PHASE, canvas: [1080, 1920], fps: FPS, sourceIndexHashes: { project_json: sha(path.join(PROJECT, 'Timelines', 'project.json')), timeline_layout_json: sha(path.join(PROJECT, 'timeline_layout.json')) },
  newDirs: [path.join('Timelines', D.id)], newFileCount: countFiles(tlDir), warnings: [], total: +TOTAL.toFixed(2), pieces: pieces.length, subs: subs.length, audioTrack: tracks.findIndex(t => t.segments.includes(T[PROTO.audio.track][0])),
  broll: BR.map(b => ({ file: b.bin.extra_info, path: b.bin.file_Path, prog: [+b.s.toFixed(2), +b.e.toFixed(2)], src: [+b.src.toFixed(2), +(b.src + b.e - b.s).toFixed(2)], why: b.why })) };
fs.writeFileSync(path.join(OUT, 'build_info.json'), JSON.stringify(info, null, 1));
const fmt = x => x.toFixed(2).padStart(6);
fs.writeFileSync(path.join(OUT, 'edit.txt'), [
  ...pieces.map(p => `${fmt(p.P)}–${fmt(p.P + p.len)} ${p.sec.id.padEnd(5)} ${(mainItems.find(m => m.p === p)?.frame || 'B-ROLL').padEnd(6)} src ${p.a.toFixed(2)}–${p.b.toFixed(2)}  ${p.words.map(w => w.t).join(' ')}`),
  '', ...cards.map(c => `CARD ${fmt(c.s)}–${fmt(c.e)} ${c.text.replace(/\n/g, ' / ')}`), '', ...BR.map(b => `BROLL ${fmt(b.s)}–${fmt(b.e)} ${b.file} @${b.src.toFixed(1)}  ${b.why || ''}`),
  '', ...subs.map(x => `SUB ${fmt(x.s)}–${fmt(x.e)} (${x.text.length}) ${x.text}`)].join('\n'));
console.log(`OK "${NAME}" ${TOTAL.toFixed(1)} s | pieces ${pieces.length} | B-roll ${BR.length} | subs ${subs.length} | cards ${cards.length} | audio track ${info.audioTrack}`);
for (const sec of S) { const sp = span(secPieces(sec.id)); console.log(`  ${sec.id.padEnd(5)} ${sec.kind.padEnd(5)} ${sp.s.toFixed(1)}–${sp.e.toFixed(1)} s (${(sp.e - sp.s).toFixed(1)}) ${secPieces(sec.id).length} mảnh${sec.card ? '  [' + sec.card.replace(/\n/g, ' ') + ']' : ''}`); }
