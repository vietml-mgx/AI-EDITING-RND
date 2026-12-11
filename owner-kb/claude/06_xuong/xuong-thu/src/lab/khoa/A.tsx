// Cảnh 1–7: thẻ chồng · playlist · nút neon · bài đăng · điện thoại trên bàn gỗ · đồng hồ · ghi chú
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {LAND, IN_OUT, EXIT} from '../../motion/easing';
import {IN_OUT_80, POP_OVER_8} from '../../motion/motion2';
import {BrandXSvg} from '../../motion/BrandXSvg';
import {ANTON, Cam, Caret, FONT, Grain, IN3, MINT, MONO, P, SERIF, Vig, W, H, abs, flo, mix, rnd, typed} from './kit';

/* ───────────────────────── S1 · chồng thẻ cam trên nền teal tối ───────────────────────── */
const Bars: React.FC<{n: number; c: string; w?: number}> = ({n, c, w = 100}) => (
	<>
		{Array.from({length: n}).map((_, i) => (
			<div key={i} style={{height: 7, marginBottom: 9, width: `${w - rnd(i, 3) * 45}%`, background: c, borderRadius: 2}} />
		))}
	</>
);
const Card: React.FC<{x: number; y: number; w: number; h: number; z: number; r?: number; bg: string; children?: React.ReactNode; blur?: number}> = ({x, y, w, h, z, r = 0, bg, children, blur = 0}) => (
	<div
		style={{
			...abs(540 + x - w / 2, 960 + y - h / 2, w, h),
			transform: `translateZ(${z}px) rotate(${r}deg)`,
			background: bg,
			boxShadow: '0 40px 90px rgba(0,0,0,.55)',
			filter: blur ? `blur(${blur}px)` : undefined,
			overflow: 'hidden',
		}}
	>
		{children}
	</div>
);
export const S1: React.FC = () => {
	const f = useCurrentFrame();
	const t = P(f, 26, 48, IN_OUT_80);
	const e = P(f, 59, 74, IN3);
	const s = mix(0.58, 1, P(f, 0, 24)) + 0.0022 * f + 0.6 * e;
	const lines = ['HỌ CŨNG', 'CÓ AI', 'NHƯ BẠN'];
	const tape = mix(-2300, 0, P(f, 24, 46)) + f * 4;
	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #0c2e35 0%, #051317 60%, #020809 100%)'}}>
			<Cam s={s} rx={12 * t} ry={26 * t} rz={-13 * t - 20 * e} x={-30 * t + 760 * e} y={30 * t + 420 * e} blur={24 * e}>
				<Card x={-330} y={-420} w={330} h={230} z={-420} bg="#d9531f" blur={5} />
				<Card x={-270} y={-110} w={380} h={500} z={-260} r={-3} bg="#e9e4d8" blur={2}>
					<div style={{padding: 26}}>
						<div style={{fontFamily: ANTON, fontSize: 54, color: '#111', lineHeight: 1.2}}>01. 02. 03.</div>
						<div style={{marginTop: 18}}>
							<Bars n={16} c="#222" />
						</div>
					</div>
				</Card>
				<Card x={310} y={-150} w={330} h={470} z={-180} r={2} bg="#e3e0d6" blur={2}>
					<div style={{padding: 22}}>
						<Bars n={22} c="#333" />
					</div>
				</Card>
				<Card x={-320} y={330} w={300} h={280} z={-120} bg="#8a2c10" blur={1.5} />
				<Card x={10 + flo(f, 5) * 6} y={70} w={560} h={720} z={0} bg="linear-gradient(160deg,#f0622a,#d8491a)">
					<div style={{padding: '46px 40px'}}>
						{lines.map((l, i) => {
							const p = P(f, 3 + i * 9, 15 + i * 9);
							return (
								<div key={l} style={{overflow: 'hidden', height: 178}}>
									<div style={{fontFamily: ANTON, fontSize: 146, lineHeight: '178px', color: '#120a06', transform: `translateY(${(1 - p) * 170}px)`, whiteSpace: 'nowrap'}}>{l}</div>
								</div>
							);
						})}
						<div style={{marginTop: 34, width: 300, opacity: P(f, 26, 34)}}>
							<Bars n={5} c="rgba(255,235,220,.85)" />
						</div>
					</div>
					{/* vệt bóng cửa sổ trôi trên thẻ */}
					<div style={{position: 'absolute', inset: -200, background: 'linear-gradient(115deg, transparent 38%, rgba(60,10,0,.42) 44%, rgba(60,10,0,.42) 58%, transparent 64%)', transform: `translateX(${-260 + f * 5}px)`, filter: 'blur(14px)'}} />
				</Card>
			</Cam>
			{/* băng dán vàng đen tiền cảnh */}
			<div
				style={{
					...abs(540 - 1500, 1420, 3000, 150),
					transform: `rotate(-56deg) translateX(${tape}px)`,
					background: 'repeating-linear-gradient(120deg,#0d0d0d 0 48px,#f6c21a 48px 100px)',
					borderTop: '10px solid #0d0d0d',
					borderBottom: '10px solid #0d0d0d',
					filter: `blur(${5 + 20 * e}px)`,
					opacity: 1 - e,
					boxShadow: '0 30px 60px rgba(0,0,0,.6)',
				}}
			/>
			<Vig o={0.6} />
		</AbsoluteFill>
	);
};

/* ───────────────────────── S2 · playlist nghiêng 3D, camera lướt xuống ───────────────────────── */
const TRACKS = ['Cứ để họ copy', 'Prompt của bạn', 'Công cụ của bạn', 'Bảng màu của bạn', 'Cả font của bạn', 'Cả trend bạn bắt', 'Cả caption của bạn'];
export const S2: React.FC = () => {
	const f = useCurrentFrame();
	const t = P(f, 2, 62, IN_OUT);
	const inn = 1 - P(f, 0, 16);
	const e = P(f, 61, 74, IN3);
	const cur = Math.min(TRACKS.length - 1, Math.floor(f / 11));
	return (
		<AbsoluteFill style={{background: '#0b1214'}}>
			<Cam
				s={mix(1.85, 1.22, t) + 2.6 * e}
				rx={mix(40, 13, t)}
				ry={mix(24, 7, t)}
				rz={mix(-22, -5, t)}
				x={mix(-200, -40, t) - 620 * inn}
				y={mix(-640, 130, t) - 380 * inn + 60 * e}
				blur={16 * inn + 26 * e}
			>
				<div style={{...abs(0, 0, W, 2300), background: 'linear-gradient(#11201f,#0b1214 55%)'}} />
				<div style={{filter: `blur(${(9 * t).toFixed(1)}px)`}}>
					<div style={{...abs(70, 150, 330, 330), background: '#f1efe9', transform: 'rotate(-7deg)', boxShadow: '0 30px 60px rgba(0,0,0,.6)'}}>
						<div style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 150, color: '#111', padding: '60px 0 0 54px'}}>Gu</div>
					</div>
					<div style={{...abs(360, 330), fontFamily: FONT, fontWeight: 900, fontSize: 190, color: '#fff', letterSpacing: '-0.04em'}}>Gu</div>
					<div style={{...abs(372, 560), fontFamily: FONT, fontWeight: 500, fontSize: 30, color: 'rgba(255,255,255,.55)'}}>MagentX · danh sách phát</div>
				</div>
				<div style={{filter: `blur(${(5 * t).toFixed(1)}px)`}}>
					<div style={{...abs(80, 670, 116, 116), borderRadius: '50%', background: MINT, boxShadow: `0 0 50px ${MINT}88`}}>
						<div style={{...abs(44, 34), width: 0, height: 0, borderLeft: '38px solid #04211c', borderTop: '24px solid transparent', borderBottom: '24px solid transparent'}} />
					</div>
					<div style={{...abs(230, 690, 76, 76), borderRadius: 14, background: 'linear-gradient(140deg,#f0622a,#2f66ff)'}} />
					{[0, 1, 2].map((i) => (
						<div key={i} style={{...abs(350 + i * 110, 700, 56, 56), borderRadius: '50%', border: '4px solid rgba(255,255,255,.35)'}} />
					))}
				</div>
				<div style={{...abs(90, 850), fontFamily: FONT, fontWeight: 500, fontSize: 30, color: 'rgba(255,255,255,.4)'}}>#&nbsp;&nbsp;&nbsp;&nbsp;Tiêu đề</div>
				<div style={{...abs(80, 905, 920, 2), background: 'rgba(255,255,255,.14)'}} />
				{TRACKS.map((tr, i) => {
					const p = P(f, 2 + i * 5, 14 + i * 5);
					const on = i === cur;
					const far = Math.abs(i - mix(0, 3.4, t));
					return (
						<div key={tr} style={{...abs(90, 950 + i * 168, 900), opacity: p * (on ? 1 : 0.55), transform: `translateX(${(1 - p) * 60}px)`, filter: `blur(${Math.max(0, far - 1.6) * 2.6}px)`}}>
							<span style={{fontFamily: FONT, fontWeight: 500, fontSize: 40, color: on ? MINT : 'rgba(255,255,255,.5)', display: 'inline-block', width: 80}}>{i + 1}</span>
							<span style={{fontFamily: FONT, fontWeight: 700, fontSize: 62, color: on ? '#fff' : 'rgba(255,255,255,.85)', letterSpacing: '-0.02em'}}>{tr}</span>
							<div style={{fontFamily: FONT, fontWeight: 500, fontSize: 32, color: 'rgba(255,255,255,.42)', marginLeft: 80, marginTop: 2}}>AI Media Mastery</div>
						</div>
					);
				})}
			</Cam>
			<AbsoluteFill style={{background: '#000', opacity: e * e}} />
			<Vig o={0.55} />
		</AbsoluteFill>
	);
};

/* ───────────────────────── S3 · nút neon bật theo phách ───────────────────────── */
const Arrow: React.FC<{rot: number; c?: string; s?: number}> = ({rot, c = '#fff', s = 90}) => (
	<svg width={s} height={s} viewBox="-12 -12 24 24" style={{transform: `rotate(${rot}deg)`}}>
		<path d="M-8,0 H8 M2,-6 L8,0 L2,6" stroke={c} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);
const GRN = '#39ff6a';
const RED = '#ff2a3c';
const ORG = '#ff6a1a';
export const PillsArt: React.FC<{f: number}> = ({f}) => {
	const N = (i: number, x: number, y: number, w: number, h: number, color: string, fill: boolean, child?: React.ReactNode, r = 999) => {
		const st = 1 + i * 8.2;
		if (f < st) return null;
		const p = POP_OVER_8(c01f((f - st) / 9));
		const hit = Math.max(0, 1 - (f - st) / 10);
		return (
			<div
				key={i}
				style={{
					...abs(x, y, w, h),
					borderRadius: r,
					background: fill ? color : 'transparent',
					border: fill ? undefined : `7px solid ${color}`,
					boxShadow: `0 0 ${34 + hit * 60}px ${color}${fill ? 'aa' : '88'}, inset 0 0 ${fill ? 0 : 22}px ${color}66`,
					transform: `scale(${0.55 + 0.45 * p})`,
					opacity: Math.min(1, (f - st) / 2),
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					boxSizing: 'border-box',
				}}
			>
				{child}
			</div>
		);
	};
	const T = (s: string, c: string, size = 78, font = ANTON) => <span style={{fontFamily: font, fontSize: size, color: c, letterSpacing: '0.02em', textShadow: `0 0 18px ${c}99`, lineHeight: 1.3}}>{s}</span>;
	return (
		<div style={{...abs(0, 0, W, 810), background: '#060606', overflow: 'hidden'}}>
			{N(0, 540, 70, 200, 200, GRN, true, <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 70, color: '#06250f'}}>Cứ</span>)}
			{N(1, 830, 60, 96, 220, GRN, false, <span style={{transform: 'rotate(90deg)', display: 'block'}}>{T('để', GRN, 62, FONT)}</span>)}
			{N(2, 606, 325, 70, 190, '#fff', true)}
			{N(3, 716, 320, 200, 200, RED, true, <Arrow rot={-135} s={120} />)}
			{N(4, 110, 100, 360, 140, GRN, false, T('HỌ', GRN, 92))}
			{N(5, 222, 350, 360, 140, RED, false, T('COPY', RED, 92))}
			{N(6, 40, 345, 150, 150, RED, true, <Arrow rot={0} s={90} />)}
			{N(7, 60, 590, 460, 140, ORG, false, T('PROMPT', ORG, 86))}
			{N(8, 590, 570, 190, 190, ORG, true, <Arrow rot={35} s={115} />)}
			{N(8.6, 850, 560, 110, 210, ORG, true)}
			<div style={{...abs(0, 772, W), textAlign: 'center', fontFamily: MONO, fontSize: 20, color: 'rgba(255,255,255,.3)', opacity: f > 30 ? 1 : 0}}>MAGENTX</div>
		</div>
	);
};
const c01f = (x: number) => Math.min(1, Math.max(0, x));
export const S3: React.FC = () => {
	const f = useCurrentFrame();
	const t = P(f, 4, 64, IN_OUT);
	const pop = 1 - P(f, 0, 12);
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<Cam s={mix(2.0, 1.0, t) + 1.4 * pop} x={mix(100, 0, t)} y={mix(-235, 0, t) + flo(f, 5) * 6} rz={mix(-4, 0, t)} blur={18 * pop}>
				<div style={{...abs(0, 555, W, 810)}}>
					<PillsArt f={f} />
				</div>
			</Cam>
		</AbsoluteFill>
	);
};

/* ───────────────────────── S4 · bài đăng mạng xã hội, đẩy vào caption ───────────────────────── */
const Ico: React.FC<{d: string; x: number}> = ({d, x}) => (
	<svg width={64} height={64} viewBox="0 0 24 24" style={{...abs(x, 1378)}}>
		<path d={d} stroke="#151515" strokeWidth={1.9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);
export const S4: React.FC = () => {
	const f = useCurrentFrame();
	const a = P(f, 0, 16);
	const b = P(f, 22, 50, IN_OUT_80);
	const cap = 'ĐÓNG GÓI LẠI tay nghề của bạn';
	const drift = Math.max(0, f - 50) * 0.0035;
	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse at 40% 45%, #ffffff 30%, #e7e7ea 100%)'}}>
			<Cam s={mix(0.46, 0.95, a) + 0.42 * b + drift} x={mix(0, -110, b)} y={mix(60, 330, b)} ry={7 * b} rz={-2.5 * b} rx={3 * b}>
				<div style={{...abs(60, 500, 96, 96), borderRadius: '50%', background: '#04181c'}}>
					<BrandXSvg size={58} color={MINT} style={{position: 'absolute', left: 19, top: 19}} />
				</div>
				<div style={{...abs(180, 520), fontFamily: FONT, fontWeight: 700, fontSize: 40, color: '#111'}}>
					magentx <span style={{color: '#2f8cff', fontSize: 34}}>●</span>
				</div>
				<div style={{...abs(60, 625, 960, 720), overflow: 'hidden', borderRadius: 6}}>
					<div style={{transform: 'scale(0.8889)', transformOrigin: '0 0'}}>
						<PillsArt f={200} />
					</div>
				</div>
				<Ico x={60} d="M12 20s-7-4.4-7-9.6A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.4C19 15.6 12 20 12 20z" />
				<Ico x={170} d="M20 11.5a8 8 0 0 1-11.6 7.1L4 20l1.4-4.2A8 8 0 1 1 20 11.5z" />
				<Ico x={280} d="M7 7h10l-3-3M17 17H7l3 3M17 7v4M7 17v-4" />
				<Ico x={390} d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z" />
				<div style={{...abs(60, 1470, 740), fontFamily: FONT, fontSize: 44, color: '#111', lineHeight: 1.35}}>
					<span style={{fontWeight: 800}}>magentx</span> <span style={{color: '#2f8cff', fontSize: 34}}>●</span>{' '}
					<span style={{fontWeight: 500}}>{typed(cap, f, 28, 26)}</span>
					{f > 26 && f < 66 && <Caret h={44} />}
				</div>
				<div style={{...abs(60, 1610), fontFamily: FONT, fontWeight: 500, fontSize: 36, color: '#8a8a8f'}}>Xem tất cả bình luận</div>
			</Cam>
			<Vig c="120,120,130" o={0.28} />
		</AbsoluteFill>
	);
};

/* ───────────────────────── S5 · điện thoại trên bàn gỗ, nắng cửa sổ ───────────────────────── */
const Wood: React.FC<{f: number}> = ({f}) => (
	<div style={{...abs(-700, -700, 2480, 3320), background: 'linear-gradient(100deg,#e2b47e,#cf9a62 55%,#c58d54)'}}>
		<svg width={1240} height={1660} style={{position: 'absolute', transform: 'scale(2)', transformOrigin: '0 0', mixBlendMode: 'multiply', opacity: 0.55}}>
			<filter id="kc-wood">
				<feTurbulence type="fractalNoise" baseFrequency="0.0025 0.07" numOctaves={3} seed={7} />
				<feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.25  0 0 0 0 0.1  0.9 0.9 0.9 0 -0.75" />
			</filter>
			<rect width="100%" height="100%" filter="url(#kc-wood)" />
		</svg>
		{/* bóng khung cửa sổ trôi chậm */}
		<div
			style={{
				position: 'absolute',
				inset: -300,
				background: 'repeating-linear-gradient(102deg, rgba(70,35,10,.5) 0 300px, rgba(255,230,180,.12) 360px 760px, rgba(70,35,10,.5) 820px 860px)',
				transform: `translateX(${-200 + f * 0.9}px)`,
				filter: 'blur(22px)',
			}}
		/>
	</div>
);
export const S5: React.FC = () => {
	const f = useCurrentFrame();
	const zin = P(f, 35, 47) - P(f, 56, 73, IN_OUT);
	const pan = P(f, 71, 100, IN_OUT_80);
	const late = Math.max(0, f - 100);
	const noti = P(f, 36, 46, POP_OVER_8);
	const bub = P(f, 72, 86);
	return (
		<AbsoluteFill style={{background: '#c58d54'}}>
			<Cam s={mix(1.0, 1.04, P(f, 0, 35, IN_OUT)) + 0.72 * zin + 0.24 * pan + late * 0.0022} x={mix(40, 0, P(f, 0, 30)) + 440 * pan + late * 0.9} y={60 * zin - 60 * pan} rz={mix(3, 0, P(f, 0, 30)) - 5 * pan} rx={4 * zin}>
				<Wood f={f} />
				{/* điện thoại */}
				<div style={{...abs(270, 430, 540, 1100), transformStyle: 'preserve-3d', transform: `translateZ(330px) scale(0.8) rotateZ(${9 + flo(f, 7) * 0.6}deg) rotateX(14deg) rotateY(-6deg)`, filter: `blur(${(4 * pan).toFixed(1)}px)`}}>
					<div style={{position: 'absolute', inset: 0, borderRadius: 86, background: '#0a0a0b', border: '7px solid #2b2b2e', boxShadow: '60px 80px 90px rgba(70,35,5,.55), 0 0 0 3px #111'}} />
					<div style={{position: 'absolute', inset: 18, borderRadius: 70, background: 'linear-gradient(170deg,#1d1d21,#0d0d10)', overflow: 'hidden'}}>
						<div style={{...abs(180, 22, 150, 40), borderRadius: 30, background: '#000'}} />
						<div style={{...abs(0, 96, 504), textAlign: 'center', fontFamily: FONT, fontWeight: 500, fontSize: 30, color: 'rgba(255,255,255,.5)'}}>Thứ Bảy</div>
						<div style={{...abs(0, 120, 504), textAlign: 'center', fontFamily: FONT, fontWeight: 500, fontSize: 236, letterSpacing: '-0.06em', color: 'rgba(255,255,255,.34)', lineHeight: 1.2}}>11:54</div>
						{/* sticker bong bóng */}
						<div style={{...abs(96, 470, 320, 300), transform: `rotate(-5deg) scale(${0.9 + 0.1 * P(f, 2, 14, POP_OVER_8)})`}}>
							<div style={{position: 'absolute', inset: 0, background: '#f3ecd8', clipPath: 'polygon(14% 4%, 58% 0, 96% 12%, 100% 52%, 88% 80%, 52% 86%, 40% 100%, 36% 85%, 8% 78%, 0 38%)'}} />
							<div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 46, lineHeight: 1.22, color: '#141414', letterSpacing: '0.06em', paddingBottom: 30}}>
								KHÔNG.
								<br />
								MÌNH
								<br />
								THẮNG.
							</div>
						</div>
						{/* thông báo */}
						<div style={{...abs(34, 560, 436, 110), borderRadius: 30, background: 'rgba(250,250,250,.96)', opacity: Math.min(1, noti * 3), transform: `translateY(${(1 - noti) * -46}px) scale(${0.8 + 0.2 * noti})`, boxShadow: '0 16px 40px rgba(0,0,0,.4)'}}>
							<div style={{...abs(18, 21, 68, 68), borderRadius: 18, background: '#04181c'}}>
								<BrandXSvg size={42} color={MINT} style={{position: 'absolute', left: 13, top: 13}} />
							</div>
							<div style={{...abs(104, 20), fontFamily: FONT, fontWeight: 800, fontSize: 27, color: '#111'}}>MagentX</div>
							<div style={{...abs(104, 56), fontFamily: FONT, fontWeight: 500, fontSize: 25, color: '#444'}}>Gu của bạn là của bạn.</div>
						</div>
						<div style={{...abs(50, 940, 76, 76), borderRadius: '50%', background: 'rgba(255,255,255,.14)'}} />
						<div style={{...abs(378, 940, 76, 76), borderRadius: '50%', background: 'rgba(255,255,255,.14)'}} />
					</div>
				</div>
				{/* bong bóng tin nhắn xanh */}
				{f >= 72 && (
					<div style={{...abs(700, 840), transform: `translateX(${(1 - bub) * 500}px) rotate(-3deg) scale(${0.9 + 0.1 * bub})`, transformOrigin: '0 50%', opacity: Math.min(1, (f - 72) / 3)}}>
						<div style={{background: 'linear-gradient(#2a97ff,#0f7bf2)', borderRadius: 44, padding: '20px 38px', fontFamily: FONT, fontWeight: 500, fontSize: 43, color: '#fff', whiteSpace: 'nowrap', boxShadow: '0 22px 40px rgba(60,30,0,.35)'}}>Nhưng họ không copy được bạn</div>
						<div style={{...abs(-8, 46, 34, 34), background: '#0f7bf2', borderRadius: '0 0 30px 0', transform: 'skewX(30deg)'}} />
					</div>
				)}
				{/* bokeh */}
				{[0, 1, 2, 3].map((i) => (
					<div key={i} style={{...abs(180 + rnd(i, 5) * 800 + flo(f, 7 + i * 2, i / 4) * 40, 500 + rnd(i, 6) * 1000 + flo(f, 5 + i, i / 3) * 30, 220, 220), borderRadius: '50%', background: 'rgba(255,225,170,.16)', filter: 'blur(12px)', mixBlendMode: 'screen'}} />
				))}
			</Cam>
			<Vig c="60,25,0" o={0.42} />
		</AbsoluteFill>
	);
};

/* ───────────────────────── S6 · bàn tối, đồng hồ chạy tới 02:00 ───────────────────────── */
export const S6: React.FC = () => {
	const f = useCurrentFrame();
	const sec = Math.round(mix(2, 120, P(f, 3, 50, IN_OUT)));
	const mm = String(Math.floor(sec / 60)).padStart(2, '0');
	const ss = String(sec % 60).padStart(2, '0');
	const lit = P(f, 8, 58, IN_OUT);
	const W1 = (s: string, st: number, style: React.CSSProperties) => {
		const p = P(f, st, st + 12);
		return <div style={{position: 'absolute', opacity: Math.min(1, Math.max(0, (f - st) / 3)), transform: `translateY(${(1 - p) * 50}px)`, filter: `blur(${(1 - p) * 10}px)`, ...style}}>{s}</div>;
	};
	return (
		<AbsoluteFill style={{background: '#0d0907'}}>
			<Cam s={mix(1.02, 1.2, P(f, 0, 74, IN_OUT)) + 0.25 * (1 - P(f, 0, 14))} x={mix(-30, 26, f / 74)} y={-40}>
				<div style={{...abs(-300, -200, 1700, 2300), background: `radial-gradient(ellipse at 78% 38%, rgba(255,190,120,${0.1 + 0.36 * lit}) 0%, rgba(120,60,30,${0.12 * lit}) 40%, transparent 70%)`}} />
				<div style={{...abs(120, 560, 900), fontFamily: FONT, color: `rgba(255,${mix(210, 245, lit)},${mix(190, 235, lit)},${mix(0.5, 1, lit)})`, textShadow: `0 0 ${40 * lit}px rgba(255,220,180,${0.55 * lit})`}}>
					{W1('Họ', 3, {left: 250, top: 0, fontWeight: 700, fontSize: 170, letterSpacing: '-0.03em'})}
					{W1('không', 16, {left: 70, top: 196, fontWeight: 500, fontSize: 58, opacity: 0.8})}
					{W1('lấy được', 27, {left: 60, top: 232, fontWeight: 800, fontSize: 170, letterSpacing: '-0.04em', whiteSpace: 'nowrap'})}
				</div>
				{/* chồng sách */}
				{[0, 1, 2].map((i) => (
					<div key={i} style={{...abs(260 - i * 14 + (i === 1 ? 30 : 0), 1010 + i * 52, 640 - i * 10, 50), background: `linear-gradient(#${['23282b', '1a1e21', '2a2622'][i]}, #0e1012)`, borderRadius: 5, boxShadow: `inset 0 2px 0 rgba(255,220,180,${0.1 + 0.2 * lit})`}} />
				))}
				{/* mặt bàn */}
				<div style={{...abs(-300, 1166, 1700, 1000), background: 'linear-gradient(#3c2618 0%, #24150d 12%, #120a06 60%)', boxShadow: `inset 0 3px 0 rgba(255,200,150,${0.15 + 0.3 * lit})`}} />
				{/* đồng hồ */}
				<div style={{...abs(mix(170, 420, P(f, 0, 74, IN_OUT)), 1050, 330, 140), borderRadius: 36, background: 'linear-gradient(#17130f,#060505)', boxShadow: '0 30px 40px rgba(0,0,0,.7), inset 0 2px 0 rgba(255,255,255,.08)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
					<span style={{fontFamily: MONO, fontWeight: 800, fontSize: 86, color: '#ff3a2c', textShadow: '0 0 22px #ff2a1c, 0 0 60px rgba(255,40,20,.6)', letterSpacing: '0.04em'}}>
						{mm}:{ss}
					</span>
				</div>
			</Cam>
			<Vig o={0.7} />
		</AbsoluteFill>
	);
};

/* ───────────────────────── S7 · ghi chú lúc 2 giờ sáng ───────────────────────── */
export const S7: React.FC = () => {
	const f = useCurrentFrame();
	const txt = 'Thứ bạn bật dậy lúc 2 giờ sáng để ghi lại.';
	const s = mix(0.86, 1.22, P(f, 0, 18)) + Math.max(0, f - 8) * 0.004;
	const out = P(f, 62, 74, EXIT);
	const shown = typed(txt, f, 10, 24);
	const g = Math.round(mix(255, 236, out));
	return (
		<AbsoluteFill style={{background: `rgb(${g},${g},${g})`}}>
			<Cam s={s * (1 - 0.45 * out)} x={mix(0, -125, P(f, 8, 70, IN_OUT))} y={mix(-260, -180, P(f, 8, 70, IN_OUT))} style={{opacity: 1 - out}}>
				<div style={{...abs(70, 420), fontFamily: FONT, fontWeight: 700, fontSize: 38, color: '#111'}}>02:00</div>
				{[0, 1, 2, 3].map((i) => (
					<div key={i} style={{...abs(880 + i * 18, 452 - i * 7, 10, 10 + i * 7), background: '#111', borderRadius: 2}} />
				))}
				<div style={{...abs(60, 530, 92, 92), borderRadius: '50%', background: '#f1f1f3', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 50, color: '#111'}}>‹</div>
				{[0, 1, 2].map((i) => (
					<div key={i} style={{...abs(640 + i * 112, 530, 92, 92), borderRadius: '50%', background: '#f1f1f3'}} />
				))}
				<div style={{...abs(928, 530, 92, 92), borderRadius: '50%', background: '#f3b62a', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: FONT, fontWeight: 800, fontSize: 46, transform: `scale(${P(f, 6, 14, POP_OVER_8)})`}}>✓</div>
				<div style={{...abs(64, 680), fontFamily: FONT, fontWeight: 800, fontSize: 96, color: '#0c0c0c', letterSpacing: '-0.03em'}}>Ý tưởng</div>
				<div style={{...abs(66, 850, 700), fontFamily: FONT, fontWeight: 500, fontSize: 50, color: '#1c1c1c', lineHeight: 1.4}}>
					{shown}
					<Caret color="#f3b62a" h={54} on={shown.length < txt.length || Math.floor(f / 8) % 2 === 0} />
				</div>
				<div style={{...abs(60, 1120, 700, 100), borderRadius: 50, background: '#f4f4f6', boxShadow: '0 10px 30px rgba(0,0,0,.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-around', fontFamily: FONT, fontWeight: 700, fontSize: 40, color: '#222'}}>
					<span>Aa</span>
					<span>☰</span>
					<span>▦</span>
					<span>✎</span>
					<span>⌁</span>
				</div>
			</Cam>
		</AbsoluteFill>
	);
};
export {Grain, LAND, H};
