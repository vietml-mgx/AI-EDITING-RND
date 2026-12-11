import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {BrandXSvg} from '../motion/BrandXSvg';

// DEMO style ★ "Dark Tech Keynote" (lemo-opuscar, MIT — LemoLab) viết lại cho Remotion, màu MagentX.
// 120 BPM → 1 beat = 15 frame. Mọi thứ bắt đầu sớm ~1 beat và ĐÁP đúng beat; spawn 0.2–0.3 s, back(1.3) rồi đứng yên.
// Light reveal = mask gradient chéo 0.62 rad quét qua (vùng chưa quét giữ 7 %), glint ≤ 20 %. Không fade biến mất.
export const KN_FRAMES = 240;
const B = 15; // frame / beat
const W = 1080;
const MINT = '#00F7A9';
const SANS = '"Be Vietnam Pro", sans-serif';
const MONO = '"JetBrains Mono", monospace';
const T = {bg0: '#022A32', bgDeep: '#01161B', s1: '#06343D', s2: '#0A3F49', text: '#F2FBFA', dim: '#8FB3B5', line: 'rgba(255,255,255,.08)'};

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const eo = (t: number) => 1 - (1 - t) ** 3;
const eio = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const back = (t: number, s = 1.3) => 1 + (t - 1) ** 2 * ((s + 1) * (t - 1) + s);
const hash = (n: number) => {
	const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
	return x - Math.floor(x);
};
/** spawn: bắt đầu ở `at`, dài d frame, back-out */
const pop = (f: number, at: number, d = 7) => (f < at ? 0 : back(seg(f, at, at + d)));

const Grid: React.FC<{f: number}> = ({f}) => {
	const lines = [];
	const drift = (f * 0.25) % 48;
	for (let i = -1; i < 24; i++) lines.push(<rect key={'v' + i} x={i * 48 + 0.5 + drift} y={0} width={1} height={1920} fill={`rgba(255,255,255,${i % 4 === 0 ? 0.06 : 0.032})`} />);
	for (let j = -1; j < 42; j++) lines.push(<rect key={'h' + j} x={0} y={j * 48 + 0.5 + drift * 0.5} width={1080} height={1} fill={`rgba(255,255,255,${j % 4 === 0 ? 0.06 : 0.032})`} />);
	return (
		<svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
			{lines}
		</svg>
	);
};

const Scramble: React.FC<{f: number; text: string; at: number; size: number}> = ({f, text, at, size}) => {
	const set = '0123456789#%/*+=<>?$&@ABCDEFXZ';
	const chars = text.split('');
	return (
		<div style={{display: 'flex', fontFamily: SANS, fontWeight: 600, fontSize: size, letterSpacing: `${-0.045 * size}px`, lineHeight: 1}}>
			{chars.map((c, i) => {
				const lockAt = at + i * (B / 2); // khoá mỗi nốt 1/8
				const locked = f >= lockAt;
				const d = (f - lockAt) / 30;
				const dy = locked ? -0.12 * size * Math.exp(-14 * d) * Math.cos(40 * d) : 0;
				const g = locked ? c : set[Math.floor(hash(Math.floor((f / 30) * 24) * 13.7 + i * 91.3) * set.length)];
				const last = i === chars.length - 1;
				return (
					<div key={i} style={{position: 'relative', transform: `translateY(${dy.toFixed(1)}px)`, color: locked && last ? MINT : T.text, textShadow: locked && last ? '0 0 28px rgba(0,247,169,.75)' : '0 0 12px rgba(255,255,255,.25)'}}>
						{!locked && (
							<>
								<span style={{position: 'absolute', top: -0.09 * size, opacity: 0.3}}>{g}</span>
								<span style={{position: 'absolute', top: -0.18 * size, opacity: 0.14}}>{g}</span>
							</>
						)}
						<span style={{opacity: locked ? 1 : 0.85}}>{g}</span>
					</div>
				);
			})}
		</div>
	);
};

export const KeynoteMagentX: React.FC = () => {
	const f = useCurrentFrame();
	// ── light reveal: dải sáng quét beat 1–4 (frame 12 → 52) ──
	const sweep = eio(seg(f, 12, 52));
	const X = -30 + 160 * sweep; // % theo đường chéo
	const reveal = `linear-gradient(115deg, #000 ${X - 18}%, rgba(0,0,0,0.07) ${X + 18}%)`;
	const glint = f > 12 && f < 56 ? 0.2 * Math.sin(Math.PI * seg(f, 12, 56)) : 0;
	// ── prompt gõ (38 ms/ký tự ≈ 1.14 frame) từ beat 5 ──
	const prompt = 'Tạo 10 video quảng cáo từ 1 ý tưởng';
	const typed = Math.max(0, Math.min(prompt.length, Math.floor((f - 60) / 1.14)));
	const caretOn = Math.floor(f / 8) % 2 === 0;
	// ── thẻ thu gọn & số (beat 8) ──
	const cardOut = eo(seg(f, 112, 120)); // thu về 1 dải trước khi màn số
	const numIn = pop(f, 118, 7);
	const numOut = eo(seg(f, 176, 184));
	const endIn = pop(f, 182, 8);
	const toastIn = eo(seg(f, 72, 77));
	const toast2 = f >= 128;
	const tag = eo(seg(f, 196, 204));
	const tagGlint = seg(f, 200, 226);
	return (
		<AbsoluteFill style={{background: T.bg0, overflow: 'hidden'}}>
			<AbsoluteFill style={{background: `radial-gradient(ellipse 75% 45% at 50% 34%, rgba(10,63,73,.95) 0%, rgba(2,42,50,0) 70%)`}} />
			<AbsoluteFill style={{background: 'radial-gradient(circle 900px at 78% 12%, rgba(120,220,255,.08) 0%, rgba(0,0,0,0) 70%)'}} />
			<Grid f={f} />
			{/* metronome caret góc trên */}
			<div style={{position: 'absolute', left: 64, top: 120, fontFamily: MONO, fontSize: 24, letterSpacing: '0.18em', color: T.dim}}>
				MAGENTX KEYNOTE <span style={{color: MINT, opacity: caretOn ? 1 : 0.2}}>▍</span>
			</div>

			{/* ── THẺ AI AGENT (light reveal) ── */}
			{f < 120 && (
				<div style={{position: 'absolute', left: 90, top: 560, width: 900, height: 560, transform: `scaleY(${(1 - 0.92 * cardOut).toFixed(4)})`, transformOrigin: '50% 50%', WebkitMaskImage: reveal, maskImage: reveal}}>
					<div style={{position: 'absolute', inset: 0, borderRadius: 14, background: `linear-gradient(180deg, #0B4652 0px, ${T.s1} 60px, ${T.s1} 100%)`, border: `1px solid ${T.line}`, boxShadow: '0 40px 100px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.07)'}} />
					<div style={{position: 'absolute', left: 40, top: 34, fontFamily: MONO, fontSize: 22, letterSpacing: '0.2em', color: T.dim}}>AI AGENT · ĐANG CHẠY</div>
					<div style={{position: 'absolute', right: 40, top: 30, width: 14, height: 14, borderRadius: 7, background: MINT, boxShadow: '0 0 14px rgba(0,247,169,.9)'}} />
					<div style={{position: 'absolute', left: 40, right: 40, top: 110, height: 150, borderRadius: 12, background: T.s2, border: `1px solid ${T.line}`, padding: '30px 28px', boxSizing: 'border-box', fontFamily: SANS, fontWeight: 500, fontSize: 40, color: T.text, lineHeight: 1.35}}>
						{prompt.slice(0, typed)}
						<span style={{color: MINT, opacity: caretOn || (typed > 0 && typed < prompt.length) ? 1 : 0}}>|</span>
					</div>
					{[0, 1, 2].map((k) => {
						const p = pop(f, 100 + k * 4, 6);
						return (
							<div key={k} style={{position: 'absolute', left: 40 + k * 280, top: 300, width: 260, height: 210, borderRadius: 12, background: T.s2, border: `1px solid ${T.line}`, transform: `translateY(${((1 - p) * 30).toFixed(1)}px) scale(${(0.9 + 0.1 * p).toFixed(3)})`, opacity: p > 0 ? 1 : 0}}>
								<div style={{position: 'absolute', left: 20, top: 20, right: 20, height: 120, borderRadius: 8, background: k === 1 ? MINT : 'rgba(255,255,255,.06)', boxShadow: k === 1 ? '0 0 28px rgba(0,247,169,.55)' : undefined}} />
								<div style={{position: 'absolute', left: 20, top: 156, fontFamily: MONO, fontSize: 18, color: T.dim}}>{`VIDEO_0${k + 1}.MP4`}</div>
							</div>
						);
					})}
					{/* glint chạy theo mép dải sáng */}
					<div style={{position: 'absolute', inset: 0, borderRadius: 14, background: `linear-gradient(115deg, rgba(255,255,255,0) ${X - 6}%, rgba(255,255,255,${glint.toFixed(3)}) ${X}%, rgba(255,255,255,0) ${X + 6}%)`, mixBlendMode: 'screen'}} />
				</div>
			)}

			{/* ── MÀN SỐ (riêng, không caption đè) ── */}
			{f >= 118 && f < 184 && (
				<div style={{position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${(numIn * (1 - 0.3 * numOut)).toFixed(4)})`, opacity: 1 - numOut}}>
					<Scramble f={f} text="10.4h" at={124} size={300} />
					<div style={{marginTop: 34, fontFamily: MONO, fontSize: 30, letterSpacing: '0.3em', color: T.dim}}>TIẾT KIỆM MỖI TUẦN</div>
				</div>
			)}

			{/* ── KẾT: X thương hiệu + tagline có glint chữ ── */}
			{f >= 182 && (
				<div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
					<div style={{transform: `scale(${endIn.toFixed(4)})`}}>
						<BrandXSvg size={320} glow={18} />
					</div>
					<div
						style={{
							marginTop: 70,
							fontFamily: SANS,
							fontWeight: 200,
							fontSize: 64,
							letterSpacing: '0.28em',
							opacity: tag,
							transform: `translateY(${((1 - tag) * 12).toFixed(1)}px)`,
							backgroundImage: `linear-gradient(90deg, ${T.text} ${(100 - tagGlint * 140).toFixed(1)}%, #ffffff ${(110 - tagGlint * 140).toFixed(1)}%, ${MINT} ${(116 - tagGlint * 140).toFixed(1)}%, ${T.text} ${(124 - tagGlint * 140).toFixed(1)}%)`,
							WebkitBackgroundClip: 'text',
							color: 'transparent',
						}}
					>
						MAGENTX
					</div>
					<div style={{marginTop: 18, fontFamily: MONO, fontSize: 24, letterSpacing: '0.34em', color: T.dim, opacity: tag}}>AI CREATIVE STUDIO</div>
				</div>
			)}

			{/* ── TOAST caption đáy ── */}
			{f >= 72 && f < 184 && (
				<div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center', opacity: toastIn, transform: `translateY(${((1 - toastIn) * 12).toFixed(1)}px)`}}>
					<div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '22px 40px', borderRadius: 999, background: 'rgba(6,52,61,.78)', border: `1px solid rgba(255,255,255,.09)`, boxShadow: '0 20px 40px rgba(0,0,0,.4)', fontFamily: SANS, fontWeight: 500, fontSize: 38, color: T.text}}>
						<div style={{width: 14, height: 14, borderRadius: 7, background: MINT, boxShadow: '0 0 10px rgba(0,247,169,.9)'}} />
						{toast2 ? 'Một câu lệnh. Cả tuần rảnh tay.' : 'Một câu lệnh. Mười video.'}
					</div>
				</div>
			)}
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(0,0,0,0) 55%, rgba(1,22,27,.55) 100%)'}} />
		</AbsoluteFill>
	);
};
