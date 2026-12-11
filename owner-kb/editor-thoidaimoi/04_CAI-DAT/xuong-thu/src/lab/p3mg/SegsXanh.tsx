// PHASE 3 · v4 (đợt QC 5) — 6 đoạn MG theo REF VIỆT CHỌN: 021 Flowz + 039 + 044 + animation 088 Apple. Xem đầu kitXanh.tsx.
// Luật dùng chung: mỗi vết cắt ĐẢO sáng↔tối (021/044) hoặc che bằng dấu cộng 3D mờ quét qua camera (039); camera phao không bao giờ dừng (039);
// vòng sáng mờ trôi sau mọi cảnh tối (044); chữ gõ theo từ, từ khoá xanh glow lao vào nhoè ngang (039); thuật ngữ cắt tự "diễn" nghĩa (088).
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {SEG, W, H, clamp01, inC, lerp, outC, outE, useFonts, wds} from './kit';
import {Layer, World, camAt} from './kit3d';
import {Brackets, Dim, Obj, Reticle, Ruler} from './kitClean';
import {Arcs, Chars, DarkBg, FilmLine, GLOW_G, GhostW, GlassLime, LightBg, Plus3D, Rings, Spr, WLine, X, XClip, XPlayhead, jumpK, trackIn, type RingT} from './kitXanh';
import {beatPunch, kf, pound} from './kf';

// camera CHỈ theo keyframe + easing (không "thở" sin từng frame — Việt 12/11) + đẩy vào nảy nhẹ (keyframe 2f lên / 9f về)
// đúng frame TỪ KHOÁ được nói và PHÁCH MẠNH của nhạc 146 BPM — khớp lời + beat
const camK = (f: number, keys: Parameters<typeof camAt>[1], hits: number[] = []) => {
	const c = camAt(f, keys, 0);
	return {...c, z: c.z + 1400 * beatPunch(f, hits, 0.022)};
};
const pulse = (items: RingT[], f: number, hits: number[]) => items.map((g) => ({...g, op: Math.min(1, g.op * (1 + 10 * beatPunch(f, hits, 0.02)))}));
const spring = (t: number) => (t <= 0 ? 0 : 1 - Math.exp(-6 * t) * Math.cos(9 * t));
const decay = (f: number, at: number, k = 6) => (f >= at ? Math.exp(-(f - at) / k) : 0);
const ioC = (t: number) => { const x = clamp01(t); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const vis = (f: number, a: number, b: number, k = 3) => clamp01((f - a) / k) * (1 - clamp01((f - b) / k));
const hop = (t: number, peak = 16) => Math.round(peak * 4 * clamp01(t) * (1 - clamp01(t)));
const RD: RingT[] = [
	{x: 260, y: 1010, r: 430, w: 92, c: X.lime, op: 0.42},
	{x: 1190, y: 220, r: 400, w: 120, c: X.ring, op: 0.7},
	{x: 760, y: 560, r: 640, w: 60, c: X.tealL, op: 0.18, sp: 1.4},
];
const RL: RingT[] = [
	{x: 1180, y: 860, r: 460, w: 110, c: '#BFE6B0', op: 0.65},
	{x: 220, y: 180, r: 380, w: 90, c: '#CDEFD9', op: 0.7},
];
const ARC_D = [{cx: 720, cy: 1500, r: 1050}, {cx: 1500, cy: -300, r: 760}];
const ARC_L = [{cx: 720, cy: 1560, r: 1080}];
const INK_H = 'rgba(10,42,31,0.55)';

// tấm gạt 039: dấu cộng 3D khổng lồ, nhoè mạnh, lao ngang qua camera che cú cắt tại `at`
const Wiper: React.FC<{f: number; at: number}> = ({f, at}) => {
	const t = clamp01((f - (at - 6)) / 12);
	if (t <= 0 || t >= 1) return null;
	const x = lerp(1900, -1700, t);
	return (
		<div style={{position: 'absolute', left: x - 750, top: H / 2 - 750, width: 1500, height: 1500, filter: 'blur(22px)', opacity: 0.97}}>
			<Plus3D s={1500} rx={18} ry={-26} rz={20 + t * 40} depth={0.16} />
		</div>
	);
};

// ============ MG1 · 7.17–11.20 · "không. thực ra nó nằm ở những vết cắt. đơn giản nhất là hard cut, rất dễ," ============
export const X1: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const S = SEG(1);
	if (!ok) return <AbsoluteFill style={{background: X.d1}} />;
	const B = f >= 63;
	const cam = B
		? camK(f, [{f: 63, x: -140, y: 30, z: -40, yaw: 5}, {f: 80, x: 0, y: 0, z: 20, yaw: 0, e: 'out'}, {f: 121, x: 40, y: -10, z: 60, yaw: -2}], [79, 85, 100])
		: camK(f, [{f: 0, z: -260, yaw: -3}, {f: 8, z: 0, yaw: -1, e: 'out'}, {f: 62, z: 90, x: 30, yaw: 3}], [6, 49]);
	const rec = kf(f, [[13, 0, 'ease'], [25, 1]]);
	const cutLine = kf(f, [[53, 0, 'in'], [56, 1]]), sl = kf(f, [[56, 0, 'out'], [62, 1]]);
	const ph = kf(f, [[63, 270, 'in'], [85, 704, 'out'], [121, 744]]); // tăng tốc vào vết cắt, hãm dần sau cắt (021)
	const hit = kf(f, [[84, 0, 'out'], [85, 1, 'ease'], [92, 0]]);
	const tl = kf(f, [[63, 0, 'out'], [76, 1]]);
	const T1 = trackIn(f, 64), T2 = trackIn(f, 70); // track hình vào ngay cảnh mới, track tiếng xếp tầng 6f sau (r10)
	const kw = (y: number, dy: number, top: boolean) => (
		<div style={{position: 'absolute', inset: 0, clipPath: top ? `inset(0 0 ${H - y}px 0)` : `inset(${y}px 0 0 0)`, transform: `translate(${(top ? -14 : 14) * sl}px, ${dy * sl}px)`}}>
			<WLine words={wds(S, 'vết', 'cắt.')} f={f} x={290} y={760} px={230} mode="pound" col={X.glow} glow={GLOW_G} />
		</div>
	);
	return (
		<AbsoluteFill style={{background: B ? X.creamL : X.d1, overflow: 'hidden'}}>
			{!B ? (
				<>
					<DarkBg />
					<Rings f={f} items={pulse(RD, f, [1, 6, 49])} />
					<Arcs f={f} items={ARC_D} />
					<World cam={cam}>
						<Layer cam={cam} z={-700} dof={0.3}>
							<GhostW text="cắt" f={f} x={380} y={900} px={760} />
						</Layer>
						<Layer cam={cam} z={-900 * rec} x={-560 * rec} y={-340 * rec} op={1 - 0.75 * rec}>
							<WLine words={wds(S, 'không.')} f={f} x={170} y={650} px={320} mode="pound" col={X.glow} glow={GLOW_G} />
						</Layer>
						<Layer cam={cam} z={60} fl={[5, 4.1, 0]} f={f}>
							<WLine words={wds(S, 'thực', 'ra', 'nó', 'nằm', 'ở')} f={f} x={300} y={455} px={66} />
							<WLine words={wds(S, 'những')} f={f} x={300} y={540} px={66} />
						</Layer>
						<Layer cam={cam} z={0} fl={[4, 5.3, 1]} f={f}>
							{kw(700, -12, true)}
							{kw(700, 12, false)}
							{/* vết cắt "diễn": nét lime chém ngang qua chữ rồi 2 nửa tách ra */}
							{f >= 53 && f < 63 && <div style={{position: 'absolute', left: 250, top: 699, width: 1000 * cutLine, height: 3, background: '#F1FAB8', boxShadow: `0 0 10px ${X.lime}, 0 0 28px ${X.lime}`, opacity: 1 - clamp01((f - 59) / 4)}} />}
						</Layer>
						<Obj w={360} h={360} x={560} y={330} z={480} cam={cam} dof={2.6}>
							<Plus3D s={360} rx={20 + f * 0.4} ry={-30 + f * 0.5} rz={12 + f * 0.3} />
						</Obj>
					</World>
				</>
			) : (
				<>
					<LightBg />
					<Rings f={f} items={pulse(RL, f, [63, 79, 85, 100])} />
					<Arcs f={f} items={ARC_L} col="rgba(18,132,74,0.22)" dot={X.inkK} />
					<World cam={cam}>
						<Layer cam={cam} z={-700} dof={0.3}>
							<GhostW text="cắt cứng" f={f - 63} x={160} y={980} px={420} light />
						</Layer>
						<Layer cam={cam} z={60} fl={[4, 4.6, 0.3]} f={f}>
							<WLine words={wds(S, 'đơn', 'giản', 'nhất', 'là')} f={f} x={250} y={300} px={60} col={X.ink} />
							<WLine words={wds(S, 'rất', 'dễ,')} f={f} x={1190} y={300} px={72} col={X.ink} anchor="r" />
						</Layer>
						{/* timeline LOOK + ANIMATION r10 (Apple Creator Studio): track hình trồi lên + loé glow, track tiếng xếp tầng bên dưới,
						    cả khối dịch lên cho cân; 2 clip màu tươi sát nhau, đầu đọc tăng tốc vào vết cắt → ảnh đổi tức thì */}
						<Layer cam={cam} z={0} y={-24 + kf(f, [[69, 30, 'out'], [77, 0]])} rx={8}>
							<div style={{opacity: clamp01(tl * 1.4)}}>
								<Ruler x0={250} x1={1190} y={392} step={11.75} sec0={8} ph={ph} col={INK_H} phCol={X.inkK} />
							</div>
							<XClip c={{x0: 250, x1: 700, kind: 'video', col: 'agreen', name: 'clip a', seed: 1, dy: T1.dy, op: T1.op, glow: T1.glow}} top={420} h={110} />
							<XClip c={{x0: 708, x1: 1190, kind: 'video', col: 'apurple', name: 'clip b', seed: 2, dy: T1.dy, op: T1.op, glow: T1.glow + 2.5 * hit}} top={420} h={110} />
							<XClip c={{x0: 250, x1: 1190, kind: 'audio', col: 'apink', name: 'tiếng', seed: 3, dy: T2.dy, op: T2.op, glow: T2.glow}} top={540} h={52} />
							<div style={{position: 'absolute', left: 703, top: 412, width: 2, height: 190, background: X.ink, opacity: (0.2 + 0.8 * hit) * T1.op}} />
							<XPlayhead x={ph} top={410} bottom={604} col={X.inkK} op={T1.op} />
						</Layer>
						<Layer cam={cam} z={0} fl={[3, 5.5, 1.4]} f={f}>
							{/* "hard cut," diễn nghĩa: không fade, không ease — bật tức thì như một cú cắt cứng */}
							<WLine words={wds(S, 'hard', 'cut,')} f={f} x={240} y={850} px={210} mode="hard" col={X.inkK} />
						</Layer>
					</World>
				</>
			)}
			<Wiper f={f} at={63} />
		</AbsoluteFill>
	);
};

// ---------- tường màn hình (MG2 phần sau) ----------
type Scr = [number, number, number, number];
const WALL: Record<string, Scr> = {
	A: [-330, 95, 300, 225], B: [0, 80, 360, 270], C: [392, 100, 280, 210], D: [704, 78, 380, 285], E: [1116, 98, 300, 225], F: [1448, 88, 320, 240],
	G: [-300, 400, 300, 225], H: [30, 385, 420, 315], I: [482, 405, 300, 225], J: [814, 390, 420, 315], K: [1266, 405, 300, 225], L: [1598, 395, 320, 240],
	M: [-320, 735, 340, 255], N: [52, 740, 300, 225], O: [384, 750, 280, 210], P: [696, 735, 360, 270], Q: [1088, 745, 300, 225], R: [1420, 740, 340, 255],
};
// từ → màn (đi dần sang phải theo tường trượt) · kiểu: g nền xanh chữ ngà · c nền kem chữ mực · d nền tối chữ xanh glow · l nền lime chữ mực + màn toả sáng
const WORD_SCR: [string, string, 'g' | 'c' | 'd' | 'l'][] = [['xuất', 'B', 'g'], ['hiện', 'I', 'c'], ['trong', 'C', 'd'], ['rất', 'N', 'g'], ['nhiều', 'D', 'c'], ['bộ', 'O', 'd'], ['phim', 'J', 'l'], ['điện', 'E', 'l'], ['ảnh.', 'Q', 'l']];
// màn mini Việt: [màn, dáng, lệch pha nhún, frame bật (undefined = đang chiếu sẵn)]
const MV_SCR: [string, string, number, number | undefined][] = [['A', 'crouch', 0, undefined], ['F', 'wow', 2, 50], ['G', 'back', 4, undefined], ['H', 'talk', 1, undefined], ['K', 'idle', 3, 62], ['L', 'jump', 5, undefined], ['M', 'idle', 6, undefined], ['P', 'jump', 2, undefined], ['R', 'talk', 4, 44]];
// màn lấp quanh rìa (hàng trên, hàng dưới, cột trái) để khung luôn là "cả bức tường"
const FILL: [string, Scr][] = [];
[-232, 1062].forEach((y, r) => { for (let i = 0; i < 8; i++) FILL.push([`t${r}${i}`, [-700 + i * 352 + (r ? 140 : 0), y, 310, 232]]); });
[95, 400, 735].forEach((y, i) => FILL.push([`l${i}`, [-690, y, 330, 248]]));
const FILL_POSE = ['idle', 'talk', 'back', 'wow', 'crouch', 'jump'];
const Screen: React.FC<{r: Scr; f: number; on?: number; glow?: number; children?: React.ReactNode}> = ({r: [x, y, w, h], f, on, glow = 0, children}) => {
	const lit = on === undefined || f >= on - 1;
	const o = on ?? -999;
	const sy = kf(f, [[o - 1, 0.03, 'out'], [o + 2, 1]]), sx = kf(f, [[o - 1, 0.55, 'out'], [o + 1, 1]]), fl = kf(f, [[o - 1, 1, 'out'], [o + 6, 0]]);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 26, background: '#061510', boxShadow: `0 0 0 1px rgba(14,150,122,0.45), 0 18px 40px rgba(0,0,0,0.45)${glow > 0.01 ? `, 0 0 ${46 * glow}px rgba(200,230,75,${0.55 * glow})` : ''}`}}>
			<div style={{position: 'absolute', inset: 10, borderRadius: 18, overflow: 'hidden', background: 'radial-gradient(ellipse 80% 80% at 40% 35%, #0D2E26, #04110D)'}}>
				{lit && <div style={{position: 'absolute', inset: 0, transform: `scale(${sx}, ${sy})`, filter: fl > 0.02 ? `brightness(${(1 + 1.3 * fl).toFixed(2)})` : undefined}}>{children}</div>}
				<div style={{position: 'absolute', inset: 0, background: 'linear-gradient(150deg, rgba(255,255,255,0.10), rgba(255,255,255,0) 42%)'}} />
				<div style={{position: 'absolute', inset: 0, borderRadius: 18, boxShadow: 'inset 0 0 34px rgba(0,0,0,0.55)'}} />
			</div>
		</div>
	);
};
const WordFill: React.FC<{r: Scr; text: string; st: 'g' | 'c' | 'd' | 'l'; f: number; at: number}> = ({r, text, st, f, at}) => {
	const iw = r[2] - 20, ih = r[3] - 20, L = [...text].length;
	const px = Math.min(ih * 0.6, (iw * 0.9) / (L * 0.52));
	const bg = st === 'g' ? 'linear-gradient(160deg, #3BDC86, #127A45)' : st === 'c' ? `linear-gradient(160deg, ${X.cream}, #D7F0CF)` : st === 'l' ? `linear-gradient(160deg, #E8F99A, ${X.lime} 55%, ${X.limeD})` : `radial-gradient(ellipse 80% 80% at 50% 40%, ${X.d3}, ${X.d0})`;
	const col = st === 'g' ? '#F2FFF6' : st === 'd' ? X.glow : X.ink;
	return (
		<div style={{position: 'absolute', inset: 0, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
			<div style={{font: `${px.toFixed(0)}px P3FutR`, lineHeight: 1, letterSpacing: '-0.04em', color: col, textShadow: st === 'd' ? GLOW_G : undefined, transform: `scale(${pound(f, at, 1.35).toFixed(4)}) translateY(${(px * 0.06).toFixed(1)}px)`, whiteSpace: 'pre'}}>{text}</div>
		</div>
	);
};
const MiniFill: React.FC<{r: Scr; k: string; f: number; ph: number}> = ({r, k, f, ph}) => {
	const ih = r[3] - 20, iw = r[2] - 20, s = (ih * 0.84) / 70;
	const bob = beatPunch(f, [38 + ph, 50 + ph, 62 + ph, 75 + ph], 0.06);
	const J = k === 'jump' ? jumpK(f, 44 + ph * 2, 6, 7) : null;
	return (
		<div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 90% 90% at 50% 25%, ${['#14614F', '#0F5144', '#1A6B4A', '#125A55'][ph % 4]}, ${X.d0})`}}>
			<div style={{position: 'absolute', left: 0, right: 0, top: ih - 10, height: 1, background: 'rgba(200,230,75,0.25)'}} />
			<Spr k={k} s={s} x={iw / 2} foot={ih - 10} lift={J ? J.lift : 0} sx={J ? J.sx : 1 + bob * 0.5} sy={J ? J.sy : 1 - bob} />
		</div>
	);
};

// ============ MG2 · 19.17–21.77 · "thứ 2 là j cut, xuất hiện trong rất nhiều bộ phim điện ảnh." ============
export const X2: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const S = SEG(2);
	if (!ok) return <AbsoluteFill style={{background: X.d1}} />;
	const B = f >= 36;
	const HITS = [17, 23, 38, 62, 66, 70];
	const cam = B ? camK(f, [{f: 36, x: 30, z: -290, yaw: -3}, {f: 77, x: -10, z: -200, yaw: 2, e: 'sine'}], HITS) : camK(f, [{f: 0, x: -60, z: -140, yaw: 6, pitch: 2}, {f: 35, x: 40, z: 70, yaw: -4, pitch: 3}], HITS);
	const tl = kf(f, [[11, 0, 'out'], [24, 1]]);
	const A1 = trackIn(f, 13), A2 = trackIn(f, 17);
	const lead = kf(f, [[23, 0, 'out'], [33, 1]]);
	const audioX = lerp(772, 560, lead);
	const stretch = kf(f, [[29, 0, 'in'], [36, 1100]]); // bàn giao 021: clip tiếng lime giãn ngang, tăng tốc vào vết cắt
	const enter = kf(f, [[36, 0, 'out'], [48, 1]]); // …cảnh sau: dải phim tiếp tục chạy ngang, chậm dần
	const wallWords = wds(S, 'xuất', 'hiện', 'trong', 'rất', 'nhiều', 'bộ', 'phim', 'điện', 'ảnh.');
	return (
		<AbsoluteFill style={{background: X.d1, overflow: 'hidden'}}>
			<DarkBg hx={B ? 0.6 : 0.5} />
			<Rings f={f} items={B ? RD.map((g) => ({...g, op: g.op * 0.8})) : RD} />
			<Arcs f={f} items={ARC_D} />
			<World cam={cam}>
				{!B && (
					<>
						<Layer cam={cam} z={-800} dof={0.3}>
							<GhostW text="j" f={f} x={860} y={980} px={900} />
						</Layer>
						<Layer cam={cam} z={80} fl={[4, 4.4, 0]} f={f}>
							<WLine words={wds(S, 'thứ', '2', 'là')} f={f} x={250} y={330} px={66} />
						</Layer>
						{/* timeline LOOK + ANIMATION r10: track hình (xanh lá + tím) trồi lên ở phách f13, track tiếng (hồng + cam) xếp tầng ở "J" f17, khối dịch lên cho cân */}
						<Layer cam={cam} z={0} y={-20 + kf(f, [[16, 34, 'out'], [24, 0]])} rx={8}>
							<div style={{opacity: clamp01(tl * 1.4)}}>
								<Ruler x0={250} x1={1190} y={442} step={11.75} sec0={19} col="rgba(232,237,233,0.32)" phCol={X.lime} />
								<div style={{position: 'absolute', left: 160, top: 498, font: '20px P3FutR', color: 'rgba(232,237,233,0.55)', opacity: A1.op}}>hình</div>
								<div style={{position: 'absolute', left: 160, top: 590, font: '20px P3FutR', color: 'rgba(232,237,233,0.55)', opacity: A2.op}}>tiếng</div>
							</div>
							<XClip c={{x0: 250, x1: 760, kind: 'video', col: 'agreen', name: 'clip a', seed: 5, dy: A1.dy, op: A1.op, glow: A1.glow}} top={466} h={92} />
							<XClip c={{x0: 772, x1: 1190, kind: 'video', col: 'apurple', name: 'clip b', seed: 6, dy: A1.dy, op: A1.op, glow: A1.glow}} top={466} h={92} />
							<XClip c={{x0: 250, x1: audioX - 8, kind: 'audio', col: 'apink', seed: 7, dy: A2.dy, op: A2.op * 0.9, glow: A2.glow}} top={570} h={62} />
							<XClip c={{x0: audioX - stretch, x1: 1190, kind: 'audio', col: 'aorange', name: 'tiếng clip b', seed: 8, dy: A2.dy, op: A2.op, glow: A2.glow + 1.5 * clamp01((f - 29) / 6)}} top={570} h={62} />
							<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
								<path d={`M ${audioX + 4} 601 C ${audioX - 46} 601, ${audioX - 46} 512, ${772 - 6} 512`} stroke="#FCD6AE" strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray="600" strokeDashoffset={600 * (1 - lead)} style={{filter: 'drop-shadow(0 0 6px #F7A256)'}} />
							</svg>
						</Layer>
						<Layer cam={cam} z={0} fl={[3, 5.6, 1]} f={f}>
							<WLine words={[...wds(S, 'j'), ...wds(S, 'cut,')].map((w) => ({...w, w: w.w.toLowerCase()}))} f={f} x={238} y={870} px={240} mode="pound" col={X.glow} glow={GLOW_G} />
						</Layer>
					</>
				)}
				{B && (
					// IDEA ref 089 (Việt gửi): BỨC TƯỜNG MÀN HÌNH — mỗi từ được nói thì 1 màn bật lên kiểu TV (vạch sáng giãn ra), chữ LẤP KÍN màn đó;
					// các màn còn lại chiếu mini Việt nhiều dáng, nhún theo phách. Tường trượt sang trái tiếp đà cú bàn giao (nhanh → chậm dần, keyframe ease-out)
					<Layer cam={cam} z={0} x={kf(f, [[36, 260, 'out'], [77, -40]])} rx={-3} ry={8}>
						{Object.entries(WALL).map(([id, r]) => {
							const wi = WORD_SCR.findIndex((w) => w[1] === id);
							if (wi >= 0) {
								const [, , st] = WORD_SCR[wi];
								const wd = wallWords[wi];
								return <Screen key={id} r={r} f={f} on={wd.f} glow={st === 'l' ? kf(f, [[wd.f - 1, 0, 'out'], [wd.f + 3, 1]]) : 0}><WordFill r={r} text={wd.w} st={st} f={f} at={wd.f} /></Screen>;
							}
							const mi = MV_SCR.findIndex((m) => m[0] === id);
							if (mi >= 0) {
								const [, k, ph, on] = MV_SCR[mi];
								return <Screen key={id} r={r} f={f} on={on}><MiniFill r={r} k={k} f={f} ph={ph} /></Screen>;
							}
							return <Screen key={id} r={r} f={f} on={9999} />;
						})}
						{FILL.map(([id, r], i) =>
							i % 3 === 0 ? (
								<Screen key={id} r={r} f={f} on={i % 2 ? 38 + (i % 4) * 12 : undefined}><MiniFill r={r} k={FILL_POSE[i % FILL_POSE.length]} f={f} ph={i % 7} /></Screen>
							) : i % 3 === 1 ? (
								<Screen key={id} r={r} f={f}><div style={{position: 'absolute', inset: 0, background: `linear-gradient(170deg, ${['#164F45', '#1C5B3E', '#123F3A'][i % 3]}, ${X.d0} 70%)`}} /></Screen>
							) : (
								<Screen key={id} r={r} f={f} on={9999} />
							),
						)}
					</Layer>
				)}
			</World>
		</AbsoluteFill>
	);
};

// ============ MG3 · 25.60–27.43 · "hãy chú ý đến việc bạn có thể nghe giọng mình" (tiếng tới trước hình) ============
export const X3: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const S = SEG(3);
	if (!ok) return <AbsoluteFill style={{background: X.d1}} />;
	const cam = camK(f, [{f: 0, x: -30, z: -90, yaw: -5, pitch: 1}, {f: 43, x: 20, z: 40, yaw: 2}], [31, 43]);
	const cardIn = kf(f, [[0, 0, 'out'], [10, 1]]);
	// MỘT chuyển động liền từ ô nhịp f43 tới hết đoạn: thẻ vừa xoay về chính diện vừa phình kín khung (easy ease 11 frame, không dừng giữa chừng),
	// đuôi chậm dần về đúng khung A-roll kế tiếp → cắt sang A-roll không khựng
	const pr = kf(f, [[43, 0, 'ease'], [54, 1]]);
	const turn = kf(f, [[43, 0, 'out'], [52, 1]]);
	const open = pr;
	const r0 = {x: 720, y: 330, w: 540, h: 405};
	const r = {x: lerp(r0.x, 0, pr), y: lerp(r0.y, 0, pr), w: lerp(r0.w, W, pr), h: lerp(r0.h, H, pr)};
	const bar = kf(f, [[31, 0, 'out'], [43, 1]]);
	const imgOp = kf(f, [[42, 0, 'out'], [46, 1]]);
	const out = kf(f, [[43, 0, 'ease'], [50, 1]]);
	const floatY = kf(f, [[0, 8, 'ease'], [43, -4, 'ease'], [54, 0]]);
	const nWord = (i: number) => (i < 4 ? 31 : 35);
	return (
		<AbsoluteFill style={{background: X.d1, overflow: 'hidden'}}>
			<DarkBg hx={0.66} />
			<Rings f={f} items={[{x: 990, y: 540, r: 340, w: 72, c: X.lime, op: 0.38}, ...RD.slice(1)]} />
			<Arcs f={f} items={ARC_D} />
			<World cam={cam}>
				<Layer cam={cam} z={-800} dof={0.3}>
					<GhostW text="âm thanh" f={f} x={420} y={1000} px={520} />
				</Layer>
				<Layer cam={cam} z={50} fl={[4, 4.5, 0]} f={f} op={1 - out} x={-80 * out}>
					<WLine words={wds(S, 'hãy', 'chú', 'ý', 'đến', 'việc')} f={f} x={160} y={398} px={56} />
					<WLine words={wds(S, 'bạn', 'có', 'thể')} f={f} x={160} y={468} px={56} />
				</Layer>
				<Layer cam={cam} z={0} fl={[3, 5.1, 1.3]} f={f} op={1 - out} x={-80 * out}>
					{/* "nghe giọng" diễn nghĩa: từng ký tự nhấp nhô theo sóng âm */}
					<Chars text="nghe giọng" x={154} y={610} px={104} col={X.glow} glow={GLOW_G} ch={(i) => {
						// gợn sóng âm bằng keyframe: mỗi ký tự nảy lên lệch nhau 1.2f lúc từ được nói, gợn lại lần 2 ở phách mạnh f43
						const a = f - (nWord(i) - 1), o = nWord(i) + i * 1.2, o2 = 43 + i * 1.2;
						const y = kf(f, [[o - 1, 0, 'out'], [o + 3, -16, 'ease'], [o + 9, 0]]) + kf(f, [[o2 - 1, 0, 'out'], [o2 + 3, -10, 'ease'], [o2 + 9, 0]]);
						return {opacity: i === 4 ? 0 : clamp01(a / 3), transform: `translateY(${y.toFixed(1)}px)`};
					}} />
					<WLine words={wds(S, 'mình')} f={f} x={300} y={722} px={104} mode="pound" col={X.glow} glow={GLOW_G} />
				</Layer>
			</World>
			<div style={{position: 'absolute', inset: 0, perspective: 1300}}>
				<div style={{opacity: (1 - out) * cardIn}}>
					<div style={{position: 'absolute', left: r0.x - 74, top: r0.y + 4 + floatY, font: '20px P3FutR', color: 'rgba(232,237,233,0.55)'}}>hình</div>
					<div style={{position: 'absolute', left: r0.x - 74, top: r0.y + r0.h + 52 + floatY, font: '20px P3FutR', color: 'rgba(232,237,233,0.55)'}}>tiếng</div>
					<XClip c={{x0: r0.x, x1: r0.x + Math.max(20, r0.w * bar), kind: 'audio', col: 'aorange', name: 'tiếng', seed: 9, op: bar > 0 ? 1 : 0, glow: trackIn(f, 31).glow}} top={r0.y + r0.h + 40 + floatY} h={52} />
				</div>
				{/* thẻ kính viền lime (044) — tới ô nhịp f43 xoay chính diện, mở kín khung = frame đầu A-roll kế tiếp */}
				<div style={{position: 'absolute', left: r.x, top: r.y + floatY * (1 - open), width: r.w, height: r.h, opacity: cardIn, transform: `rotateY(${-16 * (1 - turn)}deg) scale(${0.9 + 0.1 * cardIn})`, transformOrigin: '30% 50%'}}>
					<GlassLime x={0} y={0} w={r.w} h={r.h} r={24 * (1 - open)} glow={(1 - open) * (1 + 0.6 * decay(f, 43, 4))} style={open > 0.98 ? {border: 'none', boxShadow: 'none'} : undefined}>
						{imgOp < 1 && (
							<svg width={r.w} height={r.h} style={{position: 'absolute', inset: 0, opacity: 1 - imgOp}}>
								<circle cx={r.w / 2} cy={r.h / 2} r={34} fill="none" stroke="rgba(200,230,75,0.7)" strokeWidth={1.6} />
								<path d={`M ${r.w / 2 - 9} ${r.h / 2 - 14} L ${r.w / 2 + 15} ${r.h / 2} L ${r.w / 2 - 9} ${r.h / 2 + 14} Z`} fill="rgba(200,230,75,0.8)" />
							</svg>
						)}
						<Img src={staticFile('aroll_f823.jpg')} style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: imgOp}} />
					</GlassLime>
				</div>
			</div>
		</AbsoluteFill>
	);
};

// ============ MG4 · 28.50–29.60 · match cut (021 cắt #1): vòng lime phình → CẮT CỨNG + ĐẢO SÁNG → đĩa xanh đậm cùng chỗ cùng cỡ ============
export const X4: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const S = SEG(4);
	if (!ok) return <AbsoluteFill style={{background: X.d1}} />;
	const cut = f >= 19;
	// camera 1 đường keyframe liền cả đoạn (không dừng ở vết cắt) → vật bàn giao trùng khít, chuyển động trôi qua cắt
	const cam = camK(f, [{f: 0, x: 40, z: -120, yaw: 5, pitch: 2}, {f: 33, x: -30, z: 70, yaw: -3, pitch: 0, e: 'sine'}], [15, 19, 21]);
	const rBlur = kf(f, [[15, 0, 'in'], [19, 3.5, 'out'], [23, 0]]); // nhoè chuyển động khi vòng phình nhanh nhất qua vết cắt (021)
	const ringT = (f - 6) / 10;
	// keyframe bán kính: vòng pound vào (f6→9→13) → phình NHANH DẦN vào vết cắt (ease-in tới 166 ở f19) → sau cắt đĩa phình tiếp CHẬM DẦN (ease-out) — vận tốc khớp
	const R = kf(f, [[5, 100, 'out'], [11, 156, 'ease'], [14, 150, 'in'], [19, 170, 'out'], [33, 184]]);
	const ink = cut ? X.ink : X.ivory;
	return (
		<AbsoluteFill style={{background: cut ? X.creamL : X.d1, overflow: 'hidden'}}>
			{cut ? <LightBg hx={0.7} hy={0.35} /> : <DarkBg hx={0.72} hy={0.35} />}
			<Rings f={f} items={cut ? RL : RD} />
			<Arcs f={f} items={cut ? ARC_L : ARC_D} col={cut ? 'rgba(18,132,74,0.22)' : undefined} dot={cut ? X.inkK : X.lime} />
			<World cam={cam}>
				<Layer cam={cam} z={-800} dof={0.3}>
					<GhostW text="khớp" f={f} x={300} y={980} px={520} light={cut} />
				</Layer>
				<Layer cam={cam} z={70} fl={[4, 4.2, 0.2]} f={f}>
					<WLine words={wds(S, 'tiếp', 'theo', 'là')} f={f} x={230} y={400} px={64} col={ink} />
				</Layer>
				<Layer cam={cam} z={0} fl={[3, 5, 1]} f={f}>
					<WLine words={wds(S, 'match', 'cut,')} f={f} x={220} y={722} px={200} mode="pound" col={cut ? X.inkK : X.glow} glow={cut ? undefined : GLOW_G} />
				</Layer>
				<Layer cam={cam} z={0}>
					{!cut && f >= 6 && (
						<div style={{position: 'absolute', left: 1110 - R, top: 360 - R, width: 2 * R, height: 2 * R, borderRadius: '50%', opacity: clamp01(ringT * 3), background: `radial-gradient(circle, ${X.d2} 0%, ${X.d1} 58%, rgba(0,0,0,0) 59%, rgba(0,0,0,0) 74%, #E4F78A 75%, ${X.lime} 82%, ${X.limeD} 88%, rgba(0,0,0,0) 89%)`, boxShadow: `0 0 40px rgba(200,230,75,0.5), 0 0 110px rgba(200,230,75,0.25)`, filter: rBlur > 0.3 ? `blur(${rBlur.toFixed(1)}px)` : undefined}} />
					)}
					{/* đĩa sau cắt = đúng mép ngoài vòng lime (0.88R) → bàn giao trùng khít */}
					{cut && <div style={{position: 'absolute', left: 1110 - 0.88 * R, top: 360 - 0.88 * R, width: 1.76 * R, height: 1.76 * R, borderRadius: '50%', background: `radial-gradient(circle at 38% 34%, ${X.g3b}, ${X.d2} 55%, ${X.d0})`, boxShadow: '0 24px 54px rgba(10,42,31,0.3)', filter: rBlur > 0.3 ? `blur(${rBlur.toFixed(1)}px)` : undefined}} />}
				</Layer>
			</World>
		</AbsoluteFill>
	);
};

// ============ MG5 · 32.90–38.77 · "vẫn tỉ lệ đó, vị trí đó xuyên qua vết cắt, giữ được mắt người xem tập trung vào chỗ bạn muốn. và cut on action," ============
export const X5: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const S = SEG(5);
	if (!ok) return <AbsoluteFill style={{background: X.creamL}} />;
	const dark = f >= 150;
	const cam = camK(f, [{f: 0, z: -40}, {f: 175, z: 70, e: 'sine'}], [23, 64, 103, 123, 151, 160]); // 1 đường đẩy vào liền cả đoạn
	const brx = -cam.x * 0.5, bry = -cam.y * 0.5, bs = 1 + cam.z / 1400;
	// các pha GỐI lên nhau (pha sau bắt đầu khi pha trước đang hãm) → không có frame đứng chết giữa các ý
	const mg = kf(f, [[46, 0, 'ease'], [60, 1]]);
	const ax = lerp(180, 480, mg), bx = lerp(780, 480, mg), cy0 = 330, cw = 480, ch = 360;
	const sweep = kf(f, [[57, 0, 'ease'], [76, 1]]) * cw;
	const foc = kf(f, [[74, 0, 'ease'], [98, 1]]);
	const shiftX = 230 * foc, cardS = 1 + 0.18 * foc, cardOp = 1 - 0.72 * foc;
	const dcx = 480 + cw * 0.64 + shiftX, dcy = cy0 + ch * 0.46;
	const discR = kf(f, [[137, 70, 'in'], [150, 1750]]) * (1 + 0.07 * decay(f, 121, 3)); // iris tăng tốc vào vết cắt (021 cắt #10)
	const discA = {x: ax + cw * 0.64, y: dcy}, discB = {x: bx + cw * 0.64, y: dcy};
	const card = (x: number, bg: string, lab: string, clip?: string) => (
		<div style={{position: 'absolute', left: x, top: cy0, width: cw, height: ch, borderRadius: 22, overflow: 'hidden', background: bg, boxShadow: '0 26px 60px rgba(40,90,50,0.2), inset 0 0 0 2px rgba(255,255,255,0.75), inset 0 0 26px rgba(200,230,75,0.25)', clipPath: clip}}>
			<svg width={cw} height={ch} style={{position: 'absolute', inset: 0}}>
				<path d={`M 0 ${ch * 0.74} C ${cw * 0.3} ${ch * 0.68}, ${cw * 0.7} ${ch * 0.8}, ${cw} ${ch * 0.72} L ${cw} ${ch} L 0 ${ch} Z`} fill="rgba(10,42,31,0.08)" />
			</svg>
			<div style={{position: 'absolute', left: 16, top: 12, font: '19px P3FutR', color: 'rgba(10,42,31,0.55)'}}>{lab}</div>
		</div>
	);
	const disc = (x: number, y: number, rr: number) => <div style={{position: 'absolute', left: x - rr, top: y - rr, width: 2 * rr, height: 2 * rr, borderRadius: '50%', background: `radial-gradient(circle at 38% 34%, ${X.g3b}, ${X.d2} 55%, ${X.d0})`, boxShadow: '0 16px 36px rgba(10,42,31,0.28)'}} />;
	const p1 = vis(f, -3, 47), p2 = vis(f, 49, 79), p3 = vis(f, 82, 140), p4 = vis(f, 150, 999);
	// cú nhảy keyframe: lấy đà f150–154 (co) → bật ở f154 "cut" → đỉnh f163 → đáp f172 (pound co–bật). Cắt sang khung gần GIỮA lúc bay (f160 "action")
	const J = jumpK(f, 154, 9, 16), pre = f < 160;
	const spK = f < 154 ? 'crouch' : J.air ? 'jump' : f < J.land + 5 ? 'crouch' : 'idle';
	const actW = [151, 151, 151, 0, 155, 155, 0, 160, 160, 160, 160, 160, 160, 160]; // "cut on action," — mỗi ký tự theo từ được nói
	return (
		<AbsoluteFill style={{background: dark ? X.d1 : X.creamL, overflow: 'hidden'}}>
			{!dark ? (
				<>
					<LightBg />
					<Rings f={f} items={RL} />
					<Arcs f={f} items={ARC_L} col="rgba(18,132,74,0.2)" dot={X.inkK} />
					<GhostW text="khớp hình" f={f} x={120} y={1010} px={300} light />
					<div style={{position: 'absolute', inset: 0, transform: `translate(${brx}px, ${bry}px) scale(${bs})`, transformOrigin: `${dcx}px ${dcy}px`}}>
						<div style={{position: 'absolute', inset: 0, opacity: cardOp, transform: `translateX(${shiftX}px) scale(${cardS})`, transformOrigin: `${dcx - shiftX}px ${dcy}px`, filter: foc > 0.05 ? `blur(${(6 * foc).toFixed(1)}px)` : undefined}}>
							{card(bx, 'linear-gradient(160deg, #F1F9CF, #CFE780)', 'clip b')}
							{card(ax, 'linear-gradient(160deg, #D6F3E5, #9EDDC0)', 'clip a', f >= 57 ? `inset(0 0 0 ${sweep}px round 22px)` : undefined)}
						</div>
						{f < 60 ? <>{disc(discB.x, discB.y, 70)}{disc(discA.x, discA.y, 70)}</> : disc(dcx, dcy, discR)}
						<div style={{opacity: p1}}>
							<Dim x0={discA.x - 70} x1={discA.x + 70} y={dcy + 104} label="ø 140" t={outC((f - 7) / 10)} col={INK_H} />
							<Dim x0={discB.x - 70} x1={discB.x + 70} y={dcy + 104} label="ø 140" t={outC((f - 9) / 10)} col={INK_H} />
							<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
								<line x1={150} x2={150 + 1140 * outC((f - 30) / 12)} y1={dcy} y2={dcy} stroke={INK_H} strokeWidth={1.2} strokeDasharray="6 6" />
								{[discA.x, discB.x].map((x, i) => (
									<g key={i} opacity={clamp01((f - 34) / 5)}>
										<line x1={x} x2={x} y1={cy0 - 26} y2={cy0 + ch + 26} stroke={INK_H} strokeWidth={1} strokeDasharray="3 5" />
										<path d={`M ${x - 10} ${dcy} H ${x + 10} M ${x} ${dcy - 10} V ${dcy + 10}`} stroke={X.lime} strokeWidth={1.6} />
										<text x={x + 16} y={cy0 - 12} fontFamily="P3FutR" fontSize={20} fill={INK_H}>x 64% · y 46%</text>
									</g>
								))}
							</svg>
						</div>
						{/* vết cắt quét qua kiểu "select it" (088): bên trái đã sang clip b, chủ thể đứng yên */}
						{f >= 57 && f < 82 && <div style={{position: 'absolute', left: (f < 60 ? ax : 480) + sweep - 1.5, top: cy0 - 30, width: 3, height: ch + 60, background: X.lime, boxShadow: `0 0 12px ${X.lime}, 0 0 30px ${X.lime}`, opacity: 1 - clamp01((f - 76) / 6)}} />}
						{f >= 82 && (
							<>
								<Reticle cx={dcx} cy={dcy} r={112 * (1 + 0.06 * decay(f, 121, 3))} f={f} t={outC((f - 84) / 14) * (1 - clamp01((f - 136) / 4))} col={INK_H} arc={0.22 + 0.5 * outC((f - 121) / 8)} arcCol={X.limeD} />
								<Brackets x={dcx - lerp(260, 150, outC((f - 86) / 12))} y={dcy - lerp(220, 150, outC((f - 86) / 12))} w={2 * lerp(260, 150, outC((f - 86) / 12))} h={2 * lerp(220, 150, outC((f - 86) / 12))} col={INK_H} op={clamp01((f - 86) / 4) * (1 - clamp01((f - 136) / 4))} />
							</>
						)}
					</div>
					<div style={{opacity: p1}}>
						<WLine words={wds(S, 'vẫn', 'tỉ', 'lệ', 'đó,')} f={f} x={180} y={222} px={60} col={X.ink} />
						<WLine words={wds(S, 'vị', 'trí', 'đó')} f={f} x={180} y={292} px={60} col={X.ink} />
					</div>
					<div style={{opacity: p2}}>
						<WLine words={wds(S, 'xuyên', 'qua')} f={f} x={480} y={790} px={56} col={X.ink} />
						<WLine words={wds(S, 'vết', 'cắt,')} f={f} x={476} y={905} px={104} mode="pound" col={X.inkK} />
					</div>
					<div style={{opacity: p3}}>
						<WLine words={wds(S, 'giữ', 'được', 'mắt', 'người', 'xem')} f={f} x={110} y={455} px={50} col={X.ink} />
						{/* "tập trung" diễn nghĩa: lấy nét — từ nhoè sang nét như rack focus */}
						<WLine words={wds(S, 'tập', 'trung')} f={f} x={104} y={590} px={124} col={X.inkK} extra={(_, a) => ({filter: a < 12 ? `blur(${(16 * (1 - outC(a / 12))).toFixed(1)}px)` : undefined})} />
						<WLine words={wds(S, 'vào', 'chỗ', 'bạn', 'muốn.')} f={f} x={110} y={668} px={50} col={X.ink} />
					</div>
				</>
			) : (
				<>
					<DarkBg hx={0.4} hy={0.5} />
					<Rings f={f} items={RD} />
					<Arcs f={f} items={ARC_D} />
					<GhostW text="hành động" f={f - 150} x={600} y={1000} px={420} />
					{pre ? (
						<>
							<div style={{position: 'absolute', left: 330 - 91 * (1 - J.lift / 40), top: 886, width: 182 * (1 - J.lift / 40), height: 18, borderRadius: '50%', background: 'rgba(0,0,0,0.38)'}} />
							<Spr k={spK} s={7} x={330} foot={900} lift={J.lift} sx={J.sx} sy={J.sy} />
						</>
					) : (
						<Spr k={spK} s={12} x={360} foot={1180} lift={J.lift} sx={J.sx} sy={J.sy} />
					)}
					<div style={{opacity: p4}}>
						<WLine words={wds(S, 'và')} f={f} x={740} y={430} px={56} />
						{/* "cut on action," diễn nghĩa: từng ký tự bật nhảy như mini việt */}
						<Chars text="cut on action," x={730} y={580} px={124} col={X.glow} glow={GLOW_G} ch={(i) => {
							const wf = actW[i] || 999, o = wf + (i % 7) * 0.7;
							return {opacity: wf === 0 ? 0 : clamp01((f - (wf - 1)) / 2), transform: `translateY(${kf(f, [[o - 1, 0, 'out'], [o + 3, -26, 'in'], [o + 7, 0, 'out'], [o + 9, 3, 'ease'], [o + 12, 0]]).toFixed(1)}px)`};
						}} />
					</div>
					{f >= 160 && f < 162 && <div style={{position: 'absolute', inset: 0, boxShadow: `inset 0 0 0 3px ${X.lime}`}} />}
				</>
			)}
		</AbsoluteFill>
	);
};

// ============ MG6 · 45.83–49.83 · "đem vào hậu kì, cắt đúng lúc hành động diễn ra và nối chúng lại với nhau. xong," ============
export const X6: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const S = SEG(6);
	if (!ok) return <AbsoluteFill style={{background: X.d1}} />;
	const cam = camK(f, [{f: 0, x: -40, z: -90, yaw: 3, pitch: 2}, {f: 60, x: 0, z: 0, yaw: 0, pitch: 3}, {f: 119, x: 30, z: 70, yaw: -3, pitch: 2}], [11, 32, 45, 74, 90, 113]);
	const CUT = 640;
	const up = kf(f, [[1, 0, 'out'], [15, 1]]);
	const V1 = trackIn(f, 3), A1v = trackIn(f, 9);
	const ph = kf(f, [[32, 160, 'ease'], [53, CUT, 'hold'], [90, CUT, 'out'], [113, 1000]]);
	const tail = kf(f, [[55, 0, 'ease'], [65, 1]]);
	const slide = kf(f, [[66, 0, 'out'], [90, 1]]);
	const g2x = lerp(930, CUT + 2, slide);
	const razor = decay(f, 53, 5), snap = decay(f, 90, 5);
	// thời gian "trong clip": góc 1 chạy theo đầu đọc, ĐÓNG BĂNG ở vết cắt (f53), góc 2 chạy tiếp đúng chỗ đó từ f90 → cú nhảy liền mạch qua vết cắt
	const fv = f < 53 ? f : f < 90 ? 53 : 53 + (f - 90);
	const J = jumpK(fv, 47, 9, 16);
	const bob = beatPunch(f, [8, 20, 32], 0.03); // mini việt nhún theo phách khi đứng chờ
	const H2 = jumpK(f, 113, 4, 5); // "xong," nhảy ăn mừng nhỏ
	const mon = f < 90
		? {k: fv < 42 ? 'idle' : fv < 47 ? 'crouch' : 'jump', s: 3, foot: 299, lift: J.lift, sx: fv < 42 ? 1 + bob * 0.5 : J.sx, sy: fv < 42 ? 1 - bob : J.sy, lab: 'góc 1'}
		: {k: f >= 113 ? 'jump' : J.air ? 'jump' : fv < J.land + 5 ? 'crouch' : 'idle', s: 6, foot: 470, lift: f >= 113 ? H2.lift : J.lift, sx: f >= 113 ? H2.sx : J.sx, sy: f >= 113 ? H2.sy : J.sy, lab: 'góc 2'};
	const thumb = (near: boolean) => (i: number, w: number, h: number) => {
		const k = near ? (['jump', 'jump', 'crouch', 'idle'] as const)[i % 4] : (['idle', 'idle', 'crouch', 'jump', 'jump'] as const)[i % 5];
		const s = near ? 2 : 1;
		return (
			<div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${X.d4}, ${X.d1})`, overflow: 'hidden'}}>
				<Img src={staticFile(`mv_px/mv_${k}.png`)} style={{position: 'absolute', left: Math.round(w / 2 - 28 * s), top: Math.round(h - (near ? 52 : 66) * s), width: 56 * s, height: 70 * s, imageRendering: 'pixelated'}} />
			</div>
		);
	};
	const pA = vis(f, -3, 31), pB = vis(f, 34, 64), pC = vis(f, 66, 110), pD = vis(f, 112, 999, 2);
	const chk = outC((f - 113) / 6);
	return (
		<AbsoluteFill style={{background: X.d1, overflow: 'hidden'}}>
			<DarkBg hx={0.62} hy={0.36} />
			<Rings f={f} items={RD} />
			<Arcs f={f} items={ARC_D} />
			<World cam={cam}>
				<Layer cam={cam} z={-800} dof={0.3}>
					<GhostW text="dựng phim" f={f} x={260} y={1000} px={460} />
				</Layer>
				<Layer cam={cam} z={-30} fl={[4, 5.2, 0.4]} f={f}>
					<GlassLime x={680} y={140} w={620} h={349} r={22} glow={0.8 + 0.8 * snap}>
						<div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 80% 90% at 50% 30%, ${X.d4} 0%, ${X.d1} 75%)`}} />
						<div style={{position: 'absolute', left: 0, right: 0, top: 299, height: 1, background: 'rgba(200,230,75,0.3)'}} />
						<div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
							<Spr k={mon.k} s={mon.s} x={mon.s === 3 ? 300 : 320} foot={mon.foot} lift={mon.lift} sx={mon.sx} sy={mon.sy} />
						</div>
						<div style={{position: 'absolute', left: 16, top: 12, font: '18px P3FutR', color: 'rgba(232,237,233,0.75)'}}>{mon.lab}</div>
					</GlassLime>
				</Layer>
				<Layer cam={cam} z={40} y={60 * (1 - up)} rx={10} op={clamp01(up * 1.5)}>
					<Ruler x0={160} x1={1320} y={640} step={12} sec0={0} ph={ph} col="rgba(232,237,233,0.32)" phCol={X.lime} />
					{/* LOOK + ANIMATION timeline r10: góc 1 xanh lá, góc 2 tím, tiếng hồng / cam; track hình vào f3, track tiếng xếp tầng f9 */}
					<XClip c={{x0: 160, x1: f < 53 ? 900 : CUT, kind: 'video', col: 'agreen', name: 'góc 1', seed: 11, thumb: thumb(false), dy: V1.dy, op: V1.op, glow: V1.glow}} top={668} h={110} />
					{f >= 53 && tail < 1 && <XClip c={{x0: CUT + 2, x1: 900, kind: 'video', col: 'dim', seed: 11, dy: -46 * tail, op: 1 - tail, thumb: thumb(false)}} top={668} h={110} />}
					<XClip c={{x0: g2x, x1: g2x + 620, kind: 'video', col: 'apurple', name: 'góc 2', seed: 12, op: (f < 66 ? 0.55 : 1) * V1.op, dy: (f < 66 ? -14 : 0) + V1.dy, glow: V1.glow + 2 * snap, thumb: thumb(true)}} top={668} h={110} />
					<XClip c={{x0: 160, x1: f < 53 ? 900 : CUT, kind: 'audio', col: 'apink', seed: 13, dy: A1v.dy, op: A1v.op, glow: A1v.glow}} top={794} h={44} />
					<XClip c={{x0: g2x, x1: g2x + 620, kind: 'audio', col: 'aorange', seed: 14, op: (f < 66 ? 0.4 : 1) * A1v.op, dy: A1v.dy, glow: A1v.glow + 1.5 * snap}} top={794} h={44} />
					{razor > 0.02 && <div style={{position: 'absolute', left: CUT - 1.5, top: 652, width: 3, height: 200, background: X.lime, opacity: razor, boxShadow: `0 0 16px ${X.lime}`}} />}
					{snap > 0.02 && <div style={{position: 'absolute', left: CUT - 1, top: 660, width: 2, height: 186, background: '#F1FAB8', opacity: snap, boxShadow: '0 0 18px rgba(241,250,184,0.9)'}} />}
					<XPlayhead x={ph} top={660} bottom={846} />
				</Layer>
				<Layer cam={cam} z={40} fl={[4, 4.6, 0.2]} f={f}>
					<div style={{opacity: pA}}>
						<WLine words={wds(S, 'đem', 'vào')} f={f} x={166} y={250} px={56} />
						<WLine words={wds(S, 'hậu', 'kì,')} f={f} x={160} y={372} px={112} mode="pound" col={X.glow} glow={GLOW_G} />
					</div>
					<div style={{opacity: pB}}>
						<WLine words={wds(S, 'cắt', 'đúng', 'lúc')} f={f} x={166} y={250} px={56} />
						<WLine words={wds(S, 'hành', 'động')} f={f} x={160} y={372} px={100} mode="pound" col={X.glow} glow={GLOW_G} />
						<WLine words={wds(S, 'diễn', 'ra')} f={f} x={166} y={448} px={56} />
					</div>
					<div style={{opacity: pC}}>
						<WLine words={wds(S, 'và')} f={f} x={166} y={250} px={56} />
						<WLine words={wds(S, 'nối', 'chúng', 'lại')} f={f} x={160} y={365} px={76} mode="pound" col={X.glow} glow={GLOW_G} />
						<WLine words={wds(S, 'với', 'nhau.')} f={f} x={166} y={448} px={56} />
					</div>
					<div style={{opacity: pD}}>
						<WLine words={wds(S, 'xong,')} f={f} x={160} y={380} px={150} mode="pound" col={X.glow} glow={GLOW_G} />
						<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
							<circle cx={600} cy={318} r={36} fill="none" stroke={X.lime} strokeWidth={3} strokeDasharray={2 * Math.PI * 36} strokeDashoffset={2 * Math.PI * 36 * (1 - chk)} transform="rotate(-90 600 318)" style={{filter: `drop-shadow(0 0 6px ${X.lime})`}} />
							<path d="M 584 319 L 596 331 L 618 306" fill="none" stroke={X.lime} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={60} strokeDashoffset={60 * (1 - outC((f - 115) / 4))} />
						</svg>
					</div>
				</Layer>
				<Obj w={320} h={320} x={-640} y={420} z={520} cam={cam} dof={2.6}>
					<Plus3D s={320} rx={24 + f * 0.4} ry={30 - f * 0.5} rz={-10 + f * 0.3} />
				</Obj>
			</World>
		</AbsoluteFill>
	);
};
