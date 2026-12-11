import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {seed, span} from '../motion/motion';

// DEMO hệ diễn xuất nhân vật (học từ ClaudeAnimationBase, MIT — KHÔNG dùng lại mascot Clawd).
// Nhân vật "bot" trung tính chỉ để minh hoạ kỹ thuật (mascot MagentX thật cần Việt quyết).
// Kỹ thuật: pose = hàm thuần của t · squash giữ thể tích quanh điểm chân · đổi cảm xúc CÓ DIỄN (squint 0.1 s trước,
// đổi mặt dưới squint, blend backOut(1.9) 0.4 s + "take") · chớp mắt chu kỳ ~3.7 s · jump (ngồi → bay → đáp squash rung tắt)
// · mắt dẫn trước thân · reads: hành động nhanh, ý nghĩa giữ lâu · không chữ khi nhân vật diễn (chữ chỉ ở card cuối).
export const BOT_FRAMES = 300;
const FPS = 30;
const MINT = '#00F7A9';
const TEAL = '#022A32';
const INK = '#0A3F49';
const WHITE = '#F2FBFA';

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const smooth = (x: number) => x * x * (3 - 2 * x);
const easeOut = (x: number) => 1 - (1 - x) ** 3;
const backOut = (x: number, s = 1.9) => 1 + (s + 1) * (x - 1) ** 3 + s * (x - 1) ** 2;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

type Emo = 'neutral' | 'surprised' | 'thinking' | 'idea' | 'proud';
type Pose = {dy: number; sq: number; rot: number; aL: number; aR: number; lookX: number; lookY: number; eyes: 'normal' | 'wide' | 'closed'; glow: number; emote: '' | '!' | '...' | 'bulb' | 'spark'};
const EMO: Record<Emo, {take: number; base: (t: number) => Pose}> = {
	neutral: {take: 0.3, base: (t) => ({dy: -0.25 * Math.abs(Math.sin(t * Math.PI * 1.6)), sq: 0, rot: 0, aL: -0.6, aR: -0.6, lookX: 0, lookY: 0, eyes: 'normal', glow: 0.4, emote: ''})},
	surprised: {take: 1.3, base: () => ({dy: -0.6, sq: -0.06, rot: 0, aL: 0.9, aR: 0.9, lookX: 0, lookY: -0.2, eyes: 'wide', glow: 0.6, emote: '!'})},
	thinking: {take: 0.4, base: (t) => ({dy: 0, sq: 0, rot: 0.06, aL: -0.7, aR: 0.9, lookX: 0.6 * Math.sign(Math.sin(t * 2.4)) || 0.6, lookY: -0.6, eyes: 'normal', glow: 0.35, emote: '...'})},
	idea: {take: 1.1, base: (t) => ({dy: -Math.abs(Math.sin(t * Math.PI * 2)) * 0.8, sq: 0, rot: 0, aL: -0.4, aR: 1.5, lookX: 0, lookY: -0.3, eyes: 'wide', glow: 1, emote: 'bulb'})},
	proud: {take: 0.6, base: () => ({dy: -0.2, sq: -0.1, rot: 0, aL: -1.1, aR: -1.1, lookX: 0, lookY: 0, eyes: 'closed', glow: 0.9, emote: 'spark'})},
};
// lịch cảm xúc (giây)
const KEYS: [number, Emo][] = [
	[0, 'neutral'],
	[1.55, 'surprised'],
	[2.4, 'thinking'],
	[3.4, 'idea'],
	[6.4, 'proud'],
];
const mixPose = (a: Pose, b: Pose, k: number): Pose => ({
	dy: lerp(a.dy, b.dy, k),
	sq: lerp(a.sq, b.sq, k),
	rot: lerp(a.rot, b.rot, k),
	aL: lerp(a.aL, b.aL, k),
	aR: lerp(a.aR, b.aR, k),
	lookX: lerp(a.lookX, b.lookX, k),
	lookY: lerp(a.lookY, b.lookY, k),
	eyes: k < 0.5 ? a.eyes : b.eyes,
	glow: lerp(a.glow, b.glow, clamp(k)),
	emote: b.emote,
});
const emotions = (t: number) => {
	let i = 0;
	KEYS.forEach(([k], j) => {
		if (t >= k - 0.1) i = j;
	});
	const [t0, name] = KEYS[i];
	const prev = i > 0 ? KEYS[i - 1][1] : name;
	const cur = EMO[name].base(t);
	if (i === 0) return {pose: cur, squint: 0, emoteAge: t};
	const blend = backOut(seg(t, t0, t0 + 0.4));
	const pose = mixPose(EMO[prev].base(t), cur, blend);
	// take: 0.1 s nén trước key, sau đó nảy tắt dần
	const amt = EMO[name].take;
	const a = t - t0;
	pose.sq += a < 0 ? 0.12 * amt * seg(t, t0 - 0.1, t0) : -0.26 * amt * Math.exp(-6 * a) * Math.cos(16 * a);
	pose.dy += a < 0 ? 0 : -1.2 * amt * Math.exp(-7 * a) * Math.max(0, Math.cos(9 * a));
	const squint = a < 0 ? seg(t, t0 - 0.1, t0) : 1 - seg(t, t0, t0 + 0.14);
	if (a < 0) pose.emote = '';
	return {pose, squint, emoteAge: Math.max(0, a)};
};
// jump(t0, t1, h): ngồi 0.12 s → bay dy = −h·4k(1−k) → đáp squash rung tắt
const jump = (t: number, t0: number, t1: number, h: number) => {
	if (t < t0 - 0.12 || t > t1 + 0.6) return {dy: 0, sq: 0};
	if (t < t0) return {dy: 0, sq: 0.18 * seg(t, t0 - 0.12, t0)};
	if (t < t1) {
		const k = (t - t0) / (t1 - t0);
		return {dy: -h * 4 * k * (1 - k), sq: -0.16 * Math.abs(1 - 2 * k)};
	}
	const a = t - t1;
	return {dy: 0, sq: 0.22 * Math.exp(-8 * a) * Math.cos(20 * a)};
};

const Bot: React.FC<{x: number; y: number; u: number; t: number}> = ({x, y, u, t}) => {
	const {pose, squint, emoteAge} = emotions(t);
	const j = jump(t, 4.05, 4.55, 3);
	const dy = pose.dy + j.dy;
	const sq = pose.sq + j.sq;
	const nearKey = KEYS.some(([k]) => Math.abs(t - k) < 0.5);
	const blink = (t * 0.9 + 1.7) % 3.3 < 0.12 && pose.eyes !== 'closed' && !nearKey;
	const eyeH = pose.eyes === 'wide' ? 2.2 : 1.7;
	const eyeScaleY = blink ? 0.08 : pose.eyes === 'closed' ? 0.12 : 1 - 0.85 * squint;
	const arm = (side: -1 | 1, ang: number) => (
		<rect x={-0.45 * u} y={-2.6 * u} width={0.9 * u} height={2.6 * u} rx={0.45 * u} fill={WHITE} transform={`translate(${side * 5.1 * u} ${-4.6 * u}) rotate(${side * (180 - (ang * 180) / Math.PI * 0.55) + (side < 0 ? 0 : 0)})`} />
	);
	const ea = seg(emoteAge, 0.06, 0.32);
	return (
		<g transform={`translate(${x} ${y + dy * u}) rotate(${pose.rot * 57.3}) scale(${1 + sq * 0.6} ${1 - sq})`}>
			<ellipse cx={0} cy={0.3 * u} rx={4.6 * u * (1 - Math.min(0.5, -dy * 0.08))} ry={0.6 * u} fill="rgba(0,0,0,.35)" transform={`translate(0 ${-dy * u})`} />
			{/* chân */}
			<rect x={-2.6 * u} y={-1.6 * u} width={1.4 * u} height={1.8 * u} rx={0.6 * u} fill={WHITE} />
			<rect x={1.2 * u} y={-1.6 * u} width={1.4 * u} height={1.8 * u} rx={0.6 * u} fill={WHITE} />
			{arm(-1, pose.aL)}
			{arm(1, pose.aR)}
			{/* thân */}
			<rect x={-5 * u} y={-9.4 * u} width={10 * u} height={8 * u} rx={2.4 * u} fill={INK} stroke={MINT} strokeWidth={0.32 * u} style={{filter: `drop-shadow(0 0 ${(6 + 22 * pose.glow).toFixed(0)}px rgba(0,247,169,${(0.25 + 0.5 * pose.glow).toFixed(2)}))`}} />
			{/* ăng-ten */}
			<line x1={0} y1={-9.4 * u} x2={0} y2={-11 * u} stroke={WHITE} strokeWidth={0.3 * u} />
			<circle cx={0} cy={-11.3 * u} r={0.55 * u} fill={MINT} />
			{/* mắt: dẫn trước thân */}
			<g transform={`translate(${pose.lookX * 0.9 * u} ${-5.6 * u + pose.lookY * 0.6 * u})`}>
				{[-1.7, 1.7].map((ex) => (
					<rect key={ex} x={ex * u - 0.45 * u} y={(-eyeH / 2) * u} width={0.9 * u} height={eyeH * u} rx={0.45 * u} fill={WHITE} transform={`translate(0 ${(eyeH / 2) * u * (1 - eyeScaleY)}) scale(1 ${eyeScaleY})`} />
				))}
			</g>
			{/* emote */}
			{pose.emote === '!' && <text x={5.6 * u} y={-10 * u} fontFamily="Anton, sans-serif" fontSize={3.6 * u} fill={MINT} opacity={ea * (1 - seg(emoteAge, 1.2, 1.6))} transform={`scale(${backOut(ea)})`} style={{transformOrigin: `${5.6 * u}px ${-10 * u}px`}}>!</text>}
			{pose.emote === '...' && [0, 1, 2].map((k) => <circle key={k} cx={(4.8 + k * 1.1) * u} cy={-10.6 * u} r={0.36 * u} fill={WHITE} opacity={((Math.floor(t * 4) % 3) >= k ? 1 : 0.25) * ea} />)}
			{pose.emote === 'bulb' && (
				<g transform={`translate(${5.8 * u} ${-11.5 * u}) scale(${backOut(ea)})`}>
					<circle r={1.3 * u} fill={MINT} style={{filter: 'drop-shadow(0 0 14px rgba(0,247,169,.9))'}} />
					<rect x={-0.5 * u} y={1.1 * u} width={u} height={0.7 * u} rx={0.2 * u} fill={WHITE} />
				</g>
			)}
			{pose.emote === 'spark' &&
				[0, 1, 2, 3].map((k) => {
					const a = (k / 4) * Math.PI * 2 + 0.4;
					const r = (5.8 + 1.2 * ea) * u;
					const s = (0.5 + 0.5 * Math.sin(t * 6 + k)) * ea;
					return <path key={k} d="M0 -1 L0.25 -0.25 L1 0 L0.25 0.25 L0 1 L-0.25 0.25 L-1 0 L-0.25 -0.25 Z" fill={MINT} transform={`translate(${Math.cos(a) * r} ${-5.4 * u + Math.sin(a) * r}) scale(${0.9 * u * s})`} />;
				})}
		</g>
	);
};

// 6 thẻ việc: rơi lộn xộn (lệch pha, nảy) → bay vào cột gọn có dấu ✓ (stagger tăng tốc 8→6→4→3 f)
const N = 6;
// rải thành vòng quanh bot (tâm 540, 1000), tránh che người: góc đều + lệch seed, bán kính 360–430
const CARDS = Array.from({length: N}, (_, i) => {
	const a = (i / N) * Math.PI * 2 + span(i, 2, -0.25, 0.25) - Math.PI / 2;
	const r = span(i, 4, 380, 440);
	return {x: 540 + Math.cos(a) * r * 1.05, y: 960 + Math.sin(a) * r * 0.95, r: span(i, 7, -28, 28), drop: Math.round(span(i, 9, 0, 22))};
});
const COL_START = [0, 8, 14, 18, 21, 24].map((d) => 138 + d);
const Card: React.FC<{i: number; f: number}> = ({i, f}) => {
	const c = CARDS[i];
	const df = f - (15 + c.drop);
	if (df < 0) return null;
	// rơi: y từ −200 tới c.y, nảy spring
	const fall = 1 - Math.exp(-df / 3) * Math.cos(df / 2.2);
	let x = c.x;
	let y = lerp(-200, c.y, Math.min(1.08, fall));
	let rot = c.r * fall;
	const cf = f - COL_START[i];
	let done = 0;
	if (cf >= 0) {
		const k = easeOut(seg(cf, 0, 10));
		x = lerp(c.x, 880, k);
		y = lerp(c.y, 520 + i * 150, k);
		rot = lerp(c.r, 0, k);
		done = seg(cf, 10, 14);
	}
	return (
		<g transform={`translate(${x} ${y}) rotate(${rot})`}>
			<rect x={-110} y={-56} width={220} height={112} rx={18} fill={WHITE} opacity={0.95} />
			<rect x={-84} y={-24} width={46} height={46} rx={10} fill={seed(i, 4) < 0.5 ? '#B9C9CB' : '#D7E2E3'} />
			<rect x={-26} y={-20} width={100} height={12} rx={6} fill="#B9C9CB" />
			<rect x={-26} y={4} width={70} height={12} rx={6} fill="#D7E2E3" />
			{done > 0 && (
				<g transform={`translate(86 -40) scale(${backOut(done)})`}>
					<circle r={22} fill={MINT} />
					<path d="M-10 0 L-3 8 L11 -8" stroke={TEAL} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
				</g>
			)}
		</g>
	);
};

export const BotDonViec: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / FPS;
	const u = 46;
	const botX = f < 138 ? 540 : lerp(540, 380, easeOut(seg(f, 138, 160)));
	const iris = f < 15 ? easeOut(seg(f, 0, 15)) : f > 258 ? 1 - easeOut(seg(f, 258, 272)) : 1;
	const card = easeOut(seg(f, 270, 282));
	return (
		<AbsoluteFill style={{background: TEAL}}>
			<svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
				<defs>
					<clipPath id="iris">
						<circle cx={botX} cy={1060} r={Math.max(1, iris * 1400)} />
					</clipPath>
				</defs>
				<g clipPath="url(#iris)">
					<rect width={1080} height={1920} fill={TEAL} />
					<ellipse cx={540} cy={1240} rx={700} ry={90} fill="rgba(0,0,0,.18)" />
					{Array.from({length: N}, (_, i) => (
						<Card key={i} i={i} f={f} />
					))}
					<Bot x={botX} y={1240} u={u} t={t} />
				</g>
			</svg>
			{f >= 270 && (
				<div style={{position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', opacity: card, transform: `translateY(${((1 - card) * 16).toFixed(1)}px)`}}>
					<div style={{fontFamily: '"Be Vietnam Pro", sans-serif', fontWeight: 800, fontSize: 84, letterSpacing: '-0.03em', color: WHITE, textShadow: '0 0 14px rgba(255,255,255,.3)'}}>AI agent</div>
					<div style={{fontFamily: '"Be Vietnam Pro", sans-serif', fontWeight: 800, fontSize: 84, letterSpacing: '-0.03em', color: MINT, textShadow: '0 0 28px rgba(0,247,169,.5)'}}>dọn việc giúp bạn</div>
				</div>
			)}
		</AbsoluteFill>
	);
};
