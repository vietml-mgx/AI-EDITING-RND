// AIMM · HỎI THĂM HỌC VIÊN — HƯỚNG MỚI v2 · STYLEFRAME (6 khung tĩnh, dựng bằng chính các khối sẽ animate)
// Style + DNA màu 90 % ref Higgsfield "Ads Studio · Ad Multiplier"; tone nền + UI theo web magentx.ai (trắng ngà lạnh ↔ bầu trời mây thật).
// Màu (Việt chọn C): MagentX = mint #00F7A9 · học viên / kết quả / cảm xúc = đỏ #EE254F. Font theo web: Bricolage Grotesque + Playfair nghiêng + chấm đỏ; chữ chat SF Pro.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Img, continueRender, delayRender, staticFile} from 'remotion';

export const W = 1920;
export const H = 1080;
export const C = {
	bg: '#F6F9F8', raise: '#FFFFFF', raise2: '#EAF1EE', line: 'rgba(7,33,31,0.09)', ink: '#07211F', ink2: '#5E7873',
	mint: '#00F7A9', mintText: '#007A55', mintInk: '#03251D', red: '#EE254F',
};
export const SH = '0 1px 2px rgba(7,33,31,0.05), 0 18px 44px rgba(7,33,31,0.12)';
export const SH_SKY = '0 2px 4px rgba(10,40,80,0.10), 0 26px 60px rgba(10,40,90,0.28)';

/* ───────── font ───────── */
const FACES: [string, string, string, string?][] = [
	['Brico', 'BRICOLAGEGROTESQUE_24PT-MEDIUM.TTF', '500'], ['Brico', 'BRICOLAGEGROTESQUE_24PT-BOLD.TTF', '700'], ['Brico', 'BRICOLAGEGROTESQUE_24PT-EXTRABOLD.TTF', '800'],
	['BricoSC', 'BRICOLAGEGROTESQUE_24PT_SEMICONDENSED-BOLD.TTF', '700'],
	['Play', 'PlayfairDisplay-Italic.ttf', '400', 'italic'], ['Play', 'PlayfairDisplay-SemiBoldItalic.ttf', '600', 'italic'],
	['SFPD', 'SF-Pro-Display-Regular.otf', '400'], ['SFPD', 'SF-Pro-Display-Medium.otf', '500'], ['SFPD', 'SF-Pro-Display-Semibold.otf', '600'], ['SFPD', 'SF-Pro-Display-Heavy.otf', '800'],
];
let fp: Promise<unknown> | null = null;
const loadFonts = () =>
	(fp ??= Promise.all(FACES.map(([fam, file, w, st]) => new FontFace(fam, `url(${staticFile('fonts/' + file)})`, {weight: w, style: st ?? 'normal'}).load().then((f) => (document.fonts as unknown as {add: (x: FontFace) => void}).add(f)))));
export const useFonts = () => {
	const [ok, setOk] = useState(false);
	const [h] = useState(() => delayRender('v2 fonts'));
	useEffect(() => {
		loadFonts().catch((e) => console.error(e)).then(() => { setOk(true); continueRender(h); });
	}, [h]);
	return ok;
};
export const BR = (w: number, px: number) => ({fontFamily: 'Brico', fontWeight: w, fontSize: px});
export const SF = (w: number, px: number) => ({fontFamily: 'SFPD, "Segoe UI Emoji"', fontWeight: w, fontSize: px});

/* ───────── nền ───────── */
export const Grain: React.FC<{o?: number; seed?: number}> = ({o = 0.07, seed = 3}) => (
	<svg width={W} height={H} style={{position: 'absolute', inset: 0, mixBlendMode: 'overlay', opacity: o, pointerEvents: 'none'}}>
		<filter id={`g${seed}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={seed} /><feColorMatrix type="saturate" values="0" /></filter>
		<rect width="100%" height="100%" filter={`url(#g${seed})`} />
	</svg>
);
/** bầu trời thật (Pexels) chỉnh về tone pastel như section AI Studio của web */
export const Sky: React.FC<{src: string; blur?: number; y?: number; s?: number}> = ({src, blur = 0, y = 0, s = 1.06}) => (
	<AbsoluteFill style={{overflow: 'hidden', background: '#BFD9F2'}}>
		<Img src={staticFile(src)} style={{position: 'absolute', width: W * s, height: H * s, left: (W - W * s) / 2, top: (H - H * s) / 2 + y, objectFit: 'cover', filter: `saturate(0.82) brightness(1.06) contrast(0.94) blur(${blur}px)`}} />
		<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(46,143,216,0.10) 0%, rgba(191,217,242,0.0) 45%, rgba(255,255,255,0.20) 100%)'}} />
	</AbsoluteFill>
);
export const Light: React.FC = () => (
	<AbsoluteFill style={{background: C.bg}}>
		<AbsoluteFill style={{background: 'radial-gradient(60% 55% at 78% 18%, rgba(0,247,169,0.10), transparent 70%), radial-gradient(50% 50% at 12% 90%, rgba(238,37,79,0.06), transparent 70%)'}} />
	</AbsoluteFill>
);

/* ───────── khối UI ───────── */
export const Sticker: React.FC<{t: string; red?: boolean; px?: number; rot?: number; style?: React.CSSProperties}> = ({t, red, px = 40, rot = -7, style}) => (
	<div style={{position: 'absolute', transform: `rotate(${rot}deg)`, ...style}}>
		<div style={{...BR(800, px), fontStyle: 'italic', letterSpacing: '-0.02em', lineHeight: 1, padding: `${px * 0.2}px ${px * 0.42}px ${px * 0.24}px`, borderRadius: px * 0.32, background: red ? C.red : C.mint, color: red ? '#fff' : C.mintInk, transform: 'skewX(-9deg)', boxShadow: '0 6px 18px rgba(7,33,31,0.18)'}}>{t}</div>
	</div>
);
export const Pill: React.FC<{t: string; dot?: string; dark?: boolean; style?: React.CSSProperties}> = ({t, dot = C.red, dark = true, style}) => (
	<div style={{position: 'absolute', display: 'flex', alignItems: 'center', gap: 8, padding: '7px 13px 7px 11px', borderRadius: 999, background: dark ? 'rgba(7,33,31,0.62)' : 'rgba(255,255,255,0.92)', backdropFilter: 'blur(6px)', ...BR(700, 13), letterSpacing: '0.14em', textTransform: 'uppercase', color: dark ? '#fff' : C.ink, ...style}}>
		<span style={{width: 7, height: 7, borderRadius: 7, background: dot}} />{t}
	</div>
);
/** thẻ ảnh viền trắng kiểu web (lookbook) */
export const Card: React.FC<{img: string; w: number; h: number; x: number; y: number; z?: number; rx?: number; ry?: number; rz?: number; label?: string; labelO?: number; dot?: string; blur?: number; border?: number; o?: number}> = ({img, w, h, x, y, z = 0, rx = 0, ry = 0, rz = 0, label, labelO = 1, dot, blur = 0, border = 9, o = 1}) => (
	<div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `translateZ(${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`, filter: blur ? `blur(${blur}px)` : undefined, opacity: o}}>
		<div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#fff', padding: border, boxShadow: SH_SKY}}>
			<div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 11, overflow: 'hidden'}}>
				<Img src={staticFile(img)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
				{label && labelO > 0.01 ? <Pill t={label} dot={dot} style={{left: 10, bottom: 10, fontSize: 11, padding: '5px 10px 5px 9px', opacity: labelO}} /> : null}
			</div>
		</div>
	</div>
);
/** logo MagentX X đỏ: dark = Logo-59 (chữ teal, nền sáng) · không dark = Logo-58 (chữ trắng, nền tối / trời). h = chiều cao px */
export const MXLogo: React.FC<{dark?: boolean; h: number; style?: React.CSSProperties}> = ({dark, h, style}) => <Img src={staticFile(dark ? 'brand/Logo-59_crop.png' : 'brand/Logo-58_crop.png')} style={{position: 'absolute', height: h, width: h * 4.4, ...style}} />;

/* chữ tiêu đề kiểu web: Bricolage ExtraBold + Playfair nghiêng + chấm đỏ */
export const Title: React.FC<{a: string; em: string; px: number; color?: string; emColor?: string; style?: React.CSSProperties}> = ({a, em, px, color = '#fff', emColor = C.mint, style}) => (
	<div style={{position: 'absolute', whiteSpace: 'nowrap', ...BR(800, px), letterSpacing: '-0.035em', lineHeight: 0.95, color, ...style}}>
		{a} <span style={{fontFamily: 'Play', fontStyle: 'italic', fontWeight: 600, letterSpacing: '-0.01em', color: emColor}}>{em}</span><span style={{color: C.red}}>.</span>
	</div>
);
export const Kicker: React.FC<{t: string; color?: string; style?: React.CSSProperties}> = ({t, color = 'rgba(255,255,255,0.9)', style}) => (
	<div style={{position: 'absolute', ...BR(700, 17), letterSpacing: '0.32em', textTransform: 'uppercase', color, ...style}}>{t}</div>
);

/* ───────── chat ───────── */
export type Msg = {who: 'mx' | 'hv'; t: string; time?: string; head?: boolean};
export const Bubble: React.FC<{m: Msg; big?: boolean}> = ({m, big}) => {
	const mx = m.who === 'mx';
	return (
		<div style={{display: 'flex', justifyContent: mx ? 'flex-end' : 'flex-start'}}>
			<div style={{position: 'relative', maxWidth: big ? 700 : 520, padding: big ? '22px 28px 18px' : '15px 22px 13px', borderRadius: 26, borderTopRightRadius: mx && m.head ? 8 : 26, borderTopLeftRadius: !mx && m.head ? 8 : 26,
				background: big ? C.red : mx ? C.mint : '#fff', color: big ? '#fff' : mx ? C.mintInk : C.ink, border: mx || big ? 'none' : `1px solid ${C.line}`, boxShadow: big ? '0 14px 34px rgba(238,37,79,0.35)' : mx ? '0 10px 26px rgba(0,180,120,0.22)' : '0 6px 18px rgba(7,33,31,0.07)'}}>
				<span style={big ? {...BR(800, 46), letterSpacing: '-0.02em', lineHeight: 1.04, textTransform: 'uppercase'} : SF(500, 30)}>{m.t}</span>
				{m.time ? <span style={{...SF(500, 15), marginLeft: 14, opacity: 0.55, whiteSpace: 'nowrap'}}>{m.time}{mx ? ' ✓✓' : ''}</span> : null}
			</div>
		</div>
	);
};
export const Typing: React.FC = () => (
	<div style={{display: 'flex'}}><div style={{padding: '18px 22px', borderRadius: 26, background: '#fff', border: `1px solid ${C.line}`, display: 'flex', gap: 7}}>{[0.9, 0.6, 0.35].map((o, i) => <span key={i} style={{width: 11, height: 11, borderRadius: 11, background: C.ink, opacity: o * 0.5}} />)}</div></div>
);
export const ChatHeader: React.FC = () => (
	<div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '22px 30px', borderBottom: `1px solid ${C.line}`}}>
		<div style={{width: 56, height: 56, borderRadius: 56, background: `linear-gradient(135deg, ${C.red}, #ff7a93)`, color: '#fff', display: 'grid', placeItems: 'center', ...BR(800, 22)}}>HV</div>
		<div style={{flex: 1}}>
			<div style={{...BR(800, 26), color: C.ink, letterSpacing: '-0.02em'}}>Học viên Level 3</div>
			<div style={{...SF(500, 16), color: C.mintText, display: 'flex', alignItems: 'center', gap: 7}}><span style={{width: 8, height: 8, borderRadius: 8, background: C.mint}} />AI Media Mastery · đang hoạt động</div>
		</div>
		<MXLogo dark h={30} style={{position: 'relative'}} />
	</div>
);
const ChatCard: React.FC<{msgs: (Msg | 'typing' | 'album')[]; album?: string[]; w?: number}> = ({msgs, album = [], w = 860}) => (
	<div style={{width: w, borderRadius: 38, background: 'rgba(255,255,255,0.86)', border: `1px solid ${C.line}`, boxShadow: '0 2px 4px rgba(7,33,31,0.04), 0 40px 90px rgba(7,33,31,0.16)', overflow: 'hidden'}}>
		<ChatHeader />
		<div style={{padding: '22px 30px 30px', display: 'flex', flexDirection: 'column', gap: 10, background: 'linear-gradient(180deg, #FBFDFC, #F2F7F5)'}}>
			<div style={{alignSelf: 'center', ...BR(700, 12), letterSpacing: '0.26em', color: C.ink2, padding: '6px 12px', borderRadius: 99, background: C.raise2, marginBottom: 6}}>HÔM NAY</div>
			{msgs.map((m, i) =>
				m === 'typing' ? <Typing key={i} /> : m === 'album' ? (
					<div key={i} style={{display: 'flex', gap: 8, padding: 8, borderRadius: 24, background: '#fff', border: `1px solid ${C.line}`, width: 'fit-content'}}>
						{album.map((a, k) => (
							<div key={k} style={{position: 'relative', width: 238, height: 134, borderRadius: 16, overflow: 'hidden'}}>
								<Img src={staticFile(a)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
								<div style={{position: 'absolute', left: '50%', top: '50%', width: 44, height: 44, marginLeft: -22, marginTop: -22, borderRadius: 44, background: 'rgba(255,255,255,0.9)', display: 'grid', placeItems: 'center'}}><div style={{width: 0, height: 0, borderLeft: `14px solid ${C.ink}`, borderTop: '9px solid transparent', borderBottom: '9px solid transparent', marginLeft: 4}} /></div>
							</div>
						))}
					</div>
				) : <Bubble key={i} m={m} big={(m as Msg).t.startsWith('MÌNH')} />,
			)}
		</div>
	</div>
);
export const Cursor: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={40 * s} height={48 * s} viewBox="0 0 40 48" style={{position: 'absolute', left: x, top: y, filter: 'drop-shadow(0 6px 10px rgba(7,33,31,0.3))'}}>
		<path d="M4 3 L4 37 L13 29 L19 44 L26 41 L20 27 L33 27 Z" fill="#fff" stroke={C.ink} strokeWidth="2.6" strokeLinejoin="round" />
	</svg>
);

/* ───────── 6 khung ───────── */
const SF1: React.FC = () => (
	<AbsoluteFill>
		<Light />
		<AbsoluteFill style={{perspective: 1700}}>
			<div style={{position: 'absolute', left: 470, top: 230, transform: 'rotateX(14deg) rotateY(-16deg) rotateZ(2deg) scale(1.3)', transformOrigin: '50% 40%'}}>
				<ChatCard msgs={[{who: 'mx', t: 'chào bạn 👋', time: '21:14', head: true}, {who: 'mx', t: 'khoá level 3 xong rồi', time: '21:14'}, {who: 'mx', t: 'bạn làm được gì chưa?', time: '21:14'}, 'typing']} />
			</div>
		</AbsoluteFill>
		<Sticker t="MagentX" px={38} rot={-9} style={{left: 1500, top: 380}} />
		<Grain />
	</AbsoluteFill>
);
const SF2: React.FC = () => (
	<AbsoluteFill>
		<Light />
		<AbsoluteFill style={{perspective: 1700}}>
			<div style={{position: 'absolute', left: 330, top: 40, transform: 'rotateX(11deg) rotateY(9deg) rotateZ(-2deg) scale(1.3)', transformOrigin: '30% 70%'}}>
				<ChatCard w={900} album={['thumb/S06.jpg', 'thumb/S35.jpg', 'thumb/S21.jpg']} msgs={[{who: 'mx', t: 'bạn làm được gì chưa?', time: '21:14'}, {who: 'hv', t: 'cũng tạm thôi...', time: '21:16', head: true}, 'album', {who: 'hv', t: 'MÌNH KHÔNG TIN MÌNH LÀM RA MẤY CÁI NÀY 🔥', time: '21:17'}]} />
			</div>
		</AbsoluteFill>
		<Sticker t="Result" red px={46} rot={-9} style={{left: 1150, top: 690}} />
		<Grain />
	</AbsoluteFill>
);
/** carousel thẻ 3D quanh tiêu đề (DNA ref 11–14 s "multiplier") */
export const RING = ['S35', 'S08', 'S16', 'S21', 'S28', 'S06', 'S33', 'S13', 'S39', 'S24', 'S04', 'S30', 'S12', 'S41'];
/** tên dự án thật theo clip (khớp độ dài với file gốc trong BÀI HỌC VIÊN; clip 4, 12A chưa rõ tên → LEVEL 3) */
export const DU_AN: Record<string, string> = {'1': 'TVC Team 4', '2': 'TVC Nhóm 3', '3': 'TVC Nhóm 5', '4': 'Level 3', '5': 'AI KitKat · Bắt Chước', '6': 'AI KitKat · Đại Náo Tầng 40', '7': 'AI KitKat · Hero Film', '8': 'AI KitKat · Therapy', '9': 'Mini TVC Final 3', '11': 'Mini TVC · Du lịch thú cưng', '12': 'Team 3 · Mini Reel', '12A': 'Level 3'};
export const CLIP: Record<string, string> = {S01: '1', S02: '1', S03: '1', S04: '1', S05: '1', S06: '1', S07: '1', S08: '2', S09: '2', S10: '2', S11: '2', S12: '2', S13: '2', S14: '3', S15: '3', S16: '3', S17: '3', S18: '3', S19: '3', S20: '4', S21: '4', S22: '4', S23: '4', S24: '4', S25: '4', S26: '4', S27: '5', S28: '5', S29: '5', S30: '5', S31: '7', S32: '8', S33: '8', S34: '8', S35: '8', S36: '9', S37: '9', S38: '9', S39: '9', S40: '9', S41: '11', S42: '11', S43: '11', S44: '12A'};
export const LAB: Record<string, string> = Object.fromEntries(Object.keys(CLIP).map((k) => [k, DU_AN[CLIP[k]]]));
const SF3: React.FC = () => {
	const R = 900;
	return (
		<AbsoluteFill>
			<Sky src="sky/T3.jpg" blur={1.2} y={40} s={1.1} />
			<AbsoluteFill style={{perspective: 1500, perspectiveOrigin: '50% 40%'}}>
				<div style={{position: 'absolute', left: W / 2, top: 640, transformStyle: 'preserve-3d', transform: 'translateZ(-760px) rotateX(-10deg) rotateY(18deg)'}}>
					{RING.map((k, i) => {
						const a = (i / RING.length) * 360;
						const back = Math.cos(((a + 18) * Math.PI) / 180) < -0.2;
						return (
							<div key={k} style={{position: 'absolute', transformStyle: 'preserve-3d', transform: `rotateY(${a}deg) translateZ(${R}px)`}}>
								<Card img={`thumb/${k}.jpg`} w={330} h={186} x={0} y={(i % 3) * 50 - 20} label={LAB[k]} dot={i % 2 ? C.mint : C.red} blur={back ? 4 : 0} o={back ? 0.7 : 1} />
							</div>
						);
					})}
				</div>
			</AbsoluteFill>
			<AbsoluteFill style={{background: 'radial-gradient(42% 22% at 50% 33%, rgba(20,60,110,0.22), transparent 70%)'}} />
			<Kicker t="Level 3 · showcase học viên" style={{left: 0, right: 0, top: 236, textAlign: 'center', textShadow: '0 2px 12px rgba(10,40,90,0.35)'}} />
			<Title a="AI Media" em="Mastery" px={150} style={{left: 0, right: 0, top: 280, textAlign: 'center', textShadow: '0 6px 30px rgba(10,40,90,0.30)'}} />
			<Grain o={0.06} seed={5} />
		</AbsoluteFill>
	);
};
/** phiếu dự án thật (kiểu thẻ vé của web): tên dự án + loại + khoá — không bịa nội dung */
export const ProjectCard: React.FC<{x: number; y: number; rot: number; name: string; kind: string}> = ({x, y, rot, name, kind}) => (
	<div style={{position: 'absolute', left: x, top: y, width: 540, display: 'flex', transform: `perspective(1400px) rotateY(16deg) rotateZ(${rot}deg)`, borderRadius: 26, background: 'rgba(255,255,255,0.95)', boxShadow: SH_SKY, overflow: 'hidden'}}>
		<div style={{width: 54, background: C.mint, display: 'grid', placeItems: 'center'}}><div style={{transform: 'rotate(-90deg)', whiteSpace: 'nowrap', ...BR(800, 13), letterSpacing: '0.26em', color: C.mintInk}}>LEVEL 3</div></div>
		<div style={{flex: 1, padding: '26px 30px 28px'}}>
			<div style={{...BR(700, 14), letterSpacing: '0.24em', color: C.ink2}}>DỰ ÁN HỌC VIÊN</div>
			<div style={{...BR(800, 54), letterSpacing: '-0.035em', color: C.ink, lineHeight: 1.02, marginTop: 10}}>{name}<span style={{color: C.red}}>.</span></div>
			<div style={{marginTop: 18, display: 'flex', flexDirection: 'column', gap: 8}}>
				{[['Loại', kind], ['Khoá', 'AI Media Mastery · Level 3'], ['Thực hiện', 'Học viên MagentX']].map(([a, b]) => (
					<div key={a} style={{display: 'flex', justifyContent: 'space-between', ...SF(500, 17), color: C.ink2, borderTop: `1px solid ${C.line}`, paddingTop: 8}}><span>{a}</span><span style={{color: C.ink, fontWeight: 600}}>{b}</span></div>
				))}
			</div>
		</div>
	</div>
);const SF4: React.FC = () => (
	<AbsoluteFill>
		<Sky src="sky/T2.jpg" blur={2.5} y={60} s={1.12} />
		<ProjectCard x={250} y={300} rot={-4} name="TVC Nhóm 3" kind="TVC" />
		<Card img="thumb/S13.jpg" w={760} h={428} x={1300} y={520} rx={4} ry={-14} rz={3} label="TVC Nhóm 3" dot={C.red} border={12} />
		<Sticker t="Dự án" px={46} rot={-8} style={{left: 200, top: 700}} />
		<Sticker t="Thành phẩm" red px={50} rot={-7} style={{left: 1380, top: 760}} />
		<svg width={W} height={H} style={{position: 'absolute', inset: 0}}><path d="M 790 520 C 860 470, 900 470, 940 500" fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="0 12" strokeLinecap="round" /><path d="M 930 486 L 946 503 L 925 510" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></svg>
		<Grain o={0.06} seed={7} />
	</AbsoluteFill>
);
export const StatCard: React.FC<{x: number; y: number; img: string; big: string; badge: string; rows: [string, string][]; rot?: number}> = ({x, y, img, big, badge, rows, rot = 0}) => (
	<div style={{position: 'absolute', left: x, top: y, width: 560, display: 'flex', gap: 22, padding: 20, borderRadius: 28, background: '#fff', boxShadow: SH, transform: `rotate(${rot}deg)`}}>
		<div style={{width: 150, height: 196, borderRadius: 16, overflow: 'hidden', flex: 'none'}}><Img src={staticFile(img)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>
		<div style={{flex: 1, paddingTop: 6}}>
			<div style={{...BR(700, 13), letterSpacing: '0.22em', color: C.ink2}}>MAGENTX · 2026</div>
			<div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 6}}>
				<span style={{...BR(800, 68), letterSpacing: '-0.04em', color: C.ink, lineHeight: 1}}>{big}</span>
				<span style={{...BR(800, 17), color: '#fff', background: C.red, padding: '5px 11px', borderRadius: 10}}>{badge}</span>
			</div>
			<div style={{marginTop: 14, display: 'flex', flexDirection: 'column', gap: 7}}>
				{rows.map(([a, b]) => <div key={a} style={{display: 'flex', justifyContent: 'space-between', ...SF(500, 16), color: C.ink2, borderTop: `1px solid ${C.line}`, paddingTop: 7}}><span>{a}</span><span style={{color: C.ink, fontWeight: 600}}>{b}</span></div>)}
			</div>
		</div>
	</div>
);
const SF5: React.FC = () => {
	const wall = ['S01', 'S02', 'S03', 'S05', 'S09', 'S17', 'S18', 'S20', 'S22', 'S26', 'S32', 'S38', 'S43', 'S12', 'S24', 'S30'];
	return (
		<AbsoluteFill>
			<Light />
			<AbsoluteFill style={{background: 'radial-gradient(55% 60% at 50% 45%, rgba(238,37,79,0.10), transparent 70%)'}} />
			{wall.map((k, i) => {
				const col = i % 8; const row = Math.floor(i / 8);
				return <Card key={k} img={`thumb/${k}.jpg`} w={210} h={118} x={130 + col * 240 + (row ? 110 : 0)} y={150 + row * 760 + (col % 2) * 40} rz={(col % 3) - 1} blur={2.5} o={0.85} border={6} />;
			})}
			<StatCard x={330} y={330} img="thumb/S16.jpg" big="600+" badge="học viên" rows={[['Level', '1 → 4'], ['Hình thức', 'Online & Offline'], ['Mentor', '1 : 1']]} rot={-2} />
			<StatCard x={1010} y={380} img="thumb/S28.jpg" big="11+" badge="thương hiệu" rows={[['Đồng hành', 'Thương hiệu Việt'], ['Dự án', 'TVC · KOC · Key visual'], ['Đội ngũ', 'MagentX Production']]} rot={2} />
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				<path d="M 300 900 C 520 892, 640 878, 780 856 S 1040 822, 1180 790 S 1460 726, 1640 690" fill="none" stroke={C.red} strokeWidth={6} strokeLinecap="round" />
				<path d="M 300 915 C 520 912, 640 905, 780 896 S 1040 880, 1180 866 S 1460 836, 1640 818" fill="none" stroke={C.ink2} strokeWidth={3} strokeDasharray="2 10" strokeLinecap="round" opacity={0.6} />
				<path d="M 1640 668 L 1646 684 L 1662 690 L 1646 696 L 1640 712 L 1634 696 L 1618 690 L 1634 684 Z" fill={C.red} />
			</svg>
			<Grain o={0.06} seed={9} />
		</AbsoluteFill>
	);
};
const SF6: React.FC = () => (
	<AbsoluteFill>
		<Sky src="sky/T4.jpg" blur={0.6} y={30} s={1.08} />
		<MXLogo h={62} style={{left: W / 2 - 136, top: 150}} />
		<Title a="AI Media" em="Mastery" px={132} style={{left: 0, right: 0, top: 250, textAlign: 'center', textShadow: '0 6px 30px rgba(10,40,90,0.30)'}} />
		{/* thẻ vé kiểu web */}
		<div style={{position: 'absolute', left: W / 2 - 470, top: 470, width: 940, height: 190, display: 'flex', borderRadius: 26, background: '#fff', boxShadow: SH_SKY, overflow: 'hidden', transform: 'perspective(1600px) rotateX(10deg) rotateZ(-2deg)'}}>
			<div style={{width: 64, background: C.mint, display: 'grid', placeItems: 'center'}}><div style={{transform: 'rotate(-90deg)', whiteSpace: 'nowrap', ...BR(800, 15), letterSpacing: '0.26em', color: C.mintInk}}>LEVEL 3</div></div>
			<div style={{flex: 1, padding: '30px 34px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14, borderRight: `2px dashed ${C.line}`}}>
				<div style={{...BR(700, 14), letterSpacing: '0.24em', color: C.ink2}}>COMMENT ĐỂ NHẬN LỘ TRÌNH HỌC</div>
				<div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '12px 12px 12px 26px', borderRadius: 99, background: C.raise2, border: `1px solid ${C.line}`}}>
					<span style={{...BR(800, 46), letterSpacing: '0.04em', color: C.ink, flex: 1}}>MASTERY<span style={{display: 'inline-block', width: 4, height: 44, background: C.mintText, marginLeft: 6, verticalAlign: -6}} /></span>
					<div style={{width: 68, height: 68, borderRadius: 68, background: C.mint, display: 'grid', placeItems: 'center', boxShadow: '0 8px 22px rgba(0,180,120,0.35)'}}><svg width="30" height="30" viewBox="0 0 30 30"><path d="M5 15 H24 M16 7 L24 15 L16 23" stroke={C.mintInk} strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
				</div>
			</div>
			<div style={{width: 120, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}>
				<div style={{...BR(700, 13), letterSpacing: '0.2em', color: C.ink2}}>AIMM</div>
				<div style={{display: 'flex', gap: 2, height: 70}}>{[3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 3].map((w, i) => <span key={i} style={{width: w, background: C.ink}} />)}</div>
				<div style={{...SF(600, 12), color: C.ink2}}>MX-03</div>
			</div>
		</div>
		<Cursor x={W / 2 + 268} y={598} s={1.3} />
		<Grain o={0.06} seed={11} />
	</AbsoluteFill>
);

const FRAMES = [SF1, SF2, SF3, SF4, SF5, SF6];
export const V2SF: React.FC<{sf: number}> = ({sf}) => {
	const ok = useFonts();
	if (!ok) return <AbsoluteFill style={{background: C.bg}} />;
	const F = FRAMES[Math.max(0, Math.min(5, sf - 1))];
	return <F />;
};
