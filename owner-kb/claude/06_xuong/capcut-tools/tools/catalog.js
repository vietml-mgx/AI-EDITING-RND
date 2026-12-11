// READ-ONLY: catalogue CapCut text/clip animations, keyframe curve types and keyframe graph presets found in drafts.
// Usage: node catalog.js <out.json> <dir1> [dir2 ...]   (scans every draft_content.json under the dirs)
const fs = require('fs'), path = require('path');
const [out, ...dirs] = process.argv.slice(2);
const anims = {}, curves = {}, graphs = {}, effects = {};
function walkDir(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walkDir(p); else if (e.name === 'draft_content.json') scan(p); } }
function scanDraft(dr, file) {
  for (const m of dr.materials?.material_animations || []) for (const a of m.animations || []) {
    const k = `${a.type}|${a.name}`; if (!anims[k]) anims[k] = { type: a.type, name: a.name, resource_id: a.resource_id, id: a.id, duration: a.duration, category_name: a.category_name, material_type: a.material_type, panel: a.panel, sample: a, file, count: 0 }; anims[k].count++;
  }
  for (const g of dr.keyframe_graph_list || []) if (g.resource_name) graphs[g.resource_name] = g;
  for (const t of dr.tracks || []) for (const s of t.segments || []) for (const k of s.common_keyframes || []) for (const p of k.keyframe_list || []) { const c = p.curveType || 'none'; curves[c] = (curves[c] || 0) + 1; if (p.graphID) curves['graphID:' + p.graphID] = (curves['graphID:' + p.graphID] || 0) + 1; }
  for (const kind of ['video_effects', 'effects']) for (const m of dr.materials?.[kind] || []) if (m.name) { const k = `${kind}|${m.name}`; effects[k] = effects[k] || { kind, name: m.name, type: m.type, resource_id: m.resource_id, effect_id: m.effect_id, params: (m.adjust_params || []).map(p => p.name.replace('effects_adjust_', '')), count: 0 }; effects[k].count++; }
  for (const m of dr.materials?.drafts || []) if (m.draft) scanDraft(m.draft, file);
}
function scan(file) { try { scanDraft(JSON.parse(fs.readFileSync(file, 'utf8')), file); } catch {} }
for (const d of dirs) walkDir(d);
fs.writeFileSync(out, JSON.stringify({ anims, curves, graphs, effects }, null, 1));
console.log('ANIMATIONS:'); for (const a of Object.values(anims).sort((x, y) => x.type.localeCompare(y.type) || y.count - x.count)) console.log(`  ${a.type.padEnd(5)} ${a.name.padEnd(22)} ${Math.round(a.duration / 1000)}ms ×${a.count} [${a.material_type || ''}${a.category_name ? '/' + a.category_name : ''}]`);
console.log('CURVES:', JSON.stringify(curves));
console.log('GRAPH PRESETS:', Object.keys(graphs).join(', ') || '-');
console.log('EFFECTS:'); for (const e of Object.values(effects).sort((x, y) => y.count - x.count)) console.log(`  ${e.kind}/${e.type} ${e.name} ×${e.count} {${e.params.join(',')}}`);
