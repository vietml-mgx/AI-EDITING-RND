import React, {useLayoutEffect, useMemo} from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useLoader, useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {ENTER, IN_OUT, LAND} from '../motion/easing';
import {progress, run} from '../motion/motion';
import {CANVAS, SANS} from '../motion/theme';
import {MAGENTX, colorAt} from '../motion/palette';

// CAMERA 3D v2 — "mềm như After Effects". DNA ref 020 (green motion bg) áp lên 3D thật:
// - camera là MỘT đường trôi chậm duy nhất, có lực "nổi" hữu cơ (tổng các sin chu kỳ số nguyên tố) + roll khẽ
// - quang học kiểu AE: TÁCH LỚP THEO ĐỘ SÂU — mỗi tầng 1 ThreeCanvas dùng chung camera, mờ theo công thức ống kính
//   (CoC ∝ |1/d − 1/d_nét|) → tiền cảnh nhoè dần khi camera tiến lại; glow/vignette/grain là lớp phủ DOM
//   (EffectComposer của @react-three/postprocessing KHÔNG chạy được với vòng render của @remotion/three — ra khung trắng)
// - bóng đổ mềm (VSM) lên vách: tầng nền chứa "bản sao vô hình" của vật để vẫn đổ bóng + gobo vô hình tạo mảng bóng hữu cơ
// - vật thể: chữ X logo MagentX dựng khối, xoay/trôi rất chậm với chu kỳ lệch nhau; không có đường kẻ cứng
// Luật Remotion: mọi chuyển động từ useCurrentFrame(); camera cập nhật trong useLayoutEffect; không random.

const W = CANVAS.width;
const H = CANVAS.height;
const FPS = CANVAS.fps;
const TOTAL = 10 * FPS;
const BG = '#022A32';
const MINT = '#00F7A9';
const TAU = Math.PI * 2;

const tone = (t: number) => {
	const c = colorAt(MAGENTX, t);
	return new THREE.Color().setHSL(c[0] / 360, c[1], c[2], THREE.SRGBColorSpace);
};
const wave = (f: number, sec: number, phase = 0) => Math.sin((TAU * f) / (sec * FPS) + phase);

/* ── camera: 1 đường trôi + lực nổi hữu cơ ─────────────────────────────── */
const PATH = new THREE.CatmullRomCurve3(
	[new THREE.Vector3(-4.2, 2.4, 17.5), new THREE.Vector3(-1.8, 1.6, 15.6), new THREE.Vector3(1.2, 1.0, 14), new THREE.Vector3(3.0, 0.6, 12.8)],
	false,
	'centripetal',
);
const camAt = (f: number) => {
	const t = Math.min(1, f / TOTAL);
	const u = 0.22 * t + 0.78 * IN_OUT(t);
	const p = PATH.getPointAt(u);
	p.x += 0.16 * wave(f, 7) + 0.07 * wave(f, 3, 1.1);
	p.y += 0.12 * wave(f, 5, 0.4) + 0.05 * wave(f, 2, 2.3);
	p.z += 0.1 * wave(f, 11, 0.9);
	const look = new THREE.Vector3(0.12 * wave(f, 13, 0.7), 0.08 * wave(f, 7, 1.9), 0);
	const roll = (1.1 * wave(f, 9, 0.3) * Math.PI) / 180;
	const fov = run(f, 0, TOTAL, IN_OUT, 34, 27);
	return {p, look, roll, fov};
};

const CameraRig: React.FC = () => {
	const f = useCurrentFrame();
	const {camera} = useThree();
	useLayoutEffect(() => {
		const c = camAt(f);
		const cam = camera as THREE.PerspectiveCamera;
		cam.position.copy(c.p);
		cam.up.set(Math.sin(c.roll), Math.cos(c.roll), 0);
		cam.lookAt(c.look);
		cam.fov = c.fov;
		cam.near = 0.1;
		cam.far = 120;
		cam.updateProjectionMatrix();
	}, [f, camera]);
	return null;
};

/* ── hình khối ─────────────────────────────────────────────────────────── */
const roundedRect = (w: number, h: number, r: number) => {
	const s = new THREE.Shape();
	const x = -w / 2;
	const y = -h / 2;
	s.moveTo(x + r, y);
	s.lineTo(x + w - r, y);
	s.quadraticCurveTo(x + w, y, x + w, y + r);
	s.lineTo(x + w, y + h - r);
	s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
	s.lineTo(x + r, y + h);
	s.quadraticCurveTo(x, y + h, x, y + h - r);
	s.lineTo(x, y + r);
	s.quadraticCurveTo(x, y, x + r, y);
	return s;
};

const useXGeometry = () =>
	useMemo(() => {
		const bar = (rot: number) => {
			const g = new THREE.ExtrudeGeometry(roundedRect(3.2, 0.62, 0.31), {
				depth: 0.42,
				bevelEnabled: true,
				bevelThickness: 0.1,
				bevelSize: 0.1,
				bevelSegments: 5,
				curveSegments: 14,
			});
			g.center();
			g.rotateZ(rot);
			return g;
		};
		return [bar(Math.PI / 4), bar(-Math.PI / 4)];
	}, []);

type XSpec = {pos: [number, number, number]; s: number; t: number; mint?: boolean; spin: number; ph: number};
const X_FRONT: XSpec = {pos: [-2.4, -3.1, 5.2], s: 1.35, t: 0.95, mint: true, spin: 13, ph: 0.2};
const X_MID: XSpec = {pos: [2.9, 3.4, -2.2], s: 1.15, t: 0.82, spin: 17, ph: 1.4};
// vào khung ở nửa sau khi camera lia sang phải
// (vị trí tính theo hệ toạ độ camera lúc cuối: sâu 6.5 · lệch phải 1.0 · thấp 1.6 / sâu 14 · lệch trái 1.5 · cao 2.6)
const X_FRONT2: XSpec = {pos: [2.6, -1.3, 6.75], s: 0.8, t: 0.85, spin: 17, ph: 2.2};
const X_MID2: XSpec = {pos: [-1.7, 2.6, -0.5], s: 0.85, t: 0.75, spin: 19, ph: 0.9};
const X_FAR: XSpec[] = [
	{pos: [-3.4, 2.6, -5], s: 0.8, t: 0.6, spin: 19, ph: 2.6},
	{pos: [3.3, -2.6, -6.5], s: 0.7, t: 0.7, spin: 23, ph: 3.3},
	{pos: [0.6, 4.6, -7.5], s: 0.55, t: 0.5, spin: 29, ph: 4.1},
];

const xPose = (spec: XSpec, f: number) => ({
	position: [spec.pos[0] + 0.25 * wave(f, spec.spin * 0.6, spec.ph), spec.pos[1] + 0.3 * wave(f, spec.spin * 0.8, spec.ph + 2), spec.pos[2]] as [
		number,
		number,
		number,
	],
	rotation: [0.35 * wave(f, spec.spin * 0.7, spec.ph), 0.45 * wave(f, spec.spin * 0.9, spec.ph + 1), spec.ph + (TAU * f) / (spec.spin * FPS * 2.4)] as [
		number,
		number,
		number,
	],
});

const FloatingX: React.FC<{spec: XSpec; ghost?: boolean}> = ({spec, ghost}) => {
	const f = useCurrentFrame();
	const [a, b] = useXGeometry();
	const col = spec.mint ? new THREE.Color(MINT) : tone(spec.t);
	const pose = xPose(spec, f);
	return (
		<group position={pose.position} rotation={pose.rotation} scale={spec.s}>
			{[a, b].map((g, i) => (
				<mesh key={i} geometry={g} castShadow>
					{ghost ? (
						<meshBasicMaterial colorWrite={false} depthWrite={false} />
					) : (
						<meshPhysicalMaterial
							color={col}
							roughness={0.32}
							metalness={0.05}
							clearcoat={0.7}
							clearcoatRoughness={0.25}
							emissive={col}
							emissiveIntensity={spec.mint ? 0.35 : 0.12}
						/>
					)}
				</mesh>
			))}
		</group>
	);
};

const cardPose = (f: number) => ({
	rotation: [0.05 * wave(f, 7, 0.5), -0.12 + 0.07 * wave(f, 11), 0.015 * wave(f, 13, 1)] as [number, number, number],
	position: [0, 0.06 * wave(f, 5), 0] as [number, number, number],
});

const HeroCard: React.FC<{ghost?: boolean}> = ({ghost}) => {
	const f = useCurrentFrame();
	const tex = useLoader(THREE.TextureLoader, staticFile('footage/mot-chu/placeholder-mat.png'));
	const geo = useMemo(() => {
		const g = new THREE.ShapeGeometry(roundedRect(3, 4, 0.26), 16);
		const pos = g.attributes.position;
		const uv = new Float32Array(pos.count * 2);
		for (let i = 0; i < pos.count; i++) {
			uv[i * 2] = (pos.getX(i) + 1.5) / 3;
			uv[i * 2 + 1] = (pos.getY(i) + 2) / 4;
		}
		g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
		return g;
	}, []);
	const rim = useMemo(() => new THREE.ShapeGeometry(roundedRect(3.12, 4.12, 0.32), 16), []);
	useMemo(() => {
		tex.colorSpace = THREE.SRGBColorSpace;
		const img = 869 / 1536;
		tex.repeat.set(1, img / 0.75);
		tex.offset.set(0, (1 - img / 0.75) * 0.62);
	}, [tex]);
	const pose = cardPose(f);
	return (
		<group rotation={pose.rotation} position={pose.position}>
			{ghost ? (
				<mesh geometry={rim} castShadow>
					<meshBasicMaterial colorWrite={false} depthWrite={false} side={THREE.DoubleSide} />
				</mesh>
			) : (
				<>
					<mesh geometry={rim} position={[0, 0, -0.02]}>
						<meshBasicMaterial color={MINT} transparent opacity={0.6} toneMapped={false} />
					</mesh>
					<mesh geometry={geo}>
						<meshStandardMaterial map={tex} roughness={0.5} />
					</mesh>
				</>
			)}
		</group>
	);
};

const Gobo: React.FC = () => {
	const f = useCurrentFrame();
	const shapes = useMemo(() => {
		const blob = (seed: number) => {
			const s = new THREE.Shape();
			const n = 9;
			for (let i = 0; i <= n; i++) {
				const a = (i / n) * TAU;
				const r = 2.2 + 0.7 * Math.sin(a * 3 + seed) + 0.4 * Math.cos(a * 2 + seed * 1.7);
				const x = Math.cos(a) * r;
				const y = Math.sin(a) * r * 0.75;
				if (i === 0) s.moveTo(x, y);
				else s.lineTo(x, y);
			}
			return new THREE.ShapeGeometry(s, 24);
		};
		return [blob(0.4), blob(2.1), blob(3.7)];
	}, []);
	const spots: [number, number, number][] = [
		[-4 + 1.2 * wave(f, 17), 5.5 + 0.8 * wave(f, 13, 1), -4],
		[5 + 1.0 * wave(f, 19, 2), -1 + 0.9 * wave(f, 11), -5],
		[-1 + 1.4 * wave(f, 23, 1), -6 + 0.7 * wave(f, 17, 2), -4.5],
	];
	return (
		<>
			{shapes.map((g, i) => (
				<mesh key={i} geometry={g} position={spots[i]} rotation={[0, 0, wave(f, 29, i) * 0.4]} castShadow>
					<meshBasicMaterial colorWrite={false} depthWrite={false} side={THREE.DoubleSide} />
				</mesh>
			))}
		</>
	);
};

const Lights: React.FC<{shadows?: boolean}> = ({shadows}) => {
	const f = useCurrentFrame();
	return (
		<>
			<ambientLight intensity={0.5} color={tone(0.55)} />
			<directionalLight
				position={[-8 + 0.6 * wave(f, 19), 10, 12]}
				intensity={2.2}
				color="#E6FFF6"
				castShadow={shadows}
				shadow-mapSize-width={2048}
				shadow-mapSize-height={2048}
				shadow-camera-left={-22}
				shadow-camera-right={22}
				shadow-camera-top={22}
				shadow-camera-bottom={-22}
				shadow-camera-near={1}
				shadow-camera-far={60}
				shadow-radius={18}
				shadow-blurSamples={24}
				shadow-bias={-0.0004}
			/>
			<pointLight position={[-6, 7, 1]} intensity={45} distance={22} color={MINT} />
			<pointLight position={[7, -7, 2]} intensity={18} distance={20} color={tone(0.7)} />
		</>
	);
};

// mỗi tầng: cùng camera, cùng đèn, cùng sương; chỉ tầng nền có màu nền + bóng đổ
const LayerScene: React.FC<{back?: boolean; children: React.ReactNode}> = ({back, children}) => {
	const {scene} = useThree();
	useLayoutEffect(() => {
		scene.background = back ? new THREE.Color(BG) : null;
		scene.fog = new THREE.Fog(BG, 14, 40);
	}, [scene, back]);
	return (
		<>
			<CameraRig />
			<Lights shadows={back} />
			{children}
		</>
	);
};

/* ── độ nhoè theo ống kính (circle of confusion) ───────────────────────── */
const COC = 70; // px nhoè cho mỗi 1.0 lệch (1/d) — chỉnh "khẩu độ"
const blurFor = (f: number, worldPos: [number, number, number]) => {
	const c = camAt(f);
	const dFocus = c.p.length(); // lấy nét vào thẻ chính (gốc toạ độ)
	const d = c.p.distanceTo(new THREE.Vector3(...worldPos));
	return Math.min(26, COC * Math.abs(1 / d - 1 / dFocus) * dFocus);
};

const Layer: React.FC<{blur: number; children: React.ReactNode; back?: boolean}> = ({blur, children, back}) => (
	<AbsoluteFill style={{filter: blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : undefined}}>
		<ThreeCanvas
			width={W}
			height={H}
			flat
			shadows={back ? 'variance' : false}
			gl={{alpha: true, antialias: true, preserveDrawingBuffer: true}}
			camera={{fov: 34, position: [-4.2, 2.4, 17.5]}}
		>
			<LayerScene back={back}>{children}</LayerScene>
		</ThreeCanvas>
	</AbsoluteFill>
);

/* ── lớp phủ: glow, vignette, grain ────────────────────────────────────── */
const Grain: React.FC<{f: number}> = ({f}) => (
	<svg width={W / 2} height={H / 2} style={{position: 'absolute', left: 0, top: 0, transform: 'scale(2)', transformOrigin: '0 0', opacity: 0.16, mixBlendMode: 'overlay'}}>
		<filter id="g3d">
			<feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves={2} seed={f % 997} stitchTiles="stitch" />
			<feColorMatrix type="saturate" values="0" />
		</filter>
		<rect width="100%" height="100%" filter="url(#g3d)" />
	</svg>
);

export const Camera3D: React.FC = () => {
	const f = useCurrentFrame();
	const at = Math.round(7 * FPS);
	const farBlur = blurFor(f, [0, 2, -6]);
	const midBlur = blurFor(f, xPose(X_MID, f).position);
	const frontBlur = blurFor(f, xPose(X_FRONT, f).position);
	const front2Blur = blurFor(f, xPose(X_FRONT2, f).position);
	const mid2Blur = blurFor(f, xPose(X_MID2, f).position);
	const breathe = 0.5 + 0.5 * wave(f, 7);
	return (
		<AbsoluteFill style={{backgroundColor: BG}}>
			{/* tầng 1: vách nền + gobo + vật xa + bóng đổ (có bản sao vô hình của thẻ & X gần để đổ bóng) */}
			<Layer blur={farBlur * 0.6} back>
				<mesh position={[0, 0, -9]} receiveShadow>
					<planeGeometry args={[70, 70]} />
					<meshStandardMaterial color={tone(0.16)} roughness={1} />
				</mesh>
				<Gobo />
				<HeroCard ghost />
				<FloatingX spec={X_FRONT} ghost />
				<FloatingX spec={X_MID} ghost />
				<FloatingX spec={X_FRONT2} ghost />
				<FloatingX spec={X_MID2} ghost />
				{X_FAR.map((x, i) => (
					<FloatingX key={i} spec={x} />
				))}
			</Layer>
			{/* tầng 2: X tầm giữa (hơi nhoè) */}
			<Layer blur={midBlur}>
				<FloatingX spec={X_MID} />
			</Layer>
			<Layer blur={mid2Blur}>
				<FloatingX spec={X_MID2} />
			</Layer>
			{/* tầng 3: thẻ chính — nét */}
			<Layer blur={0}>
				<HeroCard />
			</Layer>
			{/* glow mint khẽ quanh thẻ (bloom giả) */}
			<AbsoluteFill
				style={{
					background: `radial-gradient(ellipse 42% 30% at 50% 50%, rgba(0,247,169,${(0.07 + 0.04 * breathe).toFixed(3)}) 0%, rgba(0,247,169,0) 70%)`,
					mixBlendMode: 'screen',
				}}
			/>
			{/* tầng 4: X tiền cảnh — nhoè mạnh, nhoè dần khi camera tiến lại */}
			<Layer blur={frontBlur}>
				<FloatingX spec={X_FRONT} />
			</Layer>
			<Layer blur={front2Blur}>
				<FloatingX spec={X_FRONT2} />
			</Layer>
			{/* quầng sáng góc trên trái như ref + vignette */}
			<AbsoluteFill
				style={{
					background: 'radial-gradient(ellipse 60% 40% at 8% 4%, rgba(160,255,220,0.16) 0%, rgba(160,255,220,0) 70%)',
					mixBlendMode: 'screen',
				}}
			/>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 50% 48%, rgba(0,0,0,0) 55%, rgba(0,12,15,0.55) 100%)'}} />
			<Grain f={f} />
			<div
				style={{
					position: 'absolute',
					left: 0,
					width: W,
					top: 236,
					textAlign: 'center',
					fontFamily: SANS,
					fontWeight: 700,
					fontSize: 58,
					letterSpacing: '-0.02em',
					color: '#FFFFFF',
					textShadow: '0 0 1.5px rgba(255,255,255,0.55), 0 0 24px rgba(255,255,255,0.16)',
					opacity: progress(f, at, 16, ENTER),
					filter: `blur(${run(f, at, 18, LAND, 8, 0).toFixed(2)}px)`,
					transform: `translateY(${run(f, at, 18, LAND, 12, 0).toFixed(2)}px)`,
				}}
			>
				Một camera. Mọi góc nhìn.
			</div>
		</AbsoluteFill>
	);
};

export const CAMERA3D_FRAMES = TOTAL;
