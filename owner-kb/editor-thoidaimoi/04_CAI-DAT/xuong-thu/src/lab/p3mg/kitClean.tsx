// PHASE 3 · v3 (đợt QC 3) — hướng "HIỆN ĐẠI · PREMIUM · CLEAN như Apple" (Việt QC2: texture đậm quá → dramatic; cuộn phim + timeline vẽ VECTOR chi tiết).
// Ref Pinterest "apple style clean motion": Apple Creator Studio (clip timeline = khối bo góc màu đặc, thanh tên mảnh, nốt/waveform vẽ vector
// bên trong, glow mềm cùng màu, nền đen trơn) + iPhone "this is the iPhone" (khung, ngoặc, thước vạch có số + dấu ^, chú thích nét mảnh).
// Không ảnh texture: nền gradient sâu + lưới hairline ở xa + quầng sáng mềm; kính mờ; vệt sáng mảnh thay light leak.
import React from 'react';
import {C, FONT, H, W} from './kit';
import type {Cam} from './kit3d';

export const CL = {
	bgA: '#0B2A2F', bgB: '#061A1E', bgC: '#020A0C',
	hair: 'rgba(243,239,231,0.30)', hair2: 'rgba(243,239,231,0.10)',
	cream: '#F3EFE7', ink: '#0C2B30',
};
export const rnd = (i: number, s = 1) => {
	const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453;
	return x - Math.floor(x);
};
const pad = (n: number) => String(n).padStart(2, '0');

// ---------- NỀN ----------
export const SpaceBg: React.FC<{f: number; hx?: number; hy?: number}> = ({f, hx = 0.56, hy = 0.4}) => {
	const s = f / 30;
	const ox = hx * 100 + 4 * Math.sin((2 * Math.PI * s) / 9), oy = hy * 100 + 3 * Math.sin((2 * Math.PI * s) / 11 + 1);
	return (
		<>
			<div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 85% 80% at ${hx * 100}% ${hy * 100}%, ${CL.bgA} 0%, ${CL.bgB} 52%, ${CL.bgC} 100%)`}} />
			<div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 30% 34% at ${ox}% ${oy}%, rgba(95,179,182,0.16) 0%, rgba(95,179,182,0) 100%)`}} />
		</>
	);
};
export const CreamBg: React.FC = () => <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 90% 85% at 50% 42%, #F7F3EA 0%, #EAE3D5 70%, #DED5C4 100%)'}} />;
export const Vig: React.FC<{k?: number; light?: boolean}> = ({k = 1, light}) => <div style={{position: 'absolute', inset: 0, boxShadow: `inset 0 0 280px 40px rgba(${light ? '120,100,70' : '0,0,0'},${(light ? 0.16 : 0.5) * k})`}} />;

// lưới hairline phẳng nằm xa trong không gian (đặt trong <Layer>), mờ dần ra rìa
export const GridPlane: React.FC<{dark?: boolean; op?: number}> = ({dark, op = 1}) => {
	const c1 = dark ? 'rgba(12,43,48,0.07)' : 'rgba(243,239,231,0.05)', c2 = dark ? 'rgba(12,43,48,0.13)' : 'rgba(243,239,231,0.10)';
	const m = 'radial-gradient(ellipse 50% 50% at 50% 50%, #000 30%, transparent 75%)';
	return (
		<svg width={W * 3} height={H * 3} style={{position: 'absolute', left: -W, top: -H, opacity: op, WebkitMaskImage: m, maskImage: m}}>
			<defs>
				<pattern id={`g${dark ? 'd' : 'l'}`} width="80" height="80" patternUnits="userSpaceOnUse">
					<path d="M 80 0 L 0 0 0 80" fill="none" stroke={c1} strokeWidth="1" />
				</pattern>
				<pattern id={`G${dark ? 'd' : 'l'}`} width="400" height="400" patternUnits="userSpaceOnUse">
					<rect width="400" height="400" fill={`url(#g${dark ? 'd' : 'l'})`} />
					<path d="M 400 0 L 0 0 0 400" fill="none" stroke={c2} strokeWidth="1.4" />
					<path d="M -6 0 L 6 0 M 0 -6 L 0 6" stroke={c2} strokeWidth="2" transform="translate(0,0)" />
				</pattern>
			</defs>
			<rect width={W * 3} height={H * 3} fill={`url(#G${dark ? 'd' : 'l'})`} />
		</svg>
	);
};

// vật đặt trong không gian (tâm x,y,z), tự nhoè theo độ sâu — như Tex nhưng chứa vector
export const Obj: React.FC<{w: number; h: number; x?: number; y?: number; z: number; rx?: number; ry?: number; rz?: number; op?: number; cam?: Cam; dof?: number; children: React.ReactNode}> = ({w, h, x = 0, y = 0, z, rx = 0, ry = 0, rz = 0, op = 1, cam, dof = 0, children}) => {
	const blur = cam && dof ? Math.min(14, Math.abs(z - cam.focus) * 0.011 * dof) : 0;
	return (
		<div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `translateZ(${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`, opacity: op, filter: blur > 0.4 ? `blur(${blur.toFixed(1)}px)` : undefined}}>
			{children}
		</div>
	);
};

// ---------- DẢI PHIM VECTOR CHI TIẾT: thân phim tối bóng, lỗ răng cưa bo góc được rọi sáng, khung hình có cảnh trừu tượng, số mép phim ----------
const FR = [
	['#2E7C82', '#0F3439', 0.55], ['#C98A4E', '#4A2A18', 0.35], ['#4FA3A8', '#163F44', 0.3], ['#1F5A60', '#0A2327', 0.7],
	['#E3B35F', '#6A3F1E', 0.6], ['#3C6F8C', '#12293A', 0.45],
] as const;
export const FilmStrip: React.FC<{len: number; th: number; off?: number; seed?: number}> = ({len, th, off = 0, seed = 1}) => {
	const m = th * 0.17, fh = th - 2 * m, fw = fh * 1.36, gap = th * 0.08, pitch = fw + gap;
	const hp = th * 0.125, hw = th * 0.072, hh = th * 0.078;
	const o = ((off % pitch) + pitch) % pitch, oh = ((off % hp) + hp) % hp, base = Math.floor(off / pitch);
	const id = `fs${seed}`;
	const nF = Math.ceil(len / pitch) + 2, nH = Math.ceil(len / hp) + 2;
	return (
		<svg width={len} height={th} viewBox={`0 0 ${len} ${th}`} style={{display: 'block', overflow: 'visible'}}>
			<defs>
				<linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#1A3236" />
					<stop offset="0.5" stopColor="#0A1A1D" />
					<stop offset="1" stopColor="#152B2F" />
				</linearGradient>
				{FR.map(([a, b], i) => (
					<linearGradient key={i} id={`${id}f${i}`} x1="0" y1="0" x2="0.4" y2="1">
						<stop offset="0" stopColor={a} />
						<stop offset="1" stopColor={b} />
					</linearGradient>
				))}
				<clipPath id={`${id}c`}>
					<rect width={len} height={th} rx={th * 0.05} />
				</clipPath>
			</defs>
			<g clipPath={`url(#${id}c)`}>
				<rect width={len} height={th} fill={`url(#${id}b)`} />
				{Array.from({length: nH}, (_, i) => {
					const x = i * hp - oh;
					return (
						<g key={i}>
							<rect x={x} y={m * 0.28} width={hw} height={hh} rx={hh * 0.3} fill="rgba(243,239,231,0.86)" />
							<rect x={x} y={th - m * 0.28 - hh} width={hw} height={hh} rx={hh * 0.3} fill="rgba(243,239,231,0.86)" />
						</g>
					);
				})}
				<line x1={0} x2={len} y1={m - 1.5} y2={m - 1.5} stroke="rgba(255,255,255,0.10)" />
				<line x1={0} x2={len} y1={th - m + 1.5} y2={th - m + 1.5} stroke="rgba(255,255,255,0.10)" />
				{Array.from({length: nF}, (_, i) => {
					const k = i + base, x = i * pitch - o + gap / 2, P = FR[((k % FR.length) + FR.length) % FR.length];
					const sx = fw * (0.25 + 0.5 * rnd(k, seed)), sy = fh * (0.25 + 0.3 * rnd(k + 7, seed)), hz = fh * (0.58 + 0.2 * rnd(k + 3, seed));
					return (
						<g key={i} transform={`translate(${x},${m})`}>
							<rect width={fw} height={fh} rx={th * 0.025} fill={`url(#${id}f${((k % FR.length) + FR.length) % FR.length})`} />
							<circle cx={sx} cy={sy} r={fh * 0.12} fill="rgba(255,244,214,0.5)" />
							<circle cx={sx} cy={sy} r={fh * 0.24} fill="rgba(255,244,214,0.10)" />
							<path d={`M 0 ${hz} C ${fw * 0.3} ${hz - fh * 0.08}, ${fw * 0.6} ${hz + fh * 0.06}, ${fw} ${hz - fh * 0.04} L ${fw} ${fh} L 0 ${fh} Z`} fill="rgba(2,12,14,0.35)" />
							<rect width={fw} height={fh} rx={th * 0.025} fill="none" stroke="rgba(255,255,255,0.16)" />
							<path d={`M ${fw * 0.08} 0 L ${fw * 0.32} 0 L 0 ${fh * 0.55} L 0 ${fh * 0.2} Z`} fill="rgba(255,255,255,0.06)" />
							{k % 2 === 0 && (
								<g fill="rgba(244,199,15,0.62)">
									<path d={`M 2 ${-m * 0.36 - th * 0.045} l ${th * 0.04} ${th * 0.022} l ${-th * 0.04} ${th * 0.022} Z`} />
									<text x={2 + th * 0.07} y={-m * 0.36} fontFamily={FONT} fontSize={th * 0.058} letterSpacing="0.06em">
										{`${12 + (k >> 1)}${k % 4 ? 'a' : ''}`}
									</text>
								</g>
							)}
						</g>
					);
				})}
			</g>
			<rect width={len} height={th} rx={th * 0.05} fill="none" stroke="rgba(255,255,255,0.18)" />
		</svg>
	);
};

// ---------- TIMELINE VECTOR kiểu app dựng của Apple ----------
const PAL = {
	teal: {a: '#3E979D', b: '#1E5F66', hd: '#6CC0C3', fg: 'rgba(232,252,250,0.92)', gl: 'rgba(80,180,185,0.42)', ink: 'rgba(225,250,248,0.55)'},
	blue: {a: '#4688AB', b: '#1E4E6B', hd: '#79B4D0', fg: 'rgba(232,244,252,0.92)', gl: 'rgba(90,160,200,0.40)', ink: 'rgba(225,240,250,0.55)'},
	y: {a: '#F7D13A', b: '#C99A06', hd: '#FFE68A', fg: 'rgba(70,46,0,0.85)', gl: 'rgba(244,199,15,0.48)', ink: 'rgba(110,74,0,0.5)'},
	dim: {a: '#2B5459', b: '#16363A', hd: '#3F7176', fg: 'rgba(205,230,230,0.7)', gl: 'rgba(0,0,0,0)', ink: 'rgba(190,225,225,0.32)'},
};
export type ClipT = {x0: number; x1: number; kind: 'video' | 'audio'; col: keyof typeof PAL; name?: string; op?: number; dx?: number; dy?: number; glow?: number; seed?: number; thumb?: (i: number, w: number, h: number) => React.ReactNode};
export const Clip: React.FC<{c: ClipT; top: number; h: number}> = ({c, top, h}) => {
	const p = PAL[c.col], w = Math.max(0, c.x1 - c.x0), hd = Math.max(15, Math.round(h * 0.2)), bh = h - hd, seed = c.seed ?? 1;
	const tw = bh * 1.3;
	return (
		<div style={{position: 'absolute', left: c.x0 + (c.dx ?? 0), top: top + (c.dy ?? 0), width: w, height: h, borderRadius: Math.min(11, h * 0.16), overflow: 'hidden', opacity: c.op ?? 1, background: `linear-gradient(180deg, ${p.a}, ${p.b})`, boxShadow: `0 0 ${26 * (c.glow ?? 1)}px ${p.gl}, inset 0 1px 0 rgba(255,255,255,0.38), inset 0 0 0 1px rgba(255,255,255,0.16)`}}>
			<div style={{position: 'absolute', left: 0, top: 0, right: 0, height: hd, background: `linear-gradient(180deg, ${p.hd}, rgba(255,255,255,0))`, opacity: 0.55}} />
			{c.name && <div style={{position: 'absolute', left: 9, top: hd * 0.16, font: `${Math.round(hd * 0.66)}px ${FONT}`, color: p.fg, whiteSpace: 'pre', letterSpacing: '0.02em'}}>{c.name}</div>}
			{c.kind === 'video' ? (
				<div style={{position: 'absolute', left: 0, top: hd, right: 0, bottom: 0, display: 'flex', gap: 2, padding: '3px 3px', boxSizing: 'border-box'}}>
					{Array.from({length: Math.ceil(w / tw) + 1}, (_, i) => (
						<div key={i} style={{flex: `0 0 ${tw - 2}px`, height: '100%', borderRadius: 4, overflow: 'hidden', position: 'relative', background: `linear-gradient(160deg, rgba(255,255,255,0.20), rgba(0,0,0,0.25))`}}>
							{c.thumb ? c.thumb(i, tw - 2, bh - 6) : (
								<svg width={tw - 2} height={bh - 6} style={{position: 'absolute', inset: 0}}>
									<circle cx={(tw - 2) * (0.3 + 0.4 * rnd(i, seed))} cy={(bh - 6) * 0.38} r={(bh - 6) * 0.13} fill="rgba(255,248,226,0.45)" />
									<path d={`M 0 ${(bh - 6) * 0.72} Q ${(tw - 2) * 0.5} ${(bh - 6) * (0.55 + 0.2 * rnd(i + 2, seed))} ${tw - 2} ${(bh - 6) * 0.7} L ${tw - 2} ${bh} L 0 ${bh} Z`} fill="rgba(0,20,24,0.35)" />
								</svg>
							)}
						</div>
					))}
				</div>
			) : (
				<svg width={w} height={bh} style={{position: 'absolute', left: 0, top: hd}}>
					{Array.from({length: Math.floor(w / 4)}, (_, i) => {
						const a = (0.18 + 0.82 * Math.abs(Math.sin(i * 0.23 + seed) * Math.cos(i * 0.071 + seed * 2))) * (0.55 + 0.45 * rnd(i, seed));
						const hh = Math.max(1.5, a * (bh - 8) * 0.5);
						return <rect key={i} x={i * 4 + 1} y={bh / 2 - hh} width={2} height={hh * 2} rx={1} fill={p.ink} />;
					})}
					<line x1={0} x2={w} y1={bh / 2} y2={bh / 2} stroke={p.ink} strokeWidth={0.8} />
				</svg>
			)}
		</div>
	);
};

// thước thời gian: vạch nhỏ / vạch lớn có số timecode, dấu ^ dưới đầu đọc (ref iPhone "2020 · 2025 ^ · 2030")
export const Ruler: React.FC<{x0: number; x1: number; y: number; step?: number; sec0?: number; ph?: number; col?: string; phCol?: string}> = ({x0, x1, y, step = 12, sec0 = 7, ph, col = CL.hair, phCol = C.y}) => {
	const n = Math.floor((x1 - x0) / step);
	return (
		<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
			<line x1={x0} x2={x1} y1={y} y2={y} stroke={col} strokeWidth={1} />
			{Array.from({length: n + 1}, (_, i) => {
				const x = x0 + i * step, big = i % 10 === 0, mid = i % 5 === 0;
				return (
					<g key={i}>
						<line x1={x} x2={x} y1={y} y2={y - (big ? 14 : mid ? 9 : 5)} stroke={col} strokeWidth={big ? 1.3 : 1} />
						{big && <text x={x + 4} y={y - 18} fontFamily={FONT} fontSize={15} fill={col} letterSpacing="0.06em">{`00:${pad(sec0 + i / 10)}`}</text>}
					</g>
				);
			})}
			{ph !== undefined && <path d={`M ${ph - 6} ${y + 14} L ${ph} ${y + 6} L ${ph + 6} ${y + 14}`} fill="none" stroke={phCol} strokeWidth={1.6} strokeLinecap="round" />}
		</svg>
	);
};

export const Playhead: React.FC<{x: number; top: number; bottom: number; op?: number}> = ({x, top, bottom, op = 1}) => (
	<div style={{position: 'absolute', left: x - 1, top, width: 2, height: bottom - top, background: C.y, boxShadow: '0 0 10px rgba(244,199,15,0.8)', opacity: op}}>
		<div style={{position: 'absolute', left: -8, top: -20, width: 18, height: 16, borderRadius: 5, background: C.y, boxShadow: '0 0 12px rgba(244,199,15,0.7)'}} />
		<div style={{position: 'absolute', left: -5, top: -6, width: 0, height: 0, borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderTop: `7px solid ${C.y}`}} />
	</div>
);

// nhãn track bên trái (hairline + chữ nhỏ)
export const TrackLabel: React.FC<{x: number; y: number; t: string; col?: string}> = ({x, y, t, col = 'rgba(243,239,231,0.55)'}) => (
	<div style={{position: 'absolute', left: x, top: y, font: `20px ${FONT}`, color: col, letterSpacing: '0.04em', whiteSpace: 'pre'}}>{t}</div>
);

// ---------- KÍNH MỜ ----------
export const Glass: React.FC<{x: number; y: number; w: number; h: number; r?: number; op?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, r = 26, op = 1, style, children}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: r, overflow: 'hidden', opacity: op, background: 'linear-gradient(160deg, rgba(255,255,255,0.11), rgba(255,255,255,0.03) 60%)', border: '1px solid rgba(255,255,255,0.18)', boxShadow: '0 30px 80px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.28)', backdropFilter: 'blur(18px)', ...style}}>
		{children}
	</div>
);

// ---------- CHÚ THÍCH KỸ THUẬT (nét mảnh) ----------
export const Brackets: React.FC<{x: number; y: number; w: number; h: number; arm?: number; col?: string; op?: number}> = ({x, y, w, h, arm = 22, col = CL.hair, op = 1}) => (
	<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: op}}>
		<path d={`M ${x} ${y + arm} V ${y} H ${x + arm} M ${x + w - arm} ${y} H ${x + w} V ${y + arm} M ${x + w} ${y + h - arm} V ${y + h} H ${x + w - arm} M ${x + arm} ${y + h} H ${x} V ${y + h - arm}`} fill="none" stroke={col} strokeWidth={1.5} />
	</svg>
);
// đường kích thước: |←——— nhãn ———→|  (t = tiến độ vẽ 0..1)
export const Dim: React.FC<{x0: number; x1: number; y: number; label: string; t?: number; col?: string; vertical?: boolean}> = ({x0, x1, y, label, t = 1, col = CL.hair, vertical}) => {
	const L = (x1 - x0) * t, mid = x0 + (x1 - x0) / 2;
	return (
		<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: Math.min(1, t * 3)}}>
			<g transform={vertical ? `rotate(90 ${x0} ${y})` : undefined}>
				<line x1={x0} x2={x0} y1={y - 8} y2={y + 8} stroke={col} strokeWidth={1.4} />
				<line x1={x1} x2={x1} y1={y - 8} y2={y + 8} stroke={col} strokeWidth={1.4} opacity={t > 0.98 ? 1 : 0} />
				<line x1={mid - L / 2} x2={mid + L / 2} y1={y} y2={y} stroke={col} strokeWidth={1.2} />
				<text x={mid} y={y - 12} textAnchor="middle" fontFamily={FONT} fontSize={21} fill={col} letterSpacing="0.05em" opacity={t > 0.6 ? 1 : 0}>{label}</text>
			</g>
		</svg>
	);
};
// vòng ngắm lấy nét: vòng mảnh + vành vạch xoay + cung vàng
export const Reticle: React.FC<{cx: number; cy: number; r: number; f: number; t?: number; col?: string; arc?: number; spin?: number; arcCol?: string}> = ({cx, cy, r, f, t = 1, col = CL.hair, arc = 0.28, spin = 0.6, arcCol = C.y}) => {
	const C2 = 2 * Math.PI * r;
	return (
		<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: Math.min(1, t * 2)}}>
			<circle cx={cx} cy={cy} r={r} fill="none" stroke={col} strokeWidth={1.3} strokeDasharray={C2} strokeDashoffset={C2 * (1 - t)} transform={`rotate(-90 ${cx} ${cy})`} />
			<g transform={`rotate(${f * spin} ${cx} ${cy})`}>
				{Array.from({length: 72}, (_, i) => {
					const a = (i / 72) * 2 * Math.PI, l = i % 6 === 0 ? 12 : 6, r0 = r + 10;
					return <line key={i} x1={cx + Math.cos(a) * r0} y1={cy + Math.sin(a) * r0} x2={cx + Math.cos(a) * (r0 + l)} y2={cy + Math.sin(a) * (r0 + l)} stroke={col} strokeWidth={1} opacity={t > i / 72 ? 0.8 : 0} />;
				})}
			</g>
			<circle cx={cx} cy={cy} r={r - 14} fill="none" stroke={arcCol} strokeWidth={3} strokeLinecap="round" strokeDasharray={`${2 * Math.PI * (r - 14) * arc * t} ${2 * Math.PI * (r - 14)}`} transform={`rotate(${-90 + f * 1.4} ${cx} ${cy})`} style={{filter: `drop-shadow(0 0 6px ${arcCol})`}} />
			{[0, 90, 180, 270].map((d) => (
				<line key={d} x1={cx} y1={cy - r - 34} x2={cx} y2={cy - r - 22} stroke={col} strokeWidth={1.4} transform={`rotate(${d} ${cx} ${cy})`} />
			))}
		</svg>
	);
};

// vệt sáng mảnh quét chéo (thay light leak ảnh) — sạch, không loang
export const Sheen: React.FC<{amt: number; x?: number; warm?: boolean}> = ({amt, x = 0, warm}) =>
	amt > 0.01 ? (
		<div style={{position: 'absolute', left: -300 + x, top: -200, width: 520, height: H + 400, transform: 'rotate(18deg)', background: `linear-gradient(90deg, rgba(0,0,0,0), ${warm ? 'rgba(255,226,150,0.55)' : 'rgba(200,245,240,0.5)'} 50%, rgba(0,0,0,0))`, mixBlendMode: 'screen', opacity: amt, filter: 'blur(30px)'}} />
	) : null;
