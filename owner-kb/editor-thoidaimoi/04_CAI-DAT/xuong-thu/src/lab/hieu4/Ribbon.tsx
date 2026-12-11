// HIEU4 · ribbon satin trắng 3D (three.js) — nền trong suốt, để ghép vào AE.
// Hình: dải rộng chạy chéo, xoắn 1 vòng; `phase` (0..1) cho phép animate sau này (cuộn qua khung).
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';

const buildRibbon = (phase: number) => {
	const N = 420, W = 1.55;
	const pos: number[] = [], idx: number[] = [];
	const P = (t: number) => new THREE.Vector3(
		THREE.MathUtils.lerp(-4.6, 4.6, t) + 0.5 * Math.sin((t + phase) * Math.PI * 2),
		THREE.MathUtils.lerp(-3.6, 3.0, t) + 1.35 * Math.sin((t * 2 + phase) * Math.PI),
		1.6 * Math.sin((t + phase) * Math.PI)
	);
	for (let i = 0; i <= N; i++) {
		const t = i / N;
		const p = P(t), q = P(Math.min(1, t + 1 / N));
		const tan = q.clone().sub(p).normalize();
		const up = new THREE.Vector3(0, 0, 1);
		const side = new THREE.Vector3().crossVectors(tan, up).normalize();
		const twist = Math.PI * 1.4 * (t + phase * 0.5); // xoắn ~1,4 nửa vòng để thấy cả hai mặt
		side.applyAxisAngle(tan, twist);
		const a = p.clone().addScaledVector(side, W / 2), b = p.clone().addScaledVector(side, -W / 2);
		pos.push(a.x, a.y, a.z, b.x, b.y, b.z);
		if (i < N) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
	}
	const g = new THREE.BufferGeometry();
	g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
	g.setIndex(idx);
	g.computeVertexNormals();
	return g;
};

export const Ribbon: React.FC<{phase?: number}> = ({phase = 0}) => {
	const f = useCurrentFrame();
	const {width, height, durationInFrames} = useVideoConfig();
	const ph = phase + (durationInFrames > 1 ? f / durationInFrames : 0) * 0.35;
	const geo = useMemo(() => buildRibbon(ph), [ph]);
	return (
		<AbsoluteFill style={{background: 'transparent'}}>
			<ThreeCanvas width={width} height={height} camera={{fov: 32, position: [0, 0, 16]}} gl={{alpha: true, antialias: true, premultipliedAlpha: false}}>
				<hemisphereLight args={['#ffffff', '#cfe9e0', 1.4]} />
				<directionalLight position={[-6, 9, 10]} intensity={2.4} />
				<directionalLight position={[7, 2, 8]} intensity={0.9} color={'#f4fffb'} />
				<directionalLight position={[2, -6, 4]} intensity={0.5} color={'#bff7e4'} />
				<pointLight position={[0, 0, -4]} intensity={60} distance={18} color={'#00F7A9'} />
				<mesh geometry={geo} rotation={[0.15, -0.3, 0]}>
					<meshPhysicalMaterial color={'#ffffff'} roughness={0.28} metalness={0} sheen={1} sheenRoughness={0.35} sheenColor={'#e9fff7'} clearcoat={0.5} clearcoatRoughness={0.25} side={THREE.DoubleSide} />
				</mesh>
			</ThreeCanvas>
		</AbsoluteFill>
	);
};
