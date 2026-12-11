// viet-motion: bảng màu "hành trình" bằng poline (meodai/poline, MIT) — vẽ đường giữa các màu neo trong toạ độ cực,
// rồi lấy màu dọc đường đó. Dùng cho: dải màu (ramp) cùng họ, gradient, và ĐỔI MÀU THEO FRAME (colorAt(t)).
//
// Luật:
// - LUÔN truyền màu neo (anchors). poline chỉ random khi không có neo → không bao giờ để trống (Remotion phải deterministic).
// - Màu neo lấy từ brand / viet.config.json / Việt chốt. Không tự chế màu brand.
// - Đổi màu theo thời gian là "chuyển động bằng ánh sáng/màu" — hợp cho vòng lặp nền chậm (không vướng driftOk như dời vị trí).
// - Gradient CSS: nội suy `in oklch` để vùng giữa không bị xám bùn.

import {Poline, positionFunctions, type PositionFunction} from 'poline';

export type HSL = [number, number, number]; // h 0–360, s 0–1, l 0–1

export const hexToHsl = (hex: string): HSL => {
	const n = parseInt(hex.replace('#', ''), 16);
	const r = ((n >> 16) & 255) / 255;
	const g = ((n >> 8) & 255) / 255;
	const b = (n & 255) / 255;
	const mx = Math.max(r, g, b);
	const mn = Math.min(r, g, b);
	const l = (mx + mn) / 2;
	let h = 0;
	let s = 0;
	if (mx !== mn) {
		const d = mx - mn;
		s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
		h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
		h *= 60;
	}
	return [h, s, l];
};

/** CSS hsl có alpha: `hsl(h s% l% / a)` */
export const hsl = (c: HSL, alpha = 1): string =>
	`hsl(${c[0].toFixed(1)} ${(c[1] * 100).toFixed(1)}% ${(c[2] * 100).toFixed(1)}% / ${alpha.toFixed(3)})`;

export type Shape = 'thang' | 'cung' | 'em';
// thang = cả 3 trục cùng hàm → đường thẳng giữa các neo
// cung  = mỗi trục 1 hàm khác nhau → đường cong (giữ hue gốc lâu hơn rồi mới chuyển) — đẹp cho gradient brand
// em    = smoothstep cả 3 trục → dồn màu về 2 đầu, giữa chuyển nhanh
const SHAPES: Record<Shape, [PositionFunction, PositionFunction, PositionFunction]> = {
	thang: [positionFunctions.sinusoidalPosition, positionFunctions.sinusoidalPosition, positionFunctions.sinusoidalPosition],
	cung: [positionFunctions.sinusoidalPosition, positionFunctions.quadraticPosition, positionFunctions.linearPosition],
	em: [positionFunctions.smoothStepPosition, positionFunctions.smoothStepPosition, positionFunctions.smoothStepPosition],
};

const cache = new Map<string, Poline>();
/** Một "hành trình màu" qua các màu neo (hex). Được cache: gọi mỗi frame không tốn. */
export const journey = (anchors: string[], points = 6, shape: Shape = 'cung', closed = false): Poline => {
	if (anchors.length < 2) throw new Error('[palette] Cần ít nhất 2 màu neo.');
	const key = `${anchors.join(',')}|${points}|${shape}|${closed}`;
	const hit = cache.get(key);
	if (hit) return hit;
	const [fx, fy, fz] = SHAPES[shape];
	const p = new Poline({
		anchorColors: anchors.map(hexToHsl),
		numPoints: points,
		positionFunctionX: fx,
		positionFunctionY: fy,
		positionFunctionZ: fz,
		closedLoop: closed,
	});
	cache.set(key, p);
	return p;
};

/** Dải màu cùng họ (HSL) — gồm cả 2 đầu neo. */
export const ramp = (anchors: string[], points = 6, shape: Shape = 'cung'): HSL[] =>
	journey(anchors, points, shape).colors as HSL[];

/** Màu tại vị trí t (0–1) dọc toàn hành trình. Dùng cho đổi màu theo frame: colorAt(A, progress(...)). */
export const colorAt = (anchors: string[], t: number, shape: Shape = 'cung'): HSL =>
	journey(anchors, 6, shape).getColorAt(Math.min(1, Math.max(0, t))).hsl as HSL;

/** Gradient CSS nội suy oklch, lấy n điểm dọc hành trình. */
export const gradientCss = (anchors: string[], n = 6, dir = '180deg', shape: Shape = 'cung', alpha = 1): string =>
	`linear-gradient(${dir} in oklch, ${ramp(anchors, Math.max(1, n - 2), shape)
		.map((c) => hsl(c, alpha))
		.join(', ')})`;

/* ── bảng màu đã chốt ──────────────────────────────────────────────────── */
// MagentX / AI Media Mastery (Việt chốt 2026-11-09): nền #022A32, nhấn #00F7A9.
export const MAGENTX = ['#022A32', '#00F7A9'];
