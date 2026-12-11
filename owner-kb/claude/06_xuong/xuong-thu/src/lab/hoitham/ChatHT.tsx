// AIMM · HỎI THĂM HỌC VIÊN — đoạn CHAT 3D (0 → drop 11,417 s), 16:9.
// Brief Việt chốt 14/11: bóng teal + glow mint · thanh tiêu đề lộ khi lùi máy · camera 3D MẠNH · nền doodle icon nét mảnh tự vẽ.
// Mốc giây lấy từ QC\PHASE 2 - nhac + nhip\2\bang.json (nhạc đã ghép, đo phách thật).
// LUẬT: mọi chuyển động là hàm của useCurrentFrame(); không useFrame / Math.random / Date.now.
import React, {useEffect, useLayoutEffect, useMemo, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useLoader, useThree} from '@react-three/fiber';
import {Bloom, DepthOfField, EffectComposer, ToneMapping, Vignette} from '@react-three/postprocessing';
import {ToneMappingMode} from 'postprocessing';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {PostFxSync} from '../../motion/postfx';
import {keyedCamera, monotone, CamKey, V3} from '../../motion/camera3d';

export const W = 1920;
export const H = 1080;
export const FPS = 30;
export const CUT = 342; // frame đầu tiên của showcase (drop 11,417 s nằm trong frame 342)
export const N = CUT;

/* ───────── màu ───────── */
const C = {
	bg: '#04100F',
	wall: '#071A1E',
	doodle: 'rgba(150,215,210,0.085)',
	mx0: '#127480', mx1: '#0A4A53',
	hv0: '#21363B', hv1: '#16262A',
	head: '#0A2226',
	mint: '#00F7A9',
	text: 'rgba(255,255,255,0.94)',
	time: 'rgba(255,255,255,0.52)',
};
const FONT = (w: number | string, px: number) => `${w} ${px}px SFPD, "Segoe UI Emoji", "Segoe UI Symbol", sans-serif`;

/* ───────── font ───────── */
const FACES: [string, string][] = [['400', 'Regular'], ['500', 'Medium'], ['600', 'Semibold'], ['700', 'Bold']];
let fontsP: Promise<unknown> | null = null;
const loadFonts = () =>
	(fontsP ??= Promise.all(
		FACES.map(([w, n]) => new FontFace('SFPD', `url(${staticFile(`fonts/SF-Pro-Display-${n}.otf`)})`, {weight: w}).load().then((f) => (document.fonts as unknown as {add: (f: FontFace) => void}).add(f))),
	));
const useFontsReady = () => {
	const [ok, setOk] = useState(false);
	const [h] = useState(() => delayRender('chat: font SF Pro'));
	useEffect(() => {
		loadFonts()
			.catch((e) => console.error('font', e))
			.then(() => {
				setOk(true);
				continueRender(h);
			});
	}, [h]);
	return ok;
};

/* ───────── kịch bản tin nhắn (giây video) ───────── */
type Who = 'mx' | 'hv';
type Msg = {id: string; who: Who; kind: 'text' | 'big' | 'album' | 'typing'; text?: string; t: number; tEnd?: number; time?: string; head?: boolean; slotOf?: string};
const MSGS: Msg[] = [
	{id: 'm1', who: 'mx', kind: 'text', text: 'chào bạn 👋', t: 0.47, time: '21:14', head: true},
	{id: 'm2', who: 'mx', kind: 'text', text: 'khoá level 3 xong rồi', t: 1.44, time: '21:14'},
	{id: 'm3', who: 'mx', kind: 'text', text: 'bạn làm được gì chưa?', t: 2.4, time: '21:14'},
	{id: 'ty1', who: 'hv', kind: 'typing', t: 4.29, tEnd: 5.74, slotOf: 'h1'},
	{id: 'h1', who: 'hv', kind: 'text', text: 'cũng tạm thôi...', t: 5.74, time: '21:16', head: true},
	{id: 'ty2', who: 'hv', kind: 'typing', t: 6.7, tEnd: 7.65, slotOf: 'al'},
	{id: 'al', who: 'hv', kind: 'album', t: 7.65, time: '21:16'},
	{id: 'ty3', who: 'hv', kind: 'typing', t: 9.06, tEnd: 9.54, slotOf: 'h2'},
	{id: 'h2', who: 'hv', kind: 'big', text: 'MÌNH KHÔNG TIN MÌNH\nLÀM RA MẤY CÁI NÀY 🔥', t: 9.54, time: '21:17'},
];
const ALBUM = [
	{img: 'thumb/S06.jpg', t: 7.65, dur: '0:58'},
	{img: 'thumb/S35.jpg', t: 8.11, dur: '0:23'},
	{img: 'thumb/S21.jpg', t: 8.59, dur: '1:05'},
];

/* ───────── bố cục (px giao diện; 100 px = 1 đơn vị thế giới) ───────── */
const U = 100;
const RES = 3; // px canvas / px giao diện
const TAIL = 14;
const R = 20;
const PADX = 24;
const PADY = 15;
const XR = 470; // mép phải bóng MagentX
const XL = -470; // mép trái bóng học viên
const TILE = {w: 240, h: 135, gap: 6, pad: 6};
type Box = {id: string; who: Who; kind: Msg['kind']; x: number; y: number; w: number; h: number; tail: boolean; lines?: string[]; tw?: number[]};

let mctx: CanvasRenderingContext2D | null = null;
const measure = (s: string, f: string) => {
	if (!mctx) mctx = document.createElement('canvas').getContext('2d');
	mctx!.font = f;
	return mctx!.measureText(s).width;
};
const timeW = (who: Who) => measure('21:14', FONT(400, 19)) + (who === 'mx' ? 30 : 0);

const layout = (): Record<string, Box> => {
	const out: Record<string, Box> = {};
	let y = 175;
	let prev: Who | null = null;
	for (const m of MSGS) {
		if (m.kind === 'typing') continue;
		y += prev === null ? 0 : prev === m.who ? 10 : 28;
		let w = 0;
		let h = 0;
		let lines: string[] | undefined;
		let tw: number[] | undefined;
		if (m.kind === 'text') {
			const t = measure(m.text!, FONT(400, 34));
			w = PADX + t + 18 + timeW(m.who) + PADX;
			h = PADY * 2 + 44;
		} else if (m.kind === 'big') {
			lines = m.text!.split('\n');
			tw = lines.map((l) => measure(l, FONT(700, 44)));
			w = PADX * 2 + Math.max(...tw) + 8;
			h = PADY * 2 + lines.length * 54 + 22;
		} else {
			w = TILE.pad * 2 + TILE.w * 3 + TILE.gap * 2;
			h = TILE.pad + TILE.h + 30;
		}
		const x = m.who === 'mx' ? XR - w / 2 : XL + w / 2;
		out[m.id] = {id: m.id, who: m.who, kind: m.kind, x, y: y + h / 2, w, h, tail: !!m.head, lines, tw};
		y += h;
		prev = m.who;
	}
	for (const m of MSGS) {
		if (m.kind !== 'typing') continue;
		const s = out[m.slotOf!];
		const w = 96;
		const h = 58;
		out[m.id] = {id: m.id, who: m.who, kind: 'typing', x: XL + w / 2, y: s.y - s.h / 2 + h / 2, w, h, tail: s.tail};
	}
	return out;
};
/** px giao diện → thế giới (y lật) */
const wx = (px: number) => px / U;
const wy = (py: number) => -py / U;

/* ───────── vẽ canvas ───────── */
const pathBubble = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, tail: 'tr' | 'tl' | null) => {
	g.beginPath();
	if (tail === 'tl') {
		g.moveTo(x - TAIL, y);
	} else g.moveTo(x + r, y);
	if (tail === 'tr') {
		g.lineTo(x + w + TAIL, y);
		g.lineTo(x + w, y + TAIL * 1.25);
	} else {
		g.lineTo(x + w - r, y);
		g.quadraticCurveTo(x + w, y, x + w, y + r);
	}
	g.lineTo(x + w, y + h - r);
	g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
	g.lineTo(x + r, y + h);
	g.quadraticCurveTo(x, y + h, x, y + h - r);
	if (tail === 'tl') {
		g.lineTo(x, y + TAIL * 1.25);
		g.lineTo(x - TAIL, y);
	} else {
		g.lineTo(x, y + r);
		g.quadraticCurveTo(x, y, x + r, y);
	}
	g.closePath();
};
const tailOf = (b: Box): 'tr' | 'tl' | null => (b.tail ? (b.who === 'mx' ? 'tr' : 'tl') : null);

const ticks = (g: CanvasRenderingContext2D, x: number, y: number) => {
	g.strokeStyle = C.mint;
	g.lineWidth = 2.2;
	g.lineCap = 'round';
	g.lineJoin = 'round';
	for (const dx of [0, 6]) {
		g.beginPath();
		g.moveTo(x + dx, y);
		g.lineTo(x + dx + 4.5, y + 4.5);
		g.lineTo(x + dx + 13, y - 5);
		g.stroke();
	}
};

const bubbleCanvas = (b: Box) => {
	const cw = b.w + TAIL * 2;
	const c = document.createElement('canvas');
	c.width = Math.ceil(cw * RES);
	c.height = Math.ceil(b.h * RES);
	const g = c.getContext('2d')!;
	g.scale(RES, RES);
	const ox = TAIL;
	pathBubble(g, ox, 0, b.w, b.h, R, tailOf(b));
	const gr = g.createLinearGradient(0, 0, 0, b.h);
	gr.addColorStop(0, b.who === 'mx' ? C.mx0 : C.hv0);
	gr.addColorStop(1, b.who === 'mx' ? C.mx1 : C.hv1);
	g.fillStyle = gr;
	g.fill();
	// viền sáng mảnh phía trên (chất liệu)
	g.save();
	g.clip();
	const hl = g.createLinearGradient(0, 0, 0, 22);
	hl.addColorStop(0, b.who === 'mx' ? 'rgba(120,255,215,0.22)' : 'rgba(255,255,255,0.10)');
	hl.addColorStop(1, 'rgba(255,255,255,0)');
	g.fillStyle = hl;
	g.fillRect(0, 0, cw, 22);
	g.restore();
	g.textBaseline = 'middle';
	if (b.kind === 'text') {
		const m = MSGS.find((q) => q.id === b.id)!;
		g.font = FONT(400, 34);
		g.fillStyle = C.text;
		g.fillText(m.text!, ox + PADX, b.h / 2 + 1);
		g.font = FONT(400, 19);
		g.fillStyle = C.time;
		const tw = measure('21:14', FONT(400, 19));
		const tx = ox + b.w - PADX - (b.who === 'mx' ? 30 : 0) - tw;
		g.fillText(m.time!, tx, b.h / 2 + 12);
		if (b.who === 'mx') ticks(g, ox + b.w - PADX - 22, b.h / 2 + 12);
	} else if (b.kind === 'big') {
		const m = MSGS.find((q) => q.id === b.id)!;
		g.font = FONT(700, 44);
		g.fillStyle = '#ffffff';
		(g as unknown as {letterSpacing: string}).letterSpacing = '0.5px';
		b.lines!.forEach((l, i) => g.fillText(l, ox + PADX, PADY + 54 * (i + 0.5) + 2));
		(g as unknown as {letterSpacing: string}).letterSpacing = '0px';
		g.font = FONT(400, 19);
		g.fillStyle = C.time;
		const tw = measure('21:17', FONT(400, 19));
		g.fillText(m.time!, ox + b.w - PADX - tw, b.h - PADY - 4);
	} else if (b.kind === 'album') {
		g.font = FONT(400, 19);
		g.fillStyle = C.time;
		const tw = measure('21:16', FONT(400, 19));
		g.fillText('21:16', ox + b.w - PADX - tw + 10, b.h - 15);
	}
	return {c, cw};
};

const glowCanvas = (w: number, h: number, color: string, blur = 26) => {
	const pad = blur * 3;
	const c = document.createElement('canvas');
	c.width = Math.ceil(w + pad * 2);
	c.height = Math.ceil(h + pad * 2);
	const g = c.getContext('2d')!;
	g.filter = `blur(${blur}px)`;
	g.fillStyle = color;
	g.beginPath();
	(g as unknown as {roundRect: (x: number, y: number, w: number, h: number, r: number) => void}).roundRect(pad, pad, w, h, R);
	g.fill();
	return {c, pad};
};

/** hoạ tiết doodle: icon nét mảnh (máy quay, clapper, film, play, sparkle AI, tai nghe, X MagentX, mic, bóng đèn, nốt nhạc, tim, chat) */
const doodleCanvas = (xPoly: number[][][] | null) => {
	const S = 1024;
	const c = document.createElement('canvas');
	c.width = c.height = S;
	const g = c.getContext('2d')!;
	g.fillStyle = C.wall;
	g.fillRect(0, 0, S, S);
	g.strokeStyle = C.doodle;
	g.fillStyle = C.doodle;
	g.lineWidth = 3;
	g.lineCap = 'round';
	g.lineJoin = 'round';
	const rnd = (i: number, k: number) => {
		const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
		return x - Math.floor(x);
	};
	const icons: ((g: CanvasRenderingContext2D) => void)[] = [
		(g) => { // máy quay
			g.strokeRect(-26, -16, 40, 32);
			g.beginPath(); g.moveTo(14, -6); g.lineTo(30, -15); g.lineTo(30, 15); g.lineTo(14, 6); g.stroke();
			g.beginPath(); g.arc(-14, -26, 8, 0, 7); g.arc(4, -26, 8, 0, 7); g.stroke();
		},
		(g) => { // clapper
			g.strokeRect(-26, -8, 52, 34);
			g.beginPath(); g.moveTo(-26, -8); g.lineTo(-22, -26); g.lineTo(28, -18); g.lineTo(26, -8); g.stroke();
			for (const x of [-12, 2, 16]) { g.beginPath(); g.moveTo(x, -22); g.lineTo(x - 6, -9); g.stroke(); }
		},
		(g) => { // film
			g.strokeRect(-18, -30, 36, 60);
			for (let y = -24; y <= 20; y += 11) { g.strokeRect(-14, y, 5, 5); g.strokeRect(9, y, 5, 5); }
		},
		(g) => { // play
			g.beginPath(); g.arc(0, 0, 26, 0, 7); g.stroke();
			g.beginPath(); g.moveTo(-8, -12); g.lineTo(13, 0); g.lineTo(-8, 12); g.closePath(); g.stroke();
		},
		(g) => { // sparkle AI
			const st = (s: number) => { g.beginPath(); g.moveTo(0, -s); g.quadraticCurveTo(0, 0, s, 0); g.quadraticCurveTo(0, 0, 0, s); g.quadraticCurveTo(0, 0, -s, 0); g.quadraticCurveTo(0, 0, 0, -s); g.stroke(); };
			st(26); g.save(); g.translate(22, -20); st(9); g.restore();
		},
		(g) => { // tai nghe
			g.beginPath(); g.arc(0, 4, 24, Math.PI, 0); g.stroke();
			g.strokeRect(-30, 4, 11, 20); g.strokeRect(19, 4, 11, 20);
		},
		(g) => { // X MagentX (3 mảnh)
			if (!xPoly) return;
			g.save(); g.scale(0.55, 0.55); g.translate(-50, -50);
			for (const poly of xPoly) { g.beginPath(); poly.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.stroke(); }
			g.restore();
		},
		(g) => { // mic
			g.beginPath(); (g as unknown as {roundRect: (...a: number[]) => void}).roundRect(-9, -28, 18, 32, 9); g.stroke();
			g.beginPath(); g.arc(0, -2, 17, 0, Math.PI); g.stroke(); g.beginPath(); g.moveTo(0, 15); g.lineTo(0, 26); g.moveTo(-10, 26); g.lineTo(10, 26); g.stroke();
		},
		(g) => { // bóng đèn
			g.beginPath(); g.arc(0, -8, 18, Math.PI * 0.8, Math.PI * 2.2); g.lineTo(7, 16); g.lineTo(-7, 16); g.closePath(); g.stroke();
			g.beginPath(); g.moveTo(-7, 22); g.lineTo(7, 22); g.stroke();
		},
		(g) => { // nốt nhạc
			g.beginPath(); g.ellipse(-12, 16, 9, 7, -0.4, 0, 7); g.stroke(); g.beginPath(); g.moveTo(-4, 14); g.lineTo(-4, -24); g.lineTo(18, -18); g.lineTo(18, 8); g.stroke();
			g.beginPath(); g.ellipse(10, 10, 9, 7, -0.4, 0, 7); g.stroke();
		},
		(g) => { // tim
			g.beginPath(); g.moveTo(0, 20); g.bezierCurveTo(-34, -2, -18, -30, 0, -12); g.bezierCurveTo(18, -30, 34, -2, 0, 20); g.stroke();
		},
		(g) => { // bóng chat
			g.beginPath(); (g as unknown as {roundRect: (...a: number[]) => void}).roundRect(-26, -20, 52, 34, 10); g.stroke();
			g.beginPath(); g.moveTo(-12, 14); g.lineTo(-18, 26); g.lineTo(0, 14); g.stroke();
		},
	];
	// lưới so le có nhiễu để không thấy vết lặp
	let k = 0;
	for (let row = 0; row < 8; row++) {
		for (let col = 0; col < 8; col++) {
			const x = (col + 0.5 + (row % 2) * 0.5) * (S / 8) + (rnd(k, 1) - 0.5) * 40;
			const y = (row + 0.5) * (S / 8) + (rnd(k, 2) - 0.5) * 40;
			g.save();
			g.translate(((x % S) + S) % S, y);
			g.rotate((rnd(k, 3) - 0.5) * 0.9);
			const s = 0.8 + rnd(k, 4) * 0.45;
			g.scale(s, s);
			icons[Math.floor(rnd(k, 5) * icons.length)](g);
			g.restore();
			k++;
		}
	}
	return c;
};

const headerCanvas = () => {
	const w = 1040;
	const h = 120;
	const c = document.createElement('canvas');
	c.width = w * RES;
	c.height = h * RES;
	const g = c.getContext('2d')!;
	g.scale(RES, RES);
	g.fillStyle = C.head;
	g.fillRect(0, 0, w, h);
	g.fillStyle = 'rgba(0,247,169,0.18)';
	g.fillRect(0, h - 1.5, w, 1.5);
	// mũi tên quay lại
	g.strokeStyle = 'rgba(255,255,255,0.75)';
	g.lineWidth = 3;
	g.lineCap = 'round';
	g.beginPath(); g.moveTo(44, 46); g.lineTo(30, 60); g.lineTo(44, 74); g.stroke();
	// avatar
	const ax = 100;
	const ay = 60;
	const gr = g.createLinearGradient(ax - 30, ay - 30, ax + 30, ay + 30);
	gr.addColorStop(0, '#00F7A9');
	gr.addColorStop(1, '#0E4A52');
	g.fillStyle = gr;
	g.beginPath(); g.arc(ax, ay, 30, 0, 7); g.fill();
	g.fillStyle = '#022A32';
	g.font = FONT(700, 22);
	g.textBaseline = 'middle';
	g.textAlign = 'center';
	g.fillText('HV', ax, ay + 1);
	g.textAlign = 'left';
	g.fillStyle = '#ffffff';
	g.font = FONT(600, 30);
	g.fillText('Học viên Level 3', 148, 47);
	g.font = FONT(400, 19);
	g.fillStyle = 'rgba(0,247,169,0.85)';
	g.fillText('AI Media Mastery · đang hoạt động', 148, 80);
	// icon gọi video + gọi thoại
	g.strokeStyle = 'rgba(255,255,255,0.75)';
	g.lineWidth = 2.6;
	g.strokeRect(w - 150, 48, 30, 24);
	g.beginPath(); g.moveTo(w - 120, 56); g.lineTo(w - 108, 50); g.lineTo(w - 108, 70); g.lineTo(w - 120, 64); g.stroke();
	g.beginPath();
	g.moveTo(w - 66, 48); g.quadraticCurveTo(w - 70, 66, w - 52, 76); g.lineTo(w - 46, 70); g.lineTo(w - 54, 63); g.lineTo(w - 58, 66); g.quadraticCurveTo(w - 62, 60, w - 60, 54); g.lineTo(w - 56, 50); g.lineTo(w - 62, 44); g.closePath(); g.stroke();
	return c;
};

const overlayCanvas = (dur: string) => {
	const c = document.createElement('canvas');
	c.width = TILE.w * RES;
	c.height = TILE.h * RES;
	const g = c.getContext('2d')!;
	g.scale(RES, RES);
	const sh = g.createLinearGradient(0, TILE.h - 40, 0, TILE.h);
	sh.addColorStop(0, 'rgba(0,0,0,0)');
	sh.addColorStop(1, 'rgba(0,0,0,0.55)');
	g.fillStyle = sh;
	g.fillRect(0, TILE.h - 40, TILE.w, 40);
	g.fillStyle = 'rgba(10,20,22,0.45)';
	g.beginPath(); g.arc(TILE.w / 2, TILE.h / 2, 24, 0, 7); g.fill();
	g.strokeStyle = 'rgba(255,255,255,0.9)';
	g.lineWidth = 2;
	g.stroke();
	g.fillStyle = '#ffffff';
	g.beginPath(); g.moveTo(TILE.w / 2 - 7, TILE.h / 2 - 11); g.lineTo(TILE.w / 2 + 12, TILE.h / 2); g.lineTo(TILE.w / 2 - 7, TILE.h / 2 + 11); g.closePath(); g.fill();
	g.font = FONT(600, 16);
	g.textBaseline = 'middle';
	g.fillText('▶ ' + dur, 10, TILE.h - 14);
	return c;
};

const tex = (c: HTMLCanvasElement, repeat?: [number, number]) => {
	const t = new THREE.CanvasTexture(c);
	t.colorSpace = THREE.SRGBColorSpace;
	t.anisotropy = 16;
	t.generateMipmaps = true;
	t.minFilter = THREE.LinearMipmapLinearFilter;
	if (repeat) {
		t.wrapS = t.wrapT = THREE.RepeatWrapping;
		t.repeat.set(repeat[0], repeat[1]);
	}
	return t;
};

/** khối bóng chat dày: mặt trước hướng +Z, UV phẳng theo canvas (kể cả đuôi) */
const bubbleGeo = (b: Box, depth: number) => {
	const w = wx(b.w);
	const h = b.h / U;
	const r = R / U;
	const t = TAIL / U;
	const tl = tailOf(b);
	const s = new THREE.Shape();
	const x = -w / 2;
	const y = -h / 2;
	// path ngược chiều canvas (y lên): đi từ dưới-trái
	s.moveTo(x + r, y);
	s.lineTo(x + w - r, y);
	s.quadraticCurveTo(x + w, y, x + w, y + r);
	if (tl === 'tr') {
		s.lineTo(x + w, y + h - t * 1.25);
		s.lineTo(x + w + t, y + h);
	} else {
		s.lineTo(x + w, y + h - r);
		s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
	}
	if (tl === 'tl') {
		s.lineTo(x - t, y + h);
		s.lineTo(x, y + h - t * 1.25);
	} else {
		s.lineTo(x + r, y + h);
		s.quadraticCurveTo(x, y + h, x, y + h - r);
	}
	s.lineTo(x, y + r);
	s.quadraticCurveTo(x, y, x + r, y);
	const bev = Math.min(0.018, depth / 3);
	const geo = new THREE.ExtrudeGeometry(s, {depth, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 4, curveSegments: 14});
	geo.translate(0, 0, -depth);
	const pos = geo.getAttribute('position');
	const uv = geo.getAttribute('uv');
	const cw = w + t * 2;
	for (let i = 0; i < pos.count; i++) uv.setXY(i, (pos.getX(i) + cw / 2) / cw, (pos.getY(i) + h / 2) / h);
	uv.needsUpdate = true;
	geo.computeVertexNormals();
	return geo;
};

/* ───────── nhịp chuyển động ───────── */
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const OUT3 = (t: number) => 1 - (1 - t) ** 3;
const fr = (s: number) => Math.round(s * FPS);
/** pop vào: bắt đầu 2 frame trước phách, đầy đủ sau ~5 frame, vượt 4 % rồi về 1 */
const pop = (f: number, t: number) => {
	const p = clamp01((f - (fr(t) - 2)) / 7);
	if (p <= 0) return {s: 0, z: 0, a: 0, flash: 0};
	const e = OUT3(p);
	const over = Math.sin(Math.PI * clamp01(p * 1.15)) * 0.045 * (1 - p * 0.6);
	return {s: 0.78 + 0.22 * e + over, z: 0.45 * (1 - e), a: clamp01(p * 2.2), flash: Math.max(0, 1 - (f - fr(t)) / 14)};
};
/** biến mất nhanh (bóng "đang gõ" khi tin thật tới) */
const out = (f: number, t: number) => clamp01(1 - (f - (fr(t) - 2)) / 3);

/* ───────── thành phần 3D ───────── */
const Env: React.FC<{intensity: number}> = ({intensity}) => {
	const {gl, scene} = useThree();
	const t = useMemo(() => {
		const pm = new THREE.PMREMGenerator(gl);
		const x = pm.fromScene(new RoomEnvironment(), 0.04).texture;
		pm.dispose();
		return x;
	}, [gl]);
	useLayoutEffect(() => {
		scene.environment = t;
		scene.environmentIntensity = intensity;
	}, [scene, t, intensity]);
	return null;
};

const Bubble: React.FC<{b: Box; f: number; t: number; tEnd?: number}> = ({b, f, t, tEnd}) => {
	const depth = 0.07;
	const geo = useMemo(() => bubbleGeo(b, depth), [b]);
	const {c} = useMemo(() => bubbleCanvas(b), [b]);
	const map = useMemo(() => tex(c), [c]);
	const glow = useMemo(() => {
		const {c: gc, pad} = glowCanvas(b.w, b.h, b.who === 'mx' ? '#00F7A9' : '#7FD8D0', b.who === 'mx' ? 26 : 22);
		return {t: tex(gc), pad};
	}, [b]);
	const shadow = useMemo(() => {
		const {c: sc, pad} = glowCanvas(b.w, b.h, 'rgba(0,0,0,1)', 18);
		return {t: tex(sc), pad};
	}, [b]);
	const p = pop(f, t);
	const gone = tEnd != null ? out(f, tEnd) : 1;
	if (p.a <= 0 || gone <= 0) return null;
	const a = p.a * gone;
	const s = p.s * (tEnd != null ? 0.85 + 0.15 * gone : 1);
	// neo pop ở góc có đuôi (MX: trên-phải, HV: trên-trái)
	const ax = (b.who === 'mx' ? 1 : -1) * wx(b.w) / 2;
	const ay = b.h / U / 2;
	const cx = wx(b.x);
	const cy = wy(b.y);
	const lift = 0.13 + p.z;
	const isMx = b.who === 'mx';
	const glowA = isMx ? 0.34 + 0.4 * p.flash : 0.06 + 0.22 * p.flash;
	return (
		<group position={[cx + ax, cy + ay, 0]}>
			<group scale={[s, s, 1]} position={[-ax * 1, -ay * 1, 0]}>
				{/* bóng đổ mềm trên nền */}
				<mesh position={[0.07, -0.1, 0.006]} renderOrder={1}>
					<planeGeometry args={[wx(b.w + shadow.pad * 2), (b.h + shadow.pad * 2) / U]} />
					<meshBasicMaterial map={shadow.t} transparent opacity={0.55 * a} depthWrite={false} toneMapped={false} />
				</mesh>
				{/* quầng glow */}
				<mesh position={[0, 0, 0.012]} renderOrder={2}>
					<planeGeometry args={[wx(b.w + glow.pad * 2), (b.h + glow.pad * 2) / U]} />
					<meshBasicMaterial map={glow.t} transparent opacity={glowA * a} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
				</mesh>
				<mesh geometry={geo} position={[0, 0, lift]} renderOrder={3}>
					<meshPhysicalMaterial
						map={map}
						emissiveMap={map}
						emissive="#ffffff"
						emissiveIntensity={0.5 + 0.25 * p.flash}
						roughness={0.32}
						metalness={0}
						clearcoat={0.35}
						clearcoatRoughness={0.4}
						transparent={a < 1}
						opacity={a}
						envMapIntensity={0.7}
					/>
				</mesh>
				{b.kind === 'typing' ? <Dots f={f} lift={lift + 0.012} /> : null}
			</group>
		</group>
	);
};

const Dots: React.FC<{f: number; lift: number}> = ({f, lift}) => {
	const geo = useMemo(() => new THREE.SphereGeometry(0.06, 16, 12), []);
	const mat = useMemo(() => new THREE.MeshStandardMaterial({color: '#A9C6C8', emissive: '#A9C6C8', emissiveIntensity: 0.55, roughness: 0.4}), []);
	return (
		<group position={[0, 0, lift]}>
			{[0, 1, 2].map((i) => {
				const ph = ((f / FPS) * 2.6 - i * 0.18) % 1;
				const up = ph < 0.4 ? Math.sin((ph / 0.4) * Math.PI) : 0;
				return <mesh key={i} geometry={geo} material={mat} position={[(i - 1) * 0.2, up * 0.07, 0]} scale={1 + up * 0.15} />;
			})}
		</group>
	);
};

/** khung S35 chạy trong ô giữa lúc dive: frame 330 → 341 = frame 148 → 159 của 8.mp4; sau cắt (342) showcase chạy tiếp từ frame 160 */
const SEQ_F0 = 330;
const SEQ = Array.from({length: 12}, (_, i) => `seq/s35_${148 + i}.jpg`);

const Tile: React.FC<{img: string; dur: string; x: number; y: number; z: number; f: number; t: number; seq?: boolean}> = ({img, dur, x, y, z, f, t, seq}) => {
	const still = useLoader(THREE.TextureLoader, staticFile(img));
	const frames = useLoader(THREE.TextureLoader, seq ? SEQ.map((s) => staticFile(s)) : [staticFile(img)]);
	useLayoutEffect(() => {
		for (const m of [still, ...frames]) {
			m.colorSpace = THREE.SRGBColorSpace;
			m.anisotropy = 16;
			m.needsUpdate = true;
		}
	}, [still, frames]);
	const map = seq && f >= SEQ_F0 ? frames[Math.min(SEQ.length - 1, f - SEQ_F0)] : still;
	const ov = useMemo(() => tex(overlayCanvas(dur)), [dur]);
	const geo = useMemo(() => {
		const b: Box = {id: 'tile', who: 'hv', kind: 'text', x: 0, y: 0, w: TILE.w, h: TILE.h, tail: false};
		return bubbleGeo(b, 0.02);
	}, []);
	// ô hiện cùng bóng album (mờ tối + vòng đang tải); tới đúng phách của nó thì "tải xong": sáng lên + nảy nhẹ
	const base = pop(f, ALBUM[0].t);
	if (base.a <= 0) return null;
	const rdy = clamp01((f - (fr(t) - 1)) / 4);
	const kick = Math.sin(Math.PI * clamp01((f - (fr(t) - 1)) / 7)) * 0.05 * (rdy > 0 ? 1 : 0);
	const sc = base.s * (1 + kick);
	// UV của bubbleGeo chừa TAIL hai bên → co lại cho ảnh phủ kín
	const k = TILE.w / (TILE.w + TAIL * 2);
	map.repeat.set(1 / k, 1);
	map.offset.set(-(1 / k - 1) / 2, 0);
	const gone = clamp01(1 - (f - fr(10.94)) / 6);
	return (
		<group position={[x, y, z + base.z * 0.6 + kick * 1.5]} scale={[sc, sc, 1]}>
			<mesh geometry={geo} renderOrder={4}>
				<meshBasicMaterial map={map} toneMapped={false} transparent={base.a < 1} opacity={base.a} color={new THREE.Color().setScalar(0.32 + 0.68 * rdy + 0.25 * kick * 20 * (1 - rdy * 0.6))} />
			</mesh>
			{rdy < 1 ? (
				<mesh position={[0, 0, 0.006]} rotation={[0, 0, -f * 0.32]} renderOrder={6}>
					<ringGeometry args={[0.15, 0.18, 40, 1, 0, Math.PI * 1.45]} />
					<meshBasicMaterial color="#ffffff" transparent opacity={0.85 * base.a * (1 - rdy)} depthWrite={false} toneMapped={false} />
				</mesh>
			) : null}
			<mesh position={[0, 0, 0.004]} renderOrder={5}>
				<planeGeometry args={[TILE.w / U, TILE.h / U]} />
				<meshBasicMaterial map={ov} transparent opacity={base.a * rdy * gone} depthWrite={false} toneMapped={false} />
			</mesh>
		</group>
	);
};

/** nhãn ngày "Hôm nay" giữa trên (như app chat) */
const DateChip: React.FC = () => {
	const t = useMemo(() => {
		const w = 150;
		const h = 34;
		const c = document.createElement('canvas');
		c.width = w * RES;
		c.height = h * RES;
		const g = c.getContext('2d')!;
		g.scale(RES, RES);
		g.fillStyle = '#10292E';
		g.beginPath();
		(g as unknown as {roundRect: (...a: number[]) => void}).roundRect(0, 0, w, h, 10);
		g.fill();
		g.fillStyle = 'rgba(255,255,255,0.62)';
		g.font = FONT(500, 18);
		g.textAlign = 'center';
		g.textBaseline = 'middle';
		g.fillText('Hôm nay', w / 2, h / 2 + 1);
		return tex(c);
	}, []);
	return (
		<mesh position={[0, wy(147), 0.04]}>
			<planeGeometry args={[1.5, 0.34]} />
			<meshStandardMaterial map={t} emissiveMap={t} emissive="#ffffff" emissiveIntensity={0.4} transparent roughness={0.7} />
		</mesh>
	);
};

const Wall: React.FC<{xPoly: number[][][] | null}> = ({xPoly}) => {
	const t = useMemo(() => tex(doodleCanvas(xPoly), [5, 5]), [xPoly]);
	return (
		<mesh position={[0, -6, 0]} receiveShadow>
			<planeGeometry args={[52, 52]} />
			<meshStandardMaterial map={t} roughness={0.95} metalness={0} envMapIntensity={0.15} />
		</mesh>
	);
};

const Header: React.FC = () => {
	const t = useMemo(() => tex(headerCanvas()), []);
	return (
		<mesh position={[0, wy(60), 0.03]}>
			<planeGeometry args={[10.4, 1.2]} />
			<meshStandardMaterial map={t} emissiveMap={t} emissive="#ffffff" emissiveIntensity={0.45} roughness={0.6} />
		</mesh>
	);
};

const Dust: React.FC<{f: number}> = ({f}) => {
	const geo = useMemo(() => new THREE.SphereGeometry(1, 10, 8), []);
	const mats = useMemo(() => [new THREE.MeshBasicMaterial({color: new THREE.Color('#00F7A9').multiplyScalar(1.6), toneMapped: false}), new THREE.MeshBasicMaterial({color: new THREE.Color('#d8fff4').multiplyScalar(1.3), toneMapped: false})], []);
	const rnd = (i: number, k: number) => {
		const x = Math.sin(i * 91.3 + k * 47.7) * 24634.6345;
		return x - Math.floor(x);
	};
	const t = f / FPS;
	return (
		<group>
			{Array.from({length: 90}).map((_, i) => {
				const x = (rnd(i, 1) - 0.5) * 16 + Math.sin(t * 0.3 + i) * 0.15;
				const y = -rnd(i, 2) * 14 + 2 + t * 0.06 * (0.5 + rnd(i, 4));
				const z = 0.6 + rnd(i, 3) * 7;
				return <mesh key={i} geometry={geo} material={mats[i % 5 === 0 ? 0 : 1]} position={[x, y, z]} scale={0.008 + rnd(i, 5) * 0.016} />;
			})}
		</group>
	);
};

/* ───────── camera ───────── */
const useCamPlan = (L: Record<string, Box>) =>
	useMemo(() => {
		const P = (id: string, dx = 0, dy = 0): V3 => [wx(L[id].x) + dx, wy(L[id].y) + dy, 0.14];
		const al = L.al;
		const tileX = (i: number) => wx(al.x - al.w / 2 + TILE.pad + TILE.w / 2 + i * (TILE.w + TILE.gap));
		const tileY = wy(al.y - al.h / 2 + TILE.pad + TILE.h / 2);
		const tileZ = 0.13 + 0.03;
		const T2: V3 = [tileX(1), tileY, tileZ];
		const D = TILE.h / U / 2 / Math.tan((15 * Math.PI) / 180); // tile 16:9 phủ kín khung ở fov 30
		const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
		const yW = wy(L.h1.y) + 1.3;
		const keys: CamKey[] = [
			{f: 0, pos: add(P('m1'), [2.3, -3.0, 2.9]), look: P('m1', -0.2, -0.2), fov: 32},
			{f: 40, pos: add(P('m2'), [2.2, -3.0, 3.1]), look: P('m2', -0.2, 0.1), fov: 32},
			{f: 72, pos: add(P('m3'), [2.0, -3.1, 3.3]), look: P('m3', -0.2, 0.2), fov: 32},
			{f: 104, pos: add(P('m3'), [1.2, -4.3, 5.4]), look: P('m3', -0.8, -0.7), fov: 33},
			{f: 128, pos: [-4.3, yW - 6.0, 8.4], look: [-0.5, yW, 0], fov: 34},
			{f: 168, pos: [-3.6, yW - 6.3, 7.9], look: [-0.9, yW - 0.7, 0], fov: 34},
			{f: 204, pos: add(P('al'), [-3.6, -4.8, 7.0]), look: P('al', -0.2, 0.3), fov: 33},
			{f: 236, pos: add(P('al'), [-2.8, -4.4, 6.4]), look: P('al', 0, 0.1), fov: 32},
			{f: 266, pos: add(P('al'), [3.0, -4.2, 6.0]), look: P('al', 0.4, 0), fov: 31},
			{f: 288, pos: add(P('h2'), [1.9, -3.1, 7.4]), look: P('h2', 0.3, 0.1), fov: 31},
			{f: 306, pos: add(P('h2'), [1.1, -2.6, 6.7]), look: P('h2', 0.3, 0.1), fov: 30},
			{f: 326, pos: add(P('h2'), [-0.2, -2.2, 6.2]), look: P('h2', 0.1, 0.35), fov: 30},
			{f: CUT - 1, pos: [T2[0], T2[1], T2[2] + D * 0.915], look: T2, fov: 30}, // phóng ~109 % để góc bo ra khỏi khung → shot S35 sau cắt bắt đầu ở 109 %
		];
		// Việt 14/11 lần 2: "3D CAMERA MẠNH QUÁ, GIẢM NHẸ LẠI XÍU" → giữ khoảng cách tới điểm nhìn, độ lệch ngang/dọc ×TAME (góc nghiêng nhỏ lại), roll ×ROLL_K. Khoá dive cuối giữ nguyên.
		const TAME = 0.75;
		const tame = (k: CamKey): CamKey => {
			const o = [k.pos[0] - k.look[0], k.pos[1] - k.look[1], k.pos[2] - k.look[2]];
			const lat = Math.hypot(o[0], o[1]);
			const d = Math.hypot(lat, o[2]);
			const lat2 = lat * TAME;
			const z2 = Math.sqrt(Math.max(0.01, d * d - lat2 * lat2));
			const sc = lat > 1e-6 ? lat2 / lat : 0;
			return {...k, pos: [k.look[0] + o[0] * sc, k.look[1] + o[1] * sc, k.look[2] + z2]};
		};
		const cam = keyedCamera(keys.map((k, i) => (i < keys.length - 1 ? tame(k) : k)), FPS, 0);
		const ROLL_K = 0.65;
		const roll0 = monotone([
			[0, -11], [72, -7], [104, -2], [128, 5], [168, 3], [204, -4], [236, -6], [266, 7], [288, -3], [306, -5], [326, -3], [CUT - 1, 0],
		] as [number, number][]);
		const roll = (f: number) => roll0(f) * ROLL_K;
		// điểm lấy nét (DOF): tin mới nhất theo thời gian
		const focusAt = (f: number): V3 => {
			if (f < 40) return P('m1');
			if (f < 72) return P('m2');
			if (f < 104) return P('m3');
			if (f < 204) return [-1.2, yW - 0.4, 0.14];
			if (f < 288) return P('al');
			if (f < 330) return P('h2');
			return T2;
		};
		return {cam, roll, focusAt, T2, D};
	}, [L]);

const CamDrive: React.FC<{plan: ReturnType<typeof useCamPlan>; f: number}> = ({plan, f}) => {
	const {camera} = useThree();
	useLayoutEffect(() => {
		const s = plan.cam(f);
		const cam = camera as THREE.PerspectiveCamera;
		// lực nổi hữu cơ, tắt dần khi vào cú dive
		const k = 1 - clamp01((f - 318) / 18);
		const w = (sec: number, ph = 0) => Math.sin((Math.PI * 2 * f) / (sec * FPS) + ph);
		cam.position.set(s.pos.x + k * (0.07 * w(7) + 0.03 * w(3, 1.1)), s.pos.y + k * (0.06 * w(5, 0.4)), s.pos.z + k * 0.05 * w(11, 0.9));
		const r = (plan.roll(f) * Math.PI) / 180;
		cam.up.set(Math.sin(r), Math.cos(r), 0);
		cam.lookAt(s.look);
		cam.fov = s.fov;
		cam.near = 0.05;
		cam.far = 120;
		cam.updateProjectionMatrix();
		cam.updateMatrixWorld();
	}, [camera, plan, f]);
	return null;
};

/* ───────── cảnh ───────── */
export const ChatHT: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFontsReady();
	const [xPoly, setXPoly] = useState<number[][][] | null>(null);
	const [hx] = useState(() => delayRender('chat: logo X'));
	useEffect(() => {
		fetch(staticFile('brand/magentx-x.poly.json'))
			.then((r) => r.json())
			.then((j) => {
				// chuẩn hoá về khung 100×100
				const polys: number[][][] = (j.polys as {pts: number[][]; hole?: boolean}[]).filter((p) => !p.hole).map((p) => p.pts);
				const all = polys.flat();
				const xs = all.map((p) => p[0]);
				const ys = all.map((p) => p[1]);
				const s = 100 / Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
				setXPoly(polys.map((p) => p.map(([x, y]) => [(x - Math.min(...xs)) * s, (y - Math.min(...ys)) * s])));
			})
			.catch(() => setXPoly([]))
			.finally(() => continueRender(hx));
	}, [hx]);
	const L = useMemo(() => (ok ? layout() : null), [ok]);
	if (!ok || !L || xPoly === null) return <AbsoluteFill style={{background: C.bg}} />;
	return <Scene L={L} f={f} xPoly={xPoly} />;
};

const Scene: React.FC<{L: Record<string, Box>; f: number; xPoly: number[][][]}> = ({L, f, xPoly}) => {
	const plan = useCamPlan(L);
	const s = plan.cam(f);
	const fp = plan.focusAt(f);
	const focus = Math.hypot(s.pos.x - fp[0], s.pos.y - fp[1], s.pos.z - fp[2]);
	const al = L.al;
	const tileX = (i: number) => wx(al.x - al.w / 2 + TILE.pad + TILE.w / 2 + i * (TILE.w + TILE.gap));
	const tileY = wy(al.y - al.h / 2 + TILE.pad + TILE.h / 2);
	const dive = clamp01((f - 330) / (CUT - 1 - 330));
	return (
		<AbsoluteFill style={{background: C.bg}}>
			<ThreeCanvas width={W} height={H} camera={{fov: 32, near: 0.05, far: 120, position: [0, 0, 10]}} dpr={1} gl={{antialias: true, preserveDrawingBuffer: true}}>
				<color attach="background" args={[C.bg]} />
				<fog attach="fog" args={[C.bg, 9, 26]} />
				<Env intensity={0.35} />
				<CamDrive plan={plan} f={f} />
				<ambientLight intensity={0.35} color="#bfe9e2" />
				<directionalLight position={[-6, 6, 10]} intensity={1.1} color="#e8fffa" />
				<pointLight position={[wx(L.m2.x) + 1, wy(L.m2.y) + 2.5, 6]} intensity={3.2} distance={14} decay={1.4} color="#00F7A9" />
				<pointLight position={[wx(L.h2.x) - 2.5, wy(L.h2.y) + 2, 6.5]} intensity={2.6} distance={14} decay={1.4} color="#6ff5d6" />
				<Wall xPoly={xPoly} />
				<Header />
				<DateChip />
				{MSGS.filter((m) => m.kind !== 'album').map((m) => (
					<Bubble key={m.id} b={L[m.id]} f={f} t={m.t} tEnd={m.tEnd} />
				))}
				<Bubble b={L.al} f={f} t={ALBUM[0].t} />
				{ALBUM.map((a, i) => (
					<Tile key={i} img={a.img} dur={a.dur} x={tileX(i)} y={tileY} z={0.13 + 0.03} f={f} t={a.t} seq={i === 1} />
				))}
				<Dust f={f} />
				<EffectComposer multisampling={4}>
					<DepthOfField worldFocusDistance={focus} worldFocusRange={1.1 + 0.5 * (f >= 128 && f < 204 ? 1 : 0)} bokehScale={7 * (1 - dive)} />
					<Bloom luminanceThreshold={0.62} intensity={0.75} mipmapBlur />
					<Vignette offset={0.25} darkness={0.55 * (1 - dive)} />
					<ToneMapping mode={ToneMappingMode.NEUTRAL} />
				</EffectComposer>
				<PostFxSync />
			</ThreeCanvas>
		</AbsoluteFill>
	);
};
