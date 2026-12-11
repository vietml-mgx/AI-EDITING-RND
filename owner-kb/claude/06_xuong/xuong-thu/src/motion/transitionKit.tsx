// viet-motion · BỘ CHUYỂN CẢNH LIỀN MẠCH (notes G_transitions-ui-motion.md — 11 video: Ben Marriott, Jake In Motion,
// House of Mation, MahdiEdits, Smertimba, Herman Huang, Sonduck, Apple-style, Figma…)
// 5 nguyên lý: (1) A và B đọc CHUNG 1 tiến độ p, cắt ở p=0.5, ease đối xứng → nhanh nhất đúng frame cắt;
// (2) khớp vận tốc + hướng 2 bên (Δ/N bằng nhau); (3) đổi/xoá thứ gì thì làm ở frame nhanh nhất; (4) blur theo trục
// chuyển động, σ ≈ 0.15 × px/frame; (5) mỗi chuyển cảnh phải có lý do, không thì cắt thường.
import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

export const CL = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const AE70 = Easing.bezier(0.7, 0, 0.3, 1); // Easy Ease influence 70 % (whip pan)
export const AE85 = Easing.bezier(0.85, 0, 0.15, 1); // gai tốc độ hẹp (match cut)

/** tiến độ xuyên cắt: 0 ở C−half, 0.5 đúng C, 1 ở C+half */
export const cutP = (f: number, C: number, half = 6, ease = AE70) => interpolate(f, [C - half, C + half], [0, 1], {...CL, easing: ease});
export const vel = (fn: (f: number) => number, f: number) => fn(f + 0.5) - fn(f - 0.5);
export const shutterSigma = (pxPerFrame: number, cap = 80) => Math.min(cap, 0.15 * Math.abs(pxPerFrame));
/** zoom trong không gian log (cảm giác đều) */
export const logLerp = (t: number, a: number, b: number) => Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * t);
/** spring kiểu Figma/Android (stiffness + damping ratio) → config Remotion; Figma mới: fromRatio(240, 0.75) */
export const fromRatio = (stiffness: number, ratio: number, mass = 1) => ({mass, stiffness, damping: 2 * ratio * Math.sqrt(stiffness * mass)});

let blurN = 0;
/** blur có hướng (SVG); sx/sy = σ theo trục */
export const AxisBlur: React.FC<{sx?: number; sy?: number; children: React.ReactNode}> = ({sx = 0, sy = 0, children}) => {
	const [id] = React.useState(() => 'axb' + blurN++);
	const on = sx > 0.3 || sy > 0.3;
	return (
		<AbsoluteFill>
			<svg width={0} height={0} style={{position: 'absolute'}}>
				<filter id={id} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
					<feGaussianBlur stdDeviation={`${sx.toFixed(2)} ${sy.toFixed(2)}`} />
				</filter>
			</svg>
			<AbsoluteFill style={{filter: on ? `url(#${id})` : 'none'}}>{children}</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** T1 · zoom-match: A zoom 1→1+amt tăng tốc vào C, B zoom 1+amt→1? (không) — B tiếp tục 1→1+amt giảm tốc; liều 3–8 % */
export const ZoomMatch: React.FC<{A: React.ReactNode; B: React.ReactNode; C: number; n?: number; amt?: number}> = ({A, B, C, n = 8, amt = 0.05}) => {
	const f = useCurrentFrame();
	if (f < C) return <AbsoluteFill style={{transform: `scale(${interpolate(f, [C - n, C], [1, 1 + amt], {...CL, easing: Easing.in(Easing.cubic)})})`}}>{A}</AbsoluteFill>;
	return <AbsoluteFill style={{transform: `scale(${interpolate(f, [C, C + n], [1, 1 + amt], {...CL, easing: Easing.out(Easing.cubic)})})`}}>{B}</AbsoluteFill>;
};

/** T12 · whip pan: dải [A|B] dịch đúng 1 khung trong 2·half frame, blur hướng đỉnh tại C, phồng 4 % che mép */
export const WhipPan: React.FC<{A: React.ReactNode; B: React.ReactNode; C: number; half?: number; axis?: 'x' | 'y'; sign?: 1 | -1}> = ({A, B, C, half = 5, axis = 'x', sign = 1}) => {
	const f = useCurrentFrame();
	const {width, height} = useVideoConfig();
	const D = axis === 'x' ? width : height;
	const off = (fr: number) => -sign * cutP(fr, C, half) * D;
	const sigma = shutterSigma(vel(off, f));
	const t = (v: number) => (axis === 'x' ? `translateX(${v.toFixed(1)}px)` : `translateY(${v.toFixed(1)}px)`);
	const punch = 1 + 0.04 * Math.sin(Math.PI * cutP(f, C, half));
	return (
		<AbsoluteFill style={{overflow: 'hidden'}}>
			<AxisBlur sx={axis === 'x' ? sigma : 0} sy={axis === 'y' ? sigma : 0}>
				<AbsoluteFill style={{transform: `scale(${punch.toFixed(4)}) ${t(off(f))}`}}>
					<AbsoluteFill>{A}</AbsoluteFill>
					<AbsoluteFill style={{transform: t(sign * D)}}>{B}</AbsoluteFill>
				</AbsoluteFill>
			</AxisBlur>
		</AbsoluteFill>
	);
};

/** T8 · iris 2 vòng tròn khép (mắt khép), rồi B nở từ tâm (T9) */
export const IrisTwin: React.FC<{A: React.ReactNode; B: React.ReactNode; C: number; close?: number; open?: number; base?: string}> = ({A, B, C, close = 18, open = 14, base = '#06404A'}) => {
	const f = useCurrentFrame();
	if (f < C) {
		const d = interpolate(f, [C - close, C], [0, 1150], {...CL, easing: AE70});
		return (
			<AbsoluteFill style={{background: base}}>
				<AbsoluteFill style={{clipPath: `circle(1150px at ${540 - d}px 960px)`}}>
					<AbsoluteFill style={{clipPath: `circle(1150px at ${540 + d}px 960px)`}}>{A}</AbsoluteFill>
				</AbsoluteFill>
			</AbsoluteFill>
		);
	}
	const r = interpolate(f, [C, C + open], [140, 1110], {...CL, easing: Easing.bezier(0.2, 0.9, 0.2, 1)}); // nở từ "con ngươi" có sẵn → không frame trống
	return (
		<AbsoluteFill style={{background: base}}>
			<AbsoluteFill style={{clipPath: `circle(${r.toFixed(1)}px at 540px 960px)`}}>{B}</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** T11 · vật nối lướt ngang: 1 dải màu (vật mang nghĩa) bay trái→phải, đuôi làm mép wipe, nhanh nhất ở C */
export const ConnectorWipe: React.FC<{A: React.ReactNode; B: React.ReactNode; C: number; half?: number; color?: string; band?: number}> = ({A, B, C, half = 7, color = '#00F7A9', band = 160}) => {
	const f = useCurrentFrame();
	const x = (fr: number) => interpolate(fr, [C - half, C + half], [-band - 40, 1080 + 40], {...CL, easing: AE70});
	const xo = x(f);
	const sig = shutterSigma(vel(x, f));
	return (
		<AbsoluteFill>
			<AbsoluteFill style={{transform: `translateX(${(cutP(f, C, half) * 40).toFixed(1)}px)`}}>{A}</AbsoluteFill>
			<AbsoluteFill style={{clipPath: `inset(0 ${Math.max(0, 1080 - xo).toFixed(1)}px 0 0)`}}>{B}</AbsoluteFill>
			<AxisBlur sx={sig}>
				<div style={{position: 'absolute', left: xo, top: 0, width: band, height: 1920, background: color, boxShadow: `0 0 60px ${color}`}} />
			</AxisBlur>
		</AbsoluteFill>
	);
};

/** T13 · zoom xuyên chữ: chữ là CỬA SỔ nhìn vào B; scale 1→45 (log, ease-in) tới C, gốc đặt giữa 1 nét đậm; B đếm ngược 1.25→1 */
export const ZoomThrough: React.FC<{B: React.ReactNode; C: number; text: string; ox: number; oy: number; n?: number; size?: number; base?: string; font?: string; stroke?: string}> = ({B, C, text, ox, oy, n = 14, size = 300, base = '#011418', font = 'Anton, sans-serif', stroke = '#00F7A9'}) => {
	const f = useCurrentFrame();
	const k = interpolate(f, [C - n, C], [0, 1], {...CL, easing: Easing.in(Easing.cubic)});
	const pre = 1 + 0.1 * Math.min(1, f / Math.max(1, C - n)); // đẩy vào chậm từ đầu → cửa sổ chữ không đứng chết
	const s = logLerp(k, 1, 45) * pre;
	const bScale = f < C ? 1.25 - 0.25 * k : interpolate(f, [C, C + 8], [1, 0.98], {...CL, easing: Easing.out(Easing.cubic)});
	return (
		<AbsoluteFill>
			<AbsoluteFill style={{transform: `scale(${bScale.toFixed(4)})`}}>{B}</AbsoluteFill>
			{f < C && (
				<AbsoluteFill style={{transform: `scale(${s.toFixed(4)})`, transformOrigin: `${ox}px ${oy}px`}}>
					<svg width={1080} height={1920}>
						<mask id="zt-holes">
							<rect width="1080" height="1920" fill="white" />
							<text x="540" y="960" textAnchor="middle" dominantBaseline="central" fontSize={size} fontFamily={font} fill="black">
								{text}
							</text>
						</mask>
						<rect width="1080" height="1920" fill={base} mask="url(#zt-holes)" />
						<text x="540" y="960" textAnchor="middle" dominantBaseline="central" fontSize={size} fontFamily={font} fill="none" stroke={stroke} strokeWidth={3 / Math.max(1, s * 0.5)} style={{filter: `drop-shadow(0 0 12px ${stroke})`}} opacity={1 - k}>
							{text}
						</text>
					</svg>
				</AbsoluteFill>
			)}
		</AbsoluteFill>
	);
};
