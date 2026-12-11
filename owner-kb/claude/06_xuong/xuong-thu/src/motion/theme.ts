// viet-motion: thương hiệu của Việt, đọc từ viet.config.json. Không gõ màu hay font ở đây.
// (Bản gốc của kit đọc profile capcutctl; bộ này chạy độc lập trên Windows nên đọc config riêng.)
//
// Màu là VAI, không phải sắc độ: BRAND là khối nền sau chữ; ACCENT chỉ đánh dấu MỘT thứ trong
// mỗi shot (một từ đắt), không bao giờ là cả title hay mảng nền lớn. Một ACCENT mỗi video.

import VIET from '../../viet.config.json';

const M = VIET.mau;

export const BG = M.ink;
export const TEXT = M.text;
export const TEXT_2 = M.muted;
export const PAPER = M.paper;
export const BRAND = M.brand;
export const ACCENT = M.accent;

/** `hex` moved `amount` (0–1) of the way to `toward`: surfaces and hairlines from the roles. */
export function mix(hex: string, toward: string, amount: number): string {
	const rgb = (h: string) => [0, 2, 4].map((i) => parseInt(h.replace('#', '').slice(i, i + 2), 16));
	const [a, b] = [rgb(hex), rgb(toward)];
	return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * amount)).join(',')})`;
}
export const SURFACE = mix(BG, TEXT, 0.06);
export const HAIRLINE = mix(BG, TEXT, 0.1);

// VIỆT POP: chỉ font có dấu tiếng Việt (đã kiểm cmap). Nạp ở src/fonts.ts.
export const SANS = '"Be Vietnam Pro", sans-serif'; // POP-HERO 900/800 · CAP 700 · MICRO 500
export const STACK = 'Anton, sans-serif'; // POP-STACK, viết hoa
export const SERIF_ACCENT = 'Fraunces, serif'; // POP-ACCENT, italic 600
export const MONO = '"JetBrains Mono", monospace';
export const WEIGHT = {display: 900, body: 700} as const;

// Cỡ VIỆT POP trên khung rộng 1080 (px).
export const POP_SIZE = {
	hero: {min: 150, max: 200, def: 180},
	accent: {min: 130, max: 170, def: 150},
	stack: {min: 160, max: 320, def: 220},
	cap: {min: 56, max: 64, def: 60},
	micro: {min: 26, max: 30, def: 28},
} as const;

// Type scale cho mảnh vẽ đứng cạnh chữ VIỆT POP (giữ thứ tự và tỉ lệ; chữ dài quá `max` thì viết lại, không thu nhỏ).
export const TYPE = {
	title: {size: 96, weight: WEIGHT.display, max: 32},
	subtitle: {size: 60, weight: WEIGHT.body, max: 64},
	name: {size: 48, weight: WEIGHT.body, max: 28},
	detail: {size: 30, weight: WEIGHT.body, max: 40},
	label: {size: 24, weight: WEIGHT.body, max: 16},
} as const;

// Khoảng cách theo bội số 8.
export const MARGIN = 64;
export const GAP = 40;
export const RADIUS = 24; // chỉ cho panel media có khung; media full khung không bo góc

// Safe zone (canvas px, y hướng xuống) và 2 vùng chữ mặc định. Luôn soát lại bằng ảnh ghép lên frame thật.
export const SAFE = VIET.safe;
export const VUNG = VIET.vung;
export const CANVAS = {width: VIET.width, height: VIET.height, fps: VIET.fps};
