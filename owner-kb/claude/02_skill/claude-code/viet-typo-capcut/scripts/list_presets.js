// READ-ONLY: list Việt's My Preset combination presets usable as typography (compound with text).
// Usage: node list_presets.js [presetLibDir]
const fs = require('fs'), path = require('path');
const LIB = process.argv[2] || 'G:/Duc Viet/setup/Preset/JianyingPro Presets';
const dir = path.join(LIB, 'Combination', 'Presets');
for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
  if (!e.isDirectory()) continue; const f = path.join(dir, e.name, 'preset_draft', 'draft_content.json'); if (!fs.existsSync(f)) continue;
  try {
    const pd = JSON.parse(fs.readFileSync(f, 'utf8')); const dm = (pd.materials.drafts || [])[0]; const inner = dm?.draft;
    const texts = (inner?.materials?.texts || []).map(m => { try { const c = JSON.parse(m.content); return `"${c.text}" size ${c.styles?.[0]?.size}`; } catch { return '?'; } });
    const seg = inner?.tracks.flatMap(t => t.segments).find(s => inner.materials.texts?.some(m => m.id === s.material_id));
    const kf = (seg?.common_keyframes || []).map(k => k.property_type.replace('KFType', '')).join('+');
    const fx = [...(inner?.materials?.effects || []), ...(inner?.materials?.video_effects || [])].map(m => m.name).join('+');
    console.log(`${e.name.padEnd(28)} ${texts.length ? 'chữ: ' + texts.join(', ') : '(không có chữ — không dùng làm typo)'}${kf ? ' | KF ' + kf : ''}${fx ? ' | fx ' + fx : ''} | ${((inner?.duration || 0) / 1e6).toFixed(0)}s`);
  } catch (err) { console.log(`${e.name.padEnd(28)} (lỗi đọc: ${err.message})`); }
}
