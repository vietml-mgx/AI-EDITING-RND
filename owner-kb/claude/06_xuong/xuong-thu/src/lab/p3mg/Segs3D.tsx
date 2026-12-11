// PHASE 3 · v2 (đợt QC 2) — MG1–4 dựng lại trong KHÔNG GIAN 3D: tường plaster teal thật ở xa, chữ + element ở nhiều độ sâu, camera bay
// mượt (easeInOutCubic) + thở liên tục, DOF theo chiều sâu, dải phim scan thật bay ngang tiền cảnh, light leak ở cú drop / vết cắt.
// Ý tưởng từng đoạn GIỮ NHƯ v1 (Việt: "tạm ổn") — chỉ nâng không gian, chất liệu và chuyển động.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, FONT, Ghost, Hud, Line, SEG, W, H, clamp01, inC, lerp, outC, useFonts, wds} from './kit';
import {Grade, Layer, Leak, Tex, Wall, World, camAt} from './kit3d';

const spring = (t: number) => (t <= 0 ? 0 : 1 - Math.exp(-6 * t) * Math.cos(9 * t)); // vào có nảy nhẹ, tắt dần (mượt hơn ease thẳng)
const decay = (f: number, at: number, k = 6) => (f >= at ? Math.exp(-(f - at) / k) : 0);

// ============ MG1 · 7.17–11.20 ============
export const M1: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const S = SEG(1);
	if (!ok) return <AbsoluteFill style={{background: C.bg0}} />;
	const B = f >= 63;
	const cam = B
		? camAt(f, [{f: 63, x: -360, y: 40, z: -60, yaw: 9, pitch: 5}, {f: 86, x: 0, y: 20, z: 30, yaw: 0, pitch: 3}, {f: 121, x: 110, y: 0, z: 80, yaw: -5, pitch: 2}])
		: camAt(f, [{f: 0, z: -320, yaw: -4}, {f: 7, z: 0, yaw: -2, e: 'out'}, {f: 62, z: 110, x: 40, yaw: 4}]);
	const rec = outC((f - 13) / 12); // "không." lùi sâu vào trong không gian
	const flick = B && ((f >= 75 && f < 77) || (f >= 88 && f < 90));
	const ph = f < 85 ? lerp(270, 706, inC((f - 63) / 22)) : 706 + (f - 85) * 1.2;
	const hit = f >= 85 && f < 92 ? 1 - (f - 85) / 7 : 0;
	const tl = spring((f - 63) / 14);
	// dải âm bản (chỉ lấy đúng phần dải phim, bỏ nền kem của ảnh gốc) lơ lửng tiền cảnh, nhoè sâu
	// (phim_doc_dai = đúng dải phim cắt từ ảnh gốc, nhân đôi chiều dài → không lộ đuôi nền kem). Cảnh B: dải ở mép trái, camera trượt phải → dải trôi ra khỏi khung (parallax), nhường chỗ cho "rất dễ,"
	const strip = B ? (
		<Tex src="tex/phim_doc_dai.jpg" w={104} h={1290} x={-700} y={60 + (f - 63) * 1.2} z={520} rz={-10} op={0.85} cam={cam} dof={1.3} />
	) : (
		<Tex src="tex/phim_doc_dai.jpg" w={104} h={1290} x={600 - f * 1.6} y={80} z={620} rz={14} op={0.85} cam={cam} dof={1.3} />
	);
	const world = (
		<World cam={cam}>
			<Wall bright={0.42 + 0.25 * decay(f, 1, 5) + (flick ? 0.25 : 0)} />
			{!B && (
				<>
					<Layer cam={cam} z={-900 * rec} x={-560 * rec} y={-340 * rec} op={1 - 0.65 * rec}>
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
							<div style={{position: 'absolute', left: 758, top: -40, width: 4, height: (H + 80) * outC((f - 50) / 4), background: '#FFF6D8', boxShadow: '0 0 14px #F4C70F, 0 0 46px rgba(244,199,15,0.65)', opacity: f < 56 ? 1 : 1 - (f - 56) / 4}} />
						</Layer>
					)}
				</>
			)}
			{B && (
				<>
					<Layer cam={cam} z={-900}>
						<Ghost text="cut" f={f - 63} x={520} y={760} px={560} />
					</Layer>
					{/* timeline nằm nghiêng như trên bàn dựng; clip mang texture dải phim thật */}
					<Layer cam={cam} z={0} y={250 + 40 * (1 - tl)} rx={46} op={clamp01(tl * 1.4)}>
						{[[250, 700, 0.55], [712, 1190, 0.75]].map(([x0, x1, br], i) => (
							<div key={i} style={{position: 'absolute', left: x0, top: 488, width: x1 - x0, height: 104, borderRadius: 12, overflow: 'hidden', boxShadow: 'inset 0 0 0 1px rgba(243,239,231,0.18), 0 10px 30px rgba(0,0,0,0.5)'}}>
								<Img src={staticFile('tex/phim_teal.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: i ? '50% 30%' : '50% 70%', filter: `brightness(${br}) saturate(0.9)`}} />
							</div>
						))}
						<div style={{position: 'absolute', left: 704, top: 486, width: 4, height: 108, background: '#FFF6D8', opacity: 0.3 + 0.7 * hit, boxShadow: `0 0 ${24 * hit}px #F4C70F`}} />
						<div style={{position: 'absolute', left: ph - 2, top: 470, width: 4, height: 140, background: C.y, boxShadow: '0 0 12px rgba(244,199,15,0.85)'}} />
						<div style={{position: 'absolute', left: ph - 11, top: 456, width: 22, height: 22, borderRadius: 6, background: C.y, boxShadow: '0 0 14px rgba(244,199,15,0.9)'}} />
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
				</>
			)}
			{strip}
		</World>
	);
	const sliceAmp = B || f < 53 ? 0 : f < 56 ? outC((f - 53) / 3) : f < 58 ? 1 : 1 - outC((f - 58) / 5);
	return (
		<AbsoluteFill style={{background: '#03100F', overflow: 'hidden'}}>
			{sliceAmp > 0
				? [[0, 520, -22], [520, 960, 14], [960, 1440, -10]].map(([x0, x1, dy], i) => (
						<div key={i} style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${W - x1}px 0 ${x0}px)`, transform: `translateY(${dy * sliceAmp}px)`}}>{world}</div>
					))
				: world}
			<Grade halo={B ? 1 : 1 + decay(f, 1, 7)} />
			<Leak amt={0.38 * decay(f, 1, 6) +(flick ? 0.22 : 0) + 0.28 * decay(f, 63, 3) + 0.25 * hit} x={-40 + f * 3} />
			{f >= 1 && f < 3 && <div style={{position: 'absolute', inset: 0, background: '#FFF8E6', opacity: f === 1 ? 0.42 : 0.15}} />}
			<Hud f={f} segF0={S.f0} label="01 / 04" />
		</AbsoluteFill>
	);
};

// ============ MG2 · 19.17–21.77 ============
export const M2: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const S = SEG(2);
	if (!ok) return <AbsoluteFill style={{background: C.bg0}} />;
	const B = f >= 36;
	const cam = B ? camAt(f, [{f: 36, x: 0, z: -220, yaw: -3}, {f: 77, x: 30, z: 110, yaw: 2}]) : camAt(f, [{f: 0, x: -60, z: -140, yaw: 7, pitch: 2}, {f: 35, x: 40, z: 70, yaw: -4, pitch: 4}]);
	const tl = spring((f - 14) / 14);
	const lead = f < 23 ? 0 : outC((f - 23) / 12);
	const audioX = lerp(772, 560, lead);
	const lb = B ? outC((f - 38) / 8) * 239 : 0;
	const flick = B ? 0.85 + 0.15 * Math.sin(f * 2.3) * Math.sin(f * 1.1) : 1;
	return (
		<AbsoluteFill style={{background: '#03100F', overflow: 'hidden'}}>
			<World cam={cam}>
				<Wall bright={B ? 0.3 * flick : 0.4} />
				{!B && (
					<>
						<Layer cam={cam} z={-1000}>
							<Ghost text="J" f={f} x={900} y={880} px={900} />
						</Layer>
						<Layer cam={cam} z={0} y={240 + 40 * (1 - tl)} rx={46} op={clamp01(tl * 1.4)}>
							<div style={{position: 'absolute', left: 150, top: 512, font: `22px ${FONT}`, color: 'rgba(243,239,231,0.55)'}}>hình</div>
							<div style={{position: 'absolute', left: 150, top: 580, font: `22px ${FONT}`, color: 'rgba(243,239,231,0.55)'}}>tiếng</div>
							{[[250, 760, 0.5, '50% 70%'], [772, 1190, 0.8, '50% 25%']].map(([x0, x1, br, pos], i) => (
								<div key={i} style={{position: 'absolute', left: x0 as number, top: 496, width: (x1 as number) - (x0 as number), height: 64, borderRadius: 9, overflow: 'hidden', boxShadow: 'inset 0 0 0 1px rgba(243,239,231,0.18)'}}>
									<Img src={staticFile('tex/phim_teal.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos as string, filter: `brightness(${br})`}} />
								</div>
							))}
							<div style={{position: 'absolute', left: 250, top: 574, width: 510, height: 34, borderRadius: 7, background: 'rgba(46,90,96,0.75)'}} />
							<div style={{position: 'absolute', left: audioX, top: 574, width: 1190 - audioX, height: 34, borderRadius: 7, background: C.y, boxShadow: '0 0 14px rgba(244,199,15,0.6)'}} />
							<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
								<path d={`M ${audioX + 4} 591 C ${audioX - 44} 591, ${audioX - 44} 528, ${772 - 6} 528`} stroke={C.y} strokeWidth={5} fill="none" strokeDasharray="600" strokeDashoffset={600 * (1 - lead)} style={{filter: 'drop-shadow(0 0 6px rgba(244,199,15,0.85))'}} />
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
						{/* chùm sáng máy chiếu trong không gian */}
						<Layer cam={cam} z={-350}>
							<div style={{position: 'absolute', left: 300, top: 0, width: 1500, height: H, background: 'linear-gradient(205deg, rgba(170,220,215,0.22) 0%, rgba(170,220,215,0.07) 38%, rgba(0,0,0,0) 62%)', clipPath: 'polygon(100% 0, 100% 18%, 0 100%, 34% 100%)', opacity: flick, filter: 'blur(10px)'}} />
						</Layer>
						<Tex src="tex/phim_doc_dai.jpg" w={96} h={1190} x={-640} y={-40} z={-520} rz={-8} op={0.7} cam={cam} dof={1} />
						<Layer cam={cam} z={60} fl={[4, 4.8, 0.6]} f={f}>
							<Line words={wds(S, 'xuất', 'hiện', 'trong')} f={f} x={262} y={430} px={62} />
							<Line words={wds(S, 'rất', 'nhiều', 'bộ')} f={f} x={262} y={508} px={62} />
						</Layer>
						<Layer cam={cam} z={0} fl={[3, 5.2, 1.7]} f={f}>
							<Line words={wds(S, 'phim', 'điện', 'ảnh.')} f={f} x={250} y={690} px={185} kw />
						</Layer>
						{/* dải phim scan thật (giữ đúng tỉ lệ ảnh → thấy lỗ răng cưa) trôi ngang phía SAU chữ, sát mép letterbox trên */}
						<Tex src="tex/phim_teal_dai.jpg" w={170} h={907} x={950 - (f - 36) * 24} y={-300} z={-150} ry={-12} rz={84} op={0.8} cam={cam} dof={0.3} filter="brightness(0.8) saturate(0.9)" />
					</>
				)}
			</World>
			<Grade halo={B ? flick : 1} />
			<Leak amt={0.3 * decay(f, 36, 4) + 0.25 * decay(f, 17, 5)} src="tex/leak2.jpg" x={f * 2} />
			{lb > 0 && (
				<>
					<div style={{position: 'absolute', left: 0, top: 0, width: W, height: lb, background: C.ink}} />
					<div style={{position: 'absolute', left: 0, bottom: 0, width: W, height: lb, background: C.ink}} />
				</>
			)}
			<Hud f={f} segF0={S.f0} label="02 / 04" />
		</AbsoluteFill>
	);
};

// ============ MG3 · 25.60–27.43 (minh hoạ J-cut: tiếng tới trước hình) ============
export const M3: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const S = SEG(3);
	if (!ok) return <AbsoluteFill style={{background: C.bg0}} />;
	const cam = camAt(f, [{f: 0, x: -30, z: -90, yaw: -5, pitch: 1}, {f: 43, x: 20, z: 40, yaw: 2}]);
	const cardIn = spring(f / 10);
	const turn = f < 43 ? 0 : outC((f - 43) / 6); // thẻ xoay về chính diện
	const open = f < 49 ? 0 : (() => { const t = clamp01((f - 49) / 6); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; })();
	const r0 = {x: 720, y: 330, w: 540, h: 405};
	const mid = {x: lerp(r0.x, 640, turn), y: lerp(r0.y, 320, turn), w: r0.w, h: r0.h};
	const r = {x: lerp(mid.x, 0, open), y: lerp(mid.y, 0, open), w: lerp(mid.w, W, open), h: lerp(mid.h, H, open)};
	const bar = f < 31 ? 0 : outC((f - 31) / 12);
	const imgOp = f < 43 ? 0 : clamp01((f - 43) / 3);
	const out = clamp01((f - 44) / 7);
	const floatY = 6 * Math.sin((2 * Math.PI * f) / (4.3 * 30));
	return (
		<AbsoluteFill style={{background: '#03100F', overflow: 'hidden'}}>
			<World cam={cam}>
				<Wall bright={0.4} />
				<Layer cam={cam} z={-900}>
					<Ghost text="nghe" f={f} x={520} y={940} px={420} />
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
			<Grade hx={0.68} />
			{/* thẻ HÌNH (khung 4:3) lơ lửng có chiều sâu; thanh TIẾNG chạy trước khi hình tới; mở kín khung → đúng frame đầu A-roll kế tiếp */}
			<div style={{position: 'absolute', inset: 0, perspective: 1300, opacity: 1 - out * 0}}>
				<div style={{position: 'absolute', left: r0.x - 70, top: r0.y + r0.h + 44 + floatY, font: `22px ${FONT}`, color: 'rgba(243,239,231,0.55)', opacity: 1 - out}}>tiếng</div>
				<div style={{position: 'absolute', left: r0.x, top: r0.y + r0.h + 40 + floatY, width: r0.w * bar, height: 30, borderRadius: 7, background: C.y, boxShadow: '0 0 14px rgba(244,199,15,0.65)', opacity: 1 - out}} />
				<div style={{position: 'absolute', left: r0.x - 70, top: r0.y - 4 + floatY, font: `22px ${FONT}`, color: 'rgba(243,239,231,0.55)', opacity: 1 - out}}>hình</div>
				<div style={{position: 'absolute', left: r.x, top: r.y + floatY * (1 - open), width: r.w, height: r.h, borderRadius: 22 * (1 - open), overflow: 'hidden', opacity: cardIn, transform: `rotateY(${-16 * (1 - turn)}deg) scale(${0.9 + 0.1 * cardIn})`, transformOrigin: '30% 50%', background: '#04141A', boxShadow: open < 1 ? 'inset 0 0 0 2px rgba(243,239,231,0.24), 0 30px 80px rgba(0,0,0,0.55)' : undefined}}>
					<div style={{position: 'absolute', inset: 0, background: 'linear-gradient(130deg, rgba(120,200,200,0.10), rgba(0,0,0,0) 45%, rgba(255,255,255,0.05) 70%, rgba(0,0,0,0))'}} />
					<Img src={staticFile('aroll_f823.jpg')} style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: imgOp}} />
				</div>
			</div>
			<Leak amt={0.35 * decay(f, 43, 6) * (1 - open)} x={f * 2} />
			<div style={{opacity: 1 - open}}>
				<Hud f={f} segF0={S.f0} label="02 / 04" />
			</div>
		</AbsoluteFill>
	);
};

// ============ MG4 · 28.50–29.60 · match cut: vòng vàng → (cắt cứng) → đĩa tối cùng chỗ cùng cỡ, nền đảo tối → sáng ============
export const M4: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const S = SEG(4);
	if (!ok) return <AbsoluteFill style={{background: C.bg0}} />;
	const cut = f >= 19;
	const cam = camAt(f, [{f: 0, x: 40, z: -120, yaw: 5, pitch: 2}, {f: 19, x: 0, z: 20, yaw: 0}, {f: 33, x: -30, z: 70, yaw: -3}]); // camera LIỀN qua vết cắt → vật bàn giao trùng khít
	const ringT = (f - 6) / 12;
	const ry = 40 * (1 - spring(ringT));
	const pulse = f >= 31 ? 1 + 0.08 * Math.exp(-(f - 31) / 3) : 1;
	const ink = cut ? '#0C2B30' : undefined;
	return (
		<AbsoluteFill style={{background: cut ? '#EDE6D8' : '#03100F', overflow: 'hidden'}}>
			<World cam={cam}>
				{cut ? (
					<>
						{/* nền giấy kem: màu phẳng + bụi xước phim đảo màu (vệt sẫm li ti) */}
						<div style={{position: 'absolute', left: -2300, top: -1750, width: 4600, height: 3500, transform: 'translateZ(-1800px)', background: 'radial-gradient(ellipse at 50% 45%, #F4EEE2 0%, #E4DCCB 100%)'}} />
						<Tex src="tex/bui.jpg" w={4600} h={3500} z={-1798} op={0.28} blend="multiply" filter="invert(1) grayscale(1) contrast(1.3)" />
					</>
				) : (
					<Wall bright={0.42} />
				)}
				<Layer cam={cam} z={70} fl={[4, 4.2, 0.2]} f={f}>
					<Line words={wds(S, 'tiếp', 'theo', 'là')} f={f} x={230} y={400} px={64} color={ink} />
				</Layer>
				<Layer cam={cam} z={0} fl={[3, 5, 1]} f={f}>
					<Line words={wds(S, 'match', 'cut,')} f={f} x={220} y={712} px={200} kw color={ink} />
				</Layer>
				<Layer cam={cam} z={0}>
					{!cut && f >= 6 && (
						<div style={{position: 'absolute', left: 1110 - 150, top: 360 - 150, width: 300, height: 300, borderRadius: '50%', transform: `perspective(900px) rotateY(${ry}deg) scale(${0.7 + 0.3 * spring(ringT)})`, opacity: clamp01(ringT * 3), background: 'radial-gradient(circle, rgba(0,0,0,0) 56%, rgba(244,199,15,1) 57%, rgba(255,232,140,1) 61%, rgba(196,150,10,1) 66%, rgba(0,0,0,0) 67%)', boxShadow: '0 0 30px rgba(244,199,15,0.55)'}}>
							<div style={{position: 'absolute', inset: 50, borderRadius: '50%', border: '3px dashed rgba(244,199,15,0.75)', transform: `rotate(${f * 7}deg)`}} />
							<div style={{position: 'absolute', inset: 92, borderRadius: '50%', background: 'radial-gradient(circle at 35% 35%, rgba(120,200,200,0.35), rgba(6,26,30,0.9))'}} />
						</div>
					)}
					{cut && <div style={{position: 'absolute', left: 1110 - 150, top: 360 - 150, width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle at 38% 35%, #1B3D42, #061A1E 70%)', transform: `scale(${pulse})`, boxShadow: '0 20px 50px rgba(6,26,30,0.35)'}} />}
				</Layer>
			</World>
			{!cut && <Grade hx={0.72} hy={0.33} />}
			{f === 19 && <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: 0.6}} />}
			<Hud f={f} segF0={S.f0} label="03 / 04" dark={cut} />
		</AbsoluteFill>
	);
};
