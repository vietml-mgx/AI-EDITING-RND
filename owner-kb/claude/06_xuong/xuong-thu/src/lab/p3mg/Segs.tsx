// PHASE 3 · đoạn MG 1–4 (đợt QC 1). Mỗi đoạn = 1 composition riêng, đúng số frame của đoạn nền đen trong VIDEO GỐC (30 fps).
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Bg, C, FONT, Ghost, Hud, Line, SEG, W, H, clamp01, inC, lerp, outC, outE, punch, useFonts, wds} from './kit';

const Cam: React.FC<{f: number; n: number; hits: [number, number][]; dx?: number; children: React.ReactNode}> = ({f, n, hits, dx = -22, children}) => {
	const t = f / n;
	const s = 1 + 0.025 * t + punch(f, hits);
	return <div style={{position: 'absolute', inset: 0, transform: `translate(${dx * t}px, ${-6 * t}px) scale(${s})`, transformOrigin: '50% 50%'}}>{children}</div>;
};

// ===================== ĐOẠN 1 · 7.17–11.20 · "Không. Thực ra nó nằm ở những vết cắt. Đơn giản nhất là hard cut, rất dễ," =====================
// A (f0–62): drop → "không." đập to + chớp 1 frame + quầng sáng bùng · "không." lùi thành ma · "vết cắt" → đường chém dọc, cả khung chẻ 3 lát (082)
// B (f63–120): cắt cứng sang timeline: playhead TĂNG TỐC vào mép clip đúng "cut," (021) · nền cắt cứng theo phách · "rất dễ," nhỏ, thở
export const S1: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const S = SEG(1);
	if (!ok) return <AbsoluteFill style={{background: C.bg0}} />;
	const sceneB = f >= 63;
	const flash = f >= 1 && f < 5 ? 0.85 * (1 - (f - 1) / 4) : 0;
	const flick = sceneB && ((f >= 75 && f < 77) || (f >= 88 && f < 90)); // nền cắt cứng theo phách
	const haloA = 1 + 1.4 * Math.exp(-Math.max(0, f - 1) / 7);
	// ---- cảnh A
	const khong = wds(S, 'không.');
	const rec = outC((f - 13) / 10); // "không." lùi thành ma (bắt đầu 3 frame trước "thực ra" để không chồng chữ)
	const sliceAmp = f < 53 ? 0 : f < 56 ? outC((f - 53) / 3) : f < 58 ? 1 : 1 - outC((f - 58) / 5);
	const A = (
		<>
			<div style={{position: 'absolute', inset: 0, transform: `translate(${-230 * rec}px, ${-300 * rec}px) scale(${1 - 0.45 * rec})`, transformOrigin: '10% 60%', opacity: 1 - 0.88 * rec, filter: rec > 0.01 ? `blur(${10 * rec}px)` : undefined}}>
				<Line words={khong} f={f} x={170} y={650} px={320} kw />
			</div>
			<Line words={wds(S, 'thực', 'ra', 'nó', 'nằm', 'ở')} f={f} x={330} y={455} px={70} />
			<Line words={wds(S, 'những')} f={f} x={330} y={548} px={70} fade />
			<Line words={wds(S, 'vết', 'cắt.')} f={f} x={300} y={722} px={240} kw />
			{/* đường chém dọc sáng quét từ trên xuống ở phách f50 */}
			{f >= 50 && f < 60 && <div style={{position: 'absolute', left: 758, top: 0, width: 4, height: H * outE((f - 50) / 4), background: '#FFF6D8', boxShadow: '0 0 14px #F4C70F, 0 0 40px rgba(244,199,15,0.6)', opacity: f < 56 ? 1 : 1 - (f - 56) / 4}} />}
		</>
	);
	// ---- cảnh B
	const ph = f < 85 ? lerp(270, 706, inC((f - 63) / 22)) : 706 + (f - 85) * 1.4; // playhead tăng tốc vào vết cắt
	const hitCut = f >= 85 && f < 90 ? 1 - (f - 85) / 5 : 0;
	const clipIn = outE((f - 63) / 8);
	const B = (
		<>
			<Ghost text="cut" f={f - 63} x={760} y={1060} px={520} />
			{/* vật tiền cảnh: mép clip nâu mờ cắt góc khung (039) */}
			<div style={{position: 'absolute', left: 1150 - (f - 63) * 1.2, top: -90, width: 460, height: 230, borderRadius: 26, background: C.brn, filter: 'blur(38px)', opacity: 0.55}} />
			<Line words={wds(S, 'đơn', 'giản', 'nhất', 'là')} f={f} x={250} y={420} px={66} />
			<Line words={wds(S, 'hard', 'cut,')} f={f} x={238} y={612} px={220} kw />
			<Line words={wds(S, 'rất', 'dễ,')} f={f} x={1192} y={430} px={84} anchor="r" />
			{/* timeline: 2 clip + vết cắt + playhead */}
			<div style={{position: 'absolute', left: 0, top: 30 * (1 - clipIn), width: W, height: H, opacity: clipIn}}>
				{[[250, 700, '#1F4A50', 'clip a'], [712, 1190, '#24555B', 'clip b']].map(([x0, x1, col, lab], i) => (
					<div key={i} style={{position: 'absolute', left: x0 as number, top: 722, width: (x1 as number) - (x0 as number), height: 68, borderRadius: 10, background: col as string, boxShadow: 'inset 0 0 0 1px rgba(243,239,231,0.12)', overflow: 'hidden'}}>
						{Array.from({length: 9}, (_, j) => <div key={j} style={{position: 'absolute', left: 8 + j * 52, top: 8, width: 44, height: 52, borderRadius: 4, background: 'rgba(243,239,231,0.06)'}} />)}
						<div style={{position: 'absolute', left: 12, top: -30, font: `20px ${FONT}`, color: 'rgba(243,239,231,0.5)'}}>{lab}</div>
					</div>
				))}
				<div style={{position: 'absolute', left: 704, top: 708, width: 4, height: 96, background: '#FFF6D8', opacity: 0.25 + 0.75 * hitCut, boxShadow: `0 0 ${20 * hitCut}px #F4C70F`}} />
				<div style={{position: 'absolute', left: ph - 2, top: 650, width: 4, height: 170, background: C.y, boxShadow: '0 0 10px rgba(244,199,15,0.8)'}} />
				<div style={{position: 'absolute', left: ph - 13, top: 636, width: 0, height: 0, borderLeft: '13px solid transparent', borderRight: '13px solid transparent', borderTop: `18px solid ${C.y}`}} />
			</div>
		</>
	);
	const camHits: [number, number][] = [[1, 0.06], [6, 0.03], [50, 0.02], [63, 0.035], [85, 0.035], [100, 0.04], [113, 0.015]];
	const stage = (
		<Cam f={f} n={S.n} hits={camHits}>
			<Bg f={f} halo={sceneB ? (flick ? 2.2 : 1) : haloA} hx={flick ? 0.35 : 0.58} />
			{sceneB ? B : A}
		</Cam>
	);
	return (
		<AbsoluteFill style={{background: C.bg0, overflow: 'hidden'}}>
			{sliceAmp > 0 && !sceneB ? (
				// cả khung (kể cả chữ) chẻ 3 lát dọc lệch nhau (082 "a clean CUT")
				[[0, 520, -22], [520, 960, 14], [960, 1440, -10]].map(([x0, x1, dy], i) => (
					<div key={i} style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${W - x1}px 0 ${x0}px)`, transform: `translateY(${dy * sliceAmp}px)`}}>
						{stage}
					</div>
				))
			) : (
				stage
			)}
			{flash > 0 && <div style={{position: 'absolute', inset: 0, background: '#FFF8E6', opacity: flash}} />}
			<Hud f={f} segF0={S.f0} label="01 / 04" />
		</AbsoluteFill>
	);
};

// ===================== ĐOẠN 2 · 19.17–21.77 · "Thứ 2 là J cut, xuất hiện trong rất nhiều bộ phim điện ảnh." =====================
// A (f0–35): "j cut" + timeline 2 tầng: TIẾNG của clip sau trượt lên TRƯỚC hình → thành hình chữ J · chữ ma "J" khổng lồ sau lưng
// B (f36–77): cắt cứng sang "rạp": letterbox 2.39:1 đóng theo ô nhịp (f38) · dải phim mờ chạy ngang tiền cảnh · máy chiếu chập chờn
export const S2: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const S = SEG(2);
	if (!ok) return <AbsoluteFill style={{background: C.bg0}} />;
	const sceneB = f >= 36;
	const tlIn = outE((f - 15) / 8);
	const lead = f < 23 ? 0 : outE((f - 23) / 12); // tiếng clip b chạy lên trước
	const audioX = lerp(772, 560, lead);
	const lb = sceneB ? outE((f - 38) / 7) * 239 : 0;
	const flick = sceneB ? 1 + 0.08 * Math.sin(f * 2.7) * Math.sin(f * 1.3) : 1;
	const A = (
		<>
			<Ghost text="J" f={f} x={900} y={880} px={900} />
			<Line words={wds(S, 'thứ', '2', 'là')} f={f} x={250} y={380} px={70} />
			<Line words={[...wds(S, 'j'), ...wds(S, 'cut,')].map((w) => ({...w, w: w.w.toLowerCase()}))} f={f} x={238} y={592} px={250} kw />
			<div style={{position: 'absolute', inset: 0, opacity: tlIn, transform: `translateY(${24 * (1 - tlIn)}px)`}}>
				<div style={{position: 'absolute', left: 150, top: 718, font: `20px ${FONT}`, color: 'rgba(243,239,231,0.5)'}}>hình</div>
				<div style={{position: 'absolute', left: 150, top: 790, font: `20px ${FONT}`, color: 'rgba(243,239,231,0.5)'}}>tiếng</div>
				<div style={{position: 'absolute', left: 250, top: 706, width: 510, height: 60, borderRadius: 9, background: '#1F4A50'}} />
				<div style={{position: 'absolute', left: 772, top: 706, width: 418, height: 60, borderRadius: 9, background: '#2B6168', boxShadow: 'inset 0 0 0 1px rgba(243,239,231,0.18)'}} />
				<div style={{position: 'absolute', left: 250, top: 782, width: 510, height: 34, borderRadius: 7, background: 'rgba(46,90,96,0.7)'}} />
				<div style={{position: 'absolute', left: audioX, top: 782, width: 1190 - audioX, height: 34, borderRadius: 7, background: C.y, opacity: 0.9, boxShadow: '0 0 12px rgba(244,199,15,0.55)'}} />
				{/* nét chữ J: từ đầu tiếng (đã lên trước) vòng lên đầu hình của clip b */}
				<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
					<path d={`M ${audioX + 4} 799 C ${audioX - 40} 799, ${audioX - 40} 736, ${772 - 6} 736`} stroke={C.y} strokeWidth={4} fill="none" strokeDasharray="600" strokeDashoffset={600 * (1 - lead)} style={{filter: 'drop-shadow(0 0 6px rgba(244,199,15,0.8))'}} />
				</svg>
			</div>
		</>
	);
	const B = (
		<>
			{/* chùm sáng máy chiếu từ góc trên phải, chập chờn nhẹ */}
			<div style={{position: 'absolute', left: 520, top: 239, width: 1100, height: 602, background: 'linear-gradient(200deg, rgba(150,210,205,0.16) 0%, rgba(150,210,205,0.05) 35%, rgba(0,0,0,0) 60%)', clipPath: 'polygon(100% 0, 100% 16%, 0 100%, 30% 100%)', opacity: 0.8 + 0.2 * Math.sin(f * 2.1), filter: 'blur(6px)'}} />
			<Line words={wds(S, 'xuất', 'hiện', 'trong')} f={f} x={262} y={430} px={62} />
			<Line words={wds(S, 'rất', 'nhiều', 'bộ')} f={f} x={262} y={508} px={62} />
			<Line words={wds(S, 'phim', 'điện', 'ảnh.')} f={f} x={250} y={690} px={185} kw />
			{/* dải phim: mờ, chạy ngang tiền cảnh (068/085) */}
			<div style={{position: 'absolute', left: 300 - (f - 36) * 22, top: 760, width: 2600, height: 190, background: '#0A1416', filter: 'blur(5px)', opacity: 0.95, transform: 'rotate(-5deg)', boxShadow: '0 0 30px rgba(0,0,0,0.6)'}}>
				{Array.from({length: 40}, (_, j) => (
					<React.Fragment key={j}>
						<div style={{position: 'absolute', left: j * 64 + 14, top: 12, width: 30, height: 24, borderRadius: 5, background: 'rgba(160,190,185,0.55)'}} />
						<div style={{position: 'absolute', left: j * 64 + 14, top: 154, width: 30, height: 24, borderRadius: 5, background: 'rgba(160,190,185,0.55)'}} />
						{j % 3 === 0 && <div style={{position: 'absolute', left: j * 64 + 4, top: 46, width: 180, height: 98, borderRadius: 4, background: 'linear-gradient(135deg, rgba(46,104,110,0.8), rgba(154,100,64,0.55))'}} />}
					</React.Fragment>
				))}
			</div>
		</>
	);
	return (
		<AbsoluteFill style={{background: C.bg0, overflow: 'hidden'}}>
			<Cam f={f} n={S.n} hits={[[1, 0.03], [17, 0.03], [26, 0.015], [36, 0.03], [38, 0.04], [62, 0.025], [75, 0.015]]}>
				<Bg f={f} halo={flick} />
				{sceneB ? B : A}
			</Cam>
			{/* letterbox điện ảnh 2.39:1 đóng theo ô nhịp */}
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

// ===================== ĐOẠN 3 · 25.60–27.43 · "Hãy chú ý đến việc bạn có thể nghe giọng mình" (chính là minh hoạ J-cut) =====================
// Thẻ hình (khung 4:3) còn TRỐNG, nhưng thanh TIẾNG đã chạy và chữ "nghe giọng mình" đã hiện → tiếng tới trước hình.
// Ở ô nhịp f43 thẻ mở ra đúng frame đầu A-roll kế tiếp và phình kín khung tới f54 → nối liền vào A-roll (vết cắt "tàng hình").
export const S3: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const S = SEG(3);
	if (!ok) return <AbsoluteFill style={{background: C.bg0}} />;
	const cardIn = outE(f / 7);
	const open = f < 43 ? 0 : (() => { const t = clamp01((f - 43) / 11); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; })();
	const r0 = {x: 700, y: 320, w: 560, h: 420};
	const r = {x: lerp(r0.x, 0, open), y: lerp(r0.y, 0, open), w: lerp(r0.w, W, open), h: lerp(r0.h, H, open)};
	const bar = f < 31 ? 0 : outC((f - 31) / 12);
	const imgOp = f < 43 ? 0 : clamp01((f - 43) / 3);
	const out = clamp01((f - 44) / 6);
	return (
		<AbsoluteFill style={{background: C.bg0, overflow: 'hidden'}}>
			<Cam f={f} n={S.n} hits={[[7, 0.015], [19, 0.015], [31, 0.03], [43, 0.02]]} dx={-12}>
				<Bg f={f} halo={1} hx={0.68} />
				<Ghost text="nghe" f={f} x={520} y={940} px={420} />
				<div style={{position: 'absolute', inset: 0, opacity: 1 - out, filter: out > 0 ? `blur(${out * 8}px)` : undefined, transform: `translateX(${-60 * out}px)`}}>
					<Line words={wds(S, 'hãy', 'chú', 'ý', 'đến', 'việc')} f={f} x={170} y={398} px={56} />
					<Line words={wds(S, 'bạn', 'có', 'thể')} f={f} x={170} y={468} px={56} />
					<Line words={wds(S, 'nghe', 'giọng')} f={f} x={164} y={600} px={104} kw />
					<Line words={wds(S, 'mình')} f={f} x={300} y={712} px={104} kw />
					<div style={{position: 'absolute', left: 620, top: 790, font: `20px ${FONT}`, color: 'rgba(243,239,231,0.5)'}}>tiếng</div>
					<div style={{position: 'absolute', left: 700, top: 786, width: 560 * bar, height: 30, borderRadius: 7, background: C.y, boxShadow: '0 0 12px rgba(244,199,15,0.6)'}} />
					<div style={{position: 'absolute', left: 640, top: 300, font: `20px ${FONT}`, color: 'rgba(243,239,231,0.5)'}}>hình</div>
				</div>
			</Cam>
			{/* thẻ hình: ngoài camera để khi mở kín khung khớp đúng từng pixel với A-roll */}
			<div style={{position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, borderRadius: 22 * (1 - open), overflow: 'hidden', opacity: cardIn, background: '#04141A', boxShadow: open < 1 ? 'inset 0 0 0 2px rgba(243,239,231,0.22), 0 20px 60px rgba(0,0,0,0.45)' : undefined}}>
				<Img src={staticFile('aroll_f823.jpg')} style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: imgOp}} />
			</div>
			<div style={{opacity: 1 - open}}>
				<Hud f={f} segF0={S.f0} label="02 / 04" />
			</div>
		</AbsoluteFill>
	);
};

// ===================== ĐOẠN 4 · 28.50–29.60 · "Tiếp theo là Match cut," (chỉ ~2.7 phách → giữ 1 ý) =====================
// Vòng tròn vàng (ống kính) xuất hiện ở phách f6 → CẮT CỨNG ở phách f19 sang một ĐĨA tối cùng vị trí, cùng cỡ, nền đảo TỐI → SÁNG (021),
// dẫn thẳng vào B-roll nền trắng phía sau.
export const S4: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const S = SEG(4);
	if (!ok) return <AbsoluteFill style={{background: C.bg0}} />;
	const cut = f >= 19;
	const ring = outE((f - 6) / 6);
	const pulse = f >= 31 ? 1 + 0.08 * Math.exp(-(f - 31) / 3) : 1;
	const ink = cut ? '#0C2B30' : undefined;
	return (
		<AbsoluteFill style={{background: cut ? '#EEE8DC' : C.bg0, overflow: 'hidden'}}>
			<Cam f={f} n={S.n} hits={[[6, 0.03], [19, 0.04], [31, 0.02]]} dx={-10}>
				<Bg f={f} halo={cut ? 0 : 1.2} hx={0.66} light={cut ? 1 : 0} />
				<Line words={wds(S, 'tiếp', 'theo', 'là')} f={f} x={230} y={400} px={64} color={ink} />
				<Line words={wds(S, 'match', 'cut,')} f={f} x={220} y={712} px={200} kw color={cut ? '#0C2B30' : undefined} />
				{!cut && ring > 0 && (
					<div style={{position: 'absolute', left: 1110 - 150, top: 360 - 150, width: 300, height: 300, borderRadius: '50%', border: `12px solid ${C.y}`, boxSizing: 'border-box', transform: `scale(${0.6 + 0.4 * ring})`, opacity: ring, boxShadow: '0 0 24px rgba(244,199,15,0.7), inset 0 0 24px rgba(244,199,15,0.5)'}}>
						<div style={{position: 'absolute', inset: 44, borderRadius: '50%', border: '3px dashed rgba(244,199,15,0.7)', transform: `rotate(${f * 6}deg)`}} />
					</div>
				)}
				{cut && <div style={{position: 'absolute', left: 1110 - 150, top: 360 - 150, width: 300, height: 300, borderRadius: '50%', background: '#061A1E', transform: `scale(${pulse})`}} />}
			</Cam>
			<Hud f={f} segF0={S.f0} label="03 / 04" dark={cut} />
		</AbsoluteFill>
	);
};
