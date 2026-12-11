import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ENTER, FOLLOW, IN_OUT, LAND, SETTLE, WRITE} from '../motion/easing';
import {progress, run, span} from '../motion/motion';
import {ACCENT, CANVAS, MONO, SANS} from '../motion/theme';
import {frames} from '../motion/timing';
import {assertFits, faceOf, leading} from '../motion/viet-text';

// HOOK CHIỀU SÂU — DNA từ ref Pinterest "Motion inspiration 2025" (0–4s):
//   không gian tối có grain · máy trôi chéo liên tục, đẩy vào dần · chữ nằm ở nhiều độ sâu (parallax),
//   lớp ngoài tiêu cự bị mờ (DOF) và tiêu cự rack từ cụm đầu sang chữ chốt · chữ hiện bằng mờ→nét ·
//   cụm chữ nhỏ 2 dòng sát leading đi cạnh 1 chữ lớn · chip tin nhắn xanh mờ · lưới mảnh + HUD mép khung ·
//   đường chấm tự vẽ · cú chốt: nền bật sang navy, vệt light leak quét ngang, chữ chốt hiện từng ký tự, glow nhẹ.
// Màu (Việt chốt "kết hợp"): chữ KEM như ref + đường ACCENT đỏ cam của VIỆT POP + chip xanh của ref.
// Cảnh full khung, xuất MP4. Mọi thứ là hàm của frame (deterministic).

export type HookChieuSauProps = {
	nho1: string[]; // cụm nhỏ 2 dòng mở đầu
	vua: string; // chữ cỡ vừa
	lon: string; // chữ lớn cụm đầu
	micro: string; // dòng nhỏ dưới chữ lớn
	nho2: string[]; // cụm nhỏ 2 dòng trước chữ chốt
	chot: string; // chữ chốt
	chips: string[]; // 4 chip tin nhắn
	hud: string; // chữ dọc mép phải
	giay?: number;
};

export const hookChieuSauDefaults: HookChieuSauProps = {
	nho1: ['nếu bạn vẫn', 'đang'],
	vua: 'dựng tay',
	lon: 'kiểu cũ.',
	micro: 'như 5 năm trước',
	nho2: ['thì bạn', 'đang'],
	chot: 'tụt lại.',
	chips: ['Chào anh, em là video editor…', 'đang gõ…', 'tin nhắn mới', 'đã xem'],
	hud: 'VIỆT MOTION · TEST 01',
	giay: 5,
};

/* ── bảng màu cảnh ─────────────────────────────────────────────────────── */
const KEM = '#EEE2CB';
const CHIP = '#2F66FF';
const XAM = 'rgba(238,226,203,0.42)';

/* ── nhịp (ms → frame) ─────────────────────────────────────────────────── */
const T = {
	nho1: [0, 170, 330], // "nếu" · "bạn vẫn" · "đang"
	vua: 700,
	chip: [850, 1350, 2150, 2750],
	lon: 1450,
	micro: 1700,
	duong: [1100, 3400], // đường chấm lớn tự vẽ
	xoan: [1550, 2200], // nét xoắn nhỏ dưới chữ lớn
	diChuyen: [2000, 3300], // máy chuyển từ cụm đầu sang cụm chốt
	focus: [2300, 3000], // rack focus
	nho2: [2350, 2500],
	chot: 2700,
	chotStep: 55, // mỗi ký tự chữ chốt
	bung: 3150, // nền bật navy + light leak
};
const F = (ms: number) => frames(ms);

/* ── thế giới: toạ độ quanh tâm khung, z = độ sâu (1 = mặt phẳng cụm đầu) ── */
const C = {x: CANVAS.width / 2, y: CANVAS.height / 2};
const HERO = {x: 170, y: -650, z: 0.85};

type Cam = {x: number; y: number; zoom: number; focus: number};

const camera = (f: number, total: number): Cam => {
	// trôi chậm suốt clip (không bao giờ đứng yên) + 1 cú chuyển chéo lên phải sang cụm chốt
	const drift = progress(f, 0, total, FOLLOW);
	const mv = progress(f, F(T.diChuyen[0]), F(T.diChuyen[1] - T.diChuyen[0]), IN_OUT);
	return {
		x: -40 + 70 * drift + HERO.x * mv,
		y: 70 - 90 * drift + HERO.y * mv,
		// đẩy vào dần, hơi lùi ra giữa cú chuyển rồi đẩy tiếp
		zoom: 0.96 + 0.2 * drift - 0.07 * Math.sin(Math.PI * mv),
		focus: run(f, F(T.focus[0]), F(T.focus[1] - T.focus[0]), IN_OUT, 1, HERO.z),
	};
};

const DOF = 80; // px mờ cho mỗi 1.0 lệch độ sâu khỏi tiêu cự
const MAX_BLUR = 26;

const project = (cam: Cam, x: number, y: number, z: number) => {
	const s = cam.zoom / z;
	return {
		sx: C.x + (x - cam.x) * s,
		sy: C.y + (y - cam.y) * s,
		s,
		blur: Math.min(MAX_BLUR, Math.abs(z - cam.focus) * DOF),
	};
};

/* ── một vật trong thế giới ────────────────────────────────────────────── */
const Item: React.FC<{
	cam: Cam;
	f: number;
	x: number;
	y: number;
	z: number;
	at: number; // frame bắt đầu hiện
	anchor?: 'center' | 'left' | 'right';
	dur?: number;
	extraBlur?: number;
	children: React.ReactNode;
}> = ({cam, f, x, y, z, at, anchor = 'center', dur = 8, extraBlur = 0, children}) => {
	if (f < at) return null;
	const p = project(cam, x, y, z);
	const op = progress(f, at, Math.max(2, Math.round(dur * 0.7)), ENTER);
	const inBlur = run(f, at, dur, LAND, 18, 0);
	const sc = run(f, at, dur, LAND, 1.05, 1);
	const ax = anchor === 'center' ? -50 : anchor === 'left' ? 0 : -100;
	return (
		<div
			style={{
				position: 'absolute',
				left: 0,
				top: 0,
				transformOrigin: '0 0',
				transform: `translate(${p.sx.toFixed(2)}px, ${p.sy.toFixed(2)}px) scale(${(p.s * sc).toFixed(4)}) translate(${ax}%, -50%)`,
				opacity: op,
				filter: `blur(${(p.blur + inBlur + extraBlur).toFixed(2)}px)`,
				whiteSpace: 'pre',
			}}
		>
			{children}
		</div>
	);
};

/* ── chữ ───────────────────────────────────────────────────────────────── */
const TRACK = -0.045; // grotesk khít như ref

const txt = (size: number, weight: number, color = KEM): React.CSSProperties => ({
	fontFamily: SANS,
	fontSize: size,
	fontWeight: weight,
	letterSpacing: `${TRACK}em`,
	color,
	lineHeight: 1,
});

// cụm nhỏ 2 dòng, leading tính theo dấu thật; từng cụm từ hiện lệch nhau
const Stack2: React.FC<{lines: string[]; size: number; f: number; ats: number[]; align: 'left' | 'right'}> = ({
	lines,
	size,
	f,
	ats,
	align,
}) => {
	const face = faceOf(700);
	const lh = leading(lines, face, 0.98, 0.02);
	// "nếu bạn vẫn" → tách từ đầu để hiện trước, đúng kiểu ref ("if" rồi "you're still")
	const parts: {t: string; at: number; line: number}[] = [];
	lines.forEach((l, li) => {
		if (li === 0 && ats.length > lines.length) {
			const [first, ...rest] = l.split(' ');
			parts.push({t: first, at: ats[0], line: 0});
			if (rest.length) parts.push({t: ' ' + rest.join(' '), at: ats[1], line: 0});
		} else parts.push({t: l, at: ats[Math.min(ats.length - 1, li + (ats.length > lines.length ? 1 : 0))], line: li});
	});
	return (
		<div style={{...txt(size, 700), lineHeight: lh, textAlign: align}}>
			{lines.map((_, li) => (
				<div key={li}>
					{parts
						.filter((p) => p.line === li)
						.map((p, i) => (
							<span
								key={i}
								style={{
									opacity: progress(f, p.at, 5, ENTER),
									filter: `blur(${run(f, p.at, 7, LAND, 12, 0).toFixed(2)}px)`,
								}}
							>
								{p.t}
							</span>
						))}
				</div>
			))}
		</div>
	);
};

/* ── chip tin nhắn ─────────────────────────────────────────────────────── */
const Chip: React.FC<{text: string}> = ({text}) => (
	<div
		style={{
			display: 'flex',
			alignItems: 'center',
			gap: 18,
			padding: '12px 30px 12px 12px',
			borderRadius: 999,
			background: 'rgba(120,140,220,0.10)',
			border: '1px solid rgba(160,180,255,0.16)',
		}}
	>
		<div
			style={{
				width: 50,
				height: 50,
				borderRadius: 25,
				background: CHIP,
				boxShadow: `0 0 22px ${CHIP}`,
				position: 'relative',
			}}
		>
			{/* mũi tên gửi */}
			<div
				style={{
					position: 'absolute',
					left: 17,
					top: 15,
					width: 0,
					height: 0,
					borderTop: '10px solid transparent',
					borderBottom: '10px solid transparent',
					borderLeft: '18px solid rgba(255,255,255,0.92)',
				}}
			/>
		</div>
		<div style={{fontFamily: SANS, fontWeight: 500, fontSize: 30, color: XAM, letterSpacing: '-0.01em'}}>{text}</div>
	</div>
);

/* ── đường chấm tự vẽ (SVG, mask để vừa là chấm vừa vẽ dần được) ───────── */
const DotPath: React.FC<{
	id: string;
	d: string;
	w: number;
	h: number;
	p: number; // 0..1 đã vẽ
	dot: number;
	gap: number;
	color: string;
}> = ({id, d, w, h, p, dot, gap, color}) => (
	<svg width={w} height={h} style={{display: 'block', overflow: 'visible'}}>
		<defs>
			<mask id={id} maskUnits="userSpaceOnUse" x={-200} y={-200} width={w + 400} height={h + 400}>
				<path
					d={d}
					fill="none"
					stroke="#fff"
					strokeWidth={dot * 4}
					strokeLinecap="round"
					pathLength={1}
					strokeDasharray="1 1"
					strokeDashoffset={1 - p}
				/>
			</mask>
			<filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
				<feGaussianBlur stdDeviation={dot * 0.9} />
			</filter>
		</defs>
		<g mask={`url(#${id})`}>
			<path d={d} fill="none" stroke={color} strokeWidth={dot * 2.2} strokeOpacity={0.35} filter={`url(#${id}-glow)`} />
			<path d={d} fill="none" stroke={color} strokeWidth={dot} strokeLinecap="round" strokeDasharray={`0.01 ${gap}`} />
			<path d={d} fill="none" stroke={color} strokeWidth={dot * 0.25} strokeOpacity={0.45} />
		</g>
	</svg>
);

/* ── grain + nền ───────────────────────────────────────────────────────── */
const Grain: React.FC<{f: number; opacity: number}> = ({f, opacity}) => (
	<svg
		width={CANVAS.width / 2}
		height={CANVAS.height / 2}
		style={{position: 'absolute', left: 0, top: 0, transform: 'scale(2)', transformOrigin: '0 0', opacity}}
	>
		<filter id="grain">
			<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 997} stitchTiles="stitch" />
			<feColorMatrix type="saturate" values="0" />
		</filter>
		<rect width="100%" height="100%" filter="url(#grain)" />
	</svg>
);

/* ── cảnh ──────────────────────────────────────────────────────────────── */
export const HookChieuSau: React.FC<HookChieuSauProps> = (props) => {
	const p = {...hookChieuSauDefaults, ...props};
	const f = useCurrentFrame();
	const total = Math.round((p.giay ?? 5) * CANVAS.fps);
	const cam = camera(f, total);

	// chữ chốt: kiểm tra vừa safe zone ở cỡ hiển thị lớn nhất (cuối clip)
	const CHOT_SIZE = 150;
	const chotMaxScale = camera(total, total).zoom / HERO.z;
	assertFits('HookChieuSau', [p.chot], faceOf(800), CHOT_SIZE * chotMaxScale, false, TRACK);
	assertFits('HookChieuSau', [p.lon], faceOf(800), 124 * camera(F(T.diChuyen[0]), total).zoom, false, TRACK);

	// cú bung
	const K = F(T.bung);
	const navy = progress(f, K, 3, ENTER) * run(f, K + 3, F(900), SETTLE, 1, 0.82);
	const leakP = progress(f, K - 2, F(1400), SETTLE);
	const leakOp = f < K - 2 ? 0 : run(f, K - 2, 3, ENTER, 0, 0.95) * run(f, K + 6, F(1500), SETTLE, 1, 0.45);

	// đường chấm lớn: neo trong thế giới
	const LINE = {x: 180, y: -300, z: 0.92, w: 1200, h: 2400};
	const lineP = progress(f, F(T.duong[0]), F(T.duong[1] - T.duong[0]), WRITE);
	const lp = project(cam, LINE.x - LINE.w / 2, LINE.y - LINE.h / 2, LINE.z);
	const SW = {x: -230, y: 280, z: 1.0, w: 520, h: 320};
	const swP = progress(f, F(T.xoan[0]), F(T.xoan[1] - T.xoan[0]), WRITE);
	const sp = project(cam, SW.x, SW.y, SW.z);

	// bụi sáng, rõ hơn ở pha navy
	const dust = Array.from({length: 80}, (_, i) => ({
		x: span(i, 1, -1100, 1100),
		y: span(i, 2, -1700, 1100),
		z: span(i, 3, 0.55, 2.2),
		r: span(i, 4, 1.4, 3.6),
		o: span(i, 5, 0.25, 0.9),
	}));

	// lưới mảnh (z sâu → trôi chậm hơn chữ)
	const GZ = 1.5;
	const gridOp = progress(f, F(250), F(700), ENTER) * (1 - 0.5 * navy);
	const vLines = [-330, -290, 250, 610];
	const hLines = [-430, -390, 330, 370, -1050];

	// chữ chốt, từng ký tự
	const chotChars = Array.from(p.chot.normalize('NFC'));
	const chotAt = F(T.chot);
	const chotStep = Math.max(1, F(T.chotStep));
	const glow = progress(f, K, F(500), SETTLE);

	return (
		<AbsoluteFill style={{background: '#030409', overflow: 'hidden'}}>
			{/* nền tối, sáng nhẹ ở giữa */}
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 55% at 55% 42%, #0B1030 0%, #05060F 55%, #020306 100%)'}} />
			{/* pha navy của cú chốt */}
			<AbsoluteFill
				style={{
					opacity: navy,
					background: 'radial-gradient(ellipse 85% 65% at 50% 42%, #141E8E 0%, #0A1060 45%, #040724 100%)',
				}}
			/>

			{/* bụi */}
			{dust.map((d, i) => {
				const q = project(cam, d.x, d.y, d.z);
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: q.sx,
							top: q.sy,
							width: d.r * q.s,
							height: d.r * q.s,
							borderRadius: '50%',
							background: '#DDE4FF',
							opacity: d.o * (0.22 + 0.6 * navy) * progress(f, 0, F(600), ENTER),
							filter: `blur(${(q.blur * 0.25).toFixed(2)}px)`,
						}}
					/>
				);
			})}

			{/* lưới + nhãn mono */}
			<AbsoluteFill style={{opacity: gridOp}}>
				{vLines.map((x, i) => {
					const a = project(cam, x, -1400, GZ);
					const b = project(cam, x, 900, GZ);
					return (
						<div
							key={`v${i}`}
							style={{
								position: 'absolute',
								left: a.sx,
								top: a.sy,
								width: 1.5,
								height: b.sy - a.sy,
								background: 'rgba(220,228,255,0.13)',
								filter: `blur(${(a.blur * 0.4).toFixed(2)}px)`,
							}}
						/>
					);
				})}
				{hLines.map((y, i) => {
					const a = project(cam, -900, y, GZ);
					const b = project(cam, 800, y, GZ);
					return (
						<div
							key={`h${i}`}
							style={{
								position: 'absolute',
								left: a.sx,
								top: a.sy,
								width: b.sx - a.sx,
								height: 1.5,
								background: 'rgba(220,228,255,0.11)',
								filter: `blur(${(a.blur * 0.4).toFixed(2)}px)`,
							}}
						/>
					);
				})}
				{[
					{x: -320, y: -460, t: 'X 0540'},
					{x: 262, y: 300, t: 'Y 0960'},
					{x: 622, y: -1080, t: `F ${String(f).padStart(3, '0')}`},
					{x: -320, y: 342, t: '+'},
				].map((l, i) => {
					const q = project(cam, l.x, l.y, GZ);
					return (
						<div
							key={`l${i}`}
							style={{
								position: 'absolute',
								left: q.sx,
								top: q.sy,
								fontFamily: MONO,
								fontSize: 20 * q.s,
								color: 'rgba(220,228,255,0.38)',
								letterSpacing: '0.12em',
								filter: `blur(${(q.blur * 0.3).toFixed(2)}px)`,
							}}
						>
							{l.t}
						</div>
					);
				})}
			</AbsoluteFill>

			{/* đường chấm lớn */}
			<div
				style={{
					position: 'absolute',
					left: 0,
					top: 0,
					transformOrigin: '0 0',
					transform: `translate(${lp.sx.toFixed(2)}px, ${lp.sy.toFixed(2)}px) scale(${lp.s.toFixed(4)})`,
					filter: `blur(${(lp.blur * 0.6).toFixed(2)}px)`,
				}}
			>
				<DotPath
					id="duong"
					// vẽ từ dưới (cụm đầu) lên chữ chốt: đường dẫn mắt đi trước máy
					d="M 700 2400 C 540 1930, 640 1740, 760 1500 C 880 1260, 990 1170, 1000 820 C 1010 470, 560 260, 280 0"
					w={LINE.w}
					h={LINE.h}
					p={lineP}
					dot={9}
					gap={14}
					color={ACCENT}
				/>
			</div>

			{/* cụm đầu, z = 1 */}
			<Item cam={cam} f={f} x={60} y={-40} z={1} at={F(T.nho1[0])} anchor="left" dur={1}>
				<Stack2 lines={p.nho1} size={46} f={f} ats={T.nho1.map(F)} align="left" />
			</Item>
			<Item cam={cam} f={f} x={-120} y={-175} z={1} at={F(T.vua)}>
				<div style={txt(100, 800)}>{p.vua}</div>
			</Item>
			<Item cam={cam} f={f} x={-60} y={190} z={1} at={F(T.lon)} dur={9}>
				<div style={txt(124, 800)}>{p.lon}</div>
			</Item>
			<Item cam={cam} f={f} x={-262} y={265} z={1} at={F(T.micro)} anchor="left">
				<div style={txt(40, 500, XAM)}>{p.micro}</div>
			</Item>

			{/* nét xoắn nhỏ dưới chữ lớn */}
			<div
				style={{
					position: 'absolute',
					left: 0,
					top: 0,
					transformOrigin: '0 0',
					transform: `translate(${sp.sx.toFixed(2)}px, ${sp.sy.toFixed(2)}px) scale(${sp.s.toFixed(4)})`,
					filter: `blur(${sp.blur.toFixed(2)}px)`,
					opacity: 0.85,
				}}
			>
				<DotPath id="xoan" d="M 10 30 C 120 0, 220 110, 150 170 S 250 300, 510 210" w={SW.w} h={SW.h} p={swP} dot={6} gap={10} color={ACCENT} />
			</div>

			{/* chip tin nhắn ở nhiều độ sâu */}
			{[
				{x: 120, y: 75, z: 0.92, at: T.chip[0]},
				{x: -170, y: -360, z: 1.3, at: T.chip[1]},
				{x: 250, y: 380, z: 1.12, at: T.chip[2]},
				{x: HERO.x - 330, y: HERO.y - 170, z: 0.8, at: T.chip[3]},
			].map((c, i) => (
				<Item key={`c${i}`} cam={cam} f={f} x={c.x} y={c.y} z={c.z} at={F(c.at)} dur={7} anchor="left">
					<Chip text={p.chips[i] ?? ''} />
				</Item>
			))}

			{/* cụm chốt, z = HERO.z */}
			<Item cam={cam} f={f} x={HERO.x + 210} y={HERO.y - 128} z={HERO.z} at={F(T.nho2[0])} anchor="right" dur={1}>
				<Stack2 lines={p.nho2} size={42} f={f} ats={T.nho2.map(F)} align="right" />
			</Item>
			<Item cam={cam} f={f} x={HERO.x} y={HERO.y} z={HERO.z} at={chotAt} dur={1}>
				<div
					style={{
						...txt(CHOT_SIZE, 800),
						textShadow: `0 0 ${(30 * glow).toFixed(1)}px rgba(238,226,203,${(0.45 * glow).toFixed(3)})`,
					}}
				>
					{chotChars.map((ch, i) => {
						const at = chotAt + i * chotStep;
						return (
							<span
								key={i}
								style={{
									opacity: progress(f, at, 3, ENTER),
									filter: `blur(${run(f, at, 6, LAND, 16, 0).toFixed(2)}px)`,
								}}
							>
								{ch}
							</span>
						);
					})}
				</div>
			</Item>

			{/* light leak quét ngang ở cú chốt */}
			<div
				style={{
					position: 'absolute',
					left: -500 + 700 * leakP,
					top: 500,
					width: 1700,
					height: 90,
					opacity: leakOp * 0.8,
					background:
						'linear-gradient(90deg, rgba(40,200,255,0) 0%, rgba(60,210,255,0.5) 30%, rgba(170,120,255,0.45) 62%, rgba(255,90,170,0.45) 82%, rgba(255,90,170,0) 100%)',
					filter: 'blur(38px)',
					mixBlendMode: 'screen',
					borderRadius: 80,
				}}
			/>
			{/* lõi sáng mảnh của vệt leak */}
			<div
				style={{
					position: 'absolute',
					left: -300 + 760 * leakP,
					top: 538,
					width: 1300,
					height: 14,
					opacity: leakOp * 0.55,
					background: 'linear-gradient(90deg, rgba(200,240,255,0) 0%, rgba(210,240,255,0.9) 40%, rgba(255,200,235,0.8) 70%, rgba(255,200,235,0) 100%)',
					filter: 'blur(8px)',
					mixBlendMode: 'screen',
				}}
			/>

			{/* HUD mép khung (gắn màn hình, không theo máy) */}
			<AbsoluteFill style={{opacity: 0.4 * progress(f, F(400), F(600), ENTER)}}>
				<div style={{position: 'absolute', left: 56, top: 820, width: 1.5, height: 280, background: 'rgba(220,228,255,0.6)'}} />
				{Array.from({length: 8}, (_, i) => (
					<div key={i} style={{position: 'absolute', left: 56, top: 820 + i * 40, width: 10, height: 1.5, background: 'rgba(220,228,255,0.6)'}} />
				))}
				<div
					style={{
						position: 'absolute',
						left: 1030,
						top: 960,
						transform: 'translate(-50%, -50%) rotate(-90deg)',
						fontFamily: MONO,
						fontSize: 18,
						letterSpacing: '0.24em',
						color: 'rgba(220,228,255,0.85)',
						whiteSpace: 'pre',
					}}
				>
					{p.hud}
				</div>
				<div
					style={{
						position: 'absolute',
						left: 0,
						top: 1600,
						width: 620 * progress(f, K, F(700), LAND),
						height: 1.5,
						background: 'rgba(220,228,255,0.55)',
					}}
				/>
			</AbsoluteFill>

			{/* vignette (giữ tối mép như ref) + grain */}
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 75% 65% at 50% 46%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)'}} />
			<Grain f={f} opacity={0.075} />
		</AbsoluteFill>
	);
};
