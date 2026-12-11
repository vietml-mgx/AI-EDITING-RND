// Cảnh 14–15: khoá học (logo → bay qua 4 cấp độ trong không gian 3D → tổng kết) · clapper + CTA
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {LAND, IN_OUT, EXPO_IN} from '../../motion/easing';
import {IN_OUT_80, POP_OVER_8} from '../../motion/motion2';
import {ANTON, BAR, Cam, FONT, IN3, MONO, P, SERIF, Vig, W, H, abs, c01, flo, mix, rnd, typed} from './kit';

const LV = [
	{img: 'aimm/lv1-foundation.png', ar: 1600 / 310, c: '#ef5f26', c2: '#b9360f'},
	{img: 'aimm/lv2-creator-commerce.png', ar: 1600 / 439, c: '#2f66ff', c2: '#1a3fb8'},
	{img: 'aimm/lv3-production.png', ar: 1600 / 670, c: '#16a35c', c2: '#0b6b3a'},
	{img: 'aimm/lv4-manifesto.png', ar: 1600 / 583, c: '#d1367a', c2: '#8f1d52'},
];
const PLUM = '#190f22';
const CREAM = '#f4ead6';

const Dust: React.FC<{n?: number; c?: string}> = ({n = 34, c = '255,220,190'}) => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			{Array.from({length: n}).map((_, i) => {
				const d = rnd(i, 1);
				const r = 3 + d * 16;
				const x = (rnd(i, 2) * 1300 + f * (0.5 + d * 2.2)) % 1300 - 110;
				const y = (rnd(i, 3) * 2100 - f * (0.3 + d * 1.6) + 4200) % 2100 - 90;
				return <div key={i} style={{...abs(x, y, r * 2, r * 2), borderRadius: '50%', background: `rgba(${c},${0.1 + (1 - d) * 0.3})`, filter: `blur(${1 + d * 9}px)`}} />;
			})}
		</AbsoluteFill>
	);
};

/* ───────────────────────── S14 ───────────────────────── */
const PZ = 1150;
const ZK = (k: number) => -1400 - 1700 * k;
const XK = (k: number) => (k % 2 ? 1 : -1) * 150;
const A0 = 74; // frame tới trạm LV1 (đầu ô nhịp thứ 2 của cảnh)
const legStart = (k: number) => A0 + k * BAR - 16;
const camAt = (f: number) => {
	const Z0 = ZK(0) + PZ + 2600;
	let z = Z0;
	let x = 0;
	let yaw = 0;
	let prev = Z0;
	for (let k = 0; k < 4; k++) {
		const arrive = ZK(k) + PZ + 40;
		const e = P(f, legStart(k), legStart(k) + 44, IN_OUT_80);
		z += (arrive - prev) * e;
		const creep = c01((f - (legStart(k) + 40)) / (BAR - 30));
		z -= 70 * creep;
		prev = arrive - 70;
		x += (XK(k) * 0.5 - (k ? XK(k - 1) * 0.5 : 0)) * e;
		yaw += ((k % 2 ? 1 : -1) * 3.2 - (k ? (k % 2 ? -1 : 1) * 3.2 : 0)) * e;
	}
	const thru = P(f, 340, 368, IN3);
	z -= 1250 * thru;
	x += (XK(3) - XK(3) * 0.5) * thru;
	return {x, z, yaw: yaw * (1 - thru)};
};
const Flight: React.FC<{f: number}> = ({f}) => {
	const cam = camAt(f);
	const pitch = 5.5 + flo(f, 7) * 0.5;
	const roll = flo(f, 5, 0.2) * 0.9;
	const cy = -330 + flo(f, 3) * 8;
	return (
		<AbsoluteFill style={{perspective: PZ, perspectiveOrigin: '50% 46%', overflow: 'hidden'}}>
			{/* bầu trời + chân trời ấm */}
			<AbsoluteFill style={{background: `linear-gradient(#120a1a 0%, ${PLUM} 30%, #5a2340 43%, #ff7a3d 47.5%, #2a1530 52%, ${PLUM} 70%)`}} />
			<div style={{...abs(-200, 700, 1480, 380), background: 'radial-gradient(ellipse at 50% 50%, rgba(255,150,80,.55), transparent 65%)', filter: 'blur(30px)', transform: `translateX(${-cam.yaw * 20}px)`}} />
			<div style={{position: 'absolute', left: 540, top: H * 0.46, transformStyle: 'preserve-3d', transform: `translateZ(${PZ}px) rotateZ(${roll.toFixed(2)}deg) rotateX(${(-pitch).toFixed(2)}deg) rotateY(${(-cam.yaw).toFixed(2)}deg) translate3d(${(-cam.x).toFixed(1)}px, ${(-cy).toFixed(1)}px, ${(-cam.z).toFixed(1)}px)`}}>
				{/* mặt đất */}
				<div
					style={{
						position: 'absolute',
						left: 0,
						top: 0,
						width: 1500,
						height: 5200,
						transformOrigin: '0 0',
						transform: 'translate3d(-3000px, 0px, 1800px) rotateX(-90deg) scale(4, 2)',
						backgroundColor: '#22132c',
						backgroundImage: 'radial-gradient(circle, rgba(255,210,180,.5) 1.6px, transparent 2.4px), linear-gradient(90deg, transparent 49.75%, rgba(244,234,214,.75) 49.75%, rgba(244,234,214,.75) 50.25%, transparent 50.25%)',
						backgroundSize: '34px 68px, 100% 100%',
					}}
				>
					{LV.map((l, k) => (
						<div key={k} style={{...abs((XK(k) + 3000) / 4 - 110, (1800 - ZK(k)) / 2 - 60, 220, 120), borderRadius: '50%', background: 'rgba(0,0,0,.6)', filter: 'blur(14px)'}} />
					))}
					{LV.map((l, k) => (
						<div key={'g' + k} style={{...abs((XK(k) + 3000) / 4 - 150, (1800 - ZK(k)) / 2 - 150, 300, 300), borderRadius: '50%', background: `radial-gradient(circle, ${l.c}66, transparent 65%)`}} />
					))}
				</div>
				{/* trạm */}
				{LV.map((l, k) => {
					const d = cam.z - ZK(k);
					if (d < 60) return null;
					const blur = Math.min(16, Math.max(0, (d - 1500) / 190));
					const near = 1 - c01((d - 1250) / 900);
					const dep = k < 3 ? P(f, legStart(k + 1) - 2, legStart(k + 1) + 20, IN3) : 0;
					const h = 560;
					const iw = Math.min(540, 300 * l.ar);
					return (
						<React.Fragment key={k}>
							<div style={{position: 'absolute', left: XK(k) * 1.2 - 500, top: -1050, width: 1000, textAlign: 'center', transform: `translateZ(${ZK(k) - 420}px)`, fontFamily: ANTON, fontSize: 760, lineHeight: 1.2, color: 'transparent', WebkitTextStroke: `5px ${l.c}`, opacity: (0.4 * near + 0.12) * (1 - dep), filter: `blur(${blur + 3}px)`}}>0{k + 1}</div>
							<div style={{position: 'absolute', left: XK(k) - 330, top: -90 - h, width: 660, height: h, transform: `translateZ(${ZK(k)}px) translateY(${flo(f, 5, k / 4) * 10 - (1 - near) * 40 - dep * 1300}px) rotateY(${(k % 2 ? -1 : 1) * 7 * (1 - near)}deg) rotateX(${dep * 50}deg)`, borderRadius: 36, background: `linear-gradient(155deg, ${l.c}, ${l.c2})`, boxShadow: `0 50px 90px rgba(0,0,0,.55), inset 0 2px 0 rgba(255,255,255,.35), 0 0 ${90 * near}px ${l.c}77`, filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined, overflow: 'hidden'}}>
								<div style={{...abs(34, 30), fontFamily: MONO, fontWeight: 700, fontSize: 30, color: 'rgba(255,255,255,.85)', letterSpacing: '0.16em'}}>CẤP ĐỘ 0{k + 1} / 04</div>
								<div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
									<Img src={staticFile(l.img)} style={{width: iw, transform: `scale(${0.9 + 0.1 * near})`, filter: 'drop-shadow(0 10px 24px rgba(0,0,0,.35))'}} />
								</div>
								<div style={{...abs(34, h - 70, 592, 8), borderRadius: 4, background: 'rgba(255,255,255,.25)'}}>
									<div style={{width: `${(k + 1) * 25}%`, height: 8, borderRadius: 4, background: '#fff'}} />
								</div>
								{/* vệt sáng lướt */}
								<div style={{position: 'absolute', inset: -100, background: 'linear-gradient(110deg, transparent 42%, rgba(255,255,255,.22) 50%, transparent 58%)', transform: `translateX(${-700 + ((f * 9 + k * 200) % 1500)}px)`}} />
							</div>
						</React.Fragment>
					);
				})}
			</div>
			{/* sương chân trời */}
			<div style={{...abs(0, 760, W, 260), background: `linear-gradient(transparent, rgba(255,140,90,.16) 45%, transparent)`, filter: 'blur(10px)'}} />
		</AbsoluteFill>
	);
};
export const S14: React.FC = () => {
	const f = useCurrentFrame();
	// a) vạch sáng mở ra thành khung
	const line = P(f, 0, 8);
	const open = P(f, 5, 30, IN_OUT_80);
	const logoIn = P(f, 12, 34);
	const logoOut = P(f, 54, 76, IN_OUT_80);
	const sum = f >= 366;
	const k4 = LV[3];
	const sf = f - 366;
	const whip = P(f, 426, 441, IN3);
	const stn = Math.min(3, Math.max(0, Math.floor((f - A0 + 20) / BAR)));
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<AbsoluteFill style={{clipPath: `inset(${(50 * (1 - open)).toFixed(2)}% 0)`}}>
				{!sum && <Flight f={f} />}
				{!sum && <Dust />}
				{/* logo mở đầu */}
				{f < 80 && (
					<AbsoluteFill style={{background: `rgba(25,15,34,${1 - logoOut})`}}>
						<div style={{...abs(0, 560, W), textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 32, letterSpacing: '0.42em', color: '#ffb48a', opacity: P(f, 18, 26) * (1 - logoOut)}}>KHOÁ HỌC</div>
						<Img src={staticFile('aimm/logo-cauvong-trang.png')} style={{...abs(140, 640, 800), opacity: Math.min(1, logoIn * 2) * (1 - logoOut), transform: `scale(${mix(1.3, 1, logoIn) + f * 0.0012 - 0.35 * logoOut}) translateY(${-520 * logoOut}px)`, filter: `blur(${(1 - logoIn) * 14 + logoOut * 10}px)`}} />
						<div style={{...abs(0, 1190, W), textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 62, color: CREAM, opacity: 1 - logoOut}}>
							{['Học', 'thứ', 'họ', 'không', 'copy', 'được.'].map((w, i) => {
								const p = P(f, 30 + i * 3, 40 + i * 3);
								return (
									<span key={i} style={{display: 'inline-block', marginRight: 16, opacity: Math.min(1, p * 3), transform: `translateY(${(1 - p) * 30}px)`}}>
										{w}
									</span>
								);
							})}
						</div>
					</AbsoluteFill>
				)}
				{/* HUD lộ trình */}
				{!sum && f > 70 && (
					<div style={{...abs(90, 330, 900), opacity: P(f, 70, 84) * (1 - P(f, 340, 356))}}>
						<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, letterSpacing: '0.3em', color: CREAM}}>LỘ TRÌNH · 0{stn + 1}/04</div>
						<div style={{display: 'flex', gap: 14, marginTop: 20}}>
							{LV.map((l, k) => (
								<div key={k} style={{flex: 1, height: 8, borderRadius: 4, background: 'rgba(255,255,255,.18)'}}>
									<div style={{height: 8, borderRadius: 4, background: l.c, width: `${100 * P(f, legStart(k) + 10, legStart(k) + 44, IN_OUT)}%`}} />
								</div>
							))}
						</div>
					</div>
				)}
				{/* c) tổng kết */}
				{sum && (
					<AbsoluteFill style={{background: `linear-gradient(155deg, ${k4.c}, ${k4.c2})`}}>
						<AbsoluteFill style={{background: `radial-gradient(ellipse at ${50 + flo(f, 7) * 12}% 40%, #3a1d4a, ${PLUM} 75%)`, opacity: P(sf, 0, 16, IN_OUT)}} />
						<Dust n={26} />
						<Cam s={mix(1.25, 1, P(sf, 0, 18)) + sf * 0.0012 + 0.3 * whip} y={900 * whip} blur={26 * whip}>
							<div style={{...abs(0, 600, W), textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 150, color: '#fff', letterSpacing: '-0.04em', opacity: P(sf, 2, 8), transform: `translateY(${(1 - P(sf, 2, 16)) * 80}px)`}}>4 cấp độ.</div>
							<div style={{...abs(0, 800, W), textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 120, color: '#ffb48a', opacity: P(sf, 12, 18), transform: `translateY(${(1 - P(sf, 12, 28)) * 80}px)`}}>Một lộ trình.</div>
							{LV.map((l, k) => {
								const p = P(sf, 20 + k * 5, 31 + k * 5, POP_OVER_8);
								const col = k % 2;
								const row = Math.floor(k / 2);
								return (
									<div key={k} style={{...abs(80 + col * 475, 1060 + row * 250 + flo(f, 5, k / 4) * 8, 445, 220), borderRadius: 28, background: `linear-gradient(155deg, ${l.c}, ${l.c2})`, boxShadow: '0 30px 60px rgba(0,0,0,.45), inset 0 2px 0 rgba(255,255,255,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, p * 3), transform: `scale(${0.7 + 0.3 * p}) rotate(${(k % 2 ? 1 : -1) * 1.5}deg)`}}>
										<Img src={staticFile(l.img)} style={{width: Math.min(360, 130 * l.ar)}} />
									</div>
								);
							})}
						</Cam>
					</AbsoluteFill>
				)}
				<Vig o={0.55} />
			</AbsoluteFill>
			<div style={{...abs(0, 957, W, 6), background: 'linear-gradient(90deg, transparent, #fff 40%, #fff 60%, transparent)', boxShadow: '0 0 40px 10px rgba(255,200,160,.85)', transform: `scaleX(${0.02 + 0.98 * line})`, opacity: 1 - P(f, 8, 22)}} />
		</AbsoluteFill>
	);
};

/* ───────────────────────── S15 · khung ngắm máy quay + clapper + CTA ───────────────────────── */
const STRIPE = ['#1f6fd1', '#d33a2c', '#f2c230', '#1fa35a', '#efe9da', '#8b8b8b', '#1f6fd1'];
const Stripes: React.FC = () => (
	<div style={{position: 'absolute', inset: 0, display: 'flex', overflow: 'hidden', borderRadius: 8}}>
		{STRIPE.map((c, i) => (
			<div key={i} style={{flex: 1, background: c, transform: 'skewX(-28deg) scaleX(1.25)'}} />
		))}
	</div>
);
const Field: React.FC<{x: number; y: number; w: number; h: number; t: string}> = ({x, y, w, h, t}) => (
	<div style={{...abs(x, y, w, h), borderTop: '4px solid #1b1b1b', borderLeft: x > 0 ? '4px solid #1b1b1b' : undefined, boxSizing: 'border-box', fontFamily: MONO, fontWeight: 700, fontSize: 26, color: '#1b1b1b', padding: '8px 14px'}}>{t}</div>
);
export const S15: React.FC = () => {
	const f = useCurrentFrame();
	const SLAM = 147;
	const inn = P(f, 0, 18);
	const up = P(f, 98, 124, IN_OUT_80);
	const back = P(f, SLAM + 5, SLAM + 30, IN_OUT_80);
	const ang = f < SLAM ? -17 * P(f, 100, 122, IN_OUT) : 0;
	const slamA = f >= SLAM - 3 && f < SLAM ? -17 * (1 - EXPO_IN(c01((f - (SLAM - 3)) / 3))) : ang;
	const hit = f >= SLAM ? Math.max(0, 1 - (f - SLAM) / 12) : 0;
	const shake = hit * hit * 22 * Math.sin((f - SLAM) * 2.4);
	const label = 'Dân làm content';
	const line2 = 'đều ở AI MEDIA MASTERY';
	const cards = [
		{at: 30, x: 60, y: 300, r: -8, k: 0},
		{at: 48, x: 290, y: 330, r: 6, k: 1},
		{at: 67, x: 500, y: 290, r: -4, k: 2},
		{at: 85, x: 250, y: 190, r: 3, k: 3},
	];
	const end = Math.max(0, f - (SLAM + 30));
	const s = mix(1.7, 1.22, inn) - 0.14 * P(f, 30, 96, IN_OUT) + 0.3 * up - 0.62 * back + end * 0.0011;
	return (
		<AbsoluteFill style={{background: '#0e0e0e'}}>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 42%, #2a2622 0%, #141312 55%, #080808 100%)'}} />
			<Dust n={40} c="255,255,255" />
			<Cam s={s} x={shake} y={mix(1100, 0, inn) + 70 * P(f, 30, 96, IN_OUT) - 470 * up + 470 * back + 420 * back + hit * 16 + flo(f, 4) * 14 * back} rz={mix(-6, 0, inn) + hit * 1.2 + flo(f, 6, 0.2) * 1.6 * back} ry={flo(f, 5) * 7 * back} blur={14 * (1 - inn)}>
				{/* dòng chữ gõ phía trên thanh gập */}
				<div style={{...abs(232, 250, 900), fontFamily: MONO, fontWeight: 700, fontSize: 43, color: '#fff', whiteSpace: 'nowrap', opacity: 1 - back}}>{typed(line2, f, 104, 20)}</div>
				<div style={{...abs(232, 316, mix(0, 580, P(f, 126, 142)), 4), background: '#d33a2c', opacity: 1 - back}} />
				{/* thân clapper */}
				<div style={{...abs(140, 740, 800, 560), background: 'linear-gradient(160deg,#efe7d3,#dcd2b9)', borderRadius: 14, boxShadow: '0 50px 90px rgba(0,0,0,.7), inset 0 0 60px rgba(120,90,40,.25)', overflow: 'hidden'}}>
					<Field x={0} y={96} w={260} h={120} t="PROD." />
					<Field x={260} y={96} w={270} h={120} t="SCENE" />
					<Field x={530} y={96} w={270} h={120} t="TAKE" />
					<Field x={0} y={216} w={800} h={110} t="ĐẠO DIỄN:" />
					<Field x={0} y={326} w={800} h={110} t="MÁY QUAY:" />
					<Field x={0} y={436} w={400} h={124} t="NGÀY:" />
					<Field x={400} y={436} w={400} h={124} t="Ngày · Đêm · Nội · Ngoại" />
					<div style={{...abs(26, 22), background: '#c0271c', padding: '6px 18px', fontFamily: MONO, fontWeight: 700, fontSize: 38, color: '#fff', transform: 'rotate(-1.5deg)', boxShadow: '0 4px 10px rgba(0,0,0,.3)', whiteSpace: 'nowrap', opacity: f > 6 ? 1 : 0}}>{typed(label, f, 8, 24) || ' '}</div>
				</div>
				{/* thẻ phim chứa 4 cấp độ */}
				{cards.map((c) => {
					if (f < c.at) return null;
					const p = P(f, c.at, c.at + 10, POP_OVER_8);
					const l = LV[c.k];
					return (
						<div key={c.k} style={{...abs(140 + c.x, 740 + c.y, 250, 230), background: '#0c0c0c', borderRadius: 8, transform: `rotate(${c.r + (1 - p) * 40}deg) scale(${0.5 + 0.5 * p}) translateY(${flo(f, 5, c.k / 4) * 5}px)`, opacity: Math.min(1, (f - c.at) / 2) * (1 - 0.0 * back), boxShadow: '0 18px 30px rgba(0,0,0,.5)'}}>
							<div style={{...abs(0, 6, 250, 16), backgroundImage: 'radial-gradient(circle, #e9e2cf 5px, transparent 6px)', backgroundSize: '26px 16px'}} />
							<div style={{...abs(0, 208, 250, 16), backgroundImage: 'radial-gradient(circle, #e9e2cf 5px, transparent 6px)', backgroundSize: '26px 16px'}} />
							<div style={{...abs(14, 30, 222, 170), borderRadius: 6, background: `linear-gradient(155deg, ${l.c}, ${l.c2})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
								<Img src={staticFile(l.img)} style={{width: Math.min(196, 70 * l.ar)}} />
							</div>
						</div>
					);
				})}
				{/* thanh cố định + thanh gập */}
				<div style={{...abs(140, 664, 800, 76)}}>
					<Stripes />
				</div>
				<div style={{...abs(140, 580, 820, 80), transformOrigin: '2% 100%', transform: `rotate(${slamA.toFixed(2)}deg)`, boxShadow: '0 12px 24px rgba(0,0,0,.5)'}}>
					<Stripes />
				</div>
				{/* vòng va chạm */}
				{f >= SLAM && f < SLAM + 16 && <div style={{...abs(540 - 500, 660 - 500, 1000, 1000), borderRadius: '50%', border: '6px solid rgba(255,255,255,.8)', transform: `scale(${0.2 + 1.2 * P(f, SLAM, SLAM + 16)})`, opacity: hit, boxSizing: 'border-box'}} />}
			</Cam>
			{/* CTA */}
			{f >= SLAM + 14 && (
				<div style={{...abs(0, 1010, W), textAlign: 'center', transform: `scale(${1 + end * 0.0009}) translateY(${flo(f, 4, 0.3) * 7}px)`}}>
					<div style={{fontFamily: FONT, fontWeight: 900, fontSize: 138, color: '#fff', letterSpacing: '-0.04em', whiteSpace: 'nowrap', textShadow: '0 8px 40px rgba(0,0,0,.6)'}}>
						{['Đăng ký', 'ngay'].map((w, i) => {
							const p = P(f, SLAM + 16 + i * 7, SLAM + 27 + i * 7, POP_OVER_8);
							return (
								<span key={w} style={{display: 'inline-block', marginRight: 26, opacity: Math.min(1, p * 3), transform: `translateY(${(1 - p) * 60}px) scale(${0.8 + 0.2 * p})`, color: i ? '#ffb48a' : '#fff'}}>
									{w}
								</span>
							);
						})}
					</div>
					<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 44, color: '#efe7d3', marginTop: 10, opacity: P(f, SLAM + 36, SLAM + 46), transform: `translateY(${(1 - P(f, SLAM + 36, SLAM + 50)) * 30}px)`}}>▸ bắt đầu từ cấp độ 01</div>
					<Img src={staticFile('brand/magentx-logo.png')} style={{width: 300, marginTop: 120, opacity: 0.9 * P(f, SLAM + 50, SLAM + 64), transform: `translateY(${(1 - P(f, SLAM + 50, SLAM + 70)) * 20}px)`}} />
				</div>
			)}
			{/* khung ngắm */}
			<div style={{...abs(0, 0, W, 210), background: '#000'}} />
			<div style={{...abs(0, 1690, W, 230), background: '#000'}} />
			{[70, 250, 540, 830, 1000].map((x, i) => (
				<div key={i} style={{...abs(x - 15, 150, 30, 30), borderRadius: i % 2 ? 6 : '50%', border: '3px solid rgba(255,255,255,.75)', boxSizing: 'border-box'}} />
			))}
			<div style={{...abs(60, 1640), fontFamily: MONO, fontSize: 22, color: 'rgba(255,255,255,.6)', letterSpacing: '0.2em', width: 960, display: 'flex', justifyContent: 'space-between'}}>
				<span>SLO-MO</span>
				<span>VIDEO</span>
				<span style={{color: '#f2c230'}}>PHOTO</span>
				<span>PORTRAIT</span>
				<span>PANO</span>
			</div>
			<div style={{...abs(540 - 62, 1736, 124, 124), borderRadius: '50%', border: '6px solid #fff', boxSizing: 'border-box'}}>
				<div style={{...abs(8, 8, 96, 96), borderRadius: '50%', background: hit > 0 ? '#d33a2c' : '#fff', transform: `scale(${1 - 0.18 * hit + 0.03 * flo(f, 2)})`}} />
			</div>
			<AbsoluteFill style={{background: '#fff', opacity: f >= SLAM && f < SLAM + 3 ? 0.5 - (f - SLAM) * 0.17 : 0}} />
			<Vig o={0.5} />
		</AbsoluteFill>
	);
};
export {LAND, H, Cam};
