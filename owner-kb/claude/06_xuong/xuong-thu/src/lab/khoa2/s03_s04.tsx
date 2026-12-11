// "KHÔNG COPY ĐƯỢC BẠN" v2 · S3 (bảng nút neon) + S4 (bài đăng của kẻ sao chép) — agent o2.
// MỘT "thế giới nút" duy nhất (BoardPicture): S3 quay nó qua cửa sổ, S4 dán đúng khung cắt cuối của S3 vào bài đăng.
// DOM thuần + bloom 2 lớp blend screen. Mọi giá trị là hàm của frame (không random, không CSS animation).
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, useCurrentFrame} from 'remotion';
import {AIM, IN_OUT, LAND} from '../../motion/easing';
import {POP_OVER_8} from '../../motion/motion2';
import {FONTS_READY} from '../../fonts';
import {Arrow, Cam, FUT, MONO, P, WH, WW, c01, flo, mix, rnd, useFmt} from './kit';

/* ───────────────────────── tiện ích ───────────────────────── */
const cl = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

/** nội suy Catmull-Rom (mốc không đều) qua các mốc [frame, v1, v2…]: vận tốc liên tục, KHÔNG dừng ở mốc */
const spl = (f: number, keys: number[][], idx = 1): number => {
	const n = keys.length;
	if (f <= keys[0][0]) return keys[0][idx];
	if (f >= keys[n - 1][0]) return keys[n - 1][idx];
	let i = 0;
	while (i < n - 2 && f > keys[i + 1][0]) i++;
	const k0 = keys[Math.max(0, i - 1)];
	const k1 = keys[i];
	const k2 = keys[i + 1];
	const k3 = keys[Math.min(n - 1, i + 2)];
	const dt = k2[0] - k1[0];
	const t = (f - k1[0]) / dt;
	const m1 = i > 0 ? (k2[idx] - k0[idx]) / (k2[0] - k0[0]) : (k2[idx] - k1[idx]) / dt;
	const m2 = i < n - 2 ? (k3[idx] - k1[idx]) / (k3[0] - k1[0]) : (k2[idx] - k1[idx]) / dt;
	const t2 = t * t;
	const t3 = t2 * t;
	return (2 * t3 - 3 * t2 + 1) * k1[idx] + (t3 - 2 * t2 + t) * dt * m1 + (-2 * t3 + 3 * t2) * k2[idx] + (t3 - t2) * dt * m2;
};

/** chờ font nạp xong (để đo bề rộng chữ thật cho camera bám con trỏ) */
let fontsOk = false;
const useFontsReady = () => {
	const [ok, setOk] = useState(fontsOk);
	useEffect(() => {
		if (ok) return;
		const h = delayRender('o2: chờ font để đo chữ');
		let alive = true;
		FONTS_READY.catch(() => undefined).then(() => {
			fontsOk = true;
			if (alive) setOk(true);
			continueRender(h);
		});
		return () => {
			alive = false;
		};
	}, [ok]);
	return ok;
};
let mctx: CanvasRenderingContext2D | null = null;
const tw = (text: string, cssFont: string) => {
	if (typeof document === 'undefined') return text.length * 22;
	if (!mctx) mctx = document.createElement('canvas').getContext('2d');
	if (!mctx) return text.length * 22;
	mctx.font = cssFont;
	return mctx.measureText(text).width;
};

/** hạt (feTurbulence nửa độ phân giải). blend screen cho nền tối, multiply cho nền sáng */
const Noise: React.FC<{id: string; seed: number; w: number; h: number; blend: 'screen' | 'multiply' | 'overlay'; o: number; freq?: number}> = ({id, seed, w, h, blend, o, freq = 0.85}) => (
	<div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, pointerEvents: 'none', mixBlendMode: blend, opacity: o, overflow: 'hidden'}}>
		<svg width={Math.ceil(w / 2)} height={Math.ceil(h / 2)} style={{transform: 'scale(2)', transformOrigin: '0 0', display: 'block'}}>
			<filter id={id}>
				<feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={2} seed={seed % 97} />
				<feColorMatrix type="saturate" values="0" />
			</filter>
			<rect width="100%" height="100%" filter={`url(#${id})`} />
		</svg>
	</div>
);

/** nhoè chuyển động theo trục khi máy lia/đẩy nhanh (sx, sy = độ lệch chuẩn px theo ngang/dọc) */
const MBlur: React.FC<{id: string; sx: number; sy: number; children: React.ReactNode}> = ({id, sx, sy, children}) => {
	const on = sx > 0.45 || sy > 0.45;
	return (
		<>
			{on ? (
				<svg width={0} height={0} style={{position: 'absolute'}}>
					<filter id={id} x="-4%" y="-4%" width="108%" height="108%" colorInterpolationFilters="sRGB">
						<feGaussianBlur stdDeviation={`${sx.toFixed(2)} ${sy.toFixed(2)}`} />
					</filter>
				</svg>
			) : null}
			<div style={{position: 'absolute', inset: 0, filter: on ? `url(#${id})` : undefined}}>{children}</div>
		</>
	);
};
/** độ nhoè từ vận tốc màn hình (px/frame) + tốc độ zoom (px/frame ở rìa) */
const mbOf = (v: number, zoomPx: number, max = 13, kv = 0.21) => Math.min(max, (Math.abs(v) > 5 ? kv * Math.abs(v) : 0) + (zoomPx > 13 ? Math.min(5, 0.12 * zoomPx) : 0));

/* ───────────────────────── hình học dùng chung S3 ↔ S4 ───────────────────────── */
// win = cửa sổ nhìn bảng nút (px màn hình) · mq = vùng chọn "kiến bò" = đúng ô ảnh của bài đăng ở S4 f0 · org = tâm nhìn/tâm phối cảnh
const GEO = {
	p: {win: [0, 430, 1080, 1060], mq: [60, 520, 960, 880], org: [540, 960], keys: [566, 292]},
	l: {win: [0, 0, 1920, 1080], mq: [96, 90, 1020, 900], org: [960, 540], keys: [1300, 716]},
};
const S3_LAST = 72; // frame cuối của S3 → khung cắt được "copy"

/* ───────────────────────── thế giới nút ───────────────────────── */
type Col = 'g' | 'r' | 'o';
const PAL: Record<Col, {core: string; mid: string; rim: string; wall: string; txt: string; rgb: string}> = {
	g: {core: '#1ec94a', mid: '#39ff6a', rim: '#c8ff6e', wall: '#0a6a25', txt: '#c6ff78', rgb: '57,255,106'},
	r: {core: '#b90d25', mid: '#ff2a3c', rim: '#ff7884', wall: '#5e0713', txt: '#ff3347', rgb: '255,42,60'},
	o: {core: '#e9540e', mid: '#ff6a1a', rim: '#ffb47a', wall: '#7e2c05', txt: '#ff7c2c', rgb: '255,106,26'},
};
type Kind = 'disc' | 'pill' | 'ring' | 'vfill' | 'vtext' | 'white' | 'ghost';
type Item = {k: Kind; x: number; y: number; w: number; c?: Col; t?: number; label?: string; size?: number; arrow?: Col; dim?: number; hero?: boolean};
const RH = 270; // cao mỗi hàng nút
const R0 = -765;
const R1 = -445;
const R2 = -135;
const R3 = 175;
const R4 = 495;
// Toạ độ thế giới tính từ tâm bảng (0,0). Nhóm chính (đọc: Cứ → để → HỌ → COPY → PROMPT) nằm trong x ∈ [−560, 460].
// Nút không chữ + nút "tắt" (ghost) lấp hai bên/trên/dưới để bảng tràn mép khung (nhất là khung ngang).
const ITEMS: Item[] = [
	{k: 'ghost', x: -1000, y: R0, w: 540},
	{k: 'ghost', x: -420, y: R0, w: 270},
	{k: 'ghost', x: -110, y: R0, w: 130},
	{k: 'ghost', x: 60, y: R0, w: 540},
	{k: 'ghost', x: 640, y: R0, w: 270},
	{k: 'ghost', x: 950, y: R0, w: 540},
	// hàng 1
	{k: 'ring', c: 'g', x: -1140, y: R1, w: 540, t: 32, dim: 0.75},
	{k: 'pill', c: 'g', x: -560, y: R1, w: 540, t: 28, label: 'HỌ', size: 122},
	{k: 'disc', c: 'g', x: 20, y: R1, w: 270, t: -40, label: 'Cứ', size: 110, hero: true},
	{k: 'vtext', c: 'g', x: 330, y: R1, w: 130, t: 9, label: 'để', size: 74},
	{k: 'disc', c: 'g', x: 500, y: R1, w: 270, t: 14, arrow: 'g', dim: 0.82},
	{k: 'ghost', x: 810, y: R1, w: 130},
	{k: 'ring', c: 'g', x: 980, y: R1, w: 540, t: 24, dim: 0.75},
	// hàng 2
	{k: 'ghost', x: -1410, y: R2, w: 540},
	{k: 'ghost', x: -870, y: R2, w: 270},
	{k: 'white', c: 'r', x: -560, y: R2, w: 130, t: 18},
	{k: 'disc', c: 'r', x: -390, y: R2, w: 270, t: 20, arrow: 'r'},
	{k: 'pill', c: 'r', x: -80, y: R2, w: 540, t: 37, label: 'COPY', size: 118},
	{k: 'vfill', c: 'r', x: 500, y: R2, w: 130, t: 41, dim: 0.85},
	{k: 'ring', c: 'r', x: 670, y: R2, w: 540, t: 33, dim: 0.75},
	{k: 'ghost', x: 1250, y: R2, w: 270},
	// hàng 3
	{k: 'ring', c: 'o', x: -1310, y: R3, w: 540, t: 49, dim: 0.75},
	{k: 'ghost', x: -730, y: R3, w: 130},
	{k: 'pill', c: 'o', x: -560, y: R3, w: 540, t: 46, label: 'PROMPT', size: 98},
	{k: 'disc', c: 'o', x: 20, y: R3, w: 270, t: 47, arrow: 'o'},
	{k: 'vfill', c: 'o', x: 330, y: R3, w: 130, t: 48},
	{k: 'ring', c: 'o', x: 500, y: R3, w: 540, t: 43, dim: 0.8},
	{k: 'white', c: 'o', x: 1080, y: R3, w: 130, t: 48, dim: 0.85},
	{k: 'ghost', x: 1250, y: R3, w: 270},
	// hàng tắt phía dưới
	{k: 'ghost', x: -900, y: R4, w: 270},
	{k: 'ghost', x: -590, y: R4, w: 540},
	{k: 'ghost', x: -10, y: R4, w: 130},
	{k: 'ghost', x: 160, y: R4, w: 270},
	{k: 'ghost', x: 470, y: R4, w: 540},
	{k: 'ghost', x: 1050, y: R4, w: 130},
	{k: 'ghost', x: 1220, y: R4, w: 270},
];

/** góc mũi tên quay sau khi bật (ref: đỏ ↖ → ↗ → →; cam ↖ → → → ↘) */
const arrowRot = (who: Col, f: number) => {
	if (who === 'r') return -135 + 90 * P(f, 27, 39) + 45 * P(f, 46, 58);
	if (who === 'o') return -135 + 135 * P(f, 52, 62) + 35 * P(f, 62, 72);
	return -90 + 90 * P(f, 22, 34);
};

/* ── camera của S3: điểm nhìn (toạ độ thế giới nằm ở tâm org), zoom, nghiêng ── */
type View = {cx: number; cy: number; s: number; rx: number; ry: number; rz: number};
const S_F0 = 620 / RH; // hợp đồng mối nối: f0 nút "Cứ" là hình tròn 620 px
//            f    cx    cy    s
// Số ở 2 mốc cuối được chỉnh để mép vùng chọn rơi đúng KHE giữa các nút (khung cắt sạch) — đổi thì soát lại J03-04.
const KP = [
	[0, 155, -310, 1.5],
	[8, 215, -305, 1.4],
	[17, -45, -175, 1.13],
	[28, -75, -150, 1.03],
	[38, -45, -90, 0.985],
	[48, -50, -5, 0.95],
	[60, -49.5, 4, 0.935],
	[73, -50.5, 9, 0.92],
];
const KL = [
	[0, 155, -310, 1.5],
	[8, 240, -290, 1.42],
	[17, 70, -170, 1.2],
	[28, 90, -120, 1.1],
	[38, 210, -60, 1.03],
	[48, 295, -5, 0.985],
	[60, 311, 3, 0.968],
	[73, 318, 7, 0.955],
];
//              f   rx   ry    rz
const TILT = [
	[0, 0, 0, 0],
	[8, 3.5, 7, -4],
	[18, 3, -5, -3],
	[30, 2, 3, -1.6],
	[45, 1.2, -1.6, -0.3],
	[60, 0.8, 0.6, 0.7],
	[73, 0.6, -0.4, 1.3],
];
const KICKS = [9, 18, 28, 37, 46, 61]; // cú nhấn máy theo từng nút chính (nốt móc đơn 9.2 frame) + lúc Ctrl+C
const viewAt = (f: number, land: boolean): View => {
	const K = land ? KL : KP;
	const intro = 1 + (S_F0 / K[0][3] - 1) * (1 - LAND(c01(f / 14))); // lùi ra, nhanh nhất ở f0
	let kick = 0;
	for (const t of KICKS) if (f >= t) kick += 0.03 * Math.exp(-(f - t) / 3.2);
	return {cx: spl(f, K, 1), cy: spl(f, K, 2), s: spl(f, K, 3) * intro * (1 + kick), rx: spl(f, TILT, 1), ry: spl(f, TILT, 2), rz: spl(f, TILT, 3)};
};

/* ── lệch nét: điểm nét đi theo nút vừa bật ── */
const FOCUS = [
	[0, 155, -310],
	[9, 275, -310],
	[18, -300, 0],
	[28, -290, -310],
	[37, 190, 0],
	[46, -60, 310],
	[58, -50, 0],
	[73, -50, 0],
];
const blurOf = (it: Item, f: number) => {
	const fx = spl(f, FOCUS, 1);
	const fy = spl(f, FOCUS, 2);
	const d = Math.hypot(it.x + it.w / 2 - fx, it.y + RH / 2 - fy);
	const e = P(f, 50, 62, IN_OUT); // cuối cảnh nét dần để tấm hình được "copy" đọc rõ đủ 5 chữ
	return cl((d - mix(340, 480, e)) / 55, 0, mix(9, 1.4, e));
};

/* ── texture mặt bảng (lốm đốm + bụi li ti), sinh 1 lần bằng canvas, lặp được ── */
let PANEL_URL: string | null = null;
const panelTexture = (): string => {
	if (PANEL_URL !== null) return PANEL_URL;
	if (typeof document === 'undefined') return '';
	const N = 256;
	const c = document.createElement('canvas');
	c.width = c.height = N;
	const g = c.getContext('2d');
	if (!g) return '';
	const img = g.createImageData(N, N);
	const h2 = (x: number, y: number, s: number) => rnd(x + y * 57.31, s);
	const vn = (x: number, y: number, per: number, s: number) => {
		const xi = Math.floor(x);
		const yi = Math.floor(y);
		const xf = x - xi;
		const yf = y - yi;
		const u = xf * xf * (3 - 2 * xf);
		const v = yf * yf * (3 - 2 * yf);
		const w = (a: number) => ((a % per) + per) % per;
		const a = h2(w(xi), w(yi), s);
		const b = h2(w(xi + 1), w(yi), s);
		const cc = h2(w(xi), w(yi + 1), s);
		const d = h2(w(xi + 1), w(yi + 1), s);
		return a + (b - a) * u + (cc - a) * v + (a - b - cc + d) * u * v;
	};
	for (let y = 0; y < N; y++) {
		for (let x = 0; x < N; x++) {
			const m = 0.55 * vn((x / N) * 4, (y / N) * 4, 4, 11) + 0.3 * vn((x / N) * 9, (y / N) * 9, 9, 12) + 0.15 * vn((x / N) * 24, (y / N) * 24, 24, 13);
			const sp = rnd(x + y * 256, 7);
			const a = Math.max(0, m - 0.36) * 0.55 + (sp > 0.94 ? 0.16 : 0);
			const i = (y * N + x) * 4;
			img.data[i] = 100;
			img.data[i + 1] = 215;
			img.data[i + 2] = 205;
			img.data[i + 3] = Math.round(255 * Math.min(1, a) * 0.5);
		}
	}
	g.putImageData(img, 0, 0);
	PANEL_URL = c.toDataURL('image/png');
	return PANEL_URL;
};

/* ── một nút ── */
const GHOST: React.CSSProperties = {
	position: 'absolute',
	inset: 0,
	borderRadius: 999,
	boxSizing: 'border-box',
	background: 'linear-gradient(165deg, #0d2529 0%, #081619 55%, #040d0f 100%)',
	border: '1px solid rgba(130,230,220,.07)',
	boxShadow: 'inset 0 2px 0 rgba(170,255,240,.07), inset 0 -12px 20px rgba(0,0,0,.45), 0 8px 0 #020708, 0 18px 24px rgba(0,0,0,.5)',
};
const center: React.CSSProperties = {display: 'flex', alignItems: 'center', justifyContent: 'center'};

const Btn: React.FC<{it: Item; i: number; f: number; mode: 'sharp' | 'glow'; bgOn: number}> = ({it, i, f, mode, bgOn}) => {
	const sharp = mode === 'sharp';
	const a = f - (it.t ?? 9999);
	const lit = it.k !== 'ghost' && a >= 0;
	if (!sharp && !lit) return null;
	const flick = !lit ? 0 : a < 1 ? 1 : a < 2 ? 0.3 : a < 3 ? 1 : a < 4 ? 0.72 : 1; // bật kiểu đèn: chớp 2 nhịp rồi sáng hẳn
	const pop = lit ? POP_OVER_8(c01(a / 9)) : 1;
	const hit = lit ? Math.max(0, 1 - a / 12) : 0;
	const hum = it.hero ? 1 : 0.955 + 0.045 * flo(f, 0.6 + rnd(i, 4) * 0.7, rnd(i, 5)); // đèn "thở" nhẹ
	const dim = it.dim ?? 1;
	const g0 = it.hero ? P(f, 0, 6, IN_OUT) : 1; // nút "Cứ": f0 là hình tròn phẳng (hợp đồng mối nối), sáng dần lên
	const sc = lit ? 0.86 + 0.14 * pop : 1;
	const z = lit ? 16 * (it.hero ? P(f, 2, 10) : Math.min(1, pop)) : 0;
	const p = PAL[it.c ?? 'g'];
	const on = flick * dim * hum;
	const ringOn = lit ? (0.28 + 0.72 * P(a, 4, 13)) * dim : 0; // viền viên sáng SAU chữ
	const blur = sharp ? blurOf(it, f) : 0;
	const box: React.CSSProperties = {
		position: 'absolute',
		left: it.x,
		top: it.y,
		width: it.w,
		height: RH,
		transform: `translateZ(${z.toFixed(1)}px) scale(${sc.toFixed(4)})`,
		filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined,
	};
	const txtGlow = `0 0 12px rgba(${p.rgb},.95), 0 0 38px rgba(${p.rgb},.6)`;
	const wall = 9 * g0;
	let body: React.ReactNode = null;

	if (lit && (it.k === 'disc' || it.k === 'vfill')) {
		const isDisc = it.k === 'disc';
		const face =
			it.c === 'o'
				? `radial-gradient(circle at 50% 46%, #ff8a3e 0%, #f96a1e 44%, ${p.core} 78%, ${p.rim} 95%, ${p.rim} 100%)`
				: `radial-gradient(circle at 50% 46%, ${p.core} 0%, ${p.core} 48%, ${p.mid} 76%, ${p.rim} 95%, ${p.rim} 100%)`;
		const faceV = `linear-gradient(180deg, ${p.rim} 0%, ${p.mid} 16%, ${p.core} 62%, ${p.mid} 100%)`;
		body = sharp ? (
			<div
				style={{
					position: 'absolute',
					inset: 0,
					borderRadius: 999,
					opacity: on,
					background: `radial-gradient(ellipse 62% 42% at 40% 19%, rgba(255,255,255,${(0.3 * g0).toFixed(3)}), rgba(255,255,255,0) 70%), ${isDisc ? face : faceV}`,
					boxShadow: [
						`inset 0 0 0 4px rgba(255,255,255,${(0.22 * g0).toFixed(3)})`,
						`inset 0 -18px 30px rgba(0,0,0,${(0.24 * g0).toFixed(3)})`,
						`0 ${wall.toFixed(1)}px 0 0 ${p.wall}`,
						`0 ${(wall + 9).toFixed(1)}px 20px rgba(0,0,0,${(0.55 * g0).toFixed(3)})`,
						`0 0 ${(18 + hit * 26).toFixed(0)}px rgba(${p.rgb},${(0.95 * g0).toFixed(3)})`,
						`0 0 ${(60 + hit * 50).toFixed(0)}px rgba(${p.rgb},${(0.5 * g0).toFixed(3)})`,
					].join(', '),
					...center,
				}}
			>
				{it.hero ? <HeroFace f={f} size={it.size ?? 110} /> : null}
				{it.arrow ? <Arrow size={isDisc ? 168 : 90} rot={arrowRot(it.arrow, f)} color="#fff" sw={2.7} style={{filter: 'drop-shadow(0 0 7px rgba(255,255,255,.75))'}} /> : null}
			</div>
		) : (
			// lớp bloom: chỉ lấy VÀNH nút (mặt nút giữ nguyên màu + chữ đậm ở lớp nét)
			<div style={{position: 'absolute', inset: 0, borderRadius: 999, boxSizing: 'border-box', opacity: Math.min(1, on * g0), border: `20px solid ${p.mid}`, background: `rgba(${p.rgb},.2)`, boxShadow: `0 0 0 ${(hit * 16).toFixed(1)}px ${p.mid}`}} />
		);
	} else if (lit && it.k === 'white') {
		body = sharp ? (
			<div
				style={{
					position: 'absolute',
					inset: 0,
					borderRadius: 999,
					opacity: on,
					background: 'radial-gradient(ellipse 80% 26% at 50% 12%, #ffffff, rgba(255,255,255,0) 80%), linear-gradient(180deg, #ffffff 0%, #f6eeee 62%, #ecd6d8 100%)',
					boxShadow: [
						`inset 0 -18px 24px rgba(${p.rgb},.3)`,
						`0 0 0 4px ${p.rim}`,
						`0 9px 0 4px ${p.wall}`,
						`0 18px 20px rgba(0,0,0,.5)`,
						`0 0 ${(28 + hit * 26).toFixed(0)}px ${p.mid}`,
						`0 0 ${(84 + hit * 50).toFixed(0)}px rgba(${p.rgb},.5)`,
					].join(', '),
				}}
			/>
		) : (
			<div style={{position: 'absolute', inset: 0, borderRadius: 999, opacity: Math.min(1, on), background: 'rgba(255,255,255,.4)', boxShadow: `0 0 0 ${(9 + hit * 14).toFixed(1)}px ${p.mid}`}} />
		);
	} else if (lit && (it.k === 'pill' || it.k === 'ring')) {
		const text = it.label ? (
			<span style={{fontFamily: FUT, fontWeight: 900, fontSize: it.size, lineHeight: 1.25, letterSpacing: '-0.01em', color: sharp ? p.txt : p.mid, textShadow: sharp ? txtGlow : undefined, opacity: flick, whiteSpace: 'nowrap'}}>{it.label}</span>
		) : null;
		body = sharp ? (
			<div
				style={{
					position: 'absolute',
					inset: 0,
					borderRadius: 999,
					boxSizing: 'border-box',
					border: `7px solid rgba(${p.rgb},${(0.92 * ringOn).toFixed(3)})`,
					background: `linear-gradient(118deg, rgba(255,255,255,0) 30%, rgba(255,255,255,${(0.05 * ringOn).toFixed(3)}) 42%, rgba(255,255,255,0) 54%), linear-gradient(180deg, rgba(${p.rgb},${(0.04 * ringOn).toFixed(3)}), rgba(${p.rgb},${(0.13 * ringOn).toFixed(3)}))`,
					boxShadow: [
						`inset 0 0 26px rgba(${p.rgb},${(0.42 * ringOn).toFixed(3)})`,
						`inset 0 0 0 1.5px rgba(255,255,255,${(0.3 * ringOn).toFixed(3)})`,
						`0 0 ${(14 + hit * 20).toFixed(0)}px rgba(${p.rgb},${(0.9 * ringOn).toFixed(3)})`,
						`0 0 54px rgba(${p.rgb},${(0.38 * ringOn).toFixed(3)})`,
					].join(', '),
					...center,
				}}
			>
				{text}
			</div>
		) : (
			<div style={{position: 'absolute', inset: 0, borderRadius: 999, boxSizing: 'border-box', border: `7px solid rgba(${p.rgb},${Math.min(1, ringOn).toFixed(3)})`, ...center}}>{text}</div>
		);
	} else if (lit && it.k === 'vtext') {
		const text = (
			<span style={{display: 'block', transform: 'rotate(90deg)', fontFamily: FUT, fontWeight: 900, fontSize: it.size, lineHeight: 1.25, color: sharp ? p.txt : p.mid, textShadow: sharp ? txtGlow : undefined, opacity: flick, whiteSpace: 'nowrap'}}>{it.label}</span>
		);
		body = sharp ? (
			<div
				style={{
					position: 'absolute',
					inset: 0,
					borderRadius: 999,
					boxSizing: 'border-box',
					opacity: 0.4 + 0.6 * flick,
					border: `2px solid rgba(${p.rgb},.3)`,
					background: 'linear-gradient(180deg, #114423 0%, #0b2e17 100%)',
					boxShadow: `inset 0 0 24px rgba(${p.rgb},.28), 0 0 ${(26 + hit * 24).toFixed(0)}px rgba(${p.rgb},.3), 0 8px 0 #03120a, 0 18px 22px rgba(0,0,0,.5)`,
					...center,
				}}
			>
				{text}
			</div>
		) : (
			<div style={{position: 'absolute', inset: 0, borderRadius: 999, background: `rgba(${p.rgb},.1)`, ...center}}>{text}</div>
		);
	}
	const filled = lit && (it.k === 'disc' || it.k === 'vfill' || it.k === 'white');
	return (
		<div style={box}>
			{sharp && !(filled && flick * dim > 0.99) ? <div style={{...GHOST, opacity: bgOn}} /> : null}
			{body}
		</div>
	);
};

/** mặt nút "Cứ": f0 là nút Play mint phẳng của S2 (tròn #00F7A9 + tam giác #04211c) → tan thành nút neon + chữ */
const HeroFace: React.FC<{f: number; size: number}> = ({f, size}) => {
	const cover = 1 - P(f, 0, 5, IN_OUT);
	const tri = 1 - P(f, 0, 4, IN_OUT);
	const txt = P(f, 1, 5, IN_OUT);
	const TH = 200 / S_F0; // tam giác cao 200 px trên màn hình ở f0
	const TW = TH * 0.866;
	return (
		<>
			{cover > 0.004 ? <div style={{position: 'absolute', inset: -1, borderRadius: '50%', background: '#00F7A9', opacity: cover}} /> : null}
			{tri > 0.004 ? (
				<svg width={TW + 12} height={TH + 12} viewBox={`${-TW / 3 - 6} ${-TH / 2 - 6} ${TW + 12} ${TH + 12}`} style={{position: 'absolute', left: '50%', top: '50%', marginLeft: -TW / 3 - 6, marginTop: -TH / 2 - 6, opacity: tri, transform: `scale(${mix(0.62, 1, tri).toFixed(3)})`, transformOrigin: `${TW / 3 + 6}px ${TH / 2 + 6}px`, filter: tri < 0.97 ? `blur(${((1 - tri) * 5).toFixed(1)}px)` : undefined}}>
					<path d={`M${-TW / 3 + 2},${-TH / 2 + 3.5} L${(TW * 2) / 3 - 4},0 L${-TW / 3 + 2},${TH / 2 - 3.5} Z`} fill="#04211c" stroke="#04211c" strokeWidth={4} strokeLinejoin="round" />
				</svg>
			) : null}
			<span style={{position: 'relative', fontFamily: FUT, fontWeight: 900, fontSize: size, lineHeight: 1.25, color: '#06250f', letterSpacing: '-0.01em', opacity: txt, transform: `scale(${mix(0.66, 1, P(f, 1, 8)).toFixed(3)})`, whiteSpace: 'nowrap'}}>Cứ</span>
		</>
	);
};

const World: React.FC<{ox: number; oy: number; view: View; children: React.ReactNode}> = ({ox, oy, view, children}) => (
	<div style={{position: 'absolute', inset: 0, perspective: 1400, perspectiveOrigin: `${ox}px ${oy}px`}}>
		<div
			style={{
				position: 'absolute',
				left: ox,
				top: oy,
				width: 0,
				height: 0,
				transformStyle: 'preserve-3d',
				transform: `scale(${view.s.toFixed(5)}) rotateX(${view.rx.toFixed(3)}deg) rotateY(${view.ry.toFixed(3)}deg) rotateZ(${view.rz.toFixed(3)}deg) translate(${(-view.cx).toFixed(2)}px, ${(-view.cy).toFixed(2)}px)`,
			}}
		>
			{children}
		</div>
	</div>
);

/** TẤM HÌNH bảng nút: khung w×h, điểm nhìn view đặt tại (ox, oy) trong khung. S3 dùng trực tiếp; S4 dùng lại với f = frame cuối S3. */
const BoardPicture: React.FC<{w: number; h: number; ox: number; oy: number; view: View; f: number; uid: string; wm: [number, number]}> = ({w, h, ox, oy, view, f, uid, wm}) => {
	const bgOn = P(f, 0, 9, IN_OUT); // f0: nền đen tuyệt đối (hợp đồng mối nối S2→S3)
	const glow = P(f, 0, 6, IN_OUT);
	const fl = f >= 61 ? 1 - P(f, 61, 70, LAND) : 0; // chớp lúc Ctrl+C
	const beat = Math.max(0, 1 - (((f % 18.37) + 18.37) % 18.37) / 7) * 0.12; // bloom nhún nhẹ theo phách
	const tex = panelTexture();
	return (
		<div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, background: '#000', overflow: 'hidden', isolation: 'isolate'}}>
			<div style={{position: 'absolute', inset: 0, opacity: bgOn, background: 'radial-gradient(ellipse 88% 78% at 46% 42%, #0c2f34 0%, #071c20 46%, #020b0d 100%)'}} />
			{/* lớp nét: mặt bảng có texture + nút tắt + nút sáng (lệch nét theo điểm nét) */}
			<World ox={ox} oy={oy} view={view}>
				<div style={{position: 'absolute', left: -2600, top: -1700, width: 5200, height: 3400, transform: 'translateZ(-34px)', opacity: bgOn, backgroundImage: `url(${tex}), radial-gradient(circle, rgba(140,235,225,.085) 0 1.4px, rgba(140,235,225,0) 2px)`, backgroundSize: '640px 640px, 45px 45px'}} />
				{ITEMS.map((it, i) => (
					<Btn key={i} it={it} i={i} f={f} mode="sharp" bgOn={bgOn} />
				))}
			</World>
			{/* bloom lớp 1: quầng gần */}
			<div style={{position: 'absolute', inset: 0, filter: `blur(14px) brightness(${(1.35 + 0.5 * fl).toFixed(2)}) saturate(1.3)`, opacity: Math.min(1, (0.62 + beat + 0.3 * fl) * glow), mixBlendMode: 'screen'}}>
				<World ox={ox} oy={oy} view={view}>
					{ITEMS.map((it, i) => (
						<Btn key={i} it={it} i={i} f={f} mode="glow" bgOn={bgOn} />
					))}
				</World>
			</div>
			{/* bloom lớp 2: quầng xa, nhuốm màu nền quanh nút */}
			<div style={{position: 'absolute', inset: 0, filter: 'blur(56px) saturate(1.5)', opacity: Math.min(1, (0.46 + beat + 0.3 * fl) * glow), mixBlendMode: 'screen'}}>
				<World ox={ox} oy={oy} view={view}>
					{ITEMS.map((it, i) => (
						<Btn key={i} it={it} i={i} f={f} mode="glow" bgOn={bgOn} />
					))}
				</World>
			</div>
			{/* tối mép + hạt */}
			<div style={{position: 'absolute', inset: 0, opacity: bgOn, background: 'radial-gradient(ellipse 78% 74% at 50% 50%, rgba(0,0,0,0) 52%, rgba(0,4,6,.62) 100%)'}} />
			<Noise id={`o2n-${uid}`} seed={f * 7 + 3} w={w} h={h} blend="screen" o={0.085 * bgOn} />
			<div style={{position: 'absolute', left: wm[0] - 150, top: wm[1] - 14, width: 300, textAlign: 'center', fontFamily: MONO, fontSize: 20, letterSpacing: '0.18em', color: 'rgba(255,255,255,.32)', opacity: P(f, 26, 34, IN_OUT)}}>MAGENTX</div>
		</div>
	);
};

/* ───────────────────────── vùng chọn "kiến bò", con trỏ, phím ───────────────────────── */
const Ants: React.FC<{x: number; y: number; w: number; h: number; ph: number; onLight?: boolean; o?: number}> = ({x, y, w, h, ph, onLight = false, o = 1}) =>
	w < 2 || h < 2 || o <= 0.004 ? null : (
		<svg width={w} height={h} style={{position: 'absolute', left: x, top: y, overflow: 'visible', opacity: o}}>
			{onLight ? null : <rect x={0} y={0} width={w} height={h} rx={3} fill="none" stroke="rgba(0,0,0,.6)" strokeWidth={7} />}
			<rect x={0} y={0} width={w} height={h} rx={3} fill="none" stroke={onLight ? '#868c97' : '#ffffff'} strokeWidth={4} strokeDasharray="20 14" strokeDashoffset={-ph} />
		</svg>
	);

const Pointer: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => (
	<svg width={54} height={72} viewBox="-2 -2 18 24" style={{position: 'absolute', left: x - 6, top: y - 6, opacity: o, filter: 'drop-shadow(0 4px 6px rgba(0,0,0,.6))'}}>
		<path d="M0,0 L0,16.5 L4.4,12.8 L7.4,19.6 L10,18.5 L7,11.8 L12.8,11.8 Z" fill="#fff" stroke="#111" strokeWidth={1.1} strokeLinejoin="round" />
	</svg>
);

const KEY_H = 112;
const KEY_D = 11;
const KEY_SC = 1.16;
const Keycap: React.FC<{x: number; w: number; label: string; press: number; fs?: number}> = ({x, w, label, press, fs = 44}) => {
	const down = press > 0.5;
	return (
		<div style={{position: 'absolute', left: x, top: 0, width: w, height: KEY_H + KEY_D}}>
			<div style={{position: 'absolute', left: 0, top: KEY_D, width: w, height: KEY_H, borderRadius: 24, background: 'linear-gradient(180deg, #a3a8b3 0%, #6d727e 100%)', boxShadow: `0 ${mix(18, 6, press).toFixed(1)}px ${mix(34, 12, press).toFixed(1)}px rgba(0,0,0,${mix(0.42, 0.3, press).toFixed(2)})`}} />
			<div
				style={{
					position: 'absolute',
					left: 0,
					top: KEY_D * press,
					width: w,
					height: KEY_H,
					borderRadius: 24,
					boxSizing: 'border-box',
					background: down ? 'linear-gradient(180deg, #eafff2 0%, #c4f6d6 100%)' : 'linear-gradient(180deg, #ffffff 0%, #e4e7ed 100%)',
					border: '1px solid rgba(0,0,0,.12)',
					boxShadow: `inset 0 2px 0 rgba(255,255,255,.95), inset 0 -5px 9px rgba(0,0,0,.1)${down ? ', 0 0 30px rgba(57,255,106,.6)' : ''}`,
					fontFamily: FUT,
					fontWeight: 700,
					fontSize: fs,
					lineHeight: 1.25,
					color: '#14161b',
					...center,
				}}
			>
				{label}
			</div>
		</div>
	);
};
/** cụm 2 phím: Ctrl + (C | V). inn 0→1 lúc vào, out 0→1 lúc rời */
const Keys: React.FC<{x: number; y: number; second: string; ctrl: number; key2: number; inn: number; out?: number}> = ({x, y, second, ctrl, key2, inn, out = 0}) =>
	inn <= 0.004 || out >= 0.996 ? null : (
		<div style={{position: 'absolute', left: x, top: y, width: 330, height: KEY_H + KEY_D, opacity: Math.min(1, inn * 3) * (1 - out), transform: `translateY(${(mix(26, 0, inn) - 46 * out).toFixed(1)}px) scale(${(KEY_SC * (mix(0.86, 1, inn) - 0.1 * out)).toFixed(4)})`, transformOrigin: '50% 60%'}}>
			<Keycap x={0} w={198} label="Ctrl" press={ctrl} />
			<Keycap x={214} w={116} label={second} press={key2} fs={50} />
		</div>
	);
/** mức lún phím: xuống hẳn tại frame a, nhả từ frame b */
const press = (f: number, a: number, b: number) => c01((f - a + 2) / 2) * (1 - c01((f - b) / 3));

/** bụi sáng lệch nét ở TIỀN CẢNH (trượt nhanh hơn bảng nút khi máy lia → có lớp gần) */
const Motes: React.FC<{w: number; h: number; f: number; view: View}> = ({w, h, f, view}) => {
	const on = P(f, 2, 12, IN_OUT);
	const W = w + 240;
	const H = h + 240;
	return (
		<div style={{position: 'absolute', inset: 0, pointerEvents: 'none', mixBlendMode: 'screen', opacity: on}}>
			{Array.from({length: 18}).map((_, i) => {
				const d = rnd(i, 21); // 0 = xa, 1 = sát ống kính
				const par = 1.25 + d * 0.9;
				const r = (5 + d * 26) * (0.7 + 0.3 * view.s);
				const x = ((((rnd(i, 22) * W - view.cx * view.s * par + f * (0.5 + d * 1.4)) % W) + W) % W) - 120;
				const y = ((((rnd(i, 23) * H - view.cy * view.s * par - f * (0.4 + d * 1.1)) % H) + H) % H) - 120;
				const tint = i % 3 === 0 ? '255,170,150' : '170,255,225';
				return <div key={i} style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: `rgba(${tint},${(0.05 + (1 - d) * 0.1).toFixed(3)})`, filter: `blur(${(2 + d * 9).toFixed(1)}px)`}} />;
			})}
		</div>
	);
};

/* ───────────────────────── S3 · nút neon bật theo phách → Ctrl+C ───────────────────────── */
export const S3: React.FC = () => {
	const f = useCurrentFrame();
	const {land} = useFmt();
	const G = land ? GEO.l : GEO.p;
	const [wx, wy, ww, wh] = G.win;
	const [mx, my, mw, mh] = G.mq;
	const view = viewAt(f, land);
	const v0 = viewAt(Math.max(0, f - 1), land);
	const zoomPx = f < 1 ? 0 : Math.abs(view.s / v0.s - 1) * 420;
	const mbx = f < 1 ? 0 : mbOf((view.cx - v0.cx) * view.s, zoomPx);
	const mby = f < 1 ? 0 : mbOf((view.cy - v0.cy) * view.s, zoomPx);
	const drag = P(f, 50, 57, LAND); // kéo vùng chọn từ góc trên-trái
	const flash = f >= 61 ? 1 - P(f, 61, 69, LAND) : 0;
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<div style={{position: 'absolute', left: wx, top: wy, width: ww, height: wh, overflow: 'hidden', isolation: 'isolate'}}>
				<MBlur id="o2-mb3" sx={mbx} sy={mby}>
					<BoardPicture w={ww} h={wh} ox={G.org[0] - wx} oy={G.org[1] - wy} view={view} f={f} uid="s3" wm={[mx + mw / 2 - wx, my + mh - 24 - wy]} />
					<Motes w={ww} h={wh} f={f} view={view} />
				</MBlur>
				{flash > 0.004 ? <div style={{position: 'absolute', left: mx - wx, top: my - wy, width: mw, height: mh, background: '#fff', opacity: 0.4 * flash}} /> : null}
			</div>
			{f >= 50 ? <Ants x={mx} y={my} w={mw * drag} h={mh * drag} ph={f * 2.6} /> : null}
			{f >= 49 ? <Pointer x={mx + mw * drag + Math.max(0, f - 57) * 0.5} y={my + mh * drag + Math.max(0, f - 57) * 0.35} o={c01((f - 48) / 2)} /> : null}
			<Keys x={G.keys[0]} y={G.keys[1]} second="C" ctrl={press(f, 58, 999)} key2={press(f, 61, 66)} inn={P(f, 51, 58, LAND)} />
		</AbsoluteFill>
	);
};

/* ───────────────────────── S4 · bài đăng của "họ": Ctrl+V dán hình vừa copy → đẩy vào caption đang gõ ───────────────────────── */
const ICONS = [
	'M12 20s-7-4.4-7-9.6A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.4C19 15.6 12 20 12 20z',
	'M20 11.5a8 8 0 0 1-11.6 7.1L4 20l1.4-4.2A8 8 0 1 1 20 11.5z',
	'M7 7h10l-3-3M17 17H7l3 3M17 7v4M7 17v-4',
	'M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z',
];
const CAP = ['ĐÓNG GÓI LẠI', 'ý tưởng của bạn,', 'như thể của họ'].map((s) => s.normalize('NFC'));
const CAP_LEN = CAP.reduce((n, s) => n + s.length, 0);
const TYPE0 = 18;
const CPS = 32;
const INK = '#141416';
const HEART = '#ff3048';
const LIKE = 59; // thả tim sau khi gõ xong (cạnh phách 4)

export const S4: React.FC = () => {
	const f = useCurrentFrame();
	const {VW, VH, land, L} = useFmt();
	const ok = useFontsReady();
	const G = land ? GEO.l : GEO.p;
	const offX = (VW - WW) / 2;
	const offY = (VH - WH) / 2;
	// ô ảnh = đúng vùng chọn của S3 (toạ độ thế giới của Cam)
	const ix = G.mq[0] - offX;
	const iy = G.mq[1] - offY;
	const iw = G.mq[2];
	const ih = G.mq[3];
	const lay = L(
		{colX: ix, colW: iw, hdY: iy - 116, icY: iy + ih + 28, capY: iy + ih + 122, cmGap: 20, fs: 50, push: 0.52, cx: -292, cy: 452, trk: 0.2, rx: 2.5, ry: 5, rzA: 2, rzB: -2.2, persp: 1700, imgBlur: 3.2, hdBlur: 7, drift: 0.0034, rule: false},
		{colX: ix + iw + 44, colW: 600, hdY: iy, icY: iy + 446, capY: iy + 154, cmGap: 18, fs: 50, push: 0.4, cx: 190, cy: -190, trk: 0.16, rx: 2, ry: -4.5, rzA: -1.4, rzB: 1.4, persp: 2100, imgBlur: 3.6, hdBlur: 0, drift: 0.0028, rule: true},
	);
	const lh = Math.round(lay.fs * 1.32);
	const cmY = lay.capY + lh * 3 + lay.cmGap;

	// gõ chữ
	const nf = cl(((f - TYPE0) * CPS) / 30, 0, CAP_LEN);
	const n = Math.floor(nf);
	const fontName = `900 ${lay.fs}px "SFU Futura"`;
	const fontCap = `400 ${lay.fs}px "SFU Futura"`;
	const nameW = (ok ? tw('họ', fontName) : lay.fs * 1.1) + 16;
	/** vị trí con trỏ (px thế giới, tính từ mép trái cột) tại số ký tự (thực) q */
	const caretAt = (q: number) => {
		let rest = cl(q, 0, CAP_LEN);
		let li = 0;
		while (li < CAP.length - 1 && rest >= CAP[li].length) {
			rest -= CAP[li].length;
			li++;
		}
		const a = Math.floor(rest);
		const w0 = tw(CAP[li].slice(0, a), fontCap);
		const w1 = tw(CAP[li].slice(0, Math.min(CAP[li].length, a + 1)), fontCap);
		return {li, x: (li === 0 ? nameW : 0) + w0 + (w1 - w0) * (rest - a)};
	};
	/** camera theo frame: mở đang trôi → một hơi đẩy vào caption → bám con trỏ (trung bình 6 frame để cú lùi về đầu dòng mềm) → trôi tiếp */
	const camAt = (ff: number) => {
		let trk = 0;
		for (let j = 0; j < 6; j++) trk += caretAt(((ff - j - TYPE0) * CPS) / 30).x / 6;
		const kk = P(ff, 8, 33, AIM);
		const pre = Math.min(ff, 12);
		return {k: kk, s: 1 + 0.006 * pre + lay.push * kk + lay.drift * Math.max(0, ff - 26), x: lay.cx * kk + lay.trk * trk * kk + (land ? 1.4 : 0) * pre, y: lay.cy * kk + (land ? 0 : 1.6) * pre};
	};
	const c1 = camAt(f);
	const c0 = camAt(Math.max(0, f - 1));
	const k = c1.k;
	const s = c1.s;
	const camX = c1.x;
	const camY = c1.y;
	const zoomPx = f < 1 ? 0 : Math.abs(c1.s / c0.s - 1) * 480;
	const mbx = f < 1 ? 0 : mbOf((c1.x - c0.x) * s, zoomPx, 7.5, 0.14);
	const mby = f < 1 ? 0 : mbOf((c1.y - c0.y) * s, zoomPx, 7.5, 0.14);
	const rz = lay.rzA * k + (lay.rzB - lay.rzA) * P(f, 30, 78, IN_OUT);
	const ry = lay.ry * k + 0.9 * flo(f, 5, 0.1) * k;
	const rx = lay.rx * k;

	// dán hình
	const PASTE = 7;
	const pIn = c01((f - PASTE + 0.5) / 1.5);
	const pp = P(f, PASTE, PASTE + 9, LAND);
	const view = viewAt(S3_LAST, land);
	const cur = caretAt(n);
	const blink = f < TYPE0 || n >= CAP_LEN ? Math.floor(f / 8) % 2 === 0 : true;
	const tilt = P(f, 14, 30, IN_OUT);

	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse 92% 82% at 42% 44%, #f9f8f5 0%, #f2f1ee 42%, #d4d4d9 100%)'}}>
			{/* bóng mềm trôi chéo trên trang (lớp sống) */}
			<AbsoluteFill style={{overflow: 'hidden', pointerEvents: 'none'}}>
				<div style={{position: 'absolute', inset: '-30%', background: 'linear-gradient(112deg, rgba(70,70,95,0) 34%, rgba(70,70,95,.13) 50%, rgba(70,70,95,0) 66%)', transform: `translateX(${(-22 + f * 0.55).toFixed(2)}%)`}} />
			</AbsoluteFill>
			<MBlur id="o2-mb4" sx={mbx} sy={mby}>
				<Cam x={camX} y={camY} s={s} rx={rx} ry={ry} rz={rz} persp={lay.persp}>
					{/* đầu bài đăng: avatar xám vô danh + tên "họ" (không tick xanh) */}
					<div style={{position: 'absolute', left: lay.colX, top: lay.hdY, width: lay.colW, height: 92, filter: lay.hdBlur * tilt > 0.3 ? `blur(${(lay.hdBlur * tilt).toFixed(1)}px)` : undefined}}>
						<div style={{position: 'absolute', left: 0, top: 0, width: 92, height: 92, borderRadius: '50%', background: 'linear-gradient(160deg, #cfd2d8, #b4b8c0)', overflow: 'hidden'}}>
							<div style={{position: 'absolute', left: 31, top: 18, width: 30, height: 30, borderRadius: '50%', background: '#eceef2'}} />
							<div style={{position: 'absolute', left: 14, top: 56, width: 64, height: 60, borderRadius: '50%', background: '#eceef2'}} />
						</div>
						<div style={{position: 'absolute', left: 116, top: 2, fontFamily: FUT, fontWeight: 700, fontSize: 46, lineHeight: 1.25, color: INK, whiteSpace: 'nowrap'}}>họ</div>
						<div style={{position: 'absolute', left: 116, top: 58, display: 'flex', alignItems: 'center', gap: 8, fontFamily: FUT, fontWeight: 400, fontSize: 26, lineHeight: 1.25, color: '#7c7c84', whiteSpace: 'nowrap'}}>
							<svg width={22} height={22} viewBox="0 0 24 24">
								<path d="M9 18V5l11-2v13" stroke="#7c7c84" strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
								<circle cx={6.5} cy={18} r={2.8} fill="#7c7c84" />
								<circle cx={17.5} cy={16} r={2.8} fill="#7c7c84" />
							</svg>
							Âm thanh gốc
						</div>
						<svg width={56} height={16} viewBox="0 0 56 16" style={{position: 'absolute', right: 4, top: 38}}>
							<circle cx={8} cy={8} r={4.5} fill={INK} />
							<circle cx={28} cy={8} r={4.5} fill={INK} />
							<circle cx={48} cy={8} r={4.5} fill={INK} />
						</svg>
					</div>
					{lay.rule ? <div style={{position: 'absolute', left: lay.colX, top: lay.hdY + 122, width: lay.colW, height: 2, background: 'rgba(20,20,30,.1)'}} /> : null}

					{/* ô ảnh: f0 trống viền nét đứt (khớp vùng chọn S3) → Ctrl+V → hình bảng nút "dán" vào */}
					<div style={{position: 'absolute', left: ix, top: iy, width: iw, height: ih}}>
						{f < PASTE + 3 ? (
							<div style={{position: 'absolute', inset: 0, borderRadius: 4, background: 'repeating-linear-gradient(135deg, #e9eaee 0 22px, #e3e4e9 22px 44px)', opacity: 1 - c01((f - PASTE) / 2), ...center}}>
								<svg width={150} height={150} viewBox="0 0 24 24" style={{opacity: 0.55}}>
									<rect x={3} y={4} width={18} height={16} rx={2.5} stroke="#9aa0ab" strokeWidth={1.3} fill="none" />
									<circle cx={8.5} cy={9.5} r={1.7} fill="#9aa0ab" />
									<path d="M4 17.5 L9.5 12.5 L13 15.5 L16 13 L20 16.8" stroke="#9aa0ab" strokeWidth={1.3} fill="none" strokeLinejoin="round" strokeLinecap="round" />
								</svg>
							</div>
						) : null}
						{pIn > 0 ? (
							<div style={{position: 'absolute', inset: 0, opacity: pIn, transform: `scale(${mix(1.055, 1, pp).toFixed(4)})`, boxShadow: `0 ${mix(46, 10, pp).toFixed(1)}px ${mix(90, 30, pp).toFixed(1)}px rgba(10,14,24,${mix(0.38, 0.2, pp).toFixed(3)})`, borderRadius: 4}}>
								<div style={{position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 4, filter: lay.imgBlur * tilt > 0.3 ? `blur(${(lay.imgBlur * tilt).toFixed(1)}px)` : undefined}}>
									<BoardPicture w={iw} h={ih} ox={G.org[0] - G.mq[0]} oy={G.org[1] - G.mq[1]} view={view} f={S3_LAST} uid="s4" wm={[iw / 2, ih - 24]} />
									<div style={{position: 'absolute', inset: 0, background: '#fff', opacity: 0.9 * (1 - P(f, PASTE, PASTE + 8, LAND))}} />
								</div>
							</div>
						) : null}
						<Ants x={0} y={0} w={iw} h={ih} ph={(73 + f) * 2.6} onLight o={1 - c01((f - PASTE) / 3)} />
					</div>

					{/* hàng icon (không số đếm) */}
					<div style={{position: 'absolute', left: lay.colX, top: lay.icY, width: 460, height: 64, filter: tilt > 0.3 ? `blur(${(1.1 * tilt).toFixed(1)}px)` : undefined}}>
						{ICONS.map((d, i) => {
							const liked = i === 0 && f >= LIKE;
							return (
								<svg key={i} width={64} height={64} viewBox="0 0 24 24" style={{position: 'absolute', left: i * 104 - 6, top: 0, overflow: 'visible', transform: liked ? `scale(${(0.55 + 0.45 * POP_OVER_8(c01((f - LIKE) / 8))).toFixed(3)})` : undefined}}>
									<path d={d} stroke={liked ? HEART : INK} strokeWidth={1.9} fill={liked ? HEART : 'none'} strokeLinecap="round" strokeLinejoin="round" />
								</svg>
							);
						})}
						{/* tim bay lên khi bài "ăn cắp" được thả tim (không số đếm) */}
						{f >= LIKE
							? Array.from({length: 6}).map((_, i) => {
									const t0 = LIKE + 1 + i * 1.6;
									const up = P(f, t0, t0 + 22, LAND);
									const o = c01((f - t0) / 2) * (1 - P(f, t0 + 9, t0 + 24, IN_OUT));
									const sz = 22 + rnd(i, 31) * 20;
									return o <= 0.004 ? null : (
										<svg key={i} width={sz} height={sz} viewBox="0 0 24 24" style={{position: 'absolute', left: 26 - sz / 2 + (land ? -(60 + rnd(i, 32) * 190) : (rnd(i, 32) - 0.4) * 150) * up, top: 20 - (90 + rnd(i, 33) * 150) * up, opacity: o, transform: `rotate(${((rnd(i, 34) - 0.5) * 40).toFixed(1)}deg)`}}>
											<path d={ICONS[0]} fill={HEART} transform="translate(0 -2)" />
										</svg>
									);
								})
							: null}
					</div>

					{/* caption gõ từng ký tự, ngắt dòng cố định */}
					{CAP.map((line, i) => {
						const before = CAP.slice(0, i).reduce((m, x) => m + x.length, 0);
						const shown = line.slice(0, cl(n - before, 0, line.length));
						return (
							<div key={i} style={{position: 'absolute', left: lay.colX, top: lay.capY + i * lh, height: lh, fontFamily: FUT, fontSize: lay.fs, lineHeight: `${lh}px`, color: INK, whiteSpace: 'pre'}}>
								{i === 0 ? <span style={{fontWeight: 900, display: 'inline-block', width: nameW}}>họ</span> : null}
								<span style={{fontWeight: 400}}>{shown}</span>
							</div>
						);
					})}
					{f >= 10 && blink ? <div style={{position: 'absolute', left: lay.colX + cur.x + 9, top: lay.capY + cur.li * lh + lh * 0.1, width: 4, height: lh * 0.8, borderRadius: 2, background: '#2f7df6'}} /> : null}
					<div style={{position: 'absolute', left: lay.colX, top: cmY, fontFamily: FUT, fontWeight: 400, fontSize: 38, lineHeight: 1.3, color: '#8a8a92', whiteSpace: 'nowrap'}}>Xem tất cả bình luận</div>
				</Cam>
			</MBlur>
			{/* tối viền kiểu ống kính + hạt trên nền sáng */}
			<AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse 80% 78% at 50% 48%, rgba(96,98,114,0) 46%, rgba(96,98,114,.46) 100%)'}} />
			<Noise id="o2n-s4pg" seed={f * 5 + 11} w={VW} h={VH} blend="multiply" o={0.1} />
			{/* phím Ctrl (vẫn đang giữ từ S3) + V */}
			<Keys x={G.keys[0]} y={G.keys[1]} second="V" ctrl={press(f, -5, 10)} key2={press(f, 5, 9)} inn={1} out={P(f, 10, 17, IN_OUT)} />
		</AbsoluteFill>
	);
};
