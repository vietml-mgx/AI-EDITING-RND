// PHASE 2 · chữ A-roll clip "4 cách cắt video" (Việt mỏi lưng).
// v3 (Việt 12/11): CHỈ Futura Regular viết thường · chữ khít · glow vàng sáng nhưng lan ít · không grain ·
//   XẾP CHỮ CHÉP 95% FINAL_1 (4_11\EXP\FINAL_1_clean.mp4): mỗi cụm là 1 KHỐI KHOÁ CHỮ gọn sát bên phải đầu, các dòng ăn khớp vào
//   khoảng trống của nhau (đo HÌNH MỰC từng cột pixel rồi xếp sát, khe ~4% cỡ từ khoá), căn lề mềm (so le / căn phải / thụt),
//   từ khoá ngắn to – dài nhỏ hoặc tách 2 dòng so le, và OVERLAP theo kỹ thuật của Việt (TikTok 7669054598971133204):
//   dòng trên được mask chữ nhật mờ viền ở chân chữ → dòng dưới đè lên phần chân đã tan.
// Lớp NỀN TRONG SUỐT. Chữ đi SAU người ghép ở Python (clip1\p2\ghep.py: chữ × (1 − alpha người RVM)). Dữ liệu: data.json (build_data.py).
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
// (không dùng OffthreadVideo: compositor của Remotion bị Smart App Control chặn → nền footage ghép bằng Python)
import DATA from './data.json';

type Word = {w: string; f: number};
type Role = 's' | 'k' | 'a';
type Line = {role: Role; words: Word[]; mul?: number};
type Group = {id: number; layout: 'stack' | 'arc' | 'ring'; fx: string; tpl: 'S' | 'R' | 'C' | 'D' | 'O' | 'L'; ov: '' | 'k' | 'lead'; al: {li: number; ri: number; ci: number}[]; ldy?: number; f0: number; fEnd: number; cut: boolean; shots: number[]; lines: Line[]; last: number};
type Shot = {f0: number; f1: number; U: number; track: number[][]};
const D = DATA as unknown as {W: number; H: number; N: number; shots: Record<string, Shot>; groups: Group[]};
export const W = D.W, H = D.H, N = D.N;

const YEL = '#2BD378';
const FAM = {s: 'P2FutR', k: 'P2FutR', a: 'P2FutR'} as const; // chỉ Futura Regular
const TRACK = {s: -0.04, k: -0.05, a: -0.045}; // em — khít như FINAL_1 mà vẫn đọc được
const WSP = -0.06; // em — khoảng cách giữa các từ cũng khít (FINAL_1 "việt mỏi lưng")
const GLOW_Y = '0 0 0.02em rgba(170,255,205,1), 0 0 0.07em rgba(43,211,120,0.95), 0 0 0.15em rgba(38,196,110,0.7), 0 0 0.28em rgba(30,180,100,0.35)';
const GLOW_W = '0 0 0.05em rgba(255,255,255,0.5), 0 0 0.16em rgba(255,255,255,0.18)';
const GLOW_Y_HOT = '0 0 0.03em rgba(210,255,230,1), 0 0 0.1em rgba(90,235,150,1), 0 0 0.22em rgba(38,196,110,0.85), 0 0 0.4em rgba(30,180,100,0.45)'; // loé khi từ khoá "đáp"
const hash = (a: number, b: number) => { const r = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return r - Math.floor(r); };
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const outC = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
const MARGIN = 44;

let FONTS: Promise<void> | null = null;
const loadFonts = () =>
	(FONTS ??= Promise.all([new FontFace('P2FutR', `url(${staticFile('fonts/SFUFuturaRegular.TTF')})`).load()]).then((fs) =>
		fs.forEach((f) => (document.fonts as unknown as {add: (x: FontFace) => void}).add(f)),
	));

const cssFont = (role: Role, px: number) => `${px}px ${FAM[role]}`;
const lsp = (role: Role) => `${TRACK[role]}em`;
const textOf = (ws: Word[]) => ws.map((w) => w.w).join(' ');
let CTX: CanvasRenderingContext2D | null = null;
const metrics = (role: Role, px: number, txt: string) => {
	CTX ??= document.createElement('canvas').getContext('2d');
	const c = CTX as CanvasRenderingContext2D & {letterSpacing: string};
	c.font = cssFont(role, px);
	c.letterSpacing = `${TRACK[role] * px}px`;
	(c as unknown as {wordSpacing: string}).wordSpacing = `${WSP * px}px`;
	const m = c.measureText(txt);
	return {w: m.width, fA: m.fontBoundingBoxAscent, fD: m.fontBoundingBoxDescent};
};
const measure = (role: Role, px: number, txt: string) => metrics(role, px, txt).w;
const sizeOf = (role: Role, U: number) => ({s: Math.min(46, 0.9 * U), k: Math.min(108, 2 * U), a: Math.min(86, 1.5 * U)})[role]; // cho cung

const shotAt = (f: number) => Object.values(D.shots).find((s) => f >= s.f0 && f <= s.f1) ?? null;
const trackAt = (s: Shot, f: number) => s.track[Math.min(s.track.length - 1, Math.max(0, f - s.f0))];
const pct = (xs: number[], q: number) => [...xs].sort((a, b) => a - b)[Math.min(xs.length - 1, Math.floor(q * (xs.length - 1)))];

// ---------- 1 từ: hiện đúng lúc nói (mờ → nét, trồi nhẹ; từ khoá bật từ phía camera) ----------
const WordSpan: React.FC<{w: Word; role: Role; kw: boolean; frame: number; fx: string; idx: number; mode?: string}> = ({w, role, kw, frame, fx, idx, mode = 'S'}) => {
	const glide = fx === 'glide' && role === 'a';
	const p = outC((frame - (w.f - 1)) / (glide ? 8 : 7));
	if (frame < w.f - 1) return <span style={{opacity: 0, whiteSpace: 'pre'}}>{w.w + ' '}</span>;
	let tf = '';
	// tự rà (v5): từ khoá vào theo NHIỀU kiểu cho đỡ lặp — R trượt ngang có vệt mờ · C quét lên từ chân chữ · còn lại bật phóng
	if (kw && !glide && mode === 'R' && fx === '') {
		return (
			<span style={{display: 'inline-block', opacity: p, transform: `translateX(${(1 - p) * 0.6}em)`, filter: p < 0.99 ? `blur(${(1 - p) * 10}px)` : undefined, whiteSpace: 'pre', textShadow: frame - w.f >= 0 && frame - w.f < 4 ? GLOW_Y_HOT : undefined}}>
				{w.w + ' '}
			</span>
		);
	}
	if (kw && !glide && mode === 'C' && fx === '') {
		const q = outC((frame - (w.f - 1)) / 6);
		return (
			<span style={{display: 'inline-block', clipPath: `inset(${(1 - q) * 100}% -30% -40% -30%)`, transform: `translateY(${(1 - q) * 0.28}em)`, whiteSpace: 'pre', textShadow: frame - w.f >= 0 && frame - w.f < 4 ? GLOW_Y_HOT : undefined}}>
				{w.w + ' '}
			</span>
		);
	}
	if (kw && !glide) {
		const q = clamp01((frame - (w.f - 1)) / 10);
		const sc = fx === 'pop' ? (q < 0.45 ? 1.38 - 0.45 * (q / 0.45) : 0.93 + 0.07 * ((q - 0.45) / 0.55)) : 1.22 - 0.22 * p;
		tf = `scale(${sc})`;
	} else if (glide) tf = `translateX(${(1 - p) * 1.1}em)`;
	else tf = `translateY(${(1 - p) * 0.35}em)`;
	if (fx === 'shake' && kw && frame - w.f < 14) {
		const r = Math.sin((frame + idx * 7) * 12.9898) * 43758.5453;
		const j = (r - Math.floor(r) - 0.5) * (1 - (frame - w.f) / 14);
		tf += ` translate(${j * 0.08}em, ${-j * 0.06}em) rotate(${j * 4}deg)`;
	}
	const blur = glide ? 0 : (1 - p) * 9;
	const hot = role !== 's' && frame - w.f >= 0 && frame - w.f < 4; // loé glow 4 frame lúc từ vàng "đáp"
	return (
		<span style={{display: 'inline-block', opacity: p, transform: tf, transformOrigin: '50% 70%', filter: blur > 0.05 ? `blur(${blur}px)` : undefined, whiteSpace: 'pre', textShadow: hot ? GLOW_Y_HOT : undefined}}>
			{w.w + ' '}
		</span>
	);
};

// ---------- hiệu ứng theo từng KÝ TỰ (3 pin Pinterest Việt gửi) ----------
const SCR = 'abcdeghiklmnopqrstuvxy#%&*+=?/';
type Ch = {c: string; f: number; j: number; ci: number};
const charsOf = (words: Word[]) => {
	const out: Ch[] = [];
	words.forEach((w, wi) => {
		[...w.w].forEach((c, ci) => out.push({c, f: w.f, j: out.length, ci}));
		if (wi < words.length - 1) out.push({c: ' ', f: w.f, j: out.length, ci: -1});
	});
	return out;
};
// GRUNGE (pin 1132092425087957547): ký tự hiện LỘN XỘN thứ tự, từ mờ xám → sáng; sau đó chập chờn ngẫu nhiên + thỉnh thoảng giật lát cắt ngang
const GrungeLine: React.FC<{words: Word[]; st: React.CSSProperties; frame: number; seed: number; fEnd: number}> = ({words, st, frame, seed, fEnd}) => {
	const chars = charsOf(words);
	const allIn = Math.max(...words.map((w) => w.f)) + 9;
	const spans = chars.map((ch) => {
		if (ch.c === ' ') return <span key={ch.j}> </span>;
		const spread = Math.max(2, Math.min(6, fEnd - 4 - ch.f)); // từ cuối nói sát cụm sau → hiện lộn xộn nhanh hơn cho kịp đủ chữ
		const t0 = ch.f - 1 + Math.floor(hash(ch.j + 1, seed) * spread);
		if (frame < t0) return <span key={ch.j} style={{opacity: 0}}>{ch.c}</span>;
		const p = clamp01((frame - t0) / 3);
		let op = 0.15 + 0.85 * p, bl = (1 - p) * 5;
		if (p >= 1 && hash(ch.j + 3, frame) < 0.07) { op = 0.32; bl = 2; }
		return <span key={ch.j} style={{opacity: op, filter: bl > 0.1 ? `blur(${bl}px)` : undefined}}>{ch.c}</span>;
	});
	const glitch = frame > allIn && (frame + seed) % 11 < 2;
	if (!glitch) return <div style={st}>{spans}</div>;
	return (
		<>
			<div style={{...st, clipPath: 'inset(-60% -10% 52% -10%)', transform: 'translateX(0.05em)'}}>{spans}</div>
			<div style={{...st, clipPath: 'inset(48% -10% -60% -10%)', transform: 'translateX(-0.035em)', filter: 'blur(0.6px)'}}>{spans}</div>
		</>
	);
};
// TYPE (pin 1107322627112992496): gõ từng ký tự theo giọng, ký tự mới xáo trộn 3 frame rồi đứng, chập chờn nhẹ, con trỏ "|" chạy theo rồi nháy
const TypeLine: React.FC<{words: Word[]; st: React.CSSProperties; frame: number; fEnd: number}> = ({words, st, frame, fEnd}) => {
	const chars = charsOf(words);
	let last = -1;
	const t0s = chars.map((ch) => (ch.c === ' ' ? -1 : ch.f - 1 + ch.ci * 1.4));
	chars.forEach((ch, i) => { if (ch.c !== ' ' && frame >= t0s[i]) last = i; });
	const done = Math.max(...t0s) + 3;
	const out: React.ReactNode[] = [];
	const caret = (
		<span key="caret" style={{display: 'inline-block', width: 0, height: 0, position: 'relative'}}>
			<span style={{position: 'absolute', left: '0.04em', bottom: '-0.08em', width: '0.065em', height: '0.9em', background: YEL, boxShadow: '0 0 6px rgba(43,211,120,0.9)', opacity: frame < done || Math.floor((frame - done) / 8) % 2 === 0 ? 1 : 0}} />
		</span>
	);
	chars.forEach((ch, i) => {
		if (ch.c === ' ') out.push(<span key={i} style={{opacity: i < last ? 1 : 0}}> </span>);
		else {
			const age = frame - t0s[i];
			if (age < 0) out.push(<span key={i} style={{opacity: 0}}>{ch.c}</span>);
			else if (age < 3) {
				const g = SCR[Math.floor(hash(i + 7, frame) * SCR.length)];
				out.push(
					<span key={i} style={{position: 'relative'}}>
						<span style={{visibility: 'hidden'}}>{ch.c}</span>
						<span style={{position: 'absolute', left: 0, top: 0, opacity: 0.55 + 0.45 * hash(frame, i)}}>{g}</span>
					</span>,
				);
			} else out.push(<span key={i} style={{opacity: hash(i + 11, frame * 3) < 0.04 ? 0.4 : 1}}>{ch.c}</span>);
		}
		if (i === last && frame < fEnd) out.push(caret);
	});
	return <div style={st}>{out}</div>;
};
// CHROMA + POUND IN (pin 366691594683524669): đập vào từ to → nhỏ, xiên + nhoè ngang + tách màu RGB, rồi thỉnh thoảng giật tách màu
const chromaShadow = (off: number, smear: number, hot: boolean) =>
	[`${-off}em 0 0 rgba(255,40,60,0.85)`, `${off}em 0 0 rgba(25,230,255,0.8)`, ...(smear > 0 ? [`${-smear}em 0 ${smear * 0.6}em rgba(43,211,120,0.35)`, `${smear}em 0 ${smear * 0.6}em rgba(43,211,120,0.35)`] : []), hot ? GLOW_Y_HOT : GLOW_Y].join(', ');
const chromaAt = (age: number) => {
	const q = clamp01(age / 8);
	const sc = age < 3 ? 1.9 - 0.97 * (age / 3) : age < 8 ? 0.93 + 0.07 * ((age - 3) / 5) : 1;
	const jit = age > 10 && age % 13 < 2;
	const sk = (age < 8 ? -16 * (1 - outC(age / 8)) + (age >= 4 ? 4 * Math.sin(((age - 4) / 4) * Math.PI) : 0) : 0) + (jit ? -9 : 0);
	const off = (age < 8 ? 0.09 * (1 - q) + 0.02 : 0.014) + (jit ? 0.05 : 0);
	const smear = age < 6 ? (1 - age / 6) * 0.14 : jit ? 0.04 : 0;
	const shake = age < 8 ? Math.sin(age * 2.3) * 7 * (1 - age / 8) : 0;
	return {sc, sk, off, smear, shake, hot: age >= 0 && age < 4};
};
const ChromaLine: React.FC<{words: Word[]; st: React.CSSProperties; frame: number}> = ({words, st, frame}) => {
	const age = frame - (words[0].f - 1);
	if (age < 0) return <div style={{...st, opacity: 0}}>{textOf(words)}</div>;
	const c = chromaAt(age);
	return (
		<div style={{...st, textShadow: chromaShadow(c.off, c.smear, c.hot), transform: `translate(${c.shake}px, ${-c.shake * 0.4}px) scale(${c.sc}) skewX(${c.sk}deg)`, transformOrigin: '0% 62%'}}>
			{words.map((w, i) => <span key={i} style={{opacity: frame >= w.f - 1 ? 1 : 0}}>{w.w + (i < words.length - 1 ? ' ' : '')}</span>)}
		</div>
	);
};

// ---------- HÌNH MỰC từng dòng (đỉnh/đáy mực theo từng cột pixel, tính từ baseline) ----------
type Prof = {w: number; pad: number; top: Float32Array; bot: Float32Array; inkL: number; inkR: number; topMin: number; botMax: number; bo: number};
const PROF = new Map<string, Prof>();
const profileOf = (role: Role, px: number, txt: string): Prof => {
	const key = `${role}|${px.toFixed(1)}|${txt}`;
	const hit = PROF.get(key);
	if (hit) return hit;
	const m = metrics(role, px, txt);
	const pad = Math.ceil(px * 0.4), cw = Math.ceil(m.w + pad * 2), ch = Math.ceil(px * 2.2), base = Math.ceil(px * 1.35);
	const cv = document.createElement('canvas');
	cv.width = cw;
	cv.height = ch;
	const c = cv.getContext('2d', {willReadFrequently: true}) as CanvasRenderingContext2D & {letterSpacing: string};
	c.font = cssFont(role, px);
	c.letterSpacing = `${TRACK[role] * px}px`;
	(c as unknown as {wordSpacing: string}).wordSpacing = `${WSP * px}px`;
	c.fillStyle = '#fff';
	c.fillText(txt, pad, base);
	const d = c.getImageData(0, 0, cw, ch).data;
	const top = new Float32Array(cw).fill(NaN), bot = new Float32Array(cw).fill(NaN);
	let inkL = Infinity, inkR = -Infinity, topMin = 0, botMax = 0;
	for (let x = 0; x < cw; x++) {
		for (let y = 0; y < ch; y++) if (d[(y * cw + x) * 4 + 3] > 70) { top[x] = y - base; break; }
		if (Number.isNaN(top[x])) continue;
		for (let y = ch - 1; y >= 0; y--) if (d[(y * cw + x) * 4 + 3] > 70) { bot[x] = y + 1 - base; break; }
		inkL = Math.min(inkL, x - pad);
		inkR = Math.max(inkR, x + 1 - pad);
		topMin = Math.min(topMin, top[x]);
		botMax = Math.max(botMax, bot[x]);
	}
	const p = {w: cw, pad, top, bot, inkL, inkR, topMin, botMax, bo: (px - (m.fA + m.fD)) / 2 + m.fA};
	PROF.set(key, p);
	return p;
};

// ---------- KHỐI KHOÁ CHỮ (FINAL_1) ----------
type VL = {role: Role; words: Word[]; px: number; kw: boolean; x: number; y: number; p: Prof; fade: boolean};
const inkW = (v: VL) => v.p.inkR - v.p.inkL;
const L_ = (v: VL) => v.x + v.p.inkL;
const R_ = (v: VL) => v.x + v.p.inkR;
const setL = (v: VL, gx: number) => { v.x = gx - v.p.inkL; };
const setR = (v: VL, gx: number) => { v.x = gx - v.p.inkR; };
// FEATHER mềm (v4 — Việt: "overlap hơi cứng, tăng feather"): độ đục theo cao độ so với baseline (× cỡ chữ), nhiều nấc cho mượt như mask mờ viền 20–30 của CapCut
const FEATHER: [number, number][] = [[-0.38, 1], [-0.3, 0.9], [-0.23, 0.72], [-0.16, 0.5], [-0.09, 0.28], [-0.02, 0.1], [0.06, 0]];
const FADE_CUT = -0.17; // mực dòng dưới chỉ được chạm tới vùng dòng trên còn đục ≤ ~50%
const xh = () => -profileOf('s', 100, 'x').topMin / 100; // x-height Futura (tỉ lệ cỡ chữ)
// baseline NHỎ NHẤT của B để B nằm dưới A, cách mực ≥ gap (A.fade: cho đè vào vùng chân đã tan)
const below = (A: VL, B: VL, gap: number) => {
	let need = -Infinity;
	const cut = FADE_CUT * A.px;
	for (let cb = 0; cb < B.p.w; cb++) {
		const tb = B.p.top[cb];
		if (Number.isNaN(tb)) continue;
		const ca = Math.round(B.x + cb - B.p.pad - A.x + A.p.pad);
		if (ca < 0 || ca >= A.p.w) continue;
		const ta = A.p.top[ca];
		let ba = A.p.bot[ca];
		if (Number.isNaN(ta)) continue;
		if (A.fade) { if (ta > cut) continue; ba = Math.min(ba, cut); }
		need = Math.max(need, A.y + ba - tb + gap);
	}
	return need;
};
// baseline LỚN NHẤT của A (dòng trên) để A nằm trên B
const above = (B: VL, A: VL, gap: number) => {
	let lim = Infinity;
	const cut = FADE_CUT * A.px;
	for (let ca = 0; ca < A.p.w; ca++) {
		const ta = A.p.top[ca];
		let ba = A.p.bot[ca];
		if (Number.isNaN(ta)) continue;
		if (A.fade) { if (ta > cut) continue; ba = Math.min(ba, cut); }
		const cb = Math.round(A.x + ca - A.p.pad - B.x + B.p.pad);
		if (cb < 0 || cb >= B.p.w) continue;
		const tb = B.p.top[cb];
		if (Number.isNaN(tb)) continue;
		lim = Math.min(lim, B.y + tb - ba - gap);
	}
	return lim;
};
const split2 = (role: Role, px: number, ws: Word[]) => {
	let best = 1, bw = Infinity;
	for (let i = 1; i < ws.length; i++) {
		const a = profileOf(role, px, textOf(ws.slice(0, i))), b = profileOf(role, px, textOf(ws.slice(i)));
		const m = Math.max(a.inkR - a.inkL, b.inkR - b.inkL);
		if (m < bw) { bw = m; best = i; }
	}
	return {parts: [ws.slice(0, best), ws.slice(best)], w: bw};
};
const lockup = (g: Group, avail: number) => {
	const TARGET = Math.min(avail * 0.84, 470);
	let m = g.lines.findIndex((l) => l.role === 'k');
	if (m < 0) m = Math.max(0, g.lines.findIndex((l) => l.role === 'a'));
	const main = g.lines[m];
	// cỡ từ khoá: ngắn thì to, dài thì nhỏ (như FINAL_1); D hoặc quá dài → tách 2 dòng so le
	const p100 = profileOf(main.role, 100, textOf(main.words));
	let k = TARGET / ((p100.inkR - p100.inkL) / 100);
	let parts: Word[][] = [main.words];
	if ((g.tpl === 'D' || (k < 80 && g.fx !== 'split')) && main.words.length > 1) {
		const s2 = split2(main.role, 100, main.words);
		parts = s2.parts;
		k = (TARGET * 0.86) / (s2.w / 100);
	}
	k = Math.max(92, Math.min(main.role === 'a' ? 112 : 150, k));
	const sPx = Math.max(40, Math.min(56, 0.42 * k)), aPx = Math.max(66, Math.min(100, 0.7 * k)), leadO = Math.max(56, Math.min(80, 0.6 * k));
	const mk = (role: Role, ws: Word[], kw: boolean, px: number): VL => ({role, words: ws, px, kw, x: 0, y: 0, p: profileOf(role, px, textOf(ws)), fade: false});
	const leads: VL[] = [], kws: VL[] = [], tails: VL[] = [];
	const byLine: VL[][] = g.lines.map(() => []); // dòng gốc → các dòng hiển thị (để căn theo ký tự)
	g.lines.forEach((l, i) => {
		const mul = l.mul ?? 1;
		if (i < m) { const v = mk(l.role, l.words, false, (g.tpl === 'O' ? leadO : l.role === 'a' ? aPx : sPx) * mul); leads.push(v); byLine[i].push(v); }
		else if (i === m) parts.forEach((ws) => { const v = mk(l.role, ws, true, k); kws.push(v); byLine[i].push(v); });
		else {
			const px = (l.role === 'a' ? aPx : sPx) * mul;
			const full = mk(l.role, l.words, false, px);
			const vs = inkW(full) > TARGET * 1.02 && l.words.length > 1 ? split2(l.role, px, l.words).parts.map((ws) => mk(l.role, ws, false, px)) : [full];
			vs.forEach((v) => { tails.push(v); byLine[i].push(v); });
		}
	});
	if (g.ov === 'k') kws[0].fade = true;
	if (g.ov === 'lead' && leads.length) leads[leads.length - 1].fade = true;
	// ---- ngang (theo mép mực)
	const K = kws[0];
	setL(K, 0);
	const kwW = inkW(K);
	if (kws[1]) setR(kws[1], kwW * 1.1); // dòng 2 của từ khoá lệch phải, so le (kiểu "đi cùng / nhau")
	const blockR = Math.max(...kws.map(R_));
	leads.forEach((v) => {
		const w = inkW(v);
		if (g.tpl === 'R') setR(v, blockR - 0.02 * kwW);
		else if (g.tpl === 'L') setR(v, L_(K) - 0.22 * v.px); // dẫn đứng BÊN TRÁI từ khoá, cùng baseline (Việt: "để bên trái chữ effect")
		else if (g.tpl === 'S') { if (w <= 0.66 * kwW) setL(v, 0.34 * kwW); else setR(v, blockR + 0.05 * kwW); }
		else if (g.tpl === 'O') setL(v, -0.3 * w);
		else setL(v, 0.08 * kwW);
	});
	const lastK = kws[kws.length - 1];
	tails.forEach((v, j) => {
		if (j > 0) { if (g.tpl === 'R') setR(v, R_(tails[j - 1])); else setL(v, L_(tails[j - 1])); return; }
		if (g.tpl === 'L') setL(v, L_(K)); // đuôi nằm ngay dưới từ khoá, thẳng mép trái từ khoá
		else if (g.tpl === 'R') setR(v, blockR);
		else if (g.tpl === 'S') setL(v, Math.max(0.12 * kwW, Math.min(0.55 * kwW, blockR - inkW(v) * 0.35)));
		else if (g.tpl === 'C') setL(v, 0.16 * kwW);
		else if (g.tpl === 'D') setL(v, L_(lastK) + 0.12 * inkW(lastK));
		else setL(v, 0.5 * kwW);
	});
	// ---- căn THẲNG theo ký tự Việt chỉ định (vd "người" thẳng chữ h cuối của "sức mạnh", "chỉ cần" thẳng "ng" của "đúng")
	g.al.forEach(({li, ri, ci}) => {
		let local = ci;
		const ref = byLine[ri].find((v) => { const n = textOf(v.words).length; if (local <= n - 1) return true; local -= n + 1; return false; });
		const tgt = byLine[li][0];
		if (!ref || !tgt) return;
		const t = textOf(ref.words);
		const cx = ref.x + metrics(ref.role, ref.px, t.slice(0, local)).w + profileOf(ref.role, ref.px, t[local]).inkL;
		byLine[li].forEach((v) => setL(v, cx));
	});
	// ---- dọc: sát theo hình mực (FINAL_1 gần như chạm nhau); cặp overlap thì dòng dưới đè vào vùng chân đã tan của dòng trên
	const gap = Math.max(1, 0.008 * k);
	K.y = 0;
	// OVERLAP (kỹ thuật Việt): thân chữ (x-height) dòng dưới nằm ngay dưới baseline dòng trên, chỉ nét cao + dấu chọc vào vùng chân đã tan
	const X = xh();
	// mực dòng dưới chỉ được chạm tới vùng chân đã tan (FADE_CUT) ở các cột có mực dòng trên; thân dòng dưới chủ yếu nằm dưới baseline trên
	const ovBelow = (A: VL, B: VL) => Math.max(below(A, B, 0), A.y + 0.25 * B.px);
	for (let i = 1; i < kws.length; i++) {
		const A = kws[i - 1], v = kws[i];
		if (A.fade) v.y = ovBelow(A, v);
		else { const b = below(A, v, gap); v.y = Math.max(Number.isFinite(b) ? b : A.y + 0.9 * v.px, A.y + 0.62 * A.px); }
	}
	let up: VL = K;
	for (let i = leads.length - 1; i >= 0; i--) {
		const v = leads[i];
		if (g.tpl === 'L') { v.y = K.y; continue; } // cùng baseline với từ khoá
		if (v.fade) {
			// dòng dẫn mờ chân, từ khoá đè lên: baseline dẫn ngay trên đỉnh x-height của từ khoá
			const a = above(up, v, 0);
			v.y = Math.min(up.y - X * up.px, Number.isFinite(a) ? a : Infinity);
		} else {
			const a = above(up, v, gap);
			const cap = up.y - (up === K ? (X + 0.03) * up.px : 0.72 * v.px); // dẫn ngồi ngay trên hàng thân từ khoá, chân dẫn chạm nét cao của từ khoá
			v.y = Math.min(Number.isFinite(a) ? a : cap, cap);
		}
		up = v;
	}
	if (g.ldy) leads.forEach((v) => { v.y += g.ldy! * k; }); // Việt chỉnh tay: dòng dẫn dịch xuống
	let prev: VL = lastK;
	tails.forEach((v) => {
		if (prev.fade) v.y = ovBelow(prev, v);
		else {
			const b = below(prev, v, gap);
			const minStep = prev.kw ? 0.22 * prev.px : 0.74 * v.px;
			v.y = Math.max(Number.isFinite(b) ? b : prev.y + 0.9 * v.px, prev.y + minStep);
		}
		prev = v;
	});
	const all = [...leads, ...kws, ...tails];
	return {all, K, k, x0: Math.min(...all.map(L_)), x1: Math.max(...all.map(R_)), y0: Math.min(...all.map((v) => v.y + v.p.topMin)), y1: Math.max(...all.map((v) => v.y + v.p.botMax))};
};
const LOCK = new Map<string, ReturnType<typeof lockup>>();

const StackGroup: React.FC<{g: Group; frame: number}> = ({g, frame}) => {
	const s = shotAt(frame)!;
	const key = Object.keys(D.shots).find((kk) => D.shots[kk] === s)!;
	const U = s.U;
	const fa = Math.max(g.f0, s.f0), fb = Math.min(g.cut ? g.fEnd - 1 : g.fEnd + 9, s.f1);
	const seg = s.track.slice(fa - s.f0, fb - s.f0 + 1);
	// mép người thật bên phải (alpha RVM, dải đầu, phân vị 80) → khối chữ đặt sát bên phải, không đè tóc/mặt; tay khua qua thì che chữ
	const edge = pct(seg.map((t) => t[8]), 0.8);
	const x0 = edge + 0.28 * U;
	const avail = W - MARGIN - x0;
	const ck = `${key}:${g.id}`;
	if (!LOCK.has(ck)) LOCK.set(ck, lockup(g, avail));
	const L = LOCK.get(ck)!;
	const bw = L.x1 - L.x0, bh = L.y1 - L.y0;
	const sc = Math.min(1, Math.max(0.6, avail / bw));
	// vị trí "mềm": mỗi cụm lệch nhẹ khác nhau quanh tầm mắt (không thẳng cột, không cùng baseline)
	const vx = [0, 0.16, 0.05, 0.24, 0.1][g.id % 5] * U, vy = [-0.28, 0.14, -0.06, 0.28, -0.16][g.id % 5] * U;
	const left = Math.max(x0 - 0.05 * U, Math.min(x0 + vx, W - MARGIN - bw * sc));
	const cy = pct(seg.map((t) => t[1]), 0.5), chin = pct(seg.map((t) => t[3]), 0.5);
	let top = cy - 0.2 * U + vy - (bh * sc) / 2;
	top = Math.max(MARGIN, Math.min(top, Math.min(H - MARGIN, chin + 0.7 * U) - bh * sc));
	const ox = left - L.x0 * sc, oy = top - L.y0 * sc + Math.sin(frame / 24) * 0.03 * U;
	const r = g.cut ? 0 : outC((frame - g.fEnd + 1) / 5); // cụm cũ lùi sâu + tan nhanh
	if (r >= 1) return null;
	const lastK = Math.max(...L.all.filter((v) => v.kw).flatMap((v) => v.words.map((w) => w.f)));
	return (
		// "đẩy máy" rất nhẹ: khối chữ phóng dần 1 → 1.035 suốt đời cụm cho chữ luôn sống (tự rà: bản 4 đứng im quá sau khi hiện đủ)
		<div style={{position: 'absolute', left: ox, top: oy, transform: `scale(${sc * (1 - 0.1 * r) * (1 + 0.035 * clamp01((frame - g.f0) / 45))})`, transformOrigin: `${L.x0}px ${L.y0}px`, opacity: 1 - r, filter: r > 0 ? `blur(${r * 10}px)` : undefined}}>
			{L.all.map((o, i) => {
				const isY = o.role !== 's';
				const P = Math.round(o.px * 0.7);
				const fadeMask = `linear-gradient(to bottom, ${FEATHER.map(([y, a]) => `rgba(0,0,0,${a}) ${(P + o.p.bo + y * o.px).toFixed(1)}px`).join(', ')})`;
				// chiều sâu kiểu FINAL_1 ("đến từ", "từ", "giảm dần"): dòng đuôi CUỐI của cụm nhiều dòng hơi nhoè + nhạt như ở xa hơn
				const far = i === L.all.length - 1 && o.role === 's' && L.all.length >= 3;
				const st: React.CSSProperties = {
					position: 'absolute', left: o.x, top: o.y - o.p.bo - P, paddingTop: P, paddingBottom: P, height: o.px, boxSizing: 'content-box', font: cssFont(o.role, o.px), lineHeight: `${o.px}px`, whiteSpace: 'pre',
					color: isY ? YEL : '#fff', textShadow: isY ? GLOW_Y : GLOW_W, letterSpacing: lsp(o.role), wordSpacing: `${WSP}em`,
					filter: far ? 'blur(1.3px)' : 'blur(0.35px)', opacity: far ? 0.82 : 1,
					...(o.fade ? {WebkitMaskImage: fadeMask, maskImage: fadeMask, WebkitMaskSize: '100% 100%', maskSize: '100% 100%', WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat'} : {}),
				};
				const words = o.words.map((w, j) => <WordSpan key={j} w={w} role={o.role} kw={o.kw} frame={frame} fx={g.fx} idx={j} mode={g.tpl} />);
				const first = o === L.K;
				return (
					<React.Fragment key={i}>
						{o.kw && g.fx === 'echo' && <Echo st={st} words={o.words} frame={frame} from={lastK + 2} />}
						{o.kw && g.fx === 'repeat' && <Repeat st={st} words={o.words} frame={frame} from={lastK + 3} />}
						{g.fx === 'grunge' && isY ? (
							<GrungeLine words={o.words} st={st} frame={frame} seed={g.id * 13 + i} fEnd={g.fEnd} />
						) : g.fx === 'type' && o.kw ? (
							<TypeLine words={o.words} st={st} frame={frame} fEnd={g.cut ? g.fEnd : g.fEnd + 1} />
						) : g.fx === 'chroma' && o.kw ? (
							<ChromaLine words={o.words} st={st} frame={frame} />
						) : o.kw && g.fx === 'split' ? (
							<Split st={st} frame={frame} at={lastK + 5} x={L_(o)} y={o.y} px={o.px} w={inkW(o)}>{words}</Split>
						) : (
							<div style={{...st, opacity: o.kw && g.fx === 'strike' && frame > lastK + 6 ? 0.8 : st.opacity}}>{words}</div>
						)}
						{o.kw && g.fx === 'strike' && <Strike x={L_(o)} y={o.y} px={o.px} w={inkW(o)} frame={frame} from={lastK + 4 + (o === L.K ? 0 : 2)} />}
						{first && g.fx === 'wave' && <Wave x={R_(o) + o.px * 0.12} y={o.y} px={o.px} frame={frame} from={o.words[0].f} />}
						{first && g.fx === 'vf' && <Finder x={L_(o)} y={o.y} px={o.px} w={inkW(o)} frame={frame} from={o.words[0].f - 1} />}
					</React.Fragment>
				);
			})}
		</div>
	);
};

// ---------- element sáng tạo (gắn nghĩa câu) ----------
const Strike: React.FC<{x: number; y: number; px: number; w: number; frame: number; from: number}> = ({x, y, px, w, frame, from}) => {
	const p = outC((frame - from) / 6);
	if (p <= 0) return null;
	return <div style={{position: 'absolute', left: x - px * 0.06, top: y - px * 0.34, width: (w + px * 0.12) * p, height: Math.max(4, px * 0.07), background: YEL, borderRadius: px, boxShadow: '0 0 3px rgba(170,255,205,0.95), 0 0 9px rgba(38,196,110,0.5)', transform: 'rotate(-3.5deg)', transformOrigin: '0 50%'}} />;
};
const Wave: React.FC<{x: number; y: number; px: number; frame: number; from: number}> = ({x, y, px, frame, from}) => {
	const e = outC((frame - from) / 8);
	if (e <= 0) return null;
	return (
		<div style={{position: 'absolute', left: x, top: y - px * 0.6, height: px * 0.6, display: 'flex', alignItems: 'center', gap: px * 0.05}}>
			{Array.from({length: 9}, (_, i) => {
				const h = (0.18 + 0.82 * Math.abs(Math.sin(frame * 0.42 + i * 0.95) * Math.cos(frame * 0.17 + i * 0.4))) * e;
				return <div key={i} style={{width: Math.max(3, px * 0.05), height: px * 0.56 * h, background: '#fff', borderRadius: 4, boxShadow: '0 0 6px rgba(255,255,255,0.45)'}} />;
			})}
		</div>
	);
};
const Finder: React.FC<{x: number; y: number; px: number; w: number; frame: number; from: number}> = ({x, y, px, w, frame, from}) => {
	const p = outC((frame - from) / 7);
	if (p <= 0) return null;
	const pad = px * 0.18, x0 = x - pad, y0 = y - px * 0.88, bw = w + pad * 2, bh = px * 1.1;
	const s = 1.25 - 0.25 * p, arm = px * 0.26, th = Math.max(3, px * 0.035);
	const c = (l: number, t: number, bx: string, by: string) => <div style={{position: 'absolute', left: l, top: t, width: arm, height: arm, [`border${by}`]: `${th}px solid #fff`, [`border${bx}`]: `${th}px solid #fff`, boxShadow: '0 0 5px rgba(255,255,255,0.3)'} as React.CSSProperties} />;
	const blink = Math.floor((frame - from) / 12) % 2 === 0;
	return (
		<div style={{position: 'absolute', left: x0, top: y0, width: bw, height: bh, opacity: p, transform: `scale(${s})`, transformOrigin: '50% 50%'}}>
			{c(0, 0, 'Left', 'Top')}
			{c(bw - arm, 0, 'Right', 'Top')}
			{c(0, bh - arm, 'Left', 'Bottom')}
			{c(bw - arm, bh - arm, 'Right', 'Bottom')}
			<div style={{position: 'absolute', right: 0, top: -px * 0.36, display: 'flex', alignItems: 'center', gap: px * 0.07, font: `${px * 0.22}px ${FAM.s}`, color: '#fff', letterSpacing: '0.1em'}}>
				<div style={{width: px * 0.12, height: px * 0.12, borderRadius: '50%', background: '#ff3b30', opacity: blink ? 1 : 0.25, boxShadow: '0 0 8px rgba(255,59,48,0.8)'}} />
				rec
			</div>
		</div>
	);
};
const Echo: React.FC<{st: React.CSSProperties; words: Word[]; frame: number; from: number}> = ({st, words, frame, from}) => {
	const p = outC((frame - from) / 9);
	if (p <= 0) return null;
	return (
		<>
			{[0.8, 0.45].map((o, i) => (
				<div key={i} style={{...st, color: 'transparent', textShadow: 'none', WebkitTextStroke: `2px rgba(255,255,255,${o})`, transform: `translate(${(0.4 - 0.32 * p) * (i + 1)}em, ${-(0.3 - 0.22 * p) * (i + 1)}em)`, opacity: p}}>
					{textOf(words)}
				</div>
			))}
		</>
	);
};
const Repeat: React.FC<{st: React.CSSProperties; words: Word[]; frame: number; from: number}> = ({st, words, frame, from}) => (
	<>
		{[0, 1].map((i) => {
			const p = outC((frame - from - i * 4) / 6);
			if (p <= 0) return null;
			return <div key={i} style={{...st, opacity: (i === 0 ? 0.36 : 0.16) * p, transform: `translate(${(i + 1) * 0.14 * p}em, ${-(i + 1) * 0.14 * p}em)`, filter: `blur(${(i + 1) * 0.8}px)`}}>{textOf(words)}</div>;
		})}
	</>
);
const Split: React.FC<{st: React.CSSProperties; frame: number; at: number; x: number; y: number; px: number; w: number; children: React.ReactNode}> = ({st, frame, at, x, y, px, w, children}) => {
	const q = outC((frame - at) / 6);
	const flash = frame >= at && frame < at + 5 ? 1 - (frame - at) / 5 : 0;
	const up = 'polygon(-20% -20%, 120% -20%, 120% 38%, -20% 58%)', dn = 'polygon(-20% 58%, 120% 38%, 120% 120%, -20% 120%)';
	return (
		<>
			<div style={{...st, clipPath: up, transform: `translate(${-q * 0.04}em, ${-q * 0.05}em) rotate(${-q * 1.2}deg)`}}>{children}</div>
			<div style={{...st, clipPath: dn, transform: `translate(${q * 0.04}em, ${q * 0.04}em) rotate(${q * 0.5}deg)`}}>{children}</div>
			{flash > 0 && <div style={{position: 'absolute', left: x - px * 0.1, top: y - px * 0.12, width: w * 1.08, height: 3, background: '#fff', opacity: flash, transform: `rotate(${-Math.atan2(px * 0.45, w) * 57.3}deg)`, transformOrigin: '0 50%', boxShadow: '0 0 10px #fff, 0 0 3px #fff'}} />}
		</>
	);
};

// ---------- cụm uốn cung ôm sát bên phải đầu (hệ hook): cung trong = dẫn nhỏ, cung ngoài = từ khoá + đuôi ----------
const ArcText: React.FC<{id: string; items: {w: Word; role: Role; px: number}[]; cx: number; cy: number; R: number; a0: number; frame: number; fx: string; k: number}> = ({id, items, cx, cy, R, a0, frame, fx, k}) => {
	const len = items.reduce((a, it) => a + measure(it.role, it.px * k, it.w.w + ' '), 0);
	const span = len / R + 0.05;
	const P = (a: number) => `${(cx + R * Math.cos(a)).toFixed(1)} ${(cy + R * Math.sin(a)).toFixed(1)}`;
	const d = `M ${P(a0)} A ${R} ${R} 0 ${span > Math.PI ? 1 : 0} 1 ${P(a0 + span)}`;
	const layer = (yellow: boolean) => (
		<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: yellow ? 'drop-shadow(0 0 2px rgba(170,255,205,1)) drop-shadow(0 0 6px rgba(43,211,120,0.85)) drop-shadow(0 0 13px rgba(244,176,15,0.45))' : 'drop-shadow(0 0 3px rgba(255,255,255,0.5)) drop-shadow(0 0 8px rgba(255,255,255,0.16))'}}>
			<defs>
				<path id={`${id}${yellow ? 'y' : 'w'}`} d={d} />
			</defs>
			<text style={{whiteSpace: 'pre'}}>
				<textPath href={`#${id}${yellow ? 'y' : 'w'}`} startOffset="0">
					{items.map((it, i) => {
						const p = outC((frame - (it.w.f - 1)) / 7);
						const isY = it.role !== 's';
						let dy = (1 - p) * -it.px * 0.3;
						if (fx === 'shake' && it.role === 'k' && frame >= it.w.f && frame - it.w.f < 14) {
							const rr = Math.sin((frame + i * 7) * 12.9898) * 43758.5453;
							dy += (rr - Math.floor(rr) - 0.5) * it.px * 0.14 * (1 - (frame - it.w.f) / 14);
						}
						return (
							<tspan key={i} baselineShift={dy} style={{font: cssFont(it.role, it.px * k), fill: isY === yellow ? (isY ? YEL : '#fff') : 'transparent', fillOpacity: frame < it.w.f - 1 ? 0 : p, letterSpacing: lsp(it.role)}}>
								{it.w.w + ' '}
							</tspan>
						);
					})}
				</textPath>
			</text>
		</svg>
	);
	return (
		<>
			{layer(false)}
			{layer(true)}
		</>
	);
};
const ArcGroup: React.FC<{g: Group; frame: number}> = ({g, frame}) => {
	const s = shotAt(frame)!;
	const U = s.U;
	const [cx, , top, chin] = trackAt(s, frame);
	const headH = chin - top;
	const hc = top + headH * 0.5;
	const m = g.lines.findIndex((l) => l.role === 'k');
	const toItems = (ls: Line[]) => ls.flatMap((l) => l.words.map((w) => ({w, role: l.role, px: sizeOf(l.role, U)})));
	const inner = toItems(g.lines.slice(0, m)), outer = toItems(g.lines.slice(m));
	const Ri = 0.6 * headH + 0.25 * U, Ro = Ri + 0.95 * sizeOf('k', U);
	const amin = (R: number) => Math.asin(Math.max(-1, Math.min(1, (MARGIN + 10 - hc) / R)));
	const AMAX = (62 * Math.PI) / 180;
	const fit = (its: typeof inner, R: number) => Math.min(1, ((AMAX - amin(R)) * R) / Math.max(1, its.reduce((a, it) => a + measure(it.role, it.px, it.w.w + ' '), 0)));
	const k = Math.min(fit(inner, Ri), fit(outer, Ro));
	const drift = ((frame - g.f0) * 0.04 * Math.PI) / 180;
	const kStart = outer[0]?.w.f ?? g.f0;
	const turn = g.fx === 'rot' ? ((1 - outC((frame - kStart + 2) / 14)) * (55 * Math.PI)) / 180 : 0; // "quay đầu": cung quét vòng lên quanh đầu
	const r = g.cut ? 0 : outC((frame - g.fEnd + 1) / 5);
	if (r >= 1) return null;
	return (
		<div style={{position: 'absolute', inset: 0, opacity: 1 - r, filter: r > 0 ? `blur(${r * 10}px)` : undefined}}>
			{inner.length > 0 && <ArcText id={`ai${g.id}`} items={inner} cx={cx} cy={hc} R={Ri} a0={amin(Ri) + drift} frame={frame} fx={g.fx} k={k} />}
			<ArcText id={`ao${g.id}`} items={outer} cx={cx} cy={hc} R={Ro} a0={amin(Ro) + drift + turn} frame={frame} fx={g.fx} k={k} />
		</div>
	);
};

// ---------- VÒNG CHỮ 3D TRÊN ĐẦU (Việt: "chữ quay đầu quay vòng tròn 3D trên đầu nhân vật, kèm hiệu ứng như số 8" = tách màu + pound in) ----------
// Vòng nằm ngang quanh đỉnh tóc, nghiêng 16° về camera, quay liên tục. Nửa SAU đi khuất sau đầu (lớp back → bị che bởi alpha người),
// nửa TRƯỚC đè lên tóc (lớp front, ghép trên người). Dòng dẫn trắng nhỏ căn giữa phía trên vòng.
const RingGroup: React.FC<{g: Group; frame: number; layer: 'back' | 'front'}> = ({g, frame, layer}) => {
	const s = shotAt(frame)!;
	const U = s.U;
	const [cx, , top, chin] = trackAt(s, frame);
	const headH = chin - top;
	const kw = g.lines.find((l) => l.role === 'k')!;
	const lead = g.lines.filter((l) => l.role !== 'k');
	const age = frame - (kw.words[0].f - 1);
	const r = g.cut ? 0 : outC((frame - g.fEnd + 1) / 5);
	if (r >= 1) return null;
	const R = 0.56 * headH, cyR = top + 0.13 * headH, TILT = 16;
	const px = Math.min(70, 1.05 * U);
	const unit = textOf(kw.words) + '  •  ';
	const uw = measure('k', px, unit);
	const reps = Math.max(2, Math.round((2 * Math.PI * R) / uw));
	const fit = (2 * Math.PI * R) / (uw * reps);
	let acc = 0;
	const items = [...unit.repeat(reps)].map((c) => {
		const w = measure('k', px, c) * fit;
		const a = (acc + w / 2) / R;
		acc += w;
		return {c, a};
	});
	const spin = (-(frame - g.f0) * 3.2 * Math.PI) / 180;
	const c = chromaAt(Math.max(0, age));
	const vis = age >= 0;
	return (
		<div style={{position: 'absolute', inset: 0, opacity: 1 - r, filter: r > 0 ? `blur(${r * 10}px)` : undefined}}>
			{layer === 'back' && lead.length > 0 && (
				<div style={{position: 'absolute', left: cx, top: cyR - R * Math.sin((TILT * Math.PI) / 180) - px * 1.25, transform: 'translateX(-50%)', font: cssFont('s', Math.min(46, 0.9 * U)), lineHeight: 1, whiteSpace: 'pre', color: '#fff', textShadow: GLOW_W, letterSpacing: lsp('s'), wordSpacing: `${WSP}em`}}>
					{lead.flatMap((l) => l.words).map((w, j) => <WordSpan key={j} w={w} role="s" kw={false} frame={frame} fx="" idx={j} />)}
				</div>
			)}
			{vis && (
				<div style={{position: 'absolute', left: cx, top: cyR, perspective: 1600, transform: `translate(${c.shake}px, 0) scale(${c.sc})`}}>
					<div style={{position: 'absolute', transformStyle: 'preserve-3d', transform: `rotateX(${-TILT}deg)`}}>
						{items.map((it, i) => {
							const th = it.a + spin;
							const front = Math.cos(th) > 0;
							if (it.c === ' ' || front !== (layer === 'front')) return null;
							return (
								<span key={i} style={{position: 'absolute', left: 0, top: 0, font: cssFont('k', px), lineHeight: 1, color: YEL, whiteSpace: 'pre', transform: `translate(-50%, -78%) rotateY(${(th * 180) / Math.PI}deg) translateZ(${R}px) skewX(${c.sk}deg)`, backfaceVisibility: 'visible', textShadow: chromaShadow(c.off, c.smear, c.hot), opacity: (front ? 1 : 0.55) * clamp01(age / 3)}}>
									{it.c}
								</span>
							);
						})}
					</div>
				</div>
			)}
		</div>
	);
};

export const ChuARoll: React.FC<{layer?: 'back' | 'front'}> = ({layer = 'back'}) => {
	const frame = useCurrentFrame();
	const [ready, setReady] = useState(false);
	const [h] = useState(() => delayRender('fonts'));
	useEffect(() => {
		loadFonts().then(() => {
			setReady(true);
			continueRender(h);
		});
	}, [h]);
	const s = shotAt(frame);
	const live = s && ready ? D.groups.filter((g) => frame >= g.f0 && frame < (g.cut ? g.fEnd : g.fEnd + 10) && g.shots.some((k) => D.shots[String(k)] === s)) : [];
	// lớp 'front' chỉ chứa nửa trước của vòng 3D (ghép TRÊN người); mọi thứ khác ở lớp 'back' (đi sau người)
	return (
		<AbsoluteFill>
			{live.map((g) =>
				g.layout === 'ring' ? <RingGroup key={g.id} g={g} frame={frame} layer={layer} /> : layer === 'front' ? null : g.layout === 'arc' ? <ArcGroup key={g.id} g={g} frame={frame} /> : <StackGroup key={g.id} g={g} frame={frame} />,
			)}
		</AbsoluteFill>
	);
};
