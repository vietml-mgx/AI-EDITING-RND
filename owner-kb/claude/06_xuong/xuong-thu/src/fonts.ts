// Nạp font VIỆT POP từ public/fonts lúc render, để still trên máy này và bản xuất ở máy khác là một hình.
// Import file này đúng 1 lần (Root.tsx). Mọi font ở đây đã kiểm đủ dấu tiếng Việt (ĐỪNG ẤỔỆẶỮ ơư ỹỵ).
// Thêm font mới: chỉ thêm font có bộ dấu tiếng Việt, kiểm cmap trước, rồi sinh lại src/motion/advances.json.

import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

type Face = {family: string; file: string; weight: string; style?: 'normal' | 'italic'};

const FACES: Face[] = [
	{family: 'Be Vietnam Pro', file: 'BeVietnamPro-Medium.ttf', weight: '500'}, // MICRO
	{family: 'Be Vietnam Pro', file: 'BeVietnamPro-Bold.ttf', weight: '700'}, // CAP
	{family: 'Be Vietnam Pro', file: 'BeVietnamPro-ExtraBold.ttf', weight: '800'}, // POP-HERO
	{family: 'Be Vietnam Pro', file: 'BeVietnamPro-Black.ttf', weight: '900'}, // POP-HERO
	{family: 'Anton', file: 'Anton-Regular.ttf', weight: '400'}, // POP-STACK
	{family: 'Fraunces', file: 'Fraunces-Italic-VF.ttf', weight: '100 900', style: 'italic'}, // POP-ACCENT (italic 600)
	{family: 'JetBrains Mono', file: 'JetBrainsMono-VF.ttf', weight: '100 800'}, // mono cho Terminal
	// SFU Futura (Việt để sẵn 2026-11-11, đủ dấu tiếng Việt; thiếu mũi tên/✓ → vẽ SVG)
	{family: 'SFU Futura', file: 'SFUFuturaRegular.TTF', weight: '400'},
	{family: 'SFU Futura', file: 'SFUFuturaObliqueTTF.TTF', weight: '400', style: 'italic'},
	{family: 'SFU Futura', file: 'SFUFuturaBold.TTF', weight: '700'},
	{family: 'SFU Futura', file: 'SFUFuturaBoldOblique.TTF', weight: '700', style: 'italic'},
	{family: 'SFU Futura', file: 'SFUFuturaHeavy.TTF', weight: '900'},
	{family: 'SFU Futura', file: 'SFUFuturaHeavyOblique.TTF', weight: '900', style: 'italic'},
];

/** Promise xong khi MỌI font đã nạp (dùng cho texture canvas trong cảnh three: vẽ chữ trước lúc này sẽ dính font mặc định). */
export const FONTS_READY: Promise<unknown> = Promise.all(
	FACES.map((f) =>
		loadFont({
			family: f.family,
			url: staticFile(`fonts/${f.file}`),
			weight: f.weight,
			style: f.style ?? 'normal',
			format: 'truetype',
		}),
	),
);
