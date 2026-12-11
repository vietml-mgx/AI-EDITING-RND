import {useEffect, useState} from 'react';
import {cancelRender, continueRender, delayRender, staticFile} from 'remotion';

// Font OFL có đủ dấu tiếng Việt (giấy phép trong public/fonts/*-OFL.txt).
// Muốn đổi font: thả file .ttf vào public/fonts và sửa danh sách này + theme.ts.
const FONTS = [
  {family: 'Lora', file: 'fonts/Lora-BoldItalic.ttf', weight: '700', style: 'italic'},
  {family: 'Work Sans', file: 'fonts/WorkSans-Regular.ttf', weight: '400', style: 'normal'},
  {family: 'Work Sans', file: 'fonts/WorkSans-Italic.ttf', weight: '400', style: 'italic'},
  {family: 'Big Shoulders', file: 'fonts/BigShoulders-Bold.ttf', weight: '700', style: 'normal'},
];

let loading: Promise<void> | null = null;

const loadFonts = () =>
  (loading ??= Promise.all(
    FONTS.map(async (f) => {
      const face = new FontFace(f.family, `url(${staticFile(f.file)})`, {weight: f.weight, style: f.style});
      await face.load();
      document.fonts.add(face);
    }),
  ).then(() => undefined));

export const useFonts = () => {
  const [handle] = useState(() => delayRender('Đang tải font'));
  useEffect(() => {
    loadFonts().then(() => continueRender(handle)).catch((e) => cancelRender(e));
  }, [handle]);
};
