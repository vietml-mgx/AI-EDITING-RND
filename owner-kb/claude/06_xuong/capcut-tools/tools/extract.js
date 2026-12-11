// READ-ONLY extractor for a CapCut timeline (recurses into compound clips). Prints one line per segment with
// timing, source range, transform/scale/rotation/alpha, crop, masks, effects, filters, animations, keyframes, text.
// Usage: node extract.js <draft_content.json> <projectRoot> [--depth N]
const fs = require('fs'), path = require('path');
const [file, projectRoot] = process.argv.slice(2);
const MAXD = process.argv.includes('--depth') ? +process.argv[process.argv.indexOf('--depth') + 1] : 3;
const root = JSON.parse(fs.readFileSync(file, 'utf8'));
const ms = us => (us / 1e6).toFixed(2);
const r = (x, n = 3) => (typeof x === 'number' ? +x.toFixed(n) : x);
const GLOBAL = {}; for (const m of root.materials.drafts || []) GLOBAL[m.id] = m;
const idxOf = d => { const o = {}; for (const [k, a] of Object.entries(d.materials || {})) if (Array.isArray(a)) for (const m of a) if (m?.id) o[m.id] = { k, m }; return o; };
function loadSub(m) {
  if (m.draft && (m.draft.tracks || []).length) return m.draft;
  const rel = (m.draft_file_path || '').replace(/^##_draftpath_placeholder_[^#]+_##[\\/]*/, ''); if (!rel) return null;
  const fp = path.isAbsolute(rel) ? rel : path.join(projectRoot, rel);
  try { return JSON.parse(fs.readFileSync(fs.existsSync(fp) && fs.statSync(fp).isDirectory() ? path.join(fp, 'draft_content.json') : fp, 'utf8')); } catch { return null; }
}
function refStr(x) {
  const m = x.m;
  switch (x.k) {
    case 'material_animations': { const a = (m.animations || []).map(a => `${a.type}:${a.name}(${Math.round(a.duration / 1000)}ms)`); return a.length ? 'anim[' + a.join(' ') + ']' : null; }
    case 'speeds': return m.speed !== 1 || m.curve_speed ? `speed×${r(m.speed)}${m.curve_speed ? ' curve' : ''}` : null;
    case 'transitions': return `trans:${m.name}(${Math.round(m.duration / 1000)}ms)`;
    case 'effects': case 'video_effects': return `fx:${m.name}` + ((m.adjust_params || []).length ? '{' + m.adjust_params.map(p => p.name.replace('effects_adjust_', '') + '=' + r(p.value, 2)).join(',') + '}' : '') + (m.effect_mask ? ' mask' : '');
    case 'common_mask': case 'masks': { const c = m.config || {}; return `MASK:${m.name || m.resource_type}{w=${r(c.width, 2)} h=${r(c.height, 2)} cx=${r(c.centerX, 2)} cy=${r(c.centerY, 2)} rot=${r(c.rotation, 1)} feather=${r(c.feather, 2)} round=${r(c.roundCorner, 2)} inv=${c.invert}}`; }
    case 'canvases': return m.type && m.type !== 'canvas_color' ? `canvas:${m.type}${m.blur ? ' blur=' + r(m.blur, 2) : ''}` : null;
    case 'filters': return `filter:${m.name}`;
    case 'hsl': return 'hsl'; case 'color_curves': return 'curves';
    case 'audio_fades': return `afade(${Math.round(m.fade_in_duration / 1000)}/${Math.round(m.fade_out_duration / 1000)})`;
    case 'beats': case 'sound_channel_mappings': case 'material_colors': case 'vocal_separations': case 'placeholder_infos': case 'loudnesses': case 'realtime_denoises': return m.is_denoise ? 'denoise' : null;
    default: return null;
  }
}
function kfStr(s) { return (s.common_keyframes || []).map(k => `KF.${k.property_type.replace('KFType', '')}[` + (k.keyframe_list || []).map(p => `${ms(p.time_offset)}=${(p.values || []).map(v => r(v, 3)).join('/')}`).join(' ') + ']').join(' '); }
function walk(d, depth, label) {
  const ix = idxOf(d);
  console.log(`${'  '.repeat(depth)}== ${label} ${d.canvas_config?.width}x${d.canvas_config?.height} @${d.fps} dur=${ms(d.duration)}`);
  d.tracks.forEach((t, ti) => {
    if (!t.segments.length) return;
    console.log(`${'  '.repeat(depth)}-- #${ti} ${t.type}${t.flag ? ' flag' + t.flag : ''}${t.attribute ? ' attr' + t.attribute : ''}`);
    for (const s of t.segments) {
      const x = ix[s.material_id]; const m = x?.m || {}; const tr = s.target_timerange, st = s.source_timerange;
      let what = x ? x.k : '?';
      if (x?.k === 'videos') what = `${m.type}:${/combination/.test(m.path || '') ? 'COMPOUND' : path.basename(m.path || m.material_name || '')}`;
      else if (x?.k === 'texts') { let c = {}; try { c = JSON.parse(m.content); } catch {} const st0 = (c.styles || [])[0] || {}; const col = st0.fill?.content?.solid?.color; what = `TEXT"${(c.text || '').replace(/\n/g, '⏎')}" size=${st0.size} font=${path.basename(st0.font?.path || m.font_path || '')} col=${col ? col.map(v => r(v, 2)).join(',') : m.text_color} bold=${!!st0.bold}${(st0.strokes || []).length ? ' stroke' : ''}${(st0.shadows || []).length ? ' shadow' : ''}${m.background_alpha ? ' bg' : ''} align=${m.alignment}${m.type === 'subtitle' ? ' SUB' : ''}`; }
      else if (x?.k === 'audios') what = `audio:${m.name || path.basename(m.path || '')}`;
      else if (x) what = `${x.k}:${m.name || m.type || ''}`;
      const c = s.clip || {}; const refs = (s.extra_material_refs || []).map(rr => ix[rr] || (GLOBAL[rr] ? { k: 'drafts', m: GLOBAL[rr] } : null)).filter(Boolean);
      const extras = refs.map(refStr).filter(Boolean);
      const crop = x?.k === 'videos' && m.crop && (m.crop.upper_left_x || m.crop.upper_left_y || m.crop.lower_right_x !== 1 || m.crop.lower_right_y !== 1) ? ` crop(${r(m.crop.upper_left_x, 2)},${r(m.crop.upper_left_y, 2)}-${r(m.crop.lower_right_x, 2)},${r(m.crop.lower_right_y, 2)})` : '';
      const geo = c.transform ? ` pos(${r(c.transform.x)},${r(c.transform.y)}) sc${r(c.scale?.x)}${c.rotation ? ' rot' + r(c.rotation, 1) : ''}${c.alpha !== undefined && c.alpha !== 1 ? ' a' + r(c.alpha, 2) : ''}${c.flip?.horizontal ? ' flipH' : ''}` : '';
      console.log(`${'  '.repeat(depth + 1)}[${ms(tr.start)}+${ms(tr.duration)}] ${what}${st ? ` src${ms(st.start)}` : ''}${s.speed && s.speed !== 1 ? ' spd' + r(s.speed) : ''}${t.type === 'audio' || s.volume !== 1 ? ' vol' + r(s.volume, 2) : ''}${geo}${crop}${s.blend_mode ? ' blend' : ''} ${extras.join(' ')} ${kfStr(s)}`.replace(/\s+$/, ''));
      if (depth < MAXD) for (const rr of refs) if (rr.k === 'drafts') { const sub = loadSub(rr.m); if (sub) walk(sub, depth + 2, 'compound "' + (sub.name || '') + '"'); }
    }
  });
}
walk(root, 0, path.basename(path.dirname(file)));
