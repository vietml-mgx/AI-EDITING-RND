// SFU Futura metrics without external deps: advance widths from the TTF (cmap format 4 + hmtx),
// vertical ink extents from measured classes (GDI+ measurements of SFU Futura, 2026-11-08).
// All values in em. Baseline-relative: top = height above baseline, bottom = depth below baseline.
const fs = require('fs'), path = require('path');
const DEFAULT_FONT = path.join(process.env.LOCALAPPDATA || '', 'Microsoft', 'Windows', 'Fonts', 'SFUFuturaRegular.TTF');

function loadFont(p = DEFAULT_FONT) {
  const b = fs.readFileSync(p);
  const T = {}; const n = b.readUInt16BE(4);
  for (let i = 0; i < n; i++) { const o = 12 + i * 16; T[b.toString('ascii', o, o + 4)] = b.readUInt32BE(o + 8); }
  const upm = b.readUInt16BE(T.head + 18);
  const nH = b.readUInt16BE(T.hhea + 34);
  const adv = g => b.readUInt16BE(T.hmtx + 4 * Math.min(g, nH - 1));
  let sub = null; const ns = b.readUInt16BE(T.cmap + 2);
  for (let i = 0; i < ns; i++) {
    const pid = b.readUInt16BE(T.cmap + 4 + i * 8), eid = b.readUInt16BE(T.cmap + 6 + i * 8), off = b.readUInt32BE(T.cmap + 8 + i * 8);
    if ((pid === 3 && (eid === 1 || eid === 10)) || pid === 0) if (b.readUInt16BE(T.cmap + off) === 4) { sub = T.cmap + off; break; }
  }
  if (!sub) throw new Error('no cmap format 4 in ' + p);
  const segX2 = b.readUInt16BE(sub + 6), endO = sub + 14, startO = endO + segX2 + 2, deltaO = startO + segX2, rangeO = deltaO + segX2;
  const glyph = c => {
    for (let i = 0; i < segX2 / 2; i++) {
      const end = b.readUInt16BE(endO + 2 * i); if (c > end) continue;
      const start = b.readUInt16BE(startO + 2 * i); if (c < start) return 0;
      const delta = b.readInt16BE(deltaO + 2 * i), ro = b.readUInt16BE(rangeO + 2 * i);
      if (ro === 0) return (c + delta) & 0xffff;
      const gi = b.readUInt16BE(rangeO + 2 * i + ro + 2 * (c - start)); return gi ? (gi + delta) & 0xffff : 0;
    }
    return 0;
  };
  const advance = s => { let w = 0; for (const ch of s.normalize('NFC')) w += adv(glyph(ch.codePointAt(0))); return w / upm; };
  return { upm, advance };
}

// vertical classes (em above / below baseline), measured on SFU Futura Regular
const ASC = 0.868, T_TOP = 0.647, X_TOP = 0.48, I_TOP = 0.70, MARK1 = 0.73, MARK2 = 0.95, HORN = 0.54, DESC = 0.268, DOT_BELOW = 0.174;
function vertical(s) {
  let top = 0, bot = 0;
  for (const ch of s.normalize('NFC')) {
    if (/\s/.test(ch)) continue;
    const d = ch.normalize('NFD'); const base = d[0]; const marks = [...d.slice(1)];
    const above = marks.filter(m => /[̀́̃̉̂̆]/.test(m)).length;
    let t = X_TOP;
    if (/[A-ZĐ0-9bdfhklđ&]/.test(base) || /[ÀÁẢÃẠĂẮẰẲẴẶÂẤẦẨẪẬÈÉẺẼẸÊẾỀỂỄỆÌÍỈĨỊÒÓỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÙÚỦŨỤƯỨỪỬỮỰỲÝỶỸỴ]/.test(ch)) t = ASC;
    else if (base === 't') t = T_TOP; else if (/[ij]/.test(base)) t = I_TOP;
    if (marks.includes('̛')) t = Math.max(t, HORN);
    if (above === 1) t = Math.max(t, MARK1); if (above >= 2) t = Math.max(t, MARK2);
    if (/[A-Z]/.test(base) && above) t = Math.max(t, 1.0);
    let bt = 0; if (/[gjpqy,;]/.test(base)) bt = DESC; else if (marks.includes('̣')) bt = DOT_BELOW;
    top = Math.max(top, t); bot = Math.max(bot, bt);
  }
  return { top, bot };
}
module.exports = { loadFont, vertical, DEFAULT_FONT };

if (require.main === module) {
  const f = loadFont(process.argv[2] && fs.existsSync(process.argv[2]) ? process.argv[2] : DEFAULT_FONT);
  for (const s of process.argv.slice(2).filter(x => !fs.existsSync(x))) { const v = vertical(s); console.log(`${s}\tadv=${f.advance(s).toFixed(3)}em\ttop=${v.top}\tbot=${v.bot}`); }
}
