// o4 · phần dùng chung của S6 (đồng hồ LED, three) và S7 (ghi chú, DOM):
//  - hình học số LED 7 đoạn (vẽ được cả lên canvas texture lẫn SVG → hai cảnh ra CÙNG một dãy số)
//  - giá trị đồng hồ theo frame (xáo rồi chốt 02:00)
//  - đường camera S6 là hàm thuần của frame + phép chiếu dãy LED ra px màn hình
//    → S7 đặt dãy 02:00 đúng chỗ, đúng cỡ ở frame 0 (match cut).
import * as THREE from 'three';
import {Easing} from 'remotion';
import {P, c01, mix, rnd} from './kit';

export type Pt = [number, number];

/* ───────────── số 7 đoạn ───────────── */
const DW = 1; // bề rộng 1 chữ số
export const LED_H = 1.86; // chiều cao chữ số
const TH = 0.165; // bề dày đoạn
const GAP = 0.028;
const SLANT = 0.085; // nghiêng phải
const SP = 0.4; // khe giữa 2 chữ số
const CW = 0.3; // ô dấu hai chấm
const CSP = 0.3; // khe quanh dấu hai chấm

const hseg = (cy: number): Pt[] => {
	const h = TH / 2;
	const x0 = h + GAP;
	const x1 = DW - h - GAP;
	return [
		[x0, cy],
		[x0 + h, cy - h],
		[x1 - h, cy - h],
		[x1, cy],
		[x1 - h, cy + h],
		[x0 + h, cy + h],
	];
};
const vseg = (cx: number, y0: number, y1: number): Pt[] => {
	const h = TH / 2;
	const a = y0 + GAP;
	const b = y1 - GAP;
	return [
		[cx, a],
		[cx + h, a + h],
		[cx + h, b - h],
		[cx, b],
		[cx - h, b - h],
		[cx - h, a + h],
	];
};
const SEGS: Record<string, Pt[]> = {
	a: hseg(TH / 2),
	g: hseg(LED_H / 2),
	d: hseg(LED_H - TH / 2),
	f: vseg(TH / 2, TH / 2, LED_H / 2),
	b: vseg(DW - TH / 2, TH / 2, LED_H / 2),
	e: vseg(TH / 2, LED_H / 2, LED_H - TH / 2),
	c: vseg(DW - TH / 2, LED_H / 2, LED_H - TH / 2),
};
const DIG: Record<string, string> = {'0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg'};
const slant = ([x, y]: Pt): Pt => [x + (LED_H / 2 - y) * SLANT, y];

/** bề rộng cả dãy "DD:DD" (đơn vị: bề rộng 1 chữ số = 1; cao = LED_H) */
export const LED_W = 4 * DW + 2 * SP + 2 * CSP + CW;
export const LED_ASPECT = LED_W / LED_H;

/** các đa giác của dãy "MM:SS" (4 số + dấu hai chấm). ' ' ở vị trí dấu hai chấm = tắt. Toạ độ: x ∈ [0, LED_W], y ∈ [0, LED_H] (y xuống). */
export const ledPolys = (text: string) => {
	const out: {pts: Pt[]; on: boolean}[] = [];
	const xs = [0, DW + SP, 2 * DW + SP + 2 * CSP + CW, 3 * DW + 2 * SP + 2 * CSP + CW];
	const ds = [text[0], text[1], text[3], text[4]];
	ds.forEach((ch, i) => {
		const lit = DIG[ch] ?? '';
		for (const k of 'abcdefg') out.push({pts: SEGS[k].map(([x, y]) => slant([x + xs[i], y])), on: lit.includes(k)});
	});
	const cx = 2 * DW + SP + CSP + CW / 2;
	const s = TH * 0.5;
	for (const cy of [LED_H * 0.31, LED_H * 0.69]) {
		out.push({
			pts: (
				[
					[cx - s, cy - s],
					[cx + s, cy - s],
					[cx + s, cy + s],
					[cx - s, cy + s],
				] as Pt[]
			).map(slant),
			on: text[2] === ':',
		});
	}
	return out;
};

/** vẽ dãy LED lên canvas: (x, y) = góc trái trên, h = chiều cao chữ số (px) */
export const drawLed = (g: CanvasRenderingContext2D, text: string, x: number, y: number, h: number, onColor: string, offColor: string | null) => {
	const k = h / LED_H;
	for (const p of ledPolys(text)) {
		if (!p.on && !offColor) continue;
		g.beginPath();
		p.pts.forEach(([px, py], i) => (i === 0 ? g.moveTo(x + px * k, y + py * k) : g.lineTo(x + px * k, y + py * k)));
		g.closePath();
		g.fillStyle = p.on ? onColor : (offColor as string);
		g.fill();
	}
};

/** đường path SVG của các đoạn đang sáng (viewBox 0 0 LED_W LED_H) */
export const ledPath = (text: string) =>
	ledPolys(text)
		.filter((p) => p.on)
		.map((p) => 'M' + p.pts.map(([x, y]) => `${x.toFixed(3)},${y.toFixed(3)}`).join('L') + 'Z')
		.join('');

/* ───────────── giá trị đồng hồ ───────────── */
export const LOCK = 55; // frame chốt 02:00 (đúng phách 3)
/** 00:02 → xáo nhanh (giây nhảy +8, phút nhảy theo tiến độ, vọt quá rồi rơi về) → 02:00 */
export const clockText = (f: number) => {
	let mm = 0;
	let ss = 2;
	let colon = true;
	if (f >= LOCK) {
		mm = 2;
		ss = 0;
		const t = f - LOCK;
		colon = !(t >= 8 && t < 12); // nháy 1 lần sau khi chốt; bật lại trước vết cắt
	} else if (f >= 3) {
		const k = Math.floor((f - 3) / 2);
		const p = (f - 3) / (LOCK - 3);
		mm = p < 0.3 ? 0 : p < 0.66 ? 1 : 2;
		ss = (4 + k * 8 + Math.floor(rnd(k, 61) * 5)) % 60;
		if (ss < 3) ss += 7; // không để lọt "xx:00" giữa chừng (trông như bị reset)
		if (mm === 2 && ss < 40) ss = 40 + (ss % 19); // đoạn cuối luôn "vọt quá" 02:4x–02:5x rồi rơi về 02:00
	}
	const two = (n: number) => String(n).padStart(2, '0');
	return `${two(mm)}${colon ? ':' : ' '}${two(ss)}`;
};

/* ───────────── bố cục thế giới S6 (đơn vị three) ───────────── */
export const CLK = {
	x: -0.5,
	z: 1.5,
	yaw: -0.08, // mặt số hơi quay trái → cuối cảnh máy tiến thẳng theo pháp tuyến mặt số
	w: 1.36,
	h: 0.56,
	d: 0.5,
	cy: 0.28,
	/** bề rộng dãy số trên mặt đồng hồ */
	ledW: 0.8,
};
/** tâm dãy LED trên mặt trước đồng hồ + pháp tuyến mặt số */
export const clockFace = () => {
	const n: [number, number, number] = [Math.sin(CLK.yaw), 0, Math.cos(CLK.yaw)];
	const c: [number, number, number] = [CLK.x + n[0] * (CLK.d / 2 + 0.004), CLK.cy, CLK.z + n[2] * (CLK.d / 2 + 0.004)];
	return {c, n};
};

const PUSH = Easing.bezier(0.62, 0, 0.42, 1);
const OUT3 = (t: number) => 1 - (1 - t) ** 3;
type V3 = [number, number, number];
const lerp3 = (a: V3, b: V3, t: number): V3 => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];

/** Camera S6 theo frame (hàm thuần). Trôi trái + đẩy chậm (A→B), rồi f52→ lao thẳng vào mặt đồng hồ (C). */
export const cam6 = (f: number, land: boolean) => {
	const {c, n} = clockFace();
	const fov = land ? 24 : 30;
	// khoảng lùi cuối: dãy LED rộng ~58 % bề ngang khung dọc / ~37 % khung ngang
	const dEnd = land ? 2.75 : 4.5;
	// máy cao hơn mặt bàn, hơi chúc xuống: thấy mặt trên sách + dải mặt bàn (có khối, có chiều sâu)
	const A: {pos: V3; look: V3} = land ? {pos: [2.1, 1.6, 10.6], look: [1.02, 1.22, 0.95]} : {pos: [1.05, 2.0, 12.5], look: [0.14, 0.7, 0.3]};
	const B: {pos: V3; look: V3} = land ? {pos: [0.6, 1.5, 9.6], look: [0.8, 1.26, 0.95]} : {pos: [-0.35, 1.8, 11.0], look: [-0.3, 0.6, 0.5]};
	const C: {pos: V3; look: V3} = {pos: [c[0] + n[0] * dEnd, c[1] + 0.005, c[2] + n[2] * dEnd], look: c};
	// vào nhanh → trôi tiếp với tốc độ "thở" (không đều tăm tắp) → chậm lại ngay trước phách chốt 02:00 → lao vào đồng hồ
	const sm = (t: number) => t * t * (3 - 2 * t);
	const wave = 0.024 * Math.sin((2 * Math.PI * (f - 14)) / 24) * c01((f - 8) / 10) * c01((66 - f) / 10); // nhịp thở: nhanh nhất ~f38, chậm nhất ~f50
	const d = 0.45 * OUT3(c01(f / 30)) + 0.55 * sm(c01(f / 64)) + wave;
	const u = PUSH(c01((f - 51) / 25)); // f72 ≈ 0.93: cắt khi máy vẫn đang lao
	const pos = lerp3(lerp3(A.pos, B.pos, d), C.pos, u);
	const look = lerp3(lerp3(A.look, B.look, d), C.look, u);
	// điểm nét: giữa gáy sách và mặt đồng hồ → dồn về mặt đồng hồ
	const fp = lerp3([-0.2, 0.4, 1.25], c, P(f, 44, 66, Easing.bezier(0.7, 0, 0.3, 1)));
	const focus = Math.hypot(pos[0] - fp[0], pos[1] - fp[1], pos[2] - fp[2]);
	return {pos, look, fov, focus, u, d};
};

/** Chiếu dãy LED (tâm, bề rộng, chiều cao) ra px màn hình tại frame f. Dùng cho match cut S6 → S7. */
export const ledScreen = (f: number, VW: number, VH: number, land: boolean) => {
	const k = cam6(f, land);
	const cam = new THREE.PerspectiveCamera(k.fov, VW / VH, 0.05, 200);
	cam.position.set(k.pos[0], k.pos[1], k.pos[2]);
	cam.lookAt(k.look[0], k.look[1], k.look[2]);
	cam.updateMatrixWorld();
	cam.updateProjectionMatrix();
	const {c} = clockFace();
	const right: V3 = [Math.cos(CLK.yaw), 0, -Math.sin(CLK.yaw)];
	const hw = CLK.ledW / 2;
	const hh = CLK.ledW / LED_ASPECT / 2;
	const prj = (p: V3) => {
		const v = new THREE.Vector3(p[0], p[1], p[2]).project(cam);
		return [(v.x * 0.5 + 0.5) * VW, (0.5 - v.y * 0.5) * VH] as Pt;
	};
	const l = prj([c[0] - right[0] * hw, c[1], c[2] - right[2] * hw]);
	const r = prj([c[0] + right[0] * hw, c[1], c[2] + right[2] * hw]);
	const t = prj([c[0], c[1] + hh, c[2]]);
	const b = prj([c[0], c[1] - hh, c[2]]);
	const m = prj(c);
	return {cx: m[0], cy: m[1], w: r[0] - l[0], h: b[1] - t[1]};
};
