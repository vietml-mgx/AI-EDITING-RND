import React, {useLayoutEffect} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {EffectComposer, Bloom, Vignette, DepthOfField} from '@react-three/postprocessing';
import {HalfFloatType, UnsignedByteType} from 'three';
import {PostFxSync} from '../motion/postfx';

// Thử nghiệm: post-processing (bloom/DOF/grain) bên trong ThreeCanvas của Remotion.
export type PostFxProps = {mode: 'none' | 'bloom' | 'full'; ms: number; fb?: 'half' | 'byte'};

const Cam: React.FC = () => {
	const f = useCurrentFrame();
	const {camera} = useThree();
	useLayoutEffect(() => {
		camera.position.set(Math.sin(f / 40) * 1.2, 0.4, 6 - f / 60);
		camera.lookAt(0, 0, 0);
	}, [f, camera]);
	return null;
};

const Scene: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<color attach="background" args={['#022A32']} />
			<ambientLight intensity={0.3} />
			<directionalLight position={[3, 4, 5]} intensity={1.2} />
			<Cam />
			{[-2, -1, 0, 1, 2].map((i) => (
				<mesh key={i} position={[i * 1.3, 0, -Math.abs(i) * 2]} rotation={[f / 50, f / 70 + i, 0]}>
					<boxGeometry args={[0.8, 0.8, 0.8]} />
					<meshStandardMaterial color={i === 0 ? '#00F7A9' : '#E9F2EF'} emissive={i === 0 ? '#00F7A9' : '#000000'} emissiveIntensity={i === 0 ? 2.5 : 0} roughness={0.35} />
				</mesh>
			))}
		</>
	);
};

export const PostFxTest: React.FC<PostFxProps> = ({mode, ms, fb = 'half'}) => {
	const fbt = fb === 'byte' ? UnsignedByteType : HalfFloatType;
	const {width, height} = useVideoConfig();
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<ThreeCanvas width={width} height={height} gl={{antialias: true, preserveDrawingBuffer: true}}>
				<Scene />
				{mode === 'bloom' && (
					<EffectComposer multisampling={ms} frameBufferType={fbt}>
						<Bloom luminanceThreshold={0.6} intensity={1.4} mipmapBlur />
					</EffectComposer>
				)}
				{mode === 'full' && (
					<EffectComposer multisampling={ms} frameBufferType={fbt}>
						<DepthOfField focusDistance={0.02} focalLength={0.05} bokehScale={4} />
						<Bloom luminanceThreshold={0.6} intensity={1.4} mipmapBlur />
						<Vignette offset={0.3} darkness={0.7} />
					</EffectComposer>
				)}
				{mode !== 'none' && <PostFxSync />}
			</ThreeCanvas>
		</AbsoluteFill>
	);
};
