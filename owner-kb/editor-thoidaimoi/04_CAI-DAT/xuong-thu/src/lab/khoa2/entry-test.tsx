// Cảnh thử bộ kit3d (không dùng trong phim). node scripts/soat.mjs src/lab/khoa2/entry-test.tsx KitTest,KitTestL 0,40,80 qa/khoa2/test
import React, {useMemo} from 'react';
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame} from 'remotion';
import '../../fonts';
import {FUT, Grain, P, flo, mix, useFmt} from './kit';
import {CamRig, ContactBlob, Dust3D, Fx, Ground, KeyLight, Stage3D, TextPlane, WindowLight, font, texFrom, useCanvasTex, useFonts, useRoundedBox, woodCanvas} from './kit3d';
import {IN_OUT} from '../../motion/easing';

const Phone: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const body = useRoundedBox(1.5, 0.16, 3.1, 0.075, 8);
	const screen = useCanvasTex(
		750,
		1550,
		(g, w, h) => {
			const gr = g.createLinearGradient(0, 0, w, h);
			gr.addColorStop(0, '#1e1e24');
			gr.addColorStop(1, '#0b0b0e');
			g.fillStyle = gr;
			g.fillRect(0, 0, w, h);
			g.fillStyle = 'rgba(255,255,255,.55)';
			g.font = font(400, 44);
			g.textAlign = 'center';
			g.fillText('Thứ Bảy', w / 2, 150);
			g.fillStyle = 'rgba(255,255,255,.4)';
			g.font = font(700, 330);
			g.fillText('11:54', w / 2, 470);
			g.fillStyle = '#f3ecd8';
			g.beginPath();
			g.roundRect(150, 640, 450, 330, 60);
			g.fill();
			g.fillStyle = '#141414';
			g.font = font(900, 84);
			g.fillText('KHÔNG.', w / 2, 760);
			g.fillText('MÌNH', w / 2, 850);
			g.fillText('THẮNG.', w / 2, 940);
		},
		[ok],
	);
	return (
		<group position={[0, 0.08, 0]} rotation={[0, 0.25 + flo(f, 7) * 0.01, 0]}>
			<mesh geometry={body} castShadow receiveShadow>
				<meshPhysicalMaterial color="#1a1a1c" metalness={0.9} roughness={0.25} clearcoat={1} clearcoatRoughness={0.1} />
			</mesh>
			<mesh position={[0, 0.0815, 0]} rotation={[-Math.PI / 2, 0, 0]}>
				<planeGeometry args={[1.38, 2.98]} />
				<meshPhysicalMaterial map={screen} emissiveMap={screen} emissive="#ffffff" emissiveIntensity={0.22} roughness={0.08} metalness={0} clearcoat={1} clearcoatRoughness={0.03} />
			</mesh>
		</group>
	);
};

const Test: React.FC = () => {
	const f = useCurrentFrame();
	const {L} = useFmt();
	const wood = useMemo(() => texFrom(woodCanvas(), [2, 1]), []);
	const t = P(f, 0, 90, IN_OUT);
	const pos: [number, number, number] = [mix(0.6, -0.3, t), L(8.5, 5.2) - 1.2 * t, mix(4.6, 3.6, t)];
	const d = Math.hypot(pos[0], pos[1], pos[2]);
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<Stage3D bg="#c58d54" fov={L(30, 26)} env={0.22}>
				<CamRig pos={pos} look={[L(0, 1.2), 0, 0.2]} roll={0.04} />
				<ambientLight intensity={0.12} color="#ffe6c8" />
				<WindowLight pos={[-6 + f * 0.01, 9, 3]} target={[0.5, 0, 0]} intensity={200} angle={0.42} />
				<KeyLight pos={[5, 6, 4]} intensity={0.25} color="#bcd4ff" size={6} soft={12} />
				<Ground map={wood} bump={wood} bumpScale={0.6} rough={0.55} size={[24, 24]} envI={0.35} />
				<ContactBlob size={[2.1, 3.7]} position={[0.06, 0.004, 0.08]} rotY={0.25} opacity={0.6} />
				<Phone />
				<TextPlane lines={[{t: 'Nhưng họ không copy được bạn', weight: 700, px: 120, color: '#ffffff'}]} height={0.34} position={[2.3, 0.6, 0.2]} rotation={[-1.1, 0, 0]} />
				<Dust3D n={50} box={[7, 4, 7]} center={[0, 2, 0]} size={0.02} />
				<Fx focus={d} range={1.6} bokeh={5} bloom={0.4} thr={0.85} vig={0.55} />
			</Stage3D>
			<div style={{position: 'absolute', left: 60, bottom: 80, fontFamily: FUT, fontWeight: 900, fontSize: 90, color: '#fff'}}>Futura đậm · Việt ngữ ổn</div>
			<div style={{position: 'absolute', left: 60, bottom: 30, fontFamily: FUT, fontWeight: 400, fontStyle: 'italic', fontSize: 40, color: '#fff'}}>Nghiêng thường · ằẳẵặ ữựừử</div>
			<Grain o={0.08} />
		</AbsoluteFill>
	);
};

registerRoot(() => (
	<>
		<Composition id="KitTest" component={Test} durationInFrames={120} fps={30} width={1080} height={1920} />
		<Composition id="KitTestL" component={Test} durationInFrames={120} fps={30} width={1920} height={1080} />
	</>
));
