// Resolve "DỰNG TYPO: <name or path>" to a CapCut project folder.
// Reads ONLY the folder names and the "draft_name" field of each draft_meta_info.json (nothing else of other projects).
// Usage: node find_project.js "<name or full path>" [--root "G:\Duc Viet\setup\CapCut Drafts"]
const fs = require('fs'), path = require('path');
const q = (process.argv[2] || '').normalize('NFC').trim(); const ri = process.argv.indexOf('--root');
const ROOT = ri > 0 ? process.argv[ri + 1] : 'G:/Duc Viet/setup/CapCut Drafts';
const ok = d => fs.existsSync(path.join(d, 'Timelines', 'project.json'));
if (q && fs.existsSync(q) && ok(q)) { console.log(path.resolve(q)); process.exit(0); }
const hits = [];
for (const e of fs.readdirSync(ROOT, { withFileTypes: true })) {
  if (!e.isDirectory()) continue; const dir = path.join(ROOT, e.name); let name = '';
  try { const m = fs.readFileSync(path.join(dir, 'draft_meta_info.json'), 'utf8').match(/"draft_name"\s*:\s*"((?:[^"\\]|\\.)*)"/); if (m) name = JSON.parse('"' + m[1] + '"'); } catch {}
  const folder = e.name.normalize('NFC'), disp = name.normalize('NFC');
  if (folder.toLowerCase() === q.toLowerCase() || disp.toLowerCase() === q.toLowerCase()) hits.push({ dir, folder, disp, exact: true });
  else if (q && (folder.toLowerCase().includes(q.toLowerCase()) || disp.toLowerCase().includes(q.toLowerCase()))) hits.push({ dir, folder, disp, exact: false });
}
const exact = hits.filter(h => h.exact);
const res = exact.length ? exact : hits;
if (res.length === 1 && ok(res[0].dir)) { console.log(res[0].dir); process.exit(0); }
console.error(res.length ? 'Nhiều project khớp — hỏi Việt chọn:' : 'Không thấy project: ' + q);
for (const h of res) console.error(`  "${h.disp}"  ->  ${h.dir}`);
process.exit(1);
