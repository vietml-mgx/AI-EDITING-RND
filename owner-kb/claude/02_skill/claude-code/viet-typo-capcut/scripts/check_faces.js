// READ-ONLY: check a staged typo build against face boxes (from tools/faces.ps1) — no text may cover a face.
// Usage: node check_faces.js <staging dir> <faces.json> [--pad 0.03]
// Text ink box = SFU Futura metrics × em from preview.json; face box padded by --pad (fraction of frame).
const fs = require('fs'), path = require('path');
const { loadFont, vertical } = require('./fontmetrics');
const [st, facesFile] = process.argv.slice(2); const pad = +(process.argv[process.argv.indexOf('--pad') + 1] || 0.03) || 0.03;
const pv = JSON.parse(fs.readFileSync(path.join(st, 'preview.json'), 'utf8')); const [W, H] = pv.canvas;
const faces = JSON.parse(fs.readFileSync(facesFile, 'utf8').replace(/^﻿/, '')).map(f => ({ t: f.t, faces: (Array.isArray(f.faces) ? f.faces : [f.faces]).filter(Boolean) }));
const font = loadFont(); let bad = 0;
for (const it of pv.items) {
  const em = it.em, v = vertical(it.text); const w = (font.advance(it.text) - 0.05 * [...it.text].length) * em;
  const cx = W / 2 + it.x, top = H / 2 + it.y + (pv.baseline - v.top) * em, bot = H / 2 + it.y + (pv.baseline + v.bot) * em;
  const box = { x0: (cx - w / 2) / W, x1: (cx + w / 2) / W, y0: top / H, y1: bot / H };
  const hits = faces.filter(f => f.t >= it.at && f.t < it.end).flatMap(f => f.faces.map(b => ({ t: f.t, b })))
    .filter(({ b }) => box.x0 < b.x + b.w + pad && box.x1 > b.x - pad && box.y0 < b.y + b.h + pad && box.y1 > b.y - pad);
  const out = box.x0 < 0 || box.x1 > 1 || box.y0 < 0 || box.y1 > 1;
  if (hits.length || out) { bad++; console.log(`✗ #${it.cluster} "${it.text}" ${it.at.toFixed(2)}–${it.end.toFixed(2)} box x${box.x0.toFixed(2)}-${box.x1.toFixed(2)} y${box.y0.toFixed(2)}-${box.y1.toFixed(2)}${out ? ' RA NGOÀI KHUNG' : ''}${hits.length ? ` CHẠM MẶT ${hits.length} khung (vd. t=${hits[0].t} mặt x${hits[0].b.x.toFixed(2)}-${(hits[0].b.x + hits[0].b.w).toFixed(2)} y${hits[0].b.y.toFixed(2)}-${(hits[0].b.y + hits[0].b.h).toFixed(2)})` : ''}`); }
}
console.log(bad ? `${bad} mảnh chữ chạm mặt / ra ngoài khung` : 'OK: không mảnh chữ nào chạm mặt');
process.exit(bad ? 1 : 0);
