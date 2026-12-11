#!/usr/bin/env node
/*
 vi-font-check.js — kiểm font có đủ chữ tiếng Việt không (đọc bảng cmap trong file .ttf/.otf, KHÔNG cài font, KHÔNG mạng).
 PURPOSE : gói lại 2 script của TYPE LAB (type-lab/research/2026-12-11_cycle02-type-cards/notes/tool_font-vi-coverage.js
           + tool_render-vi-specimen.ps1) thành 1 công cụ dùng chung cho agent: input là FILE font có sẵn, không tải từ GitHub.
 INPUTS  : node vi-font-check.js <file-or-folder> [...more] [--json out.json]
 OUTPUTS : stdout: PASS/FAIL | font | cmap | thiếu VI (/178 = 89 chữ thường + 89 hoa) | ký tự thiếu | dấu tổ hợp U+0300/0301/0303/0309/0323; --json ghi chi tiết.
 DEPENDS : Node.js >= 18 (đã chạy v24.22.3). Render ảnh mẫu: Render-ViSpecimen.ps1 (PowerShell 5.1 + System.Drawing).
 USAGE   : node vi-font-check.js C:\Windows\Fonts\arial.ttf "D:\fonts\Jost[wght].ttf" --json D:\...\vi-check.json
 LIMITS  : chỉ đọc cmap format 4 và 12 (đủ cho hầu hết TTF/OTF); KHÔNG đọc .ttc/.woff/.woff2; có glyph trong cmap ≠ dấu đặt đúng chỗ
           (cần render và nhìn: dấu chồng, dấu chạm dòng trên) → luôn kèm ảnh specimen cho font mới.
 CREDIT  : thuật toán đọc cmap lấy từ tool_font-vi-coverage.js của TYPE LAB (2026-12-11), viết lại cho file local.
*/
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const VI_LOWER = 'aăâbcdđeêghiklmnoôơpqrstuưvxyáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ';
const VI_ALL = [...new Set([...VI_LOWER, ...VI_LOWER.toUpperCase()])].map(c => c.codePointAt(0));
const COMBINING = [0x300, 0x301, 0x303, 0x309, 0x323];

function cmapSet(buf) {
  const sig = buf.toString('ascii', 0, 4);
  if (sig === 'ttcf') throw new Error('TTC collection not supported');
  if (sig === 'wOFF' || sig === 'wOF2') throw new Error('WOFF not supported');
  const n = buf.readUInt16BE(4); let off = -1;
  for (let i = 0; i < n; i++) { const r = 12 + i * 16; if (buf.toString('ascii', r, r + 4) === 'cmap') off = buf.readUInt32BE(r + 8); }
  if (off < 0) throw new Error('no cmap table');
  const nt = buf.readUInt16BE(off + 2); const set = new Set();
  for (let i = 0; i < nt; i++) {
    const r = off + 4 + i * 8; const so = off + buf.readUInt32BE(r + 4); const f = buf.readUInt16BE(so);
    if (f === 12) {
      const ng = buf.readUInt32BE(so + 12);
      for (let g = 0; g < ng; g++) { const q = so + 16 + g * 12; const a = buf.readUInt32BE(q), b = buf.readUInt32BE(q + 4), gid = buf.readUInt32BE(q + 8); for (let c = a; c <= b; c++) if (gid + (c - a)) set.add(c); }
    } else if (f === 4) {
      const segX2 = buf.readUInt16BE(so + 6); const ends = so + 14, starts = ends + segX2 + 2, deltas = starts + segX2, ros = deltas + segX2;
      for (let k = 0; k < segX2 / 2; k++) {
        const e = buf.readUInt16BE(ends + 2 * k), st = buf.readUInt16BE(starts + 2 * k), d = buf.readInt16BE(deltas + 2 * k), ro = buf.readUInt16BE(ros + 2 * k);
        for (let c = st; c <= e && c !== 0xFFFF; c++) {
          let gid; if (ro === 0) gid = (c + d) & 0xFFFF; else { gid = buf.readUInt16BE(ros + 2 * k + ro + 2 * (c - st)); if (gid) gid = (gid + d) & 0xFFFF; }
          if (gid) set.add(c);
        }
      }
    }
  }
  return set;
}

function files(args) {
  const out = [];
  for (const a of args) {
    if (!fs.existsSync(a)) { out.push({ missing: a }); continue; }
    if (fs.statSync(a).isDirectory()) for (const f of fs.readdirSync(a)) { if (/\.(ttf|otf)$/i.test(f)) out.push(path.join(a, f)); }
    else out.push(a);
  }
  return out;
}

const argv = process.argv.slice(2); let jsonOut = null;
const ji = argv.indexOf('--json'); if (ji >= 0) { jsonOut = argv[ji + 1]; argv.splice(ji, 2); }
if (!argv.length) { console.error('usage: node vi-font-check.js <font-or-folder>... [--json out.json]'); process.exit(2); }
const rows = [];
for (const f of files(argv)) {
  if (f.missing) { rows.push({ file: f.missing, error: 'not found' }); continue; }
  try {
    const buf = fs.readFileSync(f); const set = cmapSet(buf);
    const miss = VI_ALL.filter(c => !set.has(c));
    rows.push({ file: f, bytes: buf.length, sha256: crypto.createHash('sha256').update(buf).digest('hex'), cmap: set.size,
      vi_total: VI_ALL.length, vi_missing: miss.length, vi_missing_chars: String.fromCodePoint(...miss.slice(0, 60)),
      combining: COMBINING.map(c => set.has(c) ? 1 : 0).join(''), pass: miss.length === 0 });
  } catch (e) { rows.push({ file: f, error: String(e.message || e) }); }
}
for (const r of rows) console.log(r.error ? ' ERROR  ' + path.basename(r.file) + ': ' + r.error
  : ' ' + (r.pass ? 'PASS' : 'FAIL') + '  ' + path.basename(r.file) + '  cmap=' + r.cmap + '  vi_missing=' + r.vi_missing + '/' + r.vi_total + ' ' + r.vi_missing_chars + '  combining=' + r.combining);
if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify(rows, null, 1));
process.exit(rows.some(r => r.error) ? 1 : 0);
