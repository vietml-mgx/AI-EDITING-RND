// S14 · KHOÁ HỌC (441 frame): máy photocopy chịu thua → hành lang 4 cổng sáng cấp độ → cú lùi ngược lộ trọn lộ trình → chớp màn trập.
// THREE THẬT (s14_world.tsx) cho không gian; DOM (Futura) cho logo, câu chốt, HUD, chữ tổng kết để chữ sắc tuyệt đối.
// Mối nối: f0 = nền đen + vạch trắng 6 px giữa khung (khớp cuối S13); 3 frame cuối phủ trắng dần 0 → 100 % (khớp đầu S15).
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {IN_OUT, LAND} from '../../motion/easing';
import {FUT, IN3, P, c01, flo, mix, useFmt} from './kit';
import {CamRig, Stage3D} from './kit3d';
import {ARR, BEAT, DUR, FLIP0, LV, PULL0, PULL1, camAt, flipAt, fogAt, focusAt, gateOn, gz, side, type Lay} from './s14_path';
import {Atmos, Bars, Card, CopyTray, Floor, Gate, KeySpot, Lens, Motes, Pillars} from './s14_world';

const DEG = Math.PI / 180;
const CREAM = '#f4ead6';
const PEACH = '#ffb48a';
const LOGO = 'aimm/logo-cauvong-trang.png';

/* ───────── bố cục thế giới 3D: dọc / ngang (đổi hình cổng, khoảng đọc, đường máy) ───────── */
const LAY_P: Lay = {
	land: false,
	fov: 46,
	fovK: 10,
	gw: 2.95,
	gh: 4.4,
	bar: 0.27,
	dep: 0.5,
	cw: 2.5,
	ch: 2.1,
	cy: 2.3,
	dR0: 8.2,
	dR1: 7.5,
	ax0: 1.0,
	ax1: 0.4,
	lx: 0,
	ly: 2.55,
	camY: [
		[1.5, 2.0],
		[2.9, 2.6],
		[1.7, 2.0],
		[2.7, 2.35],
	],
	intro: {p0: [0.36, 1.96, 24.5], p1: [-0.06, 2.04, 22.7], look: [0, 2.6, 0]},
	fin: {p0: [-0.5, 2.2, 10.9], p1: [0.45, 2.25, 12.5], l0: [0, 7.0, -60], l1: [0, 7.0, -60]},
	paper: {pos: [0, 1.2, 20.45], tilt: 34 * DEG, w: 0.92, h: 1.3},
	px: 3.3,
};
const LAY_L: Lay = {
	land: true,
	fov: 34,
	fovK: 9,
	gw: 3.9,
	gh: 3.5,
	bar: 0.3,
	dep: 0.5,
	cw: 2.5,
	ch: 2.1,
	cy: 1.85,
	dR0: 6.9,
	dR1: 6.3,
	ax0: 1.0,
	ax1: 0.45,
	lx: 1.2,
	ly: 1.95,
	camY: [
		[1.3, 1.6],
		[2.2, 1.95],
		[1.4, 1.65],
		[2.05, 1.8],
	],
	intro: {p0: [0.4, 1.72, 24.5], p1: [-0.1, 1.79, 22.7], look: [-2.0, 2.0, 0]},
	fin: {p0: [-0.4, 1.8, 8.9], p1: [0.5, 1.85, 10.4], l0: [-10.4, 2.3, -60], l1: [-10.4, 2.3, -60]},
	paper: {pos: [-1.1, 1.12, 20.6], tilt: 38 * DEG, w: 0.92, h: 1.3},
	px: 4.3,
};

const Dot: React.FC<{s?: number; c?: string}> = ({s = 7, c = CREAM}) => <span style={{display: 'inline-block', width: s, height: s, borderRadius: '50%', background: c, margin: `0 ${s * 2.4}px`, verticalAlign: 'middle'}} />;

export const S14: React.FC = () => {
	const f = useCurrentFrame();
	const {VW, VH, land, L} = useFmt();
	const lay = L(LAY_P, LAY_L);
	// bảng bố cục DOM (px khung thật)
	const dom = L(
		{logoW: 780, logoCx: 540, logoTop: 545, labelY: 462, labelSize: 32, tagY: 1082, tagSize: 52, lampTop: 380, hudX: 100, hudY: 232, hudW: 880, sumX: 0, sumY: 232, sumA: 146, sumB: 108},
		{logoW: 690, logoCx: 1200, logoTop: 228, labelY: 150, labelSize: 30, tagY: 692, tagSize: 60, lampTop: 70, hudX: 120, hudY: 330, hudW: 440, sumX: 112, sumY: 352, sumA: 168, sumB: 124},
	);

	/* ── máy quay + ống kính ── */
	const pose = camAt(f, lay);
	const foc = focusAt(f, lay);
	const focusDist = Math.hypot(foc.target[0] - pose.pos[0], foc.target[1] - pose.pos[1], foc.target[2] - pose.pos[2]);
	const on = [0, 1, 2, 3].map((k) => gateOn(f, k));
	const flips = [0, 1, 2, 3].map((k) => flipAt(f, k));
	const fin = P(f, PULL0, PULL1, IN_OUT);

	/* ── đèn quét máy photocopy (DOM) ── */
	const lampV = (VH + 100 - dom.lampTop) / 31;
	const lampY = f < 6 ? mix(VH / 2, dom.lampTop, P(f, 0, 6, IN_OUT)) : dom.lampTop + (f - 6) * lampV;
	const lampH = mix(6, 56, P(f, 0, 6, IN_OUT));
	const green = P(f, 0, 6);
	const lampOn = f < 40;
	// đèn thật trong không gian đi theo vạch quét (soi khay, giấy, sàn)
	const lampW = pose.pos[1] + ((VH / 2 - lampY) / VH) * 2 * 2.6 * Math.tan((pose.fov * DEG) / 2);
	const lampI = 15 * P(f, 1, 6) * (1 - P(f, 32, 40));
	const feed = 0.92 * P(f, 21, 40, IN_OUT) + 0.08 * c01((f - 38) / 30); // chạy giấy xong vẫn nhích tiếp
	const shake = f > 21 && f < 40 ? Math.sin(f * 2.6) : 0;
	const paperGlow = lampOn ? Math.max(0, 1 - Math.abs(lampY - VH * L(0.86, 0.84)) / (VH * 0.2)) : 0;
	// đầu quét chạy về (mờ) như máy thật — giữ khung sống trong lúc đọc câu chốt
	const backY = mix(VH + 60, -60, P(f, 40, 56, IN_OUT));

	/* ── logo + câu chốt ── */
	const logoH = (dom.logoW * 730) / 1203;
	const reveal = f < 6 ? 0 : lampY; // phần phía trên vạch quét đã "hiện"
	const out = P(f, 52, 66, IN3);
	const introO = 1 - P(f, 56, 66);
	const words = ['Học', 'thứ', 'họ', 'không', 'copy', 'được.'];
	const yl = lampY - dom.logoTop;
	const burnMask = `linear-gradient(to bottom, transparent ${(yl - 190).toFixed(0)}px, #000 ${(yl - 6).toFixed(0)}px, #000 ${yl.toFixed(0)}px, transparent ${(yl + 2).toFixed(0)}px)`;
	const sheenX = mix(-40, 140, P(f, 30, 54, IN_OUT)); // vệt sáng lướt qua logo sau khi quét xong
	const sheenMask = `linear-gradient(112deg, transparent ${(sheenX - 16).toFixed(1)}%, #000 ${sheenX.toFixed(1)}%, transparent ${(sheenX + 16).toFixed(1)}%)`;
	const logoBox: React.CSSProperties = {position: 'absolute', left: dom.logoCx - dom.logoW / 2, top: dom.logoTop, width: dom.logoW};

	/* ── HUD ── */
	const roll = [1, 2, 3].reduce((a, k) => a + P(f, ARR[k] - 8, ARR[k] + 3, LAND), 0);
	const hudO = P(f, 68, 82) * (1 - P(f, PULL0 - 6, PULL0 + 4));

	/* ── chớp khi lao qua khung cổng + nhoè theo tốc độ ── */
	const flashes = [0, 1, 2, 3].map((k) => Math.exp(-(((pose.pos[2] - gz(k)) / 1.2) ** 2)) * c01(pose.speed / 0.5));
	const blur = c01((pose.speed - 0.55) / 1.6) * 5;

	/* ── tổng kết + màn trập ── */
	const sf = f - PULL1;
	const white = c01((f - (DUR - 4)) / 3);
	const keyZ = pose.look[2];

	return (
		<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
			<AbsoluteFill style={{filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined}}>
				<Stage3D bg="#0c0712" fov={lay.fov} env={0.22} shadows={false}>
					<CamRig pos={pose.pos} look={pose.look} fov={pose.fov} roll={pose.roll} />
					<Bars lay={lay} on={on} flips={flips} f={f} />
					<Atmos color={fogAt(f)} density={mix(0.032, 0.017, fin)} />
					<ambientLight intensity={0.1} color="#b9a8d8" />
					<KeySpot pos={[2.6, lay.gh + 3.4, keyZ + 6.2]} target={[0, lay.cy, keyZ]} intensity={42 * P(f, 50, 62)} />
					{/* đèn máy photocopy */}
					<pointLight color="#dcfff0" intensity={lampI} distance={11} decay={2} position={[lay.paper.pos[0], lampW, pose.pos[2] - 2.6]} />
					<Floor />
					<Pillars lay={lay} on={on} slit={1 - 0.6 * fin} />
					{[0, 1, 2, 3].map((k) => (
						<React.Fragment key={k}>
							<Gate k={k} on={on[k]} lay={lay} />
							<Card k={k} on={on[k]} flip={flips[k]} sway={flo(f, 5, k / 4)} lay={lay} />
						</React.Fragment>
					))}
					{f < 70 && <CopyTray lay={lay} feed={feed} shake={shake} glow={paperGlow} sink={1.6 * P(f, 51, 62, IN3)} />}
					<Motes f={f} speed={pose.speed} cam={pose.pos} spread={L(8, 15)} />
					<Lens focus={focusDist} range={foc.range} bokeh={6.5} bloom={0.78} />
				</Stage3D>
			</AbsoluteFill>

			{/* chớp màu ở mép khung khi máy xuyên khung cổng */}
			{flashes.map((a, k) => (a > 0.02 ? <AbsoluteFill key={k} style={{background: `radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0) 38%, ${LV[k].hot} 125%)`, opacity: 0.3 * a, mixBlendMode: 'screen'}} /> : null))}

			{/* màn đen đầu cảnh: f0 chỉ còn vạch sáng */}
			{f < 10 && <AbsoluteFill style={{background: '#000', opacity: 1 - P(f, 1, 9)}} />}

			{/* ───── mở cảnh: logo khoá bị quét ───── */}
			{f < 68 && (
				<AbsoluteFill style={{clipPath: f < 38 ? `inset(0px 0px ${Math.max(0, VH - reveal).toFixed(1)}px 0px)` : undefined}}>
					{/* màn tối mềm sau logo: tách logo khỏi ánh cổng phía xa */}
					<AbsoluteFill style={{background: `radial-gradient(ellipse ${L(78, 44)}% ${L(30, 62)}% at ${dom.logoCx}px ${(dom.logoTop + logoH * 0.62).toFixed(0)}px, rgba(8,4,12,.86) 30%, rgba(8,4,12,0) 74%)`, opacity: introO}} />
					<AbsoluteFill style={{opacity: introO, transform: `scale(${(1 + f * 0.0011 + 1.9 * out).toFixed(4)})`, transformOrigin: `${dom.logoCx}px ${dom.logoTop + logoH / 2}px`, filter: out > 0.02 ? `blur(${(16 * out).toFixed(1)}px)` : undefined}}>
						<div style={{position: 'absolute', left: dom.logoCx - 500, width: 1000, top: dom.labelY, textAlign: 'center', fontFamily: FUT, fontWeight: 700, fontSize: dom.labelSize, lineHeight: 1.3, letterSpacing: '0.42em', paddingLeft: '0.42em', boxSizing: 'border-box', color: PEACH}}>KHOÁ HỌC</div>
						<Img src={staticFile(LOGO)} style={{...logoBox, filter: 'drop-shadow(0 14px 40px rgba(0,0,0,.55))'}} />
						{/* dải "cháy sáng" ngay sau vạch quét */}
						{f >= 6 && f < 26 && <Img src={staticFile(LOGO)} style={{...logoBox, filter: 'brightness(2.4) saturate(0.5) blur(1.5px)', mixBlendMode: 'screen', WebkitMaskImage: burnMask, maskImage: burnMask}} />}
						{/* vệt sáng lướt chéo (logo không đứng chết sau khi quét) */}
						{f >= 30 && f < 56 && <Img src={staticFile(LOGO)} style={{...logoBox, filter: 'brightness(1.9) saturate(0.7)', mixBlendMode: 'screen', opacity: 0.75, WebkitMaskImage: sheenMask, maskImage: sheenMask}} />}
						<div style={{position: 'absolute', left: dom.logoCx - 600, width: 1200, top: dom.tagY, textAlign: 'center', fontFamily: FUT, fontWeight: 700, fontStyle: 'italic', fontSize: dom.tagSize, lineHeight: 1.3, color: CREAM, whiteSpace: 'nowrap', textShadow: '0 4px 26px rgba(0,0,0,.7)'}}>
							{words.map((w, i) => {
								const p = P(f, 23 + i * 3, 34 + i * 3);
								return (
									<span key={i} style={{display: 'inline-block', marginRight: i < 5 ? '0.26em' : 0, opacity: c01((f - (23 + i * 3)) / 3), transform: `translateY(${((1 - p) * 26).toFixed(1)}px)`, color: i >= 3 ? PEACH : CREAM}}>
										{w}
									</span>
								);
							})}
						</div>
					</AbsoluteFill>
				</AbsoluteFill>
			)}

			{/* thanh đèn quét: f0 là vạch trắng 6 px (khớp S13) → dày lên, ngả lục, quét từ trên xuống */}
			{lampOn && (
				<AbsoluteFill style={{mixBlendMode: 'screen', pointerEvents: 'none'}}>
					<div style={{position: 'absolute', left: 0, width: VW, top: lampY - 260, height: 520, background: `radial-gradient(ellipse 62% 50% at 50% 50%, rgba(${mix(255, 150, green).toFixed(0)},255,${mix(255, 205, green).toFixed(0)},${(0.3 * P(f, 0, 6)).toFixed(3)}), rgba(150,255,205,0) 100%)`}} />
					<div
						style={{
							position: 'absolute',
							left: 0,
							width: VW,
							top: lampY - lampH / 2,
							height: lampH,
							background: f < 1 ? '#fff' : `linear-gradient(180deg, rgba(170,255,214,0) 0%, rgba(205,255,232,.85) 26%, #fff 44%, #fff 56%, rgba(205,255,232,.85) 74%, rgba(170,255,214,0) 100%)`,
							boxShadow: `0 0 ${mix(34, 70, green).toFixed(0)}px ${mix(8, 20, green).toFixed(0)}px rgba(${mix(255, 130, green).toFixed(0)},255,${mix(255, 196, green).toFixed(0)},${mix(0.6, 0.5, green).toFixed(2)})`,
						}}
					/>
				</AbsoluteFill>
			)}

			{f >= 40 && f < 57 && (
				<AbsoluteFill style={{mixBlendMode: 'screen', pointerEvents: 'none', opacity: 0.34}}>
					<div style={{position: 'absolute', left: 0, width: VW, top: backY - 22, height: 44, background: 'linear-gradient(180deg, rgba(170,255,214,0) 0%, rgba(196,255,228,.9) 50%, rgba(170,255,214,0) 100%)', filter: 'blur(4px)'}} />
				</AbsoluteFill>
			)}

			{/* ───── HUD lộ trình · khung dọc: một dòng phía trên cổng ───── */}
			{!land && f > 66 && f < PULL0 + 6 && (
				<div style={{position: 'absolute', left: dom.hudX, top: dom.hudY, width: dom.hudW, opacity: hudO, transform: `translateY(${((1 - P(f, 68, 84)) * -16).toFixed(1)}px)`}}>
					<div style={{display: 'flex', alignItems: 'center', fontFamily: FUT, fontWeight: 700, fontSize: 30, lineHeight: 1.3, letterSpacing: '0.3em', color: CREAM, textShadow: '0 2px 14px rgba(0,0,0,.7)', whiteSpace: 'nowrap'}}>
						<span>LỘ TRÌNH</span>
						<Dot />
						<span style={{display: 'inline-block', height: 39, overflow: 'hidden'}}>
							<span style={{display: 'block', transform: `translateY(${(-roll * 39).toFixed(1)}px)`}}>
								{[1, 2, 3, 4].map((n) => (
									<span key={n} style={{display: 'block', height: 39, color: LV[n - 1].hot}}>
										0{n}
									</span>
								))}
							</span>
						</span>
						<span>/04</span>
					</div>
					<div style={{display: 'flex', gap: 14, marginTop: 14}}>
						{LV.map((l, k) => {
							const t0 = k === 0 ? 62 : ARR[k - 1] + FLIP0 + 2;
							return (
								<div key={k} style={{flex: 1, height: 8, borderRadius: 4, background: 'rgba(255,255,255,.2)', boxShadow: '0 2px 10px rgba(0,0,0,.4)'}}>
									<div style={{height: 8, borderRadius: 4, background: l.c, boxShadow: `0 0 14px ${l.c}`, width: `${(100 * P(f, t0, t0 + 28, IN_OUT)).toFixed(1)}%`}} />
								</div>
							);
						})}
					</div>
				</div>
			)}

			{/* ───── HUD lộ trình · khung ngang: khối chữ lớn nằm ở 1/3 ĐỐI DIỆN cổng, đổi bên theo từng cấp độ ───── */}
			{land &&
				[0, 1, 2, 3].map((k) => {
					const tIn = k === 0 ? 68 : ARR[k] - 6;
					const tOut = k < 3 ? ARR[k] + FLIP0 - 2 : PULL0 - 8;
					if (f < tIn || f > tOut + 9) return null;
					const left = side(k) === -1; // cổng ở 1/3 phải → chữ bên trái
					const p = P(f, tIn, tIn + 16);
					const ex = P(f, tOut, tOut + 8, IN3);
					const dx = ((1 - p) * 70 + ex * 50) * (left ? -1 : 1);
					return (
						<div key={k} style={{position: 'absolute', top: dom.hudY, width: dom.hudW, ...(left ? {left: dom.hudX} : {right: dom.hudX}), opacity: c01((f - tIn) / 4) * (1 - ex), transform: `translateX(${dx.toFixed(1)}px) translateY(${(flo(f, 5, k / 4) * 5).toFixed(1)}px)`, textShadow: '0 4px 30px rgba(0,0,0,.75)'}}>
							<div style={{fontFamily: FUT, fontWeight: 700, fontSize: 30, lineHeight: 1.3, letterSpacing: '0.3em', color: CREAM, opacity: 0.9}}>LỘ TRÌNH</div>
							<div style={{display: 'flex', alignItems: 'baseline', fontFamily: FUT, fontWeight: 900, lineHeight: 1.25, marginTop: -6, whiteSpace: 'nowrap'}}>
								<span style={{fontSize: 196, letterSpacing: '-0.02em', color: LV[k].hot}}>0{k + 1}</span>
								<span style={{fontSize: 70, color: CREAM, opacity: 0.62, marginLeft: 14}}>/04</span>
							</div>
							<div style={{display: 'flex', gap: 12, marginTop: 2}}>
								{LV.map((l, i) => (
									<div key={i} style={{flex: 1, height: 9, borderRadius: 5, background: 'rgba(255,255,255,.2)', boxShadow: '0 2px 10px rgba(0,0,0,.4)'}}>
										<div style={{height: 9, borderRadius: 5, background: l.c, boxShadow: `0 0 14px ${l.c}`, width: `${(100 * (i < k ? 1 : i === k ? P(f, tIn + 2, tIn + 30, IN_OUT) : 0)).toFixed(1)}%`}} />
									</div>
								))}
							</div>
						</div>
					);
				})}

			{/* ───── tổng kết ───── */}
			{sf >= -1 && (
				<div style={{position: 'absolute', left: land ? dom.sumX : 0, width: land ? 900 : VW, top: dom.sumY, textAlign: land ? 'left' : 'center', transform: `scale(${(1 + Math.max(0, sf) * 0.0007).toFixed(4)})`, transformOrigin: land ? '0% 50%' : '50% 50%'}}>
					{[
						{t: '4 cấp độ.', at: 0, size: dom.sumA, color: '#fff', it: false},
						{t: 'Một lộ trình.', at: Math.round(BEAT), size: dom.sumB, color: PEACH, it: true},
					].map((ln) => {
						const p = P(sf, ln.at, ln.at + 16);
						return (
							<div key={ln.t} style={{fontFamily: FUT, fontWeight: 900, fontStyle: ln.it ? 'italic' : 'normal', fontSize: ln.size, lineHeight: 1.25, letterSpacing: '-0.02em', color: ln.color, whiteSpace: 'nowrap', opacity: c01((sf - ln.at) / 4), transform: `translateY(${((1 - p) * 70).toFixed(1)}px)`, filter: p < 0.98 ? `blur(${((1 - p) * 9).toFixed(1)}px)` : undefined, textShadow: '0 8px 40px rgba(0,0,0,.6)'}}>
								{ln.t}
							</div>
						);
					})}
				</div>
			)}

			{/* chớp màn trập: 3 frame cuối trắng dần 0 → 100 % */}
			{white > 0 && <AbsoluteFill style={{background: '#fff', opacity: white}} />}
		</AbsoluteFill>
	);
};
