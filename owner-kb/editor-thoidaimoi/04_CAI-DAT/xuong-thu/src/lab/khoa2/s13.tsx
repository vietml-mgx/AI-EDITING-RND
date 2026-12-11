// S13 · ô soạn bài + thẻ lửa + chữ LỬA (ref 068: 27.0–30.4 s) — agent o7.
// Giao diện = DOM trong <Cam>; lửa = fragment shader (s13_fire.tsx, 1 ThreeCanvas đúng cỡ thẻ).
// Mối nối: f0–5 khối trắng của S12 sập thành con trỏ gõ · frame cuối = nền đen + MỘT vạch sáng ngang 6 px giữa khung (giao cho S14).
// Nhịp (cảnh bắt đầu giữa ô nhịp → phách mạnh ở f37, f110): f8 gõ · f37 lùi máy lộ thẻ lửa · f55 đổi caption · f73 LỬA + đẩy nấc 1 · f92 đẩy nấc 2 · f100 sập thành vạch.
import React, {useEffect, useMemo} from 'react';
import {AbsoluteFill, continueRender, delayRender, useCurrentFrame} from 'remotion';
import {LAND} from '../../motion/easing';
import {IN_OUT_80} from '../../motion/motion2';
import {BrandXSvg} from '../../motion/BrandXSvg';
import {Cam, FUT, IN3, MINT, P, c01, mix, rnd, useFmt} from './kit';
import {textWidth, useFonts} from './kit3d';
import {FireCanvas} from './s13_fire';

/* ───────────── câu chữ + mốc thời gian ───────────── */
const Q = Array.from('Họ có thể bắt kịp tính năng'.normalize('NFC'));
const CAP1 = 'NHƯNG SẼ KHÔNG';
const CAP2 = 'BAO GIỜ BẮT KỊP';
const T_TYPE = 8;
const T_PULL = 37;
const T_CAP1 = 42;
const T_CAP2 = 56;
const T_FIRE = 70; // chữ LỬA bắt đầu bật khối, đủ chữ ~f76
const T_P1 = 73;
const T_P2 = 92;
const T_TEAR = 96;
const T_COL = 100;
const T_LINE = 106;
const CYAN = '#2ad4ff';
const UI_BG = '#03141a';

/** thời điểm từng ký tự hiện (gõ không đều tay, nghỉ nhẹ sau dấu cách) */
const TIMES = (() => {
	let t = T_TYPE;
	return Q.map((_, i) => {
		t += 0.8 + rnd(i, 3) * 0.3 + (i > 0 && Q[i - 1] === ' ' ? 0.2 : 0);
		return t;
	});
})();
const shownAt = (f: number) => TIMES.filter((t) => t <= f).length;
/** tiến độ gõ liên tục (0…27) để máy bám con trỏ mượt, không giật theo từng ký tự */
const uRaw = (f: number) => {
	if (f <= T_TYPE) return 0;
	let prev = T_TYPE;
	for (let i = 0; i < TIMES.length; i++) {
		if (f < TIMES[i]) return i + (f - prev) / (TIMES[i] - prev);
		prev = TIMES[i];
	}
	return TIMES.length;
};
const uAt = (f: number) => (uRaw(f - 1.5) + uRaw(f) + uRaw(f + 1.5)) / 3;

/* ───────────── icon giao diện (Futura không có ký hiệu → vẽ SVG) ───────────── */
const Ico: React.FC<{k: string; size: number; color?: string; o?: number}> = ({k, size, color = CYAN, o = 1}) => {
	const sp = {stroke: color, strokeWidth: 1.9, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
	return (
		<svg width={size} height={size} viewBox="0 0 24 24" style={{opacity: o, flex: 'none', display: 'block'}}>
			{k === 'close' && <path d="M5 5 L19 19 M19 5 L5 19" {...sp} strokeWidth={2.1} />}
			{k === 'image' && (
				<>
					<rect x="3.5" y="4.5" width="17" height="15" rx="3" {...sp} />
					<circle cx="9" cy="10" r="1.6" {...sp} />
					<path d="M4.5 17 L10 12.5 L13.5 15.5 L16 13.5 L19.5 16.5" {...sp} />
				</>
			)}
			{k === 'clip' && (
				<>
					<rect x="3.5" y="4.5" width="17" height="15" rx="3" {...sp} />
					<path d="M10 9 L15.5 12 L10 15 Z" {...sp} />
				</>
			)}
			{k === 'poll' && <path d="M5 6.5 H15 M5 12 H19 M5 17.5 H11" {...sp} strokeWidth={2.4} />}
			{k === 'smile' && (
				<>
					<circle cx="12" cy="12" r="8.2" {...sp} />
					<path d="M8.6 13.6 C9.8 15.8 14.2 15.8 15.4 13.6" {...sp} />
					<circle cx="9.2" cy="9.8" r="0.9" fill={color} />
					<circle cx="14.8" cy="9.8" r="0.9" fill={color} />
				</>
			)}
			{k === 'cal' && (
				<>
					<rect x="3.8" y="5.5" width="16.4" height="14" rx="2.6" {...sp} />
					<path d="M3.8 10 H20.2 M8 3.6 V7 M16 3.6 V7" {...sp} />
				</>
			)}
			{k === 'pin' && (
				<>
					<path d="M12 21 C7.5 16.2 5.6 13.2 5.6 10.2 A6.4 6.4 0 0 1 18.4 10.2 C18.4 13.2 16.5 16.2 12 21 Z" {...sp} />
					<circle cx="12" cy="10.2" r="2.2" {...sp} />
				</>
			)}
			{k === 'person' && (
				<>
					<circle cx="12" cy="8.4" r="3.6" {...sp} />
					<path d="M4.8 20 C5.6 15.6 8.4 14 12 14 C15.6 14 18.4 15.6 19.2 20" {...sp} />
				</>
			)}
			{k === 'note' && (
				<>
					<rect x="5" y="3.8" width="14" height="16.4" rx="2.4" {...sp} />
					<path d="M8.4 9 H15.6 M8.4 12.6 H15.6 M8.4 16.2 H12.6" {...sp} />
				</>
			)}
			{k === 'globe' && (
				<>
					<circle cx="12" cy="12" r="8.4" {...sp} />
					<path d="M3.6 12 H20.4 M12 3.6 C8.6 7 8.6 17 12 20.4 M12 3.6 C15.4 7 15.4 17 12 20.4" {...sp} />
				</>
			)}
			{k === 'plus' && <path d="M12 6 V18 M6 12 H18" {...sp} strokeWidth={2.2} />}
		</svg>
	);
};

type Lay = {
	bandH: number;
	topY: number;
	closeX: number;
	draftR: number;
	avX: number;
	avD: number;
	rowY: number;
	txX: number;
	txPx: number;
	card: [number, number, number, number];
	tagY: number;
	repY: number;
	repX: number;
	divY: number;
	barY: number;
	barR: number;
	uiPx: number;
	icon: number;
	capPx: number;
	capUp: number;
	luaPx: number;
	luaCy: number;
	luaLs: number;
	xCy: number;
	xSize: number;
	sW: number;
	s0: number;
	yA: number;
	fx0: number;
	fx1: number;
	p1: [number, number, number];
	p2: [number, number, number];
};

/* ───────────── giao diện soạn bài (toạ độ thế giới) ───────────── */
const Composer: React.FC<{lay: Lay; f: number; n: number; caretOn: boolean; caretColor: string; fl: number}> = ({lay, f, n, caretOn, caretColor, fl}) => {
	const cx = lay.card[0];
	const rowH = lay.txPx * 1.6;
	const prog = n / Q.length;
	const R = lay.icon * 0.46;
	const active = n > 0 ? 1 : 0.45;
	// ký tự vừa gõ loé sáng rồi dịu về màu chữ (3 frame)
	const fresh = n > 0 && n <= TIMES.length ? c01(1 - (f - TIMES[n - 1]) / 3) : 0;
	// bấm "Đăng" ngay trước khi chữ LỬA bật (f66–72): nút lún rồi nhả, vòng sáng lan ra
	const press = Math.sin(Math.PI * c01((f - 66) / 6));
	const rip = c01((f - 69) / 7);
	return (
		<>
			{/* hàng trên: dấu × + "Bản nháp" */}
			<div style={{position: 'absolute', left: lay.closeX - lay.icon * 0.55, top: lay.topY - lay.icon * 0.55}}>
				<Ico k="close" size={lay.icon * 1.1} color="rgba(255,255,255,.88)" />
			</div>
			<div style={{position: 'absolute', right: 1080 - lay.draftR, top: lay.topY - lay.uiPx, height: lay.uiPx * 2, display: 'flex', alignItems: 'center', fontFamily: FUT, fontWeight: 700, fontSize: lay.uiPx * 1.12, lineHeight: 1.3, color: CYAN, whiteSpace: 'nowrap'}}>Bản nháp</div>

			{/* avatar chữ X MagentX */}
			<div style={{position: 'absolute', left: lay.avX - lay.avD / 2, top: lay.rowY - lay.avD / 2, width: lay.avD, height: lay.avD, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #25323a, #141d22 75%)', boxShadow: `inset 0 0 0 1.5px rgba(255,255,255,.07), inset -4px -5px 8px rgba(255,120,40,${(0.10 + 0.12 * fl).toFixed(3)}), 0 6px 18px rgba(0,0,0,.45)`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
				<BrandXSvg size={lay.avD * 0.52} color={MINT} />
			</div>

			{/* dòng đang gõ + con trỏ */}
			<div style={{position: 'absolute', left: lay.txX, top: lay.rowY - rowH / 2, height: rowH, display: 'flex', alignItems: 'center', whiteSpace: 'pre', fontFamily: FUT, fontWeight: 400, fontSize: lay.txPx, lineHeight: `${rowH}px`, color: 'rgba(210,221,224,.9)'}}>
				<span>{Q.slice(0, Math.max(0, n - 1)).join('')}</span>
				{n > 0 && <span style={{color: `rgba(255,255,255,${(0.9 + 0.1 * fresh).toFixed(3)})`, textShadow: fresh > 0.02 ? `0 0 ${(14 * fresh).toFixed(1)}px rgba(160,235,255,${(0.8 * fresh).toFixed(2)})` : undefined}}>{Q[n - 1]}</span>}
				<span style={{display: 'block', flex: 'none', width: 3, height: lay.txPx * 1.12, marginLeft: 4, borderRadius: 1.5, background: caretColor, boxShadow: `0 0 10px ${caretColor}`, opacity: caretOn ? 1 : 0}} />
			</div>

			{/* hàng tuỳ chọn dưới thẻ */}
			<div style={{position: 'absolute', left: cx + 18, top: lay.tagY - lay.uiPx, height: lay.uiPx * 2, display: 'flex', alignItems: 'center', gap: lay.uiPx * 0.36, fontFamily: FUT, fontWeight: 400, fontSize: lay.uiPx * 0.94, lineHeight: 1.3, color: 'rgba(255,255,255,.42)', whiteSpace: 'nowrap'}}>
				<Ico k="person" size={lay.uiPx * 1.05} color="rgba(255,255,255,.42)" />
				<span>Gắn thẻ mọi người</span>
				<span style={{width: lay.uiPx * 0.5}} />
				<Ico k="note" size={lay.uiPx * 1.05} color="rgba(255,255,255,.42)" />
				<span>Thêm mô tả</span>
			</div>
			<div style={{position: 'absolute', left: lay.repX, top: lay.repY - lay.uiPx, height: lay.uiPx * 2, display: 'flex', alignItems: 'center', gap: lay.uiPx * 0.38, fontFamily: FUT, fontWeight: 700, fontSize: lay.uiPx, lineHeight: 1.3, color: CYAN, whiteSpace: 'nowrap'}}>
				<Ico k="globe" size={lay.uiPx * 1.12} />
				<span>Mọi người đều có thể trả lời</span>
			</div>
			<div style={{position: 'absolute', left: lay.repX, top: lay.divY, width: lay.barR - lay.repX, height: 1.5, background: 'rgba(255,255,255,.085)'}} />

			{/* thanh công cụ */}
			<div style={{position: 'absolute', left: lay.repX, top: lay.barY - lay.icon, height: lay.icon * 2, display: 'flex', alignItems: 'center', gap: lay.icon * 0.62}}>
				{['image', 'clip', 'poll', 'smile', 'cal', 'pin'].map((k, i) => (
					<Ico key={k} k={k} size={lay.icon} o={i >= 4 ? 0.42 : 1} />
				))}
			</div>
			<div style={{position: 'absolute', right: 1080 - lay.barR, top: lay.barY - lay.icon, height: lay.icon * 2, display: 'flex', alignItems: 'center', gap: lay.icon * 0.5}}>
				{/* vòng tiến độ: đầy dần theo số ký tự đã gõ (không số liệu) */}
				<svg width={lay.icon * 1.1} height={lay.icon * 1.1} viewBox="-12 -12 24 24" style={{display: 'block', transform: 'rotate(-90deg)'}}>
					<circle r={R * (24 / lay.icon) * 0.82} stroke="rgba(255,255,255,.16)" strokeWidth={2.2} fill="none" />
					<circle r={R * (24 / lay.icon) * 0.82} stroke={CYAN} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeDasharray={`${(prog * 0.56 * 2 * Math.PI * R * (24 / lay.icon) * 0.82).toFixed(2)} 200`} />
				</svg>
				<div style={{width: 1.5, height: lay.icon * 0.9, background: 'rgba(255,255,255,.14)'}} />
				<div style={{width: lay.icon * 1.12, height: lay.icon * 1.12, borderRadius: '50%', boxShadow: `inset 0 0 0 1.6px ${CYAN}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
					<Ico k="plus" size={lay.icon * 0.7} />
				</div>
				<div style={{position: 'relative', height: lay.icon * 1.5, padding: `0 ${lay.icon * 0.78}px`, borderRadius: lay.icon, background: '#f4f7f8', opacity: active, display: 'flex', alignItems: 'center', fontFamily: FUT, fontWeight: 700, fontSize: lay.uiPx * 1.14, lineHeight: 1.3, color: '#0b1418', boxShadow: `0 0 ${(18 + 8 * Math.sin(f / 5) + 30 * press).toFixed(1)}px rgba(255,255,255,${(0.22 + 0.5 * press).toFixed(2)})`, transform: `scale(${(1 - 0.1 * press).toFixed(4)})`}}>
					Đăng
					{rip > 0 && rip < 1 && <div style={{position: 'absolute', inset: 0, borderRadius: lay.icon, boxShadow: '0 0 0 2px rgba(255,255,255,.8)', transform: `scale(${(1 + 0.22 * LAND(rip)).toFixed(3)}, ${(1 + 0.42 * LAND(rip)).toFixed(3)})`, opacity: 0.8 * (1 - rip)}} />}
				</div>
			</div>
		</>
	);
};

/* ───────────── tàn lửa bay ra khỏi thẻ (DOM, nằm trong thế giới) ───────────── */
const Embers: React.FC<{lay: Lay; f: number; pw: number; bokeh?: boolean}> = ({lay, f, pw, bokeh = false}) => {
	const [cx, cy, cw] = lay.card;
	const N = bokeh ? 9 : 18;
	return (
		<>
			{Array.from({length: N}).map((_, k) => {
				const i = bokeh ? k + 50 : k;
				const per = 30 + rnd(i, 2) * 34;
				const u = ((f + rnd(i, 3) * per + per * 4) % per) / per;
				const x0 = cx + (0.06 + rnd(i, 1) * 0.88) * cw;
				const rise = 150 + rnd(i, 4) * 300;
				const y = cy + 70 - u * rise;
				const x = x0 + Math.sin(u * 5 + i * 1.7) * 16 + u * (rnd(i, 5) - 0.4) * 130;
				const big = bokeh;
				const r = big ? 8 + rnd(i, 6) * 12 : 2 + rnd(i, 6) * 3.4;
				const o = Math.sin(Math.PI * u) ** 0.7 * (0.45 + 0.55 * rnd(i, 8)) * pw * (0.7 + 0.3 * Math.sin(f * (0.9 + rnd(i, 9)) + i));
				return <div key={i} style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2.3, borderRadius: '50%', background: big ? 'rgba(255,150,50,.75)' : '#ffd08a', boxShadow: big ? undefined : '0 0 8px 2px rgba(255,140,40,.85)', filter: big ? `blur(${(4 + rnd(i, 10) * 5).toFixed(1)}px)` : undefined, opacity: c01(o) * (big ? 0.5 : 1), mixBlendMode: 'screen'}} />;
			})}
		</>
	);
};

/* ───────────── chùm tàn lửa văng ra lúc chữ LỬA bật: lớp bám KHUNG, bay vượt cả băng đen (phá khung) ───────────── */
const Burst: React.FC<{f: number; ox: number; oy: number; spread: number}> = ({f, ox, oy, spread}) => {
	const age = f - T_P1;
	if (age < 0 || age > 26) return null;
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			{Array.from({length: 30}).map((_, i) => {
				const life = 14 + rnd(i, 25) * 12;
				const o = c01(1 - age / life) ** 0.8 * c01((age + 1) / 2);
				if (o <= 0) return null;
				const a = -Math.PI / 2 + (rnd(i, 21) - 0.5) * 2.9;
				const d = (260 + rnd(i, 22) * 640) * (1 - Math.exp(-age / (5 + rnd(i, 27) * 4)));
				const x = ox + (rnd(i, 23) - 0.5) * spread + Math.cos(a) * d + Math.sin(age * 0.35 + i) * 10;
				const y = oy + Math.sin(a) * d - age * (0.6 + rnd(i, 26) * 1.6);
				const big = i % 7 === 0;
				const r = big ? 10 + rnd(i, 24) * 10 : 2 + rnd(i, 24) * 3.6;
				return <div key={i} style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: big ? 'rgba(255,160,60,.8)' : '#ffe2a8', boxShadow: big ? undefined : '0 0 10px 3px rgba(255,150,40,.9)', filter: big ? 'blur(6px)' : undefined, opacity: o * (big ? 0.6 : 1)}} />;
			})}
		</AbsoluteFill>
	);
};

export const S13: React.FC = () => {
	const f = useCurrentFrame();
	const {VW, VH, L} = useFmt();
	const ok = useFonts();
	// giữ frame tới khi font đã nạp VÀ canvas lửa đã được dựng trong cùng lượt commit (ThreeCanvas tự giữ tiếp phần của nó)
	// → không có khe hở nào để Remotion chụp nhầm khung thẻ lửa còn trống.
	useEffect(() => {
		if (ok) return;
		const h = delayRender('S13: chờ font + canvas lửa');
		return () => continueRender(h);
	}, [ok]);

	// ── BẢNG BỐ CỤC (dọc | ngang). Toạ độ thế giới: tâm (540, 960); khung ngang thấy x −420…1500, y 420…1500.
	const lay = L<Lay>(
		{
			// DỌC: cảnh nằm trong dải ngang 1080 px giữa khung (băng đen trên/dưới như ref)
			bandH: 1080,
			topY: 474,
			closeX: 70,
			draftR: 1012,
			avX: 70,
			avD: 76,
			rowY: 566,
			txX: 126,
			txPx: 46,
			card: [108, 620, 900, 660],
			tagY: 1316,
			repY: 1370,
			repX: 44,
			divY: 1406,
			barY: 1452,
			barR: 1012,
			uiPx: 26,
			icon: 38,
			capPx: 60,
			capUp: 84,
			luaPx: 330,
			luaCy: 306,
			luaLs: 0.03,
			xCy: 340,
			xSize: 540,
			sW: 0.92,
			s0: 2.15,
			yA: 596,
			fx0: 0.6,
			fx1: 0.68,
			p1: [0.14, 6, -16],
			p2: [0.08, 0, -34],
		},
		{
			// NGANG: tràn khung, thẻ lửa toàn cảnh 1504×624
			bandH: 1080,
			topY: 488,
			closeX: -300,
			draftR: 1292,
			avX: -282,
			avD: 84,
			rowY: 572,
			txX: -212,
			txPx: 52,
			card: [-212, 628, 1504, 624],
			tagY: 1288,
			repY: 1332,
			repX: -324,
			divY: 1366,
			barY: 1416,
			barR: 1292,
			uiPx: 27,
			icon: 40,
			capPx: 78,
			capUp: 86,
			luaPx: 330,
			luaCy: 286,
			luaLs: 0.06,
			xCy: 318,
			xSize: 520,
			sW: 0.94,
			s0: 2.3,
			yA: 606,
			fx0: 0.56,
			fx1: 0.64,
			p1: [0.13, 0, -16],
			p2: [0.07, 0, -31],
		},
	);
	const [cx, cy, cw, ch] = lay.card;

	// bề rộng thật của chuỗi đã gõ (đo sau khi font nạp) → máy bám con trỏ đúng tỉ lệ
	const W = useMemo(() => Q.map((_, i) => textWidth(Q.slice(0, i).join(''), `400 ${lay.txPx}px "SFU Futura"`)).concat([textWidth(Q.join(''), `400 ${lay.txPx}px "SFU Futura"`)]), [ok, lay.txPx]);
	const wAt = (u: number) => {
		const i = Math.min(Q.length - 1, Math.max(0, Math.floor(u)));
		return mix(W[i], W[i + 1], c01(u - i));
	};

	// ── MÁY QUAY: cận bám con trỏ → lùi lộ cả màn soạn bài → 2 nấc đẩy vào thẻ
	const camAt = (ff: number) => {
		const u = uAt(ff);
		const fx = mix(lay.fx0, lay.fx1, c01(u / Q.length));
		const ant = 0.045 * IN3(c01((ff - 31) / 6)) * (1 - P(ff, T_PULL, T_PULL + 3, LAND));
		const sA = lay.s0 * (1 + 0.1 * (1 - P(ff, 0, 10, LAND))) * (1 + 0.0012 * ff) * (1 + ant);
		const xA = lay.txX + wAt(u) + 5 - 540 - ((fx - 0.5) * VW) / sA;
		const yA = lay.yA - 960;
		const z = P(ff, T_PULL, T_PULL + 16, LAND);
		const p1 = P(ff, T_P1 - 3, T_P1 + 3, IN_OUT_80);
		const p2 = P(ff, T_P2 - 3, T_P2 + 3, IN_OUT_80);
		const d0 = Math.max(0, ff - (T_PULL + 6));
		// trôi vào liên tục, nhanh dần tới mỗi cú đẩy (lấy đà) rồi lại gom đà cho cú sau — không bao giờ đứng, không chạy đều
		const drift = 1 + 0.0012 * d0 + 0.02 * c01(d0 / 28) ** 2 + 0.012 * c01((ff - 77) / 13) ** 2 + 0.001 * Math.max(0, ff - 95);
		const sW = lay.sW * drift * (1 + lay.p1[0] * p1 + lay.p2[0] * p2);
		const sh = ff >= T_P1 ? Math.max(0, 1 - (ff - T_P1) / 5) : 0;
		return {
			s: Math.exp(mix(Math.log(sA), Math.log(sW), z)),
			x: mix(xA, lay.p1[1] * p1 + (lay.p2[1] - lay.p1[1]) * p2, z) + 7 * sh * Math.sin((ff - T_P1) * 2.6),
			y: mix(yA, lay.p1[2] * p1 + (lay.p2[2] - lay.p1[2]) * p2, z) + 5 * sh * Math.cos((ff - T_P1) * 3.1),
			rz: -0.6 * p1 + 0.6 * p2,
		};
	};
	const cam = camAt(f);
	const camBlur = f >= T_PULL && f < T_PULL + 4 ? 5 * (1 - (f - T_PULL) / 4) : 0;

	// ── gõ chữ + con trỏ
	const n = shownAt(f);
	const typing = f >= T_TYPE && f <= TIMES[TIMES.length - 1] + 2;
	const caretOn = f < 6 ? f === 5 : f < 8 ? false : typing ? true : Math.floor((f - TIMES[TIMES.length - 1]) / 8) % 2 === 0;
	const caretMix = c01((f - 5) / 9);
	const caretColor = `rgb(${Math.round(mix(255, 42, caretMix))},${Math.round(mix(255, 212, caretMix))},255)`;

	// ── sức lửa theo nhịp: âm ỉ lúc gõ → bùng khi lùi máy → nổ khi chữ LỬA bật
	const fl = 0.5 + 0.5 * (0.6 * Math.sin((f / 30) * 13.1) + 0.4 * Math.sin((f / 30) * 7.3 + 1.3));
	const hit1 = f >= T_P1 ? Math.max(0, 1 - (f - T_P1) / 8) : 0;
	const hit2 = f >= T_P2 ? Math.max(0, 1 - (f - T_P2) / 6) : 0;
	const beat = Math.cos((2 * Math.PI * (f - 37)) / 18.37); // +1 đúng phách (f37, 55, 73, 92)
	const pw = 0.86 + 0.18 * P(f, T_PULL, T_PULL + 10, LAND) + 0.1 * P(f, T_CAP2, T_CAP2 + 8, LAND) + 0.3 * hit1 + 0.16 * hit2 + 0.05 * beat;
	const flash = hit1 * hit1 + 0.5 * hit2 * hit2;
	const xa = 1 - 0.62 * P(f, T_FIRE, T_FIRE + 8, LAND); // chữ LỬA bật → lửa bùng nuốt dần bóng chữ X
	// thời gian của lửa: trôi đều + "gió giật" đúng phách (lửa bốc vọt lên rồi dịu lại) → lửa thở theo nhạc, không chạy đều tăm tắp
	const gust = (at: number, a: number, tau: number) => (f > at ? a * (1 - Math.exp(-(f - at) / tau)) : 0);
	const tFire = f / 30 + gust(T_PULL, 0.1, 5) + gust(55, 0.1, 5) + gust(T_P1, 0.22, 6) + gust(T_P2, 0.14, 5) + 0.039 * Math.sin((2 * Math.PI * (f - 37)) / 18.37) + 0.02 * Math.sin(f * 0.13 + 1);

	// ── caption trên thẻ
	const capIn = (at: number) => ({o: c01((f - at) / 3), s: 1.25 - 0.25 * P(f, at, at + 8, LAND) + 0.0009 * Math.max(0, f - at - 8)});
	const c1 = capIn(T_CAP1);
	const c1out = c01((f - (T_CAP2 - 3)) / 3);
	const c2 = capIn(T_CAP2);
	const capStyle: React.CSSProperties = {position: 'absolute', left: 0, width: cw, bottom: lay.capUp - lay.capPx * 0.7, textAlign: 'center', fontFamily: FUT, fontWeight: 900, fontSize: lay.capPx, lineHeight: 1.4, letterSpacing: '0.035em', color: '#fff', whiteSpace: 'nowrap', textShadow: `0 0 12px rgba(255,255,255,.95), 0 0 ${(30 + 10 * fl).toFixed(0)}px rgba(255,236,200,${(0.62 + 0.2 * fl).toFixed(2)}), 0 0 ${(60 + 24 * fl).toFixed(0)}px rgba(255,150,50,${(0.55 + 0.25 * fl).toFixed(2)}), 0 3px 22px rgba(30,4,0,.75)`, transformOrigin: '50% 60%'};

	// ── MỞ: khối trắng (nền S12) sập về con trỏ gõ. Bề ngang sập trước (f1–2), bề dọc sập sau (f3–5).
	const KW = [1, 0.42, 0.13, 0.04, 0.012, 0];
	const KH = [1, 0.88, 0.62, 0.3, 0.1, 0];
	const caretSx = VW / 2 + (lay.txX + 5.5 - (540 + cam.x)) * cam.s;
	const caretSy = VH / 2 + (lay.rowY - (960 + cam.y)) * cam.s;
	const caretW = 3 * cam.s;
	const caretH = lay.txPx * 1.12 * cam.s;
	const kw = KW[Math.min(5, f)];
	const kh = KH[Math.min(5, f)];
	const slam = {
		l: mix(caretSx - caretW / 2, 0, kw),
		r: mix(caretSx + caretW / 2, VW, kw),
		t: mix(caretSy - caretH / 2, 0, kh),
		b: mix(caretSy + caretH / 2, VH, kh),
	};
	const expo = 1 + 0.9 * (1 - c01(f / 6)) ** 2; // mắt quen sáng sau cú chớp trắng

	// ── KẾT: xé sọc (f96–100) → sập dọc thành vạch sáng ngang (f100–106) → chỉ còn vạch (f106–109)
	const tear = c01((f - T_TEAR) / 4);
	const col = IN3(c01((f - T_COL) / (T_LINE - T_COL)));
	const bandTop = (VH - lay.bandH) / 2;
	const lineT = c01((f - (T_COL + 3)) / 3);
	const settle = c01((f - T_LINE) / 3); // 0 → 1 ở 3 frame cuối
	const dip = f >= T_COL - 1 && f < T_COL + 1 ? 0.55 : 1;

	return (
		<AbsoluteFill style={{background: '#000'}}>
			{f < T_LINE && (
				<AbsoluteFill
					style={{
						clipPath: `inset(${bandTop}px 0px ${bandTop}px 0px)`,
						transform: `scaleY(${Math.max(6 / lay.bandH, 1 - col).toFixed(5)}) translateX(${(tear > 0 && col === 0 ? (rnd(f, 41) - 0.5) * 26 * tear : 0).toFixed(1)}px)`,
						filter: tear > 0 || expo > 1.001 ? `${tear > 0 && col < 0.4 ? 'url(#s13-tear) ' : ''}brightness(${(expo * dip * (1 + col * 3.2)).toFixed(3)})` : undefined,
						background: UI_BG,
					}}
				>
					<svg width={0} height={0} style={{position: 'absolute'}}>
						<filter id="s13-tear" x="-5%" y="0%" width="110%" height="100%" colorInterpolationFilters="sRGB">
							<feTurbulence type="fractalNoise" baseFrequency="0.00001 0.045" numOctaves={2} seed={f} result="n" />
							<feColorMatrix in="n" type="matrix" values="2.6 0 0 0 -0.8  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 1" result="m0" />
							{/* lượng tử hoá theo dải ngang: phần lớn dải đứng yên (0.5), vài dải bị xé lệch hẳn sang trái/phải */}
							<feComponentTransfer in="m0" result="m">
								<feFuncR type="discrete" tableValues="0.5 0.18 0.5 0.5 0.62 0.5 0.5 0.36 0.5 0.86 0.5" />
							</feComponentTransfer>
							<feDisplacementMap in="SourceGraphic" in2="m" scale={(tear * 170).toFixed(1)} xChannelSelector="R" yChannelSelector="G" />
						</filter>
					</svg>
					<AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 55%, #062028 0%, ${UI_BG} 62%, #020d11 100%)`}} />
					<Cam x={cam.x} y={cam.y} s={cam.s} rz={cam.rz} blur={camBlur}>
						{/* ánh lửa hắt lên giao diện */}
						<div style={{position: 'absolute', left: cx - 260, top: cy - 230, width: cw + 520, height: ch + 460, background: 'radial-gradient(closest-side, rgba(255,120,30,.46), rgba(255,84,10,.16) 62%, rgba(255,84,10,0) 100%)', opacity: pw * (0.7 + 0.3 * fl)}} />
						<Composer lay={lay} f={f} n={n} caretOn={caretOn} caretColor={caretColor} fl={fl} />
						{/* THẺ LỬA */}
						<div style={{position: 'absolute', left: cx, top: cy, width: cw, height: ch, borderRadius: 24, overflow: 'hidden', background: '#070100', boxShadow: `0 30px 60px rgba(0,0,0,.55), 0 0 ${(70 + 30 * fl).toFixed(0)}px rgba(255,96,16,${(0.2 * pw).toFixed(3)})`}}>
							<FireCanvas w={cw} h={ch} f={f} t={tFire} pow={pw} flash={flash} xa={xa} textAt={T_FIRE} text={{text: 'LỬA', px: lay.luaPx, cx: cw / 2, cy: lay.luaCy, ls: lay.luaLs}} x={{cx: cw / 2, cy: lay.xCy, size: lay.xSize}} fontsOk={ok} />
							{f >= T_CAP1 && f < T_CAP2 && <div style={{...capStyle, opacity: c1.o * (1 - c1out), transform: `scale(${(c1.s - 0.05 * c1out).toFixed(4)})`}}>{CAP1}</div>}
							{f >= T_CAP2 && <div style={{...capStyle, opacity: c2.o, transform: `scale(${c2.s.toFixed(4)})`}}>{CAP2}</div>}
							<div style={{position: 'absolute', inset: 0, borderRadius: 24, boxShadow: 'inset 0 0 0 1.5px rgba(255,220,180,.10), inset 0 0 60px rgba(0,0,0,.35)'}} />
						</div>
						<Embers lay={lay} f={f} pw={pw} />
					</Cam>
					{/* tiền cảnh mờ: tàn lửa bokeh ở gần máy hơn (zoom ×1.3 → trượt nhanh hơn nền khi máy lùi/đẩy = thị sai) */}
					<Cam x={cam.x} y={cam.y} s={cam.s * 1.3} rz={cam.rz}>
						<Embers lay={lay} f={f} pw={pw} bokeh />
					</Cam>
					{/* tối góc + sọc nhiễu lúc mất tín hiệu */}
					<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,.42) 100%)'}} />
					{tear > 0 && (
						<AbsoluteFill style={{opacity: tear * 0.9, background: `repeating-linear-gradient(0deg, rgba(0,0,0,.55) 0px, rgba(0,0,0,.55) ${3 + (f % 3)}px, rgba(0,0,0,0) ${5 + (f % 3)}px, rgba(0,0,0,0) ${11 + ((f * 3) % 5)}px)`, backgroundPositionY: f * 7}} />
					)}
				</AbsoluteFill>
			)}

			<Burst f={f} ox={VW / 2 + (cx + cw / 2 - (540 + cam.x)) * cam.s} oy={VH / 2 + (cy + ch * 0.3 - (960 + cam.y)) * cam.s} spread={cw * 0.5 * cam.s} />

			{/* vạch sáng ngang (hợp đồng S13→S14): 6 px, dài hết bề ngang, đúng giữa chiều cao, có quầng */}
			{lineT > 0 && (
				<>
					<div style={{position: 'absolute', left: 0, top: VH / 2 - 3, width: VW, height: 6, background: '#fff', opacity: lineT, boxShadow: `0 0 ${mix(90, 40, settle).toFixed(0)}px ${mix(26, 10, settle).toFixed(0)}px rgba(214,255,240,${mix(0.95, 0.78, settle).toFixed(3)}), 0 0 ${mix(240, 110, settle).toFixed(0)}px ${mix(60, 24, settle).toFixed(0)}px rgba(150,255,225,${mix(0.5, 0.22, settle).toFixed(3)})`}} />
					{/* lõi chớp + quầng nón dọc, tắt hẳn trước frame cuối */}
					<div style={{position: 'absolute', left: VW / 2 - 320, top: VH / 2 - 320, width: 640, height: 640, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(255,255,255,.95) 0%, rgba(220,255,245,.5) 8%, rgba(160,255,230,.16) 30%, rgba(160,255,230,0) 70%)', transform: `scale(${mix(1.5, 0.3, settle).toFixed(3)}, ${mix(0.8, 0.06, settle).toFixed(3)})`, opacity: lineT * (1 - settle), mixBlendMode: 'screen'}} />
				</>
			)}

			{/* khối trắng sập thành con trỏ (hợp đồng S12→S13) */}
			{f <= 5 && <div style={{position: 'absolute', left: slam.l, top: slam.t, width: slam.r - slam.l, height: slam.b - slam.t, background: '#fff', boxShadow: f > 0 ? `0 0 ${(120 * kh + 14).toFixed(0)}px ${(30 * kh).toFixed(0)}px rgba(255,255,255,${(0.75 * kh + 0.2).toFixed(2)})` : undefined, borderRadius: f >= 4 ? 2 : 0}} />}
		</AbsoluteFill>
	);
};
