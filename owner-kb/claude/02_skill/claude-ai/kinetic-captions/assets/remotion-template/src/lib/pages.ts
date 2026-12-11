import {Word, WordStyle} from './srt';

export type Run = {style: WordStyle; words: Word[]};

export type Page = {
  index: number;
  words: Word[];
  runs: Run[];
  startMs: number;
  lastEndMs: number;
  exitStartMs: number;
};

type Options = {gapMs: number; maxWords: number; exitMs: number; holdAfterMs: number; totalMs: number};

/** Gom từ thành "trang" (dựa vào khoảng lặng), rồi gom từ cùng kiểu thành "dòng" (run). */
export const buildPages = (words: Word[], o: Options): Page[] => {
  const groups: Word[][] = [];
  for (const w of words) {
    const cur = groups[groups.length - 1];
    const prev = cur?.[cur.length - 1];
    if (!cur || !prev || w.breakBefore || w.startMs - prev.endMs >= o.gapMs || cur.length >= o.maxWords) {
      groups.push([w]);
    } else {
      cur.push(w);
    }
  }

  return groups.map((g, i) => {
    const runs: Run[] = [];
    for (const w of g) {
      const last = runs[runs.length - 1];
      if (last && last.style === w.style) last.words.push(w);
      else runs.push({style: w.style, words: [w]});
    }
    const lastEndMs = g[g.length - 1].endMs;
    const next = groups[i + 1];
    const exitStartMs = next
      ? Math.min(lastEndMs + o.holdAfterMs, next[0].startMs - o.exitMs)
      : o.totalMs - o.exitMs - 120;
    return {index: i, words: g, runs, startMs: g[0].startMs, lastEndMs, exitStartMs};
  });
};
