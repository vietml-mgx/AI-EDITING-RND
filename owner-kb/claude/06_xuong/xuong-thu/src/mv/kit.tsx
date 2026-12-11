// MV MagentX — bộ hiệu ứng dùng chung (DOM/SVG, deterministic theo frame).
// Màu: đen + mint (thay đỏ của ref) + giấy kem + teal đậm MagentX.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {seed} from '../motion/motion';

export const MV = {
	W: 1080,
	H: 1920,
	FPS: 30,
	BPM: 141.72,
	BEAT0: 0.105, // giây của phách đầu tiên
};
export const BEAT_S = 60 / MV.BPM;
/** frame của phách thứ n (có thể lẻ: n=0.5 là nửa phách) */
export const beatF = (n: number) => Math.round((MV.BEAT0 + n * BEAT_S) * MV.FPS);
/** chỉ số phách (thực) tại frame f */
export const beatAt = (f: number) => (f / MV.FPS - MV.BEAT0) / BEAT_S;

export const C = {
	black: '#050807',
	ink: '#0A0F0E',
	teal: '#022A32',
	tealD: '#011418',
	mint: '#00F7A9',
	mintD: '#00B57C',
	paper: '#EFEBE2',
	paper2: '#E2DCCF',
	white: '#F7F7F2',
	grey: '#8C928F',
};
export const ANTON = 'Anton, sans-serif';
export const SANS = '"Be Vietnam Pro", sans-serif';
export const MONO = '"JetBrains Mono", monospace';

/* ── bộ lọc SVG (khai báo 1 lần trong cảnh gốc) ──────────────────────── */
// duotone teal→mint · đen trắng tách ngưỡng · giấy vò · halftone
export const Filters: React.FC = () => (
	<svg width={0} height={0} style={{position: 'absolute'}}>
		<defs>
			<filter id="duo-mint" colorInterpolationFilters="sRGB">
				<feColorMatrix type="matrix" values="0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0 0 0 1 0" />
				<feComponentTransfer>
					<feFuncR type="table" tableValues="0.004 0.008 0" />
					<feFuncG type="table" tableValues="0.05 0.165 0.969" />
					<feFuncB type="table" tableValues="0.04 0.196 0.663" />
				</feComponentTransfer>
			</filter>
			<filter id="duo-mint-post" colorInterpolationFilters="sRGB">
				<feColorMatrix type="matrix" values="0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0 0 0 1 0" />
				<feComponentTransfer>
					<feFuncR type="discrete" tableValues="0.004 0.004 0 0" />
					<feFuncG type="discrete" tableValues="0.03 0.165 0.6 0.969" />
					<feFuncB type="discrete" tableValues="0.03 0.196 0.42 0.663" />
				</feComponentTransfer>
			</filter>
			<filter id="bw-hard" colorInterpolationFilters="sRGB">
				<feColorMatrix type="matrix" values="0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0 0 0 1 0" />
				<feComponentTransfer>
					<feFuncR type="table" tableValues="0 0 0.25 0.9 1 1" />
					<feFuncG type="table" tableValues="0 0 0.25 0.9 1 1" />
					<feFuncB type="table" tableValues="0 0 0.25 0.9 1 1" />
				</feComponentTransfer>
			</filter>
			<filter id="paper" x="0" y="0" width="100%" height="100%">
				<feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves={5} seed={7} result="n" />
				<feDiffuseLighting in="n" lightingColor="#ffffff" surfaceScale={3.2} result="l">
					<feDistantLight azimuth={225} elevation={48} />
				</feDiffuseLighting>
				<feColorMatrix in="l" type="matrix" values="0.94 0 0 0 0.02  0 0.92 0 0 0.02  0 0 0.88 0 0.02  0 0 0 1 0" />
			</filter>
		</defs>
	</svg>
);

/* ── ảnh ───────────────────────────────────────────────────────────────── */
export const Photo: React.FC<{
	src: string;
	filter?: 'duo' | 'duoPost' | 'bw' | 'none';
	fit?: 'cover' | 'contain';
	pos?: string;
	style?: React.CSSProperties;
}> = ({src, filter = 'none', fit = 'cover', pos = '50% 50%', style}) => (
	<Img
		src={staticFile(src)}
		style={{
			width: '100%',
			height: '100%',
			objectFit: fit,
			objectPosition: pos,
			filter: filter === 'duo' ? 'url(#duo-mint)' : filter === 'duoPost' ? 'url(#duo-mint-post)' : filter === 'bw' ? 'url(#bw-hard)' : undefined,
			...style,
		}}
	/>
);

/* ── lớp phủ ───────────────────────────────────────────────────────────── */
export const Scanlines: React.FC<{opacity?: number; gap?: number; color?: string}> = ({opacity = 0.35, gap = 4, color = '0,0,0'}) => (
	<div
		style={{
			position: 'absolute',
			inset: 0,
			pointerEvents: 'none',
			background: `repeating-linear-gradient(0deg, rgba(${color},${opacity}) 0 ${gap / 2}px, rgba(${color},0) ${gap / 2}px ${gap}px)`,
		}}
	/>
);

export const Grain: React.FC<{f: number; opacity?: number; id?: string}> = ({f, opacity = 0.18, id = 'g'}) => (
	<svg width={MV.W / 2} height={MV.H / 2} style={{position: 'absolute', left: 0, top: 0, transform: 'scale(2)', transformOrigin: '0 0', opacity, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
		<filter id={`grain-${id}`}>
			<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 997} stitchTiles="stitch" />
			<feColorMatrix type="saturate" values="0" />
		</filter>
		<rect width="100%" height="100%" filter={`url(#grain-${id})`} />
	</svg>
);

/** Nhiễu sóng TV (static) — các vạch ngang ngẫu nhiên theo frame */
export const Static: React.FC<{f: number; w: number; h: number; tint?: string; opacity?: number}> = ({f, w, h, tint = C.mint, opacity = 1}) => (
	<svg width={w} height={h} style={{position: 'absolute', inset: 0, opacity}}>
		<filter id={`st-${f}-${w}`}>
			<feTurbulence type="fractalNoise" baseFrequency="0.9 0.04" numOctaves={1} seed={(f * 7) % 991} />
			<feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 1.4 -0.2  0 0 0 1 -0.2  0 0 0 0 1" />
		</filter>
		<rect width={w} height={h} fill={C.tealD} />
		<rect width={w} height={h} filter={`url(#st-${f}-${w})`} opacity={0.85} />
		<rect width={w} height={h} fill={tint} opacity={0.08} />
	</svg>
);

/* ── mép xé ────────────────────────────────────────────────────────────── */
/** polygon mép xé ngang (clip-path) — phần giấy nằm DƯỚI đường xé ở độ cao yPct */
export const tornClip = (yPct: number, salt: number, amp = 2.2, n = 26, side: 'below' | 'above' = 'below') => {
	const pts: string[] = [];
	for (let i = 0; i <= n; i++) {
		const x = (i / n) * 100;
		const y = yPct + (seed(i, salt) - 0.5) * 2 * amp + (i % 2 ? amp * 0.6 : -amp * 0.4);
		pts.push(`${x.toFixed(2)}% ${y.toFixed(2)}%`);
	}
	return side === 'below' ? `polygon(${pts.join(',')}, 100% 100%, 0% 100%)` : `polygon(0% 0%, 100% 0%, ${pts.reverse().join(',')})`;
};

/** Giấy vò kem (texture thật bằng feDiffuseLighting) */
export const Paper: React.FC<{style?: React.CSSProperties; tone?: string}> = ({style, tone = C.paper}) => (
	<div style={{position: 'absolute', inset: 0, background: tone, overflow: 'hidden', ...style}}>
		<svg width="100%" height="100%" style={{position: 'absolute', inset: 0, mixBlendMode: 'multiply', opacity: 0.85}}>
			<rect width="100%" height="100%" filter="url(#paper)" />
		</svg>
	</div>
);

/* ── TV CRT ────────────────────────────────────────────────────────────── */
export const CRT: React.FC<{w: number; h: number; on?: number; children?: React.ReactNode; f: number; knob?: boolean}> = ({w, h, on = 1, children, f, knob = true}) => {
	const bez = Math.round(w * 0.07);
	const sw = w - bez * 2 - (knob ? w * 0.16 : 0);
	const sh = h - bez * 2;
	const flick = 0.92 + 0.08 * seed(f % 97, 3);
	return (
		<div style={{position: 'relative', width: w, height: h, borderRadius: w * 0.06, background: 'linear-gradient(160deg, #2A2E2D 0%, #121514 60%, #0A0C0B 100%)', boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.08), 0 20px 40px rgba(0,0,0,0.6)'}}>
			<div style={{position: 'absolute', left: bez, top: bez, width: sw, height: sh, borderRadius: `${w * 0.06}px / ${h * 0.08}px`, overflow: 'hidden', background: '#000', boxShadow: 'inset 0 0 0 3px #000'}}>
				<div style={{position: 'absolute', inset: 0, opacity: on * flick}}>{children}</div>
				<Scanlines opacity={0.4} gap={4} />
				<div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 75% 70% at 50% 45%, rgba(255,255,255,0.07) 0%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.6) 100%)'}} />
				<div style={{position: 'absolute', left: '8%', top: '6%', width: '40%', height: '22%', borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0) 70%)'}} />
			</div>
			{knob && (
				<div style={{position: 'absolute', right: bez * 0.8, top: bez, width: w * 0.12, height: sh}}>
					{[0, 1].map((i) => (
						<div key={i} style={{width: w * 0.08, height: w * 0.08, borderRadius: '50%', margin: `${h * 0.06}px auto 0`, background: 'radial-gradient(circle at 35% 30%, #4A4F4D, #151817)', boxShadow: '0 2px 4px rgba(0,0,0,0.6)'}} />
					))}
					<div style={{position: 'absolute', bottom: h * 0.05, left: '15%', width: '70%', height: h * 0.18, background: 'repeating-linear-gradient(0deg, #0A0C0B 0 3px, #2A2E2D 3px 6px)', borderRadius: 4}} />
				</div>
			)}
		</div>
	);
};

/* ── HUD tracking ──────────────────────────────────────────────────────── */
export const HudBox: React.FC<{x: number; y: number; w: number; h: number; label?: string; color?: string; o?: number; corner?: boolean}> = ({x, y, w, h, label, color = C.white, o = 1, corner = false}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
		{corner ? (
			<>
				{[
					{l: 0, t: 0, bl: 1, bt: 1},
					{r: 0, t: 0, br: 1, bt: 1},
					{l: 0, b: 0, bl: 1, bb: 1},
					{r: 0, b: 0, br: 1, bb: 1},
				].map((c, i) => (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: c.l,
							right: c.r,
							top: c.t,
							bottom: c.b,
							width: Math.min(28, w * 0.25),
							height: Math.min(28, h * 0.25),
							borderLeft: c.bl ? `3px solid ${color}` : undefined,
							borderRight: c.br ? `3px solid ${color}` : undefined,
							borderTop: c.bt ? `3px solid ${color}` : undefined,
							borderBottom: c.bb ? `3px solid ${color}` : undefined,
						}}
					/>
				))}
			</>
		) : (
			<div style={{position: 'absolute', inset: 0, border: `2px solid ${color}`}} />
		)}
		{label && (
			<div style={{position: 'absolute', left: 0, top: -26, fontFamily: MONO, fontSize: 17, letterSpacing: '0.06em', color, whiteSpace: 'pre'}}>{label}</div>
		)}
	</div>
);
export const XMark: React.FC<{x: number; y: number; s?: number; color?: string; o?: number}> = ({x, y, s = 16, color = C.mint, o = 1}) => (
	<svg width={s} height={s} style={{position: 'absolute', left: x - s / 2, top: y - s / 2, opacity: o, overflow: 'visible'}}>
		<path d={`M0 0 L${s} ${s} M${s} 0 L0 ${s}`} stroke={color} strokeWidth={3} strokeLinecap="round" />
	</svg>
);
