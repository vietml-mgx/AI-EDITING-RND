import React, {useLayoutEffect, useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {EffectComposer, Bloom, DepthOfField, Vignette} from '@react-three/postprocessing';
import * as THREE from 'three';
import {xGeometry} from '../motion/brandX';
import {cardGeometry} from '../motion/three-kit';
import {PostFxSync} from '../motion/postfx';
import {progress, seed, span} from '../motion/motion';
import {ENTER, IN_OUT} from '../motion/easing';
import {Grain} from '../mv/kit';

// DEMO post-processing THẬT trong Remotion: bloom (glow vật lý theo độ sáng), depth of field (rack focus),
// vignette + grain deterministic (lớp SVG theo frame, KHÔNG dùng <Noise> vì nó random theo thời gian).
export const AST_FRAMES = 210;
const MINT = '#00F7A9';
const TEAL = '#022A32';

// tấm kính trôi ở nhiều độ sâu (z gần camera = tiền cảnh mờ)
const PANELS = Array.from({length: 14}, (_, i) => ({
	x: span(i, 3, -2.6, 2.6),
	y: span(i, 5, -3.6, 3.6),
	z: span(i, 7, -6, 5.5),
	w: span(i, 9, 0.9, 1.8),
	h: span(i, 11, 1.2, 2.4),
	ry: span(i, 13, -0.5, 0.5),
	edge: seed(i, 17) < 0.2,
}));

// chấm sáng nhỏ rải nhiều độ sâu → bokeh tròn khi ngoài vùng nét (thấy rõ rack focus)
const DOTS = Array.from({length: 34}, (_, i) => ({x: span(i, 21, -3.2, 3.2), y: span(i, 23, -4.5, 4.5), z: span(i, 25, -7, 6.5), r: span(i, 27, 0.03, 0.08), mint: seed(i, 29) < 0.6}));

const Cam: React.FC = () => {
	const f = useCurrentFrame();
	const {camera} = useThree();
	useLayoutEffect(() => {
		const k = IN_OUT(Math.min(1, f / AST_FRAMES));
		camera.position.set(-0.8 + 1.4 * k, 0.4 - 0.5 * k, 10.5 - 2.2 * k);
		camera.lookAt(0, 0, 0);
	}, [f, camera]);
	return null;
};

const Scene: React.FC = () => {
	const f = useCurrentFrame();
	const xGeo = useMemo(() => xGeometry(1.75, 0.28), []);
	const cards = useMemo(() => PANELS.map((p) => cardGeometry(p.w, p.h, 0.12)), []);
	const frames = useMemo(
		() =>
			PANELS.map((p) => {
				const s = new THREE.Shape();
				const o = new THREE.Path();
				const hw = p.w / 2;
				const hh = p.h / 2;
				s.moveTo(-hw, -hh).lineTo(hw, -hh).lineTo(hw, hh).lineTo(-hw, hh).closePath();
				o.moveTo(-hw + 0.018, -hh + 0.018).lineTo(-hw + 0.018, hh - 0.018).lineTo(hw - 0.018, hh - 0.018).lineTo(hw - 0.018, -hh + 0.018).closePath();
				s.holes.push(o);
				return new THREE.ShapeGeometry(s);
			}),
		[],
	);
	const t = f / 30;
	const xRot = 0.35 * Math.sin(t * 0.6) - 0.15;
	return (
		<>
			<color attach="background" args={[TEAL]} />
			<Cam />
			<ambientLight intensity={0.25} />
			<directionalLight position={[3, 5, 6]} intensity={1.6} />
			<pointLight position={[-2.5, 1.5, 2.5]} intensity={22} distance={10} color={MINT} />
			{PANELS.map((p, i) => (
				<group key={i} position={[p.x, p.y + 0.12 * Math.sin(t * 0.8 + i), p.z]} rotation={[0, p.ry + 0.05 * Math.sin(t * 0.5 + i * 2), 0]}>
					<mesh geometry={cards[i]}>
						<meshStandardMaterial color="#0B3C45" transparent opacity={0.55} roughness={0.2} metalness={0.3} side={THREE.DoubleSide} />
					</mesh>
					{p.edge && (
						<mesh geometry={frames[i]} position={[0, 0, 0.005]}>
							<meshBasicMaterial color={MINT} toneMapped={false} />
						</mesh>
					)}
				</group>
			))}
			{DOTS.map((d, i) => (
				<mesh key={'d' + i} position={[d.x, d.y + 0.15 * Math.sin(t * 0.7 + i), d.z]}>
					<sphereGeometry args={[d.r, 12, 12]} />
					<meshBasicMaterial color={d.mint ? MINT : '#E9FFF7'} toneMapped={false} />
				</mesh>
			))}
			<mesh geometry={xGeo} position={[0, 0.55, 0]} rotation={[0.08, xRot, 0]}>
				<meshStandardMaterial color={MINT} emissive={MINT} emissiveIntensity={0.18 + 0.2 * progress(f, 70, 30, ENTER)} roughness={0.28} metalness={0.05} />
			</mesh>
		</>
	);
};

export const AnhSangThat: React.FC = () => {
	const {width, height} = useVideoConfig();
	const f = useCurrentFrame();
	// rack focus: 0–1.6 s lấy nét tấm kính gần (khoảng cách ~4), 1.6–2.6 s kéo nét về chữ X (khoảng cách ~10)
	const k = IN_OUT(progress(f, 48, 30, (x) => x));
	const camZ = 10.5 - 2.2 * IN_OUT(Math.min(1, f / AST_FRAMES));
	const focus = 4.2 + (camZ - 4.2) * k;
	const title = progress(f, 96, 14, ENTER);
	return (
		<AbsoluteFill style={{background: TEAL}}>
			<ThreeCanvas width={width} height={height} camera={{fov: 32, position: [0, 0, 10.5], near: 0.1, far: 60}} gl={{antialias: true, preserveDrawingBuffer: true}}>
				<Scene />
				<EffectComposer multisampling={0}>
					<DepthOfField worldFocusDistance={focus} worldFocusRange={0.9} bokehScale={10} />
					<Bloom luminanceThreshold={0.7} intensity={0.9} mipmapBlur />
					<Vignette offset={0.3} darkness={0.65} />
				</EffectComposer>
				<PostFxSync />
			</ThreeCanvas>
			<div style={{position: 'absolute', left: 0, right: 0, top: 1500, textAlign: 'center', opacity: title, transform: `translateY(${(1 - title) * 20}px)`}}>
				<div style={{fontFamily: 'Anton, sans-serif', fontSize: 120, color: '#F7F7F2', textShadow: '0 0 28px rgba(255,255,255,0.35)'}}>ÁNH SÁNG THẬT</div>
				<div style={{fontFamily: '"JetBrains Mono", monospace', fontSize: 26, letterSpacing: '0.28em', color: MINT, marginTop: 12}}>BLOOM · DEPTH OF FIELD · GRAIN</div>
			</div>
			<Grain f={f} opacity={0.14} id="ast" />
		</AbsoluteFill>
	);
};
