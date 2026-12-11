// READ-ONLY: list every text leaf of a CapCut timeline (walks nested compounds) with absolute position,
// size units, time window, colour, effects. Use to verify a staged build or to study an existing timeline.
// Usage: node inspect_layout.js <draft_content.json> <projectRoot (for subdraft/)> [--json out.json]
// x,y = px from canvas centre, +y = UP (CapCut convention). units = font size × all scales × fit factors.
const fs = require('fs'), path = require('path');
const [file, projectRoot] = process.argv.slice(2);
const jsonOut = process.argv.indexOf('--json') > 0 ? process.argv[process.argv.indexOf('--json') + 1] : null;
const root = JSON.parse(fs.readFileSync(file, 'utf8').replace(/^﻿/, ''));
const GLOBAL = {}; for (const m of root.materials.drafts || []) GLOBAL[m.id] = m;
function loadSub(m) {
  if (m.draft && (m.draft.tracks || []).length) return m.draft;
  const rel = (m.draft_file_path || '').replace(/^##_draftpath_placeholder_[^#]+_##[\\/]*/, ''); if (!rel || !projectRoot) return null;
  const fp = path.join(projectRoot, rel); const cand = fs.existsSync(fp) && fs.statSync(fp).isDirectory() ? path.join(fp, 'draft_content.json') : fp;
  try { return JSON.parse(fs.readFileSync(cand, 'utf8')); } catch { return null; }
}
const idxOf = d => { const o = {}; for (const [k, arr] of Object.entries(d.materials || {})) if (Array.isArray(arr)) for (const m of arr) if (m?.id) o[m.id] = { k, m }; return o; };
const lastKf = (s, prop) => { const k = (s.common_keyframes || []).find(k => k.property_type === prop); if (!k?.keyframe_list?.length) return null; const l = k.keyframe_list; return { last: l[l.length - 1].values[0] }; };
const rot = (x, y, deg) => { const a = deg * Math.PI / 180; return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; };
const out = [];
function walk(d, ctx, seen) {
  const W = d.canvas_config?.width || 1920, H = d.canvas_config?.height || 1080; const idx = idxOf(d);
  for (const t of d.tracks || []) for (const s of t.segments || []) {
    const x = idx[s.material_id]; const m = x?.m || {}; const c = s.clip || { transform: { x: 0, y: 0 }, scale: { x: 1, y: 1 }, rotation: 0 };
    const kx = lastKf(s, 'KFTypePositionX'), ky = lastKf(s, 'KFTypePositionY'), ks = lastKf(s, 'KFTypeScaleX'), kr = lastKf(s, 'KFTypeRotation');
    const px = (kx ? kx.last : c.transform.x) * W / 2, py = (ky ? ky.last : c.transform.y) * H / 2;
    const sc = ks ? ks.last : c.scale.x, rr = -(kr ? kr.last : (c.rotation || 0));
    const tr = s.target_timerange, st = s.source_timerange || { start: 0 }, spd = s.speed || 1;
    const refs = (s.extra_material_refs || []).map(r => idx[r] || (GLOBAL[r] ? { k: 'drafts', m: GLOBAL[r] } : null)).filter(Boolean);
    const fx = refs.filter(r => /effects/.test(r.k)).map(r => `${r.m.name}${(r.m.adjust_params || []).filter(p => /blur|size/.test(p.name)).map(p => ':' + p.name.replace('effects_adjust_', '') + '=' + (+p.value).toFixed(2)).join('')}`);
    const anims = refs.filter(r => r.k === 'material_animations').flatMap(r => (r.m.animations || []).map(a => `${a.type}:${a.name}`));
    if (x?.k === 'texts') {
      let cj = {}; try { cj = JSON.parse(m.content); } catch {}
      const s0 = (cj.styles || [])[0] || {}; const col = s0.fill?.content?.solid?.color || [];
      const [ax, ay] = ctx.map(px, py);
      out.push({ text: (cj.text || '').replace(/\n/g, '⏎'), color: col.length ? '#' + col.map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('') : m.text_color,
        colorKf: (s.common_keyframes || []).some(k => /TextColor/.test(k.property_type)), x: Math.round(ax), y: Math.round(ay), units: +((s0.size ?? m.font_size) * sc * ctx.scale).toFixed(2),
        rot: +((ctx.rot + rr) % 360).toFixed(1), t0: +(ctx.time(tr.start) / 1e6).toFixed(3), t1: +(ctx.time(tr.start + tr.duration) / 1e6).toFixed(3),
        pound: !!(kx || ky), fx: [...ctx.fx, ...fx], anims: [...ctx.anims, ...anims], compound: ctx.name });
    }
    for (const r of refs) if (r.k === 'drafts' && !seen.has(r.m.id)) {
      const sub = loadSub(r.m); if (!sub) continue;
      const fit = Math.min(W / (sub.canvas_config?.width || W), H / (sub.canvas_config?.height || H)) * sc; const parent = ctx;
      seen.add(r.m.id);
      walk(sub, { map: (x2, y2) => { const [qx, qy] = rot(x2 * fit, y2 * fit, rr); return parent.map(px + qx, py + qy); }, scale: parent.scale * fit, rot: parent.rot + rr,
        time: us => parent.time(Math.min(tr.start + tr.duration, Math.max(tr.start, tr.start + (us - st.start) / spd))), fx: [...parent.fx, ...fx], anims: [...parent.anims, ...anims],
        name: (sub.name || '') + (spd !== 1 ? `×${spd}` : '') }, seen);
      seen.delete(r.m.id);
    }
  }
}
walk(root, { map: (x, y) => [x, y], scale: 1, rot: 0, time: us => us, fx: [], anims: [], name: '' }, new Set());
out.sort((a, b) => a.t0 - b.t0);
if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify(out, null, 1));
console.log(`canvas ${root.canvas_config.width}x${root.canvas_config.height} @${root.fps}fps, ${out.length} text leaves`);
for (const o of out) console.log(`[${o.t0.toFixed(2)}–${o.t1.toFixed(2)}] "${o.text}" ${o.color}${o.colorKf ? '(kf)' : ''} xy=(${o.x},${o.y}) u=${o.units} rot=${o.rot}${o.pound ? ' POUND' : ''} | ${o.anims.join(',')} | ${o.fx.join(',')} | ${o.compound}`);
