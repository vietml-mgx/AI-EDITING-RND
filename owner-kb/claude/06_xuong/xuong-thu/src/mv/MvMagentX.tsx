import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile, useCurrentFrame} from 'remotion';
import {ENTER, EXIT, GLIDE, IN_OUT, LAND, STAMP, WRITE} from '../motion/easing';
import {progress, run, seed, span} from '../motion/motion';
import {monotone} from '../motion/camera3d';
import {ascent, contentHeight, lineBottom, lineTop, lineWidth} from '../motion/viet-text';
import {LY, DURATION_S, type Line} from './lyrics';
import {ANTON, BEAT_S, C, CRT, Filters, Grain, HudBox, MONO, MV, Photo, Paper, SANS, Scanlines, Static, XMark, tornClip} from './kit';

/** chỉ số phách (thực) tại giây t */
const beatAt = (t: number) => (t - MV.BEAT0) / BEAT_S;

// MV "MAGENTX – KHÔNG CÓ GÌ LÀ KHÔNG THỂ" · 9:16 · 30fps · nhạc public/mv/magentx-mv.wav (141.72 BPM)
// DNA 5 ref (Việt gửi): collage giấy vò + nhãn dán (006) · lyric chữ hoa khổng lồ + giấy xé + khung ảnh co (634655…)
//   · HUD tracking đen trắng (1106055…) · tường TV CRT (678988…) · đơn sắc + scanline + glitch (882494…)
// Màu (Việt chốt): mint thay đỏ, giữ đen + giấy kem; teal đậm MagentX làm nền tối.
// Kỹ thuật: camera 3D (tường TV CSS 3D, đi qua khoá bằng nội suy đơn điệu) · cắt khớp chuyển động theo phách
//   · zoom xuyên màn hình / chữ làm cửa · chữ sau người (ảnh tách nền BiRefNet) · lyric neo theo từng từ (whisper).

const W = MV.W;
const H = MV.H;
const FPS = MV.FPS;
export const MV_FRAMES = Math.round(DURATION_S * FPS);

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const eIn = (x: number) => clamp01(x) ** 3;
const eOut = (x: number) => 1 - (1 - clamp01(x)) ** 3;
const lerp = (a: number, b: number, x: number) => a + (b - a) * x;
const up = (s: string) => s.toLocaleUpperCase('vi-VN');

/* ── mốc cảnh (giây) ───────────────────────────────────────────────────── */
const S = {C: 5.6, D: 8.45, E: 11.6, V1: 15.25, V2: 22.1, V3: 28.72, P: 35.65, CH: 42.44, END: 50.1};

/* ── chữ lyric: xếp hàng theo cỡ vừa khít bề ngang, mỗi từ đập vào đúng lúc hát ───── */
type RowL = {words: Line['words']; text: string; size: number; base: number};
const layoutRows = (line: Line, width: number, maxSize: number, gap = 0.05, minSize = 70) => {
	const rows: RowL[] = [];
	for (let r = 0; r < line.rows; r++) {
		const words = line.words.filter((w) => w.row === r);
		const text = words.map((w) => up(w.w)).join(' ');
		const size = Math.max(minSize, Math.min(maxSize, width / lineWidth(text, 'anton', 1)));
		const prev = rows[rows.length - 1];
		const base = prev
			? prev.base + lineBottom(prev.text, 'anton') * prev.size + gap * size + lineTop(text, 'anton') * size
			: lineTop(text, 'anton') * size;
		rows.push({words, text, size, base});
	}
	const last = rows[rows.length - 1];
	return {rows, height: last.base + Math.max(0.04, lineBottom(last.text, 'anton')) * last.size};
};

type LyricProps = {
	line: Line;
	t: number;
	x: number; // tâm ngang
	y: number; // đỉnh khối
	width: number;
	maxSize: number;
	color: string;
	accent: string;
	align?: 'center' | 'left';
	outline?: boolean;
	shadow?: string;
	all?: boolean; // hiện cả câu ngay (không đợi từ)
	gap?: number;
	slamFrom?: number;
};
const Lyric: React.FC<LyricProps> = ({line, t, x, y, width, maxSize, color, accent, align = 'center', outline, shadow, all, gap = 0.05, slamFrom = 1.32}) => {
	const L = layoutRows(line, width, maxSize, gap);
	return (
		<>
			{L.rows.map((r, ri) => {
				const sp = lineWidth(' ', 'anton', r.size);
				const total = lineWidth(r.text, 'anton', r.size);
				let cx = align === 'center' ? x - total / 2 : x - width / 2;
				return r.words.map((w, wi) => {
					const txt = up(w.w);
					const ww = lineWidth(txt, 'anton', r.size);
					const left = cx;
					cx += ww + sp;
					const lf = (t - w.t) * FPS;
					if (!all && lf < 0) return null;
					const o = all ? 1 : progress(lf, 0, 2, ENTER);
					const s = all ? 1 : run(lf, 0, 6, STAMP, slamFrom, 1);
					const col = w.accent ? accent : color;
					const hh = contentHeight('anton') * r.size;
					return (
						<div
							key={`${ri}-${wi}`}
							style={{
								position: 'absolute',
								left,
								top: y + r.base - ascent('anton') * r.size,
								width: ww + 4,
								height: hh,
								lineHeight: `${hh}px`,
								fontFamily: ANTON,
								fontSize: r.size,
								whiteSpace: 'pre',
								color: outline ? 'transparent' : col,
								WebkitTextStroke: outline ? `${Math.max(2, r.size * 0.012)}px ${col}` : undefined,
								textShadow: shadow,
								opacity: o,
								transform: `scale(${s.toFixed(4)})`,
								transformOrigin: `50% ${(ascent('anton') * r.size - r.size * 0.43).toFixed(1)}px`,
							}}
						>
							{txt}
						</div>
					);
				});
			})}
		</>
	);
};
const lyricHeight = (line: Line, width: number, maxSize: number, gap = 0.05) => layoutRows(line, width, maxSize, gap).height;

/* ── chữ X của logo MagentX (2 thanh bo tròn) ──────────────────────────── */
const XShape: React.FC<{size: number; color: string; glow?: boolean; rot?: number}> = ({size, color, glow, rot = 0}) => (
	<svg width={size} height={size} viewBox="-50 -50 100 100" style={{overflow: 'visible', transform: `rotate(${rot}deg)`, filter: glow ? `drop-shadow(0 0 ${size * 0.06}px ${color})` : undefined}}>
		<rect x={-46} y={-9} width={92} height={18} rx={9} fill={color} transform="rotate(45)" />
		<rect x={-46} y={-9} width={92} height={18} rx={9} fill={color} transform="rotate(-45)" />
	</svg>
);

/* ═════════════ TƯỜNG TV 3D ═════════════ */
const P = 1400;
type Cam = {x: number; y: number; z: number; yaw: number; pitch: number};
type TV = {id: number; col: number; x: number; y: number; z: number; w: number; h: number; ry: number; s: number};
const COLS = [-1245, -830, -415, 0, 415, 830, 1245];
const MID = 3; // cột giữa
const TVS: TV[] = (() => {
	const out: TV[] = [];
	let id = 0;
	COLS.forEach((cx, ci) => {
		const col: TV[] = [];
		let cur = -3000;
		let k = 0;
		while (cur < 3000) {
			const h = 290 + 120 * seed(k, 11 + ci);
			const w = Math.min(398, h * 1.18 + 40 * seed(k, 21 + ci));
			col.push({id: 0, col: ci, x: cx + (seed(k, 31 + ci) - 0.5) * 16, y: cur + h / 2, z: (seed(k, 41 + ci) - 0.5) * 60, w, h, ry: (seed(k, 51 + ci) - 0.5) * 8, s: seed(k, 61 + ci)});
			cur += h + 18;
			k++;
		}
		if (ci === MID) {
			// cột giữa: căn để có 1 TV đúng tâm (0,0) — đích của cú zoom xuyên màn hình
			const near = col.reduce((a, b) => (Math.abs(b.y) < Math.abs(a.y) ? b : a));
			const dy = -near.y;
			col.forEach((tv) => (tv.y += dy));
			near.x = 0;
			near.z = 40;
			near.ry = 0;
			near.w = 400;
			near.h = 330;
		}
		col.forEach((tv) => out.push({...tv, id: id++}));
	});
	return out;
})();
const CENTER = TVS.filter((t) => t.col === MID).reduce((a, b) => (Math.abs(b.y) + Math.abs(b.x) < Math.abs(a.y) + Math.abs(a.x) ? b : a));
const TOP = TVS.filter((t) => t.col === MID).reduce((a, b) => (Math.abs(b.y + 1500) < Math.abs(a.y + 1500) ? b : a));
// vị trí tâm màn hình (CRT có núm bên phải → màn hình lệch trái)
const screenOf = (tv: TV) => {
	const bez = tv.w * 0.07;
	const sw = tv.w - bez * 2 - tv.w * 0.16;
	const sh = tv.h - bez * 2;
	return {cx: tv.x - tv.w / 2 + bez + sw / 2, cy: tv.y, sw, sh};
};
// TV hiện chữ cái M-A-G-E (cột 0–1) và N-T (cột 3–4), X ở TV giữa
const LETTER_TV = (() => {
	const pick = (col: number, y: number) => TVS.filter((t) => t.col === col).reduce((a, b) => (Math.abs(b.y - y) < Math.abs(a.y - y) ? b : a)).id;
	return [pick(1, -260), pick(2, 200), pick(1, 300), pick(2, -330), pick(4, -250), pick(4, 260), CENTER.id];
})();

const World: React.FC<{cam: Cam; children: React.ReactNode}> = ({cam, children}) => (
	<div style={{position: 'absolute', inset: 0, perspective: P, perspectiveOrigin: '50% 50%', overflow: 'hidden'}}>
		<div
			style={{
				position: 'absolute',
				left: W / 2,
				top: H / 2,
				width: 0,
				height: 0,
				transformStyle: 'preserve-3d',
				transform: `translateZ(${P}px) rotateX(${-cam.pitch}deg) rotateY(${-cam.yaw}deg) translate3d(${-cam.x}px, ${-cam.y}px, ${-cam.z}px)`,
			}}
		>
			{children}
		</div>
	</div>
);

type ScreenKind = 'off' | 'static' | 'letter' | 'x' | 'team' | 'mai' | 'viet' | 'mint' | 'word';
const ScreenContent: React.FC<{kind: ScreenKind; f: number; w: number; h: number; letter?: string; flash?: number}> = ({kind, f, w, h, letter, flash = 0}) => (
	<div style={{position: 'absolute', inset: 0, background: '#000'}}>
		{kind === 'static' && <Static f={f} w={Math.round(w)} h={Math.round(h)} opacity={0.5} />}
		{kind === 'letter' && (
			<div style={{position: 'absolute', inset: 0, background: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: ANTON, fontSize: h * 0.92, lineHeight: 1, color: C.mint, textShadow: `0 0 ${h * 0.08}px ${C.mint}`}}>{letter}</div>
		)}
		{kind === 'x' && (
			<div style={{position: 'absolute', inset: 0, background: C.tealD, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
				<XShape size={h * 0.8} color={C.mint} glow />
			</div>
		)}
		{kind === 'team' && <Photo src="mv/team-polaroid.png" filter="duo" pos="38% 52%" />}
		{kind === 'mai' && <Photo src="mv/maituhao.jpg" filter="duo" pos="40% 30%" />}
		{kind === 'viet' && <Photo src="mv/viet.jpg" filter="duo" pos="60% 30%" />}
		{kind === 'mint' && <div style={{position: 'absolute', inset: 0, background: C.mint}} />}
		{flash > 0 && <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: flash}} />}
	</div>
);

const TVNode: React.FC<{tv: TV; f: number; kind: ScreenKind; letter?: string; flash?: number; dim?: number}> = ({tv, f, kind, letter, flash, dim = 1}) => {
	const sc = screenOf(tv);
	return (
		<div style={{position: 'absolute', left: 0, top: 0, transform: `translate3d(${tv.x}px, ${tv.y}px, ${tv.z}px) rotateY(${tv.ry}deg) translate(-50%, -50%)`, filter: dim < 1 ? `brightness(${dim})` : undefined}}>
			<CRT w={tv.w} h={tv.h} f={f + tv.id * 7} on={kind === 'off' ? 0 : 1}>
				<ScreenContent kind={kind} f={f + tv.id * 13} w={sc.sw} h={sc.sh} letter={letter} flash={flash} />
			</CRT>
		</div>
	);
};

/* camera intro: lùi xa → lia theo chữ cái → về TV giữa → lao xuyên màn hình */
const camIntroKeys: [number, Cam][] = [
	[0, {x: 0, y: 260, z: 3300, yaw: 0, pitch: 5}],
	[1.8, {x: -160, y: 120, z: 2550, yaw: 2, pitch: 2}],
	[2.22, {x: -415, y: 0, z: 1980, yaw: 4, pitch: 0}],
	[3.3, {x: -400, y: -20, z: 1880, yaw: 3, pitch: -1}],
	[3.95, {x: 415, y: 0, z: 1860, yaw: -4, pitch: 0}],
	[4.42, {x: 400, y: 10, z: 1800, yaw: -3, pitch: 0}],
	[4.8, {x: 0, y: 0, z: 1500, yaw: 0, pitch: 0}],
	[5.02, {x: 0, y: 0, z: 1380, yaw: 0, pitch: 0}],
];
const keyFn = (keys: [number, Cam][], k: keyof Cam) => monotone(keys.map(([t, c]) => [t, c[k]] as [number, number]));
const camI = {x: keyFn(camIntroKeys, 'x'), y: keyFn(camIntroKeys, 'y'), z: keyFn(camIntroKeys, 'z'), yaw: keyFn(camIntroKeys, 'yaw'), pitch: keyFn(camIntroKeys, 'pitch')};
const camIntro = (t: number): Cam => {
	const base: Cam = {x: camI.x(t), y: camI.y(t), z: camI.z(t), yaw: camI.yaw(t), pitch: camI.pitch(t)};
	if (t < 5.02) return base;
	// lao xuyên màn hình TV giữa: tăng tốc vào cú cắt (khớp tốc độ sang cảnh C)
	const sc = screenOf(CENTER);
	const k = eIn((t - 5.02) / (S.C - 5.02));
	return {x: lerp(0, sc.cx, k), y: lerp(0, sc.cy, k), z: lerp(1380, CENTER.z + 200, k), yaw: 0, pitch: 0};
};

const tvOnAt = (tv: TV) => (tv.s < 0.34 ? 0.6 : tv.s < 0.67 ? 1.0 : 1.4) + (tv.id % 3) * 0.02;
const SceneIntro: React.FC<{f: number; t: number}> = ({f, t}) => {
	const cam = camIntro(t);
	const xAt = LY.letters.words[6].t;
	return (
		<AbsoluteFill style={{background: C.black}}>
			<World cam={cam}>
				{TVS.map((tv) => {
					const on = tvOnAt(tv);
					const li = LETTER_TV.indexOf(tv.id);
					let kind: ScreenKind = t < on ? 'off' : 'static';
					let letter: string | undefined;
					let flash = t >= on ? Math.max(0, 1 - (t - on) * 8) : 0;
					if (li >= 0 && t >= LY.letters.words[li].t) {
						kind = 'letter';
						letter = LY.letters.words[li].w;
						flash = Math.max(flash, 1 - (t - LY.letters.words[li].t) * 9);
					}
					if (t >= xAt) {
						kind = 'x';
						flash = Math.max(flash, 0.8 - (t - xAt) * 6);
					}
					if (tv.id === CENTER.id && t >= 5.05) kind = 'team';
					const d = cam.z - tv.z;
					const dim = tv.id === CENTER.id ? 1 : clamp01(0.55 + 0.45 * (1 - Math.abs(d - 1800) / 2600));
					return <TVNode key={tv.id} tv={tv} f={f} kind={kind} letter={letter} flash={clamp01(flash)} dim={dim} />;
				})}
			</World>
			{/* "YEAH / YEAH / YEAH!" đập giữa khung, phía trên tường TV đang bật dần */}
			{t < 2.2 && <Lyric line={LY.yeah} t={t} x={W / 2} y={560} width={720} maxSize={250} color={C.white} accent={C.mint} shadow="0 10px 40px rgba(0,0,0,0.85)" />}
			<div style={{position: 'absolute', left: 80, top: 210, fontFamily: MONO, fontSize: 22, letterSpacing: '0.18em', color: 'rgba(0,247,169,0.7)', opacity: 1 - progress(t * FPS, 4.6 * FPS, 6, ENTER)}}>
				MAGENTX // AI CREATIVE // MV 2026
			</div>
			{t > 5.3 && <AbsoluteFill style={{backdropFilter: `blur(${(8 * eIn((t - 5.3) / 0.3)).toFixed(1)}px)`}} />}
		</AbsoluteFill>
	);
};

/* ═════════════ C · AI CREATIVE IN THE HOUSE ═════════════ */
const SceneC: React.FC<{f: number; t: number}> = ({f, t}) => {
	const lt = t - S.C;
	const z = lerp(1.35, 1.04, eOut(lt / 0.5)) + 0.04 * (lt / 2.85); // nhận đà lao vào, rồi trôi chậm
	const winAt = LY.ai.words[4].t - 0.08; // "HOUSE!" — ảnh co thành khung bo góc (DNA ref lyric)
	const wp = eOut((t - winAt) / 0.35);
	const inset = 70 * wp;
	const rad = 70 * wp;
	return (
		<AbsoluteFill style={{background: C.black}}>
			<div style={{position: 'absolute', left: inset, top: inset * 3.2, right: inset, bottom: inset * 3.2, borderRadius: rad, overflow: 'hidden'}}>
				<div style={{position: 'absolute', inset: 0, transform: `scale(${z.toFixed(4)})`}}>
					<Photo src="mv/team-polaroid.png" filter="duo" pos="38% 52%" />
				</div>
				<Scanlines opacity={0.45} gap={5} />
				<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(1,20,24,0.15) 0%, rgba(1,20,24,0.65) 100%)'}} />
			</div>
			<Lyric line={LY.ai} t={t} x={W / 2} y={560} width={940} maxSize={330} color={C.white} accent={C.mint} shadow="0 6px 30px rgba(0,0,0,0.6)" />
			{lt < 0.12 && <AbsoluteFill style={{background: '#fff', opacity: 0.5 * (1 - lt / 0.12)}} />}
		</AbsoluteFill>
	);
};

/* ═════════════ D · BỐN ANH EM, MỘT CHIẾN TUYẾN (collage giấy vò) ═════════════ */
const Sticker: React.FC<{text: string; x: number; y: number; size: number; bg: string; color: string; rot: number; at: number; t: number}> = ({text, x, y, size, bg, color, rot, at, t}) => {
	const lf = (t - at) * FPS;
	if (lf < 0) return null;
	const s = run(lf, 0, 6, STAMP, 1.45, 1);
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${s.toFixed(4)})`, background: bg, padding: `${size * 0.08}px ${size * 0.22}px ${size * 0.02}px`, fontFamily: ANTON, fontSize: size, lineHeight: 1.15, color, whiteSpace: 'pre', boxShadow: '0 8px 18px rgba(0,0,0,0.35)', opacity: progress(lf, 0, 2, ENTER)}}>
			{text}
		</div>
	);
};
const SceneD: React.FC<{f: number; t: number}> = ({f, t}) => {
	const lt = t - S.D;
	const rip = eOut((t - (S.D - 0.2)) / 0.32); // giấy xé trồi lên phủ cảnh trước
	const push = eIn((t - (S.E - 0.32)) / 0.32); // cuối cảnh: đẩy vào polaroid (khớp sang E)
	const sc = 1 + 0.05 * (lt / 3) + 1.6 * push;
	const w = LY.bon.words;
	return (
		<AbsoluteFill style={{background: 'transparent'}}>
			<div style={{position: 'absolute', inset: 0, transform: `translateY(${((1 - rip) * H * 0.9).toFixed(1)}px)`, clipPath: tornClip(1.2, 77, 1.2, 30)}}>
				<div style={{position: 'absolute', inset: 0, transform: `scale(${sc.toFixed(4)})`, transformOrigin: '50% 47%'}}>
					<Paper />
					{/* bóng rèm cửa chéo (DNA ref 006) */}
					<AbsoluteFill style={{background: 'repeating-linear-gradient(-28deg, rgba(0,0,0,0.0) 0 70px, rgba(0,0,0,0.13) 70px 120px)', mixBlendMode: 'multiply'}} />
					{/* polaroid team */}
					<div style={{position: 'absolute', left: 140, top: 520, width: 800, height: 920, transform: `rotate(${-5 + 1.2 * Math.sin(lt * 2)}deg)`, boxShadow: '0 30px 60px rgba(0,0,0,0.35)'}}>
						<Img src={staticFile('mv/team-polaroid.png')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '40% 50%', filter: 'grayscale(0.85) contrast(1.25)'}} />
					</div>
					{/* băng keo mint */}
					<div style={{position: 'absolute', left: 430, top: 488, width: 220, height: 64, background: 'rgba(0,247,169,0.75)', transform: 'rotate(4deg)'}} />
					{/* vòng bút mint khoanh nhóm người (vẽ dần sau "một chiến tuyến") */}
					<svg width={W} height={H} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
						<path d="M 300 900 C 260 760, 520 700, 700 760 S 900 960, 760 1090 S 330 1130, 300 940" fill="none" stroke={C.mint} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - progress((t - w[3].t) * FPS, 0, 14, WRITE)} />
					</svg>
					<Sticker text={up('Bốn anh em,')} x={540} y={330} size={130} bg={C.ink} color={C.white} rot={-3} at={w[0].t} t={t} />
					<Sticker text={up('một')} x={290} y={1490} size={110} bg={C.mint} color={C.ink} rot={4} at={w[3].t} t={t} />
					<Sticker text={up('chiến tuyến!')} x={560} y={1640} size={125} bg={C.ink} color={C.mint} rot={-2} at={w[4].t} t={t} />				</div>
			</div>
		</AbsoluteFill>
	);
};

/* ═════════════ E · MAGENTX! … LET'S GO! (glitch đơn sắc + chữ làm cửa) ═════════════ */
const GlitchPhoto: React.FC<{src: string; f: number; t: number; strength: number; pos?: string; filter?: 'duo' | 'duoPost' | 'bw'}> = ({src, f, t, strength, pos, filter = 'duoPost'}) => {
	const step = Math.floor(beatAt(t) * 2); // đổi lát cắt mỗi nửa phách
	const bands = 7;
	return (
		<AbsoluteFill>
			<Photo src={src} filter={filter} pos={pos} />
			{Array.from({length: bands}, (_, i) => {
				const y0 = seed(i, step * 3 + 1) * 100;
				const hh = 2 + seed(i, step * 3 + 2) * 9;
				const dx = (seed(i, step * 3 + 3) - 0.5) * 160 * strength;
				return (
					<div key={i} style={{position: 'absolute', inset: 0, clipPath: `inset(${y0}% 0 ${Math.max(0, 100 - y0 - hh)}% 0)`, transform: `translateX(${dx.toFixed(1)}px)`}}>
						<Photo src={src} filter={filter} pos={pos} />
					</div>
				);
			})}
		</AbsoluteFill>
	);
};
const SceneE: React.FC<{f: number; t: number}> = ({f, t}) => {
	const lt = t - S.E;
	const z = lerp(1.9, 1.08, eOut(lt / 0.45)); // nhận đà đẩy vào polaroid từ cảnh D
	const goAt = LY.go.words[1].t;
	const build = clamp01((t - 12.4) / (goAt - 12.4));
	const showRows = t >= 12.6 && t < LY.go.words[0].t;
	const door = eIn((t - (S.V1 - 0.38)) / 0.38); // chữ làm cửa: lao vào nét trái chữ O (mint) → cắt sang trang mint
	const doorScale = Math.exp(door * Math.log(42));
	const goL = layoutRows(LY.go, 960, 560, 0.02);
	const goR = goL.rows[1];
	const goLeft = W / 2 - lineWidth(goR.text, 'anton', goR.size) / 2;
	const oW = lineWidth('O', 'anton', goR.size);
	const doorX = goLeft + lineWidth('G', 'anton', goR.size) + oW * 0.14;
	const doorY = 520 + goR.base - goR.size * 0.43;
	return (
		<AbsoluteFill style={{background: C.black}}>
			<div style={{position: 'absolute', inset: 0, transform: `scale(${z.toFixed(4)})`, opacity: t < LY.go.words[0].t ? 1 : 0.35}}>
				<GlitchPhoto src="mv/team-polaroid.png" f={f} t={t} strength={0.4 + build} pos="38% 52%" />
			</div>
			<Scanlines opacity={0.55} gap={6} />
			{/* MAGENTX! slam */}
			{t < 12.6 && <Lyric line={LY.mgx1} t={t} x={W / 2} y={760} width={960} maxSize={330} color={C.white} accent={C.mint} shadow={`0 0 40px rgba(0,247,169,0.5)`} />}
			{/* dồn nhịp: hàng chữ viền lặp, nháy theo phách (≤3 lần/giây) */}
			{showRows &&
				Array.from({length: 9}, (_, i) => {
					const on = Math.floor(beatAt(t) * 2) % 2 === i % 2;
					return (
						<div key={i} style={{position: 'absolute', left: 0, width: W, top: 120 + i * 190, textAlign: 'center', fontFamily: ANTON, fontSize: 210, lineHeight: 1, color: on ? C.mint : 'transparent', WebkitTextStroke: `3px ${C.mint}`, opacity: 0.35 + 0.65 * build, transform: `translateX(${(i % 2 ? -1 : 1) * (1 - build) * 120}px)`}}>
							MAGENTX
						</div>
					);
				})}
			{t >= LY.go.words[0].t && (
				<div style={{position: 'absolute', inset: 0, transform: `scale(${doorScale.toFixed(4)})`, transformOrigin: `${doorX.toFixed(1)}px ${doorY.toFixed(1)}px`}}>
					<Lyric line={LY.go} t={t} x={W / 2} y={520} width={960} maxSize={560} color={C.white} accent={C.mint} gap={0.02} />
				</div>
			)}
		</AbsoluteFill>
	);
};

/* ═════════════ V1 · giấy xé theo từng câu ═════════════ */
const V1_LINES = [
	{line: LY.v1, bg: 'mint', start: S.V1},
	{line: LY.v2, bg: 'black', start: 16.78},
	{line: LY.v3, bg: 'paper', start: 18.65},
	{line: LY.v4, bg: 'black', start: 20.35},
] as const;
const TILES = [
	{src: 'mv/team-polaroid.png', pos: '40% 55%'},
	{src: 'mv/maituhao.jpg', pos: '40% 30%'},
	{src: 'mv/viet.jpg', pos: '55% 30%'},
	{src: 'mv/viet.jpg', pos: '50% 70%'},
	{src: 'mv/team-polaroid.png', pos: '45% 40%'},
	{src: 'mv/maituhao.jpg', pos: '60% 60%'},
];
const PaperPage: React.FC<{kind: 'mint' | 'black' | 'paper'; children?: React.ReactNode; salt: number}> = ({kind, children, salt}) => (
	<AbsoluteFill>
		{kind === 'paper' ? <Paper /> : kind === 'mint' ? <Paper tone={C.mint} /> : <Paper tone="#1A1D1C" />}
		{kind !== 'paper' && <AbsoluteFill style={{background: kind === 'mint' ? 'rgba(0,247,169,0.35)' : 'rgba(5,8,7,0.55)'}} />}
		<div style={{position: 'absolute', inset: 0}} data-salt={salt}>
			{children}
		</div>
	</AbsoluteFill>
);
const Star4: React.FC<{x: number; y: number; s: number; color: string; o?: number}> = ({x, y, s, color, o = 1}) => (
	<svg width={s} height={s} viewBox="-50 -50 100 100" style={{position: 'absolute', left: x - s / 2, top: y - s / 2, opacity: o}}>
		<path d="M0 -50 C 6 -10, 10 -6, 50 0 C 10 6, 6 10, 0 50 C -6 10, -10 6, -50 0 C -10 -6, -6 -10, 0 -50 Z" fill={color} />
	</svg>
);
const SceneV1: React.FC<{f: number; t: number}> = ({f, t}) => {
	let cur = 0;
	V1_LINES.forEach((l, i) => {
		if (t >= l.start - 0.14) cur = i;
	});
	const pages = [cur - 1, cur].filter((i) => i >= 0);
	return (
		<AbsoluteFill style={{background: C.black}}>
			{pages.map((i) => {
				const L = V1_LINES[i];
				const enter = i === 0 ? 1 : eOut((t - (L.start - 0.14)) / 0.16);
				const fg = L.bg === 'mint' ? C.ink : L.bg === 'black' ? C.white : C.ink;
				const ac = L.bg === 'mint' ? C.white : L.bg === 'black' ? C.mint : C.mintD;
				const lt = t - L.start;
				const hgt = lyricHeight(L.line, 960, 300);
				const y0 = 960 - hgt / 2 - 80;
				return (
					<div key={i} style={{position: 'absolute', inset: 0, transform: `translateY(${((1 - enter) * H).toFixed(1)}px) rotate(${(1 - enter) * (i % 2 ? 4 : -4)}deg)`, clipPath: i === 0 ? undefined : tornClip(0.8, 90 + i, 0.9, 28)}}>
						<PaperPage kind={L.bg} salt={i}>
							<div style={{position: 'absolute', inset: 0, transform: `scale(${(1.04 + 0.03 * lt).toFixed(4)})`}}>
								{/* đồ hoạ phụ mỗi câu */}
								{i === 0 && (
									<div style={{position: 'absolute', left: 620, top: 1470, width: 360, height: 400, transform: `rotate(6deg) translateY(${run((t - LY.v1.words[2].t) * FPS, 0, 9, LAND, 500, 0).toFixed(1)}px)`, boxShadow: '0 20px 40px rgba(0,0,0,0.3)', background: '#fff', padding: 16, boxSizing: 'border-box'}}>
										<Img src={staticFile('mv/team-polaroid.png')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '40% 50%', filter: 'url(#bw-hard)'}} />
									</div>
								)}
								{/* "biến thành cả kho vàng": kho ảnh 3×2 rơi vào theo từ */}
								{i === 1 &&
									TILES.map((tile, k) => {
										const lf = (t - LY.v2.words[4].t) * FPS - k * 2;
										const col = k % 3;
										const row = Math.floor(k / 3);
										return (
											<div key={k} style={{position: 'absolute', left: 75 + col * 316, top: 1360 + row * 236, width: 300, height: 220, overflow: 'hidden', borderRadius: 10, border: `4px solid ${k === 4 ? C.mint : 'rgba(255,255,255,0.85)'}`, opacity: progress(lf, 0, 2, ENTER), transform: `translateY(${run(lf, 0, 9, LAND, -180, 0).toFixed(1)}px) rotate(${((seed(k, 5) - 0.5) * 6).toFixed(2)}deg)`}}>
												<Img src={staticFile(tile.src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: tile.pos, filter: k === 4 ? 'url(#duo-mint)' : 'url(#bw-hard)'}} />
											</div>
										);
									})}
								{i === 2 &&
									[0, 1, 2, 3, 4].map((k) => (
										<Star4 key={k} x={span(k, 4, 140, 940)} y={span(k, 5, 1350, 1800)} s={span(k, 6, 70, 170)} color={C.mintD} o={progress((t - LY.v3.words[7].t) * FPS, k * 2, 4, ENTER)} />
									))}
								{i === 3 && (
									<div style={{position: 'absolute', left: -60, top: 1180, fontFamily: ANTON, fontSize: 900, lineHeight: 1, color: 'transparent', WebkitTextStroke: `4px ${C.mint}`, opacity: 0.55}}>AI</div>
								)}
								<Lyric line={L.line} t={t} x={W / 2} y={y0} width={960} maxSize={300} color={fg} accent={ac} />
							</div>
						</PaperPage>
					</div>
				);
			})}
		</AbsoluteFill>
	);
};

/* ═════════════ V2 · MAI TỰ HÀO · HUD tracking ═════════════ */
const V2_LINES = [
	{line: LY.v5, start: S.V2, zoom: 1.0},
	{line: LY.v6, start: 23.38, zoom: 1.2},
	{line: LY.v7, start: 25.13, zoom: 1.08},
	{line: LY.v8, start: 26.84, zoom: 1.32},
];
const SceneV2: React.FC<{f: number; t: number}> = ({f, t}) => {
	let li = 0;
	V2_LINES.forEach((l, i) => {
		if (t >= l.start) li = i;
	});
	const L = V2_LINES[li];
	const lt = t - L.start;
	const sincePunch = lt * FPS;
	const kick = 1 + 0.05 * Math.exp(-sincePunch / 4); // nhói nhẹ ở mỗi phách đổi câu
	const jit = (k: number) => (seed(Math.floor(f / 2), k) - 0.5) * 10; // khung bám rung như tracking thật
	const sTop = (t - S.V2) * FPS;
	const enter = eOut(sTop / 10); // nhận đà giấy xé rời đi
	// vị trí đầu/thân trong khung (đo từ kênh alpha ảnh tách nền 960×957, đặt rộng 1180 từ y=800 → ×1.229)
	const head = {x: 300, y: 935, w: 380, h: 530};
	const torso = {x: 300, y: 1545, w: 720, h: 360};
	const labels = [
		{txt: 'SUBJECT_01 · MAI TỰ HÀO', at: LY.v5.words[0].t},
		{txt: 'ROLE · PRODUCTION', at: LY.v5.words[3].t},
		{txt: 'RANK · THỦ LĨNH', at: LY.v5.words[5].t},
	];
	const swarm = li === 3 ? clamp01((t - LY.v8.words[4].t) / 0.6) : 0;
	return (
		<AbsoluteFill style={{background: C.black}}>
			{/* punch-in quanh đỉnh đầu: đầu đứng yên dưới vùng chữ, không bao giờ trồi lên đè lyric */}
			<div style={{position: 'absolute', inset: 0, transform: `translateY(${((1 - enter) * -260).toFixed(1)}px) scale(${(L.zoom * kick).toFixed(4)})`, transformOrigin: '470px 900px'}}>
				{/* chữ khổng lồ viền SAU người */}
				<div style={{position: 'absolute', left: 0, width: W, top: 640, textAlign: 'center', fontFamily: ANTON, fontSize: 330, lineHeight: 0.98, color: 'transparent', WebkitTextStroke: `4px ${C.mint}`, opacity: 0.9}}>
					MAI
					<br />
					TỰ HÀO
				</div>
				<div style={{position: 'absolute', left: -60, top: 800, width: 1180, height: 1176}}>
					<Img src={staticFile('mv/maituhao-cut.png')} style={{width: '100%', height: '100%', filter: 'url(#bw-hard) contrast(1.1)'}} />
				</div>
				{/* HUD */}
				<HudBox x={head.x + jit(1)} y={head.y + jit(2)} w={head.w} h={head.h} label={`FACE · CONF ${(0.93 + 0.06 * seed(Math.floor(f / 3), 9)).toFixed(2)}`} color={C.white} />
				<HudBox x={torso.x + jit(3)} y={torso.y + jit(4)} w={torso.w} h={torso.h} corner color={C.mint} />
				{[
					[382, 1169],
					[677, 1205],
					[432, 1439],
					[315, 1205],
					[800, 1783],
					[493, 1860],
				].map(([x, y], i) => (
					<XMark key={i} x={x + jit(10 + i)} y={y + jit(20 + i)} s={22} color={i % 2 ? C.mint : '#fff'} o={progress(sTop, 4 + i * 2, 3, ENTER)} />
				))}
				{/* bầy khung tracking khi "cả ekip chạy ngay" */}
				{swarm > 0 &&
					Array.from({length: 10}, (_, i) => (
						<HudBox key={i} x={span(i, 70, 40, 820) + jit(40 + i)} y={span(i, 71, 300, 1700) + jit(50 + i)} w={span(i, 72, 120, 260)} h={span(i, 73, 120, 260)} corner color={i % 3 ? C.mint : '#fff'} o={progress(swarm * 20, i * 1.5, 3, ENTER)} />
					))}
			</div>
			{/* nhãn HUD cố định (không theo punch-in), nằm trên ngực, không chạm mặt */}
			{labels.map((l, i) =>
				t >= l.at ? (
					<div key={i} style={{position: 'absolute', left: 64, top: 1575 + i * 62, fontFamily: MONO, fontSize: 30, color: i === 2 ? C.ink : C.white, background: i === 2 ? C.mint : 'rgba(5,8,7,0.78)', padding: '4px 12px', whiteSpace: 'pre'}}>
						{l.txt.slice(0, Math.round(progress((t - l.at) * FPS, 0, 8, WRITE) * l.txt.length))}
					</div>
				) : null,
			)}
			{/* khung ngắm máy quay khi "từ concept tới set, anh lo từng góc máy" */}
			{li === 2 && (
				<AbsoluteFill>
					<HudBox x={60} y={200} w={960} h={1520} corner color={C.white} />
					<div style={{position: 'absolute', left: 90, top: 230, fontFamily: MONO, fontSize: 30, color: C.white}}>
						<span style={{color: '#FF3B3B', opacity: Math.floor(t * 2) % 2 ? 1 : 0.2}}>●</span> REC 4K · 24FPS
					</div>
					<div style={{position: 'absolute', right: 90, top: 230, fontFamily: MONO, fontSize: 30, color: C.white}}>{`CAM ${1 + (Math.floor(beatAt(t)) % 3)}`}</div>
				</AbsoluteFill>
			)}
			<Scanlines opacity={0.25} gap={4} />
			<div style={{position: 'absolute', left: 0, top: 0, width: W, height: 640, background: 'linear-gradient(180deg, rgba(5,8,7,0.92) 60%, rgba(5,8,7,0) 100%)'}} />
			<Lyric line={L.line} t={t} x={W / 2} y={150} width={940} maxSize={145} color={C.white} accent={C.mint} />
		</AbsoluteFill>
	);
};

/* ═════════════ V3 · ĐỨC VIỆT · timeline edit ═════════════ */
const V3_LINES = [
	{line: LY.v9, start: S.V3},
	{line: LY.v10, start: 30.2},
	{line: LY.v11, start: 31.9},
	{line: LY.v12, start: 33.86},
];
const Timeline: React.FC<{t: number; f: number}> = ({t, f}) => {
	const x0 = 60;
	const w = 960;
	const ph = clamp01((t - S.V3) / (S.P - S.V3));
	const cuts = LY.v10.words.slice(0, 4).filter((w) => t >= w.t).length;
	const tracks = [
		{y: 0, color: C.mint, n: 5 + cuts},
		{y: 58, color: '#E9F2EF', n: 4},
		{y: 116, color: '#2B7A6F', n: 3},
	];
	return (
		<div style={{position: 'absolute', left: x0, top: 1570, width: w, height: 240, background: 'rgba(5,8,7,0.82)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 14, overflow: 'hidden'}}>
			<div style={{position: 'absolute', left: 16, top: 12, fontFamily: MONO, fontSize: 20, color: 'rgba(255,255,255,0.6)'}}>MAGENTX_MV_FINAL_v7.prproj</div>
			{tracks.map((tr, ti) => (
				<div key={ti} style={{position: 'absolute', left: 16, top: 52 + tr.y, width: w - 32, height: 46}}>
					{Array.from({length: tr.n}, (_, i) => {
						const a = seed(i, ti * 7 + 3);
						return <div key={i} style={{position: 'absolute', left: `${(i / tr.n) * 100}%`, width: `${(100 / tr.n) * (0.82 + 0.12 * a)}%`, top: 0, bottom: 0, borderRadius: 6, background: tr.color, opacity: 0.85}} />;
					})}
				</div>
			))}
			<div style={{position: 'absolute', left: 16 + ph * (w - 32), top: 40, width: 4, height: 200, background: '#FF3B3B', boxShadow: '0 0 10px #FF3B3B'}} />
		</div>
	);
};
const SceneV3: React.FC<{f: number; t: number}> = ({f, t}) => {
	let li = 0;
	V3_LINES.forEach((l, i) => {
		if (t >= l.start) li = i;
	});
	const L = V3_LINES[li];
	// "Cut từng frame một": nhảy khung cứng mỗi từ
	const cutIdx = LY.v10.words.slice(0, 4).filter((w) => t >= w.t).length;
	const cutOff = li === 1 && cutIdx > 0 && cutIdx <= 4 ? [0, 60, -50, 30, -20][cutIdx] : 0;
	const cutZoom = li === 1 && cutIdx > 0 ? [1, 1.12, 1.0, 1.2, 1.06][Math.min(4, cutIdx)] : 1;
	// "transition quá bay": lia ngang có nhoè
	const trAt = LY.v10.words[4].t;
	const whip = li === 1 && t >= trAt && t < trAt + 0.45 ? Math.sin(((t - trAt) / 0.45) * Math.PI) : 0;
	// "Effect lên đỉnh, màu sắc…": đổi bộ lọc theo từ
	const fxIdx = li === 2 ? LY.v11.words.filter((w) => t >= w.t).length : 0;
	const filters = ['url(#bw-hard)', 'url(#duo-mint)', 'none', 'url(#duo-mint-post)', 'saturate(1.6) contrast(1.15)'];
	const portraitFilter = li === 2 ? filters[fxIdx % filters.length] : li === 3 ? 'saturate(1.2) contrast(1.1)' : 'url(#bw-hard)';
	// "render là auto chất": thanh render
	const rAt = LY.v12.words[2].t;
	const rp = li === 3 ? clamp01((t - rAt) / (S.P - 0.2 - rAt)) : 0;
	const enter = eOut((t - S.V3) * FPS / 9);
	return (
		<AbsoluteFill style={{background: `radial-gradient(ellipse 90% 70% at 50% 55%, #063A44 0%, ${C.teal} 45%, ${C.tealD} 100%)`}}>
			<div style={{position: 'absolute', inset: 0, transform: `translateX(${(cutOff + whip * 420 + (1 - enter) * 300).toFixed(1)}px) scale(${cutZoom.toFixed(4)})`, transformOrigin: '50% 55%', filter: whip > 0.05 ? `blur(${(whip * 18).toFixed(1)}px)` : undefined}}>
				{/* chữ khổng lồ SAU người */}
				<div style={{position: 'absolute', left: 0, width: W, top: 730, textAlign: 'center', fontFamily: ANTON, fontSize: 400, lineHeight: 0.95, color: C.mint, textShadow: `0 0 60px rgba(0,247,169,0.35)`}}>
					ĐỨC
					<br />
					VIỆT
				</div>
				{/* ảnh 1440² đặt 1200² từ y=995 → đầu ở y≈1085–1485, nằm giữa chữ VIỆT */}
				<div style={{position: 'absolute', left: -60, top: 995, width: 1200, height: 1200}}>
					<Img src={staticFile('mv/viet-cut.png')} style={{width: '100%', height: '100%', filter: portraitFilter}} />
				</div>
			</div>
			<Timeline t={t} f={f} />
			{li === 3 && (
				<div style={{position: 'absolute', left: 120, top: 1512, width: 840}}>
					<div style={{fontFamily: MONO, fontSize: 26, color: C.white, marginBottom: 10}}>{rp < 1 ? `RENDERING… ${Math.round(rp * 100)}%` : 'RENDER COMPLETE ✓ AUTO CHẤT'}</div>
					<div style={{height: 14, borderRadius: 7, background: 'rgba(255,255,255,0.15)'}}>
						<div style={{width: `${rp * 100}%`, height: '100%', borderRadius: 7, background: C.mint, boxShadow: `0 0 16px ${C.mint}`}} />
					</div>
				</div>
			)}
			<Scanlines opacity={0.18} gap={4} />
			<div style={{position: 'absolute', left: 0, top: 0, width: W, height: 620, background: 'linear-gradient(180deg, rgba(1,20,24,0.92) 55%, rgba(1,20,24,0) 100%)'}} />
			<Lyric line={L.line} t={t} x={W / 2} y={110} width={940} maxSize={118} color={C.white} accent={C.mint} />
		</AbsoluteFill>
	);
};

/* ═════════════ P · PRE-CHORUS · camera nâng dọc tường TV đơn sắc mint ═════════════ */
const camPreKeys: [number, Cam][] = [
	[S.P, {x: -120, y: 1700, z: 1650, yaw: 5, pitch: -6}],
	[37.37, {x: 60, y: 900, z: 1700, yaw: -3, pitch: -3}],
	[39.06, {x: -60, y: 0, z: 1750, yaw: 3, pitch: 0}],
	[40.75, {x: 40, y: -900, z: 1650, yaw: -2, pitch: 3}],
	[41.75, {x: 0, y: -1300, z: 1450, yaw: 0, pitch: 2}],
];
const camP = {x: keyFn(camPreKeys, 'x'), y: keyFn(camPreKeys, 'y'), z: keyFn(camPreKeys, 'z'), yaw: keyFn(camPreKeys, 'yaw'), pitch: keyFn(camPreKeys, 'pitch')};
const camPre = (t: number): Cam => {
	const tt = Math.min(t, 41.75);
	const base: Cam = {x: camP.x(tt), y: camP.y(tt), z: camP.z(tt), yaw: camP.yaw(tt), pitch: camP.pitch(tt)};
	if (t < 41.75) return base;
	const sc = screenOf(TOP);
	const k = eIn((t - 41.75) / (S.CH - 41.75));
	return {x: lerp(base.x, sc.cx, k), y: lerp(base.y, sc.cy, k), z: lerp(base.z, TOP.z + 200, k), yaw: lerp(base.yaw, 0, k), pitch: lerp(base.pitch, 0, k)};
};
const P_LINES = [
	{line: LY.p1, start: S.P},
	{line: LY.p2, start: 37.36},
	{line: LY.p3, start: 39.22},
	{line: LY.p4, start: 40.9},
];
const SceneP: React.FC<{f: number; t: number}> = ({f, t}) => {
	const cam = camPre(t);
	let li = 0;
	P_LINES.forEach((l, i) => {
		if (t >= l.start) li = i;
	});
	const L = P_LINES[li];
	const step = Math.floor(beatAt(t));
	const lt = t - S.P;
	const both = li >= 2;
	const final = t >= 41.75;
	return (
		<AbsoluteFill style={{background: C.tealD}}>
			<World cam={cam}>
				{TVS.map((tv) => {
					const r = seed(tv.id, step % 8);
					let kind: ScreenKind = r < 0.3 ? 'mai' : r < 0.6 ? 'viet' : r < 0.78 ? 'static' : r < 0.9 ? 'x' : 'team';
					if (tv.id === TOP.id && final) kind = 'mint';
					return <TVNode key={tv.id} tv={tv} f={f} kind={kind} dim={tv.id === TOP.id && final ? 1 : 0.8} />;
				})}
			</World>
			{/* đơn sắc mint (DNA ref 882494): phủ màu + scanline đậm */}
			<AbsoluteFill style={{background: C.mint, mixBlendMode: 'color', opacity: final ? 0.4 * (1 - eIn((t - 41.75) / 0.6)) : 0.55}} />
			<Scanlines opacity={0.4} gap={6} color="1,20,24" />
			{!final && <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 40% at 50% 50%, rgba(1,20,24,0.72) 0%, rgba(1,20,24,0.15) 100%)'}} />}
			{/* "Một team, một dream": 2 người đứng cạnh nhau */}
			{both && !final && (
				<>
					<div style={{position: 'absolute', left: -150, top: 980, width: 760, height: 758, opacity: progress((t - LY.p3.words[0].t) * FPS, 0, 4, ENTER), transform: `translateX(${run((t - LY.p3.words[0].t) * FPS, 0, 10, LAND, -120, 0).toFixed(1)}px)`}}>
						<Img src={staticFile('mv/maituhao-cut.png')} style={{width: '100%', height: '100%', filter: 'url(#duo-mint)'}} />
					</div>
					<div style={{position: 'absolute', left: 380, top: 1060, width: 860, height: 860, opacity: progress((t - LY.p3.words[2].t) * FPS, 0, 4, ENTER), transform: `translateX(${run((t - LY.p3.words[2].t) * FPS, 0, 10, LAND, 120, 0).toFixed(1)}px)`}}>
						<Img src={staticFile('mv/viet-cut.png')} style={{width: '100%', height: '100%', filter: 'url(#duo-mint)'}} />
					</div>
				</>
			)}
			{!final && (
				<div style={{position: 'absolute', inset: 0, transform: `translateY(${(Math.sin(lt * 1.3) * 6).toFixed(1)}px)`}}>
					<Lyric line={L.line} t={t} x={W / 2} y={both ? 260 : 960 - lyricHeight(L.line, 940, 230) / 2} width={940} maxSize={230} color={C.white} accent={C.mint} shadow="0 0 30px rgba(0,247,169,0.45)" />
				</div>
			)}
			{final && <AbsoluteFill style={{background: C.mint, opacity: eIn((t - 42.2) / 0.24)}} />}
		</AbsoluteFill>
	);
};

/* ═════════════ CHORUS · đảo nền mint/đen theo phách ═════════════ */
const CH_LINES = [
	{line: LY.c1, start: S.CH},
	{line: LY.c2, start: 44.5},
	{line: LY.c3, start: 46.0},
	{line: LY.c4, start: 47.3},
];
const SceneCH: React.FC<{f: number; t: number}> = ({f, t}) => {
	let li = 0;
	CH_LINES.forEach((l, i) => {
		if (t >= l.start) li = i;
	});
	const L = CH_LINES[li];
	const b = Math.floor(beatAt(t));
	const inv = b % 2 === 0; // đổi nền mỗi phách (2.36 lần/giây < 3)
	const bg = inv ? C.mint : C.black;
	const fg = inv ? C.ink : C.white;
	const ac = inv ? C.white : C.mint;
	const sinceBeat = (beatAt(t) - b) * (60 / MV.BPM) * FPS;
	const pump = 1 + 0.04 * Math.exp(-sinceBeat / 3);
	const isX = li === 0 || li === 2;
	const ln = isX ? (li === 0 ? LY.c1 : LY.c3) : null;
	// "X! X!" đập: chữ X logo phóng to mỗi lần hát X
	const xHits = ln ? ln.words.slice(1, 3).filter((w) => t >= w.t) : [];
	const lastX = xHits[xHits.length - 1];
	const xs = lastX ? run((t - lastX.t) * FPS, 0, 7, STAMP, 1.6, 1) : 0;
	// "không thể" bị gạch khi hát "có"
	const strikeAt = LY.c2.words[6].t;
	const strike = li === 1 ? progress((t - strikeAt) * FPS, 0, 5, WRITE) : 0;
	// kết: X phình phủ khung sang logo
	const iris = li === 3 ? eIn((t - (S.END - 0.35)) / 0.35) : 0;
	const hgt = lyricHeight(L.line, 960, 360, 0.04);
	return (
		<AbsoluteFill style={{background: bg}}>
			<div style={{position: 'absolute', inset: 0, transform: `scale(${pump.toFixed(4)})`}}>
				{lastX && (
					<div style={{position: 'absolute', left: W / 2, top: 1430, transform: `translate(-50%, -50%) scale(${xs.toFixed(4)}) rotate(${xHits.length * 12}deg)`, opacity: 0.95}}>
						<XShape size={760} color={inv ? C.ink : C.mint} glow={!inv} />
					</div>
				)}
				<Lyric line={L.line} t={t} x={W / 2} y={isX ? 200 : 960 - hgt / 2} width={960} maxSize={isX ? 270 : 360} color={fg} accent={ac} gap={0.04} />
				{li === 1 && strike > 0 && (
					<div style={{position: 'absolute', left: 60, top: 960 - hgt / 2 + layoutRows(LY.c2, 960, 360, 0.04).rows[1].base - 140, width: 960 * strike, height: 34, background: inv ? C.ink : C.mint, transform: 'rotate(-4deg)', transformOrigin: '0 50%'}} />
				)}
			</div>
			<Scanlines opacity={inv ? 0.08 : 0.25} gap={5} />
			{iris > 0 && (
				<div style={{position: 'absolute', left: W / 2, top: H / 2, transform: `translate(-50%, -50%) scale(${(0.2 + iris * 9).toFixed(3)})`}}>
					<XShape size={600} color={C.teal} />
				</div>
			)}
		</AbsoluteFill>
	);
};

/* ═════════════ END · logo ═════════════ */
const SceneEnd: React.FC<{f: number; t: number}> = ({f, t}) => {
	const lt = t - S.END;
	const lg = eOut(lt / 0.5);
	return (
		<AbsoluteFill style={{background: `radial-gradient(ellipse 80% 60% at 50% 48%, #064450 0%, ${C.teal} 50%, ${C.tealD} 100%)`}}>
			<div style={{position: 'absolute', left: W / 2, top: 900, transform: `translate(-50%, -50%) scale(${(1.25 - 0.25 * lg).toFixed(4)})`, opacity: clamp01(lt * 6), filter: `drop-shadow(0 0 ${30 * lg}px rgba(0,247,169,0.35))`}}>
				<Img src={staticFile('brand/magentx-logo.png')} style={{width: 820}} />
			</div>
			<div style={{position: 'absolute', left: 0, width: W, top: 1060, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 34, letterSpacing: '0.32em', color: C.white, opacity: progress(lt * FPS, 8, 10, ENTER)}}>
				KHÔNG CÓ GÌ LÀ KHÔNG THỂ
			</div>
			<div style={{position: 'absolute', left: 0, width: W, top: 1130, textAlign: 'center', fontFamily: MONO, fontSize: 22, letterSpacing: '0.2em', color: C.mint, opacity: progress(lt * FPS, 14, 10, ENTER)}}>
				AI CREATIVE · 2026
			</div>
			<Scanlines opacity={0.15} gap={4} />
		</AbsoluteFill>
	);
};

/* ═════════════ ghép ═════════════ */
export const MvMagentX: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / FPS;
	let scene: React.ReactNode;
	if (t < S.C) scene = <SceneIntro f={f} t={t} />;
	else if (t < S.D - 0.2) scene = <SceneC f={f} t={t} />;
	else if (t < S.E) {
		scene = (
			<>
				{t < S.D + 0.15 && <SceneC f={f} t={t} />}
				<SceneD f={f} t={t} />
			</>
		);
	} else if (t < S.V1) scene = <SceneE f={f} t={t} />;
	else if (t < S.V2) scene = <SceneV1 f={f} t={t} />;
	else if (t < S.V3) scene = <SceneV2 f={f} t={t} />;
	else if (t < S.P) scene = <SceneV3 f={f} t={t} />;
	else if (t < S.CH) scene = <SceneP f={f} t={t} />;
	else if (t < S.END) scene = <SceneCH f={f} t={t} />;
	else scene = <SceneEnd f={f} t={t} />;
	const flash = [S.P, S.V3].some((s) => t >= s && t < s + 0.07) ? 0.6 : 0;
	return (
		<AbsoluteFill style={{background: C.black, overflow: 'hidden'}}>
			<Filters />
			{scene}
			{flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 75% at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.45) 100%)', pointerEvents: 'none'}} />
			<Grain f={f} opacity={0.16} id="mv" />
			<Audio src={staticFile('mv/magentx-mv.wav')} />
		</AbsoluteFill>
	);
};
