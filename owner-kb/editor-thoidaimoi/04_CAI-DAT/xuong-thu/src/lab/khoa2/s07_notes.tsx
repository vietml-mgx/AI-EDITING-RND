// o4 · S7 app ghi chú lúc 2 giờ sáng — DOM PHẲNG như ref (0° nghiêng). Chiều sâu = bóng mềm nhiều lớp + lớp nổi trượt lệch khi zoom.
// Mở: match cut với đồng hồ S6 (dãy LED 02:00 đúng chỗ, đúng cỡ → co về giờ trên thanh trạng thái).
// Kết: trang ghi chú co về tâm, frame cuối phẳng #ececec (hợp đồng S7 → S8).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {IN_OUT} from '../../motion/easing';
import {IN_OUT_80, POP_OVER_8} from '../../motion/motion2';
import {Cam, Check, FUT, P, c01, mix, useFmt} from './kit';
import {textWidth, useFonts} from './kit3d';
import {LED_H, LED_W, ledPath, ledScreen} from './s06_led';

const INK = '#111113';
const YEL = '#f3b62a';
const L1 = 'Thứ bạn bật dậy lúc 2 giờ sáng';
const L2 = 'để ghi lại.';
const T0 = 18; // frame bắt đầu gõ (ký tự đầu rơi đúng phách 1 ≈ f18–19)
const RATE = 1.4; // ký tự / frame (≈ 42 ký tự/giây)
const PULL0 = 3; // frame bắt đầu lùi máy khỏi dãy số (f0–2: dãy 02:00 còn nguyên chỗ, đổi đỏ → đen)
const OUT4 = (t: number) => 1 - (1 - t) ** 4;
const IN25 = (t: number) => t ** 2.6;

/* ───────────── icon SVG (Futura không có các ký hiệu này) ───────────── */
const Ic: React.FC<{size: number; children: React.ReactNode; color?: string; sw?: number; box?: number}> = ({size, children, color = INK, sw = 3.3, box = 40}) => (
	<svg width={size} height={size} viewBox={`0 0 ${box} ${box}`} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={{display: 'block', overflow: 'visible'}}>
		{children}
	</svg>
);
const IcBack = <path d="M24.5 9 L13.5 20 L24.5 31" />;
const IcUndo = (
	<>
		<path d="M13 17 H25.5 a7.5 7.5 0 0 1 0 15 H18.5" />
		<path d="M18.6 10.4 L12 17 L18.6 23.6" />
	</>
);
const IcShare = (
	<>
		<path d="M12.5 19.5 V31.5 H27.5 V19.5" />
		<path d="M20 24.5 V7.5" />
		<path d="M14.4 12.8 L20 7.2 L25.6 12.8" />
	</>
);
const IcMore = (
	<>
		<circle cx="10.5" cy="20" r="2.5" fill={INK} stroke="none" />
		<circle cx="20" cy="20" r="2.5" fill={INK} stroke="none" />
		<circle cx="29.5" cy="20" r="2.5" fill={INK} stroke="none" />
	</>
);
const IcList = (
	<>
		<circle cx="10.5" cy="12.5" r="4.3" />
		<path d="M8.6 12.6 L10.1 14.1 L12.7 11" strokeWidth="2" />
		<path d="M20 12.5 H33" />
		<circle cx="10.5" cy="27.5" r="4.3" />
		<path d="M20 27.5 H33" />
	</>
);
const IcTable = (
	<>
		<rect x="6.5" y="8.5" width="27" height="23" rx="3.5" />
		<path d="M6.5 16.2 H33.5 M6.5 23.8 H33.5 M20 8.5 V31.5" strokeWidth="2.6" />
	</>
);
const IcClip = <path d="M28 18.6 L18.6 28 a5.3 5.3 0 0 1 -7.5 -7.5 L21.6 10 a3.6 3.6 0 0 1 5.1 5.1 L16.6 25.2 a1.8 1.8 0 0 1 -2.6 -2.6 L22.6 14" strokeWidth="2.9" />;
const IcPen = (
	<>
		<circle cx="20" cy="20" r="13" strokeWidth="2.9" />
		<path d="M15.4 26.5 L20 12.8 L24.6 26.5 M17.2 21.4 H22.8" strokeWidth="2.7" />
	</>
);

const BellOff: React.FC<{size: number}> = ({size}) => (
	<svg width={size} height={size} viewBox="0 0 24 24" style={{display: 'block'}}>
		<path d="M12 3a5.4 5.4 0 0 0-5.4 5.4v3.4L4.9 15.3v1.2h14.2v-1.2l-1.7-3.5V8.4A5.4 5.4 0 0 0 12 3z" fill={INK} />
		<path d="M9.7 18.3a2.3 2.3 0 0 0 4.6 0z" fill={INK} />
		<path d="M4.6 3.8 L19.6 20.4" stroke="#fff" strokeWidth="4.2" strokeLinecap="round" />
		<path d="M4.6 3.8 L19.6 20.4" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
	</svg>
);
const StatusRight: React.FC = () => (
	<div style={{display: 'flex', alignItems: 'center', gap: 11}}>
		<svg width={34} height={24} viewBox="0 0 34 24">
			{[0, 1, 2, 3].map((i) => (
				<rect key={i} x={i * 8.6} y={17 - i * 4.6} width={5.6} height={6 + i * 4.6} rx={1.6} fill={INK} />
			))}
		</svg>
		<svg width={32} height={24} viewBox="0 0 32 24" fill="none" stroke={INK} strokeWidth={3.3} strokeLinecap="round">
			<path d="M3 9.6 a18.4 18.4 0 0 1 26 0" />
			<path d="M8 14.8 a11.3 11.3 0 0 1 16 0" />
			<circle cx="16" cy="20" r="2.4" fill={INK} stroke="none" />
		</svg>
		<svg width={48} height={24} viewBox="0 0 48 24">
			<rect x={1} y={2.5} width={40} height={19} rx={6.2} fill="none" stroke={INK} strokeOpacity={0.4} strokeWidth={1.8} />
			<rect x={4} y={5.5} width={34} height={13} rx={3.6} fill={INK} />
			<path d="M43.6 8.6 v6.8 a3.6 3.6 0 0 0 0 -6.8z" fill={INK} fillOpacity={0.45} />
		</svg>
	</div>
);

/* ───────────── bóng mềm nhiều lớp (nút trắng nổi trên nền trắng) ───────────── */
const SH_BTN = '0 1px 2px rgba(10,14,24,.07), 0 6px 12px rgba(20,25,40,.07), 0 16px 34px rgba(20,25,40,.11), inset 0 0 0 1px rgba(0,0,0,.035)';
const SH_BAR = '0 2px 4px rgba(10,14,24,.06), 0 10px 22px rgba(20,25,40,.07), 0 28px 56px -10px rgba(20,25,40,.18), inset 0 0 0 1px rgba(0,0,0,.03)';
const SH_YEL = '0 1px 2px rgba(120,80,0,.2), 0 8px 16px rgba(214,150,10,.25), 0 18px 36px rgba(214,150,10,.22)';

export const S7: React.FC = () => {
	const f = useCurrentFrame();
	const {VW, VH, land, L} = useFmt();
	const ok = useFonts();

	/* ── bảng bố cục (toạ độ thế giới 1080×1920; khung ngang thấy x −420…1500, y 420…1500 ở s = 1) ── */
	const lay = L(
		{
			left: 60, // mép trái giao diện
			time: {x: 70, y: 474, fs: 38},
			statR: 1014, // mép phải cụm sóng/wifi/pin
			rowY: 566,
			btn: 92,
			xBack: 60,
			xUndo: 594,
			xPill: 704,
			xTick: 928,
			title: {x: 64, y: 706, fs: 104},
			body: {x: 66, y: 898, fs: 44},
			lines: [L1, L2],
			bar: {x: 60, y: 1236, w: 730, h: 104},
			m: 64, // lề trái trên màn hình (px) khi zoom neo trái
			sW: 1, // zoom lúc đứng rộng
			cxWide: 536,
			s1: 1.25, // zoom sau cú punch
			drift: 0.0026, // zoom trôi / frame
			cyWide: 960,
			cyIn: 905,
			cmax: 0.88, // con trỏ không vượt quá tỉ lệ này của bề ngang
			minPan: 18,
			exW: 0.8,
			exH: 1.6,
		},
		{
			// cửa sổ ghi chú rộng 1330 (x −125…1205), nằm giữa khung: sau cú punch vẫn thấy trọn hai mép → không hở mảng trắng
			left: -125,
			time: {x: -115, y: 636, fs: 38},
			statR: 1199,
			rowY: 708,
			btn: 92,
			xBack: -125,
			xUndo: 779,
			xPill: 889,
			xTick: 1113,
			title: {x: -121, y: 838, fs: 116},
			body: {x: -119, y: 1026, fs: 52},
			lines: [`${L1} ${L2}`],
			bar: {x: -125, y: 1184, w: 780, h: 104},
			m: 122,
			sW: 0.9,
			cxWide: 540,
			s1: 1.27,
			drift: 0.0014,
			cyWide: 960,
			cyIn: 968,
			cmax: 0.83,
			minPan: 26,
			exW: 1,
			exH: 1,
		},
	);

	/* ── gõ chữ: đếm ký tự + bề rộng ĐO THẬT (canvas measureText, font đã nạp) ── */
	const bodyFont = `400 ${lay.body.fs}px "SFU Futura"`;
	const lens = lay.lines.map((s) => s.length);
	const total = lens.reduce((a, b) => a + b, 0);
	const brk = lay.lines.length > 1 ? lens[0] : -1;
	const typedAt = (ff: number) => {
		let t = Math.max(0, ff - T0);
		if (brk > 0 && t * RATE > brk) t -= Math.min(2.4, t - brk / RATE); // khựng nhẹ khi xuống dòng
		return Math.min(total, t * RATE);
	};
	const nF = typedAt(f); // số ký tự (thực) → cho camera
	const n = Math.floor(nF);
	const fEnd = T0 + total / RATE + (brk > 0 ? 2.4 : 0);
	const lineOf = (k: number) => (brk > 0 && k > brk ? 1 : 0);
	const caretAt = (k: number) => {
		const li = lineOf(k);
		const kk = li === 0 ? k : k - brk;
		const str = lay.lines[li];
		const i0 = Math.min(str.length, Math.floor(kk));
		const w0 = ok ? textWidth(str.slice(0, i0), bodyFont) : i0 * lay.body.fs * 0.5;
		const w1 = ok ? textWidth(str.slice(0, Math.min(str.length, i0 + 1)), bodyFont) : (i0 + 1) * lay.body.fs * 0.5;
		return {x: lay.body.x + mix(w0, w1, kk - i0), li};
	};
	const lineW = ok ? textWidth(lay.lines[0], bodyFont) : lens[0] * lay.body.fs * 0.5;
	const LH = lay.body.fs * 1.38;

	/* ── camera: lùi nhanh từ dãy số (match cut) → rộng → punch đúng lúc gõ → trôi + bám con trỏ ── */
	const punch = P(f, 16, 26, IN_OUT_80);
	const s1 = mix(lay.sW + 0.0012 * f, lay.s1, punch) + lay.drift * Math.max(0, f - 22);
	const sEnd = lay.s1 + lay.drift * (fEnd - 22);
	const xLeft = (s: number) => lay.left + (VW / 2 - lay.m) / s; // tâm camera khi neo mép trái
	const need = lay.body.x + lineW - (xLeft(sEnd) + ((lay.cmax - 0.5) * VW) / sEnd);
	const panMax = Math.max(lay.minPan, need);
	// tiến độ pan = vị trí con trỏ trên dòng 1 (đo thật); sang dòng 2 thì lùi về (trung bình trượt 7 frame cho mềm)
	const panRaw = (ff: number) => {
		const c = caretAt(typedAt(ff));
		const fr = c01((c.x - lay.body.x) / Math.max(1, lineW));
		return c.li === 0 ? fr : fr * 0.45;
	};
	let pan = 0;
	for (let k = -3; k <= 3; k++) pan += panRaw(f + k) / 7;
	// con trỏ hiển thị: sau khi khựng xuống dòng thì nhảy về đầu dòng 2 (kể cả khi chưa gõ ký tự nào của dòng 2)
	const li = brk > 0 && nF > brk + 0.001 ? 1 : 0;
	const caretX = lay.body.x + (ok ? textWidth(li === 0 ? lay.lines[0].slice(0, Math.min(n, lens[0])) : lay.lines[1].slice(0, Math.max(0, n - brk)), bodyFont) : 0);
	const liSm = brk > 0 ? P(f, T0 + brk / RATE - 1, T0 + brk / RATE + 7, IN_OUT) : 0;
	const cxF = mix(lay.cxWide, xLeft(s1) + pan * panMax, punch);
	const cyF = mix(lay.cyWide, lay.cyIn + liSm * LH * 0.45, punch) + 0.12 * Math.max(0, f - 25);

	// match cut: dãy LED cuối S6 (tâm + chiều cao px) → nhãn giờ trên thanh trạng thái
	const led = ledScreen(72, VW, VH, land);
	const digH = lay.time.fs * 0.725; // chiều cao chữ số Futura Bold
	const tw = ok ? textWidth('02:00', `700 ${lay.time.fs}px "SFU Futura"`) : lay.time.fs * 2.6;
	const labW: [number, number] = [lay.time.x + tw / 2, lay.time.y + lay.time.fs * 0.6]; // tâm nhãn giờ (thế giới)
	const s0 = led.h / digH;
	const pull = OUT4(c01((f - PULL0) / 12));
	const over = 1 + 0.013 * Math.min(f, PULL0); // f0→f3 còn "lún" thêm một chút theo đà đẩy của S6
	const s = Math.exp(mix(Math.log(s0 * over), Math.log(s1), pull));
	const C: [number, number] = [VW / 2, VH / 2];
	const p1: [number, number] = [C[0] + s1 * (labW[0] - cxF), C[1] + s1 * (labW[1] - cyF)];
	const lp: [number, number] = [mix(led.cx, p1[0], pull), mix(led.cy, p1[1], pull)];
	const camCx = labW[0] - (lp[0] - C[0]) / s;
	const camCy = labW[1] - (lp[1] - C[1]) / s;

	// LED → chữ Futura: f0–1 đỏ, f2–5 ngả đen, f3–7 tan sang số Futura
	const red = 1 - P(f, 1.5, 5.5, IN_OUT);
	const ledO = 1 - c01((f - 5.5) / 2.5);
	const col = `rgb(${Math.round(mix(17, 255, red))},${Math.round(mix(17, 92, red))},${Math.round(mix(19, 54, red))})`;

	/* ── vào cảnh lệch nhịp: mỗi phần tử trượt từ phải + hiện dần ── */
	const ent = (d: number, dist = 90, len = 10) => {
		const p = P(f, d, d + len);
		return {opacity: c01((f - d) / 3.5), transform: `translateX(${((1 - p) * dist).toFixed(1)}px)`};
	};
	// lớp nổi: khi máy zoom/trượt, lớp gần máy hơn phóng nhiều hơn một chút → trượt lệch so với chữ (parallax, vẫn 0° nghiêng)
	const lift = (ex: number, ey: number, k: number) => {
		const g = k * (s - 1);
		return `translate(${((ex - camCx) * g).toFixed(1)}px, ${((ey - camCy) * g).toFixed(1)}px) scale(${(1 + g).toFixed(4)})`;
	};

	/* ── ra cảnh: trang ghi chú co về tâm thành "thẻ" rồi biến mất; nền trắng → #ececec ── */
	const ex = P(f, 61, 73, IN25);
	const exOn = f >= 61;
	const cw = (VW + 60) * (1 - ex) ** lay.exW;
	const ch = (VH + 60) * (1 - ex) ** lay.exH;
	const kUI = (1 - ex) ** 1.15;
	const uiO = 1 - P(f, 61, 68.5, IN_OUT);
	const cardO = 1 - P(f, 70.5, 73, (t) => t);

	const gE = Math.round(mix(255, 244, P(f, 3, 14, IN_OUT)));
	const btnBase: React.CSSProperties = {position: 'absolute', width: lay.btn, height: lay.btn, borderRadius: lay.btn / 2, background: '#fff', boxShadow: SH_BTN, display: 'flex', alignItems: 'center', justifyContent: 'center'};
	const rowC = lay.rowY + lay.btn / 2;
	const tick = P(f, 12, 21, POP_OVER_8);
	const typing = f >= T0 && n < total;
	const caretOn = f < T0 ? f < 15 || f >= 17 : typing ? true : Math.floor((f - fEnd) / 8) % 2 === 0;
	const barBlur = 1.3 * punch * (1 - ex);

	return (
		<AbsoluteFill style={{background: '#ececec'}}>
			{/* trang giấy trắng (phủ kín khung cho tới lúc ra cảnh) */}
			<div
				style={{
					position: 'absolute',
					left: VW / 2 - cw / 2,
					top: VH / 2 - ch / 2,
					width: cw,
					height: ch,
					borderRadius: exOn ? Math.min(cw, ch) * 0.5 * Math.min(1, ex * 1.5 + 0.02) * 0.36 : 0,
					background: `radial-gradient(120% 90% at 30% 32%, #ffffff 0%, #ffffff 46%, rgb(${gE},${gE},${gE - 2}) 100%)`,
					boxShadow: exOn ? `0 ${(30 * ex).toFixed(1)}px ${(80 * ex).toFixed(1)}px rgba(20,25,40,${(0.16 * Math.min(1, ex * 4)).toFixed(3)}), 0 2px 6px rgba(20,25,40,${(0.08 * Math.min(1, ex * 4)).toFixed(3)})` : undefined,
					opacity: cardO,
				}}
			/>
			<AbsoluteFill style={{transform: exOn ? `scale(${kUI.toFixed(4)})` : undefined, opacity: uiO, filter: exOn && ex > 0.01 ? `blur(${(ex * 14).toFixed(1)}px)` : undefined}}>
				<Cam x={camCx - 540} y={camCy - 960} s={s} persp={4000}>
					{/* thanh trạng thái: giờ (LED → Futura) + chuông gạch */}
					<div style={{position: 'absolute', left: lay.time.x, top: lay.time.y, fontFamily: FUT, fontWeight: 700, fontSize: lay.time.fs, lineHeight: 1.2, color: col, opacity: c01((f - 6) / 2), whiteSpace: 'nowrap'}}>02:00</div>
					{ledO > 0 ? (
						<svg
							width={(digH * LED_W) / LED_H}
							height={digH}
							viewBox={`0 0 ${LED_W} ${LED_H}`}
							style={{position: 'absolute', left: labW[0] - (digH * LED_W) / LED_H / 2, top: labW[1] - digH / 2, overflow: 'visible', opacity: ledO, filter: red > 0.02 ? `drop-shadow(0 0 ${(digH * 0.16).toFixed(2)}px rgba(255,60,30,${(0.85 * red).toFixed(3)})) drop-shadow(0 0 ${(digH * 0.5).toFixed(2)}px rgba(255,50,24,${(0.5 * red).toFixed(3)}))` : undefined}}
						>
							<path d={ledPath('02:00')} fill={col} />
						</svg>
					) : null}
					<div style={{position: 'absolute', left: lay.time.x + tw + 13, top: lay.time.y + lay.time.fs * 0.6 - 15, ...ent(7, 60)}}>
						<BellOff size={30} />
					</div>
					<div style={{position: 'absolute', left: lay.statR - 147, top: lay.time.y + lay.time.fs * 0.6 - 12, width: 147, ...ent(7, 120)}}>
						<StatusRight />
					</div>

					{/* hàng nút tròn trắng nổi */}
					<div style={{position: 'absolute', left: 0, top: 0, ...ent(5, 110)}}>
						<div style={{...btnBase, left: lay.xBack, top: lay.rowY, transform: lift(lay.xBack + 46, rowC, 0.035)}}>
							<Ic size={46}>{IcBack}</Ic>
						</div>
					</div>
					<div style={{position: 'absolute', left: 0, top: 0, ...ent(7, 150)}}>
						<div style={{...btnBase, left: lay.xUndo, top: lay.rowY, transform: lift(lay.xUndo + 46, rowC, 0.035)}}>
							<Ic size={46}>{IcUndo}</Ic>
						</div>
					</div>
					<div style={{position: 'absolute', left: 0, top: 0, ...ent(8, 170)}}>
						<div style={{...btnBase, left: lay.xPill, top: lay.rowY, width: 204, justifyContent: 'space-evenly', transform: lift(lay.xPill + 102, rowC, 0.035)}}>
							<Ic size={46} color="#b4b4ba">
								{IcShare}
							</Ic>
							<Ic size={46}>{IcMore}</Ic>
						</div>
					</div>
					<div style={{...btnBase, left: lay.xTick, top: lay.rowY, background: YEL, boxShadow: SH_YEL, opacity: c01((f - 12) / 2.5), transform: `${lift(lay.xTick + 46, rowC, 0.05)} scale(${(0.4 + 0.6 * tick).toFixed(4)})`}}>
						<Check size={52} sw={3} />
					</div>

					{/* tiêu đề + dòng gõ (bố cục cố định: phần chưa gõ trong suốt → không nhảy dòng) */}
					<div style={{position: 'absolute', left: lay.title.x, top: lay.title.y, fontFamily: FUT, fontWeight: 900, fontSize: lay.title.fs, lineHeight: 1.25, letterSpacing: '-0.01em', color: '#0c0c0e', whiteSpace: 'nowrap', ...ent(6, 130, 11)}}>Ý tưởng</div>
					<div style={{position: 'absolute', left: lay.body.x, top: lay.body.y, fontFamily: FUT, fontWeight: 400, fontSize: lay.body.fs, lineHeight: 1.38, color: '#1b1b1e', whiteSpace: 'nowrap'}}>
						{lay.lines.map((str, i) => {
							const k = i === 0 ? Math.min(n, str.length) : Math.max(0, n - brk);
							return (
								<div key={i} style={{height: LH}}>
									<span>{str.slice(0, k)}</span>
									<span style={{opacity: 0}}>{str.slice(k)}</span>
								</div>
							);
						})}
					</div>
					{f >= 11 ? (
						<div
							style={{
								position: 'absolute',
								left: caretX + 3,
								top: lay.body.y + li * LH + LH * 0.14,
								width: Math.max(4, lay.body.fs * 0.095),
								height: LH * 0.78,
								borderRadius: 2,
								background: YEL,
								opacity: caretOn ? 1 : 0,
							}}
						/>
					) : null}

					{/* thanh công cụ nổi (trượt vào từ phải; khi máy dồn vào dòng chữ thì hơi mềm nét) */}
					<div style={{position: 'absolute', left: 0, top: 0, opacity: c01((f - 8) / 4), transform: `translateX(${((1 - P(f, 8, 21)) * 300).toFixed(1)}px)`}}>
						<div
							style={{
								position: 'absolute',
								left: lay.bar.x,
								top: lay.bar.y,
								width: lay.bar.w,
								height: lay.bar.h,
								borderRadius: lay.bar.h / 2,
								background: '#fff',
								boxShadow: SH_BAR,
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'space-between',
								padding: '0 46px',
								boxSizing: 'border-box',
								transform: lift(lay.bar.x + lay.bar.w / 2, lay.bar.y + lay.bar.h / 2, 0.06),
								filter: barBlur > 0.25 ? `blur(${barBlur.toFixed(2)}px)` : undefined,
							}}
						>
							<span style={{fontFamily: FUT, fontWeight: 700, fontSize: 40, lineHeight: 1.25, color: INK, letterSpacing: '-0.01em'}}>Aa</span>
							<Ic size={50}>{IcList}</Ic>
							<Ic size={50}>{IcTable}</Ic>
							<Ic size={50}>{IcClip}</Ic>
							<Ic size={50}>{IcPen}</Ic>
						</div>
					</div>
				</Cam>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
