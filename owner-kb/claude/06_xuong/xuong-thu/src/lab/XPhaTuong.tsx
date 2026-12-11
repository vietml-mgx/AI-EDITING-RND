import React, {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {EffectComposer, Bloom, Vignette} from '@react-three/postprocessing';
import * as THREE from 'three';
import {loadRapier, simulate, type Pose, type R} from '../motion/physics';
import {xGeometry, trimeshOf} from '../motion/brandX';
import {PostFxSync} from '../motion/postfx';
import {progress, seed} from '../motion/motion';
import {ENTER, EXPO_OUT} from '../motion/easing';

// DEMO vật lý thật (Rapier, mô phỏng trước) + glow thật (postprocessing): chữ X MagentX lao xuyên bức tường khối.
export const XPT_FRAMES = 240;
const FPS = 30;
const COLS = 15;
const ROWS = 17;
const CUBE = 0.3;
const GAP = 0.004;
const FLOOR_Y = -1.6;
const X_SIZE = 2.15;
const X_DEPTH = 0.32;
const X_Y = 0.75;
const PUSH_AT = 28; // frame bắt đầu lao
const PUSH_END = 62;
const Z0 = -2.6;
const Z1 = 0.9;

const MINT = '#00F7A9';
const TEAL = '#022A32';

const xZ = (f: number) => Z0 + (Z1 - Z0) * EXPO_OUT(Math.min(1, Math.max(0, (f - PUSH_AT) / (PUSH_END - PUSH_AT))));

const buildSim = (R: R) => {
	const geo = xGeometry(X_SIZE, X_DEPTH);
	const {vertices, indices} = trimeshOf(geo);
	let xBody: ReturnType<InstanceType<R['World']>['createRigidBody']> | null = null;
	const poses = simulate(
		R,
		'x-pha-tuong-v1',
		(world) => {
			// sàn + tường kính vô hình phía sau
			const fixed = world.createRigidBody(R.RigidBodyDesc.fixed());
			world.createCollider(R.ColliderDesc.cuboid(30, 0.1, 30).setTranslation(0, FLOOR_Y - 0.1, 0).setFriction(0.8), fixed);
			world.createCollider(R.ColliderDesc.cuboid(30, 10, 0.1).setTranslation(0, 0, -3.2), fixed);
			const bodies = [];
			for (let r = 0; r < ROWS; r++) {
				for (let c = 0; c < COLS; c++) {
					const x = (c - (COLS - 1) / 2) * (CUBE + GAP) + (r % 2 ? 0.05 : -0.05);
					const y = FLOOR_Y + CUBE / 2 + r * (CUBE + GAP);
					const b = world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(x, y, 0).setCanSleep(true).setLinearDamping(0.05).setAngularDamping(0.2));
					world.createCollider(R.ColliderDesc.cuboid(CUBE / 2, CUBE / 2, CUBE / 2).setDensity(1.2).setFriction(0.6).setRestitution(0.15), b);
					bodies.push(b);
				}
			}
			xBody = world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(0, X_Y, Z0));
			world.createCollider(R.ColliderDesc.trimesh(vertices, indices), xBody);
			bodies.push(xBody);
			return bodies;
		},
		XPT_FRAMES,
		FPS,
		4,
		(f) => {
			// điều khiển X theo đường cong (deterministic theo frame): nội suy trong từng bước con
			xBody?.setNextKinematicTranslation({x: 0, y: X_Y, z: xZ(f + 1)});
		},
	);
	return {poses, geo};
};

const Cam: React.FC = () => {
	const f = useCurrentFrame();
	const {camera} = useThree();
	useLayoutEffect(() => {
		// bắt đầu sát tường (tường phủ khung) → lùi ra đúng lúc X phá tường → trôi chậm, vòng nhẹ
		const back = EXPO_OUT(Math.min(1, Math.max(0, (f - PUSH_AT + 2) / 70)));
		const k = f / XPT_FRAMES;
		const drift = k * k * (3 - 2 * k);
		camera.position.set(1.1 * drift, 0.95 - 0.3 * back, 9.0 + 4.0 * back - 0.8 * drift);
		camera.lookAt(0, 0.6 - 0.2 * back, 0);
	}, [f, camera]);
	return null;
};

const Wall: React.FC<{poses: Pose[]; n: number}> = ({poses, n}) => {
	const ref = useRef<THREE.InstancedMesh>(null);
	const geo = useMemo(() => {
		const g = new THREE.BoxGeometry(CUBE, CUBE, CUBE, 1, 1, 1);
		return g;
	}, []);
	const m = useMemo(() => new THREE.Matrix4(), []);
	const q = useMemo(() => new THREE.Quaternion(), []);
	const v = useMemo(() => new THREE.Vector3(), []);
	const one = useMemo(() => new THREE.Vector3(1, 1, 1), []);
	useLayoutEffect(() => {
		const im = ref.current;
		if (!im) return;
		for (let i = 0; i < n; i++) {
			const p = poses[i];
			v.set(p.p[0], p.p[1], p.p[2]);
			q.set(p.q[0], p.q[1], p.q[2], p.q[3]);
			m.compose(v, q, one);
			im.setMatrixAt(i, m);
			// 1/9 khối là mint (bắt glow), còn lại teal kim loại
			const mint = seed(i, 7) < 0.1;
			im.setColorAt(i, new THREE.Color(mint ? MINT : '#0E4A55'));
		}
		im.instanceMatrix.needsUpdate = true;
		if (im.instanceColor) im.instanceColor.needsUpdate = true;
	});
	return (
		<instancedMesh ref={ref} args={[geo, undefined, n]} castShadow receiveShadow>
			<meshStandardMaterial roughness={0.32} metalness={0.45} />
		</instancedMesh>
	);
};

const Scene: React.FC<{poses: Pose[][]; geo: THREE.BufferGeometry}> = ({poses, geo}) => {
	const f = useCurrentFrame();
	const fr = poses[Math.min(f, poses.length - 1)];
	const n = COLS * ROWS;
	const xp = fr[n];
	const glow = 0.12 + 0.33 * progress(f, PUSH_AT, 20, ENTER);
	return (
		<>
			<color attach="background" args={[TEAL]} />
			<fog attach="fog" args={[TEAL, 12, 26]} />
			<Cam />
			<ambientLight intensity={0.35} />
			<directionalLight position={[4, 7, 8]} intensity={2.2} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={6} shadow-camera-bottom={-6} />
			<pointLight position={[-3, 2, 4]} intensity={18} distance={14} color={MINT} />
			<mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, FLOOR_Y, 0]} receiveShadow>
				<planeGeometry args={[80, 80]} />
				<meshStandardMaterial color={TEAL} roughness={0.35} metalness={0.2} />
			</mesh>
			<Wall poses={fr} n={n} />
			<mesh geometry={geo} position={[xp.p[0], xp.p[1], xp.p[2]]} castShadow>
				<meshStandardMaterial color={MINT} emissive={MINT} emissiveIntensity={glow} roughness={0.3} metalness={0.05} />
			</mesh>
		</>
	);
};

export const XPhaTuong: React.FC = () => {
	const {width, height} = useVideoConfig();
	const f = useCurrentFrame();
	const [sim, setSim] = useState<{poses: Pose[][]; geo: THREE.BufferGeometry} | null>(null);
	const [handle] = useState(() => delayRender('Rapier: mô phỏng trước'));
	useEffect(() => {
		let alive = true;
		loadRapier().then((R) => {
			if (!alive) return;
			setSim(buildSim(R));
			continueRender(handle);
		});
		return () => {
			alive = false;
		};
	}, [handle]);
	const logo = progress(f, 150, 18, ENTER);
	const tag = progress(f, 162, 14, ENTER);
	return (
		<AbsoluteFill style={{background: TEAL}}>
			{sim && (
				<ThreeCanvas width={width} height={height} shadows camera={{fov: 30, position: [0, 0.55, 12.5], near: 0.1, far: 100}} gl={{antialias: true, preserveDrawingBuffer: true}}>
					<Scene poses={sim.poses} geo={sim.geo} />
					<EffectComposer multisampling={4}>
						<Bloom luminanceThreshold={0.78} intensity={0.6} mipmapBlur />
						<Vignette offset={0.32} darkness={0.62} />
					</EffectComposer>
					<PostFxSync />
				</ThreeCanvas>
			)}
			<div style={{position: 'absolute', left: 0, width, top: 1430, display: 'flex', justifyContent: 'center', opacity: logo, transform: `translateY(${(1 - logo) * 24}px)`}}>
				<Img src={staticFile('brand/magentx-logo.png')} style={{width: 560}} />
			</div>
			<div style={{position: 'absolute', left: 0, width, top: 1560, textAlign: 'center', fontFamily: '"JetBrains Mono", monospace', fontSize: 26, letterSpacing: '0.32em', color: 'rgba(247,247,242,0.85)', opacity: tag}}>
				AI CREATIVE STUDIO
			</div>
		</AbsoluteFill>
	);
};
