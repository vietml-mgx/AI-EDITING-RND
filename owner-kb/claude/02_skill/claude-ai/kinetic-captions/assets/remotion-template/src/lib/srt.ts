export type WordStyle = 'normal' | 'key' | 'depth';

export type Word = {
  text: string;
  startMs: number;
  endMs: number;
  style: WordStyle;
  breakBefore?: boolean; // từ đầu của 1 cue nhiều chữ (SRT theo câu) => luôn mở trang mới
};

const toMs = (t: string): number => {
  const [hms, ms = '0'] = t.trim().replace('.', ',').split(',');
  const [h, m, s] = hms.split(':').map(Number);
  return ((h * 60 + m) * 60 + s) * 1000 + Number(ms);
};

/**
 * Đọc SRT. Mỗi cue nên là 1 từ (word-level). Nếu cue chứa nhiều từ
 * (ví dụ SRT theo câu), thời gian được chia đều theo độ dài từng từ.
 *   <i>từ</i> -> từ khoá      <b>từ</b> -> từ khoá chiều sâu
 */
export const parseSrt = (raw: string): Word[] =>
  raw
    .replace(/\r/g, '')
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean)
    .flatMap((block) => {
      const lines = block.split('\n');
      const timeIdx = lines.findIndex((l) => l.includes('-->'));
      if (timeIdx < 0) return [];
      const [a, b] = lines[timeIdx].split('-->');
      const body = lines.slice(timeIdx + 1).join(' ').trim();
      const style: WordStyle = /<b>/i.test(body) ? 'depth' : /<i>/i.test(body) ? 'key' : 'normal';
      const tokens = body.replace(/<[^>]+>/g, '').trim().split(/\s+/).map((t) => t.replace(/[.,;:]+$/, '')).filter(Boolean);
      const start = toMs(a);
      const end = toMs(b);
      const totalLen = tokens.reduce((s, t) => s + t.length, 0) || 1;
      let cursor = start;
      return tokens.map((text, i) => {
        const d = ((end - start) * text.length) / totalLen;
        const w: Word = {text, startMs: cursor, endMs: cursor + d, style, breakBefore: i === 0 && tokens.length > 1};
        cursor += d;
        return w;
      });
    });
