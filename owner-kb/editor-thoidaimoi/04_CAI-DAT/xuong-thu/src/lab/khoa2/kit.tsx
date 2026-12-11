// "KHÔNG COPY ĐƯỢC BẠN" v2 · bộ dùng chung 2D (ref 068). Chạy cả khung dọc 1080×1920 lẫn ngang 1920×1080.
// QUY ƯỚC: mọi cảnh vẽ trong "thế giới" 1080×1920 (tâm 540,960). Khung dọc thấy trọn thế giới ở s=1;
// khung ngang thấy vùng 1920×1080 quanh tâm ở s=1 → dùng useFmt().L(dọc, ngang) để đổi bố cục/zoom.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {LAND, type Ease} from '../../motion/easing';

export const WW = 1080; // bề rộng thế giới
export const WH = 1920; // bề cao thế giới
export const FPS = 30;
export const BAR = 73.47; // 1 ô nhịp (98 BPM) tính bằng frame
export const BEAT = BAR / 4;
export const B = (k: number) => Math.round(k * BAR);

// FONT: Việt yêu cầu Futura (SFU Futura: 400 / 700 / 900 + nghiêng, đủ dấu tiếng Việt, KHÔNG có mũi tên/✓ → dùng <Arrow/> <Check/>)
export const FUT = '"SFU Futura", "Be Vietnam Pro", sans-serif';
export const MONO = '"JetBrains Mono", monospace';
export const MINT = '#00F7A9';

export const c01 = (x: number) => Math.min(1, Math.max(0, x));
/** tiến độ 0..1 của đoạn [a,b] qua đường cong ease */
export const P = (f: number, a: number, b: number, ease: Ease = LAND) => ease(c01((f - a) / (b - a)));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** dao động chậm deterministic: chu kỳ per giây (nên là số nguyên tố 3/5/7/11), pha 0..1 */
export const flo = (f: number, per: number, ph = 0) => Math.sin((f / FPS / per + ph) * Math.PI * 2);
/** chữ gõ: số ký tự theo frame */
export const typed = (text: string, f: number, start: number, cps = 22) => text.slice(0, Math.max(0, Math.floor(((f - start) * cps) / FPS)));
/** số giả ngẫu nhiên cố định theo chỉ số (thay Math.random) */
export const rnd = (i: number, k = 1) => {
	const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
	return x - Math.floor(x);
};
export const IN3: Ease = (t) => t * t * t;
export const OUT3: Ease = (t) => 1 - (1 - t) ** 3;

/** khung hình hiện tại + bộ chọn giá trị dọc/ngang */
export const useFmt = () => {
	const {width, height} = useVideoConfig();
	const land = width > height;
	return {
		VW: width,
		VH: height,
		land,
		/** L(giá trị khung dọc, giá trị khung ngang) */
		L: <T,>(p: T, l: T): T => (land ? l : p),
	};
};

/** Camera 2.5D. Nhìn vào điểm lệch (x,y) so với tâm thế giới (540,960), zoom s, xoay 3 trục (độ).
 *  Con đặt bằng toạ độ thế giới 1080×1920 (position absolute). Tự căn tâm thế giới vào tâm khung thật. */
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
}> = ({x = 0, y = 0, s = 1, rx = 0, ry = 0, rz = 0, persp = 1700, blur = 0, children, style}) => {
	const {VW, VH} = useFmt();
	return (
		<AbsoluteFill style={{perspective: persp, filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined, ...style}}>
			<div
				style={{
					position: 'absolute',
					left: (VW - WW) / 2,
					top: (VH - WH) / 2,
					width: WW,
					height: WH,
					transformStyle: 'preserve-3d',
					transformOrigin: '50% 50%',
					transform: `scale(${s.toFixed(4)}) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) translate(${(-x).toFixed(1)}px, ${(-y).toFixed(1)}px)`,
				}}
			>
				{children}
			</div>
		</AbsoluteFill>
	);
};

/** hạt film: nửa độ phân giải, đổi seed mỗi frame (deterministic) */
export const Grain: React.FC<{o?: number; id?: string}> = ({o = 0.07, id = 'kc2-grain'}) => {
	const f = useCurrentFrame();
	const {VW, VH} = useFmt();
	return (
		<AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'overlay', opacity: o}}>
			<svg width={VW / 2} height={VH / 2} style={{transform: 'scale(2)', transformOrigin: '0 0'}}>
				<filter id={id}>
					<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 97} />
					<feColorMatrix type="saturate" values="0" />
				</filter>
				<rect width="100%" height="100%" filter={`url(#${id})`} />
			</svg>
		</AbsoluteFill>
	);
};

/** tối/sáng viền khung. c = "r,g,b" */
export const Vig: React.FC<{c?: string; o?: number; inner?: number}> = ({c = '0,0,0', o = 0.5, inner = 45}) => (
	<AbsoluteFill style={{pointerEvents: 'none', background: `radial-gradient(ellipse at 50% 50%, rgba(${c},0) ${inner}%, rgba(${c},${o}) 100%)`}} />
);

/** con trỏ gõ chữ */
export const Caret: React.FC<{color?: string; h?: number; on?: boolean; w?: number}> = ({color = '#111', h = 50, on = true, w = 4}) => (
	<span style={{display: 'inline-block', width: w, height: h, background: color, marginLeft: 4, verticalAlign: 'middle', opacity: on ? 1 : 0}} />
);

/** sao 4 cánh */
export const Star4: React.FC<{size: number; color?: string; style?: React.CSSProperties}> = ({size, color = MINT, style}) => (
	<svg width={size} height={size} viewBox="-1 -1 2 2" style={{position: 'absolute', overflow: 'visible', ...style}}>
		<path d="M0,-1 C0.1,-0.32 0.32,-0.1 1,0 C0.32,0.1 0.1,0.32 0,1 C-0.1,0.32 -0.32,0.1 -1,0 C-0.32,-0.1 -0.1,-0.32 0,-1Z" fill={color} />
	</svg>
);

/** mũi tên SVG (Futura không có ký tự mũi tên). rot độ: 0 = sang phải */
export const Arrow: React.FC<{size?: number; rot?: number; color?: string; sw?: number; style?: React.CSSProperties}> = ({size = 90, rot = 0, color = '#fff', sw = 3, style}) => (
	<svg width={size} height={size} viewBox="-12 -12 24 24" style={{transform: `rotate(${rot}deg)`, ...style}}>
		<path d="M-8,0 H8 M2,-6 L8,0 L2,6" stroke={color} strokeWidth={sw} fill="none" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);
/** dấu tick SVG (Futura không có ✓) */
export const Check: React.FC<{size?: number; color?: string; sw?: number; style?: React.CSSProperties}> = ({size = 50, color = '#fff', sw = 3.2, style}) => (
	<svg width={size} height={size} viewBox="0 0 24 24" style={style}>
		<path d="M5,12.5 L10,17.5 L19,7" stroke={color} strokeWidth={sw} fill="none" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

/** vị trí tuyệt đối trong thế giới */
export const abs = (x: number, y: number, w?: number, h?: number): React.CSSProperties => ({position: 'absolute', left: x, top: y, width: w, height: h});

/** đặt theo TÂM: (dx, dy) = độ lệch tâm phần tử so với tâm thế giới (540,960). Khung ngang thấy dx ∈ [−960, 960], dy ∈ [−540, 540] ở s=1. */
export const ctr = (dx: number, dy: number, w: number, h: number): React.CSSProperties => ({position: 'absolute', left: WW / 2 + dx - w / 2, top: WH / 2 + dy - h / 2, width: w, height: h});

/** lớp bụi bokeh DOM trôi chậm (lớp sống). c = "r,g,b" */
export const Dust: React.FC<{n?: number; c?: string; o?: number; seed?: number}> = ({n = 30, c = '255,235,210', o = 1, seed = 0}) => {
	const f = useCurrentFrame();
	const {VW, VH} = useFmt();
	return (
		<AbsoluteFill style={{pointerEvents: 'none', opacity: o}}>
			{Array.from({length: n}).map((_, i) => {
				const d = rnd(i + seed * 100, 1);
				const r = 3 + d * 16;
				const x = ((rnd(i + seed * 100, 2) * (VW + 220) + f * (0.5 + d * 2.2)) % (VW + 220)) - 110;
				const y = ((rnd(i + seed * 100, 3) * (VH + 180) - f * (0.3 + d * 1.6) + (VH + 180) * 4) % (VH + 180)) - 90;
				return <div key={i} style={{position: 'absolute', left: x, top: y, width: r * 2, height: r * 2, borderRadius: '50%', background: `rgba(${c},${(0.1 + (1 - d) * 0.3).toFixed(3)})`, filter: `blur(${(1 + d * 9).toFixed(1)}px)`}} />;
			})}
		</AbsoluteFill>
	);
};

/** vệt sáng mềm (light leak) trôi chéo khung: dùng làm lớp sống trên cảnh sáng/tối. */
export const Leak: React.FC<{color?: string; o?: number; per?: number; angle?: number}> = ({color = 'rgba(255,190,120,0.5)', o = 0.5, per = 7, angle = 112}) => {
	const f = useCurrentFrame();
	const x = flo(f, per) * 30;
	return (
		<AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen', opacity: o}}>
			<div style={{position: 'absolute', inset: '-30%', background: `linear-gradient(${angle}deg, transparent 35%, ${color} 50%, transparent 65%)`, transform: `translateX(${x.toFixed(1)}%)`, filter: 'blur(60px)'}} />
		</AbsoluteFill>
	);
};
