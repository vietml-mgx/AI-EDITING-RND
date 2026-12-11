import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {ENTER, EXIT, EXPO_IN, FOLLOW, GLIDE, IN_OUT, LAND, WRITE} from '../motion/easing';
import {cycle, progress, run, span, track} from '../motion/motion';
import {CANVAS, MONO, SANS} from '../motion/theme';
import {frames} from '../motion/timing';
import {assertFits, faceOf} from '../motion/viet-text';
import {MAGENTX, colorAt, hsl} from '../motion/palette';

// Màu trung gian của brand lấy dọc "hành trình" #022A32 → #00F7A9 (poline, dạng 'cung': giữ teal lâu rồi mới sang mint).
// Mint đặc (#00F7A9) vẫn chỉ dành cho 5 điểm nhấn; nền/pattern dùng các tông giữa.
const TONE = (t: number, a = 1) => hsl(colorAt(MAGENTX, t), a);

// "MỘT CHỮ" v2 — showoff AI Media Mastery (MagentX), 9:16, 10s.
// DNA ref 019 "Just Create" (xem dày lần 2): camera không bao giờ đứng yên (dolly vào/ra liên tục), mở cực cận rồi kéo lùi,
// vật thể trôi nhiều tầng sâu (parallax + DOF), chữ bay từ sát camera vào, zoom xuyên qua để chuyển cảnh, thẻ trượt ngang
// trên ray, đốm sáng nở thành iris, nền có hàng chữ khổng lồ lặp mờ.
// Việt chốt: tối giản kiểu Apple + màu MagentX (#022A32, chữ trắng viền mờ + glow khẽ, nhấn #00F7A9).
// Footage: truyền `clips` (đường dẫn trong public/); thiếu clip nào thì dùng placeholder ảnh.

export type MotChuClips = {hong1?: string; take2?: string; take3?: string; take4?: string; dung?: string};
export type MotChuProps = {clips?: MotChuClips; giay?: number};
export const motChuDefaults: MotChuProps = {clips: {}, giay: 10};

const MINT = '#00F7A9';
const SOFT = '0 0 1.5px rgba(255,255,255,0.55), 0 0 22px rgba(255,255,255,0.14)';
const SOFT_MINT = '0 0 1.5px rgba(0,247,169,0.75), 0 0 26px rgba(0,247,169,0.45)';
const W = CANVAS.width;
const H = CANVAS.height;
const C = {x: W / 2, y: H / 2};
const F = (ms: number) => frames(ms);

/* ── nhịp (frame @30fps, viết bằng ms) ─────────────────────────────────── */
const T = {
	b1Words: F(150),
	b1Type: [F(800), F(1300)],
	s2: F(2050), // cắt giấu dưới cú zoom xuyên thẻ
	ketQuaUp: F(2300),
	takes: [F(2500), F(3000), F(3500), F(4000)],
	b3: F(4000),
	b3Old: F(4150),
	strike: [F(4300), F(4500)],
	newType: [F(4500), F(4930)],
	orb: F(4930),
	iris: [F(5000), F(5450)],
	s4: F(5450), // camera đặt lại khi footage phủ kín
	shrink: [F(7850), F(8250)],
	recede: [F(8100), F(8600)],
	hieu: F(8300),
	hieuOut: F(8900),
	logo: F(8950),
	aimm: F(9250),
	nhan: F(9400),
};
const RAIL = 900; // khoảng cách các thẻ take trên đường ray ngang

/* ── camera 3D chung ───────────────────────────────────────────────────── */
type Cam = {x: number; y: number; zoom: number; focus: number};
const DOF = 9; // px mờ / 1.0 lệch độ sâu (nền mềm, không nhoè chữ)
const MAX_BLUR = 18;

const camera = (f: number, total: number): Cam => {
	const drift = progress(f, 0, total, FOLLOW); // trôi rất chậm suốt clip
	let x = -30 + 60 * drift;
	let y = 0;
	let zoom = 1;
	if (f < T.s2) {
		// shot 1: mở cực cận mặt → dolly lùi lộ thẻ → đẩy nhẹ → zoom xuyên qua thẻ
		zoom = track(f, [
			{at: 0, value: 2.6},
			{at: F(1200), value: 1.0, ease: IN_OUT},
			{at: T.s2 - 9, value: 1.05, ease: FOLLOW},
			{at: T.s2, value: 4.4, ease: EXPO_IN},
		]);
		y = track(f, [
			{at: 0, value: 30},
			{at: F(1200), value: 0, ease: IN_OUT},
			{at: T.s2 - 9, value: 0},
			{at: T.s2, value: 145, ease: EXPO_IN},
		]);
	} else if (f < T.s4) {
		// shot 2–3: dolly vào chậm; lia ngang theo ray ở mỗi take
		zoom = run(f, T.s2, T.s4 - T.s2, FOLLOW, 1.0, 1.07);
		x += track(f, [
			{at: T.takes[1] - 4, value: 0},
			{at: T.takes[1] + 4, value: RAIL, ease: IN_OUT},
			{at: T.takes[2] - 4, value: RAIL},
			{at: T.takes[2] + 4, value: 2 * RAIL, ease: IN_OUT},
		]);
	} else {
		// shot 4–6: dolly vào chậm tới hết
		zoom = run(f, T.s4, total - T.s4, FOLLOW, 1.0, 1.12);
	}
	return {x, y, zoom, focus: 1};
};

// đặt 1 khung canvas 1080×1920 vào thế giới tại (gx, gy, z): con bên trong viết bằng toạ độ canvas
const Group: React.FC<{
	cam: Cam;
	gx: number;
	gy: number;
	z: number;
	opacity?: number;
	blurAdd?: number;
	children: React.ReactNode;
}> = ({cam, gx, gy, z, opacity = 1, blurAdd = 0, children}) => {
	const s = cam.zoom / z;
	const tx = C.x * (1 - s) + (gx - cam.x) * s;
	const ty = C.y * (1 - s) + (gy - cam.y) * s;
	const blur = Math.min(MAX_BLUR, Math.abs(z - cam.focus) * DOF) + blurAdd;
	return (
		<div
			style={{
				position: 'absolute',
				left: 0,
				top: 0,
				width: W,
				height: H,
				transformOrigin: '0 0',
				transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(4)})`,
				opacity,
				filter: blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : undefined,
			}}
		>
			{children}
		</div>
	);
};
const groupPoint = (cam: Cam, gx: number, gy: number, z: number, px: number, py: number) => {
	const s = cam.zoom / z;
	return {x: C.x * (1 - s) + (gx - cam.x) * s + px * s, y: C.y * (1 - s) + (gy - cam.y) * s + py * s};
};

/* ── chuyển động chữ ───────────────────────────────────────────────────── */
// 'near' = bay từ sát camera vào rồi đậu (DNA ref) · 'far' = tiến từ xa lại · 'up' = mờ → nét nhích lên (Apple)
type From = 'near' | 'far' | 'up';
const enter = (f: number, at: number, from: From, dur = 14) => ({
	o: progress(f, at, Math.round(dur * 0.6), ENTER),
	blur: run(f, at, dur, LAND, from === 'up' ? 8 : 14, 0),
	y: from === 'up' ? run(f, at, dur, LAND, 12, 0) : 0,
	s: from === 'near' ? run(f, at, dur, LAND, 2.1, 1) : from === 'far' ? run(f, at, dur, LAND, 0.55, 1) : 1,
});
const leave = (f: number, at: number, dur = 6) => 1 - progress(f, at, dur, EXIT);

const Words: React.FC<{
	text: string;
	at: number;
	step: number;
	size: number;
	y: number;
	f: number;
	from: From;
	mint?: string[];
	out?: number;
	flyOut?: number; // bay qua camera để chuyển cảnh
}> = ({text, at, step, size, y, f, from, mint = [], out, flyOut}) => {
	const ws = text.split(' ');
	const vis = out === undefined ? 1 : leave(f, out);
	return (
		<div
			style={{
				position: 'absolute',
				left: 0,
				width: W,
				top: y - size * 0.62,
				textAlign: 'center',
				fontFamily: SANS,
				fontWeight: 700,
				fontSize: size,
				letterSpacing: '-0.02em',
				lineHeight: 1.24,
				whiteSpace: 'pre',
				opacity: vis,
			}}
		>
			{ws.map((w, i) => {
				const e = enter(f, at + i * step, from);
				const fo = flyOut === undefined ? 0 : progress(f, flyOut + Math.abs(i - (ws.length - 1) / 2) * 1, 9, EXPO_IN);
				const isMint = mint.includes(w);
				return (
					<span
						key={i}
						style={{
							display: 'inline-block',
							color: isMint ? MINT : '#FFFFFF',
							textShadow: isMint ? SOFT_MINT : SOFT,
							opacity: e.o * (1 - fo),
							filter: `blur(${(e.blur + 16 * fo).toFixed(2)}px)`,
							transform: `translateY(${e.y.toFixed(2)}px) scale(${(e.s * (1 + 1.6 * fo)).toFixed(4)})`,
						}}
					>
						{w + (i < ws.length - 1 ? ' ' : '')}
					</span>
				);
			})}
		</div>
	);
};

/* ── dòng prompt mono gõ dần ───────────────────────────────────────────── */
const MONO_SIZE = 36;
const MONO_ADV = 0.6;
const monoLeft = (text: string) => (W - text.length * MONO_ADV * MONO_SIZE) / 2;
const Typed: React.FC<{
	text: string;
	y: number;
	f: number;
	from: number;
	to: number;
	caretUntil: number;
	color: string;
	opacity?: number;
}> = ({text, y, f, from, to, caretUntil, color, opacity = 1}) => {
	if (f < from - 2) return null;
	const n = Math.round(progress(f, from, Math.max(1, to - from), WRITE) * text.length);
	const typing = f >= from && f < to;
	const caretOn = f >= from && f < caretUntil && (typing || cycle(f, to, 16) < 0.5);
	return (
		<div style={{position: 'absolute', left: monoLeft(text), top: y, height: MONO_SIZE * 1.2, opacity}}>
			<div
				style={{
					fontFamily: MONO,
					fontWeight: 400,
					fontSize: MONO_SIZE,
					lineHeight: 1.2,
					color,
					whiteSpace: 'pre',
					textShadow: '0 0 14px rgba(214,232,235,0.12)',
				}}
			>
				{text.slice(0, n)}
			</div>
			{caretOn && (
				<div
					style={{
						position: 'absolute',
						left: n * MONO_ADV * MONO_SIZE + 4,
						top: MONO_SIZE * 0.18,
						width: 3,
						height: MONO_SIZE * 0.95,
						background: MINT,
						boxShadow: `0 0 12px ${MINT}`,
					}}
				/>
			)}
		</div>
	);
};

/* ── footage / placeholder ─────────────────────────────────────────────── */
type Rect = {x: number; y: number; w: number; h: number; r: number};
const CARD: Rect = {x: (W - 700) / 2, y: 640, w: 700, h: 930, r: 48};
const FULL: Rect = {x: 0, y: 0, w: W, h: H, r: 0};
const mixRect = (a: Rect, b: Rect, t: number): Rect => ({
	x: a.x + (b.x - a.x) * t,
	y: a.y + (b.y - a.y) * t,
	w: a.w + (b.w - a.w) * t,
	h: a.h + (b.h - a.h) * t,
	r: a.r + (b.r - a.r) * t,
});

type Look = {scale: number; ox: number; oy: number; flip?: boolean; rot?: number};
const LOOK: Record<keyof MotChuClips, Look> = {
	hong1: {scale: 1.12, ox: 50, oy: 30},
	take2: {scale: 1.38, ox: 42, oy: 32, flip: true},
	take3: {scale: 1.62, ox: 56, oy: 33, rot: -1.5},
	take4: {scale: 1.26, ox: 50, oy: 42, flip: true},
	dung: {scale: 2.1, ox: 46, oy: 34},
};
const LABEL: Record<keyof MotChuClips, string> = {
	hong1: 'BẢN HỎNG · hong-1.mp4',
	take2: 'TAKE 2 · take-2.mp4',
	take3: 'TAKE 3 · take-3.mp4',
	take4: 'TAKE 4 · take-4.mp4',
	dung: 'BẢN ĐÚNG · dung.mp4',
};

const Media: React.FC<{k: keyof MotChuClips; clip?: string; from: number; dur: number; push: number}> = ({k, clip, from, dur, push}) => {
	const look = LOOK[k];
	return (
		<AbsoluteFill>
			{clip ? (
				<Sequence from={from} durationInFrames={dur}>
					<OffthreadVideo src={staticFile(clip)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})`}} />
				</Sequence>
			) : (
				<>
					<Img
						src={staticFile('footage/mot-chu/placeholder-mat.png')}
						style={{
							width: '100%',
							height: '100%',
							objectFit: 'cover',
							transformOrigin: `${look.ox}% ${look.oy}%`,
							transform: `scale(${(look.scale * push).toFixed(4)}) scaleX(${look.flip ? -1 : 1}) rotate(${look.rot ?? 0}deg)`,
							filter: 'grayscale(0.15) saturate(0.8) contrast(1.25) brightness(0.52)',
						}}
					/>
					<div style={{position: 'absolute', left: 26, top: 24, fontFamily: MONO, fontSize: 17, letterSpacing: '0.06em', color: 'rgba(255,255,255,0.55)'}}>
						{LABEL[k]}
					</div>
				</>
			)}
			<AbsoluteFill style={{background: 'rgba(0,92,104,0.32)', mixBlendMode: 'soft-light'}} />
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 50% 42%, rgba(2,42,50,0) 45%, rgba(1,18,22,0.62) 100%)'}} />
		</AbsoluteFill>
	);
};

const Card: React.FC<{rect: Rect; opacity?: number; scale?: number; children: React.ReactNode}> = ({rect, opacity = 1, scale = 1, children}) => (
	<div
		style={{
			position: 'absolute',
			left: rect.x,
			top: rect.y,
			width: rect.w,
			height: rect.h,
			borderRadius: rect.r,
			overflow: 'hidden',
			opacity,
			transform: `scale(${scale.toFixed(4)})`,
			boxShadow: rect.r > 1 ? '0 40px 90px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.08)' : 'none',
		}}
	>
		{children}
	</div>
);

/* ── nền 4 tầng ────────────────────────────────────────────────────────── */
// 1) hàng chữ prompt khổng lồ viền mảnh, các hàng trôi ngược chiều (DNA "perfection perfection…" của ref)
const GhostRows: React.FC<{cam: Cam; f: number; text: string; opacity: number}> = ({cam, f, text, opacity}) => {
	if (opacity <= 0.001) return null;
	const z = 2.6;
	const s = cam.zoom / z;
	const line = Array.from({length: 8}, () => text).join('   ·   ');
	return (
		<AbsoluteFill style={{opacity}}>
			{[-1150, -690, -230, 230, 690, 1150].map((ry, i) => {
				const dir = i % 2 === 0 ? -1 : 1;
				const rx = -3200 + dir * f * 2.2 + (i % 2) * 400;
				const sx = C.x + (rx - cam.x) * s;
				const sy = C.y + (ry - cam.y) * s;
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: 0,
							top: 0,
							transformOrigin: '0 0',
							transform: `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) scale(${s.toFixed(4)})`,
							fontFamily: MONO,
							fontWeight: 700,
							fontSize: 230,
							lineHeight: 1,
							whiteSpace: 'pre',
							color: 'transparent',
							WebkitTextStroke: `2.5px ${TONE(0.62, 0.17)}`,
							filter: 'blur(2px)',
						}}
					>
						{line}
					</div>
				);
			})}
		</AbsoluteFill>
	);
};

// 2) lưới chấm mint rất mờ
const DotGrid: React.FC<{cam: Cam}> = ({cam}) => {
	const z = 1.8;
	const s = cam.zoom / z;
	const size = 6400;
	const gx = -size / 2 + 900;
	const gy = -size / 2;
	return (
		<svg
			width={size}
			height={size}
			style={{
				position: 'absolute',
				left: 0,
				top: 0,
				transformOrigin: '0 0',
				transform: `translate(${(C.x + (gx - cam.x) * s).toFixed(1)}px, ${(C.y + (gy - cam.y) * s).toFixed(1)}px) scale(${s.toFixed(4)})`,
			}}
		>
			<defs>
				<pattern id="dots" width={56} height={56} patternUnits="userSpaceOnUse">
					<circle cx={28} cy={28} r={2} fill={TONE(0.7, 0.3)} />
				</pattern>
			</defs>
			<rect width={size} height={size} fill="url(#dots)" />
		</svg>
	);
};

// 3) chip prompt trôi ở nhiều tầng sâu (thay icon Ai/Ps/Ae của ref)
const CHIPS = [
	{t: 'close-up', x: -330, y: -760, z: 1.45},
	{t: '35mm lens', x: 360, y: -640, z: 0.7},
	{t: 'soft key light', x: -380, y: 760, z: 0.78},
	{t: 'slow push-in', x: 320, y: 880, z: 1.5},
	{t: 'film grain', x: 1240, y: -720, z: 1.2},
	{t: 'not crying', x: 640, y: 760, z: 0.66},
	{t: '9:16', x: 1530, y: 820, z: 1.6},
	{t: 'take 3', x: 2080, y: -820, z: 0.74},
	{t: 'eyes wet', x: 2240, y: 700, z: 1.3},
];
const Chips: React.FC<{cam: Cam; f: number; near: boolean; opacity: number}> = ({cam, f, near, opacity}) => (
	<>
		{CHIPS.filter((c) => (c.z < 1) === near).map((c, i) => {
			const bob = Math.sin((f / 30) * 1.3 + i) * 10;
			return (
				<Group key={c.t} cam={cam} gx={c.x} gy={c.y + bob} z={c.z} opacity={opacity * (near ? 0.75 : 0.7)}>
					<div
						style={{
							position: 'absolute',
							left: C.x,
							top: C.y,
							transform: 'translate(-50%, -50%)',
							padding: '14px 26px',
							borderRadius: 999,
							background: TONE(0.45, 0.22),
							border: `1px solid ${TONE(0.75, 0.3)}`,
							fontFamily: MONO,
							fontSize: 30,
							color: 'rgba(214,240,236,0.85)',
							whiteSpace: 'pre',
						}}
					>
						<span style={{color: MINT}}>›</span> {c.t}
					</div>
				</Group>
			);
		})}
	</>
);

// 4) bụi sáng bokeh tiền cảnh
const Dust: React.FC<{cam: Cam; f: number; opacity: number}> = ({cam, f, opacity}) => (
	<>
		{Array.from({length: 34}, (_, i) => {
			const z = span(i, 3, 0.42, 0.95);
			const s = cam.zoom / z;
			const x = span(i, 1, -900, 2700);
			const y = span(i, 2, -1300, 1300) - f * span(i, 6, 1.1, 2.0);
			const r = span(i, 4, 3, 9);
			// màu bụi rải dọc nửa sáng của hành trình brand (cyan → mint), xen vài hạt trắng
			const tint = seedPick(i) ? TONE(span(i, 8, 0.72, 1)) : '#E8FFF8';
			return (
				<div
					key={i}
					style={{
						position: 'absolute',
						left: C.x + (x - cam.x) * s,
						top: C.y + (y - cam.y) * s,
						width: r * s,
						height: r * s,
						borderRadius: '50%',
						background: tint,
						opacity: opacity * span(i, 5, 0.25, 0.6),
						filter: `blur(${Math.min(MAX_BLUR, (1 - z) * 14 + 1).toFixed(1)}px)`,
					}}
				/>
			);
		})}
	</>
);
const seedPick = (i: number) => span(i, 7, 0, 1) < 0.45;

/* ── cảnh ──────────────────────────────────────────────────────────────── */
export const MotChu: React.FC<MotChuProps> = (props) => {
	const f = useCurrentFrame();
	const total = Math.round((props.giay ?? 10) * CANVAS.fps);
	const clips = props.clips ?? {};
	const cam = camera(f, total);

	assertFits('MotChu', ['Prompt ghi: không khóc.', 'Đổi đúng một dòng.'], faceOf(700), 64);
	assertFits('MotChu', ['Hiểu lỗi thì khỏi bấm lại.'], faceOf(700), 68);
	assertFits('MotChu', ['Kết quả?'], faceOf(700), 104);

	const tk = T.takes;
	const monoGrey = 'rgba(214,232,235,0.72)';
	const oldLine = 'not crying';
	const newLine = 'eyes wet, jaw clenched, holding it in';
	const oldW = oldLine.length * MONO_ADV * MONO_SIZE;

	// chữ nền theo từng đoạn
	const ghostA = 1 - progress(f, T.s4 - 6, 6, ENTER);
	const ghostB = progress(f, T.s4 - 6, 6, ENTER) * (1 - progress(f, T.logo, 10, ENTER));
	const ghostC = progress(f, T.logo, 10, ENTER);
	// nền lắng xuống ở beat chính (đổi dòng prompt, end card) để chỉ 1 thứ gọi mắt
	const duck = 1 - 0.65 * Math.max(progress(f, T.b3, 8, ENTER) * (1 - progress(f, T.iris[0], 6, ENTER)), progress(f, T.logo, 12, ENTER));
	const bgOn = 1 - progress(f, T.iris[1] - 4, 4, ENTER) + progress(f, T.shrink[0], 8, ENTER); // nền ẩn khi footage full

	/* shot 1 */
	const b1Out = T.s2;
	const b1Push = run(f, 0, b1Out, LAND, 1.0, 1.05);

	/* shot 2: take trên ray */
	const takeIdx = f < tk[1] ? 0 : f < tk[2] ? 1 : 2;
	const kqUp = progress(f, T.ketQuaUp, 12, GLIDE);
	const takeAppear = (i: number) => (i === 0 ? progress(f, tk[0], 12, LAND) : 1);
	const lastRecede = progress(f, tk[3] - 2, 14, GLIDE);

	/* shot 3 */
	const strikeP = progress(f, T.strike[0], T.strike[1] - T.strike[0], WRITE);
	const oldOp = run(f, T.strike[1], 8, ENTER, 1, 0.3);
	const caretPt = groupPoint(cam, 2 * RAIL, 0, 1, monoLeft(newLine) + newLine.length * MONO_ADV * MONO_SIZE + 6, 975 + MONO_SIZE * 0.65);
	const orbR = run(f, T.orb, 5, ENTER, 0, 16);
	const irisP = progress(f, T.iris[0], T.iris[1] - T.iris[0], IN_OUT);
	const irisR = 16 + irisP * 2300;
	const b3Vis = 1 - progress(f, T.iris[0] + 4, 8, ENTER);

	/* shot 4–5: bản đúng */
	const sh = progress(f, T.shrink[0], T.shrink[1] - T.shrink[0], GLIDE);
	const rc = progress(f, T.recede[0], T.recede[1] - T.recede[0], GLIDE);
	const dRect = mixRect(FULL, CARD, sh);
	const dPush = run(f, T.iris[0], T.recede[1] - T.iris[0], LAND, 1.0, 1.12);

	/* shot 6: end card (logo tiến từ xa) */
	const lg = enter(f, T.logo, 'far', 20);
	const am = enter(f, T.aimm, 'up', 14);
	const nh = enter(f, T.nhan, 'up', 14);
	const LOGO_W = 420;

	return (
		<AbsoluteFill style={{backgroundColor: '#022A32', overflow: 'hidden'}}>
			{/* quầng sáng nền "thở" bằng màu, không dời vị trí: 2 lớp chu kỳ số nguyên tố 7s và 5s để không trùng nhịp */}
			<AbsoluteFill
				style={{
					background: `radial-gradient(ellipse 70% 50% at 50% 46%, ${TONE(0.2 + 0.07 * (0.5 + 0.5 * Math.sin((2 * Math.PI * f) / (7 * CANVAS.fps))), 0.6)} 0%, ${TONE(0, 0)} 70%)`,
				}}
			/>
			<AbsoluteFill
				style={{
					background: `radial-gradient(ellipse 55% 35% at 30% 78%, ${TONE(0.34, 0.1 + 0.08 * (0.5 + 0.5 * Math.sin((2 * Math.PI * f) / (5 * CANVAS.fps) + 1.3)))} 0%, ${TONE(0, 0)} 70%)`,
				}}
			/>

			{/* nền xa */}
			<div style={{opacity: Math.min(1, bgOn)}}>
				<GhostRows cam={cam} f={f} text="not crying" opacity={ghostA * duck} />
				<GhostRows cam={cam} f={f} text="holding it in" opacity={ghostB * duck} />
				<GhostRows cam={cam} f={f} text="AI MEDIA MASTERY" opacity={ghostC * duck} />
				<DotGrid cam={cam} />
				<Chips cam={cam} f={f} near={false} opacity={1} />
			</div>

			{/* ── shot 1: bản hỏng ── */}
			{f < T.s2 && (
				<Group cam={cam} gx={0} gy={0} z={1} blurAdd={14 * progress(f, T.s2 - 6, 6, EXPO_IN)}>
					<Card rect={CARD}>
						<Media k="hong1" clip={clips.hong1} from={0} dur={T.s2} push={b1Push} />
					</Card>
					<Words text="Prompt ghi: không khóc." at={T.b1Words} step={F(90)} size={64} y={380} f={f} from="near" />
					<Typed text={oldLine} y={470} f={f} from={T.b1Type[0]} to={T.b1Type[1]} caretUntil={T.s2} color={monoGrey} />
				</Group>
			)}

			{/* ── shot 2: Kết quả? + 3 take trên ray ngang ── */}
			{f >= T.s2 && f < T.b3 + 16 &&
				[0, 1, 2].map((i) => {
					const key = (['take2', 'take3', 'take4'] as const)[i];
					if (f < tk[0]) return null;
					const ap = takeAppear(i);
					const z = i === 2 ? 1 + 1.4 * lastRecede : 1 + 0.8 * (1 - ap);
					const vis = (i === 2 ? 1 - lastRecede : 1) * Math.min(1, ap * 2);
					return (
						<Group key={key} cam={cam} gx={i * RAIL} gy={0} z={z} opacity={vis}>
							<Card rect={CARD}>
								<Media k={key} clip={clips[key]} from={tk[i] - 8} dur={tk[i + 1] - tk[i] + 24} push={1 + 0.05 * progress(f, tk[i], 15, LAND)} />
							</Card>
						</Group>
					);
				})}
			{f >= T.s2 && f < tk[3] && (
				<div style={{position: 'absolute', inset: 0, opacity: leave(f, tk[3] - 4, 6)}}>
					<div style={{position: 'absolute', inset: 0, transform: `translateY(${(-510 * kqUp).toFixed(2)}px) scale(${(1 - 0.385 * kqUp).toFixed(4)})`, transformOrigin: '50% 960px'}}>
						<Words text="Kết quả?" at={T.s2 + 2} step={F(110)} size={104} y={960} f={f} from="far" />
					</div>
					{f >= tk[0] &&
						[0, 1, 2].map((i) => {
							const on = takeIdx >= i;
							return (
								<div
									key={i}
									style={{
										position: 'absolute',
										left: W / 2 - 34 + i * 34 - 6,
										top: CARD.y + CARD.h + 52,
										width: 12,
										height: 12,
										borderRadius: 6,
										background: on ? MINT : 'rgba(255,255,255,0.22)',
										boxShadow: on ? `0 0 14px ${MINT}` : 'none',
										opacity: progress(f, tk[0], 8, ENTER),
									}}
								/>
							);
						})}
				</div>
			)}

			{/* ── shot 3: đổi đúng một dòng (cuối ray) ── */}
			{f >= T.b3 && f < T.iris[1] && (
				<Group cam={cam} gx={2 * RAIL} gy={0} z={1} opacity={b3Vis}>
					<Words text="Đổi đúng một dòng." at={T.b3} step={F(80)} size={64} y={790} f={f} from="near" />
					<div style={{opacity: enter(f, T.b3Old, 'up', 10).o}}>
						<Typed text={oldLine} y={900} f={f} from={T.b3Old} to={T.b3Old} caretUntil={0} color={monoGrey} opacity={oldOp} />
						<div
							style={{
								position: 'absolute',
								left: (W - oldW) / 2 - 8,
								top: 900 + MONO_SIZE * 0.66,
								width: (oldW + 16) * strikeP,
								height: 3,
								borderRadius: 2,
								background: MINT,
								boxShadow: `0 0 12px ${MINT}`,
							}}
						/>
					</div>
					<Typed text={newLine} y={975} f={f} from={T.newType[0]} to={T.newType[1]} caretUntil={T.orb} color="#FFFFFF" />
				</Group>
			)}

			{/* ── shot 4: con trỏ → đốm sáng → iris mở bản đúng full màn ── */}
			{f >= T.orb && f < T.iris[0] + 2 && (
				<div
					style={{
						position: 'absolute',
						left: caretPt.x - orbR,
						top: caretPt.y - orbR,
						width: orbR * 2,
						height: orbR * 2,
						borderRadius: '50%',
						background: 'radial-gradient(circle, #FFFFFF 0%, #B8FFE6 45%, rgba(0,247,169,0.0) 100%)',
						boxShadow: `0 0 40px ${MINT}, 0 0 90px rgba(0,247,169,0.5)`,
					}}
				/>
			)}
			{f >= T.iris[0] && f < T.recede[1] && (
				<div
					style={{
						position: 'absolute',
						inset: 0,
						clipPath: f < T.iris[1] ? `circle(${irisR.toFixed(1)}px at ${caretPt.x.toFixed(1)}px ${caretPt.y.toFixed(1)}px)` : undefined,
						opacity: 1 - rc,
						transform: `translateY(${(-120 * rc).toFixed(1)}px) scale(${(1 - 0.42 * rc).toFixed(4)})`,
						transformOrigin: '50% 1105px',
						filter: rc > 0.01 ? `blur(${(10 * rc).toFixed(2)}px)` : undefined,
					}}
				>
					<Card rect={dRect}>
						<Media k="dung" clip={clips.dung} from={T.iris[0]} dur={T.recede[1] - T.iris[0]} push={dPush} />
					</Card>
				</div>
			)}
			{/* viền sáng của iris */}
			{f >= T.iris[0] && f < T.iris[1] && (
				<div
					style={{
						position: 'absolute',
						left: caretPt.x - irisR,
						top: caretPt.y - irisR,
						width: irisR * 2,
						height: irisR * 2,
						borderRadius: '50%',
						border: `2px solid rgba(184,255,230,${(0.9 * (1 - irisP)).toFixed(3)})`,
						boxShadow: `0 0 30px rgba(0,247,169,${(0.6 * (1 - irisP)).toFixed(3)})`,
					}}
				/>
			)}

			{/* ── shot 5: hiểu lỗi ── */}
			{f >= T.hieu && f < T.hieuOut + 12 && (
				<Group cam={cam} gx={0} gy={0} z={1}>
					<Words text="Hiểu lỗi thì khỏi bấm lại." at={T.hieu} step={F(80)} size={68} y={960} f={f} from="near" mint={['lỗi']} flyOut={T.hieuOut} />
				</Group>
			)}

			{/* ── shot 6: end card ── */}
			{f >= T.logo && (
				<Group cam={cam} gx={0} gy={0} z={1}>
					<Img
						src={staticFile('brand/magentx-logo.png')}
						style={{
							position: 'absolute',
							left: (W - LOGO_W) / 2,
							top: 860 - (LOGO_W * 350) / 1450 / 2,
							width: LOGO_W,
							opacity: lg.o,
							transformOrigin: '50% 50%',
							transform: `scale(${lg.s.toFixed(4)})`,
							filter: `blur(${lg.blur.toFixed(2)}px) drop-shadow(0 0 18px rgba(0,247,169,0.2))`,
						}}
					/>
					{[
						{t: 'AI MEDIA MASTERY', e: am, top: 975, size: 26, weight: 700, ls: '0.34em', c: 'rgba(255,255,255,0.88)'},
						{t: 'Nhắn tụi mình', e: nh, top: 1030, size: 40, weight: 500, ls: '-0.01em', c: '#FFFFFF'},
					].map((r) => (
						<div
							key={r.t}
							style={{
								position: 'absolute',
								left: 0,
								width: W,
								top: r.top,
								textAlign: 'center',
								fontFamily: SANS,
								fontWeight: r.weight,
								fontSize: r.size,
								letterSpacing: r.ls,
								color: r.c,
								textShadow: SOFT,
								opacity: r.e.o,
								filter: `blur(${r.e.blur.toFixed(2)}px)`,
								transform: `translateY(${r.e.y.toFixed(2)}px)`,
							}}
						>
							{r.t}
						</div>
					))}
				</Group>
			)}

			{/* tiền cảnh: chip gần + bụi sáng (ẩn khi footage full để hình tự nói) */}
			<div style={{opacity: Math.min(1, bgOn)}}>
				<Chips cam={cam} f={f} near={true} opacity={1} />
				<Dust cam={cam} f={f} opacity={1} />
			</div>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 70% at 50% 48%, rgba(0,0,0,0) 60%, rgba(0,10,13,0.5) 100%)'}} />
		</AbsoluteFill>
	);
};
