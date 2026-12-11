import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ENTER, GLIDE, IN_OUT, LAND, STAMP} from '../motion/easing';
import {progress, run, seed} from '../motion/motion';
import {SANS} from '../motion/theme';

// "GOM · Quỹ chuyến đi" — làm theo khuôn ref "Quỹ Bạn trọ nam" (MagentX MEDIA, 16:9, 10s, 60fps, 3 cảnh).
// Đổi phối màu (kem · san hô · teal · vàng nắng) và nội dung (app hư cấu "gom" — quỹ du lịch chung). Không dùng thương hiệu/ảnh thật.
// Nâng cấp chuyển cảnh theo DẠNG 2 (cắt khớp chuyển động):
//   cắt 1: thẻ icon bay lên khỏi điện thoại, phình tăng tốc → cảnh 2 mở bằng chính khối đó phình tiếp thành panel san hô (khớp tốc độ)
//   cắt 2: cả cảnh 2 trượt trái tăng tốc → cảnh 3 trượt vào cùng hướng, chậm dần (dB = dA·M/N)

const FPS = 60;
export const GQ_W = 1920;
export const GQ_H = 1080;
export const GQ_FPS = FPS;
export const GQ_FRAMES = 600;
const CUT1 = 135; // 2.25s
const CUT2 = 360; // 6.0s

const C = {
	cream: '#FFF4EC',
	cream2: '#FFE7D9',
	coral: '#FF6B4A',
	coralD: '#E9502F',
	coralL: '#FFB39E',
	coralXL: '#FFD6C8',
	teal: '#0F3D3E',
	teal2: '#1E6B66',
	tealL: '#CFE8E3',
	sun: '#FFC93C',
	green: '#1E8C5A',
	grey: '#EDE7E3',
	grey2: '#D9D1CC',
};

const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const eIn = (t: number) => clamp01(t) ** 3; // ra cảnh: tăng tốc vào cú cắt
const eOut = (t: number) => 1 - (1 - clamp01(t)) ** 3; // vào cảnh: nhận đà rồi chậm dần
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const vnd = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ';

/* ── hình vẽ dùng chung ────────────────────────────────────────────────── */
const Suitcase: React.FC<{size: number; color?: string; handle?: string}> = ({size, color = C.coral, handle = C.teal}) => (
	<svg width={size} height={size} viewBox="0 0 48 48">
		<rect x={17} y={6} width={14} height={9} rx={4} fill="none" stroke={handle} strokeWidth={3.2} />
		<rect x={6} y={13} width={36} height={28} rx={8} fill={color} />
		<rect x={15} y={13} width={4} height={28} fill={handle} opacity={0.85} />
		<rect x={29} y={13} width={4} height={28} fill={handle} opacity={0.85} />
		<circle cx={14} cy={44} r={2.6} fill={handle} />
		<circle cx={34} cy={44} r={2.6} fill={handle} />
	</svg>
);

const Beach: React.FC<{w: number; h: number; f: number; r?: number}> = ({w, h, f, r = 0}) => {
	const sh = Math.sin((f / FPS) * 1.4) * 4;
	return (
		<svg width={w} height={h} viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" style={{display: 'block', borderRadius: r}}>
			<defs>
				<linearGradient id="gq-sky" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#FFB98F" />
					<stop offset="0.55" stopColor="#FFD9A8" />
					<stop offset="1" stopColor="#FFE9C9" />
				</linearGradient>
				<linearGradient id="gq-sea" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#2A9D97" />
					<stop offset="1" stopColor="#0F5E63" />
				</linearGradient>
			</defs>
			<rect width={400} height={260} fill="url(#gq-sky)" />
			<circle cx={290} cy={112} r={44} fill={C.sun} />
			<circle cx={290} cy={112} r={60} fill={C.sun} opacity={0.25} />
			<path d="M0 150 C 80 140, 140 160, 220 150 S 340 140, 400 152 L 400 260 L 0 260 Z" fill="url(#gq-sea)" />
			{[178, 204, 232].map((y, i) => (
				<path
					key={y}
					d={`M ${-20 + sh * (i % 2 ? -1 : 1)} ${y} q 25 -8 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0`}
					fill="none"
					stroke={C.cream}
					strokeWidth={3}
					strokeLinecap="round"
					opacity={0.55 - i * 0.12}
				/>
			))}
			<path d="M 30 170 Q 95 120 170 168 Z" fill={C.teal} />
			<path d="M 92 150 Q 98 110 108 86" fill="none" stroke={C.teal} strokeWidth={5} strokeLinecap="round" />
			{[-60, -20, 20, 60, 100].map((a) => (
				<path key={a} d="M 108 86 q 20 -6 34 8" fill="none" stroke={C.teal} strokeWidth={6} strokeLinecap="round" transform={`rotate(${a} 108 86)`} />
			))}
		</svg>
	);
};

const AVA = [
	{n: 'M', c: '#FF8A65'},
	{n: 'L', c: '#2A9D97'},
	{n: 'T', c: '#FFB300'},
	{n: 'H', c: '#7E6BC9'},
];
const Avatar: React.FC<{i: number; size: number; ring?: string}> = ({i, size, ring = '#fff'}) => (
	<div
		style={{
			width: size,
			height: size,
			borderRadius: size,
			background: `radial-gradient(circle at 35% 30%, #ffffff55 0%, ${AVA[i].c} 55%)`,
			border: `${Math.max(2, size * 0.07)}px solid ${ring}`,
			color: '#fff',
			fontFamily: SANS,
			fontWeight: 800,
			fontSize: size * 0.42,
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			boxSizing: 'border-box',
		}}
	>
		{AVA[i].n}
	</div>
);

/** Viền sọc chéo (DNA ref) */
const Stripes: React.FC<{x: number; y: number; w: number; h: number; color: string; bg: string; shift?: number}> = ({x, y, w, h, color, bg, shift = 0}) => (
	<div
		style={{
			position: 'absolute',
			left: x,
			top: y,
			width: w,
			height: h,
			background: `repeating-linear-gradient(135deg, ${color} 0 10px, ${bg} 10px 22px)`,
			backgroundPosition: `${shift}px 0`,
		}}
	/>
);
/** Hạt pixel tan ở mép (DNA ref) */
const Pixels: React.FC<{x: number; y: number; w: number; h: number; color: string; n?: number; salt?: number; f: number}> = ({x, y, w, h, color, n = 26, salt = 1, f}) => (
	<>
		{Array.from({length: n}, (_, i) => {
			const s = 8 + Math.floor(seed(i, salt) * 3) * 6;
			const px = x + seed(i, salt + 1) * w;
			const py = y + seed(i, salt + 2) * h;
			const tw = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin((f / FPS) * (1.2 + seed(i, salt + 3)) + i));
			return <div key={i} style={{position: 'absolute', left: Math.round(px / 6) * 6, top: Math.round(py / 6) * 6, width: s, height: s, background: color, opacity: tw}} />;
		})}
	</>
);

/** Chữ có nền highlight quét (DNA ref) */
const Hi: React.FC<{text: string; p: number; size: number}> = ({text, p, size}) => (
	<span style={{position: 'relative', display: 'inline-block', padding: `0 ${size * 0.14}px`, margin: `0 ${size * 0.04}px`}}>
		<span
			style={{
				position: 'absolute',
				left: 0,
				top: size * 0.08,
				bottom: size * 0.02,
				width: `${p * 100}%`,
				background: C.teal,
				borderRadius: size * 0.14,
			}}
		/>
		<span style={{position: 'relative', color: p > 0.35 ? C.cream : C.teal}}>{text}</span>
	</span>
);

/* ── CẢNH 1: điện thoại nghiêng 3D, icon "Gom chuyến đi" bật lên ───────── */
const PH_W = 390;
const PH_H = 844;
const TILE = {col: 0, row: 1, size: 60};
const tileLocal = () => {
	const x = 30 + TILE.col * 86 + TILE.size / 2;
	const y = 286 + TILE.row * 96 + TILE.size / 2;
	return {u: x - PH_W / 2, v: y - PH_H / 2};
};
const P = 1800; // perspective (px)
const s1Cam = (f: number) => ({
	a: run(f, 0, CUT1, GLIDE, 36, 24), // rotateX (độ)
	b: run(f, 0, CUT1, GLIDE, -9, -3), // rotateZ
	sc: run(f, 0, CUT1, LAND, 1.9, 2.22) * (1 + 0.16 * eIn((f - (CUT1 - 22)) / 22)),
	ty: run(f, 0, CUT1, LAND, 300, 250),
});
/** Chiếu 1 điểm trên mặt điện thoại (u,v quanh tâm, nhô lên lift) ra màn hình — khớp đúng transform CSS của Phone3D */
const project = (f: number, u: number, v: number, lift = 0) => {
	const c = s1Cam(f);
	const a = (c.a * Math.PI) / 180;
	const b = (c.b * Math.PI) / 180;
	const x1 = u * Math.cos(b) - v * Math.sin(b);
	const y1 = u * Math.sin(b) + v * Math.cos(b);
	const y2 = y1 * Math.cos(a) - lift * Math.sin(a);
	const z2 = y1 * Math.sin(a) + lift * Math.cos(a);
	const x3 = c.sc * x1;
	const y3 = c.sc * y2 + c.ty;
	const k = P / (P - z2);
	return {x: GQ_W / 2 + x3 * k, y: GQ_H / 2 + y3 * k, k: k * c.sc};
};

const HomeScreen: React.FC<{tileOn: boolean}> = ({tileOn}) => (
	<div style={{position: 'absolute', inset: 0, borderRadius: 52, overflow: 'hidden', background: '#FBF9F7'}}>
		<div style={{position: 'absolute', left: 0, top: 0, width: PH_W, height: 190, background: `linear-gradient(160deg, ${C.teal2} 0%, ${C.teal} 100%)`}} />
		<div style={{position: 'absolute', left: 22, top: 56, width: 260, height: 34, borderRadius: 17, background: 'rgba(255,255,255,0.9)'}} />
		<div style={{position: 'absolute', left: 296, top: 56, width: 34, height: 34, borderRadius: 17, background: C.sun}} />
		<div style={{position: 'absolute', left: 338, top: 56, width: 34, height: 34, borderRadius: 17, background: C.coral}} />
		{[0, 1, 2, 3].map((i) => (
			<div key={i} style={{position: 'absolute', left: 30 + i * 86, top: 112, width: 52, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.18)', border: '2px solid rgba(255,255,255,0.6)'}} />
		))}
		<div style={{position: 'absolute', left: 16, top: 178, width: PH_W - 32, height: 64, borderRadius: 18, background: '#fff', boxShadow: '0 6px 16px rgba(15,61,62,0.08)'}}>
			{[0, 1, 2].map((i) => (
				<div key={i} style={{position: 'absolute', left: 22 + i * 120, top: 24, width: 84, height: 14, borderRadius: 7, background: C.grey2}} />
			))}
		</div>
		{Array.from({length: 16}, (_, i) => {
			const col = i % 4;
			const row = Math.floor(i / 4);
			const isGom = col === TILE.col && row === TILE.row;
			const x = 30 + col * 86;
			const y = 286 + row * 96;
			return (
				<React.Fragment key={i}>
					<div
						style={{
							position: 'absolute',
							left: x,
							top: y,
							width: TILE.size,
							height: TILE.size,
							borderRadius: 16,
							background: isGom ? (tileOn ? '#FFE3DA' : '#F3EEEA') : C.grey,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
						}}
					>
						{isGom && tileOn && <Suitcase size={40} />}
					</div>
					<div style={{position: 'absolute', left: x + 6, top: y + 68, width: 48, height: 9, borderRadius: 5, background: isGom ? C.coralL : C.grey2}} />
				</React.Fragment>
			);
		})}
		<div style={{position: 'absolute', left: 16, top: 690, width: 250, height: 18, borderRadius: 9, background: C.grey}} />
		<div style={{position: 'absolute', left: 0, bottom: 0, width: PH_W, height: 84, background: '#fff', borderTop: `1px solid ${C.grey}`}}>
			{[0, 1, 2, 3, 4].map((i) => (
				<div key={i} style={{position: 'absolute', left: 30 + i * 72, top: 20, width: 30, height: 30, borderRadius: i === 2 ? 15 : 9, background: i === 2 ? C.coral : C.grey2}} />
			))}
		</div>
	</div>
);

const Scene1: React.FC<{f: number}> = ({f}) => {
	const cam = s1Cam(f);
	const t = tileLocal();
	const LIFT_AT = 40;
	const lift = eOut((f - LIFT_AT) / 26); // bật lên khỏi màn hình
	const p0 = project(f, t.u, t.v, 0);
	const p1 = project(f, t.u, t.v, 70 * lift);
	// thẻ nổi: lúc đầu đúng cỡ ô trên màn hình, bật lên thành thẻ trắng viền san hô hướng về camera
	const w1 = 230;
	const sizeLift = lerp(TILE.size * p0.k, w1, lift);
	const cx1 = lerp(p0.x, p1.x - 60, lift);
	const cy1 = lerp(p0.y, p1.y - 70, lift);
	// ra cảnh: tăng tốc phình về đúng hình chữ nhật bàn giao (HANDOFF) ở frame cắt
	const ex = eIn((f - (CUT1 - EXIT_N)) / EXIT_N);
	const w = lerp(sizeLift, HANDOFF.w, ex);
	const h = lerp(sizeLift, HANDOFF.h, ex);
	const cx = lerp(cx1, HANDOFF.x, ex);
	const cy = lerp(cy1, HANDOFF.y, ex);
	const fill = clamp01(ex * 1.6);
	const showCard = f >= LIFT_AT;
	const zoomBlur = 6 * ex;
	return (
		<AbsoluteFill style={{background: `radial-gradient(ellipse 85% 75% at 50% 35%, ${C.coralXL} 0%, ${C.coralL} 55%, ${C.coral} 130%)`, overflow: 'hidden'}}>
			<div style={{position: 'absolute', inset: 0, perspective: P, perspectiveOrigin: '50% 50%', filter: zoomBlur > 0.2 ? `blur(${zoomBlur.toFixed(2)}px)` : undefined}}>
				<div
					style={{
						position: 'absolute',
						left: GQ_W / 2,
						top: GQ_H / 2,
						width: PH_W,
						height: PH_H,
						transform: `translate(-50%, -50%) translateY(${cam.ty}px) scale(${cam.sc.toFixed(4)}) rotateX(${cam.a.toFixed(3)}deg) rotateZ(${cam.b.toFixed(3)}deg)`,
						transformStyle: 'preserve-3d',
					}}
				>
					<div style={{position: 'absolute', inset: -9, borderRadius: 60, background: '#fff', boxShadow: '0 60px 120px rgba(150,40,20,0.28)', border: `2px solid ${C.grey}`}} />
					<HomeScreen tileOn={!showCard} />
				</div>
			</div>
			{showCard && (
				<div
					style={{
						position: 'absolute',
						left: cx - w / 2,
						top: cy - h / 2,
						width: w,
						height: h,
						borderRadius: lerp(46, HANDOFF.r, ex),
						background: fill > 0 ? `color-mix(in oklch, #FFFFFF ${(100 - 100 * fill).toFixed(1)}%, ${C.coral})` : '#fff',
						border: `${lerp(6, 0, fill).toFixed(2)}px solid ${C.coral}`,
						boxShadow: `0 ${18 + 30 * lift}px ${40 + 40 * lift}px rgba(150,40,20,${(0.3 * lift).toFixed(3)})`,
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						justifyContent: 'center',
						boxSizing: 'border-box',
						transform: `rotate(${lerp(-4, 0, lift).toFixed(2)}deg)`,
					}}
				>
					<div style={{opacity: 1 - clamp01(ex * 2.2), display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${(sizeLift / w1).toFixed(4)})`}}>
						<Suitcase size={112} />
						<div style={{fontFamily: SANS, fontWeight: 800, fontSize: 28, color: C.teal, marginTop: 6, whiteSpace: 'pre'}}>Gom chuyến đi</div>
					</div>
				</div>
			)}
		</AbsoluteFill>
	);
};

/* ── bàn giao cắt 1: khớp tốc độ ───────────────────────────────────────── */
const PANEL = {x: 70, y: 70, w: 1560, h: 900, r: 40};
const EXIT_N = 22;
const ENTRY_M = 26;
// thẻ cảnh 1 (230×230 quanh ~ (850, 560)) → panel; điểm cắt chọn sao cho tốc độ 2 bên bằng nhau: X0 = (M·x1 + N·xP)/(M+N)
const W1 = 230;
const HANDOFF = (() => {
	const mix = (a: number, b: number) => (ENTRY_M * a + EXIT_N * b) / (ENTRY_M + EXIT_N);
	const pcx = PANEL.x + PANEL.w / 2;
	const pcy = PANEL.y + PANEL.h / 2;
	return {w: mix(W1, PANEL.w), h: mix(W1, PANEL.h), x: mix(860, pcx), y: mix(560, pcy), r: mix(46, PANEL.r)};
})();

/* ── CẢNH 2: panel san hô + điện thoại + thẻ thông báo bật ra ─────────── */
const PHONE2 = {x: 1190, y: 64, w: 390, sc: 1.02};
const FundScreen: React.FC<{f: number; balance: number}> = ({f, balance}) => (
	<div style={{position: 'absolute', inset: 0, borderRadius: 52, overflow: 'hidden', background: '#FBF9F7'}}>
		<Beach w={PH_W} h={250} f={f} />
		<div style={{position: 'absolute', left: 18, top: 50, padding: '6px 14px', borderRadius: 14, background: 'rgba(15,61,62,0.55)', color: '#fff', fontFamily: SANS, fontWeight: 700, fontSize: 15}}>Phú Quốc · 4N3Đ</div>
		<div style={{position: 'absolute', left: 0, top: 236, width: PH_W, height: 160, borderRadius: '24px 24px 0 0', background: '#fff'}}>
			<div style={{position: 'absolute', left: 0, width: PH_W, top: 22, textAlign: 'center', fontFamily: SANS, fontSize: 14, color: '#8A817C'}}>Số dư quỹ</div>
			<div style={{position: 'absolute', left: 0, width: PH_W, top: 42, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 30, color: C.teal}}>{vnd(balance)}</div>
			{['Góp thêm', 'Chuyển', 'Chi tiêu'].map((t, i) => (
				<div key={t} style={{position: 'absolute', left: 30 + i * 116, top: 96, width: 100, height: 34, borderRadius: 17, background: i === 0 ? C.coral : '#FFE9E1', color: i === 0 ? '#fff' : C.coralD, fontFamily: SANS, fontWeight: 700, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
					{t}
				</div>
			))}
		</div>
		{[0, 1, 2, 3].map((i) => (
			<div key={i} style={{position: 'absolute', left: 20, top: 420 + i * 78, width: PH_W - 40, height: 62, borderRadius: 16, background: C.grey, opacity: 0.6}} />
		))}
		<div style={{position: 'absolute', left: 0, bottom: 0, width: PH_W, height: 78, background: '#fff', borderTop: `1px solid ${C.grey}`}}>
			{[0, 1, 2, 3].map((i) => (
				<div key={i} style={{position: 'absolute', left: 44 + i * 88, top: 18, width: 26, height: 26, borderRadius: 8, background: i === 0 ? C.coral : C.grey2}} />
			))}
		</div>
	</div>
);

const CONTRIB = [
	{who: 1, name: 'Lan', amt: 1000000, at: 104},
	{who: 2, name: 'Tú', amt: 1500000, at: 126},
	{who: 3, name: 'Hà', amt: 1000000, at: 148},
];
const GOAL = 12000000;
const BASE = 3000000;

const NotiCard: React.FC<{x: number; y: number; w: number; p: number; children: React.ReactNode}> = ({x, y, w, p, children}) => (
	<div
		style={{
			position: 'absolute',
			left: x + 90 * (1 - p),
			top: y,
			width: w,
			opacity: clamp01(p * 2.2),
			transform: `scale(${(0.88 + 0.12 * p).toFixed(4)})`,
			transformOrigin: '100% 50%',
			background: '#fff',
			borderRadius: 22,
			boxShadow: '0 18px 40px rgba(120,40,20,0.20)',
			padding: '18px 22px',
			boxSizing: 'border-box',
		}}
	>
		{children}
	</div>
);

const Scene2Content: React.FC<{f: number}> = ({f}) => {
	const r = f - CUT1;
	const pIn = eOut(r / ENTRY_M);
	const pw = lerp(HANDOFF.w, PANEL.w, pIn);
	const ph = lerp(HANDOFF.h, PANEL.h, pIn);
	const pcx = lerp(HANDOFF.x, PANEL.x + PANEL.w / 2, pIn);
	const pcy = lerp(HANDOFF.y, PANEL.y + PANEL.h / 2, pIn);
	const phoneUp = eOut((r - 12) / 30);
	const word = (at: number) => ({opacity: progress(r, at, 8, ENTER), transform: `translateY(${run(r, at, 14, LAND, 22, 0).toFixed(2)}px)`});
	const goalP = progress(r, 70, 16, LAND);
	// tiến độ 25% → +12% mỗi người góp
	const pctAnim = CONTRIB.reduce((v, c) => v + 0.12 * progress(r, c.at + 4, 18, IN_OUT), 0.25);
	const balance = BASE + CONTRIB.reduce((s, c) => s + c.amt * progress(r, c.at + 4, 18, IN_OUT), 0);
	const HS = 68;
	return (
		<>
			<div style={{position: 'absolute', left: pcx - pw / 2, top: pcy - ph / 2, width: pw, height: ph, borderRadius: lerp(HANDOFF.r, PANEL.r, pIn), background: C.coral, overflow: 'hidden'}}>
				<div style={{position: 'absolute', right: -120, top: -140, width: 520, height: 520, borderRadius: 520, background: 'rgba(255,255,255,0.10)'}} />
			</div>
			{/* tiêu đề */}
			<div style={{position: 'absolute', left: 150, top: 330, fontFamily: SANS, fontWeight: 800, fontSize: HS, lineHeight: 1.22, letterSpacing: '-0.02em', color: C.teal, whiteSpace: 'pre'}}>
				<div>
					<span style={{display: 'inline-block', ...word(20)}}>Rủ cả hội</span>{' '}
					<span style={{display: 'inline-block', ...word(26)}}>
						<Hi text="góp quỹ" p={progress(r, 30, 14, GLIDE)} size={HS} />
					</span>
				</div>
				<div style={word(44)}>Mỗi người một ít,</div>
				<div style={word(52)}>chuyến đi xa thành gần</div>
			</div>
			{/* huy hiệu */}
			<div style={{position: 'absolute', left: 104, top: 862, width: 176, height: 78, borderRadius: 20, background: '#fff', display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px', boxSizing: 'border-box', boxShadow: '0 10px 24px rgba(120,40,20,0.18)', transform: `scale(${run(r, 30, 14, STAMP, 0.6, 1).toFixed(4)})`, opacity: progress(r, 30, 6, ENTER)}}>
				<Suitcase size={46} />
				<span style={{fontFamily: SANS, fontWeight: 800, fontSize: 28, color: C.teal}}>Gom</span>
			</div>
			{/* điện thoại */}
			<div
				style={{
					position: 'absolute',
					left: PHONE2.x,
					top: PHONE2.y + 420 * (1 - phoneUp),
					width: PH_W,
					height: PH_H,
					transform: `scale(${PHONE2.sc})`,
					transformOrigin: '0 0',
					opacity: clamp01(phoneUp * 3),
				}}
			>
				<div style={{position: 'absolute', inset: -9, borderRadius: 60, background: '#fff', boxShadow: '0 40px 90px rgba(120,40,20,0.30)'}} />
				<FundScreen f={f} balance={balance} />
			</div>
			{/* thẻ mục tiêu bật ra khỏi điện thoại */}
			<NotiCard x={1010} y={470} w={480} p={goalP}>
				<div style={{display: 'flex', alignItems: 'center', gap: 14}}>
					<div style={{width: 52, height: 52, borderRadius: 14, background: '#FFE3DA', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
						<Suitcase size={36} />
					</div>
					<div style={{flex: 1}}>
						<div style={{fontFamily: SANS, fontWeight: 800, fontSize: 21, color: C.teal}}>Vé + phòng Phú Quốc</div>
						<div style={{fontFamily: SANS, fontSize: 15, color: '#8A817C'}}>Mục tiêu {vnd(GOAL)}</div>
					</div>
					<div style={{fontFamily: SANS, fontWeight: 800, fontSize: 20, color: C.coralD}}>{Math.round(pctAnim * 100)}%</div>
				</div>
				<div style={{position: 'relative', height: 12, borderRadius: 6, background: '#F1E9E4', marginTop: 14}}>
					<div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${pctAnim * 100}%`, borderRadius: 6, background: `linear-gradient(90deg in oklch, ${C.coral}, ${C.sun})`}} />
					<div style={{position: 'absolute', left: `calc(${pctAnim * 100}% - 13px)`, top: -7, width: 26, height: 26, borderRadius: 13, background: C.sun, border: '3px solid #fff', boxShadow: '0 3px 8px rgba(0,0,0,0.15)'}} />
				</div>
			</NotiCard>
			{CONTRIB.map((c, i) => (
				<NotiCard key={c.name} x={1060} y={636 + i * 92} w={430} p={progress(r, c.at, 16, LAND)}>
					<div style={{display: 'flex', alignItems: 'center', gap: 14}}>
						<Avatar i={c.who} size={46} ring="#FFF4EC" />
						<div style={{flex: 1, fontFamily: SANS, fontWeight: 700, fontSize: 21, color: C.teal}}>{c.name}</div>
						<div style={{fontFamily: SANS, fontWeight: 800, fontSize: 22, color: C.green}}>+{vnd(c.amt)}</div>
					</div>
				</NotiCard>
			))}
		</>
	);
};

/* ── cắt 2: trượt trái, khớp tốc độ ────────────────────────────────────── */
const SLIDE_N = 24;
const SLIDE_M = 30;
const SLIDE_A = 540;
const SLIDE_B = (SLIDE_A * SLIDE_M) / SLIDE_N; // dB = dA·M/N

const Scene2: React.FC<{f: number}> = ({f}) => {
	const ex = eIn((f - (CUT2 - SLIDE_N)) / SLIDE_N);
	const dx = -SLIDE_A * ex;
	const blur = f >= CUT2 - 4 ? 4 : 0;
	return (
		<AbsoluteFill style={{background: C.cream, overflow: 'hidden'}}>
			<Stripes x={1660} y={0} w={260} h={GQ_H} color={C.coralXL} bg={C.cream} shift={dx * 0.4} />
			<Stripes x={0} y={990} w={GQ_W} h={90} color={C.coralXL} bg={C.cream} shift={dx * 0.4} />
			<div style={{position: 'absolute', inset: 0, transform: `translateX(${dx.toFixed(2)}px)`, filter: blur ? `blur(${blur}px)` : undefined}}>
				<Pixels x={1610} y={60} w={110} h={900} color={C.coralL} f={f} salt={5} />
				<Scene2Content f={f} />
			</div>
		</AbsoluteFill>
	);
};

/* ── CẢNH 3: vé máy bay chứa tranh biển + số dư nhảy bậc ───────────────── */
const STEPS = [
	{at: 120, add: 1500000, who: 0, name: 'Minh'},
	{at: 152, add: 2000000, who: 1, name: 'Lan'},
	{at: 184, add: 2500000, who: 3, name: 'Hà'},
];
const START3 = 3500000;

const Scene3: React.FC<{f: number}> = ({f}) => {
	const r = f - CUT2;
	const dx = SLIDE_B * (1 - eOut(r / SLIDE_M));
	const blur = r < 4 ? 4 : 0;
	const word = (at: number) => ({display: 'inline-block', opacity: progress(r, at, 8, ENTER), transform: `translateY(${run(r, at, 14, LAND, 24, 0).toFixed(2)}px)`});
	const HS = 84;
	let bal = START3;
	STEPS.forEach((s) => {
		bal += s.add * progress(r, s.at, 20, IN_OUT);
	});
	const prog = (bal - 0) / GOAL;
	const floatY = Math.sin((f / FPS) * 1.1) * 6;
	// cảnh sau phải có vật ngay frame cắt (luật DẠNG 2): vé đã hiện, đang trượt vào; chữ dòng 1 hiện sớm
	const cardIn = 0.55 + 0.45 * progress(r, 0, 26, LAND);
	return (
		<AbsoluteFill style={{background: `linear-gradient(160deg, #FFF8F3 0%, ${C.cream2} 100%)`, overflow: 'hidden'}}>
			<Stripes x={1850} y={0} w={70} h={GQ_H} color={C.coralXL} bg="#FFF8F3" />
			<div style={{position: 'absolute', inset: 0, transform: `translateX(${dx.toFixed(2)}px)`, filter: blur ? `blur(${blur}px)` : undefined}}>
				<Pixels x={1770} y={40} w={90} h={1000} color={C.coralXL} f={f} salt={9} n={22} />
				{/* logo trên */}
				<div style={{position: 'absolute', left: 110, top: 96, display: 'flex', alignItems: 'center', gap: 12, padding: '10px 18px', borderRadius: 18, background: '#fff', boxShadow: '0 8px 20px rgba(120,40,20,0.10)', opacity: 1}}>
					<Suitcase size={40} />
					<span style={{fontFamily: SANS, fontWeight: 800, fontSize: 26, color: C.teal}}>Gom</span>
				</div>
				{/* tiêu đề gõ theo từ */}
				<div style={{position: 'absolute', left: 110, top: 330, fontFamily: SANS, fontWeight: 800, fontSize: HS, lineHeight: 1.2, letterSpacing: '-0.02em', color: C.teal, whiteSpace: 'pre'}}>
					<div>
						{['Đi', 'chung', 'một', 'chuyến'].map((w, i) => (
							<span key={w} style={word(-12 + i * 5)}>
								{w + (i < 3 ? ' ' : '')}
							</span>
						))}
					</div>
					<div>
						<span style={word(36)}>
							<Hi text="Gom quỹ" p={progress(r, 40, 16, GLIDE)} size={HS} />
						</span>{' '}
						<span style={word(46)}>khỏi lo</span>
					</div>
					<div>
						<span style={word(54)}>tiền nong!</span>
					</div>
				</div>
				{/* chữ thương hiệu dưới */}
				<div style={{position: 'absolute', left: 110, top: 880, fontFamily: SANS, fontWeight: 900, fontSize: 92, letterSpacing: '-0.05em', color: C.teal, lineHeight: 1, opacity: progress(r, 64, 12, ENTER)}}>
					gom<span style={{color: C.coral}}>.</span>
				</div>
				{/* vé */}
				<div
					style={{
						position: 'absolute',
						left: 1060,
						top: 80 + floatY + 60 * (1 - cardIn),
						width: 700,
						height: 920,
						opacity: clamp01(cardIn * 2),
						filter: 'drop-shadow(0 34px 60px rgba(120,40,20,0.22))',
					}}
				>
					<div
						style={{
							position: 'absolute',
							inset: 0,
							borderRadius: 40,
							background: '#fff',
							WebkitMaskImage: 'radial-gradient(circle 30px at 0 640px, transparent 99%, #000 100%), radial-gradient(circle 30px at 700px 640px, transparent 99%, #000 100%)',
							WebkitMaskComposite: 'source-in',
							maskImage: 'radial-gradient(circle 30px at 0 640px, transparent 99%, #000 100%), radial-gradient(circle 30px at 700px 640px, transparent 99%, #000 100%)',
							maskComposite: 'intersect',
						}}
					/>
					<div style={{position: 'absolute', left: 30, top: 30, width: 640, height: 470, borderRadius: 28, overflow: 'hidden', transform: `scale(${(1.06 - 0.06 * cardIn).toFixed(4)})`}}>
						<Beach w={640} h={470} f={f} />
					</div>
					<div style={{position: 'absolute', left: 56, top: 58, padding: '8px 18px', borderRadius: 16, background: 'rgba(15,61,62,0.6)', color: '#fff', fontFamily: SANS, fontWeight: 700, fontSize: 22}}>Phú Quốc · 4N3Đ</div>
					<div style={{position: 'absolute', left: 54, top: 430, display: 'flex'}}>
						{[0, 1, 2, 3].map((i) => (
							<div key={i} style={{marginLeft: i ? -16 : 0, transform: `scale(${run(r, 30 + i * 4, 12, STAMP, 0.4, 1).toFixed(4)})`, opacity: progress(r, 30 + i * 4, 6, ENTER)}}>
								<Avatar i={i} size={68} />
							</div>
						))}
					</div>
					{/* đường xé vé */}
					<div style={{position: 'absolute', left: 50, right: 50, top: 639, borderTop: `3px dashed ${C.grey2}`}} />
					<div style={{position: 'absolute', left: 0, width: 700, top: 530, textAlign: 'center', fontFamily: SANS, fontSize: 24, color: '#8A817C'}}>Số dư quỹ</div>
					<div style={{position: 'absolute', left: 0, width: 700, top: 560, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 60, letterSpacing: '-0.02em', color: C.teal}}>{vnd(bal)}</div>
					{/* tiến độ tới mục tiêu */}
					<div style={{position: 'absolute', left: 80, right: 80, top: 690, height: 14, borderRadius: 7, background: '#F1E9E4'}}>
						<div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${Math.min(1, prog) * 100}%`, borderRadius: 7, background: `linear-gradient(90deg in oklch, ${C.coral}, ${C.sun})`}} />
					</div>
					<div style={{position: 'absolute', left: 80, right: 80, top: 714, display: 'flex', justifyContent: 'space-between', fontFamily: SANS, fontSize: 19, color: '#8A817C'}}>
						<span>{Math.round(prog * 100)}% mục tiêu</span>
						<span>{vnd(GOAL)}</span>
					</div>
					{['Góp thêm', 'Chi tiêu'].map((t, i) => (
						<div key={t} style={{position: 'absolute', left: 80 + i * 280, top: 790, width: 260, height: 70, borderRadius: 35, background: i === 0 ? C.coral : '#FFE9E1', color: i === 0 ? '#fff' : C.coralD, fontFamily: SANS, fontWeight: 800, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
							{t}
						</div>
					))}
				</div>
				{/* mỗi lần góp: chip người góp + đồng xu bật lên */}
				{STEPS.map((s, i) => {
					const pop = progress(r, s.at - 4, 12, LAND);
					const out = 1 - progress(r, s.at + 26, 10, ENTER);
					if (r < s.at - 6 || r > s.at + 40) return null;
					return (
						<React.Fragment key={i}>
							<div style={{position: 'absolute', left: 1500, top: 568 - 40 * pop, opacity: pop * out, transform: `scale(${run(r, s.at - 4, 12, STAMP, 0.5, 1).toFixed(4)})`}}>
								<div style={{width: 64, height: 64, borderRadius: 32, background: `radial-gradient(circle at 35% 30%, #FFE79A 0%, ${C.sun} 55%, #E5A400 100%)`, border: '4px solid #FFF3C4', boxShadow: '0 8px 18px rgba(200,140,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 30, color: '#9A6B00'}}>đ</div>
							</div>
							<div style={{position: 'absolute', left: 940, top: 600 - 30 * pop, opacity: pop * out, display: 'flex', alignItems: 'center', gap: 12, padding: '10px 20px 10px 10px', borderRadius: 40, background: '#fff', boxShadow: '0 12px 28px rgba(120,40,20,0.18)'}}>
								<Avatar i={s.who} size={48} ring="#FFF4EC" />
								<span style={{fontFamily: SANS, fontWeight: 800, fontSize: 24, color: C.green, whiteSpace: 'pre'}}>
									{s.name} +{vnd(s.add)}
								</span>
							</div>
						</React.Fragment>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

export const GomQuy169: React.FC = () => {
	const f = useCurrentFrame();
	if (f < CUT1) return <Scene1 f={f} />;
	if (f < CUT2) return <Scene2 f={f} />;
	return <Scene3 f={f} />;
};
