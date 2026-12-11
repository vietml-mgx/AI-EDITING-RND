// S15 · đạo cụ của cảnh khung ngắm + clapper (DOM 2.5D nhiều tầng). Toạ độ "thế giới" của cảnh: gốc (0,0) = giữa mép trên bảng,
// x sang phải, y xuống dưới, z về phía máy quay. Mọi "lá" là 1 div phẳng đặt bằng translate3d trong không gian preserve-3d.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {FUT, MONO, c01, rnd} from './kit';

export const INK = '#1d3a8a';
export const RED = '#c0271c';
export const CREAM = '#efe7d3';
export const LV = [
	{img: 'aimm/lv1-foundation.png', ar: 1600 / 310, c: '#ef5f26', c2: '#c2410f', w: 204},
	{img: 'aimm/lv2-creator-commerce.png', ar: 1600 / 439, c: '#2f66ff', c2: '#1a3fb8', w: 192},
	{img: 'aimm/lv3-production.png', ar: 1600 / 670, c: '#16a35c', c2: '#0b6b3a', w: 176},
	{img: 'aimm/lv4-manifesto.png', ar: 1600 / 583, c: '#d1367a', c2: '#8f1d52', w: 184},
];

/* ── hình học (đơn vị thế giới = px ở zoom 1) ── */
export const BW = 900; // bảng
export const BH = 580;
export const BX = -BW / 2; // mép trái bảng
export const TABLE_Z = -60;
export const FIX = {x: -456, y: -80, w: 912, h: 78, z: 18}; // thanh cố định
export const FLAP = {len: 924, h: 78, z: 34, back: 40}; // thanh gập: bản lề cách đầu trái 40
export const PIV = {x: -416, y: -84}; // bản lề (mép dưới thanh gập)
export const CARD = {w: 250, h: 214};
export const STAMP = {x: 70, y: 362, w: 520, h: 148, r: -5}; // con dấu (tâm, thế giới)
/** hướng nắng: bóng đổ lệch (LX, LY) px cho mỗi px độ cao */
export const LX = 0.4;
export const LY = 0.58;

/** lá phẳng trong thế giới: tâm (x,y), cao z, xoay r độ quanh tâm */
export const Leaf: React.FC<{x: number; y: number; z?: number; w: number; h: number; r?: number; sc?: number; blur?: number; o?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, z = 0, w, h, r = 0, sc = 1, blur = 0, o = 1, style, children}) => (
	<div
		style={{
			position: 'absolute',
			left: 0,
			top: 0,
			width: w,
			height: h,
			transform: `translate3d(${(x - w / 2).toFixed(2)}px, ${(y - h / 2).toFixed(2)}px, ${z.toFixed(2)}px) rotate(${r.toFixed(3)}deg)${sc !== 1 ? ` scale(${sc.toFixed(4)})` : ''}`,
			filter: blur > 0.25 ? `blur(${blur.toFixed(1)}px)` : undefined,
			opacity: o < 0.999 ? o : undefined,
			...style,
		}}
	>
		{children}
	</div>
);

/* ── bộ lọc SVG dùng chung (seed cố định → texture thuộc về VẬT, không nhấp nháy) ── */
export const Defs: React.FC = () => (
	<svg width={0} height={0} style={{position: 'absolute'}}>
		<defs>
			<filter id="o9-paper" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
				<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={3} seed={11} />
				<feColorMatrix type="matrix" values="0 0 0 0 0.40  0 0 0 0 0.31  0 0 0 0 0.18  1.7 0 0 0 -0.6" />
			</filter>
			<filter id="o9-blotch" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
				<feTurbulence type="fractalNoise" baseFrequency="0.007 0.011" numOctaves={3} seed={4} />
				<feColorMatrix type="matrix" values="0 0 0 0 0.46  0 0 0 0 0.36  0 0 0 0 0.2  2.2 0 0 0 -0.95" />
			</filter>
			<filter id="o9-rough" x="-4%" y="-14%" width="108%" height="128%" colorInterpolationFilters="sRGB">
				<feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves={2} seed={3} result="w" />
				<feDisplacementMap in="SourceGraphic" in2="w" scale={4.2} xChannelSelector="R" yChannelSelector="G" />
			</filter>
			<filter id="o9-ink" x="-4%" y="-10%" width="108%" height="120%" colorInterpolationFilters="sRGB">
				<feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={2} seed={5} result="w" />
				<feDisplacementMap in="SourceGraphic" in2="w" scale={5} xChannelSelector="R" yChannelSelector="G" result="d" />
				<feTurbulence type="fractalNoise" baseFrequency="0.42" numOctaves={2} seed={9} result="n" />
				<feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  4.4 0 0 0 -1.0" result="m" />
				<feComposite in="d" in2="m" operator="in" />
			</filter>
		</defs>
	</svg>
);

/* ── bóng đổ: mỗi vật cho 2 lớp (tiếp xúc sắc + xa mềm), lệch theo độ cao thật so với mặt nhận ── */
export type Caster = {x: number; y: number; w: number; h: number; r?: number; rad?: number; z: number; k?: number};
export const Shadows: React.FC<{list: Caster[]; z0: number; ox: number; oy: number; tint?: string}> = ({list, z0, ox, oy, tint = '0,0,0'}) => (
	<>
		{list.map((c, i) => {
			const dh = c.z - z0;
			if (dh <= 0.5) return null;
			const k = c.k ?? 1;
			const far = (0.5 * k) / (1 + dh / 240);
			const near = dh < 100 ? 0.55 * k * (1 - dh / 100) : 0;
			const mk = (off: number, blur: number, op: number, key: string) =>
				op < 0.012 ? null : (
					<div
						key={key}
						style={{
							position: 'absolute',
							left: c.x + LX * off - c.w / 2 - ox,
							top: c.y + LY * off - c.h / 2 - oy,
							width: c.w,
							height: c.h,
							borderRadius: c.rad ?? 8,
							background: `rgba(${tint},${op.toFixed(3)})`,
							transform: `rotate(${(c.r ?? 0).toFixed(2)}deg)`,
							filter: `blur(${blur.toFixed(1)}px)`,
						}}
					/>
				);
			return (
				<React.Fragment key={i}>
					{mk(dh, 5 + dh * 0.3, far, 'f')}
					{mk(dh * 0.22, 1.6 + dh * 0.05, near, 'n')}
				</React.Fragment>
			);
		})}
	</>
);

/* ── MẶT BÀN than đen: vũng sáng ấm + bụi trắng li ti + xơ vải (nằm TRONG thế giới, chịu camera) ── */
const TB = {x: -2500, y: -2100, w: 5400, h: 4700};
const SPECKS = Array.from({length: 2300}, (_, i) => {
	const cl = rnd(i, 15) < 0.35; // 35 % tụ quanh clapper cho dày như ref
	const x = cl ? (rnd(i, 11) + rnd(i, 16) - 1) * 1300 + 60 : (rnd(i, 11) - 0.5) * 4300 + 250;
	const y = cl ? (rnd(i, 12) + rnd(i, 17) - 1) * 1300 + 300 : (rnd(i, 12) - 0.5) * 3900 + 300;
	const big = rnd(i, 13);
	return {x: x - TB.x, y: y - TB.y, r: 0.55 + big * big * big * 2.1, o: 0.14 + rnd(i, 14) * 0.62};
});
const LINT = Array.from({length: 70}, (_, i) => {
	const x = (rnd(i, 21) - 0.5) * 3800 + 200 - TB.x;
	const y = (rnd(i, 22) - 0.5) * 3400 + 300 - TB.y;
	const a = rnd(i, 23) * 6.283;
	const l = 8 + rnd(i, 24) * 26;
	const b = (rnd(i, 25) - 0.5) * 14;
	return {d: `M${x.toFixed(1)},${y.toFixed(1)} q${(Math.cos(a) * l * 0.5 - Math.sin(a) * b).toFixed(1)},${(Math.sin(a) * l * 0.5 + Math.cos(a) * b).toFixed(1)} ${(Math.cos(a) * l).toFixed(1)},${(Math.sin(a) * l).toFixed(1)}`, o: 0.12 + rnd(i, 26) * 0.3};
});
const TableBase = React.memo(() => (
	<>
		<div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 1500px 1300px at 2480px 2330px, #2b2723 0%, #1d1b18 38%, #131211 70%, #0b0a0a 100%)'}} />
		{/* loang nhám của mặt bàn */}
		{[0, 1, 2, 3, 4, 5, 6].map((i) => (
			<div key={i} style={{position: 'absolute', left: 1300 + rnd(i, 31) * 2300, top: 1100 + rnd(i, 32) * 2100, width: 500 + rnd(i, 33) * 700, height: 260 + rnd(i, 34) * 380, borderRadius: '50%', background: `radial-gradient(ellipse, rgba(255,240,220,${(0.02 + rnd(i, 35) * 0.025).toFixed(3)}), transparent 68%)`, transform: `rotate(${(rnd(i, 36) * 180).toFixed(0)}deg)`}} />
		))}
		<svg width={TB.w} height={TB.h} style={{position: 'absolute', left: 0, top: 0}}>
			{SPECKS.map((s, i) => (
				<circle key={i} cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r={s.r.toFixed(2)} fill="#f4efe6" opacity={s.o.toFixed(2)} />
			))}
			{LINT.map((l, i) => (
				<path key={i} d={l.d} stroke="#efe9dc" strokeWidth={0.9} fill="none" opacity={l.o.toFixed(2)} strokeLinecap="round" />
			))}
		</svg>
	</>
));
export const Table: React.FC<{casters: Caster[]; lx: number}> = ({casters, lx}) => (
	<div style={{position: 'absolute', left: 0, top: 0, width: TB.w, height: TB.h, transform: `translate3d(${TB.x}px, ${TB.y}px, ${TABLE_Z}px)`, overflow: 'hidden', background: '#0b0a0a'}}>
		<TableBase />
		{/* vệt nắng xiên trôi rất chậm trên mặt bàn (lx = px) */}
		<div style={{position: 'absolute', left: 900, top: 0, width: 1500, height: TB.h, background: 'linear-gradient(90deg, rgba(255,226,190,0) 0%, rgba(255,226,190,.07) 38%, rgba(255,236,210,.1) 50%, rgba(255,226,190,.07) 62%, rgba(255,226,190,0) 100%)', transform: `translateX(${lx.toFixed(1)}px) skewX(-24deg)`}} />
		<Shadows list={casters} z0={TABLE_Z} ox={TB.x} oy={TB.y} />
	</div>
);

/* ── THANH SỌC (đen + sọc màu đã cũ, đinh tán, xước mòn). dir = chiều nghiêng sọc ── */
const STRIPE = ['#2f9a4a', '#e0a81e', '#2a9fc4', '#d0492c', '#e7e0cf', '#8c8880'];
const scratch = (seed: number, w: number, h: number, n: number) =>
	Array.from({length: n}, (_, i) => {
		const x = rnd(i, seed) * w;
		const y = rnd(i, seed + 1) * h;
		const l = 14 + rnd(i, seed + 2) * 90;
		const a = (rnd(i, seed + 3) - 0.5) * 0.5;
		return {x1: x, y1: y, x2: x + Math.cos(a) * l, y2: y + Math.sin(a) * l, light: rnd(i, seed + 4) < 0.55, o: 0.06 + rnd(i, seed + 5) * 0.2, sw: 0.6 + rnd(i, seed + 6) * 1.2};
	});
export const Bar = React.memo<{w: number; h: number; dir: 1 | -1; seed: number}>(({w, h, dir, seed}) => {
	const sw = (w * 0.8 + 70) / STRIPE.length;
	return (
		<div style={{position: 'absolute', inset: 0, borderRadius: 7, overflow: 'hidden', background: 'linear-gradient(180deg, #1c1b1a, #0d0d0d)'}}>
			<div style={{position: 'absolute', left: w * 0.2 + (dir > 0 ? 0 : h * 0.62), top: -2, height: h + 4, display: 'flex', transform: `skewX(${-32 * dir}deg)`, transformOrigin: '0 100%'}}>
				{STRIPE.map((c, i) => (
					<div key={i} style={{width: sw, height: '100%', background: `linear-gradient(180deg, ${c}, ${c} 60%, rgba(0,0,0,.12))`, backgroundColor: c}} />
				))}
			</div>
			{/* hạt + xước mòn */}
			<svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, mixBlendMode: 'multiply', opacity: 0.85}}>
				<rect width="100%" height="100%" filter="url(#o9-paper)" />
			</svg>
			<svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
				{scratch(seed, w, h, 46).map((s, i) => (
					<line key={i} x1={s.x1.toFixed(1)} y1={s.y1.toFixed(1)} x2={s.x2.toFixed(1)} y2={s.y2.toFixed(1)} stroke={s.light ? '#fff' : '#000'} strokeWidth={s.sw.toFixed(2)} opacity={(s.light ? s.o * 0.8 : s.o * 1.4).toFixed(2)} strokeLinecap="round" />
				))}
			</svg>
			{/* bóng khối: sáng cạnh trên, tối cạnh dưới */}
			<div style={{position: 'absolute', inset: 0, borderRadius: 7, background: 'linear-gradient(180deg, rgba(255,255,255,.2) 0%, rgba(255,255,255,.05) 16%, rgba(0,0,0,0) 45%, rgba(0,0,0,.3) 100%)', boxShadow: 'inset 0 2px 0 rgba(255,255,255,.3), inset 0 -3px 1px rgba(0,0,0,.55), inset 3px 0 2px rgba(255,255,255,.08)'}} />
			{/* đinh tán */}
			{[26, 62].map((x) => (
				<div key={x} style={{position: 'absolute', left: x - 8, top: h / 2 - 8 + (x === 26 ? -10 : 10), width: 16, height: 16, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #fbf6ea, #cfc7b2 55%, #7f7868)', boxShadow: '0 2px 3px rgba(0,0,0,.7), inset 0 -1px 1px rgba(0,0,0,.35)'}} />
			))}
		</div>
	);
});

/* ── BẢNG giấy kem: hạt giấy + loang + xơ + xước, ô kẻ in, nhãn đỏ gõ máy chữ, chữ điền tay mực xanh, con dấu ── */
const FIBERS = Array.from({length: 120}, (_, i) => {
	const x = rnd(i, 41) * BW;
	const y = rnd(i, 42) * BH;
	const a = rnd(i, 43) * 6.283;
	const l = 6 + rnd(i, 44) * 26;
	return {x1: x, y1: y, x2: x + Math.cos(a) * l, y2: y + Math.sin(a) * l, light: rnd(i, 45) < 0.4, o: 0.1 + rnd(i, 46) * 0.2};
});
const LONG = Array.from({length: 9}, (_, i) => {
	const x = rnd(i, 51) * BW;
	const y = rnd(i, 52) * BH;
	const a = (rnd(i, 53) - 0.5) * 1.4;
	const l = 90 + rnd(i, 54) * 260;
	return {x1: x, y1: y, x2: x + Math.cos(a) * l, y2: y + Math.sin(a) * l, o: 0.06 + rnd(i, 55) * 0.1};
});
const PRINT = '#1b1a18';
const lab: React.CSSProperties = {position: 'absolute', fontFamily: FUT, fontWeight: 700, fontStyle: 'italic', fontSize: 21, lineHeight: 1.3, letterSpacing: '0.07em', color: PRINT, whiteSpace: 'nowrap'};
const PaperBase = React.memo(() => (
	<>
		<div style={{position: 'absolute', inset: 0, background: 'linear-gradient(156deg, #f6efdd 0%, #ece3cd 48%, #d9cfb5 100%)'}} />
		<svg width={BW} height={BH} style={{position: 'absolute', left: 0, top: 0, mixBlendMode: 'multiply'}}>
			<rect width="100%" height="100%" filter="url(#o9-blotch)" opacity={0.2} />
			<rect width="100%" height="100%" filter="url(#o9-paper)" opacity={0.5} />
		</svg>
		{/* nắng trên-trái: giữa sáng, rìa tối (nằm DƯỚI mực in để chữ không bạc màu) */}
		<div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 72% 85% at 30% 20%, rgba(255,255,255,.55), rgba(255,255,255,0) 64%)'}} />
		<svg width={BW} height={BH} style={{position: 'absolute', left: 0, top: 0}}>
			{FIBERS.map((s, i) => (
				<line key={i} x1={s.x1.toFixed(1)} y1={s.y1.toFixed(1)} x2={s.x2.toFixed(1)} y2={s.y2.toFixed(1)} stroke={s.light ? '#fffdf5' : '#6b5a3a'} strokeWidth={0.8} opacity={s.o.toFixed(2)} strokeLinecap="round" />
			))}
			{LONG.map((s, i) => (
				<line key={'l' + i} x1={s.x1.toFixed(1)} y1={s.y1.toFixed(1)} x2={s.x2.toFixed(1)} y2={s.y2.toFixed(1)} stroke="#5a4a2c" strokeWidth={0.7} opacity={s.o.toFixed(2)} />
			))}
		</svg>
		{/* ô kẻ in */}
		{[92, 190, 284, 440].map((y) => (
			<div key={y} style={{position: 'absolute', left: 0, top: y, width: BW, height: 3, background: PRINT, opacity: 0.92}} />
		))}
		{[
			[330, 92, 98],
			[615, 92, 98],
			[450, 190, 94],
			[250, 284, 156],
		].map(([x, y, h]) => (
			<div key={x + '-' + y} style={{position: 'absolute', left: x, top: y, width: 3, height: h + 3, background: PRINT, opacity: 0.92}} />
		))}
		<div style={{...lab, left: 16, top: 101}}>PROD.</div>
		<div style={{...lab, left: 347, top: 101}}>SCENE</div>
		<div style={{...lab, left: 632, top: 101}}>TAKE</div>
		<div style={{...lab, left: 16, top: 199}}>ĐẠO DIỄN:</div>
		<div style={{...lab, left: 467, top: 199}}>MÁY QUAY:</div>
		<div style={{...lab, left: 16, top: 293}}>BẢN SAO:</div>
	</>
));
/** chữ điền tay: Futura Oblique mực xanh, hiện theo nét (quét trái → phải) */
const Hand: React.FC<{t: string; x: number; y: number; size: number; r: number; p: number}> = ({t, x, y, size, r, p}) =>
	p <= 0 ? null : (
		<div style={{position: 'absolute', left: x, top: y, fontFamily: FUT, fontWeight: 400, fontStyle: 'italic', fontSize: size, lineHeight: 1.3, color: INK, whiteSpace: 'nowrap', padding: '0 14px', transform: `rotate(${r}deg)`, clipPath: `inset(-10% ${(100 * (1 - p)).toFixed(1)}% -10% 0)`, mixBlendMode: 'multiply', opacity: 0.92}}>{t}</div>
	);
const LABEL = 'Dân làm content';
export const Board: React.FC<{f: number; casters: Caster[]; stamp: number; fresh: number; sweep: number}> = ({f, casters, stamp, fresh, sweep}) => {
	const n = Math.max(0, Math.min(LABEL.length, Math.floor(((f - 6) * 24) / 30)));
	const typing = f >= 5 && n < LABEL.length;
	const wr = (a: number, d = 6) => c01((f - a) / d);
	return (
		<div style={{position: 'absolute', inset: 0, borderRadius: 16, overflow: 'hidden', background: CREAM}}>
			<PaperBase />
			<Hand t="BẠN" x={104} y={106} size={62} r={-3} p={wr(10, 7)} />
			<Hand t="01" x={452} y={108} size={62} r={-2} p={wr(15, 5)} />
			<Hand t="01" x={728} y={106} size={62} r={-4} p={wr(19, 5)} />
			<Hand t="bạn" x={168} y={196} size={60} r={-2.5} p={wr(23, 6)} />
			<Hand t="AI" x={640} y={196} size={60} r={-3} p={wr(27, 5)} />
			<Hand t="0" x={128} y={300} size={104} r={-4} p={wr(31, 5)} />
			{/* nhãn đỏ dán, mép xù, chữ máy đánh chữ gõ dần */}
			<div style={{position: 'absolute', left: 24, top: 16, height: 60, width: 380, transform: 'rotate(-1.5deg)', filter: 'url(#o9-rough) drop-shadow(0 3px 3px rgba(60,20,10,.35))'}}>
				<div style={{position: 'absolute', inset: 0, background: `linear-gradient(175deg, #c92a1e, ${RED} 50%, #a01c13)`}} />
				<div style={{position: 'absolute', left: 17, top: 6, fontFamily: MONO, fontWeight: 700, fontSize: 38, lineHeight: 1.25, color: '#fff5ea', whiteSpace: 'pre'}}>
					{LABEL.slice(0, n)}
					{typing ? <span style={{display: 'inline-block', width: 20, height: 36, background: '#fff7ee', verticalAlign: '-6px', marginLeft: 2, opacity: f % 4 < 3 ? 0.95 : 0.3}} /> : null}
				</div>
			</div>
			{/* con dấu đỏ BẢN GỐC: mực loang, nhân màu lên giấy */}
			{stamp > 0
				? [stamp, fresh * 0.6].map((o, j) =>
						o < 0.02 ? null : (
							<div key={j} style={{position: 'absolute', left: STAMP.x - BX - STAMP.w / 2, top: STAMP.y - STAMP.h / 2, width: STAMP.w, height: STAMP.h, transform: `rotate(${STAMP.r}deg)`, filter: 'url(#o9-ink)', mixBlendMode: 'multiply', opacity: o}}>
								<div style={{position: 'absolute', inset: 0, border: `9px solid ${RED}`, borderRadius: 16}} />
								<div style={{position: 'absolute', inset: 15, border: `3px solid ${RED}`, borderRadius: 8}} />
								<div style={{position: 'absolute', left: 0, right: 0, top: 13, textAlign: 'center', fontFamily: FUT, fontWeight: 900, fontSize: 92, lineHeight: 1.3, letterSpacing: '0.04em', color: RED, whiteSpace: 'nowrap'}}>BẢN GỐC</div>
								{[0, 1, 2, 3, 4, 5, 6].map((i) => (
									<div key={i} style={{position: 'absolute', left: rnd(i, 61) * (STAMP.w + 50) - 25, top: rnd(i, 62) < 0.5 ? -16 - rnd(i, 63) * 10 : STAMP.h + 6 + rnd(i, 63) * 10, width: 4 + rnd(i, 64) * 6, height: 4 + rnd(i, 65) * 5, borderRadius: '50%', background: RED}} />
								))}
							</div>
						),
					)
				: null}
			{/* vệt sáng trôi chậm qua mặt giấy */}
			<div style={{position: 'absolute', left: -500, top: -100, width: 420, height: BH + 200, background: 'linear-gradient(90deg, transparent, rgba(255,250,235,.5) 50%, transparent)', transform: `translateX(${sweep.toFixed(1)}px) skewX(-18deg)`, mixBlendMode: 'soft-light'}} />
			<Shadows list={casters} z0={0} ox={BX} oy={0} tint="46,28,8" />
			<div style={{position: 'absolute', inset: 0, borderRadius: 16, boxShadow: 'inset 0 0 70px rgba(110,84,40,.2), inset 0 2px 0 rgba(255,255,255,.75), inset 2px 0 0 rgba(255,255,255,.35), inset 0 -3px 0 rgba(96,80,48,.5), inset -3px 0 0 rgba(96,80,48,.3)'}} />
		</div>
	);
};

/* ── THẺ PHIM: khung phim đen có lỗ răng + ô màu cấp độ + badge PNG ── */
const HOLES = Array.from({length: 10}, (_, i) => 11 + i * 24);
export const FilmCard = React.memo<{k: number; g: number}>(({k, g}) => {
	const l = LV[k];
	return (
		<div style={{position: 'absolute', inset: 0, borderRadius: 7, background: 'linear-gradient(160deg, #1a1a1b, #070707)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.28), inset 0 -2px 0 rgba(0,0,0,.8), inset 1px 0 0 rgba(255,255,255,.1)'}}>
			{[6, CARD.h - 17].map((y) => (
				<React.Fragment key={y}>
					{HOLES.map((x) => (
						<div key={x} style={{position: 'absolute', left: x, top: y, width: 13, height: 10, borderRadius: 2.5, background: '#efe8d6', boxShadow: 'inset 0 1px 1px rgba(0,0,0,.45)'}} />
					))}
				</React.Fragment>
			))}
			<div style={{position: 'absolute', left: 12, top: 24, width: CARD.w - 24, height: CARD.h - 48, borderRadius: 5, overflow: 'hidden', background: `linear-gradient(150deg, ${l.c}, ${l.c2})`, boxShadow: 'inset 0 0 22px rgba(0,0,0,.28)'}}>
				<div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
					<Img src={staticFile(l.img)} style={{width: l.w, height: l.w / l.ar, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,.3))'}} />
				</div>
				<div style={{position: 'absolute', inset: 0, background: 'linear-gradient(118deg, rgba(255,255,255,.3) 0%, rgba(255,255,255,.06) 30%, rgba(255,255,255,0) 46%)'}} />
				{/* vệt bóng phim lướt qua (g = vị trí px) */}
				<div style={{position: 'absolute', top: -20, bottom: -20, left: -130, width: 84, background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.24), rgba(255,255,255,0))', transform: `translateX(${g.toFixed(1)}px) skewX(-22deg)`}} />
			</div>
		</div>
	);
});

/* ── DẢI PHIM âm bản nằm trên bàn (vật phụ tạo lớp: luồn dưới bảng, bị bóng bảng đè) ── */
export const FilmStrip = React.memo<{w: number}>(({w}) => (
	<div style={{position: 'absolute', inset: 0, borderRadius: 3, background: 'linear-gradient(180deg, #4a3423 0%, #33241a 45%, #251a12 100%)', boxShadow: '5px 9px 14px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,225,190,.22), inset 0 -1px 0 rgba(0,0,0,.6)', overflow: 'hidden'}}>
		<div style={{position: 'absolute', left: 0, top: 8, width: w, height: 12, backgroundImage: 'repeating-linear-gradient(90deg, #0d0b0a 0 15px, rgba(0,0,0,0) 15px 27px)'}} />
		<div style={{position: 'absolute', left: 0, bottom: 8, width: w, height: 12, backgroundImage: 'repeating-linear-gradient(90deg, #0d0b0a 0 15px, rgba(0,0,0,0) 15px 27px)'}} />
		<div style={{position: 'absolute', left: 9, top: 28, right: 0, bottom: 28, backgroundImage: 'repeating-linear-gradient(90deg, rgba(150,104,58,.5) 0 148px, rgba(0,0,0,0) 148px 162px)'}} />
		<div style={{position: 'absolute', left: 9, top: 28, right: 0, bottom: 28, backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,214,160,.16) 0 40px, rgba(0,0,0,.12) 70px, rgba(255,214,160,.05) 148px, rgba(0,0,0,0) 148px 162px)'}} />
		<div style={{position: 'absolute', inset: 0, background: 'linear-gradient(176deg, rgba(255,235,205,.2) 0%, rgba(255,235,205,0) 38%, rgba(0,0,0,.25) 100%)'}} />
	</div>
));

/* ── CÁN DẤU (nhìn từ trên): đế gỗ + núm tròn xếp tầng theo z thật → lộ khối khi lệch tâm phối cảnh ── */
export const Stamper: React.FC<{x: number; y: number; z: number; r: number; blur: number}> = ({x, y, z, r, blur}) => {
	const W = STAMP.w + 56;
	const H = STAMP.h + 50;
	return (
		<>
			{[0, 1, 2, 3].map((i) => (
				<Leaf key={i} x={x} y={y} z={z + i * 9} w={W - i * 5} h={H - i * 5} r={r} blur={blur}>
					<div style={{position: 'absolute', inset: 0, borderRadius: 18, background: i < 3 ? `linear-gradient(170deg, ${['#2a170b', '#3a2212', '#4a2c18'][i]}, #1c0f07)` : 'linear-gradient(165deg, #7a4d2b 0%, #5b3519 45%, #3c2110 100%)', boxShadow: i === 3 ? 'inset 0 2px 0 rgba(255,220,170,.4), inset 0 -3px 0 rgba(0,0,0,.45), inset 3px 0 0 rgba(255,220,170,.12)' : undefined}}>
						{i === 3 ? <div style={{position: 'absolute', inset: 0, borderRadius: 18, backgroundImage: 'repeating-linear-gradient(92deg, rgba(0,0,0,0) 0 9px, rgba(30,14,4,.2) 9px 11px, rgba(0,0,0,0) 11px 23px, rgba(255,210,160,.07) 23px 25px)'}} /> : null}
					</div>
				</Leaf>
			))}
			{/* đai đồng */}
			<Leaf x={x} y={y} z={z + 38} w={214} h={214} r={r} blur={blur}>
				<div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: 'radial-gradient(circle at 36% 30%, #f3d48a, #b98a35 55%, #6c4a17)', boxShadow: '0 10px 22px rgba(0,0,0,.55)'}} />
			</Leaf>
			{/* núm gỗ: 8 tầng */}
			{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
				<Leaf key={'k' + i} x={x} y={y} z={z + 48 + i * 22} w={176 + i * 3} h={176 + i * 3} r={r} blur={blur * (1 + i * 0.08)}>
					<div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: i < 7 ? `rgb(${52 + i * 9},${28 + i * 5},${12 + i * 2})` : 'radial-gradient(circle at 36% 30%, #c98d57 0%, #8d5a30 38%, #5a3519 75%, #44260f 100%)', boxShadow: i === 7 ? 'inset 0 0 0 3px rgba(255,220,170,.14), inset 0 -8px 14px rgba(0,0,0,.35)' : undefined}} />
				</Leaf>
			))}
		</>
	);
};

/* ── icon khung ngắm (SVG nét mảnh) ── */
const st = {stroke: '#fff', strokeWidth: 2.2, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
export const Icon: React.FC<{kind: 'flash' | 'chev' | 'live' | 'timer' | 'filter' | 'flip'; size?: number; o?: number; rot?: number}> = ({kind, size = 44, o = 0.85, rot = 0}) => (
	<svg width={size} height={size} viewBox="-22 -22 44 44" style={{opacity: o, transform: rot ? `rotate(${rot}deg)` : undefined, display: 'block'}}>
		{kind === 'flash' ? (
			<>
				<circle r={17} {...st} />
				<path d="M2,-10 L-5,2 H0 L-2,10 L5,-2 H0 Z" {...st} strokeWidth={1.8} />
				<path d="M-12,-12 L12,12" {...st} />
			</>
		) : kind === 'chev' ? (
			<>
				<circle r={17} fill="rgba(255,255,255,.12)" />
				<path d="M-7,3.5 L0,-3.5 L7,3.5" {...st} strokeWidth={2.6} />
			</>
		) : kind === 'live' ? (
			<>
				<circle r={5} {...st} />
				<circle r={11} {...st} />
				<circle r={17} {...st} strokeDasharray="1.2 4.2" />
			</>
		) : kind === 'timer' ? (
			<>
				<circle r={16} {...st} />
				<path d="M0,0 L0,-9 M0,0 L6,4" {...st} />
				<path d="M-4,-20 H4" {...st} />
			</>
		) : kind === 'filter' ? (
			<>
				<circle cx={0} cy={-6} r={10} {...st} />
				<circle cx={-7} cy={6} r={10} {...st} />
				<circle cx={7} cy={6} r={10} {...st} />
			</>
		) : (
			<>
				<path d="M-12,-3 A12.5,12.5 0 0 1 11,-6" {...st} />
				<path d="M12,3 A12.5,12.5 0 0 1 -11,6" {...st} />
				<path d="M11,-13 V-6 H4" {...st} />
				<path d="M-11,13 V6 H-4" {...st} />
			</>
		)}
	</svg>
);
