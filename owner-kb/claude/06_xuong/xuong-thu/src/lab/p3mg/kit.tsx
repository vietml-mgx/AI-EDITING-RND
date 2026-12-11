// PHASE 3 · MG 6 đoạn nền đen clip "4 cách cắt video" — bộ đồ nghề chung "PHÒNG DỰNG TRONG BÓNG TỐI" (Việt chốt 12/11).
// DNA: 039 (không gian 3 lớp sâu, camera phao, vật mờ tiền cảnh) 40% · 082 kkasnoreal (chữ minh hoạ đúng nghĩa, từ khổng lồ, quầng sáng) 30%
//      · 021 (cắt khớp chuyển động, đổi sáng/tối ở vết cắt) 20% · gia vị 086 (HUD 4 góc, chớp 1 frame) / 059 (chữ ma → đặc).
// Bảng màu P1 Teal phòng dựng. Hệ chữ đã chốt ở Phase 2: CHỈ Futura Regular viết thường, trắng + vàng #F4C70F glow gọn, chữ khít. KHÔNG grain.
import React, {useEffect, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
import SEGS from './seg_data.json';

export const W = 1440, H = 1080, FPS = 30;
export const C = {bg0: '#061A1E', bg1: '#0C2B30', mid: '#1F4A50', txt: '#F3EFE7', y: '#F4C70F', brn: '#9A6440', ink: '#030C0E'};
export type Seg = {k: number; f0: number; f1: number; n: number; words: {w: string; f: number; e: number}[]; beats: number[]; bars: number[]};
export const SEG = (k: number) => (SEGS as unknown as {segs: Seg[]}).segs.find((s) => s.k === k)!;

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const outC = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
export const outE = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp01(t))); // EXPO_OUT (039)
export const inC = (t: number) => Math.pow(clamp01(t), 3);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const FONT = 'P3FutR';
let FONTS: Promise<void> | null = null;
const loadFonts = () =>
	(FONTS ??= new FontFace(FONT, `url(${staticFile('fonts/SFUFuturaRegular.TTF')})`).load().then((f) => (document.fonts as unknown as {add: (x: FontFace) => void}).add(f)));
export const useFonts = () => {
	const [ok, setOk] = useState(false);
	const [h] = useState(() => delayRender('fonts'));
	useEffect(() => {
		loadFonts().then(() => {
			setOk(true);
			continueRender(h);
		});
	}, [h]);
	return ok;
};

export const GLOW_Y = '0 0 0.02em rgba(255,230,120,1), 0 0 0.07em rgba(244,199,15,0.95), 0 0 0.15em rgba(244,186,15,0.7), 0 0 0.28em rgba(244,170,15,0.35)';
export const GLOW_Y_HOT = '0 0 0.03em rgba(255,245,180,1), 0 0 0.1em rgba(255,215,40,1), 0 0 0.22em rgba(244,186,15,0.85), 0 0 0.4em rgba(244,170,15,0.45)';
export const GLOW_W = '0 0 0.05em rgba(255,255,255,0.4), 0 0 0.16em rgba(255,255,255,0.14)';

// cú "punch" camera ở đầu ô nhịp / cú lớn: mỗi hit = +amp rồi tan dần (nổ rồi thở — 086)
export const punch = (f: number, hits: [number, number][]) => hits.reduce((a, [h, amp]) => a + (f >= h ? amp * Math.exp(-(f - h) / 6) : 0), 0);

// ---------- NỀN: gradient radial teal + quầng sáng thở (5 s / 7 s) + vignette ----------
export const Bg: React.FC<{f: number; halo?: number; hx?: number; hy?: number; flash?: number; light?: number}> = ({f, halo = 1, hx = 0.58, hy = 0.44, flash = 0, light = 0}) => {
	const br = 1 + 0.1 * Math.sin((f / FPS) * ((2 * Math.PI) / 5)) * 0.6 + 0.1 * Math.sin((f / FPS) * ((2 * Math.PI) / 7)) * 0.4;
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 75% 70% at ${hx * 100}% ${hy * 100}%, ${C.bg1} 0%, ${C.bg0} 70%, #03100F 100%)`}} />
			<div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 34% 38% at ${hx * 100}% ${hy * 100}%, rgba(46,104,110,${0.55 * halo * br}) 0%, rgba(31,74,80,0) 100%)`}} />
			{light > 0 && <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 80% 80% at 50% 45%, #F7F3EA 0%, #E9E2D3 100%)`, opacity: light}} />}
			<div style={{position: 'absolute', inset: 0, boxShadow: `inset 0 0 260px 60px rgba(0,0,0,${0.55 * (1 - light)})`}} />
			{flash > 0 && <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: flash}} />}
		</div>
	);
};

// ---------- HUD 4 góc kiểu khung ngắm + timecode thật của clip + nhãn "cut 0x/04" (lớp neo xuyên 6 đoạn — 086) ----------
export const Hud: React.FC<{f: number; segF0: number; label: string; dark?: boolean}> = ({f, segF0, label, dark}) => {
	const col = dark ? 'rgba(6,26,30,0.5)' : 'rgba(243,239,231,0.42)';
	const fr = segF0 + f;
	const tc = `00:00:${String(Math.floor(fr / FPS)).padStart(2, '0')}:${String(fr % FPS).padStart(2, '0')}`;
	const m = 46, arm = 42, th = 2;
	const corner = (l: boolean, t: boolean) => (
		<div style={{position: 'absolute', [l ? 'left' : 'right']: m, [t ? 'top' : 'bottom']: m, width: arm, height: arm, [`border${t ? 'Top' : 'Bottom'}`]: `${th}px solid ${col}`, [`border${l ? 'Left' : 'Right'}`]: `${th}px solid ${col}`} as React.CSSProperties} />
	);
	return (
		<div style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
			{corner(true, true)}
			{corner(false, true)}
			{corner(true, false)}
			{corner(false, false)}
			<div style={{position: 'absolute', left: m + 6, bottom: m + 10, font: `22px ${FONT}`, color: col, letterSpacing: '0.08em'}}>{tc}</div>
			<div style={{position: 'absolute', right: m + 6, top: m + 10, font: `22px ${FONT}`, color: col, letterSpacing: '0.08em'}}>{label}</div>
		</div>
	);
};

// ---------- CHỮ MA khổng lồ ở hậu cảnh (tương phản ~1.2:1, trôi chậm 0.3×) ----------
export const Ghost: React.FC<{text: string; f: number; x: number; y: number; px: number; drift?: number; op?: number; dark?: boolean}> = ({text, f, x, y, px, drift = 0.3, op = 1, dark}) => (
	<div style={{position: 'absolute', left: x - f * drift, top: y - px * 0.8, font: `${px}px ${FONT}`, lineHeight: `${px}px`, color: dark ? 'rgba(6,26,30,0.08)' : 'rgba(46,104,110,0.42)', letterSpacing: '-0.05em', whiteSpace: 'pre', filter: 'blur(2px)', opacity: op}}>{text}</div>
);

// ---------- 1 DÒNG CHỮ theo từng từ: chữ trắng "ma → đặc" (059) · từ khoá vàng bật từ to + nhoè rồi đáp, loé glow 4 frame ----------
export type Wd = {w: string; f: number};
export const Line: React.FC<{words: Wd[]; f: number; x: number; y: number; px: number; kw?: boolean; color?: string; fade?: boolean; anchor?: 'l' | 'r' | 'c'; op?: number; track?: number}> = ({words, f, x, y, px, kw, color, fade, anchor = 'l', op = 1, track}) => {
	const col = color ?? (kw ? C.y : C.txt);
	const isY = col === C.y;
	const P = Math.round(px * 0.7);
	const FEATHER: [number, number][] = [[-0.38, 1], [-0.3, 0.9], [-0.23, 0.72], [-0.16, 0.5], [-0.09, 0.28], [-0.02, 0.1], [0.06, 0]];
	const bo = px * 0.78;
	const mask = `linear-gradient(to bottom, ${FEATHER.map(([yy, a]) => `rgba(0,0,0,${a}) ${(P + bo + yy * px).toFixed(1)}px`).join(', ')})`;
	return (
		<div style={{position: 'absolute', left: x, top: y - bo - P, paddingTop: P, paddingBottom: P, height: px, boxSizing: 'content-box', transform: anchor === 'r' ? 'translateX(-100%)' : anchor === 'c' ? 'translateX(-50%)' : undefined, font: `${px}px ${FONT}`, lineHeight: `${px}px`, whiteSpace: 'pre', color: col, textShadow: isY ? GLOW_Y : color && color !== C.txt ? undefined : GLOW_W, letterSpacing: `${track ?? (kw ? -0.05 : -0.04)}em`, wordSpacing: '-0.06em', opacity: op, filter: 'blur(0.35px)', ...(fade ? {WebkitMaskImage: mask, maskImage: mask, WebkitMaskSize: '100% 100%', maskSize: '100% 100%', WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat'} : {})}}>
			{words.map((w, i) => {
				const a = f - (w.f - 1);
				const sp = i < words.length - 1 ? ' ' : '';
				if (a < 0) return <span key={i} style={{opacity: 0}}>{w.w + sp}</span>;
				if (kw) {
					const p = outC(a / 6);
					return (
						<span key={i} style={{display: 'inline-block', whiteSpace: 'pre', opacity: clamp01(a / 2), transform: `scale(${1.28 - 0.28 * p})`, transformOrigin: '50% 70%', filter: p < 0.99 ? `blur(${(1 - p) * 10}px)` : undefined, textShadow: isY && a < 4 ? GLOW_Y_HOT : undefined}}>
							{w.w + sp}
						</span>
					);
				}
				const p = outC(a / 4); // ma → đặc
				return <span key={i} style={{display: 'inline-block', whiteSpace: 'pre', opacity: 0.22 + 0.78 * p, filter: p < 0.99 ? `blur(${(1 - p) * 5}px)` : undefined}}>{w.w + sp}</span>;
			})}
		</div>
	);
};
export const wds = (seg: Seg, ...names: string[]) => {
	// lấy các từ theo thứ tự xuất hiện (bỏ dấu câu) — names là chuỗi từ liên tiếp
	const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
	const out: Wd[] = [];
	let i = 0;
	for (const n of names) {
		while (i < seg.words.length && norm(seg.words[i].w) !== norm(n)) i++;
		if (i < seg.words.length) { out.push({w: n, f: seg.words[i].f}); i++; }
	}
	return out;
};
