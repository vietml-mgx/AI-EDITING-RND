// "KHÔNG COPY ĐƯỢC BẠN" · bộ dùng chung (ref 068 EarnEdits "They can't copy you")
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {LAND, type Ease} from '../../motion/easing';

export const W = 1080;
export const H = 1920;
export const BAR = 73.47; // 1 ô nhịp (98 BPM) tính bằng frame
export const B = (k: number) => Math.round(k * BAR);
export const FONT = '"Be Vietnam Pro", sans-serif';
export const ANTON = 'Anton, sans-serif';
export const MONO = '"JetBrains Mono", monospace';
export const SERIF = 'Fraunces, serif';
export const MINT = '#00F7A9';
export const TEAL = '#022A32';

export const c01 = (x: number) => Math.min(1, Math.max(0, x));
export const P = (f: number, a: number, b: number, ease: Ease = LAND) => ease(c01((f - a) / (b - a)));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** dao động chậm: chu kỳ per giây, pha 0..1 */
export const flo = (f: number, per: number, ph = 0) => Math.sin((f / 30 / per + ph) * Math.PI * 2);
export const typed = (text: string, f: number, start: number, cps = 22) => text.slice(0, Math.max(0, Math.floor(((f - start) * cps) / 30)));
export const rnd = (i: number, k = 1) => {
	const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
	return x - Math.floor(x);
};
export const IN3: Ease = (t) => t * t * t;

/** Camera 2.5D: nhìn vào điểm (x,y) tính từ tâm khung, zoom s, xoay 3 trục. Con đặt trong hộp 1080×1920. */
export const Cam: React.FC<{
	x?: number;
	y?: number;
	s?: number;
	rx?: number;
	ry?: number;
	rz?: number;
	persp?: number;
	blur?: number;
	children: React.ReactNode;
	style?: React.CSSProperties;
}> = ({x = 0, y = 0, s = 1, rx = 0, ry = 0, rz = 0, persp = 1700, blur = 0, children, style}) => (
	<AbsoluteFill style={{perspective: persp, filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined, ...style}}>
		<div
			style={{
				position: 'absolute',
				left: 0,
				top: 0,
				width: W,
				height: H,
				transformStyle: 'preserve-3d',
				transformOrigin: '50% 50%',
				transform: `scale(${s.toFixed(4)}) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) translate(${(-x).toFixed(1)}px, ${(-y).toFixed(1)}px)`,
			}}
		>
			{children}
		</div>
	</AbsoluteFill>
);

/** hạt film: nửa độ phân giải, đổi seed mỗi frame */
export const Grain: React.FC<{o?: number}> = ({o = 0.07}) => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'overlay', opacity: o}}>
			<svg width={W / 2} height={H / 2} style={{transform: 'scale(2)', transformOrigin: '0 0'}}>
				<filter id="kc-grain">
					<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 97} />
					<feColorMatrix type="saturate" values="0" />
				</filter>
				<rect width="100%" height="100%" filter="url(#kc-grain)" />
			</svg>
		</AbsoluteFill>
	);
};

export const Vig: React.FC<{c?: string; o?: number}> = ({c = '0,0,0', o = 0.5}) => (
	<AbsoluteFill style={{pointerEvents: 'none', background: `radial-gradient(ellipse at 50% 50%, rgba(${c},0) 45%, rgba(${c},${o}) 100%)`}} />
);

/** chữ gõ kèm con trỏ */
export const Caret: React.FC<{color?: string; h?: number; on?: boolean}> = ({color = '#111', h = 50, on = true}) => (
	<span style={{display: 'inline-block', width: 4, height: h, background: color, marginLeft: 4, verticalAlign: 'middle', opacity: on ? 1 : 0}} />
);

/** sao 4 cánh */
export const Star4: React.FC<{size: number; color?: string; style?: React.CSSProperties}> = ({size, color = MINT, style}) => (
	<svg width={size} height={size} viewBox="-1 -1 2 2" style={{position: 'absolute', overflow: 'visible', ...style}}>
		<path d="M0,-1 C0.1,-0.32 0.32,-0.1 1,0 C0.32,0.1 0.1,0.32 0,1 C-0.1,0.32 -0.32,0.1 -1,0 C-0.32,-0.1 -0.1,-0.32 0,-1Z" fill={color} />
	</svg>
);

export const abs = (x: number, y: number, w?: number, h?: number): React.CSSProperties => ({position: 'absolute', left: x, top: y, width: w, height: h});
