// Cảnh 8–13: danh sách 3 mốc · sao lấp lánh · tường chữ · vật treo 3D · câu trắng · tìm kiếm + lửa
import React, {useLayoutEffect, useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {EffectComposer, Bloom, DepthOfField, Vignette} from '@react-three/postprocessing';
import * as THREE from 'three';
import {LAND, IN_OUT, EXIT} from '../../motion/easing';
import {IN_OUT_80, POP_OVER_8} from '../../motion/motion2';
import {PostFxSync} from '../../motion/postfx';
import {xGeometry} from '../../motion/brandX';
import {ANTON, Cam, Caret, FONT, IN3, MINT, MONO, P, Star4, Vig, W, H, abs, c01, flo, mix, rnd, typed} from './kit';

/* ───────────────────────── S8 · thẻ 3 mốc, camera bám con trỏ ───────────────────────── */
const L8 = ['Họ không giả được năng lượng của bạn', 'Họ không giả được câu chuyện của bạn', 'Họ không có tầm nhìn của bạn'];
const ST8 = [6, 50, 94];
export const S8: React.FC = () => {
	const f = useCurrentFrame();
	const CW = 27.5; // bề rộng trung bình 1 ký tự ở cỡ 52
	const cur = f < ST8[1] ? 0 : f < ST8[2] ? 1 : 2;
	const n = typed(L8[cur], f, ST8[cur], 30).length;
	const back = P(f, ST8[1] - 8, ST8[1] + 4, IN_OUT) - P(f, ST8[1] + 4, ST8[1] + 5) * 0 + 0;
	// camera: x bám con trỏ, quay về đầu dòng khi sang dòng mới
	const follow = (line: number, ff: number) => Math.max(0, Math.min(620, typed(L8[line], ff, ST8[line], 30).length * CW - 330));
	let cx = follow(cur, f);
	if (cur > 0) {
		const r = P(f, ST8[cur] - 10, ST8[cur] + 6, IN_OUT);
		cx = mix(follow(cur - 1, ST8[cur] - 10), cx, r);
	}
	void back;
	const cy = mix(mix(0, 150, P(f, ST8[1] - 8, ST8[1] + 8, IN_OUT)), 300, P(f, ST8[2] - 8, ST8[2] + 8, IN_OUT));
	const pull = P(f, 122, 140, IN_OUT_80);
	const out = P(f, 134, 148, IN3);
	const inn = P(f, 0, 16);
	return (
		<AbsoluteFill style={{background: '#ececec'}}>
			<Cam s={mix(0.62, 1.36, inn) + f * 0.0012 - 0.62 * pull} rz={flo(f, 6) * 0.5} x={cx * (1 - pull) + 340 * pull - 160} y={cy - 150 + 150 * pull + 1500 * out} ry={mix(0, 4, inn) * (1 - pull)}>
				<div style={{...abs(60, 620, 1640, 600), borderRadius: 56, background: '#fafafa', boxShadow: '0 40px 90px rgba(0,0,0,.10), 0 2px 0 #fff inset'}} />
				{L8.map((l, i) => {
					const on = f >= ST8[i];
					const p = P(f, ST8[i], ST8[i] + 9, POP_OVER_8);
					const fill = i < 2 ? P(f, ST8[i + 1] - 14, ST8[i + 1], IN_OUT) : 0;
					return (
						<React.Fragment key={l}>
							{i < 2 && (
								<div style={{...abs(142, 772 + i * 150, 8, 96), background: '#d9d9de', borderRadius: 4}}>
									<div style={{width: 8, height: 96 * fill, background: '#1492ff', borderRadius: 4}} />
								</div>
							)}
							<div style={{...abs(110, 700 + i * 150, 72, 72), borderRadius: '50%', background: on ? '#1492ff' : '#dedee3', transform: `scale(${on ? 0.75 + 0.25 * p : 1})`, boxShadow: on ? '0 8px 22px rgba(20,146,255,.45)' : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
								<div style={{width: 22, height: 22, borderRadius: i === 1 ? 5 : '50%', background: '#fff', opacity: on ? 1 : 0.7}} />
							</div>
							<div style={{...abs(232, 700 + i * 150), fontFamily: FONT, fontWeight: 600, fontSize: 52, color: '#161616', whiteSpace: 'nowrap', lineHeight: '72px', letterSpacing: '-0.01em'}}>
								{typed(l, f, ST8[i], 30)}
								{cur === i && n < l.length && <Caret color="#1492ff" h={52} />}
							</div>
						</React.Fragment>
					);
				})}
			</Cam>
		</AbsoluteFill>
	);
};

/* ───────────────────────── S9 · "Công cụ thì copy được / Nhưng gu thì không" ───────────────────────── */
export const S9: React.FC = () => {
	const f = useCurrentFrame();
	const a = ['Công cụ', 'thì', 'copy được'];
	const b = ['Nhưng', 'gu', 'thì', 'không'];
	const up = 1 - P(f, 0, 16);
	const sw = 30;
	const z = P(f, 42, 74, IN3);
	const stars = [
		{x: -330, y: -330, x1: -208, y1: -62, s1: 60},
		{x: 240, y: 260, x1: 250, y1: -110, s1: 34},
		{x: -60, y: 330, x1: -150, y1: -26, s1: 26},
	];
	const und = P(f, sw + 14, sw + 28, IN_OUT);
	return (
		<AbsoluteFill style={{background: '#ececec'}}>
			<Cam s={1 + 0.25 * P(f, sw, sw + 14) + 1.9 * z} x={130 * P(f, sw + 6, 74, IN_OUT)} y={900 * up + 6 * flo(f, 3)}>
				{f < sw ? (
					<div style={{...abs(0, 920, W), textAlign: 'center', fontFamily: FONT, fontWeight: 600, fontSize: 60, color: '#111', letterSpacing: '-0.01em'}}>
						{a.map((w, i) => (
							<span key={w} style={{opacity: P(f, 4 + i * 5, 8 + i * 5), marginRight: 16}}>
								{w}
							</span>
						))}
					</div>
				) : (
					<>
						<div style={{...abs(0, 908, W), textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 84, color: '#0c0c0c', letterSpacing: '-0.02em', whiteSpace: 'nowrap'}}>
							{b.map((w, i) => {
								const p = P(f, sw + i * 3, sw + 10 + i * 3);
								return (
									<span key={i} style={{display: 'inline-block', marginRight: 22, opacity: Math.min(1, p * 3), transform: `translateY(${(1 - p) * 40}px)`}}>
										{w}
									</span>
								);
							})}
						</div>
						<svg width={260} height={40} viewBox="0 0 260 40" style={{...abs(672, 1022)}}>
							<path d="M4,22 q16,-22 32,0 t32,0 t32,0 t32,0 t32,0 t32,0 t32,0 t28,0" stroke={MINT} strokeWidth={8} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - und} />
						</svg>
						{stars.map((st, i) => {
							const pop = P(f, sw - 1 + i * 2, sw + 8 + i * 2, POP_OVER_8);
							const sh = P(f, sw + 8 + i * 2, sw + 26 + i * 2, IN_OUT_80);
							const size = mix(520 * pop, st.s1, sh);
							return <Star4 key={i} size={size} style={{left: 540 + mix(st.x, st.x1, sh) - size / 2, top: 960 + mix(st.y, st.y1, sh) - size / 2, transform: `rotate(${mix(-30, 0, sh) + (i ? -1 : 1) * (f - sw) * 1.4}deg)`}} />;
						})}
					</>
				)}
			</Cam>
		</AbsoluteFill>
	);
};

/* ───────────────────────── S10 · tường chữ "Cứ để họ sao chép" ───────────────────────── */
const TOK = ['Cứ', 'để họ', 'sao chép'];
export const S10: React.FC = () => {
	const f = useCurrentFrame();
	const rows = 17;
	const hi = [6, 7, 8, 9, 10];
	const cyc = [0, 1, 2, 1, 0];
	return (
		<AbsoluteFill style={{background: '#e2e2e2'}}>
			<Cam s={mix(0.74, 1.12, P(f, 0, 40, LAND)) + f * 0.002} rz={mix(-7, -3, P(f, 0, 30))} y={10}>
				{Array.from({length: rows}).map((_, r) => {
					const k = hi.indexOf(r);
					const tok = k >= 0 ? cyc[k] : r % 3;
					const side = (o: number) => Array.from({length: 4}, (_, j) => TOK[(tok + o + j) % 3]).join(' ');
					const on = k >= 0 && f >= 3 + k * 4;
					const sh = (k >= 0 ? 0 : (r % 2 ? 1 : -1) * (40 + f * 5)) + 0;
					return (
						<div key={r} style={{...abs(-900, 960 + (r - 8) * 126 - 63, 2880, 126), display: 'flex', alignItems: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 104, letterSpacing: '-0.03em', color: '#b9b9b9', whiteSpace: 'nowrap', transform: `translateX(${sh}px)`, filter: k < 0 ? `blur(${Math.min(5, Math.abs(r - 8) * 0.5)}px)` : undefined}}>
							<div style={{flex: 1, textAlign: 'right', overflow: 'hidden', direction: 'rtl'}}>
								<span style={{direction: 'ltr', unicodeBidi: 'bidi-override'}}>{side(1)}</span>
							</div>
							<div style={{padding: '0 26px', color: on ? '#0d5a2b' : '#b9b9b9', transform: `scale(${on ? 1 + 0.08 * (1 - P(f, 3 + k * 4, 12 + k * 4)) : 1})`}}>{TOK[tok]}</div>
							<div style={{flex: 1, overflow: 'hidden'}}>{side(1)}</div>
						</div>
					);
				})}
			</Cam>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(255,255,255,.0) 30%, rgba(255,255,255,.75) 100%)'}} />
		</AbsoluteFill>
	);
};

/* ───────────────────────── S11 · vật treo 3D (X thương hiệu, đĩa, máy ảnh, clapper) ───────────────────────── */
const Rig: React.FC = () => {
	const f = useCurrentFrame();
	const {camera} = useThree();
	useLayoutEffect(() => {
		const t = P(f, 0, 110, IN_OUT);
		const k = P(f, 68, 84, IN_OUT_80);
		camera.position.set(mix(-1.1, 0.5, t) + 0.9 * k, 0.15 + Math.sin(f / 23) * 0.06, mix(8.4, 6.6, t) - 0.7 * k);
		camera.lookAt(0.1 + 0.3 * k, 0.05, 0);
		camera.rotateZ(mix(0.05, -0.03, t) - 0.07 * k);
	}, [f, camera]);
	return null;
};
const Hang: React.FC<{x: number; y: number; z: number; per: number; ph: number; amp?: number; children: React.ReactNode}> = ({x, y, z, per, ph, amp = 0.09, children}) => {
	const f = useCurrentFrame();
	const TOP = 7;
	const a = Math.sin((f / 30 / per + ph) * Math.PI * 2) * amp;
	return (
		<group position={[x, TOP, z]} rotation={[0, 0, a]}>
			<mesh position={[0, -(TOP - y) / 2, 0]}>
				<cylinderGeometry args={[0.012, 0.012, TOP - y, 6]} />
				<meshStandardMaterial color="#1a1f22" roughness={0.6} />
			</mesh>
			<group position={[0, -(TOP - y), 0]}>{children}</group>
		</group>
	);
};
const Objects: React.FC = () => {
	const f = useCurrentFrame();
	const xGeo = useMemo(() => xGeometry(1.25, 0.26), []);
	return (
		<>
			<color attach="background" args={['#061b20']} />
			<fog attach="fog" args={['#061b20', 7, 16]} />
			<ambientLight intensity={0.55} />
			<directionalLight position={[3, 5, 6]} intensity={2.2} />
			<pointLight position={[-3, 1, 3]} intensity={30} color="#00F7A9" />
			<pointLight position={[3, -2, 2]} intensity={18} color="#ffb070" />
			<Rig />
			<Hang x={1.05} y={0.1} z={0.2} per={5} ph={0.1} amp={0.11}>
				<mesh geometry={xGeo} rotation={[0.1, -0.5 + f * 0.012, 0]} position={[0, -0.62, 0]}>
					<meshStandardMaterial color="#00F7A9" emissive="#00F7A9" emissiveIntensity={0.35} roughness={0.22} metalness={0.3} />
				</mesh>
			</Hang>
			<Hang x={-1.25} y={1.9} z={-1.6} per={7} ph={0.4}>
				<mesh rotation={[Math.PI / 2 - 0.3, 0, f * 0.02]} position={[0, -0.55, 0]}>
					<cylinderGeometry args={[0.6, 0.6, 0.03, 48]} />
					<meshStandardMaterial color="#dfe6ea" roughness={0.12} metalness={1} />
				</mesh>
				<mesh rotation={[-0.3, 0, 0]} position={[0, -0.55, 0.03]}>
					<ringGeometry args={[0.08, 0.2, 32]} />
					<meshStandardMaterial color="#20262a" />
				</mesh>
			</Hang>
			<Hang x={-1.15} y={-1.35} z={-1.4} per={3} ph={0.7} amp={0.07}>
				<group rotation={[0.1, 0.5 + Math.sin(f / 40) * 0.2, 0]} position={[0, -0.4, 0]}>
					<mesh>
						<boxGeometry args={[1.1, 0.72, 0.42]} />
						<meshStandardMaterial color="#c9ccd0" roughness={0.35} metalness={0.7} />
					</mesh>
					<mesh rotation={[Math.PI / 2, 0, 0]} position={[0.1, 0, 0.3]}>
						<cylinderGeometry args={[0.27, 0.27, 0.3, 32]} />
						<meshStandardMaterial color="#14181b" roughness={0.3} metalness={0.6} />
					</mesh>
					<mesh position={[-0.32, 0.42, 0]}>
						<boxGeometry args={[0.3, 0.12, 0.3]} />
						<meshStandardMaterial color="#888d92" metalness={0.7} roughness={0.4} />
					</mesh>
				</group>
			</Hang>
			<Hang x={-0.35} y={0.75} z={-2.6} per={11} ph={0.2}>
				<group rotation={[0, -0.4, 0.15]} position={[0, -0.45, 0]}>
					<mesh>
						<boxGeometry args={[1.0, 0.7, 0.06]} />
						<meshStandardMaterial color="#15191c" roughness={0.5} />
					</mesh>
					<mesh position={[0, 0.43, 0]} rotation={[0, 0, 0.18]}>
						<boxGeometry args={[1.05, 0.14, 0.07]} />
						<meshStandardMaterial color="#eeeeee" roughness={0.5} />
					</mesh>
				</group>
			</Hang>
			<Hang x={2.3} y={2.6} z={-3.4} per={13} ph={0.6}>
				<mesh position={[0, -0.3, 0]}>
					<sphereGeometry args={[0.3, 24, 24]} />
					<meshStandardMaterial color="#dfe6ea" metalness={1} roughness={0.15} />
				</mesh>
			</Hang>
		</>
	);
};
export const S11: React.FC = () => {
	const f = useCurrentFrame();
	const big = [
		{t: 'SÁNG TẠO', at: 37, c: '#fff'},
		{t: 'CỨ ĐỂ HỌ', at: 55, c: '#fff'},
		{t: 'NHÌN', at: 74, c: '#ffd60a'},
	];
	const k = P(f, 70, 86, IN_OUT_80);
	const a1 = P(f, 3, 14);
	const o1 = 1 - P(f, 30, 37, EXIT);
	return (
		<AbsoluteFill style={{background: '#061b20'}}>
			<ThreeCanvas width={W} height={H} camera={{fov: 30, position: [0, 0, 8], near: 0.1, far: 60}} gl={{antialias: true, preserveDrawingBuffer: true}}>
				<Objects />
				<EffectComposer multisampling={0}>
					<DepthOfField worldFocusDistance={mix(8.2, 6.2, P(f, 0, 110, IN_OUT))} worldFocusRange={1.6} bokehScale={7} />
					<Bloom luminanceThreshold={0.75} intensity={0.7} mipmapBlur />
					<Vignette offset={0.25} darkness={0.75} />
				</EffectComposer>
				<PostFxSync />
			</ThreeCanvas>
			{f < 38 && (
				<div style={{...abs(0, 930, W), textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 76, color: '#fff', opacity: o1, transform: `translateX(${-150 + (1 - a1) * -80}px)`, textShadow: '0 4px 30px rgba(0,0,0,.6)'}}>
					<span style={{opacity: Math.min(1, a1 * 3)}}>Bạn sẽ </span>
					<span style={{opacity: P(f, 12, 18) * 0.6 + P(f, 20, 24) * 0.4}}>tiếp tục</span>
				</div>
			)}
			<AbsoluteFill style={{perspective: 1500}}>
				<div style={{...abs(70, 640, 940), transformOrigin: '30% 50%', transform: `rotateY(${24 * k}deg) rotateZ(${-5 * k}deg) scale(${1 + 0.0012 * Math.max(0, f - 37) + 0.06 * k})`}}>
					{big.map((b, i) => {
						if (f < b.at) return null;
						const p = P(f, b.at, b.at + 11);
						return (
							<div key={b.t} style={{overflow: 'hidden', height: 262}}>
								<div style={{fontFamily: ANTON, fontSize: i === 0 ? 214 : 232, lineHeight: '262px', color: b.c, whiteSpace: 'nowrap', transform: `translateX(${(1 - p) * (i % 2 ? -1 : 1) * 620}px)`, textShadow: i === 2 ? '8px 8px 0 #0a0a0a' : '0 6px 40px rgba(0,0,0,.55)', filter: `blur(${(1 - p) * 12}px)`}}>{b.t}</div>
							</div>
						);
					})}
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/* ───────────────────────── S12 · "Bạn cứ đi tiếp." ───────────────────────── */
export const S12: React.FC = () => {
	const f = useCurrentFrame();
	const ws = [
		{w: 'Bạn cứ', at: 0},
		{w: 'đi', at: 8},
		{w: 'tiếp.', at: 15},
	];
	return (
		<AbsoluteFill style={{background: '#fff', alignItems: 'center', justifyContent: 'center'}}>
			<div style={{fontFamily: FONT, fontWeight: 700, fontSize: 92, letterSpacing: '-0.02em', transform: `scale(${1 + f * 0.0022})`, whiteSpace: 'nowrap'}}>
				{ws.map((x) => (
					<span key={x.w} style={{marginRight: 24, color: f >= x.at + 5 ? '#0a0a0a' : '#9a9a9a', opacity: f >= x.at ? 1 : 0}}>
						{x.w}
					</span>
				))}
			</div>
		</AbsoluteFill>
	);
};

/* ───────────────────────── S13 · ô tìm kiếm + thẻ lửa ───────────────────────── */
const Fire: React.FC<{f: number}> = ({f}) => (
	<div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#3a0900 0%, #a52300 34%, #ff5a0a 70%, #ffb21a 100%)', overflow: 'hidden'}}>
		<svg width={0} height={0} style={{position: 'absolute'}}>
			<filter id="kc-fire" x="-20%" y="-20%" width="140%" height="140%">
				<feTurbulence type="fractalNoise" baseFrequency="0.011 0.022" numOctaves={2} seed={3} />
				<feDisplacementMap in="SourceGraphic" scale={150} />
			</filter>
		</svg>
		<div style={{position: 'absolute', inset: -80, filter: 'url(#kc-fire) blur(22px)'}}>
			{Array.from({length: 26}).map((_, i) => {
				const sp = 5 + rnd(i, 1) * 9;
				const y = 820 - ((f * sp + rnd(i, 2) * 900) % 900);
				const s = 110 + rnd(i, 3) * 200;
				const hot = rnd(i, 4);
				return <div key={i} style={{...abs(rnd(i, 5) * 1100 - 40, y, s, s * 1.7), borderRadius: '50%', background: hot > 0.6 ? 'rgba(255,225,120,.85)' : hot > 0.25 ? 'rgba(255,120,20,.8)' : 'rgba(60,8,0,.75)', opacity: Math.min(1, y / 300 + 0.25)}} />;
			})}
		</div>
		<div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 110%, rgba(255,230,150,.55), transparent 60%)'}} />
	</div>
);
export const S13: React.FC = () => {
	const f = useCurrentFrame();
	const q = 'Họ có thể bắt kịp tính năng';
	const shown = typed(q, f, 2, 26);
	const zo = P(f, 40, 60, IN_OUT_80);
	const push = P(f, 78, 100, IN_OUT);
	const col = P(f, 99, 110, IN3);
	const cx = Math.min(430, Math.max(0, shown.length * 31 - 200));
	const cap = f < 66 ? 'NHƯNG SẼ KHÔNG' : 'BAO GIỜ BẮT KỊP';
	const capAt = f < 66 ? 52 : 66;
	const gl = Math.max(0, 1 - (f - 80) / 7);
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<AbsoluteFill style={{transform: `scaleY(${Math.max(0.003, 1 - col)})`, filter: `brightness(${1 + col * 3})`}}>
				<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #0a3038, #041318 80%)'}} />
				<Cam s={mix(2.05, 1.0, zo) + 0.2 * push} x={mix(cx - 250, 0, zo)} y={mix(-205, 70, zo) + 20 * push} rz={-1.5 * push}>
					<div style={{...abs(96, 596), fontFamily: FONT, fontSize: 44, color: 'rgba(255,255,255,.7)'}}>×</div>
					<div style={{...abs(90, 690, 70, 70), borderRadius: '50%', border: `4px solid ${MINT}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 34, color: MINT}}>e</div>
					<div style={{...abs(186, 686), fontFamily: FONT, fontWeight: 500, fontSize: 56, color: '#9fd8d0', whiteSpace: 'nowrap', lineHeight: '78px'}}>
						{shown}
						{f < 60 && <Caret color="#fff" h={56} />}
					</div>
					<div style={{...abs(60, 820, 960, 640), borderRadius: 10, overflow: 'hidden', boxShadow: '0 40px 80px rgba(0,0,0,.6)'}}>
						<Fire f={f} />
						{f >= 52 && (
							<div style={{...abs(0, 500, 960), textAlign: 'center', fontFamily: ANTON, fontSize: 92, color: '#fff', letterSpacing: '0.03em', textShadow: '0 4px 20px rgba(80,10,0,.8)', transform: `scale(${1.25 - 0.25 * P(f, capAt, capAt + 8)})`}}>{cap}</div>
						)}
						{f >= 80 &&
							[0, 1, 2].map((i) => (
								<div key={i} style={{...abs(0, 110 + i * 126, 960, 127), overflow: 'hidden', transform: `translateX(${[1, -1, 0.6][i] * gl * 70}px)`}}>
									<div style={{...abs(0, -i * 126, 960), textAlign: 'center', fontFamily: ANTON, fontSize: 330, lineHeight: '380px', color: '#3fd4ff', letterSpacing: '0.04em', textShadow: '0 0 40px rgba(60,200,255,.6)', transform: `scale(${1 + 0.4 * (1 - P(f, 80, 90))})`}}>LỬA</div>
								</div>
							))}
					</div>
					<div style={{...abs(60, 1490, 960), fontFamily: MONO, fontSize: 24, color: 'rgba(255,255,255,.35)', opacity: zo}}>[ họ có thể bắt kịp tính năng ]</div>
				</Cam>
			</AbsoluteFill>
			<div style={{...abs(0, 957, W, 6), background: 'linear-gradient(90deg, transparent, #fff 40%, #fff 60%, transparent)', boxShadow: '0 0 40px 10px rgba(180,255,240,.8)', opacity: col}} />
		</AbsoluteFill>
	);
};
export {LAND, c01, Vig, H};
