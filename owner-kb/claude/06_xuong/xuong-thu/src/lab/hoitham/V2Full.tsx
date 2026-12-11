// AIMM · HỎI THĂM HỌC VIÊN — v2 · NGUYÊN CLIP (46,5 s, 16:9). Look đã duyệt ở V2SF (QC V2 Phase 1 lần 2).
// Nhịp: nhạc "AIMM v3" ghép (v2data.ts sinh từ luoi.json). Chuyển cảnh: match cut · mask (X, co thẻ, mây, iris, chéo) · whip pan.
// LUẬT: mọi chuyển động là hàm của frame; không Math.random / Date.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Img, Sequence, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {SEQN} from './v2seq';
// Smart App Control chặn remotion.exe (compositor) → không dùng OffthreadVideo. <Video> của trình duyệt tua lệch → giật (Việt bắt lỗi giây 13).
// → mọi shot / nền trời là CHUỖI JPEG (pub\seqs\<tên>\0000.jpg…), mỗi khung video = đúng 1 ảnh. Giữ tên OffthreadVideo để không phải sửa chỗ gọi.
const seqOf = (src: string) => {
	const a = src.match(/shots\/(S\d+(?:_slow)?)\.mp4$/);
	if (a) return a[1];
	const b = src.match(/sky\/(T\d)\.mp4$/);
	if (b) return `sky_${b[1]}`;
	throw new Error('không có chuỗi ảnh cho ' + src);
};
/** at = chỉ số khung tự tính (co giãn thời gian); không có thì chạy theo rate */
const OffthreadVideo: React.FC<{src: string; startFrom?: number; muted?: boolean; rate?: number; at?: number; style?: React.CSSProperties}> = ({src, startFrom = 0, rate = 1, at, style}) => {
	const lf = useCurrentFrame();
	const name = seqOf(src);
	const i = Math.max(0, Math.min(SEQN[name] - 1, at ?? Math.round(lf * rate) + startFrom));
	return <Img src={staticFile(`seqs/${name}/${String(i).padStart(4, '0')}.jpg`)} style={style} />;
};
import {monotone} from '../../motion/camera3d';
import {BEATS, SHOTS, DAI} from './v2data';
import {C, BR, SF, useFonts, Sticker, Pill, Card, MXLogo, Kicker, Bubble, ChatHeader, Cursor, StatCard, LAB, RING} from './V2SF';

export const W = 1920;
export const H = 1080;
export const FPS = 24; // clip học viên là video AI 24 fps (xuất 30 fps lặp khung) → cả clip 24 fps cho hết giật (Việt bắt lỗi giây 13)
export const V2N = Math.round(DAI * FPS);

/* ───────── nhịp ───────── */
const IDX = new Map(BEATS.map((b, i) => [`${b[0]}:${b[1]}`, i] as [string, number]));
export const tAt = (bar: number, beat = 1) => {
	const b0 = Math.floor(beat);
	const fr = beat - b0;
	const i = IDX.get(`${bar}:${b0}`);
	if (i === undefined) throw new Error(`không có phách ${bar}:${b0}`);
	const t0 = Math.max(0, BEATS[i][2]);
	if (!fr) return t0;
	const t1 = i + 1 < BEATS.length ? BEATS[i + 1][2] : t0 + 0.62;
	return t0 + (t1 - t0) * fr;
};
export const F = (bar: number, beat = 1) => Math.round(tAt(bar, beat) * FPS);
const CUT = F(6, 1);

/* ───────── easing ───────── */
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const OUT3 = (t: number) => 1 - (1 - cl(t)) ** 3;
const IN3 = (t: number) => cl(t) ** 3;
const INOUT = (t: number) => (cl(t) < 0.5 ? 4 * cl(t) ** 3 : 1 - (-2 * cl(t) + 2) ** 3 / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const prog = (g: number, a: number, n: number) => cl((g - a) / n);
/** đuôi dài (Việt 14/11: "di chuyển nhanh rồi đứng yên không có easing") — vào nhanh, lắng rất chậm */
const OUT5 = (t: number) => 1 - (1 - cl(t)) ** 5;
const SINE = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * cl(t));
/** cubic-bezier như CSS (x1,y1,x2,y2) — giải x→t bằng chia đôi */
const bezier = (x1: number, y1: number, x2: number, y2: number) => (x: number) => {
	const bx = (t: number) => 3 * x1 * t * (1 - t) ** 2 + 3 * x2 * t * t * (1 - t) + t ** 3;
	const by = (t: number) => 3 * y1 * t * (1 - t) ** 2 + 3 * y2 * t * t * (1 - t) + t ** 3;
	const xx = cl(x); let lo = 0, hi = 1, t = xx;
	for (let i = 0; i < 28; i++) { const v = bx(t) - xx; if (Math.abs(v) < 1e-6) break; if (v > 0) hi = t; else lo = t; t = (lo + hi) / 2; }
	return by(t);
};
/** lướt máy: khởi động êm, hãm đuôi rất dài (Việt: "di chuyển nhanh rồi đứng yên không có easing") */
const GLIDE = bezier(0.52, 0, 0.1, 1); // x1 0,42 → 0,52: khởi động êm hơn (đo lần 4: cú lướt cận cảnh vọt 1,6 → 6,2 ngay khung đầu)
/** lùi máy khỏi thẻ: bung nhanh hơn GLIDE, đuôi dài */
const PULL = bezier(0.3, 0, 0.1, 1);
/** phần tử bay vào: nhanh nhưng có 1–2 khung tăng tốc, lắng dài */
const RISE = bezier(0.2, 0.55, 0.15, 1);
/** trôi nhẹ liên tục cho mọi phần tử đã đứng (không khung chết): dx, dy px · dr độ · ds tỉ lệ */
const idle = (g: number, seed: number, amp = 1) => ({
	dx: amp * 3 * Math.sin((g / FPS) * 0.9 + seed * 1.7),
	dy: amp * 4 * Math.sin((g / FPS) * 1.15 + seed * 2.3),
	dr: amp * 0.8 * Math.sin((g / FPS) * 0.7 + seed),
	ds: amp * 0.012 * Math.sin((g / FPS) * 0.8 + seed * 0.6),
});
/** nảy vào: bắt đầu 2 frame trước mốc, lắng đuôi dài ~0,5 s */
const pop = (g: number, f0: number, n = 12) => {
	const p = cl((g - (f0 - 2)) / n);
	return {p, s: p <= 0 ? 0 : 0.7 + 0.3 * OUT5(p) + Math.sin(Math.PI * cl(p * 1.25)) * 0.035 * (1 - p), a: cl(p * 3)};
};
/** sticker "đập": to 1,3 → 1 đuôi dài, sau đó lắc nhẹ liên tục */
const slap = (g: number, f0: number, seed = 0) => {
	const p = cl((g - (f0 - 1)) / 12);
	const w = idle(g, seed + 3, p);
	return {a: p > 0 ? 1 : 0, s: lerp(1.3, 1, OUT5(p)) + w.ds, r: lerp(7, 0, OUT5(p)) + w.dr * 1.6};
};

/* ───────── motion blur THẬT (Việt 14/11: "keyframe chưa mượt") ─────────
   24 fps không nhoè thì mọi cú vào nhanh trông như nhảy khung. Lấy MB_N mẫu thời gian trong 1 khung (màn trập 180°, giữa khung)
   rồi trộn trung bình (lớp k có opacity 1/(k+1)) — như máy quay phim. Chỉ áp cho cảnh UI; chọn cảnh theo khung NGUYÊN
   (không lẫn 2 cảnh ở vết cắt), video bên trong vẫn chạy theo khung nguyên. */
const MB_N = 8;
const SHUTTER = 0.5;
const SubId = React.createContext('');
/** n = số mẫu: 8 thường; khung cực nhanh (lao vào ô video, bung khỏi thẻ) cần 20 để không lộ bậc thang / chữ nhân đôi */
const Sub: React.FC<{g: number; n?: number; render: (gf: number) => React.ReactNode}> = ({g, n = MB_N, render}) => (
	<AbsoluteFill>
		{Array.from({length: n}, (_, k) => (
			<SubId.Provider key={k} value={`_${k}`}>
				<AbsoluteFill style={{opacity: 1 / (k + 1)}}>{render(g + SHUTTER * (k / (n - 1) - 0.5))}</AbsoluteFill>
			</SubId.Provider>
		))}
	</AbsoluteFill>
);

/* ───────── khối dùng chung ───────── */
const MBlur: React.FC<{id: string; bx: number; by: number; children: React.ReactNode; style?: React.CSSProperties}> = ({id: id0, bx, by, children, style}) => {
	const id = id0 + React.useContext(SubId);
	const on = bx > 0.4 || by > 0.4;
	return (
		<div style={{position: 'absolute', inset: 0, filter: on ? `url(#${id})` : undefined, ...style}}>
			{on ? (
				<svg width={0} height={0} style={{position: 'absolute'}}>
					<filter id={id} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={`${bx.toFixed(1)} ${by.toFixed(1)}`} /></filter>
				</svg>
			) : null}
			{children}
		</div>
	);
};
const SkyV: React.FC<{src: string; blur?: number; s?: number; y?: number; startFrom?: number}> = ({src, blur = 0, s = 1.08, y = 0, startFrom = 0}) => (
	<AbsoluteFill style={{overflow: 'hidden', background: '#BFD9F2'}}>
		<OffthreadVideo muted src={staticFile(src)} startFrom={startFrom} style={{position: 'absolute', width: W * s, height: H * s, left: (W - W * s) / 2, top: (H - H * s) / 2 + y, objectFit: 'cover', filter: `saturate(0.82) brightness(1.06) contrast(0.94) blur(${blur}px)`}} />
		<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(46,143,216,0.10) 0%, rgba(191,217,242,0) 45%, rgba(255,255,255,0.20) 100%)'}} />
	</AbsoluteFill>
);
const Light: React.FC<{red?: number}> = ({red = 0}) => (
	<AbsoluteFill style={{background: C.bg}}>
		<AbsoluteFill style={{background: `radial-gradient(60% 55% at 78% 18%, rgba(0,247,169,0.10), transparent 70%), radial-gradient(50% 50% at 12% 90%, rgba(238,37,79,0.06), transparent 70%)`}} />
		{red ? <AbsoluteFill style={{background: `radial-gradient(55% 60% at 50% 45%, rgba(238,37,79,${0.11 * red}), transparent 70%)`}} /> : null}
	</AbsoluteFill>
);
const Grain: React.FC<{f: number}> = ({f}) => {
	const seed = Math.floor(f / 2) % 9;
	return (
		<svg width={W} height={H} style={{position: 'absolute', inset: 0, mixBlendMode: 'overlay', opacity: 0.065, pointerEvents: 'none'}}>
			<filter id={`gr${seed}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={seed} /><feColorMatrix type="saturate" values="0" /></filter>
			<rect width="100%" height="100%" filter={`url(#gr${seed})`} />
		</svg>
	);
};

/* ───────── logo X (polygon thật) cho mask mở đầu ───────── */
const useXPoly = () => {
	const [p, setP] = useState<number[][][] | null>(null);
	const [h] = useState(() => delayRender('v2 x poly'));
	useEffect(() => {
		fetch(staticFile('brand/magentx-x.poly.json'))
			.then((r) => r.json())
			.then((j) => {
				const [x0, y0, x1, y1] = j.bbox as number[];
				const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, sz = Math.max(x1 - x0, y1 - y0);
				setP((j.polys as {pts: number[][]; hole?: boolean}[]).filter((q) => !q.hole).map((q) => q.pts.map(([x, y]) => [(x - cx) / sz, (y - cy) / sz])));
			})
			.catch(() => setP([]))
			.finally(() => continueRender(h));
	}, [h]);
	return p;
};
const xPath = (polys: number[][][], k: number, cx: number, cy: number) => polys.map((q) => 'M' + q.map(([x, y]) => `${(cx + x * k).toFixed(1)},${(cy + y * k).toFixed(1)}`).join('L') + 'Z').join(' ');

/* ═════════════════════ 1 · CHAT (0 → drop) ═════════════════════ */
type Row = {id: string; kind: 'mx' | 'hv' | 'typing' | 'album' | 'punch'; text?: string; time?: string; y: number; t0: number; t1?: number; head?: boolean};
const ROWS: Row[] = [
	{id: 'm1', kind: 'mx', text: 'chào bạn 👋', time: '21:14', y: 170, t0: tAt(1, 2), head: true},
	{id: 'm2', kind: 'mx', text: 'khoá level 3 xong rồi', time: '21:14', y: 244, t0: tAt(1, 4)},
	{id: 'm3', kind: 'mx', text: 'bạn làm được gì chưa?', time: '21:14', y: 318, t0: tAt(2, 2)},
	{id: 'ty1', kind: 'typing', y: 410, t0: tAt(2, 4), t1: tAt(3, 1)},
	{id: 'h1', kind: 'hv', text: 'cũng tạm thôi...', time: '21:16', y: 410, t0: tAt(3, 1), head: true},
	{id: 'ty2', kind: 'typing', y: 484, t0: tAt(3, 3), t1: tAt(4, 1)},
	{id: 'al', kind: 'album', y: 484, t0: tAt(4, 1)},
	{id: 'ty3', kind: 'typing', y: 646, t0: tAt(4, 4), t1: tAt(5, 1)},
	{id: 'pu', kind: 'punch', text: 'MÌNH KHÔNG TIN MÌNH LÀM RA MẤY CÁI NÀY 🔥', time: '21:17', y: 646, t0: tAt(5, 1)},
];
const ALB = [{k: 'S06', t: tAt(4, 1)}, {k: 'S35', t: tAt(4, 2)}, {k: 'S21', t: tAt(4, 3)}];
const TILE = {w: 238, h: 134, x0: 38, gap: 8};
const TILE_SEQ_F0 = CUT - 12; // ô giữa chạy S35 (frame nguồn 148 → 159) trong 12 frame cuối
type CK = {t: number; px: number; py: number; s: number; rx: number; ry: number; rz: number};
const CK: CK[] = [
	{t: 0.0, px: 640, py: 250, s: 1.3, rx: 13, ry: -16, rz: 2.6}, // máy đang đẩy vào sẵn (mang đà cú lao qua chữ X), hãm dần tới phách 1.4
	{t: tAt(1, 2), px: 612, py: 232, s: 1.62, rx: 12, ry: -14, rz: 2},
	{t: tAt(1, 4), px: 600, py: 270, s: 1.72, rx: 12, ry: -13, rz: 2},
	{t: tAt(2, 2), px: 585, py: 318, s: 1.55, rx: 11, ry: -12, rz: 1.5},
	{t: tAt(2, 4), px: 545, py: 356, s: 1.44, rx: 11, ry: -11, rz: 1},
	{t: tAt(3, 1) - 0.2, px: 522, py: 378, s: 1.4, rx: 11, ry: -11, rz: 1},
	{t: tAt(3, 1) + 0.07, px: 292, py: 420, s: 1.48, rx: 10, ry: 11, rz: -1.5},
	{t: tAt(3, 3), px: 300, py: 470, s: 1.45, rx: 10, ry: 10, rz: -1.5},
	{t: tAt(4, 1), px: 390, py: 540, s: 1.36, rx: 10, ry: 9, rz: -1},
	{t: tAt(4, 3), px: 412, py: 566, s: 1.33, rx: 10, ry: 8, rz: -1},
	{t: tAt(5, 1), px: 420, py: 690, s: 1.32, rx: 9, ry: 7, rz: -0.5},
	// giữ câu chốt nhưng máy vẫn đẩy + nghiêng (đo bản lần 3: 10,0–10,3 s gần đứng hình)
	{t: tAt(5, 3) + 0.2, px: 410, py: 668, s: 1.45, rx: 8, ry: 5, rz: -1.4},
	{t: (CUT - 10) / FPS, px: 404, py: 600, s: 2.5, rx: 5, ry: 4, rz: 0},
	{t: (CUT - 1) / FPS, px: 403, py: 559, s: 8.8, rx: 0, ry: 0, rz: 0},
];
// máy chat gần hơn 25 % (trừ 2 khoá lao vào ô video cuối)
CK.forEach((c, i) => { if (i < CK.length - 2) c.s *= 1.25; });
const camCh = (k: keyof CK, log = false) => monotone(CK.map((c) => [c.t * FPS, log ? Math.log(c[k]) : c[k]] as [number, number]), false);
const CAM = {px: camCh('px'), py: camCh('py'), s: camCh('s', true), rx: camCh('rx'), ry: camCh('ry'), rz: camCh('rz')};
const camAt = (f: number) => ({px: CAM.px(f), py: CAM.py(f), s: Math.exp(CAM.s(f)), rx: CAM.rx(f), ry: CAM.ry(f), rz: CAM.rz(f)});

const Dots: React.FC<{g: number}> = ({g}) => (
	<div style={{display: 'flex', padding: '20px 22px', borderRadius: 26, background: '#fff', border: `1px solid ${C.line}`, gap: 7, width: 'fit-content'}}>
		{[0, 1, 2].map((i) => {
			const ph = ((g / FPS) * 2.6 - i * 0.18) % 1;
			const up = ph < 0.4 ? Math.sin((ph / 0.4) * Math.PI) : 0;
			return <span key={i} style={{width: 11, height: 11, borderRadius: 11, background: C.ink, opacity: 0.3 + 0.35 * up, transform: `translateY(${-up * 5}px)`}} />;
		})}
	</div>
);
const Album: React.FC<{g: number}> = ({g}) => {
	const dive = prog(g, CUT - 12, 11);
	return (
		<div style={{display: 'flex', gap: TILE.gap, padding: 8, borderRadius: 24, background: '#fff', border: `1px solid ${C.line}`, width: 'fit-content'}}>
			{ALB.map((a, i) => {
				const ready = prog(g, Math.round(a.t * FPS) - 1, 4);
				const kick = Math.sin(Math.PI * prog(g, Math.round(a.t * FPS) - 1, 7)) * 0.06;
				const seq = i === 1 && g >= TILE_SEQ_F0;
				return (
					<div key={a.k} style={{position: 'relative', width: TILE.w, height: TILE.h, borderRadius: 16 * (1 - (i === 1 ? dive : 0)), overflow: 'hidden', transform: `scale(${1 + kick})`, background: '#0b1b1a'}}>
						<div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transform: `scale(${TILE.w / W})`, transformOrigin: '0 0'}}>
							{seq ? (
								<Sequence from={TILE_SEQ_F0} layout="none">
									<OffthreadVideo muted src={staticFile('shots/S35.mp4')} startFrom={1} style={{width: W, height: H, objectFit: 'cover'}} />
								</Sequence>
							) : (
								<Img src={staticFile(`thumb/${a.k === 'S35' ? 'S35b' : a.k}.jpg`)} style={{width: W, height: H, objectFit: 'cover'}} />
							)}
						</div>
						<div style={{position: 'absolute', inset: 0, background: `rgba(7,20,20,${0.55 * (1 - ready)})`}} />
						{ready < 1 ? <div style={{position: 'absolute', left: '50%', top: '50%', width: 34, height: 34, marginLeft: -17, marginTop: -17, borderRadius: 34, border: '3px solid rgba(255,255,255,0.85)', borderTopColor: 'transparent', transform: `rotate(${g * 18}deg)`, opacity: 1 - ready}} /> : null}
						<div style={{position: 'absolute', left: '50%', top: '50%', width: 42, height: 42, marginLeft: -21, marginTop: -21, borderRadius: 42, background: 'rgba(255,255,255,0.9)', display: 'grid', placeItems: 'center', opacity: ready * (1 - prog(g, CUT - 16, 5))}}>
							<div style={{width: 0, height: 0, borderLeft: `13px solid ${C.ink}`, borderTop: '8px solid transparent', borderBottom: '8px solid transparent', marginLeft: 4}} />
						</div>
					</div>
				);
			})}
		</div>
	);
};
const ChatScene: React.FC<{g: number; xp: number[][][]}> = ({g, xp}) => {
	const c = camAt(g);
	const c0 = camAt(g - 1), c1 = camAt(g + 1);
	const vx = Math.abs(c1.px - c0.px) / 2 * c.s + Math.abs(c1.ry - c0.ry) / 2 * 30;
	const vy = Math.abs(c1.py - c0.py) / 2 * c.s;
	const dive = prog(g, CUT - 12, 11);
	// nhoè thật đã có (Sub) → nhoè hướng giả chỉ còn lấp khe giữa các mẫu
	const bx = Math.min(16, vx * 0.08) * (1 - dive);
	const by = Math.min(12, vy * 0.07) * (1 - dive);
	// mask mở đầu bằng chữ X MagentX
	// X bung ngay từ khung 0 (không đứng chờ) rồi lao vào — đo lần 4: khung 1–8 gần đứng
	// mask X tính theo khung nguyên (không lấy mẫu): bung quá nhanh, lấy mẫu sẽ lộ viền bậc thang
	const gx = Math.round(g);
	const xk = lerp(118, 170, OUT5(prog(gx, -1, 9))) * Math.exp(IN3(prog(gx, 2, 14)) * 3.9);
	const xmint = 1 - prog(gx, 3, 6);
	const clipOn = gx < 17 && xp.length > 0;
	const xid = 'xclip' + React.useContext(SubId);
	return (
		<AbsoluteFill style={{background: C.ink}}>
			{clipOn ? (
				<svg width={0} height={0} style={{position: 'absolute'}}>
					<clipPath id={xid} clipPathUnits="userSpaceOnUse"><path d={xPath(xp, xk, W / 2, H / 2)} /></clipPath>
				</svg>
			) : null}
			<AbsoluteFill style={{clipPath: clipOn ? `url(#${xid})` : undefined}}>
				<Light />
				<MBlur id="cmb" bx={bx} by={by}>
					<AbsoluteFill style={{perspective: 1700}}>
						<div style={{position: 'absolute', left: W / 2, top: H / 2, width: 0, height: 0, transformStyle: 'preserve-3d', transform: `rotateX(${c.rx}deg) rotateY(${c.ry}deg) rotateZ(${c.rz}deg) scale(${c.s}) translate(${-c.px}px, ${-c.py}px)`}}>
							<div style={{position: 'absolute', left: 0, top: 0, width: 900, height: 920, borderRadius: 38, background: 'rgba(255,255,255,0.9)', border: `1px solid ${C.line}`, boxShadow: '0 2px 4px rgba(7,33,31,0.04), 0 40px 90px rgba(7,33,31,0.16)'}}>
								<div style={{position: 'absolute', inset: 0, borderRadius: 38, overflow: 'hidden', background: 'linear-gradient(180deg, #FBFDFC, #F2F7F5)'}}>
									<ChatHeader />
									<div style={{position: 'absolute', left: 0, right: 0, top: 122, display: 'flex', justifyContent: 'center'}}>
										<div style={{...BR(700, 12), letterSpacing: '0.26em', color: C.ink2, padding: '6px 12px', borderRadius: 99, background: C.raise2}}>HÔM NAY</div>
									</div>
								</div>
								{ROWS.map((r) => {
									const f0 = Math.round(r.t0 * FPS);
									const pp = pop(g, f0, r.kind === 'punch' ? 10 : 13);
									const gone = r.t1 !== undefined ? 1 - SINE(prog(g, Math.round(r.t1 * FPS) - 3, 5)) : 1;
									if (pp.a <= 0 || gone <= 0) return null;
									const right = r.kind === 'mx';
									const sc = r.kind === 'punch' ? lerp(1.25, 1, OUT5(pp.p)) : pp.s;
									const ty = (1 - OUT5(pp.p)) * 22; // trượt lên + lắng đuôi dài thay vì bật đứng
									return (
										<div key={r.id} style={{position: 'absolute', left: 30, right: 30, top: r.y, opacity: pp.a * gone, transform: `translateY(${ty}px) scale(${sc * (r.t1 !== undefined ? 0.85 + 0.15 * gone : 1)})`, transformOrigin: right ? '100% 0' : '0 0', display: 'flex', justifyContent: right ? 'flex-end' : 'flex-start'}}>
											{r.kind === 'typing' ? <Dots g={g} /> : r.kind === 'album' ? <Album g={g} /> : <Bubble m={{who: r.kind === 'mx' ? 'mx' : 'hv', t: r.text!, time: r.time, head: r.head}} big={r.kind === 'punch'} />}
										</div>
									);
								})}
								{(() => {
									const a = slap(g, F(2, 3));
									return a.a ? <div style={{position: 'absolute', left: 690, top: 296, transform: `scale(${a.s}) rotate(${a.r}deg)`}}><Sticker t="MagentX" px={34} rot={-9} style={{position: 'relative'}} /></div> : null;
								})()}
								{(() => {
									const a = slap(g, F(5, 3));
									return a.a ? <div style={{position: 'absolute', left: 560, top: 780, transform: `scale(${a.s}) rotate(${a.r}deg)`}}><Sticker t="Result" red px={40} rot={-9} style={{position: 'relative'}} /></div> : null;
								})()}
							</div>
						</div>
					</AbsoluteFill>
				</MBlur>
			</AbsoluteFill>
			{clipOn && xmint > 0 ? (
				<svg width={W} height={H} style={{position: 'absolute', inset: 0}}><path d={xPath(xp, xk, W / 2, H / 2)} fill={C.mint} opacity={xmint} /></svg>
			) : null}
		</AbsoluteFill>
	);
};

/* ═════════════════════ shot full khung + chuyển cảnh ═════════════════════ */
type Tr = 'cut' | 'whipL' | 'whipUp' | 'cloud' | 'iris' | 'diag';
const PRE: Record<Tr, number> = {cut: 0, whipL: 0, whipUp: 0, cloud: 5, iris: 3, diag: 3};
type Item = {k: string; from: number; to: number; enter: Tr; exit: Tr; s0?: number; s1?: number; dx?: number; startSec?: number; post: number};
const ShotView: React.FC<{it: Item; g: number}> = ({it, g}) => {
	const L = it.to - it.from;
	const tp = cl((g - it.from) / Math.max(1, L));
	let s = lerp(it.s0 ?? 1.03, it.s1 ?? 1.09, OUT3(tp * 0.9 + 0.1 * tp));
	let x = (it.dx ?? 0) * tp, y = 0, bx = 0, by = 0;
	let clip: string | undefined, mask: string | undefined;
	let extra: React.ReactNode = null;
	const ei = g - it.from;
	if (it.enter === 'whipL' && ei < 5) { const t = OUT3(ei / 5); x += W * 0.1 * (1 - t); s += 0.14 * (1 - t); bx = 90 * (1 - t); }
	if (it.enter === 'whipUp' && ei < 5) { const t = OUT3(ei / 5); y += H * 0.12 * (1 - t); s += 0.14 * (1 - t); by = 90 * (1 - t); }
	if (it.enter === 'iris') {
		const t = OUT3(prog(g, it.from - 3, 9)); const r = 1250 * t;
		if (t < 1) { clip = `circle(${r}px at 50% 50%)`; extra = <div style={{position: 'absolute', left: W / 2 - r, top: H / 2 - r, width: 2 * r, height: 2 * r, borderRadius: '50%', border: `${8 * (1 - t) + 2}px solid ${C.mint}`, opacity: 1 - t}} />; }
	}
	if (it.enter === 'cloud') {
		const t = prog(g, it.from - 5, 12); const X = lerp(-25, 125, INOUT(t));
		if (t < 1) {
			mask = `linear-gradient(100deg, #000 ${X - 14}%, transparent ${X + 6}%)`;
			extra = <div style={{position: 'absolute', top: -120, bottom: -120, left: `${X - 22}%`, width: '34%', background: 'radial-gradient(closest-side, rgba(255,255,255,0.95), rgba(255,255,255,0.0))', filter: 'blur(30px)', opacity: Math.sin(Math.PI * t)}} />;
		}
	}
	if (it.enter === 'diag') {
		const t = OUT3(prog(g, it.from - 3, 8)); const X = lerp(-25, 135, t);
		if (t < 1) { clip = `polygon(0 0, ${X}% 0, ${X - 22}% 100%, 0 100%)`; extra = <div style={{position: 'absolute', top: -200, height: H + 400, left: `${X - 11}%`, width: 10, background: C.mint, boxShadow: `0 0 40px ${C.mint}`, transform: 'rotate(13deg)', opacity: 1 - t}} />; }
	}
	const xi = it.to - g;
	if (it.exit === 'whipL' && xi <= 5 && xi > 0) { const t = IN3(1 - (xi - 1) / 5); x -= W * 0.1 * t; s += 0.14 * t; bx = Math.max(bx, 90 * t); }
	if (it.exit === 'whipUp' && xi <= 5 && xi > 0) { const t = IN3(1 - (xi - 1) / 5); y -= H * 0.12 * t; s += 0.14 * t; by = Math.max(by, 90 * t); }
	const sh = SHOTS[it.k];
	const start = Math.max(0, Math.round(((it.startSec ?? sh.in) as number) * FPS) - PRE[it.enter]);
	const lab = LAB[it.k];
	return (
		<AbsoluteFill style={{clipPath: clip, WebkitMaskImage: mask, maskImage: mask}}>
			<MBlur id={`sb${it.k}${it.from}`} bx={bx} by={by}>
				<AbsoluteFill style={{background: '#000', transform: `translate(${x}px, ${y}px) scale(${s})`}}>
					<OffthreadVideo muted src={staticFile(`shots/${it.k}.mp4`)} startFrom={start} style={{width: W, height: H, objectFit: 'cover'}} />
				</AbsoluteFill>
				{lab && L >= 15 ? <Pill t={lab} dot={C.mint} style={{left: 44, top: 40, fontSize: 12, opacity: prog(g, it.from + 2, 4)}} /> : null}
			</MBlur>
			{extra}
		</AbsoluteFill>
	);
};
/** dựng danh sách shot theo phách: [bar, phách, mã, kiểu vào] — kết thúc ở endF với kiểu ra exit */
const build = (spec: [number, number, string, Tr?, Partial<Item>?][], endF: number, exit: Tr, nextEnter: Tr): Item[] => {
	const its: Item[] = spec.map(([b, p, k, en, ex]) => ({k, from: F(b, p), to: 0, enter: en ?? 'cut', exit: 'cut', post: 0, ...(ex ?? {})}));
	its.forEach((it, i) => {
		it.to = i + 1 < its.length ? its[i + 1].from : endF;
		const ne = i + 1 < its.length ? its[i + 1].enter : nextEnter;
		it.post = PRE[ne] ? 7 : 0;
		if (i + 1 === its.length) it.exit = exit;
		else if (ne === 'whipL' || ne === 'whipUp') it.exit = ne;
	});
	return its;
};
const Shots: React.FC<{its: Item[]; g: number}> = ({its, g}) => (
	<>
		{its.map((it) => (
			<Sequence key={it.k + it.from} from={it.from - PRE[it.enter]} durationInFrames={it.to - it.from + PRE[it.enter] + it.post} layout="none">
				<ShotView it={it} g={g} />
			</Sequence>
		))}
	</>
);

/* ═════════════════════ 2 · DROP → BẦU TRỜI · carousel ═════════════════════ */
const F_SHRINK = F(6, 3);
const F_CUTS1 = F(8, 1);
/* Việt 14/11: "giây 15 thẻ king kong phải hòa theo vòng tròn thay vì đứng yên 1 chỗ"
   → S35 là 1 thẻ TRONG vòng (góc 0). Lúc drop máy đang sát thẻ S35 (phủ kín khung) rồi LÙI ra lộ cả vòng; vòng quay đều, S35 trôi theo. */
const RG = {R: 880, P: 1500, cy: 650, oy: H * 0.4, tz: -760, tilt: 10};
const ringYOff = (i: number) => (i % 3) * 50 - 20;
/** chiếu tâm thẻ thứ i (góc phi độ) của vòng ra màn hình: {x, y, k = hệ số phóng} */
const projRing = (phi: number, yoff: number) => {
	const r = (phi * Math.PI) / 180, th = (RG.tilt * Math.PI) / 180;
	const x = RG.R * Math.sin(r), z0 = RG.R * Math.cos(r);
	const y1 = yoff * Math.cos(th) + z0 * Math.sin(th);
	const z1 = -yoff * Math.sin(th) + z0 * Math.cos(th) + RG.tz;
	const k = RG.P / (RG.P - z1);
	return {x: W / 2 + x * k, y: RG.oy + (RG.cy + y1 - RG.oy) * k, k};
};
const CarouselScene: React.FC<{g: number}> = ({g}) => {
	// đẩy đều (không lắng về 0 rồi mới lùi → hết khoảnh khắc đứng ở 13,5 s)
	const push = lerp(1.09, 1.15, prog(g, CUT, F_SHRINK - CUT));
	// vòng quay đều từ lúc lùi máy (S35 ở chính diện đúng lúc F_SHRINK), không giật tốc
	const rot = -((g - F_SHRINK) / FPS) * 16;
	const ring = RING; // S35 nằm trong vòng, góc 0
	const e = PULL(prog(g, F_SHRINK, 28)); // máy lùi: khởi động êm, hãm đuôi dài ~1,2 s
	const p0 = projRing(rot, ringYOff(0));
	const Z0 = (W * 1.15) / (312 * p0.k); // ảnh trong thẻ (312 px) phủ đúng 115 % khung như lúc push
	const Z = Math.exp(Math.log(Z0) * (1 - e));
	const cx = lerp(p0.x, W / 2, e), cy = lerp(p0.y, H / 2, e);
	const xi = F_CUTS1 - g;
	const wt = xi <= 5 ? IN3(1 - (xi - 1) / 5) : 0;
	const words = ['AI', 'Media'];
	const wf = (i: number) => OUT5(prog(g, F(6, 4) + i * 3, 10));
	const tcreep = 1 + 0.035 * prog(g, F(6, 4), F_CUTS1 - F(6, 4));
	const s35i = Math.min(SEQN.S35 - 1, 13 + Math.round(g - CUT));
	const dotS = slap(g, F(6, 4) + 10, 1);
	return (
		<MBlur id="carmb" bx={90 * wt} by={0}>
			<AbsoluteFill style={{transform: `translateX(${-W * 0.1 * wt}px) scale(${1 + 0.14 * wt})`}}>
				<Sequence from={CUT} layout="none"><SkyV src="sky/T3.mp4" blur={1.2} s={1.12 + 0.1 * (1 - e)} y={30} startFrom={30} /></Sequence>
				{g >= F_SHRINK ? (
					<AbsoluteFill style={{transformOrigin: '0 0', transform: `translate(${W / 2}px, ${H / 2}px) scale(${Z}) translate(${-cx}px, ${-cy}px)`}}>
						<AbsoluteFill style={{perspective: RG.P, perspectiveOrigin: '50% 40%'}}>
							<div style={{position: 'absolute', left: W / 2, top: RG.cy, transformStyle: 'preserve-3d', transform: `translateZ(${RG.tz}px) rotateX(${-RG.tilt}deg) rotateY(${rot}deg)`}}>
								{ring.map((k, i) => {
									const a = (i / ring.length) * 360;
									const back = Math.cos(((a + rot) * Math.PI) / 180) < -0.15;
									const ci = i === 0 ? 1 : OUT5(prog(g, F_SHRINK + 6 + i, 14));
									return (
										<div key={k} style={{position: 'absolute', transformStyle: 'preserve-3d', transform: `rotateY(${a}deg) translateZ(${RG.R * lerp(1.7, 1, ci)}px)`, opacity: cl(ci * 1.5)}}>
											<Card img={k === 'S35' ? `seqs/S35/${String(s35i).padStart(4, '0')}.jpg` : `thumb/${k}.jpg`} w={330} h={186} x={0} y={ringYOff(i)} label={LAB[k]} labelO={i === 0 ? SINE((e - 0.35) / 0.45) : 1} dot={i % 2 ? C.mint : C.red} blur={back ? 4 : 0} o={back ? 0.7 : 1} />
										</div>
									);
								})}
							</div>
						</AbsoluteFill>
					</AbsoluteFill>
				) : (
					<AbsoluteFill style={{transform: `scale(${push})`}}>
						<Sequence from={CUT} layout="none"><OffthreadVideo muted src={staticFile('shots/S35.mp4')} startFrom={13} style={{width: W, height: H, objectFit: 'cover'}} /></Sequence>
					</AbsoluteFill>
				)}
				<AbsoluteFill style={{background: `radial-gradient(42% 22% at 50% 33%, rgba(20,60,110,${0.22 * wf(0)}), transparent 70%)`}} />
				<div style={{opacity: OUT5(prog(g, F(6, 4) - 4, 10))}}><Kicker t="Level 3 · showcase học viên" style={{left: 0, right: 0, top: 236, textAlign: 'center', textShadow: '0 2px 12px rgba(10,40,90,0.35)'}} /></div>
				<div style={{position: 'absolute', left: 0, right: 0, top: 280, textAlign: 'center', whiteSpace: 'nowrap', ...BR(800, 150), letterSpacing: '-0.035em', lineHeight: 0.95, color: '#fff', textShadow: '0 6px 30px rgba(10,40,90,0.30)', transform: `scale(${tcreep})`, transformOrigin: '50% 60%'}}>
					{words.map((w, i) => <span key={w} style={{display: 'inline-block', opacity: wf(i), filter: `blur(${12 * (1 - wf(i))}px)`, transform: `translateY(${30 * (1 - wf(i))}px)`, marginRight: '0.24em'}}>{w}</span>)}
					<span style={{display: 'inline-block', fontFamily: 'Play', fontStyle: 'italic', fontWeight: 600, letterSpacing: '-0.01em', color: C.mint, opacity: wf(2), filter: `blur(${12 * (1 - wf(2))}px)`, transform: `translateY(${30 * (1 - wf(2))}px)`}}>Mastery</span>
					<span style={{display: 'inline-block', color: C.red, transform: `scale(${dotS.s})`, opacity: dotS.a}}>.</span>
				</div>
			</AbsoluteFill>
		</MBlur>
	);
};

/* ═════════════════════ 3 · cắt nhanh vòng 1 (bar 8–10) ═════════════════════ */
const F_PAIRS = F(11, 1);
const CUTS1 = build([
	[8, 1, 'S08', 'whipL'], [8, 2, 'S16'], [8, 3, 'S33'], [8, 3.5, 'S34'], [8, 4, 'S21'],
	[9, 1, 'S28', 'whipUp'], [9, 2, 'S06', 'cut', {startSec: SHOTS.S06.in + 0.25}], [9, 3, 'S02'], [9, 3.5, 'S04'], [9, 4, 'S38'],
	[10, 1, 'S25'], [10, 1.5, 'S24'], [10, 2, 'S23'], [10, 3, 'S19', 'cut', {s0: 1.0, s1: 1.04}], [10, 3.5, 'S17', 'cut', {s0: 1.0, s1: 1.04}], [10, 4, 'S39'],
], F_PAIRS, 'cut', 'cloud');

/* ═════════════════════ 4 · dự án thật → thành phẩm (bar 11–12) ═════════════════════ */
const PAIRS = [
	{name: 'TVC Nhóm 3', kind: 'TVC', k: 'S13'},
	{name: 'AI KitKat · Hero Film', kind: 'Hero film', k: 'S31'},
	{name: 'Mini TVC · Du lịch thú cưng', kind: 'Mini TVC', k: 'S41'},
];
// Việt 14/11: "cả 3 xuất hiện trong khung hình rồi camera di chuyển sang từng phần một kèm DoF" → kéo dài 2 bar
const F_CUTS2 = F(13, 1);
const PairCard: React.FC<{name: string; kind: string}> = ({name, kind}) => {
	const px = name.length <= 12 ? 56 : name.length <= 22 ? 44 : 36;
	return (
		<div style={{width: 560, display: 'flex', borderRadius: 26, background: 'rgba(255,255,255,0.96)', boxShadow: '0 2px 4px rgba(10,40,80,0.10), 0 26px 60px rgba(10,40,90,0.28)', overflow: 'hidden'}}>
			<div style={{width: 54, background: C.mint, display: 'grid', placeItems: 'center'}}><div style={{transform: 'rotate(-90deg)', whiteSpace: 'nowrap', ...BR(800, 13), letterSpacing: '0.26em', color: C.mintInk}}>LEVEL 3</div></div>
			<div style={{flex: 1, padding: '26px 30px 28px'}}>
				<div style={{...BR(700, 14), letterSpacing: '0.24em', color: C.ink2}}>DỰ ÁN HỌC VIÊN</div>
				<div style={{...BR(800, px), letterSpacing: '-0.035em', color: C.ink, lineHeight: 1.04, marginTop: 10}}>{name}<span style={{color: C.red}}>.</span></div>
				<div style={{marginTop: 18, display: 'flex', flexDirection: 'column', gap: 8}}>
					{[['Loại', kind], ['Khoá', 'AI Media Mastery · Level 3'], ['Thực hiện', 'Học viên MagentX']].map(([a, b]) => (
						<div key={a} style={{display: 'flex', justifyContent: 'space-between', ...SF(500, 17), color: C.ink2, borderTop: `1px solid ${C.line}`, paddingTop: 8}}><span>{a}</span><span style={{color: C.ink, fontWeight: 600}}>{b}</span></div>
					))}
				</div>
			</div>
		</div>
	);
};
const GAP = 1700; // khoảng cách 3 cụm trong "thế giới"
const PAIR_T = (F_CUTS2 - F_PAIRS) / FPS;
const OX = -75, OY = 30; // tâm 1 cụm (thẻ dự án −800…−240 · video −110…650) lệch khỏi gốc cụm
const PW: [number, number][] = [[0.55, 1.35], [1.95, 2.7], [3.25, 4.0]]; // cửa sổ 3 cú lướt (giây tính từ F_PAIRS): toàn cảnh → cặp 1 → 2 → 3
/** máy cặp dự án = TRÔI ĐỀU (không bao giờ dừng) + 3 cú lướt GLIDE chồng lên (vận tốc 0 ở 2 đầu cú lướt nhưng trôi đều vẫn chạy)
 *  → vận tốc liền, không về 0 ở khoá nào (đo bản lần 3: lướt → dừng → trôi → dừng, 681 gần đứng hình).
 *  bump = lệch giữa cú lướt (vd lùi máy nhẹ giữa đường) · exit = đẩy tăng tốc 0,5 s cuối dồn vào iris */
const chanP = (start: number, drift: number, targets: number[], bump = 0, exit = 0) => {
	const D: number[] = [];
	let acc = 0;
	targets.forEach((tg, i) => { D.push(tg - (start + drift * PW[i][1] + acc)); acc += D[i]; });
	return (g: number) => {
		const t = (g - F_PAIRS) / FPS;
		let v = start + drift * t;
		// bump = sin² (vận tốc 0 ở 2 đầu) — sin thường làm zoom khởi động/dừng gắt (đo lần 4: 26,5 / 27,8 / 28,5 s)
		PW.forEach((w, i) => { const p = cl((t - w[0]) / (w[1] - w[0])); v += D[i] * GLIDE(p) + (i > 0 ? bump * Math.sin(Math.PI * p) ** 2 : 0); });
		return v + exit * IN3((t - (PAIR_T - 0.5)) / 0.5);
	};
};
const Z_ARR = Math.log(0.92);
const PCAM = {
	z: chanP(Math.log(0.36), Math.log(1.05) / 0.6, [Z_ARR, Z_ARR, Z_ARR], -0.16, Math.log(1.08)), // log zoom: đẩy vào đều 5 %/0,6 s, lùi nhẹ giữa đường, dồn vào iris
	x: chanP(OX - 30, 55, [-GAP + OX, OX, GAP + OX]),
	y: chanP(OY + 12, -7, [OY, OY, OY]),
	ry: chanP(7, -1.1, [-5, -5, -5]),
};
const ARRIVE = PW.map((w) => w[1]);
/** co giãn thời gian video thành phẩm: chạy đủ tốc khi cụm đang được nhìn (toàn cảnh / máy tới), gần như dừng khi ra khỏi khung
 *  → không khung đứng, không lặp, chuỗi slow-mo (v2_slow.py) đủ dài cho cả 2 bar */
const PAIR_LEN = F_CUTS2 + 8 - F_PAIRS;
const PAIR_SEQ = ['S13_slow', 'S31_slow', 'S41_slow'];
const PAIR_IDX = [0, 1, 2].map((i) => {
	const gc = (i - 1) * GAP + OX;
	const w = Array.from({length: PAIR_LEN}, (_, j) => {
		const g = F_PAIRS + j; const z = Math.exp(PCAM.z(g)); const d = Math.abs(PCAM.x(g) - gc);
		return Math.max(0.05, cl((0.62 - z) / 0.2), cl((1300 - d) / 700));
	});
	const cum = [0]; for (const v of w) cum.push(cum[cum.length - 1] + v);
	const k = Math.min(1, (SEQN[PAIR_SEQ[i]] - 1) / cum[cum.length - 1]);
	return cum.map((v) => Math.round(v * k));
});
const PairsScene: React.FC<{g: number}> = ({g}) => {
	// vào bằng mây (mask) — hiện lớp dưới shot cuối vòng 1
	const t = prog(g, F_PAIRS - 5, 12); const X = lerp(-25, 125, INOUT(t));
	const mask = t < 1 ? `linear-gradient(100deg, #000 ${X - 14}%, transparent ${X + 6}%)` : undefined;
	const z = Math.exp(PCAM.z(g)), cx = PCAM.x(g), cy = PCAM.y(g), ry = PCAM.ry(g);
	const vx = (Math.abs(PCAM.x(g + 1) - PCAM.x(g - 1)) / 2) * z;
	const dofK = 0.0095 * cl((z - 0.45) / 0.45); // toàn cảnh: nét cả 3 · cận: cụm ngoài tiêu điểm mờ
	return (
		<AbsoluteFill style={{WebkitMaskImage: mask, maskImage: mask}}>
			<Sequence from={F_PAIRS - 5} layout="none">
				<AbsoluteFill style={{transform: `translateX(${-cx * 0.04}px) scale(${1.1 + 0.06 * (z - 0.33)})`}}><SkyV src="sky/T2.mp4" blur={2 + 2 * cl((z - 0.4) / 0.5)} s={1.18} y={70} startFrom={60} /></AbsoluteFill>
			</Sequence>
			<MBlur id="pairmb" bx={Math.min(10, vx * 0.06)} by={0}>
				<AbsoluteFill style={{perspective: 1800}}>
					<div style={{position: 'absolute', left: W / 2, top: H / 2, width: 0, height: 0, transformStyle: 'preserve-3d', transform: `rotateY(${ry}deg) scale(${z}) translate(${-cx}px, ${-cy}px)`}}>
						{PAIRS.map((p, i) => {
							const gx = (i - 1) * GAP;
							const blur = Math.min(16, Math.abs(gx + OX - cx) * dofK);
							const rev = SINE(prog(g, F_PAIRS + Math.round((0.25 + 0.15 * i) * FPS), 12));
							const fa = F_PAIRS + Math.round(ARRIVE[i] * FPS);
							const s1 = slap(g, fa - 5, i), s2 = slap(g, fa + 4, i + 5);
							const w = idle(g, i * 3);
							const vi = PAIR_IDX[i][Math.max(0, Math.min(PAIR_LEN, Math.round(g - F_PAIRS)))];
							return (
								<div key={p.k} style={{position: 'absolute', left: gx, top: 0, filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined, transform: `translate(${w.dx}px, ${w.dy}px)`}}>
									<div style={{position: 'absolute', left: -800, top: -210, transform: `perspective(1400px) rotateY(12deg) rotateZ(${-4 + w.dr}deg)`}}><PairCard name={p.name} kind={p.kind} /></div>
									<div style={{position: 'absolute', left: -110, top: -214, width: 760, height: 428, transform: `perspective(1600px) rotateX(4deg) rotateY(-12deg) rotateZ(${3 - w.dr}deg)`, clipPath: `inset(0 ${100 - rev * 100}% 0 0 round 18px)`}}>
										<div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#fff', padding: 12, boxShadow: '0 26px 60px rgba(10,40,90,0.28)'}}>
											<div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 11, overflow: 'hidden'}}>
												<OffthreadVideo muted src={staticFile(`shots/${PAIR_SEQ[i]}.mp4`)} at={vi} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
												<Pill t={p.name} dot={C.red} style={{left: 12, bottom: 12, fontSize: 11, padding: '5px 10px 5px 9px'}} />
											</div>
										</div>
									</div>
									<svg width={220} height={140} style={{position: 'absolute', left: -250, top: -70, opacity: rev, overflow: 'visible'}}><path d="M 10 80 C 70 20, 120 20, 170 60" fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="0 13" strokeLinecap="round" /></svg>
									{s1.a ? <div style={{position: 'absolute', left: -840, top: 110, transform: `scale(${s1.s}) rotate(${s1.r}deg)`}}><Sticker t="Dự án" px={48} rot={-8} style={{position: 'relative'}} /></div> : null}
									{s2.a ? <div style={{position: 'absolute', left: 400, top: 200, transform: `scale(${s2.s}) rotate(${s2.r}deg)`}}><Sticker t="Thành phẩm" red px={52} rot={-7} style={{position: 'relative'}} /></div> : null}
								</div>
							);
						})}
					</div>
				</AbsoluteFill>
			</MBlur>
			{t < 1 ? <div style={{position: 'absolute', top: -120, bottom: -120, left: `${X - 22}%`, width: '34%', background: 'radial-gradient(closest-side, rgba(255,255,255,0.95), rgba(255,255,255,0))', filter: 'blur(30px)', opacity: Math.sin(Math.PI * t)}} /> : null}
		</AbsoluteFill>
	);
};

/* ═════════════════════ 5 · cắt nhanh vòng 2 (bar 13) ═════════════════════ */
const F_WALL = F(14, 1);
const CUTS2 = build([
	[13, 1, 'S18', 'iris'], [13, 2, 'S29'], [13, 2.5, 'S32'], [13, 3, 'S22', 'diag'], [13, 4, 'S43'],
], F_WALL, 'whipUp', 'whipUp');

/* ═════════════════════ 6 · tường thẻ + con trỏ chọn (bar 14) ═════════════════════ */
const F_STATS = F(15, 1);
const WALL = ['S01', 'S02', 'S03', 'S05', 'S09', 'S17', 'S18', 'S20', 'S22', 'S26', 'S32', 'S38', 'S43', 'S12', 'S24', 'S30', 'S13', 'S16', 'S04', 'S08', 'S28', 'S33', 'S39', 'S41'];
const wallPos = (i: number, drift: number) => {
	const col = i % 8, row = Math.floor(i / 8);
	return {x: 150 + col * 236 + (row % 2) * 118 - drift, y: 250 + row * 290 + (col % 2) * 30};
};
const PICK_I = 10; // thẻ được chọn (S32, hàng 2)
const WallScene: React.FC<{g: number; blurAll?: boolean}> = ({g, blurAll}) => {
	const ei = g - F_WALL;
	const t = OUT3(ei / 5);
	const y = ei < 5 ? H * 0.12 * (1 - t) : 0;
	const by = ei < 5 ? 90 * (1 - t) : 0;
	const wsc = ei < 5 ? 1 + 0.14 * (1 - t) : 1;
	const drift = (g - F_WALL) * 1.4;
	const fc = F(14, 3);
	const zoom = INOUT(prog(g, fc + 2, F_STATS - fc - 2));
	const press = 1 - 0.07 * Math.sin(Math.PI * prog(g, fc - 1, 6));
	const p0 = wallPos(PICK_I, drift);
	const cp = INOUT(prog(g, F_WALL + 2, fc - F_WALL - 2)); // con trỏ: tăng tốc → hãm êm, đi đường cong
	const cur = {x: lerp(1600, p0.x + 40, cp) - Math.sin(Math.PI * cp) * 60, y: lerp(1000, p0.y + 20, cp) - Math.sin(Math.PI * cp) * 90};
	return (
		<MBlur id="wallmb" bx={0} by={by}>
			<AbsoluteFill style={{transform: `translateY(${y}px) scale(${wsc})`}}>
				<Light red={1} />
				{WALL.map((k, i) => {
					const p = wallPos(i, drift);
					if (i === PICK_I) return null;
					return <Card key={k} img={`thumb/${k}.jpg`} w={210} h={118} x={p.x} y={p.y} rz={((i % 3) - 1) * 1.5} border={6} blur={blurAll ? 5 : zoom * 3} o={blurAll ? 0.42 : 1 - zoom * 0.4} label={blurAll ? undefined : LAB[k]} dot={i % 2 ? C.mint : C.red} />;
				})}
				{!blurAll ? (() => {
					const w = lerp(210 * press, W * 1.04, zoom), h = lerp(118 * press, H * 1.04, zoom);
					const x = lerp(p0.x, W / 2, zoom), yy = lerp(p0.y, H / 2, zoom);
					return (
						<div style={{position: 'absolute', left: x - w / 2, top: yy - h / 2, width: w, height: h, borderRadius: 18 * (1 - zoom), background: '#fff', padding: 6 * (1 - zoom), boxShadow: `0 0 0 ${g >= fc ? 4 * (1 - zoom) : 0}px ${C.mint}, 0 26px 60px rgba(7,33,31,0.25)`}}>
							<div style={{width: '100%', height: '100%', borderRadius: 11 * (1 - zoom), overflow: 'hidden'}}>
								{g >= fc ? <Sequence from={fc} layout="none"><OffthreadVideo muted src={staticFile('shots/S32.mp4')} startFrom={Math.round(SHOTS.S32.in * FPS)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></Sequence> : <Img src={staticFile('thumb/S32.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />}
							</div>
						</div>
					);
				})() : null}
				{!blurAll && zoom < 0.4 ? <div style={{opacity: 1 - zoom * 2.5}}><Cursor x={cur.x} y={cur.y} s={1.25 * (1 - 0.1 * Math.sin(Math.PI * prog(g, fc - 1, 5)))} /></div> : null}
				{!blurAll && g >= fc && g < fc + 14 ? (() => {
					const rp = prog(g, fc, 14); const r = 30 + 70 * OUT5(rp);
					return <div style={{position: 'absolute', left: cur.x - r, top: cur.y - r, width: 2 * r, height: 2 * r, borderRadius: '50%', border: `3px solid ${C.mint}`, opacity: 1 - SINE(rp)}} />;
				})() : null}
			</AbsoluteFill>
		</MBlur>
	);
};

/* ═════════════════════ 7 · số liệu (bar 15–16) → match cut vệt sáng ═════════════════════ */
const F_PLANE = F(16, 1);
const StatsScene: React.FC<{g: number}> = ({g}) => {
	const a = slap(g, F_STATS), b = slap(g, F(15, 3));
	const n1 = Math.round(600 * OUT5(prog(g, F_STATS, 18)));
	const n2 = Math.round(11 * OUT5(prog(g, F(15, 3), 14)));
	const draw = INOUT(prog(g, F(15, 3), F_PLANE - F(15, 3) - 4));
	const push = IN3(prog(g, F_PLANE - 8, 8));
	const star = {x: 1640, y: 690};
	const wa = idle(g, 2, 1.4), wb = idle(g, 7, 1.4); // thẻ số liệu trôi nhẹ, không đứng chết
	// máy trôi đều từ vết cắt (vận tốc ≠ 0, không lắng về đứng) — đo bản lần 3: trước thẻ 11+ gần đứng hình
	const sp = prog(g, F_STATS, F_PLANE - F_STATS);
	const creep = 1 + 0.06 * sp, pan = -40 * sp;
	return (
		<AbsoluteFill><Light red={1} />
		<AbsoluteFill style={{transform: `translate(${(W / 2 - star.x) * push + pan}px, ${(H * 0.66 - star.y) * push}px) scale(${creep + push * 1.4})`, transformOrigin: `${star.x}px ${star.y}px`}}>
			<WallScene g={F_WALL + 20 + (g - F_STATS)} blurAll />
			{a.a ? <div style={{position: 'absolute', inset: 0, transform: `translate(${wa.dx}px, ${wa.dy}px) scale(${a.s}) rotate(${wa.dr * 0.5}deg)`, transformOrigin: '610px 450px', filter: `blur(${Math.max(0, a.s - 1) * 20}px)`}}><StatCard x={330} y={330} img="thumb/S16.jpg" big={`${n1}+`} badge="học viên" rows={[['Level', '1 → 4'], ['Hình thức', 'Online & Offline'], ['Mentor', '1 : 1']]} rot={-2} /></div> : null}
			{b.a ? <div style={{position: 'absolute', inset: 0, transform: `translate(${wb.dx}px, ${wb.dy}px) scale(${b.s}) rotate(${wb.dr * 0.5}deg)`, transformOrigin: '1290px 500px', filter: `blur(${Math.max(0, b.s - 1) * 20}px)`}}><StatCard x={1010} y={380} img="thumb/S28.jpg" big={`${n2}+`} badge="thương hiệu" rows={[['Đồng hành', 'Thương hiệu Việt'], ['Dự án', 'TVC · KOC · Key visual'], ['Đội ngũ', 'MagentX Production']]} rot={2} /></div> : null}
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				<path d="M 300 900 C 520 892, 640 878, 780 856 S 1040 822, 1180 790 S 1460 726, 1640 690" pathLength={1} fill="none" stroke={C.red} strokeWidth={6 + push * 30} strokeLinecap="round" strokeDasharray={`${draw} 1`} style={{filter: push > 0 ? `drop-shadow(0 0 ${20 * push}px ${C.red})` : undefined}} />
				<path d="M 300 915 C 520 912, 640 905, 780 896 S 1040 880, 1180 866 S 1460 836, 1640 818" fill="none" stroke={C.ink2} strokeWidth={3} strokeDasharray="2 10" strokeLinecap="round" opacity={0.6 * prog(g, F(15, 3), 6)} />
				{draw > 0.97 ? <path transform={`translate(${star.x} ${star.y}) scale(${1 + push * 3})`} d="M 0 -22 L 6 -6 L 22 0 L 6 6 L 0 22 L -6 6 L -22 0 L -6 -6 Z" fill={C.red} /> : null}
			</svg>
		</AbsoluteFill>
		</AbsoluteFill>
	);
};
const PLANE: Item[] = build([[16, 1, 'S26', 'cut', {s0: 1.0, s1: 1.08, startSec: 0.0}]], F(17, 1), 'whipUp', 'whipUp');

/* ═════════════════════ 8 · END CARD (bar 17 → hết) ═════════════════════ */
const F_END = F(17, 1);
const EndScene: React.FC<{g: number}> = ({g}) => {
	const ei = g - F_END;
	const t = OUT3(ei / 5);
	const y = ei < 5 ? H * 0.12 * (1 - t) : 0;
	const by = ei < 5 ? 90 * (1 - t) : 0;
	const esc = ei < 5 ? 0.14 * (1 - t) : 0;
	const lg = SINE(prog(g, F_END + 3, 12));
	const wf = (i: number) => OUT5(prog(g, F_END + 7 + i * 3, 12));
	const tk = RISE(prog(g, F(18, 1) - 4, 18)); // phiếu: khởi động 2 khung rồi lắng dài (OUT5 bật gắt — đo lần 4: 41,6 s)
	const tw = idle(g, 4, 1.2); // phiếu trôi nhẹ
	const fClick = F(19, 1);
	const word = 'MASTERY';
	const typed = Math.max(0, Math.min(word.length, Math.floor((g - (F(18, 1) + 6)) / 9) + 1));
	const curP = INOUT(prog(g, F(18, 3) - 4, fClick - F(18, 3) + 2));
	const btn = {x: W / 2 + 470 - 120 - 34 - 60, y: 470 + 95 + 6};
	const cur = {x: lerp(1560, btn.x + 6, curP) + tw.dx + Math.sin(Math.PI * curP) * 40, y: lerp(1000, btn.y + 4, curP) + tw.dy + Math.sin(Math.PI * curP) * 70};
	// nút bấm: lún mềm → nhả có nảy nhẹ (thay cho nhảy bậc 0,84 → 1,1 → 1)
	const pd = prog(g, fClick - 2, 3), pu = prog(g, fClick + 1, 12);
	const press = g < fClick + 1 ? 1 - 0.14 * SINE(pd) : 0.86 + 0.14 * OUT5(pu) + 0.09 * Math.sin(Math.PI * pu) * (1 - pu);
	const glow = g >= fClick ? 1 - SINE(prog(g, fClick, 20)) : 0;
	const push = 1 + 0.035 * SINE(prog(g, F_END, V2N - F_END));
	const caretOn = Math.floor((g - F(18, 1)) / 8) % 2 === 0;
	return (
		<MBlur id="endmb" bx={0} by={by}>
			<AbsoluteFill style={{transform: `translateY(${y}px) scale(${push + esc})`}}>
				<Sequence from={F_END} layout="none"><SkyV src="sky/T4.mp4" blur={0.6} s={1.1} y={30} startFrom={120} /></Sequence>
				<div style={{opacity: lg, filter: `blur(${10 * (1 - lg)}px)`}}><MXLogo h={62} style={{left: W / 2 - 136, top: 150}} /></div>
				<div style={{position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', whiteSpace: 'nowrap', ...BR(800, 132), letterSpacing: '-0.035em', lineHeight: 0.95, color: '#fff', textShadow: '0 6px 30px rgba(10,40,90,0.30)'}}>
					{['AI', 'Media'].map((w, i) => <span key={w} style={{display: 'inline-block', opacity: wf(i), filter: `blur(${12 * (1 - wf(i))}px)`, transform: `translateY(${30 * (1 - OUT3(wf(i)))}px)`, marginRight: '0.24em'}}>{w}</span>)}
					<span style={{display: 'inline-block', fontFamily: 'Play', fontStyle: 'italic', fontWeight: 600, color: C.mint, opacity: wf(2), filter: `blur(${12 * (1 - wf(2))}px)`, transform: `translateY(${30 * (1 - OUT3(wf(2)))}px)`}}>Mastery</span>
					<span style={{display: 'inline-block', color: C.red, transform: `scale(${slap(g, F_END + 16).s})`, opacity: slap(g, F_END + 16).a}}>.</span>
				</div>
				{tk > 0 ? (
					<div style={{position: 'absolute', left: W / 2 - 470, top: 470, width: 940, height: 190, display: 'flex', borderRadius: 26, background: '#fff', boxShadow: `0 2px 4px rgba(10,40,80,0.10), 0 26px 60px rgba(10,40,90,0.28), 0 0 ${60 * glow}px rgba(0,247,169,${0.8 * glow})`, overflow: 'hidden', opacity: cl(tk * 2.5), transform: `translate(${tw.dx}px, ${tw.dy}px) perspective(1600px) translateY(${140 * (1 - tk)}px) rotateX(${10 + 8 * (1 - tk)}deg) rotateZ(${-2 + tw.dr * 0.6}deg)`}}>
						<div style={{width: 64, background: C.mint, display: 'grid', placeItems: 'center'}}><div style={{transform: 'rotate(-90deg)', whiteSpace: 'nowrap', ...BR(800, 15), letterSpacing: '0.26em', color: C.mintInk}}>LEVEL 3</div></div>
						<div style={{flex: 1, padding: '30px 34px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14, borderRight: `2px dashed ${C.line}`}}>
							<div style={{...BR(700, 14), letterSpacing: '0.24em', color: C.ink2}}>COMMENT ĐỂ NHẬN LỘ TRÌNH HỌC</div>
							<div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '12px 12px 12px 26px', borderRadius: 99, background: C.raise2, border: `1px solid ${C.line}`}}>
								<span style={{...BR(800, 46), letterSpacing: '0.04em', color: C.ink, flex: 1, height: 56, display: 'flex', alignItems: 'center'}}>
									{g >= F(18, 1) + 6 ? word.slice(0, typed) : <span style={{...SF(500, 30), color: '#8FA7A3', letterSpacing: 0}}>Viết bình luận…</span>}
									{caretOn || g > fClick ? <span style={{display: 'inline-block', width: 4, height: 44, background: C.mintText, marginLeft: 6}} /> : null}
								</span>
								<div style={{width: 68, height: 68, borderRadius: 68, background: C.mint, display: 'grid', placeItems: 'center', boxShadow: '0 8px 22px rgba(0,180,120,0.35)', transform: `scale(${press})`}}><svg width="30" height="30" viewBox="0 0 30 30"><path d="M5 15 H24 M16 7 L24 15 L16 23" stroke={C.mintInk} strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
							</div>
						</div>
						<div style={{width: 120, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}>
							<div style={{...BR(700, 13), letterSpacing: '0.2em', color: C.ink2}}>AIMM</div>
							<div style={{display: 'flex', gap: 2, height: 70}}>{[3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 3].map((w, i) => <span key={i} style={{width: w, background: C.ink}} />)}</div>
							<div style={{...SF(600, 12), color: C.ink2}}>MX-03</div>
						</div>
					</div>
				) : null}
				{g >= fClick && g < fClick + 20 ? (() => {
					const rp = prog(g, fClick, 20); const r = 40 + 150 * OUT5(rp);
					return <div style={{position: 'absolute', left: btn.x + tw.dx - r, top: btn.y + tw.dy - r, width: 2 * r, height: 2 * r, borderRadius: '50%', border: `4px solid ${C.mint}`, opacity: 1 - SINE(rp)}} />;
				})() : null}
				{g >= F(18, 3) - 4 ? <div style={{opacity: SINE(prog(g, F(18, 3) - 4, 6))}}><Cursor x={cur.x} y={cur.y} s={1.3 * (1 - 0.1 * Math.sin(Math.PI * prog(g, fClick - 2, 8)))} /></div> : null}
			</AbsoluteFill>
		</MBlur>
	);
};

/* ═════════════════════ ghép ═════════════════════ */
export const V2Full: React.FC = () => {
	const ok = useFonts();
	const xp = useXPoly();
	const g = useCurrentFrame();
	if (!ok || !xp) return <AbsoluteFill style={{background: C.ink}} />;
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<Audio src={staticFile('nhac.wav')} />
			<Audio src={staticFile('sfx.wav')} />
			{/* cảnh UI: chọn cảnh theo khung nguyên g, chuyển động lấy mẫu dưới khung (Sub = motion blur thật) */}
			{g < CUT ? <Sub g={g} n={g >= CUT - 12 ? 20 : MB_N} render={(gf) => <ChatScene g={gf} xp={xp} />} /> : null}
			{g >= CUT && g < F_CUTS1 ? <Sub g={g} n={g >= F_SHRINK && g < F_SHRINK + 10 ? 20 : MB_N} render={(gf) => <CarouselScene g={gf} />} /> : null}
			<Shots its={CUTS1} g={g} />
			{g >= F_PAIRS - 5 && g < F_CUTS2 + 7 ? <Sub g={g} render={(gf) => <PairsScene g={gf} />} /> : null}
			<Shots its={CUTS2} g={g} />
			{g >= F_WALL && g < F_STATS ? <Sub g={g} render={(gf) => <WallScene g={gf} />} /> : null}
			{g >= F_STATS && g < F_PLANE ? <Sub g={g} render={(gf) => <StatsScene g={gf} />} /> : null}
			<Shots its={PLANE} g={g} />
			{g >= F_END ? <Sub g={g} render={(gf) => <EndScene g={gf} />} /> : null}
			<Grain f={g} />
		</AbsoluteFill>
	);
};
