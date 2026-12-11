// READ-ONLY consistency check of a staging build: every subdraft folder referenced (in the new timeline and,
// recursively, inside copied subdrafts) must exist either in staging or in the target project; ids must be unique.
// Usage: node check_staging.js <staging dir> [<project dir>]
const fs = require('fs'), path = require('path');
const [st, proj] = process.argv.slice(2);
const info = JSON.parse(fs.readFileSync(path.join(st, 'build_info.json'), 'utf8'));
const re = /subdraft[\\/]+([0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12})/g;
const files = [path.join(st, 'Timelines', info.timelineId, 'draft_content.json')];
const seen = new Set(); let missing = 0, inStaging = 0, inProject = 0;
while (files.length) {
  const f = files.pop(); const txt = fs.readFileSync(f, 'utf8');
  for (const m of txt.matchAll(re)) {
    const id = m[1]; if (seen.has(id)) continue; seen.add(id);
    const a = path.join(st, 'subdraft', id), b = proj ? path.join(proj, 'subdraft', id) : null;
    if (fs.existsSync(a)) { inStaging++; const c = path.join(a, 'draft_content.json'); if (fs.existsSync(c)) files.push(c); }
    else if (b && fs.existsSync(b)) inProject++;
    else { missing++; console.log('MISSING subdraft', id, 'referenced in', path.relative(st, f)); }
  }
}
// duplicate segment / material ids inside the new timeline
const d = JSON.parse(fs.readFileSync(path.join(st, 'Timelines', info.timelineId, 'draft_content.json'), 'utf8'));
const ids = new Map(); const add = (id, w) => ids.set(id, (ids.get(id) || []).concat(w));
for (const t of d.tracks) { add(t.id, 'track'); for (const s of t.segments) add(s.id, 'segment'); }
for (const [k, arr] of Object.entries(d.materials)) if (Array.isArray(arr)) for (const m of arr) if (m?.id) add(m.id, k);
const dup = [...ids.entries()].filter(([, v]) => v.length > 1);
console.log(`subdraft refs: ${seen.size} (staging ${inStaging}, project ${inProject}, missing ${missing}); duplicate ids: ${dup.length}`);
for (const [id, v] of dup.slice(0, 5)) console.log('  dup', id, v.join(','));
process.exit(missing || dup.length ? 1 : 0);
