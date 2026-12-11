// AIMM · 4 LEVEL (clone style ref 120 @bohdanmotion "Sume Director Studio") — STORYBOARD + TỜ SO MÀU (mockup tĩnh, chưa animate).
// Bản dựng thật làm bằng After Effects (Việt chọn). Ở đây chỉ để Việt duyệt bố cục + phối màu: mỗi frame = 1 khung storyboard.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Img, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

/* ───────── font ───────── */
const FACES: [string, string, string, string?][] = [
	['Brico', 'BRICOLAGEGROTESQUE_24PT-MEDIUM.TTF', '500'], ['Brico', 'BRICOLAGEGROTESQUE_24PT-BOLD.TTF', '700'], ['Brico', 'BRICOLAGEGROTESQUE_24PT-EXTRABOLD.TTF', '800'],
	['BricoSC', 'BRICOLAGEGROTESQUE_24PT_SEMICONDENSED-BOLD.TTF', '700'],
	['Play', 'PlayfairDisplay-Italic.ttf', '400', 'italic'], ['Play', 'PlayfairDisplay-SemiBoldItalic.ttf', '600', 'italic'],
	['SFPD', 'SF-Pro-Display-Regular.otf', '400'], ['SFPD', 'SF-Pro-Display-Medium.otf', '500'], ['SFPD', 'SF-Pro-Display-Semibold.otf', '600'], ['SFPD', 'SF-Pro-Display-Heavy.otf', '800'],
];
let fp: Promise<unknown> | null = null;
const useFonts = () => {
	const [ok, setOk] = useState(false);
	const [h] = useState(() => delayRender('fonts'));
	useEffect(() => {
		(fp ??= Promise.all(FACES.map(([fam, file, w, st]) => new FontFace(fam, `url(${staticFile('fonts/' + file)})`, {weight: w, style: st ?? 'normal'}).load().then((f) => (document.fonts as unknown as {add: (x: FontFace) => void}).add(f)))))
			.catch((e) => console.error(e))
			.then(() => { setOk(true); continueRender(h); });
	}, [h]);
	return ok;
};
const BR = (w: number, px: number): React.CSSProperties => ({fontFamily: 'Brico', fontWeight: w, fontSize: px});
const SF = (w: number, px: number): React.CSSProperties => ({fontFamily: 'SFPD', fontWeight: w, fontSize: px});

/* ───────── 3 bộ màu để Việt chọn ───────── */
export type PalKey = 'A' | 'B' | 'C';
type Pal = {name: string; bg: string; bg2: string; glow: string; ink: string; ink2: string; hi: string; fill: string; onFill: string; acc2: string; sky?: boolean; bgWord: string};
export const PALS: Record<PalKey, Pal> = {
	// A: nền băng của ref + nhấn chanh / hồng của bộ chữ 4 level AIMM
	A: {name: 'A · Băng + chanh / hồng AIMM', bg: '#F2F7FB', bg2: '#D6E9F8', glow: 'rgba(110,175,250,0.32)', ink: '#0B1116', ink2: '#5A6670', hi: '#E8306F', fill: '#D2F53A', onFill: '#0B1116', acc2: '#E8306F', bgWord: 'rgba(120,170,220,0.16)'},
	// B: giữ y ref (trắng băng + xanh dương sáng, cam chỉ cho huy hiệu)
	B: {name: 'B · Y ref xanh dương', bg: '#F3F8FC', bg2: '#D2EAFB', glow: 'rgba(26,163,245,0.30)', ink: '#0A0E13', ink2: '#5C6872', hi: '#1AA3F5', fill: '#1AA3F5', onFill: '#FFFFFF', acc2: '#FF7A1A', bgWord: 'rgba(26,163,245,0.10)'},
	// C: MagentX — trắng ngà ↔ trời thật, mint + đỏ (như HỎI THĂM / TRAM 4)
	C: {name: 'C · MagentX mint + đỏ, trắng ngà ↔ trời', bg: '#F6F9F8', bg2: '#CFE3F3', glow: 'rgba(0,247,169,0.22)', ink: '#07211F', ink2: '#5E7873', hi: '#007A55', fill: '#00F7A9', onFill: '#07211F', acc2: '#EE254F', sky: true, bgWord: 'rgba(7,33,31,0.06)'},
};

/* ───────── khối dùng chung ───────── */
const img = (f: string) => staticFile(`img/${f}`);
/** Ayni (ảnh chân dung có sẵn; sheet toàn thân bị cắt đầu theo chuẩn character sheet) — <Img> để render chờ ảnh tải */
const Ayni: React.FC<{w: number; h: number; style?: React.CSSProperties}> = ({w, h, style}) => (
	<div style={{position: 'absolute', width: w, height: h, overflow: 'hidden', background: '#E9EEF2', ...style}}>
		<Img src={img('ayni_face1.png')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 25%'}} />
	</div>
);
const LOGO_L = 'brand/aimm_logo_dark.png'; // chữ đen — nền sáng (bản chữ trắng brand/aimm_logo.png cho nền tối)
const SH = '0 2px 4px rgba(10,30,60,0.08), 0 24px 60px rgba(10,30,60,0.18)';
const Bg: React.FC<{p: Pal; word?: string; sky?: boolean}> = ({p, word, sky}) => (
	<AbsoluteFill style={{background: p.bg, overflow: 'hidden'}}>
		{sky && p.sky ? <Img src={img('sky_T2.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(0.85) brightness(1.05)'}} /> : null}
		<AbsoluteFill style={{background: `radial-gradient(55% 60% at 85% 10%, ${p.glow}, transparent 70%), radial-gradient(50% 55% at 10% 95%, ${p.glow}, transparent 70%), linear-gradient(180deg, transparent 40%, ${p.bg2}66 100%)`}} />
		{word ? <div style={{position: 'absolute', left: -20, top: -60, ...BR(800, 330), letterSpacing: '-0.04em', color: p.bgWord, whiteSpace: 'nowrap'}}>{word}</div> : null}
	</AbsoluteFill>
);
const Foot: React.FC<{src: string; style?: React.CSSProperties; r?: number; tint?: string; pos?: string}> = ({src, style, r = 0, tint, pos = 'center'}) => (
	<div style={{position: 'absolute', overflow: 'hidden', borderRadius: r, ...style}}>
		<Img src={src} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}} />
		{tint ? <AbsoluteFill style={{background: tint, mixBlendMode: 'color'}} /> : null}
	</div>
);
/** nhãn "cảnh này sẽ gen / lấy từ đâu" — chỉ có trong storyboard (bản phác sketch tắt nhãn) */
const BareCtx = React.createContext(false);
const Tag: React.FC<{t: string; x?: number; y?: number}> = ({t, x = 28, y = 1018}) => React.useContext(BareCtx) ? null : (
	<div style={{position: 'absolute', left: x, top: y, padding: '6px 12px', borderRadius: 8, background: 'rgba(0,0,0,0.62)', color: '#FFE45C', ...SF(600, 20), letterSpacing: '0.01em'}}>{t}</div>
);
const Pill: React.FC<{p: Pal; t: string; x: number; y: number; dark?: boolean}> = ({p, t, x, y, dark}) => (
	<div style={{position: 'absolute', left: x, top: y, padding: '10px 20px', borderRadius: 999, background: p.fill, color: p.onFill, ...BR(800, 26), letterSpacing: '0.02em', boxShadow: dark ? '0 8px 30px rgba(0,0,0,0.35)' : SH}}>{t}</div>
);
const Chip: React.FC<{p: Pal; t: string; on?: boolean}> = ({p, t, on}) => (
	<div style={{padding: '12px 22px', borderRadius: 999, background: on ? p.fill : 'rgba(255,255,255,0.85)', color: on ? p.onFill : p.ink, border: `1.5px solid ${on ? p.fill : 'rgba(10,30,60,0.12)'}`, ...SF(600, 24), boxShadow: on ? SH : 'none'}}>{t}</div>
);
const Cursor: React.FC<{x: number; y: number}> = ({x, y}) => (
	<svg width={44} height={52} style={{position: 'absolute', left: x, top: y, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))'}} viewBox="0 0 22 26"><path d="M2 2 L2 21 L7 16.5 L10.5 24 L13.5 22.7 L10 15.3 L17 15 Z" fill="#111" stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" /></svg>
);
const Brackets: React.FC<{x: number; y: number; w: number; h: number; c?: string}> = ({x, y, w, h, c = '#111'}) => {
	const L = 34, s = {position: 'absolute' as const, width: L, height: L, borderColor: c, borderStyle: 'solid', borderWidth: 0};
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
			<div style={{...s, left: 0, top: 0, borderLeftWidth: 4, borderTopWidth: 4}} />
			<div style={{...s, right: 0, top: 0, borderRightWidth: 4, borderTopWidth: 4}} />
			<div style={{...s, left: 0, bottom: 0, borderLeftWidth: 4, borderBottomWidth: 4}} />
			<div style={{...s, right: 0, bottom: 0, borderRightWidth: 4, borderBottomWidth: 4}} />
		</div>
	);
};
const Glass: React.FC<{style: React.CSSProperties; dark?: boolean; children?: React.ReactNode}> = ({style, dark, children}) => (
	<div style={{position: 'absolute', borderRadius: 26, background: dark ? 'rgba(18,24,32,0.62)' : 'rgba(255,255,255,0.55)', backdropFilter: 'blur(26px) saturate(1.3)', border: `1.5px solid ${dark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.9)'}`, boxShadow: '0 20px 60px rgba(10,30,60,0.22)', ...style}}>{children}</div>
);
const Card: React.FC<{src: string; x: number; y: number; w: number; h: number; rot?: number; label?: string; p: Pal}> = ({src, x, y, w, h, rot = 0, label, p}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)`, borderRadius: 22, background: '#fff', padding: 8, boxShadow: SH}}>
		<div style={{width: '100%', height: '100%', borderRadius: 15, overflow: 'hidden'}}><Img src={img(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>
		{label ? <div style={{position: 'absolute', left: 18, bottom: -22, padding: '8px 16px', borderRadius: 999, background: '#fff', color: p.ink, ...SF(600, 22), boxShadow: SH}}>{label}</div> : null}
	</div>
);
/** chữ X MagentX 3 mảnh (polygon thật) */
const useX = () => {
	const [poly, setPoly] = useState<number[][][] | null>(null);
	const [h] = useState(() => delayRender('x'));
	useEffect(() => {
		fetch(staticFile('brand/magentx-x.poly.json')).then((r) => r.json()).then((j) => {
			const [x0, y0, x1, y1] = j.bbox as number[]; const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, sz = Math.max(x1 - x0, y1 - y0);
			setPoly((j.polys as {pts: number[][]; hole?: boolean}[]).filter((q) => !q.hole).map((q) => q.pts.map(([x, y]) => [(x - cx) / sz, (y - cy) / sz])));
		}).catch(() => setPoly([])).finally(() => continueRender(h));
	}, [h]);
	return poly;
};
const XMark: React.FC<{poly: number[][][] | null; cx: number; cy: number; k: number; c1: string; c2: string; rot?: number}> = ({poly, cx, cy, k, c1, c2, rot = 0}) => !poly ? null : (
	<svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: 'drop-shadow(0 18px 30px rgba(10,30,60,0.35))', transform: `rotate(${rot}deg)`, transformOrigin: `${cx}px ${cy}px`}}>
		<defs><linearGradient id="xg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></linearGradient></defs>
		<path d={poly.map((q) => 'M' + q.map(([x, y]) => `${(cx + x * k).toFixed(1)},${(cy + y * k).toFixed(1)}`).join('L') + 'Z').join(' ')} fill="url(#xg)" stroke="rgba(255,255,255,0.7)" strokeWidth={3} />
	</svg>
);
const Strip: React.FC<{p: Pal; items: [string, string][]; x: number; y: number; sel: number; tw?: number}> = ({p, items, x, y, sel, tw = 210}) => (
	<div style={{position: 'absolute', left: x, top: y, display: 'flex', gap: 14}}>
		{items.map(([s, l], i) => (
			<div key={s} style={{width: tw, borderRadius: 14, padding: 5, background: i === sel ? p.fill : 'rgba(255,255,255,0.9)', boxShadow: SH}}>
				<div style={{height: tw * 0.56, borderRadius: 10, overflow: 'hidden'}}><Img src={img(s)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>
				<div style={{padding: '6px 6px 2px', color: i === sel ? p.onFill : '#1a222a', ...SF(600, 18), whiteSpace: 'nowrap'}}>{l}</div>
			</div>
		))}
	</div>
);
const Price: React.FC<{p: Pal; lv: string; name: string; now: string; old: string; hl?: boolean; x: number; y: number}> = ({p, lv, name, now, old, hl, x, y}) => (
	<div style={{position: 'absolute', left: x, top: y, width: 390, height: 360, borderRadius: 28, background: hl ? p.fill : 'rgba(255,255,255,0.82)', border: `1.5px solid ${hl ? p.fill : 'rgba(255,255,255,0.95)'}`, boxShadow: SH, padding: '30px 30px'}}>
		<div style={{color: hl ? p.onFill : p.ink2, ...SF(600, 24), letterSpacing: '0.04em'}}>{lv}</div>
		<div style={{color: hl ? p.onFill : p.ink, ...BR(800, 38), letterSpacing: '-0.02em', lineHeight: 1.05, marginTop: 8, height: 84}}>{name}</div>
		<div style={{color: hl ? p.onFill : p.hi, ...BR(800, 74), letterSpacing: '-0.04em', marginTop: 40}}>{now}</div>
		<div style={{color: hl ? p.onFill : p.ink2, ...SF(500, 26), textDecoration: 'line-through', opacity: 0.75}}>{old}</div>
	</div>
);

/* ───────── 15 khung storyboard (16:9) ───────── */
type PF = React.FC<{p: Pal; X: number[][][] | null}>;
const P01: PF = () => (
	<AbsoluteFill style={{background: '#000'}}>
		<Foot src={img('hieu_face.png')} style={{inset: 0}} pos="50% 35%" tint="rgba(20,60,110,0.35)" />
		<Tag t="GEN · hook điện ảnh 3 shot: anh Hiếu giữa phố đêm, đám đông ngước nhìn → góc thấp → lao về phía máy" />
	</AbsoluteFill>
);
const P02: PF = ({p, X}) => (
	<AbsoluteFill>
		<Bg p={p} />
		<div style={{position: 'absolute', left: 210, top: 120, width: 1500, height: 840, borderRadius: 26, background: '#14181E', boxShadow: SH, overflow: 'hidden'}}>
			<div style={{height: 54, display: 'flex', alignItems: 'center', gap: 10, padding: '0 22px', color: '#aab4bf', ...SF(500, 20)}}><span style={{width: 13, height: 13, borderRadius: 7, background: '#ff5f57'}} /><span style={{width: 13, height: 13, borderRadius: 7, background: '#febc2e'}} /><span style={{width: 13, height: 13, borderRadius: 7, background: '#28c840'}} /><span style={{marginLeft: 18}}>hook_v3.mp4 · 100% AI</span></div>
			<Foot src={img('hieu_face.png')} style={{left: 22, top: 54, width: 1456, height: 640}} r={10} pos="50% 35%" tint="rgba(20,60,110,0.35)" />
			{[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 22 + i * 30, top: 712 + i * 38, width: 1100 - i * 260, height: 26, borderRadius: 6, background: ['#3b82f6', '#a855f7', '#22c55e'][i], opacity: 0.75}} />)}
		</div>
		<Pill p={p} t="100% AI" x={1500} y={96} />
		<XMark poly={X} cx={1610} cy={760} k={250} c1={p.fill} c2={p.hi} rot={-14} />
		<Tag t="Máy lùi: cảnh hook nằm trong cửa sổ dựng → logo X MagentX 3D bay vào (thay linh vật của ref)" />
	</AbsoluteFill>
);
const P03: PF = ({p}) => (
	<AbsoluteFill>
		<Bg p={p} />
		{Array.from({length: 8 * 14}, (_, i) => {
			const cx = i % 14, cy = Math.floor(i / 14), h = Math.abs(Math.sin(i * 12.9898) * 43758.5) % 1;
			return <div key={i} style={{position: 'absolute', left: cx * 140 - 20, top: cy * 140 - 20, width: 150, height: 150, background: h > 0.55 ? p.glow.replace(/[\d.]+\)$/, `${0.25 + 0.5 * h})`) : 'rgba(255,255,255,0.55)', filter: 'blur(14px)'}} />;
		})}
		<Glass style={{left: 610, top: 380, width: 700, height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={staticFile(LOGO_L)} style={{height: 230}} /></Glass>
		<Tag t="Cảnh tan thành kính mờ ô pixel → logo AI Media Mastery (y ref 4,0 s)" />
	</AbsoluteFill>
);
const P04: PF = ({p}) => (
	<AbsoluteFill>
		<Bg p={p} word="MASTERY" />
		<div style={{position: 'absolute', left: 120, top: 300, ...BR(800, 168), letterSpacing: '-0.05em', lineHeight: 0.9, color: p.hi}}>AI Media<br />Mastery</div>
		<div style={{position: 'absolute', left: 126, top: 640, ...BR(800, 64), letterSpacing: '-0.03em', color: p.ink}}>4 Level. <span style={{fontFamily: 'Play', fontStyle: 'italic', fontWeight: 600}}>1 lộ trình.</span></div>
		<div style={{position: 'absolute', left: 128, top: 760, display: 'flex', gap: 12}}>{['Foundation', 'Creator & Commercial', 'Brand Production', 'High Level'].map((t, i) => <Chip key={t} p={p} t={`0${i + 1} · ${t}`} on={false} />)}</div>
		<Card p={p} src="S05.jpg" x={1180} y={110} w={300} h={190} rot={-3} />
		<Card p={p} src="S13.jpg" x={1520} y={170} w={330} h={210} rot={4} />
		<Card p={p} src="S43.jpg" x={1250} y={400} w={260} h={170} rot={2} />
		<Card p={p} src="S18.jpg" x={1560} y={460} w={280} h={180} rot={-4} />
		<Card p={p} src="S41.jpg" x={1300} y={700} w={330} h={210} rot={-2} />
		<Tag t="Tiêu đề editorial + collage showcase học viên (y ref 5,0–6,5 s); chữ nền khổng lồ mờ" />
	</AbsoluteFill>
);
const Hero: React.FC<{p: Pal; lv: string; h1: React.ReactNode; who: string; chips: string[]; sel: number; children?: React.ReactNode; word: string}> = ({p, lv, h1, who, chips, sel, children, word}) => (
	<AbsoluteFill>
		<Bg p={p} word={word} sky />
		<Pill p={p} t={lv} x={120} y={250} />
		<div style={{position: 'absolute', left: 116, top: 340, ...BR(800, 112), letterSpacing: '-0.045em', lineHeight: 0.98, color: p.ink}}>{h1}</div>
		<div style={{position: 'absolute', left: 122, top: 620, width: 760, ...SF(500, 32), lineHeight: 1.3, color: p.ink2}}><b style={{color: p.ink, fontWeight: 700}}>Dành cho: </b>{who}</div>
		<div style={{position: 'absolute', left: 120, top: 760, display: 'flex', gap: 14}}>{chips.map((c, i) => <Chip key={c} p={p} t={c} on={i === sel} />)}</div>
		{children}
	</AbsoluteFill>
);
const P05: PF = ({p}) => (
	<Hero p={p} lv="LEVEL 1 · FOUNDATION" word="FOUNDATION" h1={<>Video AI đầu tiên<br />của <span style={{color: p.hi}}>chính bạn.</span></>} who="người mới, muốn hiểu đúng AI Media trước khi học sâu. 2 buổi online." chips={['Ảnh chân thật', 'Giữ nhân vật', 'Điều khiển video']} sel={1}>
		<Ayni w={600} h={820} style={{left: 1150, top: 120, borderRadius: 18, boxShadow: SH}} />
		<Brackets x={1130} y={100} w={640} h={860} />
		<div style={{position: 'absolute', left: 1180, top: 975, width: 540, height: 4, background: 'repeating-linear-gradient(90deg, #111 0 2px, transparent 2px 18px)'}} />
		<Cursor x={520} y={790} />
		<Tag t="Thành viên A · bấm chip 'Giữ nhân vật' → cắt nhanh 4 góc máy (y ref 'Set your camera.')" />
	</Hero>
);
const P06: PF = ({p}) => (
	<AbsoluteFill>
		<Bg p={p} />
		<div style={{position: 'absolute', left: 660, top: 640, width: 600, height: 120, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(10,30,60,0.35), transparent)', filter: 'blur(10px)'}} />
		<div style={{position: 'absolute', left: 700, top: 560, width: 520, height: 110, transform: 'perspective(900px) rotateX(58deg)', background: 'linear-gradient(180deg,#F9FBFC,#DDE6EC)', borderRadius: 8, boxShadow: '0 30px 0 #8a6b4c'}} />
		<Ayni w={300} h={500} style={{left: 810, top: 120, borderRadius: 12, background: 'transparent', mixBlendMode: 'multiply'}} />
		<Glass style={{left: 610, top: 800, width: 700, height: 76, display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px', color: p.ink, ...SF(600, 24)}}><span>Lens</span><div style={{flex: 1, height: 6, borderRadius: 3, background: `linear-gradient(90deg, ${p.fill} 0 45%, rgba(10,30,60,0.15) 45%)`}} /><span>35 mm</span></Glass>
		<Tag t="Diorama: thành viên A trên khối sàn nổi, máy xoay quanh + thanh Lens (y ref 10–11,7 s) — dựng 3D trong AE" />
	</AbsoluteFill>
);
const P07: PF = ({p}) => (
	<AbsoluteFill style={{background: '#000'}}>
		<Foot src={img('S04.jpg')} style={{inset: 0}} />
		<AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(0,0,0,0.45), transparent 55%)'}} />
		<div style={{position: 'absolute', left: 120, top: 380, ...BR(800, 92), letterSpacing: '0.04em', color: '#fff', textShadow: '0 6px 30px rgba(0,0,0,0.4)'}}>MỘT SẢN PHẨM.</div>
		<Pill p={p} t="LEVEL 2 · CREATOR & COMMERCIAL" x={120} y={290} dark />
		<Strip p={p} x={330} y={800} sel={1} tw={230} items={[['S02.jpg', 'Product Proof'], ['S04.jpg', 'Daily Lifestyle'], ['S38.jpg', 'UGC'], ['S09.jpg', 'Unbox'], ['S20.jpg', 'Problem–Solution']]} />
		<Tag t="Cùng 1 sản phẩm, đổi tuyến content theo dải thumbnail (y ref 'One actor. Any scene.') — GEN sản phẩm AI nhãn MagentX + thành viên B" y={28} />
	</AbsoluteFill>
);
const P08: PF = ({p}) => (
	<AbsoluteFill>
		<Bg p={p} word="PERFORMANCE ADS" sky />
		<div style={{position: 'absolute', left: 116, top: 300, ...BR(800, 96), letterSpacing: '-0.045em', lineHeight: 1, color: p.ink}}>Mọi tuyến content.<br /><span style={{color: p.hi}}>Ra đơn mỗi ngày.</span></div>
		<div style={{position: 'absolute', left: 122, top: 540, width: 700, ...SF(500, 30), lineHeight: 1.3, color: p.ink2}}><b style={{color: p.ink}}>Dành cho: </b>seller, creator làm content bán hàng mỗi ngày. 2 buổi online.</div>
		<div style={{position: 'absolute', left: 120, top: 680, display: 'flex', gap: 14}}><Chip p={p} t="AI Hook Ads · 3 giây đầu" on /><Chip p={p} t="5 skill Performance Ads" /></div>
		<Card p={p} src="S02.jpg" x={1020} y={220} w={760} h={430} />
		<div style={{position: 'absolute', left: 1080, top: 700, padding: '16px 26px', borderRadius: 18, background: '#fff', boxShadow: SH, color: p.ink, ...SF(600, 26)}}>Case Feaer · <b style={{color: p.acc2}}>88 đơn</b> / 9,9 triệu ads</div>
		<Tag t="Khung co thành thẻ trên nền chữ khổng lồ (y ref 'CONSISTENT'); số Feaer lấy từ web" />
	</AbsoluteFill>
);
const P09: PF = ({p}) => (
	<AbsoluteFill>
		<Bg p={p} word="BRAND" />
		{Array.from({length: 6 * 14}, (_, i) => { const h = Math.abs(Math.sin(i * 7.31) * 9137.2) % 1; return <div key={i} style={{position: 'absolute', left: (i % 14) * 140, top: Math.floor(i / 14) * 180, width: 150, height: 190, background: h > 0.6 ? p.glow : 'transparent', filter: 'blur(18px)'}} />; })}
		<Pill p={p} t="LEVEL 3 · BRAND PRODUCTION" x={120} y={150} />
		<div style={{position: 'absolute', left: 116, top: 240, ...BR(800, 96), letterSpacing: '-0.045em', lineHeight: 1, color: p.ink}}>1 brief. <span style={{color: p.hi}}>Trọn bộ media</span><br />đúng nhận diện.</div>
		<Glass dark style={{left: 360, top: 560, width: 1200, height: 170, padding: '30px 36px'}}>
			<div style={{color: '#E9EEF3', ...SF(500, 32)}}>Brief: ra mắt BST mới — catalog, product film, TVC</div>
			<div style={{display: 'flex', gap: 26, marginTop: 30, color: '#9fb0bf', ...SF(500, 22)}}><span>▮ Seedance 2.5</span><span>▭ 16:9</span><span>1080p</span><span>· 3 phiên bản</span></div>
			<div style={{position: 'absolute', right: 30, top: 50, padding: '18px 34px', borderRadius: 16, background: p.fill, color: p.onFill, ...SF(800, 28)}}>Generate</div>
		</Glass>
		<Cursor x={1470} y={640} />
		<div style={{position: 'absolute', left: 122, top: 800, width: 900, ...SF(500, 30), color: p.ink2}}><b style={{color: p.ink}}>Dành cho: </b>agency, brand, freelancer làm media cho thương hiệu. Hybrid: Zoom + 2 ngày offline.</div>
		<Tag t="Thanh prompt kính → bấm Generate (gợn) → cảnh hoá kính mờ (y ref 21–25 s)" />
	</AbsoluteFill>
);
const P10: PF = ({p}) => (
	<AbsoluteFill>
		<Bg p={p} sky />
		<svg width={1920} height={1080} style={{position: 'absolute'}}><path d="M 540 540 C 700 400, 800 400, 960 540 S 1220 680, 1380 540" fill="none" stroke={p.ink2} strokeOpacity={0.35} strokeWidth={3} strokeDasharray="10 12" /></svg>
		<Card p={p} src="S06.jpg" x={190} y={300} w={460} h={560} label="Catalog" />
		<Card p={p} src="S32.jpg" x={730} y={260} w={460} h={560} label="Product film" />
		<Card p={p} src="S22.jpg" x={1270} y={300} w={460} h={560} label="TVC" />
		<div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', ...BR(800, 54), letterSpacing: '-0.03em', color: p.ink}}>10 skill AI for Branding</div>
		<Tag t="3 thẻ xoè ra = bài LEVEL 3 THẬT của học viên (không gen)" />
	</AbsoluteFill>
);
const P11: PF = ({p}) => (
	<AbsoluteFill style={{background: '#000'}}>
		<Foot src={img('hieu_face.png')} style={{inset: 0}} pos="50% 30%" tint="rgba(0,140,150,0.45)" />
		<AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(0,0,0,0.55), transparent 55%)'}} />
		<Pill p={p} t="LEVEL 4 · HIGH LEVEL — AI FILMMAKER" x={120} y={560} dark />
		<div style={{position: 'absolute', left: 116, top: 650, ...BR(800, 120), letterSpacing: '0.01em', lineHeight: 0.95, color: '#fff'}}>LÀM CHỦ<br /><span style={{color: p.fill}}>ÁNH SÁNG.</span></div>
		<div style={{position: 'absolute', left: 122, top: 920, ...SF(500, 28), color: 'rgba(255,255,255,0.85)'}}>Dành cho: người theo nghề AI Filmmaker · offline 4 ngày + mentor 1-1 12 tháng</div>
		<Tag t="GEN · cùng 1 cảnh, đổi ánh sáng 3 lần (teal → trung tính → vàng ấm cận) — y ref 'SHAPE THE LIGHT'" y={28} />
	</AbsoluteFill>
);
const P12: PF = ({p}) => {
	const sk = ['Art Direction', 'Storytelling', 'VFX', 'Cinematic AI Film', 'Premium AI TVC'];
	const cx = 1220, cy = 520, R = 300;
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<Foot src={img('S39.jpg')} style={{inset: 0}} />
			<div style={{position: 'absolute', left: cx - R, top: cy - R, width: 2 * R, height: 2 * R, borderRadius: '50%', background: 'rgba(18,24,32,0.62)', backdropFilter: 'blur(20px)', border: '1.5px solid rgba(255,255,255,0.18)'}} />
			<svg width={1920} height={1080} style={{position: 'absolute'}}>
				{sk.map((_, i) => { const a0 = -Math.PI / 2 + (i - 0.5) * (2 * Math.PI / 5), a1 = a0 + 2 * Math.PI / 5, r0 = 110; const P = (a: number, r: number) => `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`; return <path key={i} d={`M${P(a0, r0)} L${P(a0, R - 6)} A${R - 6},${R - 6} 0 0 1 ${P(a1, R - 6)} L${P(a1, r0)} A${r0},${r0} 0 0 0 ${P(a0, r0)}Z`} fill={i === 3 ? p.fill : 'transparent'} stroke="rgba(255,255,255,0.22)" strokeWidth={2} />; })}
			</svg>
			{sk.map((t, i) => { const a = -Math.PI / 2 + i * (2 * Math.PI / 5), r = 205; return <div key={t} style={{position: 'absolute', left: cx + r * Math.cos(a) - 110, top: cy + r * Math.sin(a) - 18, width: 220, textAlign: 'center', color: i === 3 ? p.onFill : '#fff', ...SF(600, 24)}}>{t}</div>; })}
			<div style={{position: 'absolute', left: cx - 100, top: cy - 100, width: 200, height: 200, borderRadius: '50%', overflow: 'hidden', border: '4px solid #fff'}}><Img src={img('hieu_face.png')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 30%'}} /></div>
			<div style={{position: 'absolute', left: 116, top: 700, ...BR(800, 96), letterSpacing: '-0.04em', lineHeight: 1, color: '#fff'}}>Đạo diễn<br /><span style={{color: p.fill}}>bằng AI.</span></div>
			<Tag t="Bánh xe 5 skill cao cấp (y ref 'Direct the emotion'); chọn skill nào, cảnh đổi theo skill đó" />
		</AbsoluteFill>
	);
};
const P13: PF = ({p}) => (
	<AbsoluteFill>
		<Bg p={p} word="ROADMAP" sky />
		<div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', ...BR(800, 84), letterSpacing: '-0.045em', color: p.ink}}>Bốn level. <span style={{color: p.hi}}>Một đường đi.</span></div>
		<Price p={p} lv="LEVEL 1" name="Foundation" now="999K" old="4.096K" x={150} y={380} />
		<Price p={p} lv="LEVEL 2" name="Creator & Commercial" now="5.900K" old="14.700K" x={570} y={380} />
		<Price p={p} lv="LEVEL 3" name="Brand Production" now="14.900K" old="38.700K" x={990} y={380} />
		<Price p={p} lv="LEVEL 4" name="High Level" now="29.900K" old="77.700K" x={1410} y={380} />
		<div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', ...SF(500, 30), color: p.ink2}}>Học xong level nào, học phí được trừ thẳng khi lên level sau.</div>
		<Tag t="4 thẻ giá bật lần lượt theo phách (giá theo web hôm nay — cần Việt xác nhận trước khi xuất)" />
	</AbsoluteFill>
);
const P14: PF = ({p}) => (
	<AbsoluteFill>
		<Bg p={p} word="COMBO" sky />
		<div style={{position: 'absolute', left: 120, top: 170, ...SF(600, 34), letterSpacing: '0.06em', color: p.ink2}}>COMBO LEVEL 1 + 2 + 3</div>
		<div style={{position: 'absolute', left: 110, top: 220, ...BR(800, 230), letterSpacing: '-0.055em', color: p.hi, lineHeight: 1}}>13.900K</div>
		<div style={{position: 'absolute', left: 124, top: 470, ...SF(500, 40), color: p.ink2}}>Mua lẻ <span style={{textDecoration: 'line-through', textDecorationColor: p.acc2, textDecorationThickness: 4}}>21.799K</span></div>
		<Foot src={img('S28.jpg')} style={{left: 1060, top: 250, width: 640, height: 330}} r={165} />
		<div style={{position: 'absolute', left: 1600, top: 520, padding: '12px 22px', borderRadius: 999, background: p.acc2, color: '#fff', ...SF(800, 28), boxShadow: SH}}>−7.899K</div>
		<div style={{position: 'absolute', left: 120, top: 620, display: 'flex', gap: 14}}><Chip p={p} t="Rẻ hơn mua riêng Level 3 (14.900K)" on /><Chip p={p} t="Tặng Bộ Skill Prompt AI nâng cao" /></div>
		<div style={{position: 'absolute', left: 124, top: 740, ...SF(500, 26), color: p.ink2}}>Giá tuần này · giới hạn chỗ mỗi khoá</div>
		<Tag t="Cú chốt giá (y ref '$0.5686/s' + giá gạch): combo to, giá lẻ gạch, huy hiệu tiết kiệm" />
	</AbsoluteFill>
);
const P15: PF = ({p}) => {
	const T: [string, number, number, number, number][] = [['S01.jpg', 120, 90, 250, 0.9], ['S13.jpg', 1500, 80, 300, 0.8], ['S21.jpg', 1560, 760, 280, 0.85], ['S17.jpg', 150, 780, 300, 0.75], ['S05.jpg', 520, 140, 170, 0.5], ['S43.jpg', 1260, 210, 180, 0.55], ['S38.jpg', 560, 820, 200, 0.6], ['S22.jpg', 1180, 860, 190, 0.55], ['S06.jpg', 1700, 420, 160, 0.45], ['S16.jpg', 60, 450, 170, 0.5]];
	return (
		<AbsoluteFill>
			<Bg p={p} sky />
			{T.map(([s, x, y, w, o]) => <div key={s} style={{position: 'absolute', left: x, top: y, width: w, height: w * 0.6, borderRadius: 12, overflow: 'hidden', boxShadow: SH, opacity: o, filter: o < 0.6 ? 'blur(2px)' : undefined}}><Img src={img(s)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>)}
			<Img src={staticFile(LOGO_L)} style={{position: 'absolute', left: 960 - 230, top: 250, width: 460}} />
			<div style={{position: 'absolute', left: 960 - 300, top: 660, width: 600, padding: '24px 0', borderRadius: 999, textAlign: 'center', background: p.fill, color: p.onFill, ...BR(800, 40), boxShadow: SH}}>Combo 3 Level · 13.900K</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 770, textAlign: 'center', ...SF(600, 28), color: p.ink}}>Nhắn Zalo tư vấn · hieuacademy.magentx.ai</div>
			<Tag t="Logo + thumbnail mọi cảnh bay quanh trong chiều sâu rồi tan (y ref 40–43 s) + CTA combo" />
		</AbsoluteFill>
	);
};
export const PANELS: PF[] = [P01, P02, P03, P04, P05, P06, P07, P08, P09, P10, P11, P12, P13, P14, P15];

/* ───────── 9:16 (3 khung mẫu: tiêu đề, hero level, combo) ───────── */
const V1: PF = ({p}) => (
	<AbsoluteFill>
		<Bg p={p} word="AIMM" />
		<div style={{position: 'absolute', left: 80, top: 380, ...BR(800, 150), letterSpacing: '-0.05em', lineHeight: 0.9, color: p.hi}}>AI Media<br />Mastery</div>
		<div style={{position: 'absolute', left: 84, top: 680, ...BR(800, 70), letterSpacing: '-0.03em', color: p.ink}}>4 Level. <span style={{fontFamily: 'Play', fontStyle: 'italic', fontWeight: 600}}>1 lộ trình.</span></div>
		<Card p={p} src="S05.jpg" x={90} y={900} w={430} h={270} rot={-3} />
		<Card p={p} src="S13.jpg" x={560} y={980} w={430} h={270} rot={4} />
		<Card p={p} src="S41.jpg" x={200} y={1300} w={460} h={290} rot={2} />
		<Tag t="9:16 · tiêu đề trên, collage dưới" x={40} y={1840} />
	</AbsoluteFill>
);
const V2: PF = ({p}) => (
	<AbsoluteFill>
		<Bg p={p} word="FOUNDATION" sky />
		<Ayni w={700} h={900} style={{left: 190, top: 160, borderRadius: 18, boxShadow: SH}} />
		<Brackets x={170} y={140} w={740} h={940} />
		<Pill p={p} t="LEVEL 1 · FOUNDATION" x={80} y={1150} />
		<div style={{position: 'absolute', left: 76, top: 1240, ...BR(800, 96), letterSpacing: '-0.045em', lineHeight: 1, color: p.ink}}>Video AI đầu tiên<br />của <span style={{color: p.hi}}>chính bạn.</span></div>
		<div style={{position: 'absolute', left: 82, top: 1470, width: 900, ...SF(500, 34), lineHeight: 1.3, color: p.ink2}}><b style={{color: p.ink}}>Dành cho: </b>người mới, muốn hiểu đúng AI Media trước khi học sâu.</div>
		<div style={{position: 'absolute', left: 80, top: 1620, display: 'flex', gap: 12, flexWrap: 'wrap', width: 940}}>{['Ảnh chân thật', 'Giữ nhân vật', 'Điều khiển video'].map((c, i) => <Chip key={c} p={p} t={c} on={i === 1} />)}</div>
		<Tag t="9:16 · hình trên, chữ dưới" x={40} y={1840} />
	</AbsoluteFill>
);
const V3: PF = ({p}) => (
	<AbsoluteFill>
		<Bg p={p} word="COMBO" sky />
		<Foot src={img('S28.jpg')} style={{left: 90, top: 260, width: 900, height: 460}} r={230} />
		<div style={{position: 'absolute', left: 80, top: 820, ...SF(600, 38), letterSpacing: '0.06em', color: p.ink2}}>COMBO LEVEL 1 + 2 + 3</div>
		<div style={{position: 'absolute', left: 70, top: 870, ...BR(800, 230), letterSpacing: '-0.055em', color: p.hi, lineHeight: 1}}>13.900K</div>
		<div style={{position: 'absolute', left: 84, top: 1120, ...SF(500, 44), color: p.ink2}}>Mua lẻ <span style={{textDecoration: 'line-through', textDecorationColor: p.acc2, textDecorationThickness: 4}}>21.799K</span></div>
		<div style={{position: 'absolute', left: 80, top: 1240, display: 'flex', flexDirection: 'column', gap: 16}}><Chip p={p} t="Rẻ hơn mua riêng Level 3" on /><Chip p={p} t="Tặng Bộ Skill Prompt AI nâng cao" /></div>
		<Tag t="9:16 · combo" x={40} y={1840} />
	</AbsoluteFill>
);
export const VPANELS: PF[] = [V1, V2, V3];

export const Board: React.FC<{pal: PalKey; vertical?: boolean; bare?: boolean}> = ({pal, vertical, bare}) => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const X = useX();
	const {width} = useVideoConfig();
	if (!ok) return <AbsoluteFill style={{background: '#fff'}} />;
	const list = vertical ? VPANELS : PANELS;
	const P = list[Math.min(list.length - 1, f)];
	return <BareCtx.Provider value={!!bare}><AbsoluteFill style={{width}}><P p={PALS[pal]} X={X} /></AbsoluteFill></BareCtx.Provider>;
};
