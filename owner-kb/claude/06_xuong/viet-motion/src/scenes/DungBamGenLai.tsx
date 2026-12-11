import React, {useLayoutEffect, useMemo} from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useLoader, useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {ENTER, EXIT, GLIDE, LAND, STAMP, WRITE} from '../motion/easing';
import {cycle, progress, run, span} from '../motion/motion';
import {CANVAS, MONO, SANS} from '../motion/theme';
import {applyCam, cocBlur, keyedCamera, projector, type CamKey, type CamState, type V3} from '../motion/camera3d';
import {TAU, arrowGeometry, blobTexture, cardGeometry, coverTexture, pillGeometry, tone3, useXGeometry} from '../motion/three-kit';

// "ĐỪNG BẤM GEN LẠI" — AI Media Mastery (MagentX), 9:16, 40s. Toàn MG + voice-over (VO làm trong CapCut).
// Ý chính: MỘT chuyến bay camera liền mạch qua 6 "trạm"; không có cú cắt — chuyển động cuối cảnh trước = chuyển động đầu cảnh sau.
// Ngôn ngữ hình: Camera3D v2 (ref 020) — camera "thở", tách lớp DOF, vệt bóng mềm, chữ X MagentX trôi, grain; màu MagentX + poline.
// Chữ: chỉ các dòng "Chữ:" của kịch bản; chữ DOM gắn vào toạ độ 3D (chiếu bằng projector) → có phối cảnh mà vẫn sắc nét.
// Footage: placeholder ảnh (nhãn tên file để thay); ảnh anh Hiếu ở trạm CTA.

const W = CANVAS.width;
const H = CANVAS.height;
const FPS = CANVAS.fps;
export const DBGL_FRAMES = 40 * FPS;
const BG = '#022A32';
const MINT = '#00F7A9';
const SOFT = '0 0 1.5px rgba(255,255,255,0.55), 0 0 22px rgba(255,255,255,0.14)';
const SOFT_MINT = '0 0 1.5px rgba(0,247,169,0.8), 0 0 26px rgba(0,247,169,0.45)';
const wave = (f: number, sec: number, ph = 0) => Math.sin((TAU * f) / (sec * FPS) + ph);
const sec = (s: number) => Math.round(s * FPS);

/* ── camera: 21 khoá, 6 trạm ───────────────────────────────────────────── */
const KEYS: CamKey[] = [
	// HOOK (0–3s): nút Generate, đẩy vào, ngóc lên theo cú giật của con trỏ
	{f: 0, pos: [0.6, -0.3, 9.2], look: [0, 0.25, 0], fov: 30},
	{f: 60, pos: [0.2, -0.05, 7.7], look: [0, 0.2, 0], fov: 30},
	{f: 86, pos: [-0.15, 1.4, 7.6], look: [-0.4, 2.8, -2], fov: 32},
	// BODY1 (3–8s): lên tới lưới 4 take, trôi vòng chậm
	{f: 122, pos: [0, 10.4, 3.6], look: [0, 13.9, -12], fov: 32},
	{f: 200, pos: [0.8, 14.6, 0.6], look: [0, 14.4, -12], fov: 30},
	{f: 240, pos: [0.15, 14.5, -4.5], look: [0, 14.4, -12], fov: 30},
	// OPEN LOOP 1 (8–10s): xuyên qua khe lưới → bóng tối → chữ tiến tới → bay xuyên qua chữ
	{f: 276, pos: [0, 14.3, -22], look: [0, 14.2, -40], fov: 32},
	{f: 300, pos: [0, 14.2, -33], look: [0, 14.2, -40], fov: 32},
	// BODY2 (10–23s): trạm prompt → split trước/sau → đẩy vào bản đúng full màn
	{f: 335, pos: [0, 14.4, -49.5], look: [0, 14.3, -60], fov: 30},
	{f: 430, pos: [0.15, 14.5, -50.3], look: [0, 14.4, -60], fov: 30},
	{f: 520, pos: [-0.1, 14.3, -50.8], look: [0, 14.3, -60], fov: 30},
	{f: 565, pos: [0, 14.2, -62.5], look: [0, 13.6, -75], fov: 32},
	{f: 615, pos: [0, 13.3, -65.5], look: [0, 12.6, -75], fov: 30},
	{f: 650, pos: [0, 12.05, -71.6], look: [0, 12.0, -75], fov: 30},
	{f: 690, pos: [0, 12.0, -71.9], look: [0, 12.0, -75], fov: 30},
	// OPEN LOOP 2 (23–27s): lùi ra lộ chip lỗi, vòng quanh
	{f: 760, pos: [1.1, 13.1, -64.5], look: [0, 13.0, -75], fov: 32},
	{f: 812, pos: [3.3, 13.5, -66.2], look: [0, 13.0, -75], fov: 32},
	// CTA (27–40s): đà vòng → nâng lên trạm anh Hiếu → hạ xuống logo + nút
	{f: 872, pos: [1.8, 25.5, -81], look: [0, 27.3, -95], fov: 30},
	{f: 1010, pos: [0.3, 27.3, -84], look: [0, 27.1, -95], fov: 30},
	{f: 1100, pos: [0, 24.6, -83.3], look: [0, 24.5, -95], fov: 30},
	{f: 1200, pos: [0, 24.55, -84.1], look: [0, 24.5, -95], fov: 29},
];
const camAt = keyedCamera(KEYS, FPS, 0.75);
const proj = projector(W, H);

const CameraRig: React.FC = () => {
	const f = useCurrentFrame();
	const {camera} = useThree();
	useLayoutEffect(() => applyCam(camera as THREE.PerspectiveCamera, camAt(f)), [f, camera]);
	return null;
};

/* ── nhịp (frame) ──────────────────────────────────────────────────────── */
const T = {
	click: 40,
	embers: 44,
	hookText: 46,
	jerk: [70, 84],
	takesIn: 90,
	promptIn: 165,
	part: [238, 282],
	culprit: 248,
	khong: [305, 330],
	morph: [362, 388],
	crying: 372,
	strike: [440, 452],
	newType: [452, 486],
	hi: [492, 503, 514],
	dExit: [522, 542],
	before: 528,
	after: 542,
	beforeOut: [612, 632],
	moreText: 728,
	chips: [746, 759, 772],
	hieu: 840,
	name: 880,
	line1: 890,
	line2: 985,
	linesOut: 1045,
	logo: 1062,
	aimm: 1078,
	btn: 1090,
	cursor2: [1108, 1150],
	press: 1160,
};

/* ── ảnh / thẻ ─────────────────────────────────────────────────────────── */
const PH = 'footage/mot-chu/placeholder-mat.png';
const PH_ASPECT = 869 / 1536;
const HIEU = 'footage/dung-bam-gen-lai/hieu.png';
const HIEU_ASPECT = 1440 / 2560;

type Look = {zoom: number; fx: number; fy: number; flip?: boolean};
const L_TAKE: Look[] = [
	{zoom: 1.1, fx: 0.5, fy: 0.62},
	{zoom: 1.35, fx: 0.42, fy: 0.64, flip: true},
	{zoom: 1.6, fx: 0.56, fy: 0.66},
	{zoom: 1.25, fx: 0.5, fy: 0.58, flip: true},
];
const L_DUNG: Look = {zoom: 2.0, fx: 0.46, fy: 0.66};

const Card: React.FC<{
	url: string;
	aspect: number;
	w: number;
	h: number;
	look: Look;
	pos: V3;
	rot?: V3;
	scale?: number;
	opacity?: number;
	rim?: number;
	dim?: number;
}> = ({url, aspect, w, h, look, pos, rot = [0, 0, 0], scale = 1, opacity = 1, rim = 0.5, dim = 1}) => {
	const src = useLoader(THREE.TextureLoader, staticFile(url));
	const tex = useMemo(() => coverTexture(src, aspect, w / h, look.zoom, look.fx, look.fy, look.flip), [src, aspect, w, h, look]);
	const geo = useMemo(() => cardGeometry(w, h, Math.min(w, h) * 0.08), [w, h]);
	const rimGeo = useMemo(() => cardGeometry(w + 0.1, h + 0.1, Math.min(w, h) * 0.08 + 0.05), [w, h]);
	if (opacity <= 0.001) return null;
	return (
		<group position={pos} rotation={rot} scale={scale}>
			<mesh geometry={rimGeo} position={[0, 0, -0.015]}>
				<meshBasicMaterial color={MINT} transparent opacity={rim * opacity} toneMapped={false} />
			</mesh>
			<mesh geometry={geo}>
				<meshStandardMaterial map={tex} roughness={0.5} transparent opacity={opacity} color={new THREE.Color(dim, dim, dim)} />
			</mesh>
		</group>
	);
};

const Pill: React.FC<{w: number; h: number; pos: V3; rot?: V3; scale?: number; glow?: number; opacity?: number}> = ({
	w,
	h,
	pos,
	rot = [0, 0, 0],
	scale = 1,
	glow = 0,
	opacity = 1,
}) => {
	const geo = useMemo(() => pillGeometry(w, h), [w, h]);
	const rim = useMemo(() => pillGeometry(w + 0.08, h + 0.08, 0.05), [w, h]);
	if (opacity <= 0.001) return null;
	return (
		<group position={pos} rotation={rot} scale={scale}>
			<mesh geometry={rim} position={[0, 0, -0.1]}>
				<meshBasicMaterial color={MINT} transparent opacity={(0.55 + 0.45 * glow) * opacity} toneMapped={false} />
			</mesh>
			<mesh geometry={geo}>
				<meshPhysicalMaterial
					color={tone3(0.12)}
					emissive={new THREE.Color(MINT)}
					emissiveIntensity={0.08 + 0.9 * glow}
					roughness={0.25}
					clearcoat={1}
					transparent
					opacity={opacity}
				/>
			</mesh>
		</group>
	);
};

const Cursor: React.FC<{pos: V3; rot?: number; scale?: number; opacity?: number}> = ({pos, rot = 0, scale = 1, opacity = 1}) => {
	const geo = useMemo(() => arrowGeometry(), []);
	if (opacity <= 0.001) return null;
	return (
		<mesh geometry={geo} position={pos} rotation={[0, 0, rot]} scale={0.42 * scale}>
			<meshPhysicalMaterial color="#F4FFFB" emissive="#FFFFFF" emissiveIntensity={0.25} roughness={0.3} clearcoat={1} transparent opacity={opacity} />
		</mesh>
	);
};

type XS = {p: V3; s: number; t: number; spin: number; ph: number; mint?: boolean};
const FloatX: React.FC<{x: XS}> = ({x}) => {
	const f = useCurrentFrame();
	const [a, b] = useXGeometry();
	const col = x.mint ? new THREE.Color(MINT) : tone3(x.t);
	return (
		<group
			position={[x.p[0] + 0.25 * wave(f, x.spin * 0.6, x.ph), x.p[1] + 0.3 * wave(f, x.spin * 0.8, x.ph + 2), x.p[2]]}
			rotation={[0.35 * wave(f, x.spin * 0.7, x.ph), 0.45 * wave(f, x.spin * 0.9, x.ph + 1), x.ph + (TAU * f) / (x.spin * FPS * 2.4)]}
			scale={x.s}
		>
			{[a, b].map((g, i) => (
				<mesh key={i} geometry={g}>
					<meshPhysicalMaterial color={col} roughness={0.32} clearcoat={0.7} emissive={col} emissiveIntensity={x.mint ? 0.35 : 0.12} />
				</mesh>
			))}
		</group>
	);
};

const BACK_X: XS[] = [
	{p: [2.6, 1.6, -3], s: 0.7, t: 0.8, spin: 17, ph: 0.3},
	{p: [-2.8, -1.9, -5], s: 0.9, t: 0.65, spin: 19, ph: 1.2},
	// dọc đường ngóc lên (hook → lưới): vật lướt qua để cú chuyển có parallax, không có khung trống
	{p: [-2.0, 6.2, -3.5], s: 0.75, t: 0.8, spin: 19, ph: 0.7},
	{p: [2.1, 8.6, -5.5], s: 0.85, t: 0.65, spin: 23, ph: 2.4},
	{p: [-1.6, 10.8, -7.5], s: 0.6, t: 0.9, spin: 17, ph: 1.5},
	{p: [-3.2, 16.8, -17], s: 0.9, t: 0.7, spin: 23, ph: 2.1},
	{p: [3.0, 11.2, -18], s: 0.8, t: 0.85, spin: 13, ph: 0.8},
	{p: [2.5, 17.6, -20], s: 0.6, t: 0.6, spin: 29, ph: 3.0},
	{p: [-2.2, 15.6, -38], s: 0.7, t: 0.75, spin: 17, ph: 1.7},
	{p: [2.4, 12.6, -42], s: 0.8, t: 0.9, spin: 19, ph: 2.6},
	{p: [2.6, 16.4, -64], s: 0.75, t: 0.7, spin: 23, ph: 0.5},
	{p: [-2.8, 11.5, -66], s: 0.85, t: 0.8, spin: 13, ph: 1.9},
	{p: [-3.0, 15.8, -79], s: 0.8, t: 0.65, spin: 17, ph: 2.8},
	{p: [3.1, 10.6, -80], s: 0.9, t: 0.85, spin: 19, ph: 0.1},
	{p: [-3.0, 29.5, -99], s: 0.85, t: 0.7, spin: 23, ph: 1.4},
	{p: [2.9, 23.0, -100], s: 0.8, t: 0.9, spin: 13, ph: 2.2},
	{p: [2.4, 28.8, -101], s: 0.6, t: 0.6, spin: 29, ph: 3.3},
];
const FRONT_X: XS[] = [
	{p: [-1.1, -1.15, 3.6], s: 0.55, t: 0.95, spin: 13, ph: 0.2, mint: true},
	{p: [1.25, 5.6, 3.0], s: 0.5, t: 0.95, spin: 13, ph: 2.9, mint: true},
	{p: [1.9, 12.0, -1.5], s: 0.6, t: 0.9, spin: 17, ph: 1.1},
	{p: [-1.25, 12.2, -54], s: 0.45, t: 0.95, spin: 19, ph: 2.3, mint: true},
	{p: [1.2, 10.9, -67], s: 0.5, t: 0.85, spin: 23, ph: 0.6},
	{p: [-1.2, 23.4, -88.5], s: 0.55, t: 0.95, spin: 17, ph: 1.8, mint: true},
];

/* ── nền: vách + vệt bóng hữu cơ trôi chậm ─────────────────────────────── */
const PANELS: {p: V3; seed: number}[] = [
	{p: [0, 0, -9], seed: 0.4},
	{p: [0, 14, -24], seed: 1.3},
	{p: [0, 14, -70], seed: 2.2},
	{p: [0, 13, -86], seed: 3.1},
	{p: [0, 26, -106], seed: 4.0},
];
const Backdrops: React.FC = () => {
	const f = useCurrentFrame();
	const blobs = useMemo(() => [0.4, 2.1, 3.7, 5.2].map((s) => blobTexture(s)), []);
	return (
		<>
			{PANELS.map((pn, i) => (
				<group key={i} position={pn.p}>
					<mesh>
						<planeGeometry args={[46, 46]} />
						<meshStandardMaterial color={tone3(0.17)} roughness={1} />
					</mesh>
					{[0, 1, 2].map((k) => (
						<mesh
							key={k}
							position={[
								(k - 1) * 4.2 + 1.3 * wave(f, 17 + k * 2, pn.seed + k),
								(k % 2 ? 2.6 : -2.2) + 1.0 * wave(f, 13 + k * 4, pn.seed),
								0.05 + k * 0.01,
							]}
							rotation={[0, 0, 0.4 * wave(f, 29, pn.seed + k)]}
						>
							<planeGeometry args={[8.5, 6.5]} />
							<meshBasicMaterial color="#001519" alphaMap={blobs[(i + k) % 4]} transparent opacity={0.5} depthWrite={false} />
						</mesh>
					))}
				</group>
			))}
		</>
	);
};

const Lights: React.FC = () => {
	const f = useCurrentFrame();
	const c = camAt(f);
	return (
		<>
			<ambientLight intensity={0.55} color={tone3(0.55)} />
			<directionalLight position={[-6, 10, 8]} intensity={2.0} color="#E6FFF6" />
			<pointLight position={[c.look.x - 4, c.look.y + 4, c.look.z + 3]} intensity={40} distance={20} color={MINT} />
			<pointLight position={[c.look.x + 5, c.look.y - 5, c.look.z + 2]} intensity={16} distance={18} color={tone3(0.7)} />
		</>
	);
};

const LayerScene: React.FC<{back?: boolean; children: React.ReactNode}> = ({back, children}) => {
	const {scene} = useThree();
	useLayoutEffect(() => {
		scene.background = back ? new THREE.Color(BG) : null;
		scene.fog = new THREE.Fog(BG, 10, 42);
	}, [scene, back]);
	return (
		<>
			<CameraRig />
			<Lights />
			{children}
		</>
	);
};
const Layer: React.FC<{blur: number; back?: boolean; children: React.ReactNode}> = ({blur, back, children}) => (
	<AbsoluteFill style={{filter: blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : undefined}}>
		<ThreeCanvas width={W} height={H} flat gl={{alpha: true, antialias: true, preserveDrawingBuffer: true}} camera={{fov: 30, position: [0.6, -0.3, 7.2]}}>
			<LayerScene back={back}>{children}</LayerScene>
		</ThreeCanvas>
	</AbsoluteFill>
);

/* ── nội dung từng trạm (lớp nét) ──────────────────────────────────────── */
const Embers: React.FC = () => {
	const f = useCurrentFrame();
	const geo = useMemo(() => new THREE.SphereGeometry(1, 10, 10), []);
	if (f < T.embers || f > T.embers + 110) return null;
	return (
		<>
			{Array.from({length: 46}, (_, i) => {
				const start = T.embers + Math.floor(span(i, 1, 0, 26));
				const age = f - start;
				if (age < 0) return null;
				const life = span(i, 2, 40, 70);
				if (age > life) return null;
				const k = age / life;
				const x = span(i, 3, -1.2, 1.2) + 0.18 * Math.sin(age * 0.18 + i);
				const y = 0.35 + span(i, 4, 0.035, 0.07) * age;
				const z = span(i, 5, -0.1, 0.5);
				const r = span(i, 6, 0.02, 0.055) * (1 - 0.6 * k);
				return (
					<mesh key={i} geometry={geo} position={[x, y, z]} scale={r}>
						<meshBasicMaterial color={span(i, 7, 0, 1) < 0.7 ? MINT : '#EFFFF9'} transparent opacity={(1 - k) * progress(age, 0, 4, ENTER)} toneMapped={false} />
					</mesh>
				);
			})}
		</>
	);
};

const cursor1 = (f: number): {pos: V3; rot: number; scale: number; opacity: number} => {
	const a = progress(f, 0, T.click, GLIDE);
	const press = f >= T.click && f < T.click + 8 ? 1 - 0.12 * Math.sin(((f - T.click) / 8) * Math.PI) : 1;
	const j = progress(f, T.jerk[0], T.jerk[1] - T.jerk[0], EXIT);
	return {
		pos: [1.5 - 1.1 * a - 2.4 * j, -1.45 + 1.33 * a + 3.6 * j, 0.45 + 0.6 * j],
		rot: 0.25 - 0.9 * j,
		scale: press,
		opacity: 1 - progress(f, T.jerk[1] - 4, 6, ENTER),
	};
};
const cursor2 = (f: number): {pos: V3; rot: number; scale: number; opacity: number} => {
	const a = progress(f, T.cursor2[0], T.cursor2[1] - T.cursor2[0], GLIDE);
	const press = f >= T.press && f < T.press + 8 ? 1 - 0.1 * Math.sin(((f - T.press) / 8) * Math.PI) : 1;
	return {pos: [2.2 - 1.3 * a, 22.6 + 1.3 * a, -94.3], rot: 0.25, scale: press, opacity: progress(f, T.cursor2[0], 8, ENTER)};
};

const Content: React.FC = () => {
	const f = useCurrentFrame();
	// HOOK
	const flash = f >= T.click ? Math.exp(-(f - T.click) / 10) : 0;
	const c1 = cursor1(f);
	// BODY1: lưới 4 take
	const part = progress(f, T.part[0], T.part[1] - T.part[0], GLIDE);
	const takes = [0, 1, 2, 3].map((i) => {
		const cx = i % 2 ? 0.9 : -0.9;
		const cy = i < 2 ? 16.07 : 13.73;
		const rise = progress(f, T.takesIn + i * 4, 22, LAND);
		return {
			pos: [cx + Math.sign(cx) * 2.4 * part, cy - 1.4 * (1 - rise) + Math.sign(cy - 14.9) * 1.8 * part, -12 + 2.5 * part] as V3,
			rot: [0, Math.sign(cx) * 0.5 * part, Math.sign(cx) * 0.12 * part] as V3,
			op: rise * (1 - progress(f, T.part[1] - 10, 10, ENTER)),
			push: 1 + 0.04 * progress(f, T.takesIn, 140, LAND),
		};
	});
	const promptIn = progress(f, T.promptIn, 14, LAND);
	// BODY2
	const cryIn = progress(f, T.crying, 16, LAND);
	const dOut = progress(f, T.dExit[0], T.dExit[1] - T.dExit[0], GLIDE);
	const bIn = progress(f, T.before, 16, LAND);
	const aIn = progress(f, T.after, 16, LAND);
	const bOut = progress(f, T.beforeOut[0], T.beforeOut[1] - T.beforeOut[0], GLIDE);
	// OPEN LOOP 2: chip lỗi quay quanh
	const orbit = (i: number) => (TAU * (f - T.chips[0])) / (FPS * 31) + i * 2.1;
	const chipPos: V3[] = [
		[-0.45 + 0.12 * Math.cos(orbit(0)), 13.75 + 0.1 * Math.sin(orbit(0)), -73.4],
		[0.66 + 0.12 * Math.cos(orbit(1)), 13.2 + 0.1 * Math.sin(orbit(1)), -74.1],
		[-0.4 + 0.12 * Math.cos(orbit(2)), 11.7 + 0.1 * Math.sin(orbit(2)), -73.2],
	];
	// CTA
	const hieuIn = progress(f, T.hieu, 24, LAND);
	const logoIn = progress(f, T.logo, 18, LAND);
	const btnIn = progress(f, T.btn, 16, LAND);
	const c2 = cursor2(f);
	const pressGlow = f >= T.press ? Math.exp(-(f - T.press) / 14) : 0;
	return (
		<>
			{/* HOOK */}
			{f < 140 && (
				<>
					<Pill w={1.75} h={0.56} pos={[0, 0, 0]} glow={flash} scale={f >= T.click && f < T.click + 6 ? 0.97 : 1} />
					<Embers />
					<Cursor {...c1} />
				</>
			)}
			{/* BODY1 */}
			{f >= T.takesIn - 2 && f < T.part[1] + 4 && (
				<>
					{takes.map((t, i) => (
						<Card key={i} url={PH} aspect={PH_ASPECT} w={1.6} h={2.13} look={L_TAKE[i]} pos={t.pos} rot={t.rot} opacity={t.op} scale={t.push} />
					))}
					<Pill w={3.4} h={0.62} pos={[0, 14.4 - 1.2 * part, -10.8]} opacity={promptIn * (1 - part)} />
				</>
			)}
			{/* BODY2: thẻ đang khóc + 2 dòng prompt (chữ là DOM) */}
			{f >= T.crying - 2 && f < T.dExit[1] + 2 && (
				<Card
					url={PH}
					aspect={PH_ASPECT}
					w={1.7}
					h={2.27}
					look={L_TAKE[3]}
					pos={[0, 15.65 + 2.2 * dOut, -60 + 1.5 * dOut]}
					scale={0.92 + 0.08 * cryIn}
					opacity={cryIn * (1 - dOut)}
				/>
			)}
			{/* split trước / sau */}
			{f >= T.before - 2 && f < 700 && (
				<Card
					url={PH}
					aspect={PH_ASPECT}
					w={3.0}
					h={2.4}
					look={L_TAKE[1]}
					pos={[-0.6 * (1 - bIn), 14.85 + 2.0 * bOut, -75]}
					opacity={bIn * (1 - bOut)}
					dim={0.85}
				/>
			)}
			{f >= T.after - 2 && f < 860 && (
				<Card url={PH} aspect={PH_ASPECT} w={3.0} h={2.4} look={L_DUNG} pos={[0.6 * (1 - aIn), 12.1, -75]} opacity={aIn * (1 - progress(f, 830, 20, ENTER))} rim={0.7} />
			)}
			{/* chip lỗi */}
			{f >= T.chips[0] - 2 &&
				f < 870 &&
				chipPos.map((p, i) => (
					<Pill
						key={i}
						w={1.25}
						h={0.38}
						pos={p}
						rot={[0, -0.25 + 0.15 * wave(f, 11, i), 0.04 * wave(f, 7, i)]}
						opacity={progress(f, T.chips[i], 14, LAND) * (1 - progress(f, 845, 20, ENTER))}
						scale={0.9 + 0.1 * progress(f, T.chips[i], 14, LAND)}
					/>
				))}
			{/* CTA */}
			{f >= T.hieu - 2 && (
				<>
					<Card url={HIEU} aspect={HIEU_ASPECT} w={2.4} h={3.2} look={{zoom: 1.25, fx: 0.52, fy: 0.55}} pos={[0, 28.5, -95]} scale={0.94 + 0.06 * hieuIn} opacity={hieuIn} rim={0.6} />
					<LogoPlane opacity={logoIn} />
					<Pill w={2.6} h={0.72} pos={[0, 24.0, -94.8]} opacity={btnIn} scale={(0.92 + 0.08 * btnIn) * (f >= T.press && f < T.press + 6 ? 0.97 : 1)} glow={pressGlow} />
					{f >= T.cursor2[0] && <Cursor {...c2} />}
				</>
			)}
		</>
	);
};

const LogoPlane: React.FC<{opacity: number}> = ({opacity}) => {
	const tex = useLoader(THREE.TextureLoader, staticFile('brand/magentx-logo.png'));
	useMemo(() => {
		tex.colorSpace = THREE.SRGBColorSpace;
	}, [tex]);
	if (opacity <= 0.001) return null;
	return (
		<mesh position={[0, 25.35, -95]} scale={0.94 + 0.06 * opacity}>
			<planeGeometry args={[2.4, (2.4 * 350) / 1450]} />
			<meshBasicMaterial map={tex} transparent opacity={opacity} toneMapped={false} />
		</mesh>
	);
};

/* ── chữ DOM gắn vào không gian 3D ─────────────────────────────────────── */
type TxtProps = {
	s: CamState;
	pos: V3;
	px: number; // cỡ chữ (px) ở độ sâu refDepth
	refDepth: number;
	text: React.ReactNode;
	opacity: number;
	blur?: number;
	rise?: number;
	font?: 'sans' | 'mono';
	weight?: number;
	color?: string;
	glow?: string;
	tracking?: string;
	align?: 'center' | 'left';
};
const WorldText: React.FC<TxtProps> = ({s, pos, px, refDepth, text, opacity, blur = 0, rise = 0, font = 'sans', weight = 700, color = '#FFFFFF', glow = SOFT, tracking = '-0.02em', align = 'center'}) => {
	const p = proj(s, pos);
	if (!p.visible || opacity <= 0.001) return null;
	const k = refDepth / p.depth;
	const near = progress(p.depth, 0.6, 2.2, ENTER); // tan khi camera bay xuyên qua
	return (
		<div
			style={{
				position: 'absolute',
				left: p.x,
				top: p.y + rise,
				transform: `translate(${align === 'center' ? '-50%' : '0'}, -50%)`,
				fontFamily: font === 'mono' ? MONO : SANS,
				fontWeight: weight,
				fontSize: px * k,
				letterSpacing: tracking,
				lineHeight: 1.12,
				whiteSpace: 'pre',
				color,
				textShadow: glow,
				opacity: opacity * near,
				filter: blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : undefined,
			}}
		>
			{text}
		</div>
	);
};

// vào kiểu "chữ chốt": mờ → nét + nhích lên; "chữ phụ": chỉ mờ dần + nhích (không blur — chống slop)
const hero = (f: number, at: number) => ({o: progress(f, at, 10, ENTER), blur: run(f, at, 16, LAND, 10, 0), rise: run(f, at, 16, LAND, 14, 0)});
const plain = (f: number, at: number) => ({o: progress(f, at, 8, ENTER), blur: 0, rise: run(f, at, 10, LAND, 8, 0)});

const typed = (f: number, text: string, from: number, to: number) => text.slice(0, Math.round(progress(f, from, Math.max(1, to - from), WRITE) * text.length));

const Texts: React.FC = () => {
	const f = useCurrentFrame();
	const s = camAt(f);
	const out = (a: number, d = 8) => 1 - progress(f, a, d, EXIT);
	const lab = (txt: string, pos: V3, ref: number, op: number, color = 'rgba(255,255,255,0.6)') => (
		<WorldText s={s} pos={pos} px={17} refDepth={ref} text={txt} opacity={op} font="mono" weight={500} color={color} glow="none" tracking="0.06em" align="left" />
	);
	// HOOK
	const h1 = hero(f, T.hookText);
	const h2 = hero(f, T.hookText + 7);
	// BODY1
	const tk = progress(f, T.takesIn + 10, 10, ENTER) * (1 - progress(f, T.part[0], 10, ENTER));
	const pr = plain(f, T.promptIn + 4);
	// OPEN LOOP 1
	const c1 = hero(f, T.culprit);
	const c2 = hero(f, T.culprit + 8);
	// BODY2
	const khongTxt = typed(f, 'không', T.khong[0], T.khong[1]);
	const m = progress(f, T.morph[0], T.morph[1] - T.morph[0], GLIDE);
	const MPX = 52; // cỡ chữ mono dòng prompt (px ở độ sâu 9.5)
	// khối prompt căn trái như code: mép trái chung tại x = -0.95 (dòng dài nhất 23 ký tự ≈ 1.9 đơn vị)
	const line1Pos: V3 = [-0.95, 14.2, -60];
	const line2Pos: V3 = [-0.95, 13.68, -60];
	const line3Pos: V3 = [-0.95, 13.3, -60];
	const pLine = proj(s, line1Pos);
	const notX = pLine.x + 1.5 * 0.6 * MPX * (9.5 / pLine.depth); // tâm chữ "not"
	const strikeP = progress(f, T.strike[0], T.strike[1] - T.strike[0], WRITE);
	const oldOp = run(f, T.strike[1], 8, ENTER, 1, 0.35);
	const newTxt = typed(f, 'eyes wet, jaw clenched, holding it in', T.newType[0], T.newType[1]);
	const hiOn = (i: number) => f >= T.hi[i];
	// 2 dòng: "eyes wet, jaw clenched," / "holding it in" — mỗi cụm sáng mint theo lời (mắt đỏ, hàm siết, nuốt nước mắt)
	const rowA = [
		{t: 'eyes wet', on: hiOn(0), at: 0},
		{t: ', ', on: false, at: 8},
		{t: 'jaw clenched', on: hiOn(1), at: 10},
		{t: ',', on: false, at: 22},
	];
	const rowB = [{t: 'holding it in', on: hiOn(2), at: 24}];
	const renderRow = (row: {t: string; on: boolean; at: number}[], caret: boolean) => (
		<>
			{row.map((sg, i) => (
				<span key={i} style={{color: sg.on ? MINT : '#FFFFFF', textShadow: sg.on ? SOFT_MINT : 'none'}}>
					{newTxt.slice(sg.at, sg.at + sg.t.length)}
				</span>
			))}
			{caret && f < T.dExit[0] && cycle(f, T.newType[1], 16) < 0.5 && <span style={{color: MINT}}>|</span>}
		</>
	);
	const dVis = out(T.dExit[0], 12);
	// split
	const bl = plain(f, T.before + 8);
	const al = plain(f, T.after + 8);
	// OPEN LOOP 2
	const mo1 = hero(f, T.moreText);
	const mo2 = hero(f, T.moreText + 8);
	const chipTxt = ['ÁNH SÁNG', 'GÓC MÁY', 'MẶT TRÔI'];
	const orbit = (i: number) => (TAU * (f - T.chips[0])) / (FPS * 31) + i * 2.1;
	const chipPos: V3[] = [
		[-0.45 + 0.12 * Math.cos(orbit(0)), 13.75 + 0.1 * Math.sin(orbit(0)), -73.2],
		[0.66 + 0.12 * Math.cos(orbit(1)), 13.2 + 0.1 * Math.sin(orbit(1)), -73.9],
		[-0.4 + 0.12 * Math.cos(orbit(2)), 11.7 + 0.1 * Math.sin(orbit(2)), -73.0],
	];
	// CTA
	const nm = plain(f, T.name);
	const l1a = hero(f, T.line1);
	const l1b = plain(f, T.line1 + 8);
	const l2a = plain(f, T.line2);
	const l2b = hero(f, T.line2 + 8);
	const am = plain(f, T.aimm);
	const bt = plain(f, T.btn + 6);
	return (
		<AbsoluteFill>
			{/* HOOK */}
			{f < 130 && (
				<>
					<WorldText s={s} pos={[0, 0.02, 0.2]} px={36} refDepth={7.5} text="✦ Generate" opacity={progress(f, 2, 10, ENTER) * out(120)} weight={600} glow={SOFT} />
					<WorldText s={s} pos={[0, 1.42, 0]} px={74} refDepth={7.7} text="BẤM GEN LẠI =" opacity={h1.o * out(118)} blur={h1.blur} rise={h1.rise} weight={800} />
					<WorldText s={s} pos={[0, 0.96, 0]} px={118} refDepth={7.7} text="ĐỐT TIỀN" opacity={h2.o * out(118)} blur={h2.blur} rise={h2.rise} weight={900} color={MINT} glow={SOFT_MINT} />
				</>
			)}
			{/* BODY1 */}
			{f >= T.takesIn && f < T.part[1] && (
				<>
					{[0, 1, 2, 3].map((i) =>
						lab(`TAKE ${i + 1}`, [(i % 2 ? 0.9 : -0.9) - 0.68, (i < 2 ? 16.07 : 13.73) + 0.92, -11.9], 12.5, tk),
					)}
					<WorldText
						s={s}
						pos={[0, 14.4 - 1.2 * progress(f, T.part[0], T.part[1] - T.part[0], GLIDE), -10.6]}
						px={46}
						refDepth={11}
						font="mono"
						weight={500}
						text={
							<>
								<span style={{color: 'rgba(214,240,236,0.55)'}}>prompt › </span>
								<span style={{color: MINT}}>not crying</span>
							</>
						}
						opacity={pr.o * (1 - progress(f, T.part[0], 16, ENTER))}
						rise={pr.rise}
						glow="0 0 14px rgba(0,247,169,0.25)"
					/>
				</>
			)}
			{/* OPEN LOOP 1 */}
			{f >= T.culprit && f < 340 && (
				<>
					<WorldText s={s} pos={[0, 14.62, -40]} px={70} refDepth={7} text="THỦ PHẠM LÀ" opacity={c1.o} blur={c1.blur} rise={c1.rise} weight={800} />
					<WorldText s={s} pos={[0, 14.02, -40]} px={170} refDepth={7} text="1 CHỮ" opacity={c2.o} blur={c2.blur} rise={c2.rise} weight={900} color={MINT} glow={SOFT_MINT} />
				</>
			)}
			{/* BODY2a: "không" gõ to giữa khung → thu về đúng chỗ chữ "not" */}
			{f >= T.khong[0] && f < T.morph[1] + 2 && (
				<div
					style={{
						position: 'absolute',
						left: 540 + (notX - 540) * m,
						top: 900 + (pLine.y - 900) * m,
						transform: 'translate(-50%, -50%)',
						fontFamily: MONO,
						fontWeight: 600,
						fontSize: 210 + (MPX * (9.5 / pLine.depth) - 210) * m,
						color: '#FFFFFF',
						textShadow: SOFT,
						opacity: 1 - progress(f, T.morph[1] - 6, 6, ENTER),
						whiteSpace: 'pre',
					}}
				>
					{khongTxt}
					{f < T.khong[1] + 10 && cycle(f, T.khong[1], 16) < 0.5 && <span style={{color: MINT}}>|</span>}
				</div>
			)}
			{/* BODY2b–c: dòng prompt cũ (gạch) + dòng mới gõ ra, cụm sáng theo lời */}
			{f >= T.morph[1] - 8 && f < T.dExit[1] && (
				<div style={{opacity: dVis}}>
					<WorldText
						s={s}
						pos={line1Pos}
						px={MPX}
						refDepth={9.5}
						font="mono"
						weight={500}
						align="left"
						opacity={progress(f, T.morph[1] - 8, 8, ENTER) * oldOp}
						glow="none"
						text={
							<span style={{position: 'relative'}}>
								<span style={{color: MINT, textShadow: SOFT_MINT}}>not</span>
								<span style={{color: 'rgba(214,240,236,0.85)'}}> crying</span>
								<span
									style={{
										position: 'absolute',
										left: -6,
										top: '55%',
										height: 3,
										width: `calc((100% + 12px) * ${strikeP.toFixed(3)})`,
										background: MINT,
										boxShadow: `0 0 12px ${MINT}`,
										borderRadius: 2,
									}}
								/>
							</span>
						}
					/>
					{f >= T.newType[0] - 1 && (
						<>
							<WorldText s={s} pos={line2Pos} px={MPX} refDepth={9.5} font="mono" weight={500} opacity={1} glow="none" align="left" text={renderRow(rowA, newTxt.length < 24)} />
							{newTxt.length > 24 && (
								<WorldText s={s} pos={line3Pos} px={MPX} refDepth={9.5} font="mono" weight={500} opacity={1} glow="none" align="left" text={renderRow(rowB, true)} />
							)}
						</>
					)}
				</div>
			)}
			{f >= T.crying && f < T.dExit[1] && lab('TAKE 4 · take-4.mp4', [-0.78, 16.78, -59.9], 9.5, progress(f, T.crying + 6, 10, ENTER) * dVis)}
			{/* BODY2d: nhãn trước / sau */}
			{f >= T.before && f < 640 && lab('TRƯỚC · take-2.mp4', [-1.4, 15.95, -74.9], 12.5, bl.o * out(T.beforeOut[0], 10))}
			{f >= T.after && f < 640 && lab('SAU · dung.mp4', [-1.4, 13.2, -74.9], 12.5, al.o * out(616, 10), MINT)}
			{/* OPEN LOOP 2 */}
			{f >= T.moreText && f < 870 && (
				<>
					<WorldText s={s} pos={[0, 15.08, -74.6]} px={72} refDepth={10.5} text="CÒN NHIỀU" opacity={mo1.o * out(845, 12)} blur={mo1.blur} rise={mo1.rise} weight={800} />
					<WorldText s={s} pos={[0, 14.62, -74.6]} px={104} refDepth={10.5} text="LỖI KHÁC" opacity={mo2.o * out(845, 12)} blur={mo2.blur} rise={mo2.rise} weight={900} color={MINT} glow={SOFT_MINT} />
					{chipTxt.map((t, i) => (
						<WorldText key={t} s={s} pos={chipPos[i]} px={24} refDepth={10.5} text={t} opacity={plain(f, T.chips[i] + 4).o * out(845, 12)} weight={700} tracking="0.12em" />
					))}
				</>
			)}
			{/* CTA */}
			{f >= T.name && (
				<>
					<WorldText s={s} pos={[0, 26.62, -95]} px={28} refDepth={11} text="ANH HIẾU · AI MEDIA MASTERY" opacity={nm.o * out(T.linesOut, 12)} weight={700} color={MINT} glow="none" tracking="0.22em" />
					{f < T.line2 + 4 && (
						<>
							<WorldText s={s} pos={[0, 26.12, -95]} px={60} refDepth={11} text="Nhìn bản hỏng là biết" opacity={l1a.o * out(T.line2 - 6, 8)} blur={l1a.blur} rise={l1a.rise} weight={700} />
							<WorldText s={s} pos={[0, 25.7, -95]} px={60} refDepth={11} text="sửa chỗ nào." opacity={l1b.o * out(T.line2 - 6, 8)} rise={l1b.rise} weight={700} color={MINT} glow={SOFT_MINT} />
						</>
					)}
					{f >= T.line2 && (
						<>
							<WorldText s={s} pos={[0, 26.12, -95]} px={60} refDepth={11} text="Thử ít lần hơn." opacity={l2a.o * out(T.linesOut, 12)} rise={l2a.rise} weight={700} />
							<WorldText s={s} pos={[0, 25.7, -95]} px={60} refDepth={11} text="Tiết kiệm thật sự." opacity={l2b.o * out(T.linesOut, 12)} blur={l2b.blur} rise={l2b.rise} weight={700} color={MINT} glow={SOFT_MINT} />
						</>
					)}
					<WorldText s={s} pos={[0, 24.78, -95]} px={26} refDepth={11.7} text="AI MEDIA MASTERY" opacity={am.o} rise={am.rise} weight={700} tracking="0.34em" />
					<WorldText s={s} pos={[0, 24.0, -94.55]} px={40} refDepth={11.5} text="Nhắn tụi mình" opacity={bt.o} rise={bt.rise} weight={600} />
				</>
			)}
		</AbsoluteFill>
	);
};

/* ── lớp phủ ───────────────────────────────────────────────────────────── */
const Grain: React.FC<{f: number}> = ({f}) => (
	<svg width={W / 2} height={H / 2} style={{position: 'absolute', left: 0, top: 0, transform: 'scale(2)', transformOrigin: '0 0', opacity: 0.15, mixBlendMode: 'overlay'}}>
		<filter id="gdbgl">
			<feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves={2} seed={f % 997} stitchTiles="stitch" />
			<feColorMatrix type="saturate" values="0" />
		</filter>
		<rect width="100%" height="100%" filter="url(#gdbgl)" />
	</svg>
);

export const DungBamGenLai: React.FC = () => {
	const f = useCurrentFrame();
	const s = camAt(f);
	const dFocus = s.pos.distanceTo(s.look);
	// tiền cảnh: lấy vật gần camera nhất đang trước mặt để tính độ nhoè của lớp
	let frontBlur = 18;
	let best = Infinity;
	FRONT_X.forEach((x) => {
		const p = proj(s, x.p);
		if (p.visible && p.depth < best) {
			best = p.depth;
			frontBlur = cocBlur(p.depth, dFocus, 60, 24);
		}
	});
	const breathe = 0.5 + 0.5 * wave(f, 7);
	return (
		<AbsoluteFill style={{backgroundColor: BG}}>
			<Layer blur={6} back>
				<Backdrops />
				{BACK_X.map((x, i) => (
					<FloatX key={i} x={x} />
				))}
			</Layer>
			<Layer blur={0}>
				<Content />
			</Layer>
			<AbsoluteFill
				style={{
					background: `radial-gradient(ellipse 44% 30% at 50% 50%, rgba(0,247,169,${(0.05 + 0.035 * breathe).toFixed(3)}) 0%, rgba(0,247,169,0) 70%)`,
					mixBlendMode: 'screen',
				}}
			/>
			<Texts />
			<Layer blur={frontBlur}>
				{FRONT_X.map((x, i) => (
					<FloatX key={i} x={x} />
				))}
			</Layer>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 40% at 8% 4%, rgba(160,255,220,0.14) 0%, rgba(160,255,220,0) 70%)', mixBlendMode: 'screen'}} />
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 50% 48%, rgba(0,0,0,0) 55%, rgba(0,12,15,0.55) 100%)'}} />
			<Grain f={f} />
		</AbsoluteFill>
	);
};
