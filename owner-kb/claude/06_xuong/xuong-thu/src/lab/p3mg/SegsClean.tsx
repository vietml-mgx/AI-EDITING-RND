// PHASE 3 · v3 (đợt QC 3) — 6 đoạn MG hướng APPLE CLEAN: giữ camera 3D + thở + easing của v2 (Việt QC1), bỏ ảnh texture đậm (Việt QC2),
// cuộn phim + timeline vẽ vector chi tiết (kitClean). Đoạn 5–6 có mini Việt pixel art 32-bit (Việt chốt 12/11).
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, Ghost, Hud, Line, SEG, W, H, clamp01, inC, lerp, outC, useFonts, wds} from './kit';
import {Layer, World, camAt} from './kit3d';
import {Brackets, CL, Clip, CreamBg, Dim, FilmStrip, Glass, GridPlane, Obj, Playhead, Reticle, Ruler, Sheen, SpaceBg, TrackLabel, Vig} from './kitClean';

const spring = (t: number) => (t <= 0 ? 0 : 1 - Math.exp(-6 * t) * Math.cos(9 * t));
const decay = (f: number, at: number, k = 6) => (f >= at ? Math.exp(-(f - at) / k) : 0);
const ioC = (t: number) => { const x = clamp01(t); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const vis = (f: number, a: number, b: number, k = 3) => clamp01((f - a) / k) * (1 - clamp01((f - b) / k)); // hiện trong [a,b], mờ vào/ra k frame
const Far: React.FC<{cam: ReturnType<typeof camAt>; dark?: boolean}> = ({cam, dark}) => (
	<Layer cam={cam} z={-1600} dof={0}>
		<GridPlane dark={dark} />
	</Layer>
);
const Flash: React.FC<{f: number; at: number; peak?: number; col?: string}> = ({f, at, peak = 0.3, col = '#F3EFE7'}) =>
	f >= at && f < at + 4 ? <div style={{position: 'absolute', inset: 0, background: col, opacity: peak * [1, 0.55, 0.25, 0.1][f - at]}} /> : null;

// sprite mini Việt pixel (56×70, phóng nearest — giữ lưới pixel). x = tâm ngang, foot = đường chân, lift = số pixel sprite nhấc lên
const Spr: React.FC<{k: string; s: number; x: number; foot: number; lift?: number; op?: number}> = ({k, s, x, foot, lift = 0, op = 1}) => (
	<Img src={staticFile(`mv_px/mv_${k}.png`)} style={{position: 'absolute', left: Math.round(x - 28 * s), top: Math.round(foot - 66 * s - lift * s), width: 56 * s, height: 70 * s, imageRendering: 'pixelated', opacity: op}} />
);
const hop = (t: number, peak = 16) => Math.round(peak * 4 * clamp01(t) * (1 - clamp01(t)));

// ============ MG1 · 7.17–11.20 · "không. thực ra nó nằm ở những vết cắt. đơn giản nhất là hard cut, rất dễ," ============
export const C1: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const S = SEG(1);
	if (!ok) return <AbsoluteFill style={{background: CL.bgB}} />;
	const B = f >= 63;
	const cam = B
		? camAt(f, [{f: 63, x: -360, y: 40, z: -60, yaw: 9, pitch: 5}, {f: 86, x: 0, y: 20, z: 30, yaw: 0, pitch: 3}, {f: 121, x: 110, y: 0, z: 80, yaw: -5, pitch: 2}])
		: camAt(f, [{f: 0, z: -320, yaw: -4}, {f: 7, z: 0, yaw: -2, e: 'out'}, {f: 62, z: 110, x: 40, yaw: 4}]);
	const rec = outC((f - 13) / 12);
	const ph = f < 85 ? lerp(270, 704, inC((f - 63) / 22)) : 704 + (f - 85) * 1.2;
	const hit = f >= 85 && f < 92 ? 1 - (f - 85) / 7 : 0;
	const tl = spring((f - 63) / 14);
	const world = (
		<World cam={cam}>
			<Far cam={cam} />
			{!B && (
				<>
					<Layer cam={cam} z={-900 * rec} x={-560 * rec} y={-340 * rec} op={1 - 0.7 * rec}>
						<Line words={wds(S, 'không.')} f={f} x={170} y={650} px={320} kw />
					</Layer>
					<Layer cam={cam} z={60} fl={[5, 4.1, 0]} f={f}>
						<Line words={wds(S, 'thực', 'ra', 'nó', 'nằm', 'ở')} f={f} x={330} y={455} px={70} />
						<Line words={wds(S, 'những')} f={f} x={330} y={548} px={70} fade />
					</Layer>
					<Layer cam={cam} z={0} fl={[4, 5.3, 1]} f={f}>
						<Line words={wds(S, 'vết', 'cắt.')} f={f} x={300} y={722} px={240} kw />
					</Layer>
					{f >= 50 && f < 60 && (
						<Layer cam={cam} z={30}>
							<div style={{position: 'absolute', left: 758, top: -40, width: 3, height: (H + 80) * outC((f - 50) / 4), background: '#FFF6D8', boxShadow: '0 0 10px #F4C70F, 0 0 34px rgba(244,199,15,0.6)', opacity: f < 56 ? 1 : 1 - (f - 56) / 4}} />
						</Layer>
					)}
					{/* dải phim vector chi tiết, chạy chậm, nét gần như rõ */}
					<Obj w={1300} h={110} x={470 - f * 1.2} y={60} z={300} rz={104} cam={cam} dof={0.35}>
						<FilmStrip len={1300} th={110} off={f * 3} seed={1} />
					</Obj>
				</>
			)}
			{B && (
				<>
					<Layer cam={cam} z={-900}>
						<Ghost text="cut" f={f - 63} x={520} y={760} px={560} op={0.45} />
					</Layer>
					{/* timeline vector nằm nghiêng như trên bàn dựng */}
					<Layer cam={cam} z={0} y={240 + 40 * (1 - tl)} rx={46} op={clamp01(tl * 1.4)}>
						<Ruler x0={250} x1={1190} y={462} step={11.75} sec0={8} ph={ph} />
						<TrackLabel x={196} y={520} t="v1" />
						<TrackLabel x={196} y={616} t="a1" />
						<Clip c={{x0: 250, x1: 700, kind: 'video', col: 'teal', name: 'clip a', seed: 1}} top={488} h={104} />
						<Clip c={{x0: 708, x1: 1190, kind: 'video', col: 'blue', name: 'clip b', seed: 2, glow: 1 + 2.5 * hit}} top={488} h={104} />
						<Clip c={{x0: 250, x1: 700, kind: 'audio', col: 'dim', seed: 3}} top={604} h={48} />
						<Clip c={{x0: 708, x1: 1190, kind: 'audio', col: 'dim', seed: 4}} top={604} h={48} />
						<div style={{position: 'absolute', left: 703, top: 480, width: 2, height: 180, background: '#FFF6D8', opacity: 0.25 + 0.75 * hit, boxShadow: `0 0 ${22 * hit}px #F4C70F`}} />
						<Playhead x={ph} top={480} bottom={664} />
					</Layer>
					<Layer cam={cam} z={90} fl={[4, 4.6, 0.3]} f={f}>
						<Line words={wds(S, 'đơn', 'giản', 'nhất', 'là')} f={f} x={255} y={400} px={64} />
					</Layer>
					<Layer cam={cam} z={0} fl={[3, 5.5, 1.4]} f={f}>
						<Line words={wds(S, 'hard', 'cut,')} f={f} x={240} y={590} px={220} kw />
					</Layer>
					<Layer cam={cam} z={180} fl={[5, 3.9, 2.1]} f={f}>
						<Line words={wds(S, 'rất', 'dễ,')} f={f} x={1180} y={420} px={84} anchor="r" />
					</Layer>
					<Obj w={1300} h={110} x={-700} y={60 + (f - 63) * 1.2} z={460} rz={80} cam={cam} dof={0.35}>
						<FilmStrip len={1300} th={110} off={f * 3} seed={2} />
					</Obj>
				</>
			)}
		</World>
	);
	const sliceAmp = B || f < 53 ? 0 : f < 56 ? outC((f - 53) / 3) : f < 58 ? 1 : 1 - outC((f - 58) / 5);
	return (
		<AbsoluteFill style={{background: CL.bgC, overflow: 'hidden'}}>
			<SpaceBg f={f} />
			{sliceAmp > 0
				? [[0, 520, -22], [520, 960, 14], [960, 1440, -10]].map(([x0, x1, dy], i) => (
						<div key={i} style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${W - x1}px 0 ${x0}px)`, transform: `translateY(${dy * sliceAmp}px)`}}>{world}</div>
					))
				: world}
			<Vig />
			<Sheen amt={0.42 * decay(f, 1, 6) + 0.3 * decay(f, 63, 4) + 0.3 * hit} x={-200 + f * 14} />
			<Flash f={f} at={1} peak={0.3} />
			<Hud f={f} segF0={S.f0} label="01 / 04" />
		</AbsoluteFill>
	);
};

// ============ MG2 · 19.17–21.77 · "thứ 2 là j cut, xuất hiện trong rất nhiều bộ phim điện ảnh." ============
export const C2: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const S = SEG(2);
	if (!ok) return <AbsoluteFill style={{background: CL.bgB}} />;
	const B = f >= 36;
	const cam = B ? camAt(f, [{f: 36, x: 0, z: -220, yaw: -3}, {f: 77, x: 30, z: 110, yaw: 2}]) : camAt(f, [{f: 0, x: -60, z: -140, yaw: 7, pitch: 2}, {f: 35, x: 40, z: 70, yaw: -4, pitch: 4}]);
	const tl = spring((f - 14) / 14);
	const lead = f < 23 ? 0 : outC((f - 23) / 12);
	const audioX = lerp(772, 560, lead);
	const lb = B ? outC((f - 38) / 8) * 239 : 0;
	return (
		<AbsoluteFill style={{background: CL.bgC, overflow: 'hidden'}}>
			<SpaceBg f={f} hx={B ? 0.62 : 0.56} />
			<World cam={cam}>
				<Far cam={cam} />
				{!B && (
					<>
						<Layer cam={cam} z={-1000}>
							<Ghost text="J" f={f} x={900} y={880} px={900} op={0.45} />
						</Layer>
						<Layer cam={cam} z={0} y={240 + 40 * (1 - tl)} rx={46} op={clamp01(tl * 1.4)}>
							<Ruler x0={250} x1={1190} y={470} step={11.75} sec0={19} />
							<TrackLabel x={168} y={514} t="hình" />
							<TrackLabel x={168} y={588} t="tiếng" />
							<Clip c={{x0: 250, x1: 760, kind: 'video', col: 'teal', name: 'clip a', seed: 5}} top={492} h={66} />
							<Clip c={{x0: 772, x1: 1190, kind: 'video', col: 'blue', name: 'clip b', seed: 6}} top={492} h={66} />
							<Clip c={{x0: 250, x1: audioX - 8, kind: 'audio', col: 'dim', seed: 7}} top={570} h={44} />
							<Clip c={{x0: audioX, x1: 1190, kind: 'audio', col: 'y', name: 'tiếng clip b', seed: 8}} top={570} h={44} />
							<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
								<path d={`M ${audioX + 4} 592 C ${audioX - 44} 592, ${audioX - 44} 525, ${772 - 6} 525`} stroke={C.y} strokeWidth={3.5} fill="none" strokeLinecap="round" strokeDasharray="600" strokeDashoffset={600 * (1 - lead)} style={{filter: 'drop-shadow(0 0 5px rgba(244,199,15,0.85))'}} />
							</svg>
						</Layer>
						<Layer cam={cam} z={80} fl={[4, 4.4, 0]} f={f}>
							<Line words={wds(S, 'thứ', '2', 'là')} f={f} x={250} y={380} px={70} />
						</Layer>
						<Layer cam={cam} z={0} fl={[3, 5.6, 1]} f={f}>
							<Line words={[...wds(S, 'j'), ...wds(S, 'cut,')].map((w) => ({...w, w: w.w.toLowerCase()}))} f={f} x={238} y={592} px={250} kw />
						</Layer>
					</>
				)}
				{B && (
					<>
						{/* chùm sáng máy chiếu: gradient mềm, không loang */}
						<Layer cam={cam} z={-350} dof={0.3}>
							<div style={{position: 'absolute', left: 300, top: 0, width: 1500, height: H, background: 'linear-gradient(205deg, rgba(190,235,230,0.16) 0%, rgba(190,235,230,0.05) 38%, rgba(0,0,0,0) 62%)', clipPath: 'polygon(100% 0, 100% 18%, 0 100%, 34% 100%)'}} />
						</Layer>
						<Obj w={1250} h={100} x={-740} y={-40} z={-300} rz={96} cam={cam} dof={0.3} op={0.85}>
							<FilmStrip len={1250} th={100} off={f * 4} seed={3} />
						</Obj>
						<Obj w={1600} h={118} x={950 - (f - 36) * 24} y={-300} z={-150} ry={-12} rz={-6} cam={cam} dof={0.15}>
							<FilmStrip len={1600} th={118} off={f * 5} seed={4} />
						</Obj>
						<Layer cam={cam} z={60} fl={[4, 4.8, 0.6]} f={f}>
							<Line words={wds(S, 'xuất', 'hiện', 'trong')} f={f} x={262} y={430} px={62} />
							<Line words={wds(S, 'rất', 'nhiều', 'bộ')} f={f} x={262} y={508} px={62} />
						</Layer>
						<Layer cam={cam} z={0} fl={[3, 5.2, 1.7]} f={f}>
							<Line words={wds(S, 'phim', 'điện', 'ảnh.')} f={f} x={250} y={690} px={185} kw />
						</Layer>
					</>
				)}
			</World>
			<Vig />
			<Sheen amt={0.32 * decay(f, 36, 4) + 0.22 * decay(f, 17, 5)} x={f * 12} />
			{lb > 0 && (
				<>
					<div style={{position: 'absolute', left: 0, top: 0, width: W, height: lb, background: C.ink, borderBottom: '1px solid rgba(243,239,231,0.08)'}} />
					<div style={{position: 'absolute', left: 0, bottom: 0, width: W, height: lb, background: C.ink, borderTop: '1px solid rgba(243,239,231,0.08)'}} />
				</>
			)}
			<Hud f={f} segF0={S.f0} label="02 / 04" />
		</AbsoluteFill>
	);
};

// ============ MG3 · 25.60–27.43 · "hãy chú ý đến việc bạn có thể nghe giọng mình" (tiếng tới trước hình) ============
export const C3: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const S = SEG(3);
	if (!ok) return <AbsoluteFill style={{background: CL.bgB}} />;
	const cam = camAt(f, [{f: 0, x: -30, z: -90, yaw: -5, pitch: 1}, {f: 43, x: 20, z: 40, yaw: 2}]);
	const cardIn = spring(f / 10);
	const turn = f < 43 ? 0 : outC((f - 43) / 6);
	const open = f < 49 ? 0 : ioC((f - 49) / 6);
	const r0 = {x: 720, y: 330, w: 540, h: 405};
	const mid = {x: lerp(r0.x, 640, turn), y: lerp(r0.y, 320, turn), w: r0.w, h: r0.h};
	const r = {x: lerp(mid.x, 0, open), y: lerp(mid.y, 0, open), w: lerp(mid.w, W, open), h: lerp(mid.h, H, open)};
	const bar = f < 31 ? 0 : outC((f - 31) / 12);
	const imgOp = f < 43 ? 0 : clamp01((f - 43) / 3);
	const out = clamp01((f - 44) / 7);
	const floatY = 6 * Math.sin((2 * Math.PI * f) / (4.3 * 30));
	return (
		<AbsoluteFill style={{background: CL.bgC, overflow: 'hidden'}}>
			<SpaceBg f={f} hx={0.68} />
			<World cam={cam}>
				<Far cam={cam} />
				<Layer cam={cam} z={-900}>
					<Ghost text="nghe" f={f} x={520} y={940} px={420} op={0.45} />
				</Layer>
				<Layer cam={cam} z={50} fl={[4, 4.5, 0]} f={f} op={1 - out} x={-80 * out}>
					<Line words={wds(S, 'hãy', 'chú', 'ý', 'đến', 'việc')} f={f} x={170} y={398} px={56} />
					<Line words={wds(S, 'bạn', 'có', 'thể')} f={f} x={170} y={468} px={56} />
				</Layer>
				<Layer cam={cam} z={0} fl={[3, 5.1, 1.3]} f={f} op={1 - out} x={-80 * out}>
					<Line words={wds(S, 'nghe', 'giọng')} f={f} x={164} y={600} px={104} kw />
					<Line words={wds(S, 'mình')} f={f} x={300} y={712} px={104} kw />
				</Layer>
			</World>
			<Vig />
			<div style={{position: 'absolute', inset: 0, perspective: 1300}}>
				<div style={{opacity: (1 - out) * cardIn}}>
					<Brackets x={r0.x - 18} y={r0.y - 18 + floatY} w={r0.w + 36} h={r0.h + 36} />
					<div style={{position: 'absolute', left: r0.x - 74, top: r0.y + 4 + floatY, font: `20px P3FutR`, color: 'rgba(243,239,231,0.55)'}}>hình</div>
					<div style={{position: 'absolute', left: r0.x - 74, top: r0.y + r0.h + 52 + floatY, font: `20px P3FutR`, color: 'rgba(243,239,231,0.55)'}}>tiếng</div>
					<Clip c={{x0: r0.x, x1: r0.x + Math.max(20, r0.w * bar), kind: 'audio', col: 'y', name: 'tiếng', seed: 9, op: bar > 0 ? 1 : 0}} top={r0.y + r0.h + 40 + floatY} h={50} />
				</div>
				{/* thẻ HÌNH = tấm kính mờ viền mảnh; tới ô nhịp f43 xoay chính diện rồi mở kín khung = frame đầu A-roll kế tiếp */}
				<div style={{position: 'absolute', left: r.x, top: r.y + floatY * (1 - open), width: r.w, height: r.h, borderRadius: 22 * (1 - open), overflow: 'hidden', opacity: cardIn, transform: `rotateY(${-16 * (1 - turn)}deg) scale(${0.9 + 0.1 * cardIn})`, transformOrigin: '30% 50%', background: 'linear-gradient(160deg, rgba(255,255,255,0.12), rgba(255,255,255,0.03) 60%)', border: open < 1 ? '1px solid rgba(255,255,255,0.2)' : undefined, boxShadow: open < 1 ? '0 30px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.3)' : undefined, boxSizing: 'border-box'}}>
					{imgOp < 1 && (
						<svg width={r.w} height={r.h} style={{position: 'absolute', inset: 0, opacity: 1 - imgOp}}>
							<circle cx={r.w / 2} cy={r.h / 2} r={34} fill="none" stroke="rgba(243,239,231,0.45)" strokeWidth={1.5} />
							<path d={`M ${r.w / 2 - 9} ${r.h / 2 - 14} L ${r.w / 2 + 15} ${r.h / 2} L ${r.w / 2 - 9} ${r.h / 2 + 14} Z`} fill="rgba(243,239,231,0.55)" />
						</svg>
					)}
					<Img src={staticFile('aroll_f823.jpg')} style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: imgOp}} />
				</div>
			</div>
			<Sheen amt={0.3 * decay(f, 43, 6) * (1 - open)} x={f * 10} />
			<div style={{opacity: 1 - open}}>
				<Hud f={f} segF0={S.f0} label="02 / 04" />
			</div>
		</AbsoluteFill>
	);
};

// ============ MG4 · 28.50–29.60 · match cut: vòng ngắm (vector) → cắt cứng → đĩa tối cùng chỗ cùng cỡ, nền đảo tối → kem ============
export const C4: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const S = SEG(4);
	if (!ok) return <AbsoluteFill style={{background: CL.bgB}} />;
	const cut = f >= 19;
	const cam = camAt(f, [{f: 0, x: 40, z: -120, yaw: 5, pitch: 2}, {f: 19, x: 0, z: 20, yaw: 0}, {f: 33, x: -30, z: 70, yaw: -3}]);
	const ringT = (f - 6) / 12;
	const ry = 40 * (1 - spring(ringT));
	const pulse = f >= 31 ? 1 + 0.08 * Math.exp(-(f - 31) / 3) : 1;
	const ink = cut ? CL.ink : undefined;
	return (
		<AbsoluteFill style={{background: cut ? '#EDE6D8' : CL.bgC, overflow: 'hidden'}}>
			{cut ? <CreamBg /> : <SpaceBg f={f} hx={0.72} hy={0.33} />}
			<World cam={cam}>
				<Far cam={cam} dark={cut} />
				<Layer cam={cam} z={70} fl={[4, 4.2, 0.2]} f={f}>
					<Line words={wds(S, 'tiếp', 'theo', 'là')} f={f} x={230} y={400} px={64} color={ink} />
				</Layer>
				<Layer cam={cam} z={0} fl={[3, 5, 1]} f={f}>
					<Line words={wds(S, 'match', 'cut,')} f={f} x={220} y={712} px={200} kw color={ink} />
				</Layer>
				<Layer cam={cam} z={0}>
					{!cut && f >= 6 && (
						<div style={{position: 'absolute', inset: 0, transform: `perspective(900px) rotateY(${ry}deg) scale(${0.7 + 0.3 * spring(ringT)})`, transformOrigin: '1110px 360px', opacity: clamp01(ringT * 3)}}>
							<div style={{position: 'absolute', left: 1110 - 92, top: 360 - 92, width: 184, height: 184, borderRadius: '50%', background: 'radial-gradient(circle at 38% 32%, rgba(140,215,212,0.35), rgba(8,32,36,0.85) 70%)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.3), 0 0 0 1px rgba(255,255,255,0.14)'}} />
							<Reticle cx={1110} cy={360} r={150} f={f} t={clamp01(ringT * 1.4)} arc={0.34} />
						</div>
					)}
					{cut && <div style={{position: 'absolute', left: 1110 - 150, top: 360 - 150, width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle at 38% 35%, #1B3D42, #061A1E 70%)', transform: `scale(${pulse})`, boxShadow: '0 22px 50px rgba(6,26,30,0.28)'}} />}
				</Layer>
			</World>
			<Vig light={cut} />
			{f === 19 && <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: 0.5}} />}
			<Hud f={f} segF0={S.f0} label="03 / 04" dark={cut} />
		</AbsoluteFill>
	);
};

// ============ MG5 · 32.90–38.77 · "vẫn tỉ lệ đó, vị trí đó xuyên qua vết cắt, giữ được mắt người xem tập trung vào chỗ bạn muốn. và cut on action," ============
export const C5: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const S = SEG(5);
	if (!ok) return <AbsoluteFill style={{background: '#EDE6D8'}} />;
	const dark = f >= 150;
	const cam = camAt(f, [{f: 0, z: -40}, {f: 80, z: 0}, {f: 140, z: 60}]);
	const brx = -cam.x * 0.5, bry = -cam.y * 0.5, bs = 1 + cam.z / 1400;
	const INK = CL.ink, HAIRK = 'rgba(12,43,48,0.58)';
	// thẻ clip a / clip b → gộp về cùng chỗ (f49–60) → vết cắt quét qua (f60–76) → lùi mờ, chỉ còn chủ thể (f80+)
	const mg = ioC((f - 49) / 11);
	const ax = lerp(180, 480, mg), bx = lerp(780, 480, mg), cy0 = 330, cw = 480, ch = 360;
	const sweep = clamp01((f - 60) / 16) * cw;
	const foc = ioC((f - 80) / 18);
	const shiftX = 230 * foc, cardS = 1 + 0.18 * foc, cardOp = 1 - 0.72 * foc;
	const dcx = 480 + cw * 0.64 + shiftX, dcy = cy0 + ch * 0.46;
	const discR = 70 * (f < 140 ? 1 : 1 + 24 * inC((f - 140) / 10)) * (1 + 0.07 * decay(f, 121, 3));
	const discA = {x: ax + cw * 0.64, y: dcy}, discB = {x: bx + cw * 0.64, y: dcy};
	const card = (x: number, bg: string, lab: string, clip?: string) => (
		<div style={{position: 'absolute', left: x, top: cy0, width: cw, height: ch, borderRadius: 18, overflow: 'hidden', background: bg, boxShadow: '0 24px 60px rgba(70,50,20,0.18), inset 0 0 0 1px rgba(12,43,48,0.14), inset 0 1px 0 rgba(255,255,255,0.6)', clipPath: clip}}>
			<svg width={cw} height={ch} style={{position: 'absolute', inset: 0}}>
				<path d={`M 0 ${ch * 0.74} C ${cw * 0.3} ${ch * 0.68}, ${cw * 0.7} ${ch * 0.8}, ${cw} ${ch * 0.72} L ${cw} ${ch} L 0 ${ch} Z`} fill="rgba(12,43,48,0.07)" />
				<line x1={0} x2={cw} y1={ch * 0.74} y2={ch * 0.74} stroke="rgba(12,43,48,0.12)" />
			</svg>
			<div style={{position: 'absolute', left: 16, top: 12, font: '18px P3FutR', color: 'rgba(12,43,48,0.5)', letterSpacing: '0.04em'}}>{lab}</div>
		</div>
	);
	const disc = (x: number, y: number, r: number) => <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: '50%', background: 'radial-gradient(circle at 38% 35%, #1B3D42, #061A1E 70%)', boxShadow: '0 16px 36px rgba(6,26,30,0.28)'}} />;
	const p1 = vis(f, -3, 47), p2 = vis(f, 49, 79), p3 = vis(f, 82, 140), p4 = vis(f, 150, 999);
	// mini Việt: lấy đà → bật nhảy → CẮT GIỮA LÚC BAY (f160) sang khung gần hơn, chuyển động đi tiếp
	const tj = (f - 154) / 18;
	const pre = f < 160;
	const spK = f < 154 ? 'crouch' : f < 172 ? 'jump' : 'crouch';
	return (
		<AbsoluteFill style={{background: dark ? CL.bgC : '#EDE6D8', overflow: 'hidden'}}>
			{!dark ? (
				<>
					<CreamBg />
					<div style={{position: 'absolute', inset: 0, transform: `translate(${brx * 0.4}px, ${bry * 0.4}px)`}}>
						<GridPlane dark op={0.9} />
					</div>
					<div style={{position: 'absolute', inset: 0, transform: `translate(${brx}px, ${bry}px) scale(${bs})`, transformOrigin: `${dcx}px ${dcy}px`}}>
						<div style={{position: 'absolute', inset: 0, opacity: cardOp, transform: `translateX(${shiftX}px) scale(${cardS})`, transformOrigin: `${dcx - shiftX}px ${dcy}px`, filter: foc > 0.05 ? `blur(${(6 * foc).toFixed(1)}px)` : undefined}}>
							{card(bx, 'linear-gradient(160deg, #EBD9BF, #C9A57C)', 'clip b')}
							{card(ax, 'linear-gradient(160deg, #D3E7E4, #9DC4C1)', 'clip a', f >= 60 ? `inset(0 0 0 ${sweep}px round 18px)` : undefined)}
						</div>
						{f < 60 ? <>{disc(discB.x, discB.y, 70)}{disc(discA.x, discA.y, 70)}</> : disc(dcx, dcy, discR)}
						{/* tỉ lệ: đường kích thước dưới mỗi chủ thể · vị trí: đường gióng ngang xuyên 2 thẻ + chữ thập tâm */}
						<div style={{opacity: p1}}>
							<Dim x0={discA.x - 70} x1={discA.x + 70} y={dcy + 104} label="ø 140" t={outC((f - 7) / 10)} col={HAIRK} />
							<Dim x0={discB.x - 70} x1={discB.x + 70} y={dcy + 104} label="ø 140" t={outC((f - 9) / 10)} col={HAIRK} />
							<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
								<line x1={150} x2={150 + 1140 * outC((f - 30) / 12)} y1={dcy} y2={dcy} stroke={HAIRK} strokeWidth={1.2} strokeDasharray="6 6" />
								{[discA.x, discB.x].map((x, i) => (
									<g key={i} opacity={clamp01((f - 34) / 5)}>
										<line x1={x} x2={x} y1={cy0 - 26} y2={cy0 + ch + 26} stroke={HAIRK} strokeWidth={1} strokeDasharray="3 5" />
										<path d={`M ${x - 10} ${dcy} H ${x + 10} M ${x} ${dcy - 10} V ${dcy + 10}`} stroke="rgba(243,239,231,0.9)" strokeWidth={1.4} />
										<text x={x + 16} y={cy0 - 12} fontFamily="P3FutR" fontSize={20} fill={HAIRK} letterSpacing="0.05em">x 64% · y 46%</text>
									</g>
								))}
							</svg>
						</div>
						{/* vết cắt quét qua: bên trái là clip b, bên phải còn clip a — chủ thể đứng yên */}
						{f >= 60 && f < 82 && <div style={{position: 'absolute', left: 480 + sweep - 1.5, top: cy0 - 30, width: 3, height: ch + 60, background: C.y, boxShadow: '0 0 12px rgba(244,199,15,0.9)', opacity: 1 - clamp01((f - 76) / 6)}} />}
						{f >= 82 && (
							<>
								<Reticle cx={dcx} cy={dcy} r={112 * (1 + 0.06 * decay(f, 121, 3))} f={f} t={outC((f - 84) / 14) * (1 - clamp01((f - 136) / 4))} col={HAIRK} arc={0.22 + 0.5 * outC((f - 121) / 8)} />
								<Brackets x={dcx - lerp(260, 150, outC((f - 86) / 12))} y={dcy - lerp(220, 150, outC((f - 86) / 12))} w={2 * lerp(260, 150, outC((f - 86) / 12))} h={2 * lerp(220, 150, outC((f - 86) / 12))} col={HAIRK} op={clamp01((f - 86) / 4) * (1 - clamp01((f - 136) / 4))} />
							</>
						)}
					</div>
					<div style={{position: 'absolute', inset: 0}}>
						<div style={{opacity: p1}}>
							<Line words={wds(S, 'vẫn', 'tỉ', 'lệ', 'đó,')} f={f} x={180} y={222} px={60} color={INK} />
							<Line words={wds(S, 'vị', 'trí', 'đó')} f={f} x={180} y={292} px={60} color={INK} />
						</div>
						<div style={{opacity: p2}}>
							<Line words={wds(S, 'xuyên', 'qua')} f={f} x={480} y={790} px={56} color={INK} />
							<Line words={wds(S, 'vết', 'cắt,')} f={f} x={476} y={905} px={104} kw color={INK} />
						</div>
						<div style={{opacity: p3}}>
							<Line words={wds(S, 'giữ', 'được', 'mắt', 'người', 'xem')} f={f} x={110} y={455} px={50} color={INK} />
							<Line words={wds(S, 'tập', 'trung')} f={f} x={104} y={590} px={124} kw color={INK} />
							<Line words={wds(S, 'vào', 'chỗ', 'bạn', 'muốn.')} f={f} x={110} y={668} px={50} color={INK} />
						</div>
					</div>
					<Vig light />
					<Hud f={f} segF0={S.f0} label="03 / 04" dark />
				</>
			) : (
				<>
					<SpaceBg f={f} hx={0.4} hy={0.5} />
					<div style={{position: 'absolute', inset: 0, transform: `translate(${brx * 0.4}px, ${bry * 0.4}px)`}}>
						<GridPlane op={0.9} />
					</div>
					{pre ? (
						<>
							<div style={{position: 'absolute', left: 330 - 13 * 7 * (1 - hop(tj) / 40), top: 900 - 14, width: 2 * 13 * 7 * (1 - hop(tj) / 40), height: 18, borderRadius: '50%', background: 'rgba(0,0,0,0.38)'}} />
							<Spr k={spK} s={7} x={330} foot={900} lift={f < 154 ? 0 : hop(tj)} />
						</>
					) : (
						<Spr k={spK} s={12} x={360} foot={1180} lift={f < 172 ? hop(tj) : 0} />
					)}
					<div style={{opacity: p4}}>
						<Line words={wds(S, 'và')} f={f} x={740} y={430} px={56} />
						<Line words={wds(S, 'cut', 'on', 'action,')} f={f} x={730} y={580} px={128} kw />
					</div>
					{f >= 160 && f < 162 && <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, boxShadow: 'inset 0 0 0 3px rgba(244,199,15,0.8)'}} />}
					<Vig />
					<Flash f={f} at={150} peak={0.16} />
					<Hud f={f} segF0={S.f0} label="04 / 04" />
				</>
			)}
		</AbsoluteFill>
	);
};

// ============ MG6 · 45.83–49.80 · "đem vào hậu kì, cắt đúng lúc hành động diễn ra và nối chúng lại với nhau. xong," ============
export const C6: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const S = SEG(6);
	if (!ok) return <AbsoluteFill style={{background: CL.bgB}} />;
	const cam = camAt(f, [{f: 0, x: -40, z: -90, yaw: 3, pitch: 2}, {f: 60, x: 0, z: 0, yaw: 0, pitch: 3}, {f: 119, x: 30, z: 70, yaw: -3, pitch: 2}]);
	const CUT = 640;
	const up = spring((f - 2) / 14);
	const ph = f < 32 ? 160 : f < 53 ? lerp(160, CUT, ioC((f - 32) / 21)) : f < 90 ? CUT : f < 113 ? lerp(CUT, 1000, outC((f - 90) / 23)) : 1000;
	const tail = clamp01((f - 55) / 10);
	const slide = outC((f - 66) / 24);
	const g2x = lerp(930, CUT + 2, slide);
	const razor = decay(f, 53, 5), snap = decay(f, 90, 5);
	// màn xem trước: góc 1 (rộng) chạy theo đầu đọc tới đúng lúc bật nhảy → cắt → góc 2 (gần) bay tiếp, đáp, "xong" giơ tay
	const u = (ph - 160) / (CUT - 160);
	let mon: {k: string; s: number; foot: number; lift: number; lab: string};
	if (f < 90) {
		const k = u < 0.5 ? ((f >> 3) % 2 ? 'idle2' : 'idle') : u < 0.72 ? 'crouch' : 'jump';
		mon = {k, s: 3, foot: 299, lift: k === 'jump' ? hop(((u - 0.72) / 0.28) * 0.333) : 0, lab: 'góc 1'};
	} else {
		const t = 0.333 + (f - 90) / 16;
		const k = f >= 113 ? 'jump' : t < 1 ? 'jump' : f < 104 ? 'crouch' : 'idle';
		mon = {k, s: 6, foot: 470, lift: f >= 113 ? 2 : t < 1 ? hop(t) : 0, lab: 'góc 2'};
	}
	const thumb = (near: boolean) => (i: number, w: number, h: number) => {
		const k = near ? (['jump', 'jump', 'crouch', 'idle'] as const)[i % 4] : (['idle', 'idle', 'crouch', 'jump', 'jump'] as const)[i % 5];
		const s = near ? 2 : 1;
		return (
			<div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #2A6B71, #0E3338)', overflow: 'hidden'}}>
				<Img src={staticFile(`mv_px/mv_${k}.png`)} style={{position: 'absolute', left: Math.round(w / 2 - 28 * s), top: Math.round(h - (near ? 52 : 66) * s), width: 56 * s, height: 70 * s, imageRendering: 'pixelated'}} />
			</div>
		);
	};
	const pA = vis(f, -3, 31), pB = vis(f, 34, 64), pC = vis(f, 66, 110), pD = vis(f, 112, 999, 2);
	const chk = outC((f - 113) / 6);
	return (
		<AbsoluteFill style={{background: CL.bgC, overflow: 'hidden'}}>
			<SpaceBg f={f} hx={0.62} hy={0.36} />
			<World cam={cam}>
				<Far cam={cam} />
				{/* màn xem trước = tấm kính, nhãn góc máy + timecode */}
				<Layer cam={cam} z={-30} fl={[4, 5.2, 0.4]} f={f}>
					<Glass x={680} y={140} w={620} h={349} r={22}>
						<div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 90% at 50% 30%, #1E5A60 0%, #0B2A2F 75%)'}} />
						<div style={{position: 'absolute', left: 0, right: 0, top: 299, height: 1, background: 'rgba(243,239,231,0.18)'}} />
						<div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
							<Spr k={mon.k} s={mon.s} x={mon.s === 3 ? 300 : 320} foot={mon.foot} lift={mon.lift} />
						</div>
						<div style={{position: 'absolute', left: 16, top: 12, font: '18px P3FutR', color: 'rgba(243,239,231,0.7)', letterSpacing: '0.05em'}}>{mon.lab}</div>
						<div style={{position: 'absolute', right: 16, top: 12, font: '18px P3FutR', color: 'rgba(243,239,231,0.5)', letterSpacing: '0.06em'}}>{`00:00:${String(Math.floor(((ph - 160) / 40) % 60)).padStart(2, '0')}`}</div>
						{f >= 90 && f < 92 && <div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 0 3px rgba(244,199,15,0.85)'}} />}
					</Glass>
				</Layer>
				{/* timeline vector: góc 1 bị cắt đúng lúc bật nhảy, đuôi bị nhấc bỏ; góc 2 trượt vào, hít vào vết cắt */}
				<Layer cam={cam} z={40} y={60 * (1 - up)} rx={28} op={clamp01(up * 1.5)}>
					<Ruler x0={160} x1={1320} y={640} step={12} sec0={0} ph={ph} />
					<TrackLabel x={104} y={706} t="v1" />
					<TrackLabel x={104} y={808} t="a1" />
					<Clip c={{x0: 160, x1: f < 53 ? 900 : CUT, kind: 'video', col: 'teal', name: 'góc 1', seed: 11, thumb: thumb(false)}} top={668} h={110} />
					{f >= 53 && tail < 1 && <Clip c={{x0: CUT + 2, x1: 900, kind: 'video', col: 'dim', name: '', seed: 11, dy: -46 * tail, op: 1 - tail, thumb: thumb(false)}} top={668} h={110} />}
					<Clip c={{x0: g2x, x1: g2x + 620, kind: 'video', col: 'blue', name: 'góc 2', seed: 12, op: f < 66 ? 0.55 : 1, dy: f < 66 ? -14 : 0, glow: 1 + 2 * snap, thumb: thumb(true)}} top={668} h={110} />
					<Clip c={{x0: 160, x1: f < 53 ? 900 : CUT, kind: 'audio', col: 'dim', seed: 13}} top={794} h={44} />
					<Clip c={{x0: g2x, x1: g2x + 620, kind: 'audio', col: 'dim', seed: 14, op: f < 66 ? 0.4 : 1}} top={794} h={44} />
					{razor > 0.02 && <div style={{position: 'absolute', left: CUT - 1.5, top: 652, width: 3, height: 200, background: C.y, opacity: razor, boxShadow: '0 0 16px rgba(244,199,15,0.95)'}} />}
					{snap > 0.02 && <div style={{position: 'absolute', left: CUT - 1, top: 660, width: 2, height: 186, background: '#FFF6D8', opacity: snap, boxShadow: '0 0 18px rgba(255,246,216,0.9)'}} />}
					<Playhead x={ph} top={660} bottom={846} />
				</Layer>
				<Layer cam={cam} z={40} fl={[4, 4.6, 0.2]} f={f}>
					<div style={{opacity: pA}}>
						<Line words={wds(S, 'đem', 'vào')} f={f} x={166} y={250} px={56} />
						<Line words={wds(S, 'hậu', 'kì,')} f={f} x={160} y={372} px={112} kw />
					</div>
					<div style={{opacity: pB}}>
						<Line words={wds(S, 'cắt', 'đúng', 'lúc')} f={f} x={166} y={250} px={56} />
						<Line words={wds(S, 'hành', 'động')} f={f} x={160} y={372} px={100} kw />
						<Line words={wds(S, 'diễn', 'ra')} f={f} x={166} y={448} px={56} />
					</div>
					<div style={{opacity: pC}}>
						<Line words={wds(S, 'và')} f={f} x={166} y={250} px={56} />
						<Line words={wds(S, 'nối', 'chúng', 'lại')} f={f} x={160} y={365} px={76} kw />
						<Line words={wds(S, 'với', 'nhau.')} f={f} x={166} y={448} px={56} />
					</div>
					<div style={{opacity: pD}}>
						<Line words={wds(S, 'xong,')} f={f} x={160} y={380} px={150} kw />
						<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
							<circle cx={600} cy={318} r={36} fill="none" stroke={C.y} strokeWidth={3} strokeDasharray={2 * Math.PI * 36} strokeDashoffset={2 * Math.PI * 36 * (1 - chk)} transform="rotate(-90 600 318)" style={{filter: 'drop-shadow(0 0 6px rgba(244,199,15,0.8))'}} />
							<path d="M 584 319 L 596 331 L 618 306" fill="none" stroke={C.y} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={60} strokeDashoffset={60 * (1 - outC((f - 115) / 4))} />
						</svg>
					</div>
				</Layer>
			</World>
			<Vig />
			<Sheen amt={0.25 * razor + 0.2 * snap} x={f * 11} />
			<Hud f={f} segF0={S.f0} label="04 / 04" />
		</AbsoluteFill>
	);
};
