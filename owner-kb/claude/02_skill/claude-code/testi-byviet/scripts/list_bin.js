// READ-ONLY: list the project's Import bin (Media tab) + which files Việt's other timelines already use as B-roll
//   node list_bin.js --project "<dir>" [--out bin.txt]  (+ one path per line in bin_paths.txt next to --out, for scan_frames.js)
const fs = require('fs'), path = require('path');
const A = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith('--')) { A[process.argv[i].slice(2)] = process.argv[i + 1]; i++; }
const P = A.project.replace(/\\/g, '/'), read = f => JSON.parse(fs.readFileSync(f, 'utf8').replace(/^﻿/, ''));
const META = read(P + '/draft_meta_info.json'), BIN = META.draft_materials.find(x => x.type === 0)?.value || [];
const pj = read(P + '/Timelines/project.json'), used = {};
for (const t of pj.timelines) { try { const d = read(`${P}/Timelines/${t.id}/draft_content.json`); for (const v of d.materials.videos || []) if (v.path) (used[path.basename(v.path)] ||= new Set()).add(t.name); } catch { } }
const rows = BIN.map(b => `${b.extra_info}\t${(b.duration / 1e6).toFixed(1)}s\t${b.width}x${b.height}\t${used[b.extra_info] ? 'dùng ở: ' + [...used[b.extra_info]].join(', ') : ''}\t${b.file_Path}`);
console.log(`${BIN.length} file trong Import`); console.log(rows.join('\n'));
if (A.out) { fs.writeFileSync(A.out, rows.join('\n')); fs.writeFileSync(path.join(path.dirname(A.out), 'bin_paths.txt'), BIN.filter(b => /\.(mp4|mov)$/i.test(b.file_Path)).map(b => b.file_Path).join('\n')); }
