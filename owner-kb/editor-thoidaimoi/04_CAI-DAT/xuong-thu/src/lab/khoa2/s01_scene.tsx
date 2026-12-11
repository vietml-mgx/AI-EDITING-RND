// o1 · S1 — poster cam + các BẢN PHOTO của chính nó trên tường teal-đen (three.js thật).
// Ý: đèn photocopy quét qua poster → bản sao xám tuôn ra quanh nó (mỗi bản hỏng một kiểu) → máy lượn sang góc cận nghiêng
// (băng vàng-đen + vật tối lệch nét ở tiền cảnh) → whip ngang, băng vàng phủ khung làm cầu sang S2.
// Mọi thứ là hàm thuần của frame.
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {LAND, STAND} from '../../motion/easing';
import {IN_OUT_80} from '../../motion/motion2';
import {X_PATHS} from '../../motion/BrandXSvg';
import {IN3, P, Vig, c01, flo, mix, rnd, useFmt} from './kit';
import {CamRig, Fx, Stage3D, fbm, font, slabGeometry, useCanvasTex, useFonts, type V3} from './kit3d';
import {TapeArt, WipeTape, quadMatrix3d} from './s01_tape';

/* ───────────────────────── hằng số ───────────────────────── */
const PW = 2.8; // poster (đơn vị thế giới)
const PH = 3.7;
const TEXW = 1400; // canvas poster
const TEXH = 1850;
const CW = 700; // canvas bản photo
const CH = 925;
const POPS = [0, 9, 18]; // frame bật 3 dòng tiêu đề (nốt móc đơn)
const HERO = 46; // frame "chuẩn" của góc cận để đặt vật tiền cảnh
const SWING0 = 25; // cú lượn sang góc cận: đáp đúng phách 3 (≈ f37)
const SWING1 = 37;
const STAR = 'M0,-1 C0.1,-0.32 0.32,-0.1 1,0 C0.32,0.1 0.1,0.32 0,1 C-0.1,0.32 -0.32,0.1 -1,0 C-0.32,-0.1 -0.1,-0.32 0,-1Z';

type Pal = {paper: string; field: string; field2: string; ink: string; orn: string; body: string; mark: string};
const PAL_GOC: Pal = {paper: '#f4efe4', field: '#EC5A20', field2: '#DB4B16', ink: '#150a05', orn: '#F6BC25', body: 'rgba(255,244,232,.94)', mark: 'rgba(21,10,5,.82)'};
const PAL_SAO: Pal = {paper: '#f1efe8', field: '#8d8c87', field2: '#7b7a75', ink: '#101010', orn: '#cfcdc6', body: '#ecebe5', mark: '#1c1c1c'};
const PAL_DAM: Pal = {paper: '#bdbbb3', field: '#2a2a29', field2: '#1c1c1b', ink: '#000000', orn: '#75746f', body: '#96958f', mark: '#000'};
const PAL_NHAT: Pal = {paper: '#f3f1eb', field: '#cdcbc4', field2: '#c3c1ba', ink: '#8f8e89', orn: '#e3e1db', body: '#efeee9', mark: '#a5a49f'};

const TITLE = [
	{t: 'HỌ CŨNG', w: 700, italic: false, fit: 1000, max: 250, sx: 0.88, base: 492},
	{t: 'CÓ AI', w: 900, italic: false, fit: 1130, max: 420, sx: 1, base: 928},
	{t: 'NHƯ BẠN', w: 900, italic: true, fit: 1110, max: 250, sx: 1, base: 1180},
];

/* ───────────────────────── tiện ích vẽ ───────────────────────── */
/** băm số nguyên → 0..1 (nhanh hơn sin, deterministic) */
const ih = (n: number) => {
	n = (n ^ 61) ^ (n >>> 16);
	n = n + (n << 3);
	n ^= n >>> 4;
	n = Math.imul(n, 0x27d4eb2d);
	n ^= n >>> 15;
	return (n >>> 0) / 4294967296;
};
const mkCanvas = (w: number, h: number) => {
	const c = document.createElement('canvas');
	c.width = w;
	c.height = h;
	return c;
};
/** ô nhiễu xám lặp được */
const noiseTile = (seed: number, n = 256, lo = 0, hi = 255) => {
	const c = mkCanvas(n, n);
	const g = c.getContext('2d')!;
	const img = g.createImageData(n, n);
	for (let i = 0; i < n * n; i++) {
		const v = lo + (hi - lo) * ih(i * 3 + seed * 7919);
		img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
		img.data[i * 4 + 3] = 255;
	}
	g.putImageData(img, 0, 0);
	return c;
};
/** loang màu tần số thấp (fbm) vẽ nhỏ rồi phóng to */
const mottle = (seed: number, w = 56, h = 74) => {
	const c = mkCanvas(w, h);
	const g = c.getContext('2d')!;
	const img = g.createImageData(w, h);
	for (let y = 0; y < h; y++)
		for (let x = 0; x < w; x++) {
			const v = 150 + 105 * fbm(x / 9, y / 9, seed, 3);
			const i = (y * w + x) * 4;
			img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
			img.data[i + 3] = 255;
		}
	g.putImageData(img, 0, 0);
	return c;
};
const star = (g: CanvasRenderingContext2D, x: number, y: number, r: number) => {
	g.save();
	g.translate(x, y);
	g.scale(r, r);
	g.fill(new Path2D(STAR));
	g.restore();
};
const setLS = (g: CanvasRenderingContext2D, px: number) => {
	(g as unknown as {letterSpacing: string}).letterSpacing = `${px.toFixed(2)}px`;
};
const fitPx = (g: CanvasRenderingContext2D, t: string, weight: number, italic: boolean, fit: number, max: number, sx: number) => {
	g.font = font(weight, 100, 'SFU Futura', italic);
	const w = g.measureText(t).width;
	return Math.min(max, (fit / (w * sx)) * 100);
};

/** nền poster (không tiêu đề): viền giấy, ô màu, hoa văn góc, 3 dòng chữ nhỏ, dấu X. Toạ độ logic 1400×1850. */
const drawPosterBase = (g: CanvasRenderingContext2D, pal: Pal, grain: HTMLCanvasElement | null, mot: HTMLCanvasElement | null) => {
	const W = TEXW;
	const H = TEXH;
	const b = 40;
	g.fillStyle = pal.paper;
	g.fillRect(0, 0, W, H);
	const gr = g.createLinearGradient(0, 0, W * 0.6, H);
	gr.addColorStop(0, pal.field);
	gr.addColorStop(1, pal.field2);
	g.fillStyle = gr;
	g.fillRect(b, b, W - 2 * b, H - 2 * b);
	// hoa văn góc
	const orn = (cx: number, cy: number, sx: number, sy: number) => {
		g.save();
		g.translate(cx, cy);
		g.scale(sx, sy);
		g.strokeStyle = pal.orn;
		g.fillStyle = pal.orn;
		g.lineCap = 'round';
		g.lineJoin = 'round';
		g.lineWidth = 7;
		g.beginPath();
		g.moveTo(0, 132);
		g.lineTo(0, 0);
		g.lineTo(132, 0);
		g.stroke();
		g.lineWidth = 3.5;
		g.beginPath();
		g.moveTo(22, 92);
		g.lineTo(22, 22);
		g.lineTo(92, 22);
		g.stroke();
		g.beginPath();
		g.arc(22, 22, 44, 0, Math.PI / 2);
		g.stroke();
		star(g, 62, 62, 20);
		g.beginPath();
		g.arc(154, 0, 5.5, 0, 7);
		g.fill();
		g.beginPath();
		g.arc(0, 154, 5.5, 0, 7);
		g.fill();
		g.restore();
	};
	const m = b + 44;
	orn(m, m, 1, 1);
	orn(W - m, m, -1, 1);
	orn(m, H - m, 1, -1);
	orn(W - m, H - m, -1, -1);
	// vạch + sao ngăn tiêu đề / chữ nhỏ
	g.fillStyle = pal.orn;
	star(g, W / 2, 1292, 17);
	g.fillRect(W / 2 - 190, 1290.5, 150, 3);
	g.fillRect(W / 2 + 40, 1290.5, 150, 3);
	// chữ nhỏ (câu thật)
	g.fillStyle = pal.body;
	g.textAlign = 'center';
	g.textBaseline = 'alphabetic';
	g.font = font(400, 52);
	setLS(g, 0.6);
	['Cùng công cụ.', 'Cùng prompt.', 'Cùng model.'].forEach((t, i) => g.fillText(t, W / 2, 1392 + i * 70));
	setLS(g, 0);
	// dấu X (nhà in)
	g.save();
	g.translate(W / 2, 1668);
	g.scale(0.78, 0.78);
	g.fillStyle = pal.mark;
	X_PATHS.forEach((d) => g.fill(new Path2D(d)));
	g.restore();
	// hạt giấy + loang mực
	if (mot) {
		g.save();
		g.globalCompositeOperation = 'multiply';
		g.globalAlpha = 0.3;
		g.imageSmoothingEnabled = true;
		g.drawImage(mot, 0, 0, W, H);
		g.restore();
	}
	if (grain) {
		g.save();
		g.globalCompositeOperation = 'multiply';
		g.globalAlpha = 0.2;
		g.fillStyle = g.createPattern(grain, 'repeat')!;
		g.fillRect(0, 0, W, H);
		g.restore();
	}
};
/** 3 dòng tiêu đề; scales[i] = 0 (ẩn) hoặc hệ số pop */
const drawTitle = (g: CanvasRenderingContext2D, ink: string, scales: number[]) => {
	g.textAlign = 'center';
	g.textBaseline = 'alphabetic';
	g.fillStyle = ink;
	TITLE.forEach((L, i) => {
		const s = scales[i];
		if (s <= 0) return;
		const px = fitPx(g, L.t, L.w, L.italic, L.fit, L.max, L.sx);
		g.save();
		g.translate(TEXW / 2, L.base - px * 0.36);
		g.scale(s * L.sx, s);
		g.font = font(L.w, px, 'SFU Futura', L.italic);
		setLS(g, -0.02 * px);
		g.fillText(L.t, 0, px * 0.36);
		g.restore();
	});
	setLS(g, 0);
};

type Corner = 'tl' | 'tr' | 'bl' | 'br';
/** bản photo đen trắng của poster; k = 2..5 quyết định kiểu hỏng */
const drawCopy = (k: number, label: string | null, corner: Corner, tile: HTMLCanvasElement, mot: HTMLCanvasElement) => {
	const c = mkCanvas(CW, CH);
	const g = c.getContext('2d')!;
	const pal = k === 3 ? PAL_DAM : k === 4 ? PAL_NHAT : PAL_SAO;
	g.fillStyle = k === 3 ? '#d2cfc5' : k === 4 ? '#f0eee7' : '#e7e4da';
	g.fillRect(0, 0, CW, CH);
	// hình in (thu 86 %, bản 02 lệch giấy 4°)
	g.save();
	g.translate(CW / 2, CH / 2);
	if (k === 2) {
		g.rotate((4.2 * Math.PI) / 180);
		g.translate(30, -22);
	}
	const u = (CW / TEXW) * 0.86;
	g.scale(u, u);
	g.translate(-TEXW / 2, -TEXH / 2);
	drawPosterBase(g, pal, null, null);
	drawTitle(g, pal.ink, [1, 1, 1]);
	g.restore();
	// lấm tấm mực
	g.save();
	g.globalCompositeOperation = 'multiply';
	g.globalAlpha = k === 3 ? 0.5 : 0.28;
	g.fillStyle = g.createPattern(tile, 'repeat')!;
	g.fillRect(0, 0, CW, CH);
	g.globalAlpha = k === 3 ? 0.55 : 0.3;
	g.drawImage(mot, 0, 0, CW, CH);
	g.restore();
	for (let i = 0; i < (k === 3 ? 900 : 260); i++) {
		const x = rnd(i, 60 + k) * CW;
		const y = rnd(i, 70 + k) * CH;
		const r = 0.6 + rnd(i, 80 + k) * (k === 3 ? 2.6 : 1.5);
		g.fillStyle = `rgba(10,10,10,${(0.25 + rnd(i, 90 + k) * 0.5).toFixed(2)})`;
		g.beginPath();
		g.arc(x, y, r, 0, 7);
		g.fill();
	}
	if (k === 5) {
		// sọc ngang: trống mực từng dải
		for (let i = 0; i < 11; i++) {
			const y = 40 + rnd(i, 51) * (CH - 80);
			const h = 3 + rnd(i, 52) * 20;
			g.fillStyle = `rgba(236,234,226,${(0.4 + rnd(i, 53) * 0.45).toFixed(2)})`;
			g.fillRect(0, y, CW, h);
		}
		for (let i = 0; i < 5; i++) {
			g.fillStyle = 'rgba(15,15,15,.5)';
			g.fillRect(0, 90 + rnd(i, 54) * (CH - 180), CW, 1.5);
		}
	}
	if (k === 2 || k === 3) {
		// bóng mép kính máy photocopy
		const gr = g.createLinearGradient(CW - (k === 3 ? 90 : 54), 0, CW, 0);
		gr.addColorStop(0, 'rgba(0,0,0,0)');
		gr.addColorStop(1, 'rgba(0,0,0,.85)');
		g.fillStyle = gr;
		g.fillRect(CW - 90, 0, 90, CH);
		if (k === 3) {
			const g2 = g.createLinearGradient(0, CH - 70, 0, CH);
			g2.addColorStop(0, 'rgba(0,0,0,0)');
			g2.addColorStop(1, 'rgba(0,0,0,.8)');
			g.fillStyle = g2;
			g.fillRect(0, CH - 70, CW, 70);
		}
	}
	if (label) {
		g.font = '700 29px "JetBrains Mono"';
		g.textBaseline = 'alphabetic';
		const tw = g.measureText(label).width;
		const left = corner === 'tl' || corner === 'bl';
		const top = corner === 'tl' || corner === 'tr';
		const x = left ? 50 : CW - 50 - tw - 26;
		const y = top ? 44 : CH - 22;
		g.fillStyle = k === 3 ? '#f2f0e8' : '#111';
		if (k === 3) {
			g.fillStyle = '#e9e6dc';
			g.fillRect(x - 10, y - 30, tw + 46, 40);
			g.fillStyle = '#111';
		}
		g.fillRect(x, y - 19, 15, 15);
		g.textAlign = 'left';
		g.fillText(label, x + 26, y);
	}
	return c;
};

/** tường teal-đen sần: mây tần số thấp + hạt + đốm */
const wallCanvas = (n = 1024) => {
	const small = mkCanvas(128, 128);
	const sg = small.getContext('2d')!;
	const si = sg.createImageData(128, 128);
	for (let y = 0; y < 128; y++)
		for (let x = 0; x < 128; x++) {
			const v = 70 + 150 * fbm(x / 20, y / 20, 3, 4);
			const i = (y * 128 + x) * 4;
			si.data[i] = si.data[i + 1] = si.data[i + 2] = v;
			si.data[i + 3] = 255;
		}
	sg.putImageData(si, 0, 0);
	const c = mkCanvas(n, n);
	const g = c.getContext('2d')!;
	g.imageSmoothingEnabled = true;
	g.drawImage(small, 0, 0, n, n);
	const img = g.getImageData(0, 0, n, n);
	const d = img.data;
	for (let i = 0; i < n * n; i++) {
		const cl = d[i * 4] / 255;
		const fine = ih(i * 5 + 11);
		const sp = ih(i * 13 + 977);
		let k = 0.34 + 0.6 * cl + 0.3 * (fine - 0.5);
		if (sp > 0.9972) k += 0.55 + 0.6 * ih(i);
		else if (sp < 0.0035) k *= 0.35;
		d[i * 4] = Math.min(255, 12 * k * 2.1);
		d[i * 4 + 1] = Math.min(255, 40 * k * 2.1);
		d[i * 4 + 2] = Math.min(255, 46 * k * 2.1);
	}
	g.putImageData(img, 0, 0);
	// vệt xước mờ
	for (let i = 0; i < 70; i++) {
		g.strokeStyle = `rgba(150,190,190,${(0.03 + rnd(i, 31) * 0.06).toFixed(3)})`;
		g.lineWidth = 0.6 + rnd(i, 32) * 1.2;
		g.beginPath();
		const x = rnd(i, 33) * n;
		const y = rnd(i, 34) * n;
		const a = rnd(i, 35) * 6.28;
		const l = 30 + rnd(i, 36) * 160;
		g.moveTo(x, y);
		g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
		g.stroke();
	}
	return c;
};

/** tờ giấy mỏng hơi cong (bóng đổ dày mỏng khác nhau) */
const sheetGeometry = (w: number, h: number, seed: number, amp: number) => {
	const geo = new THREE.PlaneGeometry(w, h, 14, 18);
	const pos = geo.getAttribute('position');
	const a = rnd(seed, 1) * Math.PI;
	const sx = rnd(seed, 2) < 0.5 ? -1 : 1;
	const sy = rnd(seed, 3) < 0.5 ? -1 : 1;
	for (let i = 0; i < pos.count; i++) {
		const x = pos.getX(i) / (w / 2);
		const y = pos.getY(i) / (h / 2);
		const dd = x * Math.cos(a) + y * Math.sin(a);
		const cn = Math.max(0, (x * sx + y * sy) / 2 - 0.45);
		pos.setZ(i, amp * dd * dd + amp * 5 * cn * cn);
	}
	geo.computeVertexNormals();
	return geo;
};

/* ───────────────────────── bố cục 2 khung ───────────────────────── */
type CopyDef = {k: number; w: number; h: number; home: V3; homeRz: number; end: V3; endRz: number; st: number; dur: number; corner: Corner; label: boolean; drop?: {from: V3; rot: V3}; curl: number};
type Rib = {ndc: [number, number]; depth: number; ang: number; tilt: number; twist: number; len: number; wid: number};
type Lay = {
	fov: number;
	A: V3;
	B: V3;
	lookA: V3;
	lookB: V3;
	C: V3;
	lookC: V3;
	orb: V3;
	rollA: number;
	rollC: number;
	whip: V3;
	whipLook: V3;
	whipRoll: number;
	copies: CopyDef[];
	spot: {pos: V3; target: V3; angle: number; intensity: number};
	tape: Rib;
	tape2: Rib;
	dark: Rib;
	tapeBlur: number;
};
const CS = {w: 2.72, h: 3.6};
const LAY_P: Lay = {
	fov: 36,
	A: [-0.9, 0.75, 18.8],
	B: [0.25, 0.5, 15.2],
	lookA: [0, 0.55, 0],
	lookB: [0.02, 0.5, 0],
	C: [-2.6, -2.2, 8.2],
	lookC: [-0.3, -0.05, 0],
	orb: [0.016, 0.004, -0.022],
	rollA: 0.03,
	rollC: -0.32,
	whip: [3.6, 0.5, -0.5],
	whipLook: [4.3, 1.0, 0],
	whipRoll: -0.1,
	copies: [
		{k: 2, ...CS, home: [-0.11, 0.07, -0.1], homeRz: 0.018, end: [-1.25, 0.42, -0.16], endRz: 0.105, st: 9, dur: 14, corner: 'bl', label: true, curl: 0.03},
		{k: 3, ...CS, home: [0.1, 0.09, -0.18], homeRz: -0.014, end: [1.32, 0.95, -0.26], endRz: -0.087, st: 14, dur: 14, corner: 'tr', label: true, curl: 0.025},
		{k: 4, ...CS, home: [0.09, -0.1, -0.26], homeRz: 0.02, end: [1.02, -1.5, -0.36], endRz: 0.14, st: 19, dur: 14, corner: 'br', label: true, curl: 0.03},
		{k: 5, w: 2.0, h: 2.64, home: [0, 0, 0], homeRz: 0, end: [-1.88, 2.62, 0.5], endRz: -0.12, st: 12, dur: 15, corner: 'br', label: true, drop: {from: [-4.6, 5.6, 9.5], rot: [0.8, -0.7, -0.9]}, curl: 0.035},
	],
	spot: {pos: [-6.5, 7.5, 13.5], target: [0, 0.3, 0], angle: 0.37, intensity: 620},
	tape: {ndc: [0.5, -0.74], depth: 3.0, ang: 38, tilt: -12, twist: 14, len: 8, wid: 0.46},
	tape2: {ndc: [-1.0, -0.3], depth: 2.8, ang: 85, tilt: 6, twist: -10, len: 5, wid: 0.075},
	dark: {ndc: [-0.8, 0.8], depth: 2.6, ang: 76, tilt: -8, twist: 20, len: 0.56, wid: 0.27},
	tapeBlur: 26,
};
const LAY_L: Lay = {
	fov: 36,
	A: [-0.5, 0.35, 10.4],
	B: [0.95, 0.2, 8.5],
	lookA: [0.55, 0.22, 0],
	lookB: [0.7, 0.15, 0],
	C: [-1.95, -1.2, 5.1],
	lookC: [0.68, -0.02, 0],
	orb: [0.022, 0.003, -0.016],
	rollA: 0.02,
	rollC: -0.16,
	whip: [4.4, 0.1, -0.9],
	whipLook: [5.4, 0.1, 0],
	whipRoll: -0.06,
	copies: [
		{k: 2, ...CS, home: [-0.11, 0.07, -0.1], homeRz: 0.018, end: [-2.0, -0.55, -0.16], endRz: 0.12, st: 9, dur: 14, corner: 'bl', label: true, curl: 0.03},
		{k: 3, ...CS, home: [0.1, 0.09, -0.18], homeRz: -0.014, end: [2.02, 0.62, -0.26], endRz: -0.09, st: 13, dur: 14, corner: 'tr', label: true, curl: 0.025},
		{k: 4, ...CS, home: [0.09, -0.1, -0.26], homeRz: 0.02, end: [3.95, -0.72, -0.36], endRz: 0.16, st: 17, dur: 15, corner: 'br', label: true, curl: 0.03},
		{k: 5, w: 2.0, h: 2.64, home: [0, 0, 0], homeRz: 0, end: [-2.12, 1.38, 0.5], endRz: -0.1, st: 12, dur: 15, corner: 'br', label: true, drop: {from: [-6.4, 3.4, 6.5], rot: [0.5, -0.9, -0.8]}, curl: 0.035},
		{k: 4, ...CS, home: [-0.08, -0.06, -0.33], homeRz: -0.01, end: [-4.3, 0.5, -0.42], endRz: -0.07, st: 20, dur: 15, corner: 'tl', label: false, curl: 0.03},
		{k: 3, ...CS, home: [0.06, 0.05, -0.4], homeRz: 0.01, end: [5.9, 0.85, -0.44], endRz: -0.05, st: 22, dur: 15, corner: 'tl', label: false, curl: 0.03},
	],
	spot: {pos: [-7.5, 7.5, 14], target: [0.9, 0.2, 0], angle: 0.5, intensity: 700},
	tape: {ndc: [0.6, -0.62], depth: 1.9, ang: 50, tilt: -10, twist: 12, len: 7, wid: 0.42},
	tape2: {ndc: [-1.02, 0.1], depth: 1.9, ang: 82, tilt: 5, twist: -10, len: 4, wid: 0.13},
	dark: {ndc: [-0.98, 0.62], depth: 2.0, ang: 80, tilt: -8, twist: 22, len: 0.7, wid: 0.34},
	tapeBlur: 30,
};

/* ───────────────────────── camera (hàm thuần của frame) ───────────────────────── */
type CamS = {pos: V3; look: V3; roll: number; fov: number};
const camS1 = (f: number, K: Lay): CamS => {
	const a = P(f, 0, 24, LAND);
	const t = P(f, SWING0, SWING1, IN_OUT_80);
	const e = P(f, 59, 73, IN3);
	const l0 = Math.max(0, f - 31);
	const late = 0.6 * l0 + 6.5 * (1 - Math.exp(-l0 / 7)); // trôi sau cú lượn: nhanh rồi chậm dần (không đều tốc)
	const ant = Math.sin(Math.PI * c01((f - 52) / 9)) ** 2; // lấy đà: lùi khẽ sang trái rồi mới whip sang phải
	const kick = POPS.reduce((s, st) => s + (f >= st ? 1 - LAND(c01((f - st) / 7)) : 0), 0);
	const wide: V3 = [mix(K.A[0], K.B[0], a) + 0.012 * f, mix(K.A[1], K.B[1], a), mix(K.A[2], K.B[2], a) - 0.04 * f - 0.16 * kick];
	const pu = 0.05 * STAND(c01((f - 44) / 9)); // cú đẩy ngắn giữa phách 3 và 4 (nốt móc đơn ≈ f46): lấy đà 2 frame, đáp mềm
	const close = [0, 1, 2].map((i) => K.C[i] + K.orb[i] * late + (K.lookC[i] - K.C[i]) * pu + (i === 0 ? -0.2 * ant : i === 2 ? 0.12 * ant : 0)) as V3;
	const fl: V3 = [0.035 * flo(f, 3, 0.1), 0.028 * flo(f, 5, 0.4), 0];
	const pos = [0, 1, 2].map((i) => mix(wide[i], close[i], t) + fl[i] + K.whip[i] * e) as V3;
	const look = [0, 1, 2].map((i) => mix(mix(K.lookA[i], K.lookB[i], a), K.lookC[i], t) + K.whipLook[i] * e - (i === 0 ? 0.14 * ant : 0)) as V3;
	const roll = mix(K.rollA * (1 - a), K.rollC - 0.0017 * late, t) + K.whipRoll * e;
	return {pos, look, roll, fov: K.fov};
};
const applyCam = (cam: THREE.PerspectiveCamera, s: CamS, aspect: number) => {
	cam.fov = s.fov;
	cam.aspect = aspect;
	cam.near = 0.05;
	cam.far = 200;
	cam.position.set(s.pos[0], s.pos[1], s.pos[2]);
	cam.up.set(0, 1, 0);
	cam.lookAt(s.look[0], s.look[1], s.look[2]);
	if (s.roll) cam.rotateZ(s.roll);
	cam.updateProjectionMatrix();
	cam.updateMatrixWorld(true);
};

/* dải (băng dán / vật tối) định nghĩa trong không gian camera ở frame HERO → toạ độ thế giới cố định */
type RibW = {C: THREE.Vector3; U: THREE.Vector3; V: THREE.Vector3};
const ribbonFromHero = (hero: THREE.PerspectiveCamera, r: Rib): RibW => {
	const p = new THREE.Vector3(r.ndc[0], r.ndc[1], 0.5).unproject(hero);
	const dir = p.sub(hero.position).normalize();
	const fwd = new THREE.Vector3();
	hero.getWorldDirection(fwd);
	const C = hero.position.clone().addScaledVector(dir, r.depth / dir.dot(fwd));
	const a = (r.ang * Math.PI) / 180;
	const ti = (r.tilt * Math.PI) / 180;
	const Uc = new THREE.Vector3(Math.cos(a) * Math.cos(ti), Math.sin(a) * Math.cos(ti), Math.sin(ti));
	const Nc = new THREE.Vector3(-Math.sin(a), Math.cos(a), 0).applyAxisAngle(Uc, (r.twist * Math.PI) / 180);
	const U = Uc.applyQuaternion(hero.quaternion).multiplyScalar(r.len / 2);
	const V = Nc.applyQuaternion(hero.quaternion).multiplyScalar(r.wid / 2);
	return {C, U, V};
};

/** lớp DOM ghim theo phép chiếu của camera three (homography) — vật tiền cảnh nhoè mạnh mà không viền cứng */
const Pinned: React.FC<{cam: THREE.PerspectiveCamera; rib: RibW; VW: number; VH: number; artW: number; artH: number; blur: number; opacity?: number; children: React.ReactNode}> = ({cam, rib, VW, VH, artW, artH, blur, opacity = 1, children}) => {
	const depthOf = (v: THREE.Vector3) => -v.clone().applyMatrix4(cam.matrixWorldInverse).z;
	const dC = depthOf(rib.C);
	const dU = depthOf(rib.C.clone().add(rib.U)) - dC;
	// chỉ vẽ đoạn nằm trước camera (độ sâu > 0.35)
	let s0 = -1;
	let s1 = 1;
	const lim = 0.35;
	if (Math.abs(dU) > 1e-6) {
		const sx = (lim - dC) / dU;
		if (dU > 0) s0 = Math.max(s0, sx);
		else s1 = Math.min(s1, sx);
	} else if (dC < lim) return null;
	if (s1 - s0 < 0.02 || opacity <= 0.01) return null;
	const pt = (s: number, v: number): [number, number] => {
		const w = rib.C.clone().addScaledVector(rib.U, s).addScaledVector(rib.V, v).project(cam);
		return [((w.x + 1) / 2) * VW, ((1 - w.y) / 2) * VH];
	};
	const q: [number, number][] = [pt(s0, 1), pt(s1, 1), pt(s1, -1), pt(s0, -1)];
	const w = (artW * (s1 - s0)) / 2;
	const m = quadMatrix3d(w, artH, q);
	if (!m) return null;
	return (
		<AbsoluteFill style={{filter: `blur(${blur.toFixed(1)}px)`, opacity, pointerEvents: 'none'}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: w, height: artH, overflow: 'hidden', transformOrigin: '0 0', transform: m}}>
				<div style={{position: 'absolute', left: (-artW * (s0 + 1)) / 2, top: 0, width: artW, height: artH}}>{children}</div>
			</div>
		</AbsoluteFill>
	);
};

/* ───────────────────────── thế giới 3D ───────────────────────── */
const drawGobo = (g: CanvasRenderingContext2D, w: number, h: number, f: number) => {
	g.fillStyle = '#000';
	g.fillRect(0, 0, w, h);
	g.save();
	g.translate(w / 2, h / 2);
	g.rotate((-52 * Math.PI) / 180);
	g.fillStyle = 'rgb(44,46,54)';
	g.fillRect(-w, -h, 2 * w, 2 * h);
	g.filter = 'blur(2.5px)';
	g.fillStyle = '#fff';
	const s = -0.1 * w + f * 0.0042 * w; // dải nắng trôi theo pháp tuyến
	const bw = 0.2 * w;
	g.fillRect(s - bw / 2, -h, bw, 2 * h);
	g.fillRect(s + bw / 2 + 0.022 * w, -h, 0.03 * w, 2 * h); // khe sáng mảnh (đố cửa)
	g.fillStyle = 'rgb(150,150,150)';
	g.fillRect(s - bw / 2 - 0.3 * w, -h, 0.05 * w, 2 * h); // dải sáng phụ, yếu
	g.filter = 'none';
	g.restore();
	g.globalCompositeOperation = 'multiply';
	const gr = g.createRadialGradient(w / 2, h / 2, w * 0.16, w / 2, h / 2, w * 0.5);
	gr.addColorStop(0, '#fff');
	gr.addColorStop(0.55, 'rgb(120,120,120)');
	gr.addColorStop(1, '#000');
	g.fillStyle = gr;
	g.fillRect(0, 0, w, h);
	g.globalCompositeOperation = 'source-over';
};

const copyPose = (c: CopyDef, f: number): {pos: V3; rot: V3} => {
	const p = P(f, c.st, c.st + c.dur, LAND);
	const dr = Math.max(0, f - c.st) * 0.0011;
	if (c.drop) {
		const q = P(f, c.st, c.st + c.dur, (x) => 1 - (1 - x) ** 2.4);
		return {
			pos: [mix(c.drop.from[0], c.end[0], q), mix(c.drop.from[1], c.end[1], q), mix(c.drop.from[2], c.end[2], q) - dr * 0.2],
			rot: [mix(c.drop.rot[0], 0.05, q), mix(c.drop.rot[1], -0.04, q), mix(c.drop.rot[2], c.endRz, q) - dr * 0.25],
		};
	}
	const dx = c.end[0] - c.home[0];
	const dy = c.end[1] - c.home[1];
	const dl = Math.hypot(dx, dy) || 1;
	return {
		pos: [mix(c.home[0], c.end[0], p) + (dx / dl) * dr, mix(c.home[1], c.end[1], p) + (dy / dl) * dr, mix(c.home[2], c.end[2], p)],
		rot: [0, 0, mix(c.homeRz, c.endRz, p) + Math.sign(c.endRz) * dr * 0.4],
	};
};

const World: React.FC<{f: number; ok: boolean; lay: Lay}> = ({f, ok, lay}) => {
	const tile = useMemo(() => noiseTile(3, 256, 70, 255), []);
	const mot = useMemo(() => mottle(5), []);
	// poster: nền tĩnh vẽ 1 lần, tiêu đề vẽ lại khi bật
	const base = useMemo(() => {
		if (!ok) return null;
		const c = mkCanvas(TEXW, TEXH);
		drawPosterBase(c.getContext('2d')!, PAL_GOC, tile, mot);
		return c;
	}, [ok, tile, mot]);
	const scales = POPS.map((st) => (f < st ? 0 : 1 + 0.075 * (1 - LAND(c01((f - st) / 5)))));
	const posterTex = useCanvasTex(
		TEXW,
		TEXH,
		(g) => {
			if (!base) {
				g.fillStyle = PAL_GOC.field;
				g.fillRect(0, 0, TEXW, TEXH);
				return;
			}
			g.drawImage(base, 0, 0);
			drawTitle(g, PAL_GOC.ink, scales);
		},
		[base, scales.map((s) => s.toFixed(3)).join('|')],
	);
	const copyTex = useMemo(() => {
		if (!ok) return null;
		return lay.copies.map((c) => {
			const t = new THREE.CanvasTexture(drawCopy(c.k, c.label ? `BẢN SAO 0${c.k}` : null, c.corner, tile, mot));
			t.colorSpace = THREE.SRGBColorSpace;
			t.anisotropy = 8;
			return t;
		});
	}, [ok, lay, tile, mot]);
	const copyGeo = useMemo(() => lay.copies.map((c, i) => sheetGeometry(c.w, c.h, i + 3, c.curl)), [lay]);
	const posterGeo = useMemo(() => slabGeometry(PW, PH, 0.03, 0.06), []);
	const wallTex = useMemo(() => {
		const t = new THREE.CanvasTexture(wallCanvas());
		t.colorSpace = THREE.SRGBColorSpace;
		t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping;
		t.repeat.set(9, 9);
		t.anisotropy = 8;
		return t;
	}, []);
	const grainTex = useMemo(() => {
		const t = new THREE.CanvasTexture(noiseTile(9, 256, 0, 255));
		t.wrapS = t.wrapT = THREE.RepeatWrapping;
		t.repeat.set(5, 6.6);
		return t;
	}, []);
	const gobo = useCanvasTex(1024, 1024, (g, w, h) => drawGobo(g, w, h, f), [f]);
	const tgt = useMemo(() => new THREE.Object3D(), []);
	tgt.position.set(lay.spot.target[0], lay.spot.target[1], lay.spot.target[2]);
	tgt.updateMatrixWorld();
	// đèn quét photocopy
	const scanT = c01((f - 3) / 15);
	const scanY = mix(PH / 2 + 0.12, -PH / 2 - 0.12, scanT);
	const scanOn = f >= 3 && f <= 19 ? Math.min(1, (f - 2) / 2, (20 - f) / 2) : 0;
	const glowTex = useMemo(() => {
		const c = mkCanvas(256, 128);
		const g = c.getContext('2d')!;
		const gr = g.createLinearGradient(0, 0, 0, 128);
		gr.addColorStop(0, 'rgba(255,255,255,0)');
		gr.addColorStop(0.4, 'rgba(255,255,255,.3)');
		gr.addColorStop(0.5, 'rgba(255,255,255,1)');
		gr.addColorStop(0.6, 'rgba(255,255,255,.3)');
		gr.addColorStop(1, 'rgba(255,255,255,0)');
		g.fillStyle = gr;
		g.fillRect(0, 0, 256, 128);
		// hai đầu tan dần (không lộ mép chữ nhật trên tường)
		g.globalCompositeOperation = 'destination-in';
		const gx = g.createLinearGradient(0, 0, 256, 0);
		gx.addColorStop(0, 'rgba(0,0,0,0)');
		gx.addColorStop(0.14, 'rgba(0,0,0,1)');
		gx.addColorStop(0.86, 'rgba(0,0,0,1)');
		gx.addColorStop(1, 'rgba(0,0,0,0)');
		g.fillStyle = gx;
		g.fillRect(0, 0, 256, 128);
		return new THREE.CanvasTexture(c);
	}, []);
	const barColor = useMemo(() => new THREE.Color('#d6fff0').multiplyScalar(3.4), []);
	return (
		<>
			<ambientLight intensity={0.22} color="#6fa3aa" />
			<primitive object={tgt} />
			<spotLight
				position={lay.spot.pos}
				target={tgt}
				map={gobo}
				intensity={lay.spot.intensity}
				color="#ffd3a1"
				angle={lay.spot.angle}
				penumbra={0.2}
				distance={70}
				decay={1.6}
				castShadow
				shadow-mapSize={[2048, 2048]}
				shadow-radius={3.2}
				shadow-blurSamples={16}
				shadow-bias={-0.0006}
				shadow-normalBias={0.02}
				shadow-camera-near={5}
			/>
			{/* mảng sáng lạnh mờ trên tường (góc trên phải, như ref) */}
			<pointLight position={[4.6, 5.2, 2.2]} color="#9fc9cc" intensity={9} distance={10} decay={2} />
			{/* tường */}
			<mesh position={[0, 0, -0.5]} receiveShadow>
				<planeGeometry args={[60, 60]} />
				<meshStandardMaterial map={wallTex} bumpMap={wallTex} bumpScale={1.6} roughness={0.96} metalness={0} envMapIntensity={0.25} />
			</mesh>
			{/* poster gốc: bìa dày, viền trắng */}
			<mesh geometry={posterGeo} castShadow receiveShadow>
				<meshStandardMaterial map={posterTex} bumpMap={grainTex} bumpScale={0.35} roughness={0.78} metalness={0} envMapIntensity={0.5} />
			</mesh>
			{/* các bản photo */}
			{lay.copies.map((c, i) => {
				const ps = copyPose(c, f);
				if (c.drop && f < c.st) return null;
				return (
					<mesh key={i} geometry={copyGeo[i]} position={ps.pos} rotation={ps.rot} castShadow receiveShadow>
						<meshStandardMaterial map={copyTex ? copyTex[i] : undefined} color={copyTex ? '#ffffff' : '#bdbbb3'} roughness={0.93} metalness={0} side={THREE.DoubleSide} envMapIntensity={0.35} />
					</mesh>
				);
			})}
			{/* thanh đèn photocopy quét từ đỉnh xuống đáy poster */}
			{scanOn > 0 ? (
				<group position={[0, scanY, 0]}>
					<mesh position={[0, 0, 0.022]}>
						<planeGeometry args={[PW + 0.1, 0.085]} />
						<meshBasicMaterial color={barColor} toneMapped={false} transparent opacity={scanOn} />
					</mesh>
					<mesh position={[0, 0, 0.016]}>
						<planeGeometry args={[PW + 1.1, 1.3]} />
						<meshBasicMaterial map={glowTex} color="#9dffd9" transparent opacity={0.62 * scanOn} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
					</mesh>
					<pointLight position={[0, 0, 0.7]} color="#b8ffe4" intensity={7 * scanOn} distance={4.5} decay={2} />
				</group>
			) : null}
		</>
	);
};

/* ───────────────────────── cảnh ───────────────────────── */
export const S1: React.FC = () => {
	const f = useCurrentFrame();
	const {VW, VH, land, L} = useFmt();
	const ok = useFonts();
	const lay = L(LAY_P, LAY_L);
	const cs = camS1(f, lay);
	const cam = useMemo(() => new THREE.PerspectiveCamera(), []);
	applyCam(cam, cs, VW / VH);
	const ribs = useMemo(() => {
		const hero = new THREE.PerspectiveCamera();
		applyCam(hero, camS1(HERO, lay), VW / VH);
		return {tape: ribbonFromHero(hero, lay.tape), tape2: ribbonFromHero(hero, lay.tape2), dark: ribbonFromHero(hero, lay.dark)};
	}, [lay, VW, VH]);
	const t = P(f, SWING0, SWING1, IN_OUT_80);
	const e = P(f, 59, 73, IN3);
	// nét: bám tiêu đề poster
	const focusPt: V3 = [0, mix(0.3, 0.25, t), 0];
	const dFocus = Math.hypot(cs.pos[0] - focusPt[0], cs.pos[1] - focusPt[1], cs.pos[2] - focusPt[2]);
	const fg = c01((f - 28) / 5); // vật tiền cảnh lộ dần khi máy lượn sang góc cận
	const whipX = 54 * e * e;
	const whipOn = whipX > 0.6;
	const tau = f - 73;
	return (
		<AbsoluteFill style={{background: '#020708', overflow: 'hidden'}}>
			<svg width={0} height={0} style={{position: 'absolute'}}>
				<filter id="o1-s1-whip" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
					<feGaussianBlur stdDeviation={`${whipX.toFixed(1)} ${(whipX * 0.12).toFixed(1)}`} edgeMode="duplicate" />
				</filter>
			</svg>
			<AbsoluteFill style={{filter: whipOn ? 'url(#o1-s1-whip)' : undefined}}>
				<Stage3D bg="#020708" fov={lay.fov} env={0.16} shadowType="percentage">
					<CamRig pos={cs.pos} look={cs.look} fov={cs.fov} roll={cs.roll} />
					<World f={f} ok={ok} lay={lay} />
					<Fx focus={dFocus} range={mix(4.5, 0.95, t)} bokeh={mix(2.5, 6.5, t)} bloom={0.55} thr={0.92} vig={0.5} />
				</Stage3D>
				{/* quầng ấm quanh vùng nắng */}
				<AbsoluteFill style={{mixBlendMode: 'screen', background: `radial-gradient(ellipse 55% 38% at ${mix(46, 40, t)}% ${mix(46, 58, t)}%, rgba(255,132,58,${(0.1 + 0.05 * t).toFixed(3)}), transparent 72%)`, pointerEvents: 'none'}} />
				{/* vật tối bóng (tiền cảnh, lệch nét) */}
				<Pinned cam={cam} rib={ribs.dark} VW={VW} VH={VH} artW={300} artH={620} blur={lay.tapeBlur * 0.8 + whipX * 0.2} opacity={fg}>
					<div style={{position: 'absolute', inset: 0, borderRadius: 54, background: 'linear-gradient(118deg, #1b262a 0%, #0a0f11 22%, #05080a 60%, #131b1e 100%)', boxShadow: 'inset 0 0 0 5px rgba(120,150,155,.22), inset 14px 0 30px rgba(255,170,110,.14)'}} />
				</Pinned>
				{/* băng vàng-đen */}
				<Pinned cam={cam} rib={ribs.tape2} VW={VW} VH={VH} artW={2400} artH={96} blur={lay.tapeBlur * 0.7 + whipX * 0.2} opacity={fg}>
					<TapeArt w={2400} h={96} id="o1-tape2" shade={0.9} shadeAt={mix(0.3, 0.42, f / 73)} />
				</Pinned>
				<Pinned cam={cam} rib={ribs.tape} VW={VW} VH={VH} artW={2700} artH={180} blur={lay.tapeBlur + whipX * 0.2} opacity={fg}>
					<TapeArt w={2700} h={180} id="o1-tape" shade={1} shadeAt={mix(0.36, 0.5, f / 73)} />
				</Pinned>
				<Vig o={0.5} inner={48} />
			</AbsoluteFill>
			<WipeTape tau={tau} />
		</AbsoluteFill>
	);
};
