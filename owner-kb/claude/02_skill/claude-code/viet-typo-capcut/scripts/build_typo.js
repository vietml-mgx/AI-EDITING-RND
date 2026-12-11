// v2 — Build a NEW CapCut timeline: copy of the source timeline (footage + audio, auto captions removed) + Việt-style
// typography made by "dragging" his presets (built-in templates or My Preset library) onto the timing in plan.json.
// Writes only to a STAGING folder; install_typo.ps1 puts it into the project (additive, verified, rollback).
//
//   node build_typo.js --plan plan.json --project "<CapCut project dir>" --out "<staging dir>"
//        [--source auto|<timeline name>|<timeline id>] [--no-base] [--preset-lib "<JianyingPro Presets dir>"]
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { loadFont, vertical } = require('./fontmetrics');

// ---------------- config (calibrate PX_PER_UNIT / EM_* against CapCut screenshots) ----------------
const CFG = {
  PX_PER_UNIT: 6.4,      // px per CapCut text size unit in a 1920-wide canvas (estimated ±15%)
  EM_MAIN: 0.165, EM_SEC: 0.099, // target em as fraction of min(canvas W,H): 178 / 107 px on 1080x1920 (Việt 2026-11-09: chữ phụ ≈ 60 % chữ chính, trước đây quá bé)
  MIN_RATIO: 1.5,        // min main/secondary size ratio (secondary ≤ 67 % of main)
  MAIN_ITALIC: true,     // Việt's standard (HAO_AI_CAP_2, CLAUDE HỌC): main yellow word italic + bold, secondary upright (plan.mainItalic=false to turn off)
  LOWERCASE: true,       // Việt 2026-11-09: toàn bộ typo chữ thường cho mềm mại (plan.lowercase=false để tắt)
  SPEED_MAIN: 1.7, SPEED_SEC: 1.0, // compound speed for library presets (built-ins carry their own)
  MAX_W_MAIN: 0.85, MAX_W_SEC: 0.80,
  OVER_TOP: 0.20, KISS_BOTTOM: 0.05, INSET: 0.15,
  LETTER_SP: 0.05, BASELINE: 0.4435,
  // timing (Việt 2026-11-09: "chữ chưa kịp xuất hiện đã fade out"): a cluster stays until its LAST word has finished
  // entering (ENTER_S), has been fully readable for READ_S, and then fades (FADE_S) → MIN_HOLD = 0.6 + 0.9 + 0.42 ≈ 1.9 s
  FADE_S: 0.4167, ENTER_S: 0.6, READ_S: 0.9, MIN_HOLD: 1.92, MAX_HOLD: 3.2, LAST_HOLD: 2.2,
  COLOR_CHANCE: 1 / 3, COLOR_MIN: 0.4, COLOR_MAX: 1.0,
  SAFE_MARGIN_X: 60,
  PRESET_LIB: 'G:/Duc Viet/setup/Preset/JianyingPro Presets',
  PH_DEFAULT: '0E685133-18CE-45ED-8CB8-2904A212EC80',
};
// ---------------- args / io ----------------
const A = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith('--')) { const k = process.argv[i].slice(2); const v = process.argv[i + 1]; if (v === undefined || v.startsWith('--')) A[k] = true; else { A[k] = v; i++; } }
if (!A.plan || !A.project || !A.out) { console.error('usage: --plan plan.json --project <dir> --out <staging> [--source auto|name|id] [--no-base] [--preset-lib dir]'); process.exit(2); }
const SKILL = path.resolve(__dirname, '..'), TPL = A.templates || path.join(SKILL, 'templates'), LIB = A['preset-lib'] || CFG.PRESET_LIB;
const read = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const clone = o => JSON.parse(JSON.stringify(o));
const NFC = s => (s || '').normalize('NFC');
// lowercase everything except brand / acronym words listed in plan.keepCase (e.g. ["AI", "MagentX", "Seedance"])
let KEEPC_; const KEEPC = { get: w => (KEEPC_ ||= new Map((plan.keepCase || ['AI']).map(x => [x.toLocaleLowerCase('vi'), x]))).get(w) };
const LC = s => (CFG.LOWERCASE && plan.lowercase !== false ? s.toLocaleLowerCase('vi').split(' ').map(w => KEEPC.get(w) ?? w).join(' ') : s);
const sha = p => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex').toUpperCase();
const warn = []; const W_ = m => { warn.push(m); console.log('WARN ' + m); };
const plan = read(A.plan);
let seed = plan.seed ?? Date.now() % 100000; const SEED0 = seed;
const rnd = () => { seed = (seed * 16807 + 11) % 2147483647; return seed / 2147483647; };
const font = loadFont(A.font);
if (fs.existsSync(A.out) && fs.readdirSync(A.out).length) { console.error('staging dir not empty: ' + A.out); process.exit(2); }
fs.mkdirSync(A.out, { recursive: true });
const cp = (a, b) => { fs.mkdirSync(path.dirname(b), { recursive: true }); fs.copyFileSync(a, b); fs.chmodSync(b, 0o666); };
const indexOf = mats => { const o = {}; for (const [k, arr] of Object.entries(mats || {})) if (Array.isArray(arr)) for (const m of arr) if (m?.id) o[m.id] = { kind: k, m }; return o; };

// ---------------- ids ----------------
const UUID = /^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/;
const UUID_G = /[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}/g;
const PH_RE = /##_draftpath_placeholder_([0-9A-Fa-f-]{36})_##/g;
const newId = () => { const h = crypto.randomBytes(16).toString('hex').toUpperCase(); return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16).toLowerCase()}-${h.slice(16, 20)}-${h.slice(20)}`; };
const KEEP_KEYS = new Set(['graphID', 'local_material_id', 'resource_id', 'effect_id', 'third_resource_id', 'category_id', 'music_id', 'origin_material_id', 'formula_id']);
let PH = CFG.PH_DEFAULT; const KEEP_IDS = new Set();
function remap(o, map, key) {
  if (typeof o === 'string') { if (UUID.test(o) && !KEEP_IDS.has(o.toUpperCase()) && !KEEP_KEYS.has(key)) { if (!map.has(o)) map.set(o, newId()); return map.get(o); } return o; }
  if (Array.isArray(o)) return o.map(v => remap(v, map, key));
  if (o && typeof o === 'object') { const r = {}; for (const [k, v] of Object.entries(o)) r[k] = remap(v, map, k); return r; }
  return o;
}
const PRESET_PH_RE = /##_presetpath_placeholder_[0-9A-Fa-f-]{36}_##/g;   // media inside a preset -> the library's Combination folder
const LIB_COMB = () => path.join(LIB, 'Combination').replace(/\\/g, '/');
function subPaths(o, map) { // uuids inside longer strings (paths); also normalise the project placeholder id
  if (typeof o === 'string') { if (UUID.test(o)) return o; return o.replace(PRESET_PH_RE, () => LIB_COMB()).replace(PH_RE, `##_draftpath_placeholder_${PH}_##`).replace(UUID_G, u => (KEEP_IDS.has(u.toUpperCase()) ? u : map.get(u) || u)); }
  if (Array.isArray(o)) return o.map(v => subPaths(v, map));
  if (o && typeof o === 'object') { const r = {}; for (const [k, v] of Object.entries(o)) r[k] = subPaths(v, map); return r; }
  return o;
}
const newDirs = [];
function copyTreeMapped(src, dst, map) { fs.mkdirSync(dst, { recursive: true }); for (const e of fs.readdirSync(src, { withFileTypes: true })) { const s = path.join(src, e.name), d = path.join(dst, map.get(e.name) || e.name); if (e.isDirectory()) copyTreeMapped(s, d, map); else cp(s, d); } }

// ---------------- project + source timeline ----------------
const pjPath = path.join(A.project, 'Timelines', 'project.json'), tlPath = path.join(A.project, 'timeline_layout.json');
const PJ = read(pjPath), TLAY = read(tlPath);
const live = PJ.timelines.filter(t => !t.is_marked_delete);
const tlFile = id => path.join(A.project, 'Timelines', id, 'draft_content.json');
const isCaption = m => m && (m.type === 'subtitle' || m.sub_type === 'subtitle');
const captionSegs = d => { const ix = indexOf(d.materials); return d.tracks.filter(t => t.type === 'text').flatMap(t => t.segments.filter(s => isCaption(ix[s.material_id]?.m)).map(s => ({ s, m: ix[s.material_id].m }))); };
let src = null, srcMeta = null;
if (!A['no-base']) {
  const want = A.source && A.source !== true ? A.source : 'auto';
  if (want === 'auto') {   // Việt's rule: always start from the ORIGINAL clip -> skip timelines made by the skills
    const SKILL_TL = /^(TYPO|CẮT THÔ|CAT THO|MG|B-ROLL|BROLL)(\s|\(|-|$)/i;
    let best = -1; for (const t of live) { if (!fs.existsSync(tlFile(t.id)) || SKILL_TL.test(NFC(t.name))) continue; const d = read(tlFile(t.id)); const n = captionSegs(d).length; if (n > best || (n === best && t.id === PJ.main_timeline_id)) { best = n; src = d; srcMeta = t; } }
    if (best <= 0) { srcMeta = live.find(t => t.id === PJ.main_timeline_id) || live[0]; src = read(tlFile(srcMeta.id)); W_(`không thấy auto caption trong project → dùng timeline chính "${srcMeta.name}"`); }
  } else { srcMeta = live.find(t => t.id === want || NFC(t.name) === NFC(want)); if (!srcMeta) throw new Error('không thấy timeline: ' + want); src = read(tlFile(srcMeta.id)); }
  const ph = [...JSON.stringify(src).matchAll(PH_RE)].map(m => m[1]); if (ph.length) PH = ph[0];
}
KEEP_IDS.add(PH.toUpperCase()); KEEP_IDS.add(CFG.PH_DEFAULT.toUpperCase());
let W = plan.canvas?.[0] || 1080, H = plan.canvas?.[1] || 1920, FPS = plan.fps || 30;
if (src) { W = src.canvas_config.width; H = src.canvas_config.height; FPS = src.fps; }
const MIN_WH = Math.min(W, H);
const usOf = sec => Math.round(Math.round(sec * FPS) * 1e6 / FPS);

// ---------------- base: full copy of the source timeline minus auto captions ----------------
let baseDraft = null;
if (src) {
  const folderRe = /subdraft[\\/]+([0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12})/g;
  const folders = new Set(); const queue = [JSON.stringify(src)];
  while (queue.length) for (const m of queue.pop().matchAll(folderRe)) if (!folders.has(m[1])) { folders.add(m[1]); const f = path.join(A.project, 'subdraft', m[1], 'draft_content.json'); if (fs.existsSync(f)) queue.push(fs.readFileSync(f, 'utf8')); else W_('thiếu thư mục subdraft ' + m[1]); }
  const map = new Map(); for (const f of folders) map.set(f, newId());
  const d = clone(src); const caps = new Set(captionSegs(d).map(x => x.s.id));
  for (const t of d.tracks) t.segments = t.segments.filter(s => !caps.has(s.id));
  d.tracks = d.tracks.filter(t => !(t.type === 'text' && t.segments.length === 0));
  d.materials.texts = (d.materials.texts || []).filter(m => !isCaption(m));
  baseDraft = subPaths(remap(d, map, ''), map);
  for (const f of folders) {
    const sdir = path.join(A.project, 'subdraft', f); if (!fs.existsSync(sdir)) continue;
    const ddir = path.join(A.out, 'subdraft', map.get(f)); copyTreeMapped(sdir, ddir, map);
    for (const jf of ['draft_content.json', 'sub_draft_config.json', 'template-2.tmp']) { const p = path.join(ddir, jf); if (fs.existsSync(p)) { try { fs.writeFileSync(p, JSON.stringify(subPaths(remap(read(p), map, ''), map))); } catch { W_('không đọc được ' + p); } } }
    newDirs.push(path.join('subdraft', map.get(f)));
  }
  console.log(`base: "${srcMeta.name}" ${W}x${H}@${FPS}, ${caps.size} caption segment(s) removed, ${folders.size} compound folder(s) copied`);
}

// ---------------- presets ----------------
const BUILTIN = {};
for (const r of ['main', 'sec']) { const t = read(path.join(TPL, r, 'template.json')); BUILTIN[r] = { name: r, builtin: true, presetId: null, segment: t.segment, track: t.track, materials: t.materials, subdrafts: t.subdrafts, subRoot: path.join(TPL, r, 'subdraft'), roleSpeed: null }; }
const presetCache = {};
function loadPreset(name) {
  if (BUILTIN[name]) return BUILTIN[name];
  if (presetCache[name]) return presetCache[name];
  const dir = path.join(LIB, 'Combination', 'Presets', name);
  if (!fs.existsSync(dir)) throw new Error(`không thấy preset "${name}" trong ${path.join(LIB, 'Combination', 'Presets')}`);
  const meta = read(path.join(dir, name + '.json')); const pd = read(path.join(dir, 'preset_draft', 'draft_content.json'));
  const track = pd.tracks.find(t => t.segments.length); const seg = track.segments[0]; const ix = indexOf(pd.materials);
  const materials = [seg.material_id, ...(seg.extra_material_refs || [])].map(id => ix[id]).filter(Boolean).map(x => ({ kind: x.kind, m: x.m }));
  if (!materials.some(x => x.kind === 'drafts')) throw new Error(`preset "${name}" không phải compound`);
  return (presetCache[name] = { name, builtin: false, presetId: meta.id, segment: seg, track: { ...track, segments: [] }, materials, subdrafts: [], cover: path.join(dir, name + '.jpeg') });
}
const drafOf = c => c.mats.find(x => x.kind === 'drafts').m;
function innerText(c) { const d = drafOf(c).draft; const tm = (d.materials.texts || [])[0]; if (!tm) return { d }; const ts = d.tracks.flatMap(t => t.segments).find(s => s.material_id === tm.id); return { d, tm, ts }; }
const MAIN_COLOR_KF = (() => { const c = { mats: BUILTIN.main.materials }; const { ts } = innerText(c); return (ts.common_keyframes || []).find(k => /TextColor/.test(k.property_type)); })();
const SEC_ANIMS = BUILTIN.sec.materials.find(x => x.kind === 'material_animations').m;
function instantiate(P) {
  const map = new Map(); for (const f of P.subdrafts) map.set(f, newId());
  const c = { seg: subPaths(remap(clone(P.segment), map, ''), map), mats: P.materials.map(x => ({ kind: x.kind, m: subPaths(remap(clone(x.m), map, ''), map) })), map, P };
  const dm = drafOf(c);
  if (P.builtin) {
    for (const f of P.subdrafts) { const ddir = path.join(A.out, 'subdraft', map.get(f)); copyTreeMapped(path.join(P.subRoot, f), ddir, map); c.subDir = ddir; newDirs.push(path.join('subdraft', map.get(f))); }
  } else {
    const fid = newId(), full = `${P.name}##${P.presetId}`, base = `##_draftpath_placeholder_${PH}_##\\subdraft\\${fid}\\`;
    dm.draft_file_path = base + 'draft_content.json'; dm.draft_cover_path = base + 'draft_cover.jpg'; dm.draft_config_path = base + 'sub_draft_config.json';
    dm.draft.name = full;   // CapCut names a dragged preset compound "<PRESET>##<preset id>"
    const vm = c.mats.find(x => x.kind === 'videos'); if (vm) vm.m.material_name = full;
    const ddir = path.join(A.out, 'subdraft', fid); fs.mkdirSync(ddir, { recursive: true }); c.subDir = ddir; newDirs.push(path.join('subdraft', fid));
    if (fs.existsSync(P.cover)) cp(P.cover, path.join(ddir, 'draft_cover.jpg'));
    const now = Date.now();
    fs.writeFileSync(path.join(ddir, 'sub_draft_config.json'), JSON.stringify({ audio_path: '', cover_height: 320, cover_path: 'draft_cover.jpg', cover_width: 320, create_time: Math.floor(now / 1000), draft_json_file: 'draft_content.json', id: fid, import_time_ms: now, is_from_multi_timeline: false, is_from_sub_draft: true, name: full, project_id: fid, rough_cut_duration: dm.draft.duration || 30000000, rough_cut_start: 0, source: 'preset', type: 'video' }));
  }
  return c;
}
function finishSubdraft(c) {
  const dm = drafOf(c); fs.writeFileSync(path.join(c.subDir, 'draft_content.json'), JSON.stringify(dm.draft));
  if (c.P.builtin) { const p = path.join(c.subDir, 'sub_draft_config.json'); const cfg = read(p); const id = path.basename(c.subDir); cfg.id = id; cfg.project_id = id; cfg.create_time = Math.floor(Date.now() / 1000); cfg.import_time_ms = Date.now(); fs.writeFileSync(p, JSON.stringify(cfg)); }
}
// size of the preset's text: em px per unit of outer scale
function presetEmUnit(P) {
  const c = { mats: P.materials }; const { d, tm, ts } = innerText(c); if (!tm) throw new Error(`preset "${P.name}" không có chữ`);
  const cj = JSON.parse(tm.content); const size = cj.styles?.[0]?.size ?? tm.font_size ?? 15; const inner = ts?.clip?.scale?.x ?? 1;
  const iw = d.canvas_config?.width || 1920, ih = d.canvas_config?.height || 1920; const fit = Math.min(W / iw, H / ih);
  const kx = (ts?.common_keyframes || []).find(k => k.property_type === 'KFTypePositionX'), ky = (ts?.common_keyframes || []).find(k => k.property_type === 'KFTypePositionY');
  const restX = (kx ? kx.keyframe_list.at(-1).values[0] : ts?.clip?.transform?.x || 0) * iw / 2, restY = (ky ? ky.keyframe_list.at(-1).values[0] : ts?.clip?.transform?.y || 0) * ih / 2;
  return { emUnit: CFG.PX_PER_UNIT * (iw / 1920) * size * inner * fit, restX: restX * fit, restY: -restY * fit, text: NFC(cj.text) };
}

// ---------------- layout ----------------
const widthEm = s => font.advance(s) - CFG.LETTER_SP * [...NFC(s)].length;
const ink = (s, em) => { const v = vertical(s); return { top: (CFG.BASELINE - v.top) * em, bot: (CFG.BASELINE + v.bot) * em, half: widthEm(s) * em / 2 }; };
const clusters = plan.clusters.map((c, i) => ({ ...c, i, secondary: c.secondary || [] }));
const firstAt = c => Math.min(c.main.at, ...c.secondary.map(s => s.at));
const lastAt = c => Math.max(c.main.at, ...c.secondary.map(s => s.at));
const SLOTS = ['TL', 'TC', 'TR', 'BL', 'BC', 'BR'];
const defPreset = { main: plan.presets?.main || 'main', sec: plan.presets?.sec || 'sec' };
const defColor = { main: plan.textColors?.main, sec: plan.textColors?.sec };   // e.g. MG on the light MagentX background
const bgOf = c => { const v = c.bg ?? (plan.mg ? true : false); return v === true ? (plan.bg?.preset || 'MAGENTX_BACK_1') : (typeof v === 'string' ? v : null); };
const pieces = [], bgs = []; let prevSlot = null;
clusters.forEach((c, i) => {
  const next = clusters[i + 1];
  let end = c.end ?? (next ? Math.min(firstAt(next) + CFG.FADE_S, lastAt(c) + CFG.MAX_HOLD) : lastAt(c) + CFG.LAST_HOLD);
  const minEnd = lastAt(c) + Math.max(CFG.MIN_HOLD, CFG.ENTER_S + CFG.READ_S + CFG.FADE_S);
  if (end < minEnd) { if (c.end !== undefined) W_(`cụm ${i}: end ${c.end}s quá sớm → kéo tới ${minEnd.toFixed(2)}s để kịp đọc`); end = minEnd; }
  if (next && end > firstAt(next) + CFG.FADE_S + 0.05) W_(`cụm ${i} còn trên màn hình khi cụm ${i + 1} vào (${(end - firstAt(next)).toFixed(2)}s chồng) — nên GỘP 2 cụm hoặc bớt chữ phụ, đừng rút ngắn thời gian đọc`);
  if (src) end = Math.min(end, src.duration / 1e6);   // never run past the end of the source timeline
  const [ax, ay] = c.anchor || [0, 0];
  const mt = LC(NFC(c.main.text)), MP = loadPreset(c.main.preset || defPreset.main), mu = presetEmUnit(MP);
  let SM = c.main.scale ?? (CFG.EM_MAIN * MIN_WH / mu.emUnit);
  // plan.balance (Việt 2026-11-09 "đừng để kích cỡ cụm chữ quá mất cân bằng"): main word sized to a common target WIDTH,
  // em clamped to [emMin, emMax] × short side → short words don't balloon, long ones don't shrink to nothing
  const BAL = plan.balance; if (BAL && c.main.scale === undefined) SM = Math.min(Math.max(BAL.width * W / (widthEm(mt) * mu.emUnit), BAL.emMin * MIN_WH / mu.emUnit), BAL.emMax * MIN_WH / mu.emUnit);
  SM = Math.min(SM, CFG.MAX_W_MAIN * W / (widthEm(mt) * mu.emUnit));
  const emM = mu.emUnit * SM, mi = ink(mt, emM);
  const bgName = bgOf(c); if (bgName) bgs.push({ cluster: i, preset: bgName, at: firstAt(c), end });
  pieces.push({ cluster: i, role: 'main', P: MP, pu: mu, text: mt, at: c.main.at, end, x: ax, y: ay, scale: +SM.toFixed(3), em: emM, slot: 'CENTER',
    colorChange: c.main.colorChange ?? (MP.builtin && !bgName ? rnd() < CFG.COLOR_CHANCE : false), glow: c.main.glow ?? (bgName ? false : undefined), speed: c.main.speed, textColor: c.main.textColor || defColor.main });
  const rows = c.secondary.length >= 2 ? ['T', 'B'] : [null];
  c.secondary.slice(0, 2).forEach((s, k) => {
    const st = LC(NFC(s.text)), SP = loadPreset(s.preset || defPreset.sec), su = presetEmUnit(SP);
    let SS = s.scale ?? (BAL ? (emM * (BAL.secRatio || 0.6)) / su.emUnit : CFG.EM_SEC * MIN_WH / su.emUnit);
    SS = Math.min(SS, (emM / CFG.MIN_RATIO) / su.emUnit, CFG.MAX_W_SEC * W / (widthEm(st) * su.emUnit));
    const emS = su.emUnit * SS, si = ink(st, emS);
    let slot = s.slot; if (!slot) { const pool = SLOTS.filter(z => (!rows[k] || z[0] === rows[k]) && z !== prevSlot); slot = pool[Math.floor(rnd() * pool.length)]; }
    const yTop = ay + mi.top + CFG.OVER_TOP * emS - si.bot, yBot = ay + mi.bot - CFG.KISS_BOTTOM * emS - si.top;
    const xC = Math.max(0, mi.half - CFG.INSET * emM - si.half);
    let x = ax + (slot[1] === 'L' ? -xC : slot[1] === 'R' ? xC : 0); const y = slot[0] === 'T' ? yTop : yBot;
    const lim = W / 2 - CFG.SAFE_MARGIN_X - si.half; if (Math.abs(x) > lim) { W_(`cụm ${i} "${st}" bị kẹp lề`); x = Math.sign(x) * Math.max(0, lim); }
    const safe = 0.375 * H; if (y + si.top < -safe || y + si.bot > safe) W_(`cụm ${i} "${st}" ra ngoài safe zone 3:4`);
    pieces.push({ cluster: i, role: 'sec', P: SP, pu: su, text: st, at: s.at, end, x, y, scale: +SS.toFixed(3), em: emS, slot,
      colorChange: s.colorChange ?? (SP.builtin && !bgName ? rnd() < CFG.COLOR_CHANCE : false), speed: s.speed, textColor: s.textColor || defColor.sec });
    prevSlot = slot;
  });
  const words = [mt, ...c.secondary.map(s => s.text)].join(' ').trim().split(/\s+/).length;
  if (words > 5) W_(`cụm ${i} có ${words} chữ (luật 4–5)`);
});

// ---------------- pieces -> segments ----------------
const NEW_TL = newId(); let NAME = plan.name || 'TYPO';
{ const used = new Set(live.map(t => t.name)); let n = 2; const b = NAME; while (used.has(NAME)) NAME = `${b} (${n++})`; }
const addMats = {}; const addMat = (k, m) => (addMats[k] ||= []).push(m);
const bins = { sec: [], main: [] };
const hexRGB = h => [1, 3, 5].map(i => +(parseInt(h.slice(i, i + 2), 16) / 255).toFixed(4));
for (const p of pieces) {
  const c = instantiate(p.P); const s = c.seg;
  const spd = p.speed ?? (p.P.builtin ? (s.speed || 1) : (p.role === 'main' ? CFG.SPEED_MAIN : CFG.SPEED_SEC));
  const startUs = usOf(p.at), endUs = Math.max(usOf(p.end), startUs + usOf(0.5)), dur = endUs - startUs;
  s.speed = spd; for (const x of c.mats) if (x.kind === 'speeds') x.m.speed = spd;
  s.target_timerange = { start: startUs, duration: dur }; s.source_timerange = { start: 0, duration: Math.round(dur * spd) };
  const innerDur = drafOf(c).draft.duration; if (innerDur && innerDur < dur * spd) W_(`"${p.text}": preset dài ${(innerDur / 1e6).toFixed(1)}s < cần ${(dur * spd / 1e6).toFixed(1)}s`);
  s.clip.scale = { x: p.scale, y: p.scale };
  const ox = p.x - p.pu.restX * p.scale, oy = p.y - p.pu.restY * p.scale;
  s.clip.transform = { x: +(ox / (W / 2)).toFixed(4), y: +(-oy / (H / 2)).toFixed(4) };
  // text
  const { d, tm, ts } = innerText(c); const cj = JSON.parse(tm.content); const oldText = cj.text;
  cj.text = p.text; const st0 = cj.styles[0]; st0.range = [0, p.text.length]; cj.styles = [st0];
  if (p.textColor && st0.fill?.content?.solid) st0.fill.content.solid.color = hexRGB(p.textColor);
  st0.italic = p.role === 'main' && CFG.MAIN_ITALIC && plan.mainItalic !== false; st0.bold = true;   // Futura Regular + CapCut bold/italic
  tm.content = JSON.stringify(cj);
  for (const k of Object.keys(tm)) if (typeof tm[k] === 'string' && NFC(tm[k]) === NFC(oldText)) tm[k] = p.text;
  // outer blur mask follows text width (if the preset has one)
  const ratio = font.advance(p.text) / Math.max(0.3, font.advance(NFC(oldText)));
  for (const x of c.mats) if (/effects/.test(x.kind) && /Blur/i.test(x.m.name || '')) { const cfg = x.m.effect_mask?.config || x.m.effect_mask?.[0]?.config; if (cfg?.width) cfg.width = +(cfg.width * ratio).toFixed(4); }
  // exit: make sure there is a Fade Out on the outer clip, ending with the clip
  let am = c.mats.find(x => x.kind === 'material_animations');
  if (!am) { const m = remap(clone(SEC_ANIMS), new Map(), ''); m.animations = m.animations.filter(a => a.type === 'out'); am = { kind: 'material_animations', m }; c.mats.push(am); s.extra_material_refs.push(m.id); }
  if (!am.m.animations.some(a => a.type === 'out')) am.m.animations.push(clone(SEC_ANIMS.animations.find(a => a.type === 'out')));
  for (const a of am.m.animations) if (a.type === 'out') a.start = dur - a.duration;
  // colour change (main white->yellow, secondary yellow->white), random 0.4–1.0 s real time
  p.colorDur = 0;
  if (p.colorChange) {
    const real = CFG.COLOR_MIN + rnd() * (CFG.COLOR_MAX - CFG.COLOR_MIN); p.colorDur = +real.toFixed(2);
    ts.common_keyframes = (ts.common_keyframes || []).filter(k => !/TextColor/.test(k.property_type));
    const kf = remap(clone(MAIN_COLOR_KF), new Map(), ''); const L = kf.keyframe_list; const first = L[0], last = L[L.length - 1];
    first.time_offset = 0; last.time_offset = Math.round(real * spd * 1e6);
    if (p.role === 'sec') { first.values = [0.9569, 0.7804, 0.0588, 1]; last.values = [1, 1, 1, 1]; } else { first.values = [1, 1, 1, 1]; last.values = [0.9569, 0.7804, 0.0588, 1]; }
    kf.keyframe_list = [first, last]; ts.common_keyframes.push(kf);
  } else if (p.P.builtin) ts.common_keyframes = (ts.common_keyframes || []).filter(k => !/TextColor/.test(k.property_type));
  if (p.role === 'main' && p.glow === false) { const gl = new Set([...(d.materials.effects || []), ...(d.materials.video_effects || [])].filter(m => /Glow/i.test(m.name || '')).map(m => m.id)); d.tracks = d.tracks.filter(t => !(t.segments || []).some(z => gl.has(z.material_id))); }
  finishSubdraft(c);
  for (const x of c.mats) addMat(x.kind, x.m);
  let bin = bins[p.role].find(b => b.lastEnd <= startUs); if (!bin) { bin = { lastEnd: 0, segs: [], track: p.P.track }; bins[p.role].push(bin); }
  bin.segs.push(s); bin.lastEnd = startUs + dur; p.startUs = startUs; p.durUs = dur; p.spd = spd;
}

// ---------------- MG backgrounds (e.g. MAGENTX_BACK_1), one per cluster that asks for it ----------------
const bgBins = [], bgPreview = {};
for (const b of bgs) {
  const P = loadPreset(b.preset); const c = instantiate(P); const s = c.seg; const inner = drafOf(c).draft;
  const startUs = usOf(b.at), endUs = Math.max(usOf(b.end), startUs + usOf(0.5)), dur = endUs - startUs;
  s.speed = 1; for (const x of c.mats) if (x.kind === 'speeds') x.m.speed = 1;
  s.target_timerange = { start: startUs, duration: dur }; s.source_timerange = { start: 0, duration: dur };
  if (inner.duration && inner.duration < dur) W_(`nền "${b.preset}" dài ${(inner.duration / 1e6).toFixed(1)}s < cụm ${b.cluster} cần ${(dur / 1e6).toFixed(1)}s`);
  const iw = inner.canvas_config?.width || W, ih = inner.canvas_config?.height || H; const sc = +(Math.max(W / iw, H / ih) / Math.min(W / iw, H / ih)).toFixed(4);
  s.clip.scale = { x: sc, y: sc }; s.clip.transform = { x: 0, y: 0 };
  finishSubdraft(c); for (const x of c.mats) addMat(x.kind, x.m);
  let bin = bgBins.find(q => q.lastEnd <= startUs); if (!bin) { bin = { lastEnd: 0, segs: [], track: P.track }; bgBins.push(bin); }
  bin.segs.push(s); bin.lastEnd = startUs + dur;
  const img = (inner.materials.videos || []).map(v => v.path).find(p => p && fs.existsSync(p)); if (img) bgPreview[b.cluster] = img; else W_(`không thấy file ảnh/video của nền "${b.preset}"`);
}

// ---------------- assemble ----------------
const skeleton = read(path.join(TPL, 'skeleton.json'));
const draft = baseDraft ? baseDraft : clone(skeleton);
draft.id = NEW_TL; draft.name = ''; draft.fps = FPS;
if (!baseDraft) draft.canvas_config = { ...draft.canvas_config, ratio: W === 1080 && H === 1920 ? '9:16' : 'original', width: W, height: H };
for (const [k, arr] of Object.entries(addMats)) draft.materials[k] = [...(draft.materials[k] || []), ...arr];
const contentEnd = Math.max(0, ...pieces.map(p => p.startUs + p.durUs), ...draft.tracks.flatMap(t => t.segments.map(s => s.target_timerange.start + s.target_timerange.duration)));
// main track must be gap-free from 0 (CapCut's magnetic main track): add an invisible placeholder if there is no base main track
if (!draft.tracks.length || draft.tracks[0].type !== 'video') {
  const c = instantiate(BUILTIN.sec); const s = c.seg; s.target_timerange = { start: 0, duration: contentEnd }; s.source_timerange = { start: 0, duration: Math.round(contentEnd * (s.speed || 1)) };
  s.clip.alpha = 0; s.clip.scale = { x: 0.1, y: 0.1 }; s.clip.transform = { x: 0, y: 0 };
  const { tm, ts } = innerText(c); const cj = JSON.parse(tm.content); cj.text = ' '; cj.styles[0].range = [0, 1]; cj.styles = [cj.styles[0]]; tm.content = JSON.stringify(cj);
  ts.common_keyframes = (ts.common_keyframes || []).filter(k => !/TextColor/.test(k.property_type)); for (const x of c.mats) if (x.kind === 'material_animations') x.m.animations = [];
  finishSubdraft(c); for (const x of c.mats) draft.materials[x.kind] = [...(draft.materials[x.kind] || []), x.m];
  draft.tracks.unshift({ ...clone(BUILTIN.sec.track), id: newId(), flag: 0, name: '', segments: [s] });
}
const maxRI = Math.max(0, ...draft.tracks.flatMap(t => t.segments.map(s => s.render_index || 0)));
const textTracks = [...bgBins, ...bins.sec, ...bins.main].map(b => ({ ...clone(b.track), id: newId(), flag: 2, segments: b.segs }));
const t0 = draft.tracks.length; draft.tracks.push(...textTracks);
textTracks.forEach((t, k) => t.segments.forEach(s => { s.render_index = Math.max(11000, maxRI + 1) + k; s.track_render_index = t0 + k; }));
draft.duration = Math.max(contentEnd, ...draft.tracks.flatMap(t => t.segments.map(s => s.target_timerange.start + s.target_timerange.duration)));
const nowS = Math.floor(Date.now() / 1000); draft.create_time = nowS; draft.update_time = nowS;

// ---------------- write staging ----------------
const tlDir = path.join(A.out, 'Timelines', NEW_TL); fs.mkdirSync(tlDir, { recursive: true });
const js = JSON.stringify(draft); for (const f of ['draft_content.json', 'draft_content.json.bak', 'template-2.tmp']) fs.writeFileSync(path.join(tlDir, f), js);
copyTreeMapped(path.join(TPL, 'timeline_files'), tlDir, new Map());
newDirs.unshift(path.join('Timelines', NEW_TL));
const nowUs = Date.now() * 1000;
PJ.timelines.push({ create_time: nowUs, id: NEW_TL, is_marked_delete: false, name: NAME, update_time: nowUs });
fs.writeFileSync(path.join(A.out, 'Timelines', 'project.json'), JSON.stringify(PJ));
TLAY.dockItems[0].timelineIds.push(NEW_TL); TLAY.dockItems[0].timelineNames.push(NAME);
fs.writeFileSync(path.join(A.out, 'timeline_layout.json'), JSON.stringify(TLAY));
const countFiles = d => fs.readdirSync(d, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? countFiles(path.join(d, e.name)) : 1), 0);
const info = {
  project: path.resolve(A.project), timelineId: NEW_TL, name: NAME, source: srcMeta ? srcMeta.name : null, seed: SEED0, canvas: [W, H], fps: FPS, placeholder: PH, cfg: CFG,
  sourceIndexHashes: { project_json: sha(pjPath), timeline_layout_json: sha(tlPath) },
  newDirs, newFileCount: newDirs.reduce((n, d) => n + countFiles(path.join(A.out, d)), 0), warnings: warn,
  pieces: pieces.map(p => ({ cluster: p.cluster, role: p.role, preset: p.P.name, text: p.text, slot: p.slot, at: p.at, end: +((p.startUs + p.durUs) / 1e6).toFixed(3), x: Math.round(p.x), y: Math.round(p.y), scale: p.scale, em: Math.round(p.em), speed: p.spd, colorChange: p.colorChange, colorDur: p.colorDur })),
};
fs.writeFileSync(path.join(A.out, 'build_info.json'), JSON.stringify(info, null, 1));
fs.writeFileSync(path.join(A.out, 'preview.json'), JSON.stringify({ canvas: [W, H], baseline: CFG.BASELINE, letterSp: CFG.LETTER_SP, bg: bgPreview, items: pieces.map(p => ({ cluster: p.cluster, text: p.text, role: p.role, em: p.em, x: p.x, y: p.y, at: p.at, end: p.end, color: p.textColor || (p.role === 'main' ? '#F4C70F' : '#FFFFFF') })) }));
console.log(`OK timeline "${NAME}" ${NEW_TL}  ${W}x${H}@${FPS}  ${(draft.duration / 1e6).toFixed(2)}s  clusters=${clusters.length} pieces=${pieces.length} new dirs=${newDirs.length} files=${info.newFileCount} seed=${SEED0}`);
for (const p of info.pieces) console.log(`  #${p.cluster} ${p.role.padEnd(4)} ${p.slot.padEnd(6)} ${p.at.toFixed(2)}→${p.end.toFixed(2)}s (${p.x},${p.y}) s=${p.scale} em≈${p.em} ×${p.speed} [${p.preset}]${p.colorChange ? ' màu ' + p.colorDur + 's' : ''} "${p.text}"`);
if (warn.length) console.log(`${warn.length} cảnh báo — xem build_info.json`);
