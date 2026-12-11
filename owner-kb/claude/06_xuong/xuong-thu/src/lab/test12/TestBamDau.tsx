// TEST 12/11 (skill viet-moi-lung mục 1c): 3 công cụ mới trên footage HYBRID1 (frame 48–239, 8 s, 4:3 24 fps)
//  1) SAM 2.1 + RVM: lớp người (tóc mềm, liền mạch theo thời gian) che nửa sau vòng chữ
//  2) MediaPipe Face Landmarker: vòng chữ bám đầu thật — vị trí, cỡ (khoảng 2 mắt), yaw/pitch/roll
//  3) troika-three-text: chữ SDF uốn trụ (curveRadius) quấn quanh đầu, glow bằng outlineBlur (vàng glow hơn trắng)
// Tách 2 lượt bằng tấm chắn chỉ-ghi-độ-sâu ở trục vòng: lượt SAU (depthFunc Greater) nằm dưới lớp người, lượt TRƯỚC nằm trên.
// troika dàn chữ trong web worker → dựng + đo xong (getReady) rồi mới gắn ThreeCanvas, để frame đầu đã đúng.
import React, {useEffect, useLayoutEffect, useState} from 'react';
import {AbsoluteFill, Img, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
// @ts-expect-error troika không kèm type
import {Text, preloadFont} from 'troika-three-text';
import POSE from './pose_seg.json';

export const W = 1664;
export const H = 1248;
export const N = 192;
const FOV = 24;
const CZ = H / 2 / Math.tan(((FOV / 2) * Math.PI) / 180);
const YEL = '#F4C70F';
const D2R = Math.PI / 180;
type Pose = {yaw: number; pitch: number; roll: number; cx: number; cy: number; top_y: number; chin_y: number; eye_dist: number};
const P = POSE as Pose[];
type Seg = {t: string; y?: boolean};
const SEGS: Seg[] = [
	{t: 'bốn cách', y: true},
	{t: 'để cắt video'},
	{t: '·'},
	{t: 'mà mọi editor nên'},
	{t: 'thành thạo', y: true},
	{t: '·'},
	{t: 'cut', y: true},
	{t: '·'},
];
const GAP = 0.32; // em giữa các cụm
const pad = (i: number) => String(i).padStart(5, '0');
const fontUrl = (f: string) => new URL(staticFile('fonts/' + f), window.location.href).href;
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => 1 - Math.pow(1 - c01(x), 3);

type Pass = 'front' | 'back';
type Built = {group: THREE.Group; blocker: THREE.Mesh; R: number};
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const syncAll = (ts: any[]) => Promise.all(ts.map((t) => new Promise<void>((res) => t.sync(() => res()))));

const build = async (pass: Pass): Promise<Built> => {
	const group = new THREE.Group();
	const items = SEGS.map((s) => {
		const t = new Text();
		t.text = s.t;
		t.font = fontUrl(s.y ? 'SFUFuturaBold.TTF' : 'SFUFuturaRegular.TTF');
		t.fontSize = 1;
		t.anchorX = 'center';
		t.anchorY = 'middle';
		t.color = s.y ? YEL : '#ffffff';
		t.glyphGeometryDetail = 4;
		t.outlineWidth = 0;
		t.outlineBlur = s.y ? 0.22 : 0.1;
		t.outlineColor = s.y ? '#F4B20F' : '#FFF4DC';
		t.outlineOpacity = s.y ? 0.6 : 0.22;
		t.material = new THREE.MeshBasicMaterial({side: THREE.DoubleSide, transparent: true, depthWrite: false, depthFunc: pass === 'back' ? THREE.GreaterDepth : THREE.LessEqualDepth});
		t.renderOrder = 2;
		const holder = new THREE.Group();
		holder.add(t);
		group.add(holder);
		return {t, holder};
	});
	await syncAll(items.map((x) => x.t));
	const ws = items.map(({t}) => {
		const b = t.textRenderInfo.blockBounds as number[];
		return b[2] - b[0];
	});
	const R = (ws.reduce((a, b) => a + b, 0) + GAP * ws.length) / (2 * Math.PI);
	let cum = 0;
	items.forEach(({t, holder}, i) => {
		holder.rotation.y = (cum + ws[i] / 2) / R;
		t.position.z = R;
		t.curveRadius = -R;
		cum += ws[i] + GAP;
	});
	// KHÔNG sync lần 2: curveRadius không cần dàn chữ lại nên troika không gọi callback (treo delayRender)
	// tấm chắn chỉ ghi độ sâu, đặt ở trục vòng, quay mặt về camera
	const blocker = new THREE.Mesh(new THREE.PlaneGeometry(40000, 40000), new THREE.MeshBasicMaterial({colorWrite: false, depthWrite: true}));
	blocker.renderOrder = -1;
	return {group, blocker, R};
};
// troika treo khi 2 font nạp song song (bản 0.53.1) → nạp lần lượt từng font, rồi dựng lần lượt 2 lượt
const preload = (file: string, characters: string) => new Promise<void>((res) => preloadFont({font: fontUrl(file), characters}, () => res()));
let READY: Promise<Record<Pass, Built>> | null = null;
const getReady = () =>
	(READY ??= (async () => {
		await preload('SFUFuturaRegular.TTF', SEGS.filter((s) => !s.y).map((s) => s.t).join(''));
		await preload('SFUFuturaBold.TTF', SEGS.filter((s) => s.y).map((s) => s.t).join(''));
		const front = await build('front');
		const back = await build('back');
		return {front, back};
	})());

const Ring: React.FC<{f: number; b: Built}> = ({f, b}) => {
	const {camera} = useThree();
	useLayoutEffect(() => {
		const cam = camera as THREE.PerspectiveCamera;
		cam.fov = FOV;
		cam.near = 10;
		cam.far = 20000;
		cam.position.set(0, 0, CZ);
		cam.lookAt(0, 0, 0);
		cam.updateProjectionMatrix();
		const p = P[Math.min(P.length - 1, f)];
		const intro = ease(f / 16);
		const rPx = 1.85 * p.eye_dist * (0.82 + 0.18 * intro);
		// cúi đầu (pitch lớn) thì nâng vòng lên để chữ phía trước nằm trên tóc, không xuống trán/mặt
		const yImg = p.top_y + 0.06 * (p.chin_y - p.top_y) - 0.45 * p.eye_dist * c01(p.pitch / 30);
		const X = p.cx - W / 2;
		const Y = H / 2 - yImg;
		b.group.position.set(X, Y, 0);
		b.group.scale.setScalar(rPx / b.R);
		const spin = (f / 24) * 34 * D2R + (1 - intro) * 70 * D2R; // trôi 34°/s, vào nhanh rồi chậm lại
		b.group.rotation.set((13 + 0.55 * p.pitch) * D2R, -spin + p.yaw * D2R, -p.roll * 0.85 * D2R, 'ZXY');
		b.blocker.position.set(X, Y, 0);
		b.blocker.lookAt(0, 0, CZ);
		b.group.updateMatrixWorld(true);
		b.blocker.updateMatrixWorld(true);
	}, [camera, f, b]);
	return (
		<>
			<primitive object={b.blocker} />
			<primitive object={b.group} />
		</>
	);
};

const Canvas: React.FC<{f: number; b: Built; style: React.CSSProperties}> = ({f, b, style}) => (
	<ThreeCanvas width={W} height={H} style={{position: 'absolute', inset: 0, ...style}} dpr={1} gl={{antialias: true, preserveDrawingBuffer: true, alpha: true}} camera={{fov: FOV, near: 10, far: 20000, position: [0, 0, CZ]}}>
		<Ring f={f} b={b} />
	</ThreeCanvas>
);

export const TestBamDau: React.FC = () => {
	const f = useCurrentFrame();
	const intro = ease(f / 16);
	const [h] = useState(() => delayRender('troika: dàn chữ'));
	const [rings, setRings] = useState<Record<Pass, Built> | null>(null);
	useEffect(() => {
		getReady().then(setRings);
	}, []);
	useEffect(() => {
		if (rings) continueRender(h);
	}, [rings, h]);
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<Img src={staticFile(`seg/${pad(f)}.jpg`)} style={{position: 'absolute', inset: 0, width: W, height: H}} />
			{rings ? <Canvas f={f} b={rings.back} style={{opacity: 0.62 * intro, filter: 'blur(1.6px)'}} /> : null}
			<Img src={staticFile(`nguoi/p${pad(f)}.png`)} style={{position: 'absolute', inset: 0, width: W, height: H}} />
			{rings ? <Canvas f={f} b={rings.front} style={{opacity: intro}} /> : null}
			<div style={{position: 'absolute', left: 28, bottom: 22, fontFamily: 'Consolas, monospace', fontSize: 19, color: 'rgba(255,255,255,.62)', letterSpacing: 0.5}}>
				test 12/11 · sam 2.1 + rvm (lớp người) · mediapipe (bám đầu) · troika (chữ uốn trụ)
			</div>
		</AbsoluteFill>
	);
};
