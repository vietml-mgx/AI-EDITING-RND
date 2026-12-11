// TEST 13/11 · SaaS UI animation — áp 10 video YouTube "SAAS ANIMATION TUTORIAL AFTER EFFECT" (kho: refs\_KIEN-THUC-saas-animation-AE.md)
// vào style nhà VML (teal tối #022A32 + mint #00F7A9, Futura Regular chữ thường). 4:3 1440×1080, 30 fps, 8 s.
// Kỹ thuật dùng (mã video trong file kiến thức): nền blob sống (V4/V8) · thanh prompt kính + viền sáng quét (V1/V8) · gõ chữ có loé màu (V8/V9)
// · con trỏ nghiêng 3D theo vận tốc (V4) · click: tốc độ đỉnh đúng frame click + gợn chấm bi (V7) + mũi tên thoát khỏi nút (V8)
// · container morph có lấy đà + vượt đà, nội dung đổi qua matte (V6/V1) · thẻ nảy 4 frame lệch 2 frame (V9/V3)
// · effector: hàng nào gần con trỏ thì nhô + sáng (V3) · camera đẩy chậm + nảy ở cú click (V8/V1).
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {kf, Key} from '../p3mg/kf';

export const W = 1440, H = 1080, FPS = 30, N = 240;
const C = {bg0: '#04323C', bg1: '#011519', mint: '#00F7A9', cyan: '#2FB8C9', white: '#F2F7F5'};
const M = (a: number) => `rgba(0,247,169,${a})`;
const Wh = (a: number) => `rgba(255,255,255,${a})`;
const FONT = 'SaasFutR';
let FP: Promise<void> | null = null;
const useFont = () => {
	const [h] = useState(() => delayRender('font'));
	useEffect(() => {
		(FP ??= new FontFace(FONT, `url(${staticFile('fonts/SFUFuturaRegular.TTF')})`).load().then((f) => {
			(document.fonts as unknown as {add: (x: FontFace) => void}).add(f);
		})).then(() => continueRender(h));
	}, [h]);
};
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (a: number, b: number, x: number) => {
	const t = cl((x - a) / (b - a));
	return t * t * (3 - 2 * t);
};

// ---------- NHỊP (frame) ----------
const T = {pillIn: 6, typeA: 22, typeStep: 2, click: 92, antic: 104, morph: 110, morphEnd: 128, rows: 122, click2: 200};
const CX = 720, CY = 540, U = 1.22; // U = phóng cả cụm UI cho vừa khung 4:3 xem trên điện thoại
const PROMPT = 'cắt sao cho video cuốn hơn?';
const ROWS = ['hard cut', 'j-cut', 'match cut', 'cut on action'];
const CARD = {w: 860, h: 540};
const ROW = {w: 780, h: 84, gap: 18, top: CY - CARD.h / 2 + 82};
const rowY = (i: number) => ROW.top + ROW.h / 2 + i * (ROW.h + ROW.gap);
const BTN = {x: CX + 380 - 16 - 36, y: CY, d: 72};

// ---------- CON TRỎ ----------
const curX = (f: number) => kf(f, [[40, 1290, 'ease'], [88, BTN.x + 4, 'ease'], [96, BTN.x, 'ease'], [130, 1160, 'ease'], [160, 1000, 'ease'], [186, 968, 'ease'], [240, 974]] as Key[]);
const curY = (f: number) => kf(f, [[40, 1010, 'ease'], [88, BTN.y + 6, 'ease'], [96, BTN.y + 2, 'ease'], [130, 640, 'ease'], [160, rowY(0), 'ease'], [172, rowY(1), 'ease'], [186, rowY(2) + 4, 'ease'], [240, rowY(2) + 8]] as Key[]);

// ---------- NỀN SỐNG: 3 blob mờ trôi chu kỳ nguyên tố + lưới chấm mờ + vignette ----------
const LivingBg: React.FC<{f: number; cam: number}> = ({f, cam}) => {
	const s = f / FPS;
	const blob = (x: number, y: number, w: number, h: number, col: string, px: number, py: number, ps: number, ph: number) => {
		const dx = 60 * Math.sin((2 * Math.PI * s) / px + ph), dy = 40 * Math.sin((2 * Math.PI * s) / py + ph * 1.7);
		const k = 1 + 0.08 * Math.sin((2 * Math.PI * s) / ps + ph);
		return <div style={{position: 'absolute', left: x - w / 2 + dx, top: y - h / 2 + dy, width: w, height: h, borderRadius: '50%', background: col, filter: 'blur(110px)', transform: `scale(${k}) rotate(${12 * Math.sin((2 * Math.PI * s) / 11 + ph)}deg)`}} />;
	};
	const m = 'radial-gradient(ellipse 60% 60% at 50% 50%, #000 20%, transparent 80%)';
	return (
		<AbsoluteFill style={{transform: `scale(${1 + (cam - 1) * 0.4})`}}>
			<AbsoluteFill style={{background: `radial-gradient(ellipse 80% 75% at 52% 46%, ${C.bg0} 0%, #022A32 45%, ${C.bg1} 100%)`}} />
			{blob(420, 300, 820, 520, 'rgba(0,247,169,0.20)', 7, 5, 11, 0)}
			{blob(1100, 760, 900, 560, 'rgba(47,184,201,0.22)', 11, 7, 5, 2)}
			{blob(980, 220, 620, 420, 'rgba(10,90,90,0.55)', 5, 11, 7, 4)}
			<svg width={W} height={H} style={{position: 'absolute', inset: 0, WebkitMaskImage: m, maskImage: m, opacity: 0.9}}>
				<defs>
					<pattern id="dot" width="36" height="36" patternUnits="userSpaceOnUse">
						<circle cx="18" cy="18" r="1.3" fill={Wh(0.07)} />
					</pattern>
				</defs>
				<rect width={W} height={H} fill="url(#dot)" />
			</svg>
			<AbsoluteFill style={{boxShadow: 'inset 0 0 260px 60px rgba(0,8,10,0.6)'}} />
		</AbsoluteFill>
	);
};

// ---------- GỢN CLICK: vòng chấm bi nở nhanh nhất ĐÚNG frame click (V7) + vòng mảnh trễ 3 frame + loé ----------
const Ripple: React.FC<{f: number; at: number; x: number; y: number; R: number}> = ({f, at, x, y, R}) => {
	if (f < at || f > at + 40) return null;
	const t = (f - at) / 34;
	const r = 8 + (R - 8) * (1 - Math.pow(1 - cl(t), 4));
	const op = 1 - sm(0.35, 1, t);
	const t2 = cl((f - at - 3) / 34), r2 = 8 + R * 0.8 * (1 - Math.pow(1 - t2, 4));
	const gap = (2 * Math.PI * r) / 46;
	const flash = Math.exp(-(f - at) / 3.5);
	return (
		<svg width={W} height={H} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
			<defs>
				<radialGradient id={`fl${at}`}>
					<stop offset="0%" stopColor={M(0.55)} />
					<stop offset="100%" stopColor={M(0)} />
				</radialGradient>
			</defs>
			<circle cx={x} cy={y} r={70 + 60 * (1 - flash)} fill={`url(#fl${at})`} opacity={flash} />
			<circle cx={x} cy={y} r={r} fill="none" stroke={C.mint} strokeWidth={9 - 6 * cl(t)} strokeDasharray={`0 ${gap}`} strokeLinecap="round" opacity={op} style={{filter: `drop-shadow(0 0 6px ${M(0.9)})`}} />
			{f >= at + 3 && <circle cx={x} cy={y} r={r2} fill="none" stroke={Wh(0.7)} strokeWidth={1.4} opacity={op * 0.8} />}
		</svg>
	);
};

// ---------- MINI TIMELINE trong mỗi hàng (diễn đúng nghĩa từng kiểu cắt) ----------
const Mini: React.FC<{k: number; sel: number; f: number; hov: number}> = ({k, sel, f, hov}) => {
	const w = 446, h = 84, vy = 18, vh = 24, ay = 50, ah = 14;
	const cut = [214, 250, 223, 223][k];
	const aCut = k === 1 ? 170 : cut;
	const A = C.cyan, B = C.mint;
	const blk = (x0: number, x1: number, y: number, hh: number, col: string, a: number) => <rect x={x0} y={y} width={Math.max(0, x1 - x0)} height={hh} rx={hh / 2.6} fill={col} opacity={a} />;
	const ph = f >= T.click2 ? kf(f, [[T.click2 + 4, 0, 'ease'], [T.click2 + 34, w]]) : -1;
	return (
		<svg width={w} height={h} style={{overflow: 'visible'}}>
			{blk(0, cut - 3, vy, vh, A, 0.75 + 0.25 * hov)}
			{blk(cut + 3, w, vy, vh, B, 0.75 + 0.25 * hov)}
			{blk(0, aCut - 3, ay, ah, A, 0.35 + 0.2 * hov)}
			{blk(aCut + 3, w, ay, ah, B, 0.35 + 0.2 * hov)}
			{/* sóng âm nhỏ */}
			{Array.from({length: 40}, (_, i) => {
				const x = 6 + i * 11;
				const a = 2 + 4 * Math.abs(Math.sin(i * 1.7 + k));
				return <line key={i} x1={x} x2={x} y1={ay + ah / 2 - a} y2={ay + ah / 2 + a} stroke="rgba(1,21,25,0.55)" strokeWidth={2} strokeLinecap="round" />;
			})}
			{/* vết cắt */}
			<line x1={cut} x2={cut} y1={vy - 8} y2={(k === 1 ? vy + vh : ay + ah) + 6} stroke={Wh(0.85)} strokeWidth={2} strokeDasharray="3 4" />
			{k === 1 && <path d={`M ${cut} ${vy + vh + 3} L ${cut} ${ay - 4} L ${aCut} ${ay - 4} L ${aCut} ${ay + ah + 6}`} fill="none" stroke={Wh(0.85)} strokeWidth={2} strokeDasharray="3 4" />}
			{k === 2 && (
				<>
					<circle cx={cut - 30} cy={vy + vh / 2} r={8} fill="none" stroke="#011519" strokeWidth={3} />
					<circle cx={cut + 30} cy={vy + vh / 2} r={8} fill="none" stroke="#011519" strokeWidth={3} />
					<line x1={cut - 22} x2={cut + 22} y1={vy + vh / 2} y2={vy + vh / 2} stroke="#011519" strokeWidth={2} strokeDasharray="2 3" />
				</>
			)}
			{k === 3 &&
				[-52, -36, 22, 38].map((d, i) => <path key={i} d={`M ${cut + d} ${vy + 6} l 8 6 l -8 6`} fill="none" stroke="#011519" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />)}
			{/* playhead chạy qua hàng được chọn */}
			{sel > 0.02 && ph >= 0 && (
				<g opacity={sel}>
					<line x1={ph} x2={ph} y1={vy - 12} y2={ay + ah + 10} stroke={C.white} strokeWidth={2.5} style={{filter: `drop-shadow(0 0 6px ${M(1)})`}} />
					<path d={`M ${ph - 7} ${vy - 18} h 14 l -7 8 z`} fill={C.white} />
				</g>
			)}
		</svg>
	);
};

export const SaasTest: React.FC = () => {
	useFont();
	const f = useCurrentFrame();

	// camera: đẩy chậm cả clip + nảy ở 2 cú click + lùi nhẹ lúc kết (V1/V8)
	const punch = (at: number, amp: number) => (f >= at ? amp * Math.exp(-(f - at) / 7) * Math.min(1, (f - at + 1) / 2) : 0);
	const cam = kf(f, [[0, 1.05, 'out'], [40, 1.0, 'lin'], [200, 1.035, 'out'], [226, 0.985, 'ease'], [240, 0.982]] as Key[]) + punch(T.click, 0.018) + punch(T.click2, 0.012);
	const camY = kf(f, [[0, 14, 'out'], [60, 0, 'ease'], [240, -6]] as Key[]);

	// ---- container: pill → (lấy đà) → thẻ, vượt đà rồi đậu (V6) ----
	const inY = kf(f, [[T.pillIn, 90, 'out'], [T.pillIn + 22, 0]] as Key[]);
	const inS = kf(f, [[T.pillIn, 0.93, 'out'], [T.pillIn + 22, 1]] as Key[]);
	const inO = kf(f, [[T.pillIn, 0, 'lin'], [T.pillIn + 6, 1]] as Key[]);
	const pw = kf(f, [[T.antic, 760, 'ease'], [T.morph, 722, 'out'], [T.morphEnd - 6, 884, 'ease'], [T.morphEnd + 6, CARD.w]] as Key[]);
	const ph = kf(f, [[T.antic, 104, 'ease'], [T.morph, 98, 'out'], [T.morphEnd - 4, CARD.h + 16, 'ease'], [T.morphEnd + 8, CARD.h]] as Key[]);
	const prot = kf(f, [[T.antic, 0, 'ease'], [T.morph, -1.6, 'out'], [T.morphEnd - 4, 1.1, 'ease'], [T.morphEnd + 8, 0]] as Key[]);
	const pr = Math.min(ph / 2, kf(f, [[T.morph, 52, 'ease'], [T.morphEnd, 38]] as Key[]));
	const drift = f > T.morphEnd ? 3 * Math.sin((2 * Math.PI * (f / FPS)) / 5) : 0;
	const sweep = kf(f, [[16, -40, 'ease'], [120, 320, 'ease'], [240, 520]] as Key[]);

	// ---- chữ prompt gõ từng ký tự, ký tự mới loé mint rồi về trắng (V8/V9) ----
	const chars = Array.from(PROMPT);
	const nShown = cl(Math.floor((f - T.typeA) / T.typeStep) + 1, 0, chars.length);
	const txtExitY = kf(f, [[T.antic - 2, 0, 'in'], [T.antic + 10, -80]] as Key[]);
	const caretOn = f < T.typeA + chars.length * T.typeStep ? 1 : f < T.click ? (Math.floor((f - T.typeA - chars.length * T.typeStep) / 8) % 2 === 0 ? 1 : 0) : 0;

	// ---- nút gửi: bấm co, loé mint, mũi tên thoát lên + mũi tên mới nảy về (V8) ----
	const btnS = kf(f, [[T.click - 1, 1, 'out'], [T.click + 2, 0.86, 'out'], [T.click + 8, 1.04, 'ease'], [T.click + 12, 1]] as Key[]);
	const btnFill = sm(T.click, T.click + 3, f) * (1 - sm(T.antic + 4, T.antic + 10, f));
	const btnO = 1 - sm(T.antic + 2, T.antic + 8, f);
	const a1 = kf(f, [[T.click, 0, 'in'], [T.click + 6, -70]] as Key[]);
	const a2 = kf(f, [[T.click + 5, 70, 'out'], [T.click + 11, -6, 'ease'], [T.click + 15, 0]] as Key[]);

	// ---- con trỏ: nghiêng 3D theo vận tốc (V4), co lại khi click ----
	const cx = curX(f), cy = curY(f);
	const vx = cx - curX(f - 1), vy = cy - curY(f - 1);
	const curS = kf(f, [[T.click - 2, 1, 'out'], [T.click, 0.84, 'out'], [T.click + 6, 1]] as Key[]) * kf(f, [[T.click2 - 2, 1, 'out'], [T.click2, 0.86, 'out'], [T.click2 + 6, 1]] as Key[]);
	const curO = kf(f, [[40, 0, 'lin'], [46, 1]] as Key[]);

	const L = CX - pw / 2, Tp = CY - ph / 2;
	const isCard = f >= T.morph + 6;

	return (
		<AbsoluteFill style={{background: C.bg1, overflow: 'hidden', fontFamily: FONT}}>
			<LivingBg f={f} cam={cam} />
			<AbsoluteFill style={{transform: `translateY(${camY}px) scale(${cam * U})`, transformOrigin: '50% 50%'}}>
				{/* bóng đổ mềm dưới container */}
				<div style={{position: 'absolute', left: L + 30, top: Tp + 40 + inY, width: pw - 60, height: ph, borderRadius: pr, background: 'rgba(0,6,8,0.55)', filter: 'blur(40px)', opacity: inO * 0.9, transform: `rotate(${prot}deg) translateY(${drift}px)`}} />
				{/* CONTAINER KÍNH */}
				<div
					style={{
						position: 'absolute', left: L, top: Tp + inY, width: pw, height: ph, borderRadius: pr, overflow: 'hidden', opacity: inO,
						transform: `scale(${inS}) rotate(${prot}deg) translateY(${drift}px)`,
						background: `linear-gradient(165deg, ${Wh(0.13)}, ${Wh(0.04)} 55%, ${Wh(0.07)})`,
						backdropFilter: 'blur(26px) saturate(140%)',
						border: `1px solid ${Wh(0.2)}`,
						boxShadow: `inset 0 1px 0 ${Wh(0.32)}, inset 0 0 50px ${M(0.06)}`,
					}}
				>
					{/* prompt + caret */}
					{f < T.antic + 12 && (
						<div style={{position: 'absolute', left: 46, top: 0, height: 104, display: 'flex', alignItems: 'center', fontSize: 40, letterSpacing: '-0.02em', color: C.white, transform: `translateY(${txtExitY}px)`, whiteSpace: 'pre'}}>
							{chars.slice(0, nShown).map((ch, i) => {
								const t = sm(T.typeA + i * T.typeStep, T.typeA + i * T.typeStep + 9, f);
								return (
									<span key={i} style={{color: `rgb(${Math.round(0 + 242 * t)},${Math.round(247 + 0 * t)},${Math.round(169 + 76 * t)})`, textShadow: `0 0 ${14 * (1 - t)}px ${M(0.9 * (1 - t))}`}}>
										{ch}
									</span>
								);
							})}
							<span style={{display: 'inline-block', width: 3, height: 44, marginLeft: 4, background: C.mint, opacity: caretOn, boxShadow: `0 0 10px ${M(0.9)}`}} />
						</div>
					)}
					{/* hint mờ trước khi gõ */}
					{f < T.typeA && <div style={{position: 'absolute', left: 46, top: 0, height: 104, display: 'flex', alignItems: 'center', fontSize: 40, letterSpacing: '-0.02em', color: Wh(0.28)}}>hỏi việt…</div>}
					{/* NỘI DUNG THẺ */}
					{isCard && (
						<>
							<div style={{position: 'absolute', left: 40, top: 26, fontSize: 26, color: M(0.85), letterSpacing: '0.01em', opacity: kf(f, [[T.morphEnd - 10, 0, 'lin'], [T.morphEnd - 4, 1]] as Key[]), transform: `translateY(${kf(f, [[T.morphEnd - 10, 24, 'out'], [T.morphEnd, 0]] as Key[])}px)`}}>
								4 cách cắt <span style={{color: Wh(0.45)}}>· việt mỏi lưng</span>
							</div>
							{[0, 1, 2].map((i) => (
								<div key={i} style={{position: 'absolute', right: 40 + i * 22, top: 36, width: 11, height: 11, borderRadius: 6, background: Wh(0.22), opacity: kf(f, [[T.morphEnd - 2 + i * 2, 0, 'lin'], [T.morphEnd + 3 + i * 2, 1]] as Key[])}} />
							))}
						</>
					)}
					{/* viền sáng quét (CC Light Sweep) */}
					<div style={{position: 'absolute', inset: 0, borderRadius: pr, padding: 1.6, background: `conic-gradient(from ${sweep}deg at 50% 50%, ${Wh(0)} 0deg, ${Wh(0)} 290deg, rgba(190,255,232,0.95) 330deg, ${Wh(0)} 360deg)`, WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude', opacity: 0.9}} />
				</div>

				{/* HÀNG — nằm ngoài container để nhô được (effector V3), cắt theo khung thẻ bằng clip-path */}
				{isCard &&
					ROWS.map((lab, i) => {
						const s0 = T.rows + i * 2;
						if (f < s0) return null;
						const y = kf(f, [[s0, 50, 'out'], [s0 + 4, -7, 'ease'], [s0 + 8, 2, 'ease'], [s0 + 12, 0]] as Key[]);
						const sc = kf(f, [[s0, 0.95, 'out'], [s0 + 4, 1.012, 'ease'], [s0 + 10, 1]] as Key[]);
						const op = kf(f, [[s0, 0, 'lin'], [s0 + 3, 1]] as Key[]);
						const act = sm(146, 156, f);
						const hov = act * Math.exp(-Math.pow((cy - rowY(i)) / 58, 2));
						const sel = i === 2 ? sm(T.click2, T.click2 + 5, f) : 0;
						const g = Math.max(hov, sel);
						return (
							<div key={i} style={{position: 'absolute', left: CX - ROW.w / 2, top: rowY(i) - ROW.h / 2 + y + drift, width: ROW.w, height: ROW.h, opacity: op, transform: `translateX(${12 * g}px) scale(${sc * (1 + 0.03 * g)})`, transformOrigin: '0% 50%', borderRadius: 20, background: `linear-gradient(90deg, rgba(0,247,169,${0.05 + 0.13 * g}), ${Wh(0.04 + 0.03 * g)})`, border: `1px solid rgba(160,255,225,${0.1 + 0.45 * g})`, boxShadow: `0 0 ${36 * g}px ${M(0.22 * g)}, inset 0 1px 0 ${Wh(0.12)}`}}>
								<div style={{position: 'absolute', left: 28, top: 0, height: ROW.h, display: 'flex', alignItems: 'center', fontSize: 31, letterSpacing: '-0.02em', color: C.white, opacity: 0.6 + 0.4 * g, textShadow: g > 0.05 ? `0 0 ${16 * g}px ${M(0.6 * g)}` : 'none'}}>
									<span style={{fontSize: 20, color: M(0.7 + 0.3 * g), marginRight: 16, width: 22}}>{`0${i + 1}`}</span>
									{lab}
								</div>
								<div style={{position: 'absolute', left: 300, top: 0}}>
									<Mini k={i} sel={sel} f={f} hov={g} />
								</div>
							</div>
						);
					})}

				{/* NÚT GỬI */}
				{btnO > 0.01 && (
					<div style={{position: 'absolute', left: BTN.x - BTN.d / 2 + (L - (CX - 380)), top: BTN.y - BTN.d / 2 + inY, width: BTN.d, height: BTN.d, borderRadius: '50%', overflow: 'hidden', opacity: inO * btnO, transform: `scale(${btnS * inS})`, background: btnFill > 0 ? `rgba(0,247,169,${0.15 + 0.85 * btnFill})` : Wh(0.12), border: `1px solid ${Wh(0.25)}`, boxShadow: btnFill > 0 ? `0 0 ${30 * btnFill}px ${M(0.7 * btnFill)}` : 'none'}}>
						<svg width={BTN.d} height={BTN.d} style={{position: 'absolute', inset: 0}}>
							{[a1, f >= T.click + 5 ? a2 : 999].map((dy, i) => (
								<g key={i} transform={`translate(0 ${dy})`} stroke={btnFill > 0.5 ? '#011519' : C.white} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" fill="none" style={{filter: i === 0 && f > T.click ? 'blur(1px)' : undefined}}>
									<path d="M36 50 V22 M24 33 L36 21 L48 33" />
								</g>
							))}
						</svg>
					</div>
				)}

				<Ripple f={f} at={T.click} x={BTN.x} y={BTN.y} R={560} />
				<Ripple f={f} at={T.click2} x={cx} y={cy} R={240} />

				{/* CON TRỎ */}
				<div style={{position: 'absolute', left: cx, top: cy, opacity: curO, transformOrigin: '0 0', transform: `perspective(700px) rotateX(${cl(-vy * 1.1, -24, 24)}deg) rotateY(${cl(vx * 1.1, -24, 24)}deg) rotateZ(${-8 + cl(vx * 0.25, -8, 8)}deg) scale(${curS})`, filter: `drop-shadow(0 10px 14px rgba(0,0,0,0.45)) blur(${Math.min(1.6, Math.hypot(vx, vy) * 0.05)}px)`}}>
					<svg width={56} height={70} style={{overflow: 'visible'}}>
						<path d="M0 0 L0 47 L12.6 36.4 L21 56 L29.4 52 L21 33.6 L37.8 33.6 Z" fill={C.white} stroke="rgba(1,21,25,0.85)" strokeWidth={2} strokeLinejoin="round" />
					</svg>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
