import {useEffect, useState} from 'react';
import {cancelRender, continueRender, delayRender, staticFile} from 'remotion';
import {parseSrt, Word} from './srt';

/** Tải file SRT trong public/ — Remotion sẽ đợi tải xong mới render. */
export const useCaptions = (file: string): Word[] => {
  const [words, setWords] = useState<Word[]>([]);
  const [handle] = useState(() => delayRender(`Đang tải ${file}`));

  useEffect(() => {
    fetch(staticFile(file))
      .then((r) => r.text())
      .then((text) => {
        setWords(parseSrt(text));
        continueRender(handle);
      })
      .catch((err) => cancelRender(err));
  }, [file, handle]);

  return words;
};
