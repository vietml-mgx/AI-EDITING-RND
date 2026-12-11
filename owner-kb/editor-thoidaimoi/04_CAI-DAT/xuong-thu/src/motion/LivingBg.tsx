import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {BrandXSvg} from './BrandXSvg';
import {span} from './motion';

// NỀN SỐNG — DNA ref 020 (Việt khen "mềm"): đơn sắc, ánh sáng trôi, bóng hữu cơ mềm, vật thể lệch nét ở nhiều độ sâu,
// bụi sáng parallax, grain mịn. KHÔNG đường kẻ, KHÔNG cạnh sắc, chuyển động KHÔNG BAO GIỜ dừng (chu kỳ lệch nhau
// bằng số vô tỉ → không lặp lộ). Mọi giá trị là hàm của frame (deterministic).
// Dùng làm lớp dưới cùng cho mọi cảnh → không còn khung "đứng chết" (soát: soat_chuyen_dong.py, năng lượng ≥ 60%).

const TAU = Math.PI * 2;
/** trôi hữu cơ: tổng 2 sin chu kỳ lệch (giây), biên độ a */
const wob = (t: number, a: number, p1: number, p2: number, ph = 0) => a * (0.65 * Math.sin((TAU * t) / p1 + ph) + 0.35 * Math.sin((TAU * t) / p2 + ph * 1.7));

export type LivingBgProps = {
	base?: string; // màu nền
	light?: string; // màu vùng sáng (rgba)
	accent?: string; // màu vật thể/bụi
	objects?: boolean; // 2 chữ X lệch nét
	dust?: number; // số hạt bụi
	grain?: number; // opacity grain
	energy?: number; // 0.5 chậm hơn · 1 chuẩn · 1.6 nhanh hơn (đồng bộ với nhịp video)
	seed?: number;
};

export const LivingBg: React.FC<LivingBgProps> = ({base = '#022A32', light = 'rgba(40,140,140,0.55)', accent = '#00F7A9', objects = true, dust = 46, grain = 0.12, energy = 1, seed = 1}) => {
	const f = useCurrentFrame();
	const t = (f / 30) * energy;
	// vùng sáng chính (trên trái) + phụ (dưới phải), trôi Lissajous chậm
	const l1x = 28 + wob(t, 8, 13.1, 7.3, seed);
	const l1y = 22 + wob(t, 6, 11.7, 5.9, seed + 1);
	const l2x = 74 + wob(t, 7, 9.7, 6.1, seed + 2);
	const l2y = 80 + wob(t, 5, 12.3, 8.9, seed + 3);
	return (
		<AbsoluteFill style={{background: base, overflow: 'hidden'}}>
			<AbsoluteFill
				style={{
					background: `radial-gradient(ellipse 70% 45% at ${l1x}% ${l1y}%, ${light} 0%, rgba(0,0,0,0) 70%), radial-gradient(ellipse 55% 40% at ${l2x}% ${l2y}%, rgba(0,247,169,0.16) 0%, rgba(0,0,0,0) 70%), radial-gradient(ellipse 60% 50% at 50% 55%, rgba(1,12,15,0.55) 0%, rgba(0,0,0,0) 75%)`,
				}}
			/>
			{/* bóng hữu cơ (gobo): 3 khối mờ lớn trôi chậm, multiply */}
			<svg width={1080} height={1920} style={{position: 'absolute', inset: 0, mixBlendMode: 'multiply', opacity: 0.3}}>
				<defs>
					<filter id={`gobo${seed}`} x="-50%" y="-50%" width="200%" height="200%">
						<feGaussianBlur stdDeviation={70} />
					</filter>
				</defs>
				<g filter={`url(#gobo${seed})`} fill="#000">
					{[0, 1, 2].map((k) => (
						<ellipse
							key={k}
							cx={span(k, 11 + seed, 100, 980) + wob(t, 90, 17.3 + k * 3.1, 9.1 + k, k)}
							cy={span(k, 13 + seed, 300, 1700) + wob(t, 120, 19.7 + k * 2.3, 7.7 + k, k + 2)}
							rx={span(k, 17, 220, 380)}
							ry={span(k, 19, 120, 220)}
							transform={`rotate(${(span(k, 23, -40, 40) + wob(t, 12, 21, 13, k)).toFixed(1)} 540 960)`}
						/>
					))}
				</g>
			</svg>
			{/* vật thể lớn lệch nét (2 độ sâu), xoay rất chậm, chu kỳ khác nhau */}
			{objects && (
				<>
					<div style={{position: 'absolute', left: 760 + wob(t, 26, 15.1, 8.3, 1), top: 210 + wob(t, 30, 13.3, 7.1, 2), transform: `translate(-50%,-50%) rotate(${(-18 + t * 3.2).toFixed(2)}deg)`, filter: 'blur(10px)', opacity: 0.32}}>
						<BrandXSvg size={520} color={accent} />
					</div>
					<div style={{position: 'absolute', left: 230 + wob(t, 34, 17.9, 9.7, 3), top: 1560 + wob(t, 28, 14.7, 6.7, 4), transform: `translate(-50%,-50%) rotate(${(24 - t * 2.1).toFixed(2)}deg)`, filter: 'blur(22px)', opacity: 0.22}}>
						<BrandXSvg size={760} color={accent} />
					</div>
				</>
			)}
			{/* bụi sáng 3 lớp: xa (nhỏ, nét, chậm) → gần (to, mờ, nhanh) — parallax đúng chiều sâu */}
			<svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
				<defs>
					<filter id={`dustb${seed}`} x="-100%" y="-100%" width="300%" height="300%">
						<feGaussianBlur stdDeviation={3} />
					</filter>
				</defs>
				{Array.from({length: dust}, (_, i) => {
					const layer = i % 3; // 0 xa · 1 giữa · 2 gần
					const speed = [9, 18, 34][layer]; // px/s trôi lên
					const r = [1.8, 3.2, 6.5][layer] * span(i, 31 + seed, 0.7, 1.3);
					const x0 = span(i, 37 + seed, 0, 1080);
					const y = (((span(i, 41 + seed, 0, 1920) - t * speed) % 2100) + 2100) % 2100 - 90;
					const x = x0 + wob(t, [6, 12, 22][layer], 7 + (i % 5), 4 + (i % 3), i);
					const tw = 0.55 + 0.45 * Math.sin(t * (1.1 + (i % 7) * 0.13) + i);
					return <circle key={i} cx={x} cy={y} r={r} fill={i % 4 === 0 ? '#E9FFF7' : accent} opacity={[0.5, 0.62, 0.42][layer] * tw} filter={layer === 2 ? `url(#dustb${seed})` : undefined} />;
				})}
			</svg>
			{/* grain mịn đổi mỗi frame (dither in lụa) */}
			<svg width={540} height={960} style={{position: 'absolute', left: 0, top: 0, transform: 'scale(2)', transformOrigin: '0 0', opacity: grain, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
				<filter id={`grn${seed}`}>
					<feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves={2} seed={f % 997} stitchTiles="stitch" />
					<feColorMatrix type="saturate" values="0" />
				</filter>
				<rect width="100%" height="100%" filter={`url(#grn${seed})`} />
			</svg>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 75% at 50% 50%, rgba(0,0,0,0) 55%, rgba(1,14,17,0.55) 100%)'}} />
		</AbsoluteFill>
	);
};

/** Camera trôi hữu cơ cho 1 lớp nội dung: depth 0 (xa, ít trôi) → 1 (gần, trôi nhiều). Bọc quanh nội dung từng lớp để có parallax. */
export const Drift: React.FC<{depth?: number; children: React.ReactNode; amount?: number; seed?: number}> = ({depth = 0.5, children, amount = 1, seed = 0}) => {
	const f = useCurrentFrame();
	const t = f / 30;
	const k = amount * (0.4 + depth);
	const x = wob(t, 14 * k, 11.3, 6.7, seed);
	const y = wob(t, 18 * k, 13.9, 8.1, seed + 1);
	const r = wob(t, 0.35 * k, 17.1, 9.3, seed + 2);
	const s = 1 + 0.012 * k * Math.sin((TAU * t) / 9.7 + seed);
	return <AbsoluteFill style={{transform: `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) rotate(${r.toFixed(3)}deg) scale(${s.toFixed(4)})`}}>{children}</AbsoluteFill>;
};
