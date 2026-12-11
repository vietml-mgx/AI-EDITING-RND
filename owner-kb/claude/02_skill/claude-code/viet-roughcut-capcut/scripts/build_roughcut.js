// Build the ROUGH CUT timeline (new timeline in the same project) from analyze_cut.js output + a cut plan.
// Main track: the raw clip cut into kept pieces back-to-back (gap-free), punch-in wide/tight alternation;
// text track: the auto captions re-timed to the cut (so /viet-typo-capcut can run on the rough cut).
// Writes a STAGING folder only; install with ..\viet-typo-capcut\scripts\install_typo.ps1.
//   node build_roughcut.js --project "<dir>" --analysis cut_analysis.json --plan cutplan.json --out "<staging>"
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const A = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith('--')) { const k = process.argv[i].slice(2), v = process.argv[i + 1]; if (v === undefined || v.startsWith('--')) A[k] = true; else { A[k] = v; i++; } }
if (!A.project || !A.analysis || !A.plan || !A.out) { console.error('usage: --project <dir> --analysis cut_analysis.json --plan cutplan.json --out <staging>'); process.exit(2); }
const TYPO = path.resolve(__dirname, '..', '..', 'viet-typo-capcut');
const read = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^﻿/, ''));
const clone = o => JSON.parse(JSON.stringify(o));
const NFC = s => (s || '').normalize('NFC');
const sha = p => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex').toUpperCase();
const warn = []; const W_ = m => { warn.push(m); console.log('WARN ' + m); };
const an = read(A.analysis), plan = read(A.plan);
if (path.resolve(an.project) !== path.resolve(A.project)) throw new Error('analysis thuộc project khác: ' + an.project);
if (fs.existsSync(A.out) && fs.readdirSync(A.out).length) { console.error('staging dir not empty: ' + A.out); process.exit(2); }
const CFG = { TIGHT: plan.zoom?.tight ?? 1.18, FACE_SHIFT: plan.zoom?.faceShift ?? 0.2, HOOK: plan.zoom?.hook ?? 3.0, CTA: plan.zoom?.cta ?? 4.0, MIN_PIECE: 0.12 };
// ids
const UUID = /^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/;
const newId = () => { const h = crypto.randomBytes(16).toString('hex').toUpperCase(); return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16).toLowerCase()}-${h.slice(16, 20)}-${h.slice(20)}`; };
const KEEP_KEYS = new Set(['graphID', 'local_material_id', 'resource_id', 'effect_id', 'third_resource_id', 'category_id', 'music_id', 'origin_material_id', 'formula_id']);
const PH = /^0E685133-18CE-45ED-8CB8-2904A212EC80$/i;
function remap(o, map, key) {
  if (typeof o === 'string') { if (UUID.test(o) && !PH.test(o) && !KEEP_KEYS.has(key)) { if (!map.has(o)) map.set(o, newId()); return map.get(o); } return o; }
  if (Array.isArray(o)) return o.map(v => remap(v, map, key));
  if (o && typeof o === 'object') { const r = {}; for (const [k, v] of Object.entries(o)) r[k] = remap(v, map, k); return r; }
  return o;
}
// source timeline
const pjPath = path.join(A.project, 'Timelines', 'project.json'), tlPath = path.join(A.project, 'timeline_layout.json');
const PJ = read(pjPath), TLAY = read(tlPath);
const src = read(path.join(A.project, 'Timelines', an.timelineId, 'draft_content.json'));
const ix = {}; for (const [k, a] of Object.entries(src.materials)) if (Array.isArray(a)) for (const m of a) if (m?.id) ix[m.id] = { kind: k, m };
const FPS = src.fps; const fr = s => Math.round(s * FPS); const us = f => Math.round(f * 1e6 / FPS);
const segById = {}; for (const t of src.tracks) for (const s of t.segments) segById[s.id] = { s, t };
// keep ranges minus removals (timeline seconds of the source timeline)
const removes = (plan.remove || []).map(([a, b]) => [Math.min(a, b), Math.max(a, b)]);
const only = plan.keepOnly ? plan.keepOnly.map(([a, b]) => [Math.min(a, b), Math.max(a, b)]) : null;
function subtract(r, cuts) { let out = [r]; for (const [x, y] of cuts) { const nx = []; for (const [a, b] of out) { if (y <= a || x >= b) nx.push([a, b]); else { if (x > a) nx.push([a, x]); if (y < b) nx.push([y, b]); } } out = nx; } return out; }
function intersect(r, sel) { const out = []; for (const [x, y] of sel) { const a = Math.max(r[0], x), b = Math.min(r[1], y); if (b > a) out.push([a, b]); } return out; }
const pieces = [];
for (const c of an.clips) {
  const S = segById[c.segId]; if (!S) { W_('không thấy đoạn ' + c.segId); continue; }
  for (const k of c.keeps) {
    let parts = subtract([k.tl0, k.tl1], removes); if (only) parts = parts.flatMap(p => intersect(p, only));
    for (const [a, b] of parts) if (b - a >= CFG.MIN_PIECE) pieces.push({ clip: c, seg: S.s, track: S.t, tl0: a, tl1: b });
  }
}
pieces.sort((p, q) => p.tl0 - q.tl0);
if (!pieces.length) throw new Error('không còn đoạn nào sau khi cắt');
// program timeline (frame grid, gap-free)
let progF = 0;
for (const p of pieces) {
  const f0 = fr(p.tl0), f1 = Math.max(f0 + 2, fr(p.tl1)); p.durF = f1 - f0; p.progF = progF; progF += p.durF;
  p.src0 = Math.round((p.clip.srcStart + (f0 / FPS - p.clip.tStart) * p.clip.speed) * 1e6);
}
const total = progF / FPS;
// zoom plan
const tightR = plan.zoom?.tightRanges || null;
let alt = 0;
for (const p of pieces) {
  const t0 = p.progF / FPS, t1 = (p.progF + p.durF) / FPS;
  let tight;
  if (tightR) tight = tightR.some(([a, b]) => t0 < b && t1 > a);
  else if (plan.zoom?.mode === 'none') tight = false;
  else if (t0 < CFG.HOOK || t1 > total - CFG.CTA) tight = true;
  else { tight = alt % 2 === 1; alt++; }
  p.tight = tight;
}
// build segments
const mats = {}; const addMat = (k, m) => (mats[k] ||= []).push(m);
const mainSegs = [];
for (const p of pieces) {
  const ids = [p.seg.material_id, ...(p.seg.extra_material_refs || [])];
  const ms = ids.map(id => ix[id]).filter(Boolean).filter(x => x.kind !== 'transitions');
  const map = new Map(); const s = remap(clone(p.seg), map, ''); const cm = ms.map(x => ({ kind: x.kind, m: remap(clone(x.m), map, '') }));
  s.extra_material_refs = (s.extra_material_refs || []).filter(r => cm.some(x => x.m.id === r));
  if ((p.seg.common_keyframes || []).length) { if (!warn.some(w => w.startsWith('keyframe'))) W_('keyframe trên clip gốc đã bỏ (không còn khớp sau khi cắt)'); s.common_keyframes = []; }
  const tStart = us(p.progF), tDur = us(p.progF + p.durF) - tStart;     // difference of rounded edges -> no 1 µs overlaps
  s.source_timerange = { start: p.src0, duration: Math.round(tDur * (s.speed || 1)) };
  s.target_timerange = { start: tStart, duration: tDur };
  for (const x of cm) if (x.kind === 'videos' && x.m.has_sound_separated) { x.m.has_sound_separated = false; if (!warn.some(w => w.startsWith('âm'))) W_('âm thanh clip gốc đang "tách ra track riêng" → bản cắt thô dùng lại âm của chính clip (track âm tách riêng chưa hỗ trợ)'); }
  const b = p.seg.clip || { scale: { x: 1, y: 1 }, transform: { x: 0, y: 0 } };
  const f = p.tight ? CFG.TIGHT : 1;
  s.clip.scale = { x: +(b.scale.x * f).toFixed(4), y: +(b.scale.y * f).toFixed(4) };
  s.clip.transform = { x: b.transform.x, y: +(b.transform.y - CFG.FACE_SHIFT * (f - 1)).toFixed(4) };
  for (const x of cm) addMat(x.kind, x.m); mainSegs.push(s);
}
// captions re-timed onto the cut
const toProg = t => { const p = pieces.find(q => t >= q.tl0 - 1e-6 && t < q.tl1 + 1e-6); return p ? p.progF / FPS + (t - p.tl0) : null; };
const pwords = [];
for (const w of an.words || []) { const mid = (w.tl0 + w.tl1) / 2; const pm = toProg(mid); if (pm === null) continue; const a = toProg(Math.max(w.tl0, mid - 2)) ?? pm, b = toProg(w.tl1) ?? pm; pwords.push({ s: +Math.min(a, pm).toFixed(3), e: +Math.max(b, pm).toFixed(3), w: w.w, cue: w.cue }); }
let capTrack = null;
if (plan.captions !== false && an.cues?.length && pwords.length) {
  const tplSeg = segById[an.cues[0].segId];
  if (tplSeg) {
    const ids = [tplSeg.s.material_id, ...(tplSeg.s.extra_material_refs || [])]; const ms = ids.map(id => ix[id]).filter(Boolean);
    const groups = {}; for (const w of pwords) (groups[w.cue] ||= []).push(w);
    const cueList = Object.values(groups).map(g => ({ s: g[0].s, e: g[g.length - 1].e + 0.08, text: g.map(x => x.w).join(' ') })).sort((a, b) => a.s - b.s);
    const segs = [];
    cueList.forEach((c, i) => {
      const next = cueList[i + 1]; const e = Math.min(c.e, next ? next.s : total); const f0 = fr(c.s), f1 = Math.max(f0 + 3, fr(e));
      if (next && f1 > fr(next.s)) return;
      const map = new Map(); const s = remap(clone(tplSeg.s), map, ''); const cm = ms.map(x => ({ kind: x.kind, m: remap(clone(x.m), map, '') }));
      const tm = cm.find(x => x.kind === 'texts').m; const cj = JSON.parse(tm.content); cj.text = c.text; cj.styles = [{ ...cj.styles[0], range: [0, c.text.length] }]; tm.content = JSON.stringify(cj);
      if (tm.words) tm.words = { start_time: [], end_time: [], text: [] };
      s.target_timerange = { start: us(f0), duration: us(f1) - us(f0) }; s.common_keyframes = [];
      for (const x of cm) addMat(x.kind, x.m); segs.push(s);
    });
    capTrack = { ...clone(tplSeg.t), id: newId(), segments: segs };
  } else W_('không thấy đoạn caption mẫu');
}
// assemble
const NEW_TL = newId(); let NAME = plan.name || 'CẮT THÔ';
{ const used = new Set(PJ.timelines.filter(t => !t.is_marked_delete).map(t => t.name)); let n = 2; const b = NAME; while (used.has(NAME)) NAME = `${b} (${n++})`; }
const draft = clone(src);
for (const k of Object.keys(draft.materials)) if (Array.isArray(draft.materials[k])) draft.materials[k] = [];
if (draft.keyframes && typeof draft.keyframes === 'object') for (const k of Object.keys(draft.keyframes)) if (Array.isArray(draft.keyframes[k])) draft.keyframes[k] = [];
draft.relationships = []; if (Array.isArray(draft.group_container)) draft.group_container = [];
for (const [k, a] of Object.entries(mats)) draft.materials[k] = a;
const mainTrack = segById[pieces[0].seg.id].t;
draft.tracks = [{ ...clone(mainTrack), id: newId(), segments: mainSegs }, ...(capTrack ? [capTrack] : [])];
draft.id = NEW_TL; draft.duration = us(progF); const nowS = Math.floor(Date.now() / 1000); draft.create_time = nowS; draft.update_time = nowS;
fs.mkdirSync(A.out, { recursive: true });
const tlDir = path.join(A.out, 'Timelines', NEW_TL); fs.mkdirSync(tlDir, { recursive: true });
const js = JSON.stringify(draft); for (const f of ['draft_content.json', 'draft_content.json.bak', 'template-2.tmp']) fs.writeFileSync(path.join(tlDir, f), js);
const cpTree = (s, d) => { fs.mkdirSync(d, { recursive: true }); for (const e of fs.readdirSync(s, { withFileTypes: true })) { const a = path.join(s, e.name), b = path.join(d, e.name); if (e.isDirectory()) cpTree(a, b); else { fs.copyFileSync(a, b); fs.chmodSync(b, 0o666); } } };
cpTree(path.join(TYPO, 'templates', 'timeline_files'), tlDir);
const nowUs = Date.now() * 1000;
PJ.timelines.push({ create_time: nowUs, id: NEW_TL, is_marked_delete: false, name: NAME, update_time: nowUs });
fs.writeFileSync(path.join(A.out, 'Timelines', 'project.json'), JSON.stringify(PJ));
TLAY.dockItems[0].timelineIds.push(NEW_TL); TLAY.dockItems[0].timelineNames.push(NAME);
fs.writeFileSync(path.join(A.out, 'timeline_layout.json'), JSON.stringify(TLAY));
const countFiles = d => fs.readdirSync(d, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? countFiles(path.join(d, e.name)) : 1), 0);
const cuts = pieces.map(p => ({ tl0: +p.tl0.toFixed(3), tl1: +p.tl1.toFixed(3), prog0: +(p.progF / FPS).toFixed(3), prog1: +((p.progF + p.durF) / FPS).toFixed(3), tight: p.tight }));
fs.writeFileSync(path.join(A.out, 'cuts.json'), JSON.stringify(cuts, null, 1));
fs.writeFileSync(path.join(A.out, 'program_words.json'), JSON.stringify(pwords));
const info = { project: path.resolve(A.project), timelineId: NEW_TL, name: NAME, source: an.timelineName, kind: 'roughcut', canvas: [src.canvas_config.width, src.canvas_config.height], fps: FPS, cfg: CFG,
  sourceIndexHashes: { project_json: sha(pjPath), timeline_layout_json: sha(tlPath) }, newDirs: [path.join('Timelines', NEW_TL)], newFileCount: countFiles(tlDir), warnings: warn,
  stats: { source: an.stats.before, afterPauses: an.stats.afterPauses, program: +total.toFixed(2), pieces: pieces.length, removedRanges: removes.length, tight: pieces.filter(p => p.tight).length, captions: capTrack ? capTrack.segments.length : 0 } };
fs.writeFileSync(path.join(A.out, 'build_info.json'), JSON.stringify(info, null, 1));
console.log(`OK "${NAME}" ${NEW_TL}: ${an.stats.before}s → ${total.toFixed(2)}s, ${pieces.length} đoạn (${info.stats.tight} chặt), caption ${info.stats.captions}${warn.length ? ', ' + warn.length + ' cảnh báo' : ''}`);
