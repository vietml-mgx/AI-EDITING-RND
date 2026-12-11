// PHASE 3 · v4 (đợt QC 5) — Việt CHỌN REF (12/11): r03 = 021 Flowz (cắt khớp chuyển động, vật bàn giao, đảo sáng↔tối mỗi cắt,
// xanh lá đậm ↔ bạc hà + lime) · r06 = 039 (nền than, chữ glow xanh lá, chữ ma khổng lồ nền, vật 3D xanh mờ tiền cảnh, cắt trên vật tiền cảnh,
// camera phao không bao giờ dừng) · r07 = 044 (nền teal nhiều lớp + VÒNG SÁNG MỜ teal/lime khổng lồ trôi, vật dẫn lime, chữ gõ theo từ, chữ theo
// cung, cung hairline, thẻ kính viền lime phát sáng, pha sáng kem-lime) · + ANIMATION 088 Apple Creator Studio (chữ tự diễn đúng nghĩa, chữ ↔ vật,
// vật chen giữa 2 từ, clip timeline khối màu đặc có glow). Bảng màu = của ref (bỏ teal P1 + vàng). Font: CHỈ Futura Regular của Việt, viết thường.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {FONT, W, H, clamp01, outC, outE} from './kit';
import {rnd} from './kitClean';
import {fadeIn, kf, pound, poundBlur} from './kf';

export const X = {
	d0: '#04140F', d1: '#07241D', d2: '#0A362A', d3: '#0B4738', d4: '#0D5847', char: '#13171A',
	tealL: '#0E967A', ring: '#0B7668', lime: '#C8E64B', limeD: '#90B637', glow: '#2BD378',
	g3a: '#10472A', g3b: '#1A7746', g3c: '#209658',
	ivory: '#E8EDE9', mint: '#EAF8EE', creamL: '#EBFBD7', cream: '#F8FCE6', ink: '#0A2A1F', inkK: '#12844A',
};
export const GLOW_G = '0 0 0.035em rgba(170,255,205,0.95), 0 0 0.1em rgba(43,211,120,0.8), 0 0 0.2em rgba(43,211,120,0.42)';
export const GLOW_IV = '0 0 0.12em rgba(232,237,233,0.18)';
const TAU = Math.PI * 2;

// ---------- NỀN TỐI 044/039: teal nhiều lớp, mép than ----------
export const DarkBg: React.FC<{hx?: number; hy?: number}> = ({hx = 0.5, hy = 0.42}) => (
	<>
		<div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 95% 90% at ${hx * 100}% ${hy * 100}%, ${X.d4} 0%, ${X.d3} 24%, ${X.d2} 48%, ${X.d1} 72%, ${X.d0} 100%)`}} />
		<div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 300px 70px rgba(12,16,18,0.62)'}} />
	</>
);
// ---------- NỀN SÁNG 044/021: kem-lime / bạc hà ----------
export const LightBg: React.FC<{hx?: number; hy?: number}> = ({hx = 0.5, hy = 0.4}) => (
	<>
		<div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 95% 90% at ${hx * 100}% ${hy * 100}%, ${X.cream} 0%, ${X.creamL} 50%, #D7F0CF 100%)`}} />
		<div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 260px 40px rgba(120,170,110,0.18)'}} />
	</>
);

// ---------- VÒNG SÁNG MỜ khổng lồ (donut defocus) trôi / phình theo sin chu kỳ lẻ — 044 ----------
export type RingT = {x: number; y: number; r: number; w: number; c: string; op: number; blur?: number; sp?: number; ph?: number};
export const Rings: React.FC<{f: number; items: RingT[]; amp?: number}> = ({f, items, amp = 1}) => (
	<>
		{items.map((g, i) => {
			const s = f / 30, sp = g.sp ?? 1, ph = g.ph ?? i * 1.7;
			const dx = amp * 22 * Math.sin((TAU * s) / (7 * sp) + ph), dy = amp * 16 * Math.sin((TAU * s) / (11 * sp) + ph * 2), sc = 1 + 0.05 * Math.sin((TAU * s) / (13 * sp) + ph);
			return <div key={i} style={{position: 'absolute', left: g.x - g.r + dx, top: g.y - g.r + dy, width: 2 * g.r, height: 2 * g.r, borderRadius: '50%', border: `${g.w}px solid ${g.c}`, opacity: g.op, filter: `blur(${g.blur ?? g.w * 0.65}px)`, transform: `scale(${sc})`, boxSizing: 'border-box'}} />;
		})}
	</>
);

// cung hairline cắt khung + chấm nhỏ chạy dọc cung — 044 / 039
export const Arcs: React.FC<{f: number; items: {cx: number; cy: number; r: number}[]; col?: string; dot?: string; op?: number}> = ({f, items, col = 'rgba(14,150,122,0.55)', dot = X.lime, op = 1}) => (
	<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: op}}>
		{items.map((a, i) => {
			const t = (f / 30) * (0.06 + 0.02 * i) + i * 0.31;
			return (
				<g key={i}>
					<circle cx={a.cx} cy={a.cy} r={a.r} fill="none" stroke={col} strokeWidth={1.3} />
					<circle cx={a.cx + a.r * Math.cos(TAU * t)} cy={a.cy + a.r * Math.sin(TAU * t)} r={3.2} fill={dot} style={{filter: `drop-shadow(0 0 4px ${dot})`}} />
				</g>
			);
		})}
	</svg>
);

// CHỮ MA khổng lồ hậu cảnh (tương phản ~1.2:1) — 039
export const GhostW: React.FC<{text: string; f: number; x: number; y: number; px: number; drift?: number; light?: boolean; op?: number}> = ({text, f, x, y, px, drift = 0.3, light, op = 1}) => (
	<div style={{position: 'absolute', left: x - f * drift, top: y - px * 0.8, font: `${px}px ${FONT}`, lineHeight: `${px}px`, letterSpacing: '-0.05em', whiteSpace: 'pre', color: light ? 'rgba(18,132,74,0.075)' : 'rgba(140,220,180,0.06)', filter: 'blur(3px)', opacity: op}}>{text}</div>
);

// DẤU CỘNG 3D xanh khối dày (đùn lớp) — đặt trong <Obj> để có DOF mờ — 039
export const Plus3D: React.FC<{s: number; rx: number; ry: number; rz: number; depth?: number}> = ({s, rx, ry, rz, depth = 0.3}) => {
	const L = 16, d = s * depth, t = s * 0.36;
	return (
		<div style={{position: 'absolute', inset: 0, perspective: 900}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: s, height: s, transformStyle: 'preserve-3d', transform: `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`}}>
				{Array.from({length: L}, (_, j) => {
					const k = L - 1 - j, front = k === 0, u = k / (L - 1);
					const col = front ? `linear-gradient(140deg, #3BC27A, ${X.g3c} 35%, ${X.g3b} 70%, #15603A)` : `rgb(${Math.round(16 + 10 * (1 - u))},${Math.round(71 + 44 * (1 - u))},${Math.round(42 + 22 * (1 - u))})`;
					const arm = (st: React.CSSProperties) => <div style={{position: 'absolute', borderRadius: t * 0.2, background: col, ...st}} />;
					return (
						<div key={k} style={{position: 'absolute', inset: 0, transform: `translateZ(${-d * u}px)`}}>
							{arm({left: (s - t) / 2, top: 0, width: t, height: s})}
							{arm({left: 0, top: (s - t) / 2, width: s, height: t})}
						</div>
					);
				})}
			</div>
		</div>
	);
};

// thẻ kính viền lime phát sáng — 044
export const GlassLime: React.FC<{x: number; y: number; w: number; h: number; r?: number; glow?: number; op?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, r = 26, glow = 1, op = 1, style, children}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: r, overflow: 'hidden', opacity: op, boxSizing: 'border-box', border: `2px solid rgba(200,230,75,${0.55 + 0.35 * glow})`, background: 'linear-gradient(150deg, rgba(255,255,255,0.10), rgba(255,255,255,0.02) 55%)', boxShadow: `0 0 ${22 * glow}px rgba(200,230,75,${0.4 * glow}), inset 0 0 ${18 * glow}px rgba(200,230,75,0.16), 0 30px 70px rgba(0,0,0,0.45)`, ...style}}>
		{children}
	</div>
);

// viên thuốc / chấm lime phát sáng — "bộ chữ cái" bàn giao của Flowz + vật dẫn 044
export const Pill: React.FC<{x: number; y: number; w: number; h: number; c?: string; glow?: number; op?: number; children?: React.ReactNode}> = ({x, y, w, h, c = X.lime, glow = 1, op = 1, children}) => (
	<div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: h / 2, background: `linear-gradient(180deg, #E4F78A, ${c} 55%, ${X.limeD})`, boxShadow: `0 0 ${18 * glow}px rgba(200,230,75,${0.55 * glow}), 0 0 ${50 * glow}px rgba(200,230,75,${0.25 * glow}), inset 0 1px 0 rgba(255,255,255,0.6)`, opacity: op, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
		{children}
	</div>
);

// ---------- DẢI PHIM nét mảnh (hairline) theo 044 ----------
export const FilmLine: React.FC<{len: number; th: number; off?: number; glowEvery?: number}> = ({len, th, off = 0, glowEvery = 3}) => {
	const m = th * 0.18, fh = th - 2 * m, fw = fh * 1.36, gap = th * 0.09, pitch = fw + gap, hp = th * 0.13, hw = th * 0.07, hh = th * 0.075;
	const o = ((off % pitch) + pitch) % pitch, oh = ((off % hp) + hp) % hp, base = Math.floor(off / pitch);
	return (
		<svg width={len} height={th} style={{display: 'block', overflow: 'visible'}}>
			<rect x={0.75} y={0.75} width={len - 1.5} height={th - 1.5} rx={th * 0.08} fill="rgba(7,36,29,0.55)" stroke="rgba(14,150,122,0.95)" strokeWidth={1.5} />
			<clipPath id={`fl${th}`}>
				<rect width={len} height={th} rx={th * 0.08} />
			</clipPath>
			<g clipPath={`url(#fl${th})`}>
				{Array.from({length: Math.ceil(len / hp) + 2}, (_, i) => (
					<g key={i}>
						<rect x={i * hp - oh} y={m * 0.3} width={hw} height={hh} rx={hh * 0.35} fill="rgba(200,230,75,0.10)" stroke="rgba(14,150,122,0.9)" strokeWidth={1} />
						<rect x={i * hp - oh} y={th - m * 0.3 - hh} width={hw} height={hh} rx={hh * 0.35} fill="rgba(200,230,75,0.10)" stroke="rgba(14,150,122,0.9)" strokeWidth={1} />
					</g>
				))}
				{Array.from({length: Math.ceil(len / pitch) + 2}, (_, i) => {
					const k = i + base, hot = ((k % glowEvery) + glowEvery) % glowEvery === 0;
					return (
						<g key={i} transform={`translate(${i * pitch - o + gap / 2},${m})`}>
							<rect width={fw} height={fh} rx={th * 0.04} fill={hot ? 'rgba(200,230,75,0.16)' : 'rgba(14,150,122,0.16)'} stroke={hot ? 'rgba(200,230,75,0.95)' : 'rgba(14,150,122,0.7)'} strokeWidth={hot ? 1.6 : 1} style={hot ? {filter: 'drop-shadow(0 0 5px rgba(200,230,75,0.8))'} : undefined} />
							<circle cx={fw * (0.3 + 0.4 * rnd(k, 3))} cy={fh * 0.4} r={fh * 0.1} fill="none" stroke={hot ? 'rgba(200,230,75,0.7)' : 'rgba(14,150,122,0.6)'} strokeWidth={1} />
						</g>
					);
				})}
			</g>
		</svg>
	);
};

// ---------- CLIP TIMELINE khối màu đặc có glow (088) — bảng màu của ref chọn ----------
const XP = {
	lime: {a: '#D9F06A', b: '#A9CB33', hd: '#F1FAB8', ink: 'rgba(48,66,0,0.5)', gl: 'rgba(200,230,75,0.55)', fg: 'rgba(36,52,0,0.85)'},
	green: {a: '#46E08F', b: '#1FAE62', hd: '#A6F4C8', ink: 'rgba(0,56,28,0.45)', gl: 'rgba(43,211,120,0.5)', fg: 'rgba(0,48,22,0.85)'},
	teal: {a: '#17AE8E', b: '#0B7668', hd: '#66D8C1', ink: 'rgba(222,255,246,0.5)', gl: 'rgba(14,150,122,0.5)', fg: 'rgba(232,255,249,0.92)'},
	dim: {a: '#165A4B', b: '#0C3A30', hd: '#227561', ink: 'rgba(190,240,225,0.32)', gl: 'rgba(0,0,0,0)', fg: 'rgba(205,242,230,0.7)'},
	// LOOK TIMELINE r10 (088 Apple Creator Studio, Việt chọn 12/11): khối màu tươi kiểu Logic/Final Cut, nốt / waveform TRẮNG, glow cùng màu
	agreen: {a: '#72DB5E', b: '#3FA332', hd: '#C2F4B4', ink: 'rgba(255,255,255,0.88)', gl: 'rgba(104,214,84,0.62)', fg: 'rgba(255,255,255,0.95)'},
	apurple: {a: '#B672F0', b: '#7C36C5', hd: '#DDBBFA', ink: 'rgba(255,255,255,0.88)', gl: 'rgba(170,92,236,0.62)', fg: 'rgba(255,255,255,0.95)'},
	apink: {a: '#DC4A8E', b: '#98275C', hd: '#F3A8CA', ink: 'rgba(255,255,255,0.82)', gl: 'rgba(220,74,142,0.55)', fg: 'rgba(255,255,255,0.92)'},
	aorange: {a: '#F7A256', b: '#C5691F', hd: '#FCD6AE', ink: 'rgba(255,255,255,0.88)', gl: 'rgba(247,162,86,0.6)', fg: 'rgba(255,255,255,0.95)'},
};
// track vào kiểu r10: trồi lên từ dưới (ease-out 7f), loé glow mạnh rồi dịu — các track xếp tầng lần lượt
export const trackIn = (f: number, at: number) => ({
	dy: kf(f, [[at - 1, 34, 'out'], [at + 6, 0]]),
	op: kf(f, [[at - 1, 0, 'out'], [at + 2, 1]]),
	glow: kf(f, [[at - 1, 2.6, 'out'], [at + 10, 1]]),
});
export type XClipT = {x0: number; x1: number; kind: 'video' | 'audio' | 'notes'; col: keyof typeof XP; name?: string; op?: number; dx?: number; dy?: number; glow?: number; seed?: number; thumb?: (i: number, w: number, h: number) => React.ReactNode};
export const XClip: React.FC<{c: XClipT; top: number; h: number}> = ({c, top, h}) => {
	const p = XP[c.col], w = Math.max(0, c.x1 - c.x0), hd = Math.max(15, Math.round(h * 0.2)), bh = h - hd, seed = c.seed ?? 1, tw = bh * 1.3;
	return (
		<div style={{position: 'absolute', left: c.x0 + (c.dx ?? 0), top: top + (c.dy ?? 0), width: w, height: h, borderRadius: Math.min(11, h * 0.16), overflow: 'hidden', opacity: c.op ?? 1, background: `linear-gradient(180deg, ${p.a}, ${p.b})`, boxShadow: `0 0 ${26 * (c.glow ?? 1)}px ${p.gl}, inset 0 1px 0 rgba(255,255,255,0.45), inset 0 0 0 1px rgba(255,255,255,0.18)`}}>
			<div style={{position: 'absolute', left: 0, top: 0, right: 0, height: hd, background: `linear-gradient(180deg, ${p.hd}, rgba(255,255,255,0))`, opacity: 0.6}} />
			{c.name && <div style={{position: 'absolute', left: 9, top: hd * 0.14, font: `${Math.round(hd * 0.66)}px ${FONT}`, color: p.fg, whiteSpace: 'pre'}}>{c.name}</div>}
			{c.kind === 'video' ? (
				<div style={{position: 'absolute', left: 0, top: hd, right: 0, bottom: 0, display: 'flex', gap: 2, padding: 3, boxSizing: 'border-box'}}>
					{Array.from({length: Math.ceil(w / tw) + 1}, (_, i) => (
						<div key={i} style={{flex: `0 0 ${tw - 2}px`, height: '100%', borderRadius: 4, overflow: 'hidden', position: 'relative', background: 'linear-gradient(160deg, rgba(255,255,255,0.22), rgba(0,0,0,0.22))'}}>
							{c.thumb ? c.thumb(i, tw - 2, bh - 6) : (
								<svg width={tw - 2} height={bh - 6} style={{position: 'absolute', inset: 0}}>
									<circle cx={(tw - 2) * (0.3 + 0.4 * rnd(i, seed))} cy={(bh - 6) * 0.4} r={(bh - 6) * 0.13} fill="rgba(255,255,255,0.5)" />
									<path d={`M 0 ${(bh - 6) * 0.74} Q ${(tw - 2) * 0.5} ${(bh - 6) * (0.56 + 0.2 * rnd(i + 2, seed))} ${tw - 2} ${(bh - 6) * 0.7} L ${tw - 2} ${bh} L 0 ${bh} Z`} fill="rgba(0,30,20,0.3)" />
								</svg>
							)}
						</div>
					))}
				</div>
			) : c.kind === 'audio' ? (
				<svg width={w} height={bh} style={{position: 'absolute', left: 0, top: hd}}>
					{Array.from({length: Math.floor(w / 4)}, (_, i) => {
						const a = (0.18 + 0.82 * Math.abs(Math.sin(i * 0.23 + seed) * Math.cos(i * 0.071 + seed * 2))) * (0.55 + 0.45 * rnd(i, seed));
						const hh = Math.max(1.5, a * (bh - 8) * 0.5);
						return <rect key={i} x={i * 4 + 1} y={bh / 2 - hh} width={2} height={hh * 2} rx={1} fill={p.ink} />;
					})}
				</svg>
			) : (
				<svg width={w} height={bh} style={{position: 'absolute', left: 0, top: hd}}>
					{Array.from({length: Math.floor(w / 14)}, (_, i) => {
						const y = bh * (0.2 + 0.6 * rnd(i, seed)), l = 6 + 18 * rnd(i + 9, seed);
						return <rect key={i} x={i * 14 + 3} y={y} width={l} height={3} rx={1.5} fill={p.ink} />;
					})}
				</svg>
			)}
		</div>
	);
};
export const XPlayhead: React.FC<{x: number; top: number; bottom: number; col?: string; op?: number}> = ({x, top, bottom, col = X.lime, op = 1}) => (
	<div style={{position: 'absolute', left: x - 1, top, width: 2, height: bottom - top, background: col, boxShadow: `0 0 10px ${col}`, opacity: op}}>
		<div style={{position: 'absolute', left: -9, top: -22, width: 20, height: 16, borderRadius: 8, background: col, boxShadow: `0 0 14px ${col}`}} />
	</div>
);

// ---------- CHỮ theo từ (keyframe neo đúng frame từ được nói):
// 'type' gõ từng từ (044): opacity 0→1 trong 3f + trồi 12% (ease-out) · 'pound' từ khoá: 150% → 94% → 100% + nhoè 12px→0 (pound của Việt + 039)
// 'blur' (cũ) · 'hard' hiện tức thì (cắt cứng) ----------
export type Wd = {w: string; f: number};
export const WLine: React.FC<{words: Wd[]; f: number; x: number; y: number; px: number; mode?: 'type' | 'blur' | 'hard' | 'pound'; col?: string; glow?: string; anchor?: 'l' | 'r' | 'c'; op?: number; track?: number; cursor?: string; extra?: (i: number, a: number) => React.CSSProperties}> = ({words, f, x, y, px, mode = 'type', col = X.ivory, glow, anchor = 'l', op = 1, track = -0.035, cursor, extra}) => {
	const shown = words.filter((w) => f >= w.f - 1).length;
	return (
		<div style={{position: 'absolute', left: x, top: y - px * 0.8, height: px, transform: anchor === 'r' ? 'translateX(-100%)' : anchor === 'c' ? 'translateX(-50%)' : undefined, font: `${px}px ${FONT}`, lineHeight: `${px}px`, whiteSpace: 'pre', color: col, textShadow: glow, letterSpacing: `${track}em`, wordSpacing: '-0.05em', opacity: op}}>
			{words.map((w, i) => {
				const a = f - (w.f - 1), sp = i < words.length - 1 ? ' ' : '';
				if (a < 0) return <span key={i} style={{opacity: 0}}>{w.w + sp}</span>;
				let st: React.CSSProperties = {};
				if (mode === 'type') { const o = w.f; st = {opacity: kf(f, [[o - 1, 0, 'out'], [o + 2, 1]]), transform: `translateY(${kf(f, [[o - 1, px * 0.12, 'out'], [o + 4, 0]]).toFixed(2)}px)`}; }
				else if (mode === 'pound') { const b = poundBlur(f, w.f); st = {opacity: fadeIn(f, w.f), transform: `scale(${pound(f, w.f).toFixed(4)})`, transformOrigin: '50% 72%', filter: b > 0.3 ? `blur(${b.toFixed(1)}px)` : undefined}; }
				else if (mode === 'blur') { const p = outE(a / 9); st = {opacity: clamp01(a / 2), transform: `scale(${1.45 - 0.45 * p}, ${1.25 - 0.25 * p})`, transformOrigin: '50% 70%', filter: p < 0.99 ? `blur(${((1 - p) * 14).toFixed(1)}px)` : undefined}; }
				return <span key={i} style={{display: 'inline-block', whiteSpace: 'pre', ...st, ...(extra ? extra(i, a) : {})}}>{w.w + sp}</span>;
			})}
			{cursor && shown > 0 && shown <= words.length && (f < (words[words.length - 1].f + 12) || (f >> 3) % 2 === 0) && <span style={{display: 'inline-block', width: '0.05em', height: '0.82em', marginLeft: '0.06em', background: cursor, boxShadow: `0 0 8px ${cursor}`, verticalAlign: '-0.08em'}} />}
		</div>
	);
};
// chữ tách từng ký tự để "diễn" (nhảy, gợn sóng, tản–khớp…) — 088
export const Chars: React.FC<{text: string; x: number; y: number; px: number; col?: string; glow?: string; track?: number; anchor?: 'l' | 'r' | 'c'; op?: number; ch: (i: number, n: number) => React.CSSProperties}> = ({text, x, y, px, col = X.ivory, glow, track = -0.035, anchor = 'l', op = 1, ch}) => {
	const cs = [...text];
	return (
		<div style={{position: 'absolute', left: x, top: y - px * 0.8, height: px, transform: anchor === 'r' ? 'translateX(-100%)' : anchor === 'c' ? 'translateX(-50%)' : undefined, font: `${px}px ${FONT}`, lineHeight: `${px}px`, whiteSpace: 'pre', color: col, textShadow: glow, letterSpacing: `${track}em`, opacity: op}}>
			{cs.map((c, i) => <span key={i} style={{display: 'inline-block', whiteSpace: 'pre', ...ch(i, cs.length)}}>{c}</span>)}
		</div>
	);
};

// sprite mini Việt pixel (56×70, nearest). Vị trí KHÔNG làm tròn theo lưới → chuyển động keyframe trơn (không giật bậc);
// sx/sy = co giãn (squash & stretch) quanh chân
export const Spr: React.FC<{k: string; s: number; x: number; foot: number; lift?: number; op?: number; sx?: number; sy?: number; rot?: number}> = ({k, s, x, foot, lift = 0, op = 1, sx = 1, sy = 1, rot = 0}) => (
	<Img src={staticFile(`mv_px/mv_${k}.png`)} style={{position: 'absolute', left: x - 28 * s, top: foot - 66 * s - lift * s, width: 56 * s, height: 70 * s, imageRendering: 'pixelated', opacity: op, transform: `scale(${sx}, ${sy}) rotate(${rot}deg)`, transformOrigin: '50% 94%'}} />
);
// cú nhảy keyframe: lấy đà (co) → bật (giãn, lao lên ease-out) → đỉnh → rơi (ease-in) → đáp (pound co rồi bật lại)
export const jumpK = (f: number, t0: number, up = 9, peak = 16) => {
	const tl = t0 + 2 * up;
	return {
		lift: kf(f, [[t0, 0, 'out'], [t0 + up, peak, 'in'], [tl, 0]]),
		sy: kf(f, [[t0 - 4, 1, 'ease'], [t0, 0.86, 'out'], [t0 + 3, 1.08, 'ease'], [t0 + up, 1, 'in'], [tl, 1.04, 'lin'], [tl + 1, 0.86, 'out'], [tl + 4, 1.04, 'ease'], [tl + 8, 1]]),
		sx: kf(f, [[t0 - 4, 1, 'ease'], [t0, 1.08, 'out'], [t0 + 3, 0.95, 'ease'], [t0 + up, 1, 'in'], [tl, 0.98, 'lin'], [tl + 1, 1.1, 'out'], [tl + 4, 0.97, 'ease'], [tl + 8, 1]]),
		air: f >= t0 && f < tl,
		land: tl,
	};
};
