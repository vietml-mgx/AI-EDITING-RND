// ONE-TIME (read-only on the source): extract Việt's preset compounds from a READ-ONLY snapshot of project
// "CLAUDE HỌC" into the skill's templates/ folder, so builds never depend on the snapshot again.
// Usage: node extract_templates.js [snapshotProjectDir] [outTemplatesDir]
const fs = require('fs'), path = require('path');
const SNAP = process.argv[2] || 'G:/Duc Viet/CLAUDE CODE/snapshots/20261108_CLAUDE HỌC/project';
const OUT = process.argv[3] || path.join(__dirname, '..', 'templates');
const T01ID = 'B4818B11-3AD9-4752-8720-5872AE946FF5', T02ID = 'DF2F0D36-EAB7-4b7e-8D50-9CC651AFE4CD';
const read = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const NFC = s => (s || '').normalize('NFC');
const UUID_G = /[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}/g;

const T01 = read(`${SNAP}/Timelines/${T01ID}/draft_content.json`);
const T02 = read(`${SNAP}/Timelines/${T02ID}/draft_content.json`);
const idx = {}; for (const [k, arr] of Object.entries(T01.materials)) if (Array.isArray(arr)) for (const m of arr) if (m?.id) idx[m.id] = { kind: k, m };
const textOf = d => (d?.materials?.texts || []).map(m => { try { return NFC(JSON.parse(m.content).text); } catch { return ''; } }).join('|');
const draftRef = s => (s.extra_material_refs || []).map(r => idx[r]).find(x => x?.kind === 'drafts');
function find(text) { for (const t of T01.tracks) for (const s of t.segments) if (textOf(draftRef(s)?.m.draft) === NFC(text)) return { t, s }; throw new Error('not found: ' + text); }
function copyTree(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    if (e.isDirectory()) copyTree(s, d); else { fs.copyFileSync(s, d); fs.chmodSync(d, 0o666); }
  }
}
// role -> source text in Timeline 01 (verified standard from 50 s onward: Blur 0.08 + oval mask, Fade Out 417 ms)
const ROLES = {
  main: 'một điều',      // RANDOM POUND UP, yellow, speed x1.7, Glow 2 track, TextColor KF white->yellow
  sec: 'mình chỉ chắc',  // RANDOM POUND UP, white, speed x1
};
fs.mkdirSync(OUT, { recursive: true });
for (const [role, text] of Object.entries(ROLES)) {
  const { t, s } = find(text);
  const ids = [s.material_id, ...(s.extra_material_refs || [])];
  const materials = ids.map(id => idx[id]).filter(Boolean).map(x => ({ kind: x.kind, m: x.m }));
  const subdrafts = [];
  for (const x of materials) if (x.kind === 'drafts' && x.m.draft_file_path) {
    const folder = (x.m.draft_file_path.match(/subdraft[\\/]([0-9A-Fa-f-]{36})/) || [])[1];
    if (folder) { subdrafts.push(folder); copyTree(path.join(SNAP, 'subdraft', folder), path.join(OUT, role, 'subdraft', folder)); }
  }
  const dangling = [...new Set(JSON.stringify([s, materials.map(x => x.m)]).match(UUID_G) || [])].filter(u => idx[u] && !ids.includes(u));
  const track = { ...t, segments: [] };
  fs.mkdirSync(path.join(OUT, role), { recursive: true });
  fs.writeFileSync(path.join(OUT, role, 'template.json'), JSON.stringify({ role, sourceText: NFC(text), source: `CLAUDE HỌC / Timeline 01 / ${s.target_timerange.start / 1e6}s`, segment: s, track, materials, subdrafts }));
  console.log(`${role}: "${text}" seg=${s.id.slice(0, 8)} materials=${materials.length} subdrafts=${subdrafts.length} dangling=${dangling.length}`);
}
// empty timeline skeleton (from Timeline 02, a clean CapCut 9.7 timeline) + aux files of a timeline folder
const sk = JSON.parse(JSON.stringify(T02));
sk.tracks = []; for (const k of Object.keys(sk.materials)) if (Array.isArray(sk.materials[k])) sk.materials[k] = [];
if (sk.keyframes && typeof sk.keyframes === 'object') for (const k of Object.keys(sk.keyframes)) if (Array.isArray(sk.keyframes[k])) sk.keyframes[k] = [];
sk.keyframe_graph_list = T01.keyframe_graph_list || []; sk.relationships = [];
fs.writeFileSync(path.join(OUT, 'skeleton.json'), JSON.stringify(sk));
const aux = path.join(OUT, 'timeline_files'); fs.mkdirSync(path.join(aux, 'common_attachment'), { recursive: true });
const T02DIR = `${SNAP}/Timelines/${T02ID}`;
for (const f of ['attachment_editing.json', 'attachment_pc_common.json', 'draft.extra']) { fs.copyFileSync(path.join(T02DIR, f), path.join(aux, f)); fs.chmodSync(path.join(aux, f), 0o666); }
for (const f of fs.readdirSync(path.join(T02DIR, 'common_attachment'))) { const d = path.join(aux, 'common_attachment', f); fs.copyFileSync(path.join(T02DIR, 'common_attachment', f), d); fs.chmodSync(d, 0o666); }
fs.writeFileSync(path.join(aux, 'common_attachment', 'attachment_id_mapping.json'), JSON.stringify({ id_mapping: { mapping: [], next_index: 1, version: '1.0.0' } }));
console.log('skeleton + timeline_files written to', OUT);
