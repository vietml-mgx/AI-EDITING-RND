import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {BrandXSvg} from '../motion/BrandXSvg';
import {lineWidth} from '../motion/viet-text';
import {Grain} from '../mv/kit';

// DEMO công thức Video ShotCraft (Apache-2.0) cho MagentX — promo khoá học 10 s (300f @30):
// ★1 trailer-bumper (3 clip × 9f cắt cứng, scale 1→1.04, rồi 6f ĐEN IM) → ★2 lead-word-zoom ("AI" ×2.3 → cả dòng, cùng 1 đường cong)
// → ★4 vertical-word-roll ("Dành cho ___", ease 0.7·outQuint + 0.3·outBack, blur theo khoảng cách) → ★13 lockup (vòng mint 5.4→1 phanh 6%, X thương hiệu, chữ trượt từng ký tự, CTA).
// Luật R1: thông tin rơi xong đứng yên ≥ 1 s; R4: cú đập toàn khung ≤ 3 lần/phim (ở đây 2: bumper + lockup).
export const PM_FRAMES = 300;
const MINT = '#00F7A9';
const TEAL = '#022A32';
const ANTON = 'Anton, sans-serif';
const SANS = '"Be Vietnam Pro", sans-serif';
const MONO = '"JetBrains Mono", monospace';

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const seg = (f: number, a: number, b: number) => clamp((f - a) / (b - a));
const bez = (x1: number, y1: number, x2: number, y2: number) => (t: number) => {
	// cubic-bezier giải theo x (Newton), đủ chính xác cho motion
	const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
	const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
	let u = t;
	for (let i = 0; i < 6; i++) {
		const x = ((ax * u + bx) * u + cx) * u - t;
		const d = (3 * ax * u + 2 * bx) * u + cx;
		if (Math.abs(d) < 1e-6) break;
		u -= x / d;
	}
	return ((ay * u + by) * u + cy) * u;
};
const PUSH = bez(0.25, 1, 0.5, 1);
const ZOOM = bez(0.5, 0, 0.05, 1);
const IN = bez(0.22, 0.8, 0.36, 1);
const outCubic = (t: number) => 1 - (1 - t) ** 3;
const inOutCubic = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const outQuint = (t: number) => 1 - (1 - t) ** 5;
const outBack = (t: number, s = 1.70158) => 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2;

/* ★1 trailer-bumper */
const CLIPS = [
	{src: 'mv/team-polaroid.png', pos: '40% 50%', zoom: 1},
	{src: 'mv/maituhao.jpg', pos: '45% 35%', zoom: 1},
	{src: 'mv/viet.jpg', pos: '52% 28%', zoom: 2.2},
];
const Bumper: React.FC<{f: number}> = ({f}) => {
	if (f >= 27) return <AbsoluteFill style={{background: '#000'}} />; // 6f đen tuyền, im lặng
	const i = Math.floor(f / 9);
	const c = CLIPS[i];
	const s = (1 + 0.04 * ((f % 9) / 8)) * c.zoom; // tuyến tính trong clip (thiếu = slideshow)
	return (
		<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
			<Img src={staticFile(c.src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: c.pos, transform: `scale(${s.toFixed(4)})`, transformOrigin: c.pos, filter: 'contrast(1.08) saturate(0.9)'}} />
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(0,0,0,0) 55%, rgba(1,22,27,.18) 100%)'}} />
		</AbsoluteFill>
	);
};

/* ★2 lead-word-zoom-assemble */
const WORDS = ['AI', 'MEDIA', 'MASTERY'];
const SIZE = 132;
const GAPW = lineWidth(' ', 'anton', SIZE);
const WW = WORDS.map((w) => lineWidth(w, 'anton', SIZE));
const LINE_W = WW.reduce((a, b) => a + b, 0) + GAPW * (WORDS.length - 1);
const LEAD_RATIO = WW[0] / 2 / LINE_W;
const LeadZoom: React.FC<{lf: number}> = ({lf}) => {
	const slide = LINE_W * (0.5 - LEAD_RATIO);
	const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
	const scale = lerp(2.3, 2.438, PUSH(seg(lf, 0, 12))) + lerp(0, 1 - 2.438, ZOOM(seg(lf, 12, 24)));
	const tx = lerp(slide, 0, ZOOM(seg(lf, 12, 36)));
	const blur = 8 * (1 - seg(lf, 0, 6));
	const lift = -56 * outCubic(seg(lf, 32, 46));
	const sub = outCubic(seg(lf, 32, 46));
	let x = 0;
	return (
		<AbsoluteFill style={{background: TEAL}}>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 40% at 50% 45%, rgba(10,63,73,.9) 0%, rgba(2,42,50,0) 70%)'}} />
			<div style={{position: 'absolute', left: (1080 - LINE_W) / 2, top: 820 + lift, width: LINE_W, height: SIZE * 1.3, transform: `translateX(${tx.toFixed(1)}px) scale(${scale.toFixed(4)})`, transformOrigin: `${(LEAD_RATIO * 100).toFixed(2)}% 70%`, filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : undefined}}>
				{WORDS.map((w, i) => {
					const left = x;
					x += WW[i] + GAPW;
					const st = i === 0 ? -99 : 12 + 6 + (i - 1) * 4;
					const p = i === 0 ? 1 : IN(seg(lf, st, st + 12));
					const o = i === 0 ? 1 : seg(lf, st, st + 2);
					return (
						<div key={w} style={{position: 'absolute', left, top: 0, fontFamily: ANTON, fontSize: SIZE, lineHeight: 1.3, color: i === 2 ? MINT : '#F7F7F2', textShadow: i === 2 ? '0 0 28px rgba(0,247,169,.55)' : '0 0 14px rgba(255,255,255,.3)', opacity: o, transform: `translateX(${((1 - p) * 0.5 * SIZE).toFixed(1)}px)`}}>
							{w}
						</div>
					);
				})}
			</div>
			<div style={{position: 'absolute', left: 80, right: 80, top: 1010, textAlign: 'center', fontFamily: SANS, fontWeight: 500, fontSize: 40, color: 'rgba(247,247,242,.85)', opacity: sub, transform: `translateY(${((1 - sub) * 16 + lift * 0).toFixed(1)}px)`}}>
				Khoá học AI thực chiến cho người làm nội dung
			</div>
		</AbsoluteFill>
	);
};

/* ★4 vertical-word-roll-blur-cycle */
const ROLL = ['Editor', 'Marketer', 'Chủ shop', 'Bạn'];
const ROW = 150;
const RollFor: React.FC<{lf: number}> = ({lf}) => {
	const e = (u: number) => 0.7 * outQuint(u) + 0.3 * outBack(u);
	const p = [18, 48, 78].reduce((acc, at) => acc + e(seg(lf, at, at + 16)), 0); // cộng dồn, cửa sổ không chồng
	const fade = 1 - seg(lf, 108, 118);
	return (
		<AbsoluteFill style={{background: TEAL, opacity: fade}}>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 40% at 50% 50%, rgba(10,63,73,.9) 0%, rgba(2,42,50,0) 70%)'}} />
			<div style={{position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 104, letterSpacing: '-0.03em', color: '#F7F7F2', textShadow: '0 0 14px rgba(255,255,255,.25)'}}>Dành cho</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 845, height: ROW * 3, overflow: 'hidden', WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 34%, #000 66%, transparent 100%)'}}>
				{ROLL.map((w, i) => {
					const d = Math.abs(i - p);
					const blur = d < 1 ? 3 * d : 3 + 2 * Math.min(d - 1, 1);
					const op = d < 1 ? 1 - 0.65 * d : Math.max(0.1, 0.35 - 0.23 * (d - 1));
					const hot = clamp(1 - 2.4 * d);
					return (
						<div key={w} style={{position: 'absolute', left: 0, right: 0, top: ROW + (i - p) * ROW, height: ROW, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 104, letterSpacing: '-0.03em', lineHeight: `${ROW}px`, color: hot > 0.5 ? MINT : 'rgba(247,247,242,.35)', textShadow: hot > 0.5 ? `0 0 ${(28 * hot).toFixed(0)}px rgba(0,247,169,.6)` : undefined, opacity: op, filter: blur > 0.2 ? `blur(${(blur * 1.6).toFixed(1)}px)` : undefined}}>
							{w}
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

/* ★13 logo lockup */
const Lockup: React.FC<{lf: number}> = ({lf}) => {
	const t = lf / 74;
	const ringS = 5.4 + (1 - 5.4) * inOutCubic(seg(t, 0.02, 0.28)) + Math.sin(Math.PI * seg(t, 0.26, 0.37)) * 0.06;
	const toLogo = seg(t, 0.24, 0.32);
	const slide = inOutCubic(seg(t, 0.34, 0.47));
	const word = 'MAGENTX';
	const cta = outCubic(seg(t, 0.72, 0.84));
	return (
		<AbsoluteFill style={{background: TEAL}}>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 45% at 50% 45%, rgba(0,247,169,.10) 0%, rgba(2,42,50,0) 65%)'}} />
			<div style={{position: 'absolute', left: 540 - 210 * slide, top: 820, transform: 'translate(-50%, -50%)'}}>
				<div style={{position: 'absolute', left: -110, top: -110, width: 220, height: 220, borderRadius: 110, border: `8px solid ${MINT}`, boxShadow: `0 0 40px rgba(0,247,169,.7), inset 0 0 30px rgba(0,247,169,.4)`, transform: `scale(${ringS.toFixed(4)})`, opacity: 1 - toLogo}} />
				<div style={{position: 'absolute', left: -110, top: -110, opacity: toLogo, transform: `scale(${ringS.toFixed(4)})`}}>
					<BrandXSvg size={220} glow={14} />
				</div>
			</div>
			<div style={{position: 'absolute', left: 540 - 210 * slide + 150, top: 820 - 62, display: 'flex', fontFamily: ANTON, fontSize: 124, color: '#F7F7F2', letterSpacing: '0.02em', textShadow: '0 0 14px rgba(255,255,255,.3)'}}>
				{word.split('').map((ch, i) => {
					const st = 0.46 + i * (0.24 / word.length);
					const p = outCubic(seg(t, st, st + 0.1));
					return (
						<span key={i} style={{opacity: p, transform: `translateX(${((1 - p) * 8).toFixed(1)}px)`, display: 'inline-block'}}>
							{ch}
						</span>
					);
				})}
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 1040, textAlign: 'center', opacity: cta}}>
				<div style={{display: 'inline-block', padding: '22px 56px', borderRadius: 999, background: MINT, color: TEAL, fontFamily: SANS, fontWeight: 800, fontSize: 44, boxShadow: '0 0 30px rgba(0,247,169,.45)'}}>Đăng ký ngay</div>
				<div style={{marginTop: 26, fontFamily: MONO, fontSize: 24, letterSpacing: '0.3em', color: 'rgba(247,247,242,.7)'}}>AI MEDIA MASTERY</div>
			</div>
		</AbsoluteFill>
	);
};

export const PromoMastery: React.FC = () => {
	const f = useCurrentFrame();
	let scene: React.ReactNode;
	if (f < 33) scene = <Bumper f={f} />;
	else if (f < 105) scene = <LeadZoom lf={f - 33} />;
	else if (f < 225) scene = <RollFor lf={f - 105} />;
	else scene = <Lockup lf={f - 225} />;
	return (
		<AbsoluteFill style={{background: '#000'}}>
			{scene}
			{(f < 27 || f >= 33) && <Grain f={Math.floor(f / 2)} opacity={0.06} id="pm" />}
		</AbsoluteFill>
	);
};
