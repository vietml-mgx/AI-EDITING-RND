// S5 · lớp DOM sắc nét ghim vào không gian 3D: bong bóng tin nhắn xanh + menu "Hệ điều hành từ chối" (P2).
// Mọi thứ là hàm thuần của frame f (frame trong cảnh).
import React from 'react';
import {IN_OUT, LAND} from '../../motion/easing';
import {POP_OVER_8} from '../../motion/motion2';
import {FUT, P, c01, mix} from './kit';
import {textWidth} from './kit3d';

/* mốc thời gian (phách của cảnh: 73 · 92 · 110 · 129 · 147) */
export const T_BUB = 72; // bong bóng vào
export const T_SEL = 85.5; // bôi đen chữ «bạn»
export const T_MENU = 91.5; // menu bật (phách 5)
export const T_TAP = 109.5; // nhấn "Sao chép"
export const T_DENY = 113; // menu lắc đầu → báo đỏ
export const T_HIT = 128.5; // chốt: «bạn» phồng + gạch đỏ

export const BUB_FS = 46;
export const BUB_PADX = 48;
export const BUB_H = 112;
const PRE = 'Nhưng họ không copy được ';
const KEY = 'bạn';
const MENU_FS = 31;
const MENU_H = 88;
const MENU_PAD = 27;
const ITEMS = ['Sao chép', 'Tra cứu', 'Chia sẻ'];
const DENY = 'Không thể sao chép';
const RED = '#ff453a';

export type BubM = {w1: number; w2: number; W0: number; items: number[]; menuW: number; denyW: number};
/** đo chữ thật (gọi sau khi font sẵn sàng) */
export const bubbleMetrics = (): BubM => {
	const fnt = `400 ${BUB_FS}px "SFU Futura"`;
	const w1 = textWidth(PRE, fnt);
	const w2 = textWidth(KEY, fnt);
	const mf = `700 ${MENU_FS}px "SFU Futura"`;
	const items = ITEMS.map((t) => Math.ceil(textWidth(t, mf)) + 2 * MENU_PAD);
	const menuW = items.reduce((a, b) => a + b, 0);
	const denyW = Math.ceil(textWidth(DENY, mf)) + 2 * MENU_PAD + 44;
	return {w1, w2, W0: Math.ceil(w1 + w2 + 2 * BUB_PADX), items, menuW, denyW};
};

const Lock: React.FC<{size: number; color: string}> = ({size, color}) => (
	<svg width={size} height={size} viewBox="0 0 24 24" style={{display: 'block'}}>
		<path d="M7.5 10.5 V7.6 a4.5 4.5 0 0 1 9 0 V10.5" stroke={color} strokeWidth={2.4} fill="none" strokeLinecap="round" />
		<rect x={4.6} y={10.2} width={14.8} height={10.6} rx={2.8} fill={color} />
	</svg>
);

/** Bong bóng + menu. Gốc toạ độ = góc trái trên của bong bóng (W0 × BUB_H). */
export const BubbleUI: React.FC<{f: number; m: BubM}> = ({f, m}) => {
	const W0 = m.W0;
	const banL = BUB_PADX + m.w1; // mép trái chữ «bạn»
	const banC = banL + m.w2 / 2;
	// P2 — các pha
	const sel = P(f, T_SEL, T_SEL + 5, LAND); // vệt chọn quét trái → phải
	const selOut = P(f, T_DENY + 9, T_DENY + 15, IN_OUT);
	const handleDrop = P(f, T_DENY + 7, T_DENY + 15, (t) => t * t); // tay nắm rơi rồi tan
	const menuIn = P(f, T_MENU, T_MENU + 8, POP_OVER_8);
	const menuA = c01((f - T_MENU) / 3);
	const press = c01((f - T_TAP) / 1.5) * (1 - c01((f - T_TAP - 3.5) / 2));
	const tapIn = P(f, T_TAP - 5, T_TAP, LAND);
	const tapOut = c01((f - T_TAP - 3) / 3);
	const deny = P(f, T_DENY, T_DENY + 7, IN_OUT);
	const dt = f - T_DENY;
	const shake = dt >= 0 && dt < 11 ? 24 * Math.sin(dt * 2.1) * (1 - dt / 11) : 0; // "lắc đầu" (ngoại lệ được phép)
	const selRed = c01(dt / 2.5); // vệt chọn ngả đỏ khi bị từ chối
	const itemsA = 1 - c01((f - T_DENY) / 3.5);
	const denyA = c01((f - T_DENY - 2.5) / 3.5);
	const hit = f >= T_HIT ? mix(1, 1.13, P(f, T_HIT, T_HIT + 4, LAND)) - 0.06 * P(f, T_HIT + 4, T_HIT + 12, IN_OUT) : 1;
	const glow = f >= T_HIT ? 1 - 0.55 * P(f, T_HIT + 3, T_HIT + 14, IN_OUT) : 0;
	const sq = P(f, T_DENY + 9, T_DENY + 17, IN_OUT); // gạch lượn đỏ
	const pillHit = f >= T_HIT ? 1 + 0.05 * (P(f, T_HIT, T_HIT + 3, LAND) - P(f, T_HIT + 3, T_HIT + 10, IN_OUT)) : 1;
	const menuW = mix(m.menuW, m.denyW, deny);
	const menuRight = -10; // menu neo mép phải bong bóng
	const caretX = W0 - banC; // tính từ mép phải bong bóng
	const tapX = W0 - menuRight - m.menuW + m.items[0] / 2; // tâm mục "Sao chép" (từ mép trái bong bóng)
	const sqW = m.w2 + 10;
	const waves = Math.max(3, Math.round(sqW / 15));
	const sqPath = `M2 7 ` + Array.from({length: waves}, (_, i) => `q ${((sqW - 4) / waves / 2).toFixed(2)} ${i % 2 ? 9 : -9} ${((sqW - 4) / waves).toFixed(2)} 0`).join(' ');

	return (
		<div style={{position: 'absolute', left: 0, top: 0, width: W0, height: BUB_H}}>
			{/* đuôi bong bóng (dưới-trái) */}
			<svg width={46} height={40} viewBox="0 0 46 40" style={{position: 'absolute', left: -15, bottom: -3, overflow: 'visible'}}>
				<path d="M44 0 C44 18 30 33 2 38 C16 40 34 36 46 22 Z" fill="#0f7bf2" />
			</svg>
			{/* thân */}
			<div style={{position: 'absolute', inset: 0, borderRadius: BUB_H / 2, background: 'linear-gradient(180deg,#3aa0ff 0%,#1485f8 46%,#0c74ee 100%)', boxShadow: 'inset 0 2px 0 rgba(255,255,255,.22), inset 0 -3px 6px rgba(0,40,120,.25), 0 10px 26px rgba(70,30,0,.22)', overflow: 'hidden'}}>
				{/* vệt sáng lướt qua bong bóng: lúc vừa đáp và lúc chốt (lớp sống, dẫn mắt về «bạn») */}
				{[
					[T_BUB + 6, 16, 0.3],
					[T_HIT + 3, 17, 0.26],
				].map(([t0, d, o], i) => {
					const t = (f - t0) / d;
					if (t <= 0 || t >= 1) return null;
					const e = IN_OUT(t);
					return <div key={i} style={{position: 'absolute', top: -20, bottom: -20, left: -160 + e * (W0 + 160), width: 120, background: `linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,${o}), rgba(255,255,255,0))`, transform: 'skewX(-22deg)'}} />;
				})}
			</div>
			{/* chữ */}
			<div style={{position: 'absolute', left: BUB_PADX, top: 0, height: BUB_H, display: 'flex', alignItems: 'center', fontFamily: FUT, fontWeight: 400, fontSize: BUB_FS, lineHeight: 1.3, color: '#fff', whiteSpace: 'pre', letterSpacing: 0}}>
				<span>{PRE}</span>
				<span style={{position: 'relative', display: 'inline-block'}}>
					{/* vệt chọn */}
					{f >= T_SEL && selOut < 1 ? (
						<span style={{position: 'absolute', left: -7, right: -7, top: 4, bottom: 2, borderRadius: 7, background: `rgba(255,${Math.round(mix(255, 80, selRed))},${Math.round(mix(255, 70, selRed))},${mix(0.36, 0.62, selRed).toFixed(3)})`, transformOrigin: '0 50%', transform: `scaleX(${sel.toFixed(4)})`, opacity: 1 - selOut}} />
					) : null}
					<span style={{position: 'relative', display: 'inline-block', transformOrigin: '50% 62%', transform: `scale(${hit.toFixed(4)})`, textShadow: glow > 0.01 ? `0 0 ${(22 * glow).toFixed(1)}px rgba(255,255,255,${(0.95 * glow).toFixed(3)}), 0 0 ${(6 * glow).toFixed(1)}px rgba(255,255,255,${(0.8 * glow).toFixed(3)})` : undefined, fontWeight: 400}}>{KEY}</span>
					{/* tay nắm chọn (kiểu iOS) */}
					{f >= T_SEL && handleDrop < 1
						? [0, 1].map((k) => {
								const a = c01((f - T_SEL - (k ? 3 : 0)) / 2) * (1 - handleDrop);
								return (
									<span key={k} style={{position: 'absolute', left: k ? undefined : -9, right: k ? -9 : undefined, top: -4, bottom: -6, width: 4, borderRadius: 2, background: '#fff', opacity: a, transform: `translateY(${(handleDrop * 60).toFixed(1)}px)`}}>
										<span style={{position: 'absolute', left: -6, top: k ? undefined : -13, bottom: k ? -13 : undefined, width: 16, height: 16, borderRadius: '50%', background: '#fff'}} />
									</span>
								);
							})
						: null}
					{/* gạch lượn đỏ dưới «bạn» */}
					{sq > 0 ? (
						<svg width={sqW} height={16} viewBox={`0 0 ${sqW} 16`} style={{position: 'absolute', left: -5, bottom: -14, overflow: 'visible'}}>
							<path d={sqPath} pathLength={1} stroke="#7a0c08" strokeOpacity={0.35} strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray={1} strokeDashoffset={1 - sq} />
							<path d={sqPath} pathLength={1} stroke="#ff3b30" strokeWidth={4.6} fill="none" strokeLinecap="round" strokeDasharray={1} strokeDashoffset={1 - sq} />
						</svg>
					) : null}
				</span>
			</div>
			{/* menu ngữ cảnh → báo đỏ */}
			{f >= T_MENU ? (
				<div style={{position: 'absolute', right: menuRight, bottom: BUB_H + 26, width: menuW, height: MENU_H, opacity: menuA, transformOrigin: `${(menuW - caretX + menuRight).toFixed(1)}px ${MENU_H + 14}px`, transform: `translateX(${shake.toFixed(2)}px) scale(${((0.7 + 0.3 * menuIn) * pillHit).toFixed(4)})`}}>
					{/* mũi nhọn chỉ xuống «bạn» */}
					<div style={{position: 'absolute', right: caretX - menuRight - 13, bottom: -11, width: 26, height: 26, background: '#1c1c1e', borderRadius: 5, transform: 'rotate(45deg)'}} />
					<div style={{position: 'absolute', inset: 0, borderRadius: 24, background: '#1c1c1e', boxShadow: '0 16px 36px rgba(50,22,0,.34), 0 3px 8px rgba(0,0,0,.22), inset 0 1px 0 rgba(255,255,255,.1)', overflow: 'hidden'}}>
						{/* 3 mục */}
						<div style={{position: 'absolute', right: 0, top: 0, height: MENU_H, width: m.menuW, display: 'flex', opacity: itemsA}}>
							{ITEMS.map((t, i) => (
								<div key={t} style={{width: m.items[i], height: MENU_H, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FUT, fontWeight: 700, fontSize: MENU_FS, lineHeight: 1.3, color: '#fff', whiteSpace: 'nowrap', borderLeft: i ? '1.5px solid rgba(255,255,255,.17)' : undefined, background: i === 0 ? `rgba(255,255,255,${(0.24 * press).toFixed(3)})` : undefined, boxSizing: 'border-box'}}>
									{t}
								</div>
							))}
						</div>
						{/* báo đỏ */}
						{denyA > 0 ? (
							<div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, opacity: denyA, fontFamily: FUT, fontWeight: 700, fontSize: MENU_FS, lineHeight: 1.3, color: RED, whiteSpace: 'nowrap'}}>
								<Lock size={32} color={RED} />
								<span>{DENY}</span>
							</div>
						) : null}
					</div>
				</div>
			) : null}
			{/* dấu chạm ngón tay lên "Sao chép" */}
			{f >= T_TAP - 5 && tapOut < 1 ? (
				<div style={{position: 'absolute', left: tapX - 36 + 14, top: -26 - MENU_H / 2 - 36 + 20, width: 72, height: 72, borderRadius: '50%', background: 'rgba(255,255,255,.3)', border: '3px solid rgba(255,255,255,.75)', boxShadow: '0 4px 14px rgba(0,0,0,.25)', boxSizing: 'border-box', opacity: tapIn * (1 - tapOut), transform: `translate(${((1 - tapIn) * 70).toFixed(1)}px, ${((1 - tapIn) * 90).toFixed(1)}px) scale(${(1.25 - 0.25 * tapIn - 0.2 * press).toFixed(3)})`}} />
			) : null}
		</div>
	);
};
