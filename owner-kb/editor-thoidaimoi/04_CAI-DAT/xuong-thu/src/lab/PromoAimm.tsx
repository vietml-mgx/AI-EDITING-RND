import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Grain} from '../mv/kit';

// DEMO công thức Video ShotCraft (Apache-2.0) với ELEMENT THẬT của khoá AI MEDIA MASTERY (G:\Duc Viet\MagentX\Typo):
// ★1 trailer-bumper (3 clip × 9f cắt cứng, scale 1→1.04, rồi 6f ĐEN IM) → ★2 lead-word-zoom trên logo thật
// ("AI MEDIA" ×2.3 → cả logo, cùng 1 đường cong) → ★4 cuộn dọc "Lộ trình 4 cấp độ" (badge LV1–LV4 thật, blur theo khoảng cách)
// → ★13 lockup logo cầu vồng + CTA. Nền nhà MagentX (teal tối); màu khoá học chỉ ở element + CTA.
export const PA2_FRAMES = 300;
const TEAL = '#022A32';
const LIME = '#D2F214';
const PINK = '#F03070';
const INK = '#1E1E1E';
const WHITE = '#F7F7F2';
const SANS = '"Be Vietnam Pro", sans-serif';
const MONO = '"JetBrains Mono", monospace';

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const seg = (f: number, a: number, b: number) => clamp((f - a) / (b - a));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const bez = (x1: number, y1: number, x2: number, y2: number) => (t: number) => {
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
const SNAPPY = bez(0.16, 1, 0.3, 1);
const outCubic = (t: number) => 1 - (1 - t) ** 3;
const outQuint = (t: number) => 1 - (1 - t) ** 5;
const outBack = (t: number, s = 1.70158) => 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2;

const Bg: React.FC = () => (
	<>
		<AbsoluteFill style={{background: TEAL}} />
		<AbsoluteFill style={{background: 'radial-gradient(ellipse 75% 45% at 50% 45%, rgba(10,63,73,.95) 0%, rgba(2,42,50,0) 70%)'}} />
	</>
);

/* ★1 trailer-bumper: giảng viên → team → học viên cận */
const CLIPS = [
	{src: 'footage/dung-bam-gen-lai/hieu.png', pos: '50% 30%', zoom: 1},
	{src: 'mv/team-polaroid.png', pos: '40% 50%', zoom: 1},
	{src: 'mv/viet.jpg', pos: '52% 28%', zoom: 2.2},
];
const Bumper: React.FC<{f: number}> = ({f}) => {
	if (f >= 27) return <AbsoluteFill style={{background: '#000'}} />;
	const c = CLIPS[Math.floor(f / 9)];
	const s = (1 + 0.04 * ((f % 9) / 8)) * c.zoom;
	return (
		<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
			<Img src={staticFile(c.src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: c.pos, transform: `scale(${s.toFixed(4)})`, transformOrigin: c.pos, filter: 'contrast(1.06) saturate(0.92)'}} />
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(0,0,0,0) 55%, rgba(1,22,27,.2) 100%)'}} />
		</AbsoluteFill>
	);
};

/* ★2 lead-word-zoom trên logo thật (logo-trang 1600×834; tâm "AI MEDIA" ≈ (50%, 22%)) */
const LOGO_W = 860;
const LOGO_H = (LOGO_W * 834) / 1600;
const LeadZoom: React.FC<{lf: number}> = ({lf}) => {
	const scale = lerp(2.3, 2.438, PUSH(seg(lf, 0, 12))) + lerp(0, 1 - 2.438, ZOOM(seg(lf, 12, 24)));
	const blur = 8 * (1 - seg(lf, 0, 6));
	const lift = -70 * outCubic(seg(lf, 32, 46));
	const sub = outCubic(seg(lf, 32, 46));
	const ox = 0.5;
	const oy = 0.22;
	const left = 540 - LOGO_W * ox;
	const top = 900 - LOGO_H * oy;
	return (
		<AbsoluteFill>
			<Bg />
			<div style={{position: 'absolute', left, top: top + lift, width: LOGO_W, height: LOGO_H, transform: `scale(${scale.toFixed(4)})`, transformOrigin: `${ox * 100}% ${oy * 100}%`, filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : undefined}}>
				<Img src={staticFile('aimm/logo-trang.png')} style={{width: '100%', height: '100%', filter: 'drop-shadow(0 0 18px rgba(255,255,255,.18))'}} />
			</div>
			<div style={{position: 'absolute', left: 80, right: 80, top: top + LOGO_H + 70 + lift, textAlign: 'center', opacity: sub, transform: `translateY(${((1 - sub) * 16).toFixed(1)}px)`}}>
				<div style={{fontFamily: SANS, fontWeight: 500, fontSize: 40, color: 'rgba(247,247,242,.88)'}}>Khoá học AI thực chiến cho người làm nội dung</div>
			</div>
		</AbsoluteFill>
	);
};

/* ★4 cuộn dọc: lộ trình 4 cấp độ (badge thật trên thẻ trắng) */
const LEVELS = [
	{src: 'aimm/lv1-foundation.png', w: 1600, h: 310},
	{src: 'aimm/lv2-creator-commerce.png', w: 1600, h: 439},
	{src: 'aimm/lv3-brand-production.png', w: 1600, h: 670},
	{src: 'aimm/lv4-manifesto.png', w: 1600, h: 583},
];
const ROW = 420;
const Roadmap: React.FC<{lf: number}> = ({lf}) => {
	const e = (u: number) => 0.7 * outQuint(u) + 0.3 * outBack(u);
	const p = [24, 54, 84].reduce((acc, at) => acc + e(seg(lf, at, at + 16)), 0);
	const enter = SNAPPY(seg(lf, 0, 14));
	const out = seg(lf, 110, 120);
	const idx = Math.round(p);
	return (
		<AbsoluteFill style={{opacity: 1 - out}}>
			<Bg />
			<div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', opacity: enter, transform: `translateY(${((1 - enter) * 30).toFixed(1)}px)`}}>
				<div style={{fontFamily: MONO, fontSize: 26, letterSpacing: '0.32em', color: LIME}}>AI MEDIA MASTERY</div>
				<div style={{marginTop: 14, fontFamily: SANS, fontWeight: 800, fontSize: 78, letterSpacing: '-0.03em', color: WHITE, textShadow: '0 0 14px rgba(255,255,255,.25)'}}>Lộ trình 4 cấp độ</div>
			</div>
			{/* thẻ trắng chứa badge (element gốc thiết kế cho nền sáng) */}
			<div style={{position: 'absolute', left: 70, top: 760, width: 940, height: ROW + 40, borderRadius: 28, background: WHITE, boxShadow: '0 40px 90px rgba(0,0,0,.45)', overflow: 'hidden', transform: `scale(${(0.92 + 0.08 * enter).toFixed(4)})`, opacity: enter}}>
				{LEVELS.map((L, i) => {
					const d = Math.abs(i - p);
					const blur = d < 1 ? 3 * d : 3 + 2 * Math.min(d - 1, 1);
					const op = d < 1 ? 1 - 0.75 * d : 0.08;
					const maxW = 780;
					const maxH = 300;
					const s = Math.min(maxW / L.w, maxH / L.h);
					return (
						<div key={i} style={{position: 'absolute', left: 0, right: 0, top: 20 + (i - p) * ROW, height: ROW, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: op, filter: blur > 0.2 ? `blur(${(blur * 2).toFixed(1)}px)` : undefined}}>
							<Img src={staticFile(L.src)} style={{width: L.w * s, height: L.h * s}} />
						</div>
					);
				})}
			</div>
			{/* bộ đếm cấp độ: ô cố định, số khoá theo bước */}
			<div style={{position: 'absolute', left: 0, right: 0, top: 1270, display: 'flex', justifyContent: 'center', gap: 18, opacity: enter}}>
				{LEVELS.map((_, i) => (
					<div key={i} style={{width: i === idx ? 64 : 18, height: 18, borderRadius: 9, background: i <= idx ? LIME : 'rgba(255,255,255,.18)', boxShadow: i === idx ? '0 0 16px rgba(210,242,20,.55)' : undefined}} />
				))}
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 1320, textAlign: 'center', fontFamily: MONO, fontSize: 30, letterSpacing: '0.24em', color: 'rgba(247,247,242,.75)', opacity: enter}}>
				{`LV ${idx + 1} / 4`}
			</div>
		</AbsoluteFill>
	);
};

/* ★13 lockup: logo cầu vồng (light reveal trái → phải) + CTA */
const Lockup: React.FC<{lf: number}> = ({lf}) => {
	const t = lf / 74;
	const s = lerp(1.18, 1, outCubic(seg(t, 0, 0.3)));
	const reveal = outCubic(seg(t, 0, 0.32)) * 140 - 20;
	const cta = SNAPPY(seg(t, 0.42, 0.56));
	const tag = outCubic(seg(t, 0.56, 0.7));
	return (
		<AbsoluteFill>
			<Bg />
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 35% at 50% 44%, rgba(240,48,112,.10) 0%, rgba(2,42,50,0) 70%)'}} />
			<div style={{position: 'absolute', left: 540 - 400, top: 600, width: 800, height: (800 * 730) / 1203, transform: `scale(${s.toFixed(4)})`, WebkitMaskImage: `linear-gradient(100deg, #000 ${reveal - 12}%, transparent ${reveal + 12}%)`}}>
				<Img src={staticFile('aimm/logo-cauvong-trang.png')} style={{width: '100%', height: '100%'}} />
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 1170, textAlign: 'center', opacity: cta > 0 ? 1 : 0, transform: `scale(${(0.8 + 0.2 * cta).toFixed(4)})`}}>
				<div style={{display: 'inline-block', padding: '24px 64px', borderRadius: 999, background: LIME, color: INK, fontFamily: SANS, fontWeight: 800, fontSize: 46, boxShadow: '0 12px 0 ' + PINK}}>Đăng ký ngay</div>
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 1340, textAlign: 'center', opacity: tag}}>
				<Img src={staticFile('brand/magentx-logo.png')} style={{width: 300, marginTop: 40, opacity: 0.85}} />
			</div>
		</AbsoluteFill>
	);
};

export const PromoAimm: React.FC = () => {
	const f = useCurrentFrame();
	let scene: React.ReactNode;
	if (f < 33) scene = <Bumper f={f} />;
	else if (f < 105) scene = <LeadZoom lf={f - 33} />;
	else if (f < 225) scene = <Roadmap lf={f - 105} />;
	else scene = <Lockup lf={f - 225} />;
	return (
		<AbsoluteFill style={{background: '#000'}}>
			{scene}
			{(f < 27 || f >= 33) && <Grain f={Math.floor(f / 2)} opacity={0.06} id="pa2" />}
		</AbsoluteFill>
	);
};
