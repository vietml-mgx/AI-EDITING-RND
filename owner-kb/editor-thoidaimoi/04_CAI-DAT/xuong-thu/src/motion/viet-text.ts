// viet-motion: đo chữ tiếng Việt bằng bảng advance/bbox thật của font (advances.json),
// để (1) chặn chữ tràn safe zone thay vì thu nhỏ cho vừa, (2) dãn dòng theo dấu thật
// (Ấ, Ệ dòng dưới không đâm vào dòng trên), (3) đặt từng từ ở vị trí cố định từ frame 0
// (không reflow khi từ sau hiện ra). Thuần hàm: cùng input → cùng output ở mọi frame.

import ADVANCES from './advances.json';
import {CANVAS, SAFE} from './theme';

export type Face = '900' | '800' | '700' | '500' | 'anton';
type Table = {upm: number; cap: number; c: Record<string, number[]>};
const T = ADVANCES as unknown as Record<Face, Table>;

// Typo metrics (USE_TYPO_METRICS bật ở cả 2 font, nên mọi nền tảng đặt baseline giống nhau).
const METRICS: Record<Face, {asc: number; desc: number}> = {
	'900': {asc: 1.0, desc: 0.265},
	'800': {asc: 1.0, desc: 0.265},
	'700': {asc: 1.0, desc: 0.265},
	'500': {asc: 1.0, desc: 0.265},
	anton: {asc: 2409 / 2048, desc: 674 / 2048},
};

export const faceOf = (weight: number): Face =>
	weight >= 900 ? '900' : weight >= 800 ? '800' : weight >= 700 ? '700' : '500';

const chars = (s: string): string[] => Array.from(s.normalize('NFC'));
const AVG: Partial<Record<Face, number>> = {};
const avgAdv = (face: Face): number => {
	if (AVG[face] === undefined) {
		const t = T[face];
		const sample = chars('ABCDEFGHIKLMNOPQRSTUVXYabcdeghiklmnopqrstuvxy');
		AVG[face] = sample.reduce((a, ch) => a + (t.c[ch]?.[0] ?? 0), 0) / sample.length;
	}
	return AVG[face] as number;
};

/** Độ rộng 1 dòng (px), không tính kerning (sai số vài px). */
export const lineWidth = (text: string, face: Face, size: number, tracking = 0): number => {
	const t = T[face];
	const cs = chars(text);
	const w = cs.reduce((a, ch) => a + (t.c[ch]?.[0] ?? avgAdv(face)), 0);
	return (w / t.upm) * size + tracking * size * Math.max(0, cs.length - 1);
};

/** Mực cao nhất trên baseline của dòng (em), tính cả dấu. */
export const lineTop = (text: string, face: Face): number => {
	const t = T[face];
	const ys = chars(text).map((ch) => t.c[ch]?.[1] ?? t.cap);
	return Math.max(t.cap, ...ys) / t.upm;
};

/** Mực thấp nhất dưới baseline của dòng (em, số dương), tính cả dấu nặng và chân chữ. */
export const lineBottom = (text: string, face: Face): number => {
	const t = T[face];
	const ys = chars(text).map((ch) => -(t.c[ch]?.[2] ?? 0));
	return Math.max(0, ...ys) / t.upm;
};

export const capHeight = (face: Face): number => T[face].cap / T[face].upm;
export const ascent = (face: Face): number => METRICS[face].asc;
export const contentHeight = (face: Face): number => METRICS[face].asc + METRICS[face].desc;

/**
 * Khoảng cách baseline giữa các dòng (em). Tối thiểu `minEm`; dãn thêm khi dấu của dòng dưới
 * cộng chân chữ của dòng trên chạm nhau (+ `gapEm`). Trần `maxEm`.
 */
export const leading = (lines: string[], face: Face, minEm = 1.12, gapEm = 0.02, maxEm = 1.5): number => {
	let lh = minEm;
	for (let i = 0; i < lines.length - 1; i++) {
		lh = Math.max(lh, lineBottom(lines[i], face) + lineTop(lines[i + 1], face) + gapEm);
	}
	return Math.min(lh, maxEm);
};

export const safeWidth = (tiktok = false): number =>
	CANVAS.width - 2 * SAFE.side - (tiktok ? SAFE.tiktokRight : 0);

/** Chữ tràn ngang thì báo lỗi, không tự thu nhỏ (luật của kit: viết lại copy, không shrink-to-fit). */
export const assertFits = (where: string, lines: string[], face: Face, size: number, tiktok = false, tracking = 0): void => {
	const max = safeWidth(tiktok);
	for (const l of lines) {
		const w = lineWidth(l, face, size, tracking);
		if (w > max) {
			const fit = Math.floor((size * max) / w);
			throw new Error(
				`[${where}] Dòng "${l}" rộng ${Math.round(w)}px, vượt vùng an toàn ${max}px. ` +
					`Viết lại ngắn hơn, xuống dòng, hoặc giảm cỡ xuống ≤ ${fit}px nếu vẫn còn trong dải cỡ VIỆT POP.`,
			);
		}
	}
};

/** Khối chữ (tính cả dấu) ra ngoài safe zone dọc thì báo lỗi. */
export const assertVertical = (where: string, top: number, bottom: number): void => {
	if (top < SAFE.top || bottom > SAFE.bottom) {
		throw new Error(
			`[${where}] Khối chữ nằm ở y ${Math.round(top)}–${Math.round(bottom)}px, ra ngoài safe zone ` +
				`(${SAFE.top}–${SAFE.bottom}px). Dời y, bớt dòng hoặc giảm cỡ.`,
		);
	}
};

export type LineLayout = {text: string; baseline: number; top: number; bottom: number; width: number};

/**
 * Xếp các dòng quanh tâm `cy`: căn theo khối chữ hoa (từ đỉnh chữ hoa dòng đầu tới baseline dòng
 * cuối), là cách căn quang học, không để dấu hay chân chữ kéo lệch. Trả về baseline từng dòng
 * và mực trên/dưới thật của cả khối (để kiểm safe zone).
 */
export const stack = (
	lines: string[],
	face: Face,
	size: number,
	cy: number,
	leadingEm?: number,
): {lines: LineLayout[]; lh: number; top: number; bottom: number} => {
	const lh = (leadingEm ?? leading(lines, face)) * size;
	const capPx = capHeight(face) * size;
	const span = capPx + (lines.length - 1) * lh;
	const first = cy - span / 2 + capPx;
	const out = lines.map((text, i) => {
		const baseline = first + i * lh;
		return {
			text,
			baseline,
			top: baseline - lineTop(text, face) * size,
			bottom: baseline + lineBottom(text, face) * size,
			width: lineWidth(text, face, size),
		};
	});
	return {
		lines: out,
		lh,
		top: Math.min(...out.map((l) => l.top)),
		bottom: Math.max(...out.map((l) => l.bottom)),
	};
};

/** So từ không phân biệt hoa thường, bỏ dấu câu ở hai đầu. */
export const sameWord = (a: string, b: string): boolean => {
	const n = (s: string) =>
		s
			.normalize('NFC')
			.toLocaleLowerCase('vi')
			.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
	return n(a) === n(b);
};
