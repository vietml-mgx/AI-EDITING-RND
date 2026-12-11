import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {ENTER, EXPO_IN, GLIDE, IN_OUT, LAND, STAMP} from '../motion/easing';
import {progress, run, seed, span} from '../motion/motion';
import {MONO, SANS} from '../motion/theme';
import {monotone} from '../motion/camera3d';
import {lineWidth} from '../motion/viet-text';

// KHỐI MÀU 4:3 — làm lại ~80% DNA ref 022 ("shapes" HR SaaS) ở khung 4:3 (1440×1080), 22s.
// DNA giữ: nền kem ↔ xanh hoàng gia, khối màu kẹo squircle lồng nhau, chữ khổng lồ lia ngang có nhoè rồi lùi ra,
// collage ảnh + khối, đường hầm squircle, khối lớn quét vào, cột trồi lên → thác thẻ, đổi màu giữ chuyển động (match cut),
// ảnh co về chấm → chấm phình thành squircle → logo trong vòng xoay ngược chiều, ảnh qua mặt nạ hình → iris, bánh xe chữ, dock icon.
// Nội dung: khoá AI Media Mastery (các module làm video AI). Không dùng logo/brand của ref.

export const KM_W = 1440;
export const KM_H = 1080;
export const KM_FRAMES = 660;
const CX = KM_W / 2;
const CY = KM_H / 2;

const C = {
	cream: '#FBF8F2',
	ink: '#26262B',
	blue: '#3D5AFE',
	blue2: '#6A8DFF',
	blue3: '#C7D3FF',
	navy: '#1B2466',
	red: '#E8514A',
	pink: '#F2A9A2',
	pink2: '#F7CFCB',
	lilac: '#F3C9F0',
	green: '#2E6B3D',
	green2: '#4FC266',
	green3: '#CFF6CF',
	yel: '#FFC845',
	yel2: '#FFE08A',
	yel3: '#FFF0A6',
};
const PH = staticFile('footage/mot-chu/placeholder-mat.png');
const HIEU = staticFile('footage/dung-bam-gen-lai/hieu.png');

// mốc cảnh (frame)
const S = {s1: 0, s2: 84, s3: 126, s4: 162, s5: 228, s5b: 306, s6: 336, s7: 372, s8: 468, s9: 522, s10: 612, end: 660};

const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const eIn = (t: number) => clamp01(t) ** 3; // ra cảnh: tăng tốc vào cú cắt
const eOut = (t: number) => 1 - (1 - clamp01(t)) ** 3; // vào cảnh: chậm dần

/* ── khối hình ─────────────────────────────────────────────────────────── */
const Sq: React.FC<{x: number; y: number; w: number; h?: number; color: string; rot?: number; r?: string; o?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({
	x,
	y,
	w,
	h,
	color,
	rot = 0,
	r = '30%',
	o = 1,
	children,
	style,
}) => (
	<div
		style={{
			position: 'absolute',
			left: CX + x - w / 2,
			top: CY + y - (h ?? w) / 2,
			width: w,
			height: h ?? w,
			borderRadius: r,
			background: color,
			transform: `rotate(${rot}deg)`,
			opacity: o,
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			...style,
		}}
	>
		{children}
	</div>
);

/** Squircle lồng nhau: các vòng nhỏ dần, xoay lệch nhau. */
const Nest: React.FC<{x: number; y: number; size: number; colors: string[]; rot: number; gap?: number; twist?: number; round?: boolean}> = ({x, y, size, colors, rot, gap = 0.72, twist = 6, round}) => (
	<>
		{colors.map((c, i) => (
			<Sq key={i} x={x} y={y} w={size * gap ** i} color={c} rot={rot + i * twist} r={round ? '50%' : '30%'} />
		))}
	</>
);

const Photo: React.FC<{x: number; y: number; w: number; h: number; src: string; pos?: string; zoom?: number; rot?: number; s?: number; o?: number; r?: number}> = ({x, y, w, h, src, pos = '50% 30%', zoom = 140, rot = 0, s = 1, o = 1, r = 6}) => (
	<div
		style={{
			position: 'absolute',
			left: CX + x - w / 2,
			top: CY + y - h / 2,
			width: w,
			height: h,
			borderRadius: r,
			background: `url(${src}) ${pos} / ${zoom}% no-repeat`,
			transform: `rotate(${rot}deg) scale(${s.toFixed(4)})`,
			opacity: o,
			boxShadow: '0 10px 24px rgba(38,38,43,0.12)',
		}}
	/>
);

const Label: React.FC<{text: string; x?: number; y?: number; size?: number; rot?: number; o?: number; color?: string; weight?: number}> = ({text, x = 0, y = 0, size = 58, rot = -6, o = 1, color = C.ink, weight = 500}) => (
	<div
		style={{
			position: 'absolute',
			left: CX + x,
			top: CY + y,
			transform: `translate(-50%, -50%) rotate(${rot}deg)`,
			fontFamily: SANS,
			fontWeight: weight,
			fontSize: size,
			letterSpacing: '-0.02em',
			color,
			whiteSpace: 'pre',
			opacity: o,
		}}
	>
		{text}
	</div>
);

const pop = (f: number, at: number, dur = 10) => ({s: run(f, at, dur, STAMP, 0.6, 1), o: progress(f, at, 4, ENTER)});

/* ── CẢNH 1: câu khổng lồ lia ngang → lùi ra thấy cả câu ───────────────── */
const FS = 240;
const TR = -0.03;
const WORDS = [
	{t: 'Điều gì làm', c: C.ink},
	{t: 'video AI', c: C.blue},
	{t: '@sticker', c: ''},
	{t: 'của bạn', c: C.red},
	{t: 'trông thật?', c: C.ink},
];
const GAP = 70;
const STICK = 280;
const LAYOUT = (() => {
	let x = 0;
	return WORDS.map((w) => {
		const width = w.t === '@sticker' ? STICK : lineWidth(w.t, '500', FS, TR);
		const item = {...w, x, width};
		x += width + GAP;
		return item;
	});
})();
const TOTAL_W = LAYOUT[LAYOUT.length - 1].x + LAYOUT[LAYOUT.length - 1].width;
const camX = monotone([
	[0, LAYOUT[0].x + LAYOUT[0].width / 2],
	[46, LAYOUT[4].x + LAYOUT[4].width / 2],
	[84, TOTAL_W / 2],
]);
const S_SMALL = 1180 / TOTAL_W;
const camS = monotone(
	[
		[0, 1],
		[46, 1],
		[84, S_SMALL],
	],
	false, // cuối còn đang thu nhỏ → cảnh 2 nhận đà "lùi ra"
);

const HBlur: React.FC<{id: string; x: number}> = ({id, x}) => (
	<svg width={0} height={0} style={{position: 'absolute'}}>
		<filter id={id} x="-20%" y="-20%" width="140%" height="140%">
			<feGaussianBlur stdDeviation={`${x.toFixed(2)} 0`} />
		</filter>
	</svg>
);

const Scene1: React.FC<{f: number}> = ({f}) => {
	const cx = camX(f);
	const sc = camS(f);
	const v = ((camX(f + 1) - camX(f - 1)) / 2) * sc;
	const blur = Math.min(16, Math.abs(v) * 0.09);
	const st = pop(f, 16, 12);
	return (
		<AbsoluteFill style={{background: C.cream}}>
			<HBlur id="hb1" x={blur} />
			<div style={{position: 'absolute', left: 0, top: 0, width: KM_W, height: KM_H, filter: blur > 0.3 ? 'url(#hb1)' : undefined}}>
				{LAYOUT.map((w, i) => {
					const left = CX + (w.x - cx) * sc;
					if (w.t === '@sticker') {
						const s = STICK * sc;
						return (
							<div key={i} style={{position: 'absolute', left, top: CY - s / 2, width: s, height: s, transform: `scale(${st.s})`, opacity: st.o}}>
								<div style={{position: 'absolute', left: s * 0.02, top: s * 0.08, width: s * 0.62, height: s * 0.62, background: C.red, borderRadius: 6 * sc, transform: 'rotate(-8deg)'}} />
								<div style={{position: 'absolute', left: s * 0.22, top: s * 0.2, width: s * 0.74, height: s * 0.64, borderRadius: 6 * sc, background: `url(${PH}) 50% 28% / 150% no-repeat`, transform: 'rotate(5deg)', boxShadow: '0 8px 18px rgba(0,0,0,0.15)'}} />
							</div>
						);
					}
					return (
						<div key={i} style={{position: 'absolute', left, top: CY, transform: 'translateY(-55%)', fontFamily: SANS, fontWeight: 500, fontSize: FS * sc, letterSpacing: `${TR}em`, color: w.c, whiteSpace: 'pre', lineHeight: 1}}>
							{w.t}
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

/* ── CẢNH 2: collage quanh "Câu chuyện" → khối vàng phình ra ───────────── */
const TILES: {k: 'photo' | 'hieu' | 'sq' | 'nest' | 'dot'; x: number; y: number; w: number; h?: number; c?: string; rot: number; pos?: string; zoom?: number}[] = [
	{k: 'photo', x: -440, y: -250, w: 240, h: 175, rot: -6, pos: '50% 26%', zoom: 160},
	{k: 'hieu', x: 400, y: -230, w: 160, h: 200, rot: 5, pos: '50% 42%', zoom: 210},
	{k: 'sq', x: -250, y: 40, w: 96, c: C.blue2, rot: 12},
	{k: 'nest', x: 330, y: 190, w: 140, rot: -8},
	{k: 'sq', x: -120, y: -180, w: 74, c: C.red, rot: -4, h: 74},
	{k: 'dot', x: 170, y: -60, w: 52, c: C.yel, rot: 0},
	{k: 'photo', x: -380, y: 250, w: 190, h: 140, rot: 4, pos: '40% 35%', zoom: 230},
	{k: 'sq', x: 500, y: 30, w: 64, c: C.blue, rot: 20},
];
const Scene2: React.FC<{f: number}> = ({f}) => {
	const t = f - S.s2;
	const zoom = 1 + 0.28 * (1 - eOut(t / 20)); // nhận đà lùi ra từ cảnh 1
	const grow = eIn((t - 32) / 10); // khối vàng phình ra (tăng tốc vào cắt)
	return (
		<AbsoluteFill style={{background: C.cream}}>
			<div style={{position: 'absolute', inset: 0, transform: `scale(${zoom.toFixed(4)})`, transformOrigin: `${CX}px ${CY}px`}}>
				{TILES.map((tl, i) => {
					const p = pop(f, S.s2 - 7 + i * 2, 10); // đã đang bật ra ngay frame đầu cảnh
					const dx = tl.x * 0.04 * (t / 42);
					const dy = tl.y * 0.04 * (t / 42);
					if (tl.k === 'photo' || tl.k === 'hieu')
						return <Photo key={i} x={tl.x + dx} y={tl.y + dy} w={tl.w} h={tl.h ?? tl.w} src={tl.k === 'hieu' ? HIEU : PH} pos={tl.pos} zoom={tl.zoom} rot={tl.rot} s={p.s} o={p.o} />;
					if (tl.k === 'nest')
						return (
							<div key={i} style={{opacity: p.o}}>
								<Nest x={tl.x + dx} y={tl.y + dy} size={tl.w * p.s} colors={[C.green, C.green2, C.green3, C.green]} rot={tl.rot + t * 0.6} />
							</div>
						);
					return <Sq key={i} x={tl.x + dx} y={tl.y + dy} w={tl.w * p.s} h={(tl.h ?? tl.w) * p.s} color={tl.c as string} rot={tl.rot} r={tl.k === 'dot' ? '50%' : '22%'} o={p.o} />;
				})}
				<Sq x={0} y={8} w={40 + 1700 * grow} color={C.yel} rot={-6 + 20 * grow} />
				<Label text="Câu chuyện" y={0} rot={-4} o={progress(f, S.s2 + 6, 6, ENTER) * (1 - progress(f, S.s2 + 34, 4, ENTER))} />
			</div>
		</AbsoluteFill>
	);
};

/* ── CẢNH 3: đường hầm squircle vàng "Ánh sáng" → khối xanh quét vào ───── */
const Tunnel: React.FC<{t: number; palette: string[]; n?: number; speed?: number; min?: number; max?: number; rot?: number}> = ({t, palette, n = 7, speed = 0.035, min = 140, max = 2600, rot = 0}) => {
	const rings = Array.from({length: n}, (_, i) => {
		const u = (((t * speed + i / n) % 1) + 1) % 1;
		return {u, size: min * Math.exp(u * Math.log(max / min)), c: palette[i % palette.length], i};
	}).sort((a, b) => b.u - a.u);
	return (
		<>
			{rings.map((r) => (
				<Sq key={r.i} x={0} y={0} w={r.size} color={r.c} rot={rot + r.u * 30} />
			))}
		</>
	);
};
const Scene3: React.FC<{f: number}> = ({f}) => {
	const t = f - S.s3;
	const sweep = eIn((t - 24) / 12); // khối xanh quét vào từ trái, tăng tốc vào cắt
	return (
		<AbsoluteFill style={{background: C.yel}}>
			<Tunnel t={t} palette={[C.yel, C.yel2, C.yel3, '#FFFFFF']} rot={-4} />
			<Sq x={0} y={0} w={330} color="#FFFFFF" rot={-8 + t * 0.15}>
				<span style={{fontFamily: SANS, fontWeight: 500, fontSize: 56, color: C.ink, transform: 'rotate(4deg)'}}>Ánh sáng</span>
			</Sq>
			<Nest x={-1500 + 1080 * sweep} y={80} size={980} colors={[C.blue, C.blue2, C.blue3]} rot={18} />
		</AbsoluteFill>
	);
};

/* ── CẢNH 4: khối lớn "Góc máy" → vòng đỏ trồi lên ─────────────────────── */
const Scene4: React.FC<{f: number}> = ({f}) => {
	const t = f - S.s4;
	const aIn = eOut(t / 18); // nhận đà quét từ cảnh 3
	const up = eIn((t - 52) / 14); // vòng đỏ vút lên → cảnh 5 cột trồi lên
	return (
		<AbsoluteFill style={{background: C.cream}}>
			<Nest x={-420 - 1080 * (1 - aIn) * 0.6 - 300 * up} y={80} size={980} colors={[C.blue, C.blue2, C.blue3]} rot={18 + t * 0.12} />
			<Nest x={540 + 300 * up} y={-330 + 400 * (1 - eOut((t - 4) / 16))} size={560} colors={[C.green, C.green2, C.green3, C.green]} rot={-10 - t * 0.15} />
			<Nest x={30} y={520 + 500 * (1 - eOut((t - 8) / 16)) - 900 * up} size={620} colors={[C.red, C.pink, C.pink2, C.red]} rot={t * 0.1} round />
			<Label text="Góc máy" x={230} y={-20} rot={-8} o={progress(f, S.s4 + 12, 6, ENTER) * (1 - progress(f, S.s4 + 54, 6, ENTER))} />
		</AbsoluteFill>
	);
};

/* ── CẢNH 5 / 5b: cột trồi lên → thác thẻ trượt; đổi màu giữ nguyên chuyển động ── */
const CASCADE_RED = [C.red, C.pink, C.red, C.pink2, C.red, C.pink, C.lilac, C.pink2, C.red];
const CASCADE_BLUE = [C.blue, C.blue2, C.blue, C.blue3, C.blue, C.blue2, C.blue3, C.blue2, C.blue];
const cascadeX = (f: number) => 9 * (f - S.s5); // trượt phải đều, liền qua vết cắt đổi màu
const Cascade: React.FC<{f: number; colors: string[]; rise: number; label: string; labelAt: number}> = ({f, colors, rise, label, labelAt}) => (
	<AbsoluteFill style={{background: C.cream}}>
		{colors.map((c, i) => {
			const base = -820 + i * 175;
			const x = ((((base + cascadeX(f)) % 1575) + 1575) % 1575) - 820;
			const hgt = 300 + 140 * seed(i, 3);
			const y = 300 - (i % 2) * 40 + (1 - rise) * 230 * (1 + 0.15 * i); // đã lộ mép trên ngay frame đầu
			return <Sq key={i} x={x} y={y} w={260} h={hgt} color={c} rot={span(i, 4, -6, 6)} r="18%" />;
		})}
		<Label text={label} y={-140} rot={0} o={progress(f, labelAt, 6, ENTER)} />
	</AbsoluteFill>
);
const Scene5: React.FC<{f: number}> = ({f}) => {
	const rise = eOut((f - S.s5) / 22); // nhận đà vút lên từ cảnh 4
	return <Cascade f={f} colors={CASCADE_RED} rise={rise} label="Diễn xuất" labelAt={S.s5 + 10} />;
};
const Scene5b: React.FC<{f: number}> = ({f}) => <Cascade f={f} colors={CASCADE_BLUE} rise={1} label="Màu sắc" labelAt={S.s5b + 2} />;

/* ── CẢNH 6: ảnh rải rác → co về một chấm xanh ─────────────────────────── */
const SHOTS = [
	{x: -430, y: -200, w: 260, h: 180, rot: -4, pos: '50% 26%', zoom: 150, src: PH},
	{x: 360, y: -250, w: 200, h: 250, rot: 4, pos: '50% 42%', zoom: 190, src: HIEU},
	{x: -150, y: 170, w: 230, h: 170, rot: 3, pos: '40% 34%', zoom: 220, src: PH},
	{x: 420, y: 220, w: 210, h: 160, rot: -6, pos: '55% 30%', zoom: 260, src: PH},
	{x: 70, y: -40, w: 170, h: 220, rot: 2, pos: '50% 30%', zoom: 160, src: HIEU},
];
const Scene6: React.FC<{f: number}> = ({f}) => {
	const t = f - S.s6;
	const co = eIn((t - 18) / 18); // co về tâm, tăng tốc vào cắt
	return (
		<AbsoluteFill style={{background: C.cream}}>
			{SHOTS.map((s, i) => {
				const p = pop(f, S.s6 - 7 + i * 2, 10);
				return <Photo key={i} x={s.x * (1 - co)} y={s.y * (1 - co)} w={s.w} h={s.h} src={s.src} pos={s.pos} zoom={s.zoom} rot={s.rot} s={p.s * (1 - 0.92 * co)} o={p.o * (1 - progress(t, 30, 6, ENTER))} />;
			})}
			<Sq x={0} y={0} w={56 * co} color={C.blue} r="30%" />
		</AbsoluteFill>
	);
};

/* ── CẢNH 7: chấm → squircle → đường hầm đổi màu → logo trong vòng xoay ─── */
const Scene7: React.FC<{f: number}> = ({f}) => {
	const t = f - S.s7;
	const sq = eOut(t / 20);
	const tun = progress(t, 20, 30, IN_OUT);
	const settle = eOut((t - 46) / 22);
	const tunnelOn = t >= 18 && t < 56;
	const palette = t < 30 ? [C.yel, C.yel2, '#FFFFFF'] : t < 42 ? [C.red, C.pink, C.pink2] : [C.blue, C.blue2, C.blue3];
	return (
		<AbsoluteFill style={{background: C.blue3}}>
			{!tunnelOn && t < 18 && <Sq x={0} y={0} w={56 + 1500 * sq} color={C.blue3} />}
			{tunnelOn && <Tunnel t={t * 1.6} palette={palette} n={6} speed={0.05} min={200} max={2400} rot={t * 0.8} />}
			{t >= 40 && (
				<div style={{opacity: progress(t, 40, 8, ENTER)}}>
					<Sq x={0} y={0} w={880 + 120 * (1 - settle)} color={C.blue} rot={10 + t * 0.35} />
					<Sq x={0} y={0} w={640 + 80 * (1 - settle)} color={C.blue2} rot={-6 - t * 0.5} />
					<Sq x={0} y={0} w={400} color={C.cream} rot={4 + t * 0.2} r="34%">
						<div style={{display: 'flex', alignItems: 'center', gap: 14, transform: `rotate(${-(4 + t * 0.2)}deg)`}}>
							<div style={{width: 34, height: 34, borderRadius: 9, background: C.yel, transform: 'rotate(-10deg)'}} />
							<span style={{fontFamily: SANS, fontWeight: 600, fontSize: 34, letterSpacing: '-0.01em', color: C.ink, whiteSpace: 'pre'}}>AI Media Mastery</span>
						</div>
					</Sq>
				</div>
			)}
			<Sq x={0} y={0} w={56 * (1 - tun) * (t < 20 ? 1 : 0)} color={C.blue} />
		</AbsoluteFill>
	);
};

/* ── CẢNH 8: lõi kem thành cửa sổ ảnh → ảnh phủ khung → iris xanh khép lại ── */
const Scene8: React.FC<{f: number}> = ({f}) => {
	const t = f - S.s8;
	const win = eOut(t / 8);
	const grow = progress(t, 10, 20, IN_OUT);
	const iris = progress(t, 32, 22, GLIDE);
	const holeR = 1400 - 1220 * iris;
	const w = 400 + 1500 * grow;
	return (
		<AbsoluteFill style={{background: C.blue3}}>
			<Sq x={0} y={0} w={880} color={C.blue} rot={10 + (t + 96) * 0.35} o={1 - grow} />
			<Sq x={0} y={0} w={640} color={C.blue2} rot={-6 - (t + 96) * 0.5} o={1 - grow} />
			<div
				style={{
					position: 'absolute',
					left: CX - w / 2,
					top: CY - w / 2,
					width: w,
					height: w,
					borderRadius: `${34 - 34 * grow}%`,
					overflow: 'hidden',
					transform: `rotate(${(4 + (t + 96) * 0.2) * (1 - grow)}deg)`,
					background: C.cream,
				}}
			>
				<div style={{position: 'absolute', inset: 0, background: `url(${HIEU}) 50% 46% / cover no-repeat`, opacity: win, transform: `scale(${(1.6 - 0.6 * grow).toFixed(4)})`}} />
			</div>
			{t >= 30 && (
				<div
					style={{
						position: 'absolute',
						inset: 0,
						background: C.blue,
						WebkitMaskImage: `radial-gradient(circle ${holeR.toFixed(1)}px at ${CX}px ${CY - 40}px, transparent 99%, #000 100%)`,
						maskImage: `radial-gradient(circle ${holeR.toFixed(1)}px at ${CX}px ${CY - 40}px, transparent 99%, #000 100%)`,
					}}
				/>
			)}
		</AbsoluteFill>
	);
};

/* ── CẢNH 9: bánh xe chữ các module ────────────────────────────────────── */
const MODULES = ['Prompt', 'Ánh sáng', 'Góc máy', 'Diễn xuất', 'Màu sắc', 'Chuyển cảnh', 'Âm thanh', 'Dựng phim', 'Hậu kỳ', 'Phân phối'];
const STEP_DEG = 8.5;
const WHEEL = {cx: CX - 1180, cy: CY, r: 1300};
const Scene9: React.FC<{f: number}> = ({f}) => {
	const t = f - S.s9;
	const photoShrink = 1 - eOut(t / 10);
	// cuộn theo bậc: mỗi 14 frame lên 1 mục, trượt mượt giữa các bậc
	const steps = Math.min(5, t / 14);
	const idx = Math.floor(steps) + IN_OUT(steps - Math.floor(steps));
	const flyOut = eIn((t - 78) / 12);
	const sel = Math.round(Math.min(5, steps));
	return (
		<AbsoluteFill style={{background: C.blue}}>
			{photoShrink > 0.01 && (
				<div style={{position: 'absolute', left: CX - 180 * photoShrink, top: CY - 40 - 180 * photoShrink, width: 360 * photoShrink, height: 360 * photoShrink, borderRadius: '50%', background: `url(${HIEU}) 50% 46% / 260% no-repeat`}} />
			)}
			{MODULES.map((m, i) => {
				const deg = (i - 1 - idx) * STEP_DEG - flyOut * 40;
				const a = (deg * Math.PI) / 180;
				const x = WHEEL.cx + WHEEL.r * Math.cos(a);
				const y = WHEEL.cy + WHEEL.r * Math.sin(a);
				const on = i === sel + 1 && flyOut < 0.2;
				const dist = Math.abs(deg);
				return (
					<div
						key={m}
						style={{
							position: 'absolute',
							left: x,
							top: y,
							transform: `translateY(-50%) rotate(${deg}deg)`,
							transformOrigin: '0 50%',
							fontFamily: SANS,
							fontWeight: 600,
							fontSize: 76,
							letterSpacing: '-0.02em',
							whiteSpace: 'pre',
							color: on ? '#FFFFFF' : C.navy,
							opacity: Math.max(0, 1 - dist / 46) * progress(t, 4 + i, 8, ENTER),
						}}
					>
						{m}
					</div>
				);
			})}
			{/* con trỏ bấm vào mục đang chọn */}
			<svg width={44} height={58} viewBox="0 0 30 40" style={{position: 'absolute', left: WHEEL.cx + WHEEL.r + 260, top: CY + 16, opacity: progress(t, 20, 8, ENTER) * (1 - flyOut), transform: `scale(${t > 64 && t < 70 ? 0.9 : 1})`}}>
				<path d="M1 1 L1 30 L8.5 23 L13.5 35 L18.5 33 L13.5 21.5 L23 21.5 Z" fill="#FFFFFF" stroke={C.navy} strokeWidth={1.6} strokeLinejoin="round" />
			</svg>
		</AbsoluteFill>
	);
};

/* ── CẢNH 10: dock icon + chốt ─────────────────────────────────────────── */
const DOCK = [
	{c: C.yel, k: 'sq'},
	{c: C.red, k: 'dot'},
	{c: C.green2, k: 'sq'},
	{c: C.blue2, k: 'dot'},
	{c: C.pink, k: 'sq'},
	{c: C.yel, k: 'dot'},
	{c: C.lilac, k: 'sq'},
	{c: C.green3, k: 'dot'},
];
const Scene10: React.FC<{f: number}> = ({f}) => {
	const t = f - S.s10;
	return (
		<AbsoluteFill style={{background: C.blue}}>
			<AbsoluteFill style={{background: `radial-gradient(ellipse 60% 40% at 50% 112%, rgba(255,255,255,${(0.55 * progress(t, 0, 20, ENTER)).toFixed(3)}) 0%, rgba(255,255,255,0) 70%)`}} />
			<Label text="AI Media Mastery" y={-150} rot={0} size={78} weight={700} color="#FFFFFF" o={progress(t, 2, 8, ENTER)} />
			{DOCK.map((d, i) => {
				const p = progress(t, -4 + i * 2, 10, ENTER);
				const x = (i - 3.5) * 124;
				return (
					<div key={i} style={{position: 'absolute', left: CX + x - 50, top: CY + 10 + 40 * (1 - eOut((t + 4 - i * 2) / 12)), width: 100, height: 100, borderRadius: 26, background: '#1D2440', opacity: p, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 26px rgba(0,0,0,0.18)'}}>
						<div style={{width: 40, height: 40, borderRadius: d.k === 'dot' ? '50%' : 10, background: d.c, transform: `rotate(${d.k === 'sq' ? -10 : 0}deg)`}} />
					</div>
				);
			})}
			<Label text="Nhắn tụi mình" y={210} rot={0} size={40} weight={500} color="#FFFFFF" o={progress(t, 24, 8, ENTER)} />
		</AbsoluteFill>
	);
};

export const KhoiMau43: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: C.cream, overflow: 'hidden'}}>
			{f < S.s2 && <Scene1 f={f} />}
			{f >= S.s2 && f < S.s3 && <Scene2 f={f} />}
			{f >= S.s3 && f < S.s4 && <Scene3 f={f} />}
			{f >= S.s4 && f < S.s5 && <Scene4 f={f} />}
			{f >= S.s5 && f < S.s5b && <Scene5 f={f} />}
			{f >= S.s5b && f < S.s6 && <Scene5b f={f} />}
			{f >= S.s6 && f < S.s7 && <Scene6 f={f} />}
			{f >= S.s7 && f < S.s8 && <Scene7 f={f} />}
			{f >= S.s8 && f < S.s9 && <Scene8 f={f} />}
			{f >= S.s9 && f < S.s10 && <Scene9 f={f} />}
			{f >= S.s10 && <Scene10 f={f} />}
		</AbsoluteFill>
	);
};
