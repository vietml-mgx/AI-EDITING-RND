// HIEU 4 · AIMM 4 level — LOOK FRAME MG (3 option × 3 khoảnh khắc). Tĩnh, để Việt chốt look trước khi animate.
// frame 0 = thẻ Level (badge) · 1 = Level 2 "không cần…" · 2 = Level 3 "chiến dịch đa nền tảng"
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Img, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';

const TEAL = '#022A32', TEAL2 = '#07434C', DEEP = '#010A0D', MINT = '#00F7A9', RED = '#EE254F', WHITE = '#FFFFFF';
const FACES: [string, string][] = [['400', 'SFUFuturaBook.TTF'], ['700', 'SFUFuturaBold.TTF'], ['800', 'SFUFuturaExtraBold.TTF'], ['900', 'SFUFuturaHeavy.TTF']];
let fp: Promise<unknown> | null = null;
const useFonts = () => {
	const [h] = useState(() => delayRender('fonts'));
	useEffect(() => {
		(fp ??= Promise.all(FACES.map(([w, f]) => new FontFace('Fut', `url(${staticFile('fonts/' + f)})`, {weight: w}).load().then((x) => (document.fonts as unknown as {add: (f: FontFace) => void}).add(x)))))
			.catch(console.error).then(() => continueRender(h));
	}, [h]);
};
const F = (w: number, px: number, extra: React.CSSProperties = {}): React.CSSProperties => ({fontFamily: 'Fut', fontWeight: w, fontSize: px, lineHeight: 1, ...extra});
const img = (f: string) => staticFile('img/' + f);

/* mép giấy xé: đường răng cưa cố định (seed), dùng làm clip-path */
const torn = (seed: number, amp = 26, step = 34, top = true) => {
	let s = seed; const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
	const pts: string[] = [];
	for (let x = 0; x <= 1080 + step; x += step) pts.push(`${x}px ${(top ? 0 : 1920) + (top ? 1 : -1) * (amp * 0.3 + rnd() * amp)}px`);
	return top ? `polygon(${pts.join(',')}, 1080px 1920px, 0px 1920px)` : `polygon(0px 0px, 1080px 0px, ${pts.reverse().join(',')})`;
};
const Grid: React.FC<{c?: string; s?: number}> = ({c = 'rgba(0,247,169,0.07)', s = 72}) => (
	<AbsoluteFill style={{backgroundImage: `linear-gradient(${c} 1.5px, transparent 1.5px), linear-gradient(90deg, ${c} 1.5px, transparent 1.5px)`, backgroundSize: `${s}px ${s}px`}} />
);
const Aroll: React.FC<{src: string; blur?: number; dim?: number}> = ({src, blur = 0, dim = 0}) => (
	<AbsoluteFill>
		<Img src={img(src)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: blur ? `blur(${blur}px) saturate(0.9)` : undefined, transform: blur ? 'scale(1.06)' : undefined}} />
		{dim ? <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(1,10,13,${dim * 0.4}) 0%, rgba(2,42,50,${dim}) 55%, rgba(1,10,13,${dim}) 100%)`}} /> : null}
	</AbsoluteFill>
);
const Check: React.FC<{on?: boolean; c: string}> = ({on, c}) => (
	<svg width={56} height={56} viewBox="0 0 56 56">
		<circle cx={28} cy={28} r={25} fill={on ? c : 'none'} stroke={c} strokeWidth={4} />
		{on ? <path d="M16 29 L25 37 L41 19" stroke={TEAL} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M19 19 L37 37 M37 19 L19 37" stroke={c} strokeWidth={5} strokeLinecap="round" />}
	</svg>
);
const Icon: React.FC<{k: 'cam' | 'set' | 'actor' | 'ai'; c: string; s?: number}> = ({k, c, s = 64}) => (
	<svg width={s} height={s} viewBox="0 0 64 64" fill="none" stroke={c} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
		{k === 'cam' && <><rect x={6} y={18} width={38} height={30} rx={6} /><path d="M44 28 L58 20 V46 L44 38 Z" /></>}
		{k === 'set' && <><path d="M8 52 H56" /><path d="M16 52 V24 L32 12 L48 24 V52" /><rect x={26} y={34} width={12} height={18} /></>}
		{k === 'actor' && <><circle cx={32} cy={22} r={10} /><path d="M12 56 C14 40 50 40 52 56" /></>}
		{k === 'ai' && <><rect x={12} y={12} width={40} height={40} rx={8} /><path d="M24 40 L32 22 L40 40 M27 34 H37" /></>}
	</svg>
);

/* ─────────── khối nội dung, mỗi option tự quyết vật liệu ─────────── */
type Opt = 'M1' | 'M2' | 'M3';
const panel = (o: Opt): React.CSSProperties =>
	o === 'M1' ? {background: TEAL2, border: `2px solid rgba(0,247,169,0.25)`, borderRadius: 28}
	: o === 'M2' ? {background: 'rgba(2,42,50,0.55)', backdropFilter: 'blur(24px) saturate(1.4)', border: '1.5px solid rgba(255,255,255,0.22)', borderRadius: 32, boxShadow: '0 30px 80px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.25)'}
	: {background: 'linear-gradient(160deg, rgba(7,67,76,0.92), rgba(2,42,50,0.92))', border: `2px solid ${MINT}`, borderRadius: 30, boxShadow: `0 0 0 1px rgba(0,247,169,0.2), 0 0 40px rgba(0,247,169,0.25), 0 40px 90px rgba(0,0,0,0.6)`};

const LevelCard: React.FC<{o: Opt}> = ({o}) => (
	<AbsoluteFill>
		{o === 'M2' ? <Aroll src="raw_27.5.png" blur={28} dim={0.85} /> : o === 'M1' ? <AbsoluteFill style={{background: TEAL}} /> : null}
		{o === 'M1' && <Grid />}
		{/* tờ teal xé từ góc: phần A-roll còn sót ở mép dưới để thấy đây là cú xé giấy */}
		{o === 'M1' && <AbsoluteFill style={{clipPath: 'polygon(0 1500px, 1080px 1290px, 1080px 1920px, 0 1920px)'}}><Aroll src="raw_27.5.png" /></AbsoluteFill>}
		{o === 'M1' && <div style={{position: 'absolute', left: -20, right: -20, top: 1262, height: 270, transform: 'rotate(-11deg)', background: '#EDE8DD', clipPath: torn(3, 22, 26, true), opacity: 0.95}} />}
		<div style={{position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', color: MINT, ...F(700, 40, {letterSpacing: '0.32em'})}}>LEVEL 02</div>
		<Img src={img('Lv2.png')} style={{position: 'absolute', left: -50, width: 1180, top: 290, filter: o === 'M3' ? 'drop-shadow(0 0 30px rgba(0,247,169,0.35))' : 'drop-shadow(0 20px 40px rgba(0,0,0,0.4))'}} />
		<div style={{position: 'absolute', left: 0, right: 0, top: 1200, textAlign: 'center', color: WHITE, ...F(400, 52, {letterSpacing: '-0.01em'})}}>video bán hàng · content viral</div>
	</AbsoluteFill>
);

const Level2: React.FC<{o: Opt}> = ({o}) => {
	const rows: [React.ComponentProps<typeof Icon>['k'], string][] = [['cam', 'đi quay'], ['set', 'setup bối cảnh'], ['actor', 'diễn viên']];
	return (
		<AbsoluteFill>
			{o === 'M1' ? <><AbsoluteFill style={{background: TEAL}} /><Grid /></> : o === 'M2' ? <Aroll src="raw_27.5.png" blur={0} dim={0} /> : null}
			{o === 'M2' && <AbsoluteFill style={{background: 'linear-gradient(180deg, transparent 38%, rgba(1,10,13,0.75) 70%)'}} />}
			<div style={{position: 'absolute', left: 90, right: 90, top: o === 'M2' ? 960 : 600, padding: '44px 46px', ...panel(o)}}>
				<div style={{color: MINT, ...F(700, 34, {letterSpacing: '0.24em'})}}>KHÔNG CẦN</div>
				{rows.map(([k, t], i) => (
					<div key={k} style={{display: 'flex', alignItems: 'center', gap: 28, marginTop: i ? 26 : 34, paddingBottom: 26, borderBottom: i < 2 ? '1.5px solid rgba(255,255,255,0.12)' : 'none'}}>
						<Icon k={k} c="rgba(255,255,255,0.55)" />
						<div style={{flex: 1, color: 'rgba(255,255,255,0.55)', ...F(800, 64, {letterSpacing: '-0.02em', textDecoration: 'line-through', textDecorationColor: RED, textDecorationThickness: 7})}}>{t}</div>
						<Check c={RED} />
					</div>
				))}
				<div style={{display: 'flex', alignItems: 'center', gap: 28, marginTop: 30, padding: '26px 28px', borderRadius: 22, background: MINT}}>
					<Icon k="ai" c={TEAL} />
					<div style={{flex: 1, color: TEAL, ...F(900, 64, {letterSpacing: '-0.02em'})}}>tất cả bằng AI</div>
					<Check on c={TEAL} />
				</div>
			</div>
			{o !== 'M2' && <div style={{position: 'absolute', left: 90, top: 1460, color: 'rgba(255,255,255,0.5)', ...F(400, 34)}}>level 2 · commercial</div>}
		</AbsoluteFill>
	);
};

/* Level 3: TVC chủ lực ở giữa, toả ra các nền tảng */
const PLAT = ['TikTok', 'Reels', 'YouTube', 'Facebook', 'Website', 'OOH'];
const Hub: React.FC<{o: Opt}> = ({o}) => {
	const cx = 540, cy = 900, R = 330;
	return (
		<AbsoluteFill>
			{o === 'M1' ? <><AbsoluteFill style={{background: TEAL}} /><Grid /></> : o === 'M2' ? <Aroll src="raw_41.png" blur={30} dim={0.8} /> : <AbsoluteFill style={{background: 'radial-gradient(55% 40% at 50% 47%, rgba(6,50,58,0.85) 0%, rgba(1,10,13,0) 70%)'}} />}
			<div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', color: MINT, ...F(700, 34, {letterSpacing: '0.24em'})}}>LEVEL 3 · CHIẾN DỊCH</div>
			<svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
				{PLAT.map((_, i) => { const a = (-90 + i * 60) * Math.PI / 180; return <line key={i} x1={cx} y1={cy} x2={cx + R * Math.cos(a)} y2={cy + R * Math.sin(a)} stroke={MINT} strokeOpacity={0.55} strokeWidth={3} strokeDasharray={o === 'M1' ? '10 12' : undefined} />; })}
				<circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth={2} />
			</svg>
			{PLAT.map((p, i) => { const a = (-90 + i * 60) * Math.PI / 180; return (
				<div key={p} style={{position: 'absolute', left: cx + R * Math.cos(a) - 105, top: cy + R * Math.sin(a) - 46, width: 210, height: 92, display: 'flex', alignItems: 'center', justifyContent: 'center', color: WHITE, ...F(700, 34), ...panel(o), borderRadius: 999}}>{p}</div>
			); })}
			<div style={{position: 'absolute', left: cx - 170, top: cy - 120, width: 340, height: 240, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderRadius: 34, background: MINT, boxShadow: o === 'M1' ? 'none' : '0 0 60px rgba(0,247,169,0.5)'}}>
				<div style={{color: TEAL, ...F(900, 96, {letterSpacing: '-0.03em'})}}>TVC</div>
				<div style={{color: TEAL, ...F(700, 30, {marginTop: 8, letterSpacing: '0.1em'})}}>CHỦ LỰC</div>
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 1340, textAlign: 'center', color: WHITE, ...F(400, 50)}}>đồng bộ <span style={F(900, 50, {color: MINT})}>hình ảnh</span> & <span style={F(900, 50, {color: MINT})}>thông điệp</span></div>
		</AbsoluteFill>
	);
};

/* M3: lớp three.js phía sau — sàn lưới mint phối cảnh + hạt bụi sáng, cho chiều sâu thật */
const Depth3D: React.FC = () => {
	const f = useCurrentFrame();
	const dots = React.useMemo(() => Array.from({length: 140}, (_, i) => { const s = Math.sin(i * 12.9898) * 43758.5453; const r = s - Math.floor(s); const t = Math.sin(i * 78.233) * 12345.678; const q = t - Math.floor(t); return [(r - 0.5) * 16, (q - 0.5) * 22, -2 - ((r * 7 + q * 3) % 1) * 14] as [number, number, number]; }), []);
	return (
		<ThreeCanvas width={1080} height={1920} camera={{fov: 40, position: [0, 0.6 + f * 0.02, 9]}} style={{position: 'absolute', inset: 0}}>
			<gridHelper args={[60, 60, '#00F7A9', '#0B5A57']} position={[0, -5.2, -6]} />
			<gridHelper args={[60, 60, '#00F7A9', '#0B5A57']} position={[0, 7.5, -6]} />
			{dots.map((p, i) => <mesh key={i} position={p}><sphereGeometry args={[0.03 + (i % 5) * 0.012, 8, 8]} /><meshBasicMaterial color={i % 7 === 0 ? '#EE254F' : '#00F7A9'} transparent opacity={0.35 + (i % 4) * 0.12} /></mesh>)}
		</ThreeCanvas>
	);
};

export const Look: React.FC<{opt: Opt}> = ({opt}) => {
	useFonts();
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: DEEP, overflow: 'hidden'}}>
			{opt === 'M3' && <AbsoluteFill style={{background: DEEP}}><Depth3D /></AbsoluteFill>}
			<AbsoluteFill style={opt === 'M3' ? {mixBlendMode: 'normal'} : undefined}>
				{f === 0 ? <LevelCard o={opt} /> : f === 1 ? <Level2 o={opt} /> : <Hub o={opt} />}
			</AbsoluteFill>
			{opt === 'M3' && f !== 1 ? null : null}
		</AbsoluteFill>
	);
};
