// "KHÔNG COPY ĐƯỢC BẠN" v2 · bộ dùng chung 3D THẬT (three.js trong Remotion).
// Mục tiêu: vật có khối, phản chiếu môi trường, bóng mềm, ánh sáng có hướng, DOF/bloom thật — "đẹp và có chiều sâu".
// LUẬT: mọi chuyển động là hàm của useCurrentFrame(); cấm useFrame/Math.random/Date.now. Camera đặt trong useLayoutEffect.
import React, {useEffect, useLayoutEffect, useMemo, useState} from 'react';
import {continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useLoader, useThree} from '@react-three/fiber';
import {Bloom, DepthOfField, EffectComposer, ToneMapping, Vignette} from '@react-three/postprocessing';
import {ToneMappingMode} from 'postprocessing';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {PostFxSync} from '../../motion/postfx';
import {FONTS_READY} from '../../fonts';
import {rnd, useFmt} from './kit';

export type V3 = [number, number, number];

/* ───────────────────────── sân khấu ───────────────────────── */

/** Môi trường phản chiếu (không cần file HDR): phòng studio dựng sẵn của three → PMREM → scene.environment. */
export const Env: React.FC<{intensity?: number; rot?: number}> = ({intensity = 0.6, rot = 0}) => {
	const {gl, scene} = useThree();
	const tex = useMemo(() => {
		const pm = new THREE.PMREMGenerator(gl);
		const t = pm.fromScene(new RoomEnvironment(), 0.04).texture;
		pm.dispose();
		return t;
	}, [gl]);
	useLayoutEffect(() => {
		scene.environment = tex;
		scene.environmentIntensity = intensity;
		scene.environmentRotation.set(0, rot, 0);
	}, [scene, tex, intensity, rot]);
	return null;
};

/** ThreeCanvas theo khung thật (dọc/ngang). bg = màu nền (bỏ trống = nền trong suốt để chồng lên DOM). */
export const Stage3D: React.FC<{
	bg?: string;
	fov?: number;
	shadows?: boolean;
	env?: number;
	envRot?: number;
	fog?: [string, number, number];
	/** kiểu bóng: 'percentage' (PCF mềm, mặc định) | 'variance' (VSM, rất mềm nhưng dễ lem) | 'basic' */
	shadowType?: 'percentage' | 'variance' | 'basic' | 'soft';
	children: React.ReactNode;
	style?: React.CSSProperties;
}> = ({bg, fov = 30, shadows = true, env = 0.6, envRot = 0, fog, shadowType = 'percentage', children, style}) => {
	const {VW, VH} = useFmt();
	return (
		<ThreeCanvas
			width={VW}
			height={VH}
			style={style}
			shadows={shadows ? shadowType : false}
			camera={{fov, near: 0.05, far: 200, position: [0, 0, 8]}}
			dpr={1}
			gl={{antialias: true, preserveDrawingBuffer: true, alpha: !bg}}
		>
			{bg ? <color attach="background" args={[bg]} /> : null}
			{fog ? <fog attach="fog" args={fog} /> : null}
			<Env intensity={env} rot={envRot} />
			{children}
		</ThreeCanvas>
	);
};

/** Đặt camera theo frame. pos/look là toạ độ thế giới, fov độ (dọc), roll radian. Gọi 1 lần trong cảnh. */
export const CamRig: React.FC<{pos: V3; look: V3; fov?: number; roll?: number}> = ({pos, look, fov, roll = 0}) => {
	const {camera} = useThree();
	useLayoutEffect(() => {
		const cam = camera as THREE.PerspectiveCamera;
		cam.position.set(pos[0], pos[1], pos[2]);
		if (fov != null && cam.fov !== fov) {
			cam.fov = fov;
			cam.updateProjectionMatrix();
		}
		cam.lookAt(look[0], look[1], look[2]);
		if (roll) cam.rotateZ(roll);
		cam.updateMatrixWorld();
	}, [camera, pos[0], pos[1], pos[2], look[0], look[1], look[2], fov, roll]);
	return null;
};

/** Hậu kỳ: DOF thật (focus = khoảng cách từ camera tới vật cần nét, đơn vị thế giới), bloom, vignette, tone mapping.
 *  Đặt là con CUỐI của <Stage3D>. */
export const Fx: React.FC<{
	focus: number;
	range?: number;
	bokeh?: number;
	bloom?: number;
	thr?: number;
	vig?: number;
	tone?: 'aces' | 'agx' | 'neutral' | 'none';
	res?: number;
	/** MSAA của composer: 4 = mép mịn (mặc định); 0 nếu gặp lỗi */
	ms?: number;
}> = ({focus, range = 1.4, bokeh = 6, bloom = 0.55, thr = 0.95, vig = 0.6, tone = 'aces', res = 1, ms = 4}) => (
	<>
		<EffectComposer multisampling={ms}>
			<DepthOfField worldFocusDistance={focus} worldFocusRange={range} bokehScale={bokeh} resolutionScale={res} />
			<Bloom luminanceThreshold={thr} intensity={bloom} mipmapBlur />
			<Vignette offset={0.28} darkness={vig} />
			<ToneMapping mode={tone === 'agx' ? ToneMappingMode.AGX : tone === 'neutral' ? ToneMappingMode.NEUTRAL : tone === 'none' ? ToneMappingMode.LINEAR : ToneMappingMode.ACES_FILMIC} />
		</EffectComposer>
		<PostFxSync />
	</>
);

/* ───────────────────────── đèn ───────────────────────── */

/** Đèn chính có bóng mềm (VSM). size = nửa bề rộng vùng đổ bóng; soft = độ mềm mép bóng. */
export const KeyLight: React.FC<{pos?: V3; target?: V3; intensity?: number; color?: string; size?: number; soft?: number; map?: number}> = ({pos = [4, 7, 5], target = [0, 0, 0], intensity = 3, color = '#ffffff', size = 8, soft = 9, map = 2048}) => {
	const tgt = useMemo(() => new THREE.Object3D(), []);
	useLayoutEffect(() => {
		tgt.position.set(target[0], target[1], target[2]);
		tgt.updateMatrixWorld();
	}, [tgt, target[0], target[1], target[2]]);
	return (
		<>
			<primitive object={tgt} />
			<directionalLight
				position={pos}
				target={tgt}
				intensity={intensity}
				color={color}
				castShadow
				shadow-mapSize={[map, map]}
				shadow-radius={soft}
				shadow-blurSamples={16}
				shadow-bias={-0.0004}
				shadow-camera-left={-size}
				shadow-camera-right={size}
				shadow-camera-top={size}
				shadow-camera-bottom={-size}
				shadow-camera-near={0.5}
				shadow-camera-far={60}
			/>
		</>
	);
};

/** texture "khung cửa sổ": ô sáng + đố cửa tối, mép mềm → dùng làm map cho đèn spot (gobo). */
export const windowGoboCanvas = (cols = 3, rows = 4, bar = 0.16, soft = 10, size = 512) => {
	const c = document.createElement('canvas');
	c.width = c.height = size;
	const g = c.getContext('2d')!;
	g.fillStyle = '#000';
	g.fillRect(0, 0, size, size);
	g.filter = `blur(${soft}px)`;
	g.fillStyle = '#fff';
	const m = size * 0.1;
	const cw = (size - 2 * m) / cols;
	const ch = (size - 2 * m) / rows;
	for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) g.fillRect(m + i * cw + (bar * cw) / 2, m + j * ch + (bar * ch) / 2, cw * (1 - bar), ch * (1 - bar));
	g.filter = 'none';
	return c;
};

/** Nắng xuyên cửa sổ: đèn spot chiếu hình khung cửa (gobo) + đổ bóng. Di chuyển pos/target theo frame để bóng nắng trôi. */
export const WindowLight: React.FC<{pos: V3; target: V3; intensity?: number; color?: string; angle?: number; cols?: number; rows?: number; soft?: number; distance?: number; bar?: number}> = ({pos, target, intensity = 150, color = '#ffd9a8', angle = 0.5, cols = 3, rows = 4, soft = 10, distance = 60, bar = 0.16}) => {
	const tex = useMemo(() => {
		const t = new THREE.CanvasTexture(windowGoboCanvas(cols, rows, bar, soft));
		t.colorSpace = THREE.SRGBColorSpace;
		return t;
	}, [cols, rows, soft, bar]);
	const tgt = useMemo(() => new THREE.Object3D(), []);
	useLayoutEffect(() => {
		tgt.position.set(target[0], target[1], target[2]);
		tgt.updateMatrixWorld();
	}, [tgt, target[0], target[1], target[2]]);
	return (
		<>
			<primitive object={tgt} />
			<spotLight position={pos} target={tgt} map={tex} intensity={intensity} color={color} angle={angle} penumbra={0.25} distance={distance} decay={1.6} castShadow shadow-mapSize={[2048, 2048]} shadow-radius={7} shadow-blurSamples={16} shadow-bias={-0.0005} />
		</>
	);
};

/* ───────────────────────── chữ & texture vẽ bằng canvas ───────────────────────── */

/** true khi font đã nạp xong (để vẽ chữ lên canvas không bị rơi về font mặc định). Đưa vào deps của useCanvasTex. */
let fontsDone = false;
export const useFonts = () => {
	const [ok, setOk] = useState(fontsDone);
	useEffect(() => {
		if (ok) return;
		const h = delayRender('kc2: chờ font cho canvas');
		let alive = true;
		FONTS_READY.catch(() => undefined).then(() => {
			fontsDone = true;
			if (alive) setOk(true);
			continueRender(h);
		});
		return () => {
			alive = false;
		};
	}, [ok]);
	return ok;
};
/** Texture vẽ bằng canvas 2D, vẽ lại khi deps đổi (vd theo frame cho màn hình/đồng hồ). draw nhận (ctx, w, h). */
export const useCanvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, deps: React.DependencyList) => {
	const tex = useMemo(() => {
		const c = document.createElement('canvas');
		c.width = w;
		c.height = h;
		const t = new THREE.CanvasTexture(c);
		t.colorSpace = THREE.SRGBColorSpace;
		t.anisotropy = 8;
		t.generateMipmaps = true;
		t.minFilter = THREE.LinearMipmapLinearFilter;
		return t;
	}, [w, h]);
	useLayoutEffect(() => {
		const g = (tex.image as HTMLCanvasElement).getContext('2d')!;
		g.setTransform(1, 0, 0, 1, 0, 0);
		g.clearRect(0, 0, w, h);
		draw(g, w, h);
		tex.needsUpdate = true;
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [tex, ...deps]);
	return tex;
};

/** ảnh trong public/ làm texture (sRGB). Dùng trong <Stage3D> (ThreeCanvas tự chờ nạp). */
export const useImageTex = (path: string) => {
	const t = useLoader(THREE.TextureLoader, staticFile(path));
	useLayoutEffect(() => {
		t.colorSpace = THREE.SRGBColorSpace;
		t.anisotropy = 8;
		t.needsUpdate = true;
	}, [t]);
	return t;
};

/** chuỗi font cho canvas: font('900', 120) → '900 120px "SFU Futura"' */
export const font = (weight: string | number, px: number, family = 'SFU Futura', italic = false) => `${italic ? 'italic ' : ''}${weight} ${px}px "${family}"`;

/** Mặt phẳng chữ trong không gian 3D (nét, có alpha, chịu DOF). height = chiều cao thế giới của cả khối chữ. */
export const TextPlane: React.FC<{
	lines: {t: string; weight?: number | string; px?: number; color?: string; italic?: boolean; family?: string; ls?: number}[];
	height: number;
	align?: 'center' | 'left';
	lineGap?: number;
	glow?: number; // > 0: phát sáng (emissive) để bloom bắt
	opacity?: number;
	position?: V3;
	rotation?: V3;
	renderOrder?: number;
}> = ({lines, height, align = 'center', lineGap = 1.3, glow = 0, opacity = 1, position, rotation, renderOrder}) => {
	const ok = useFonts();
	const key = JSON.stringify(lines) + align + lineGap;
	const {canvas, aspect} = useMemo(() => {
		const c = document.createElement('canvas');
		const g = c.getContext('2d')!;
		const pad = 24;
		const ms = lines.map((l) => {
			g.font = font(l.weight ?? 900, l.px ?? 160, l.family ?? 'SFU Futura', l.italic);
			return g.measureText(l.t).width + (l.ls ?? 0) * (l.px ?? 160) * l.t.length;
		});
		const W = Math.ceil(Math.max(...ms, 10) + pad * 2);
		const hs = lines.map((l) => (l.px ?? 160) * lineGap);
		const H = Math.ceil(hs.reduce((a, b) => a + b, 0) + pad * 2);
		c.width = W;
		c.height = H;
		let y = pad;
		lines.forEach((l, i) => {
			const px = l.px ?? 160;
			g.font = font(l.weight ?? 900, px, l.family ?? 'SFU Futura', l.italic);
			g.fillStyle = l.color ?? '#fff';
			g.textBaseline = 'alphabetic';
			if (l.ls) (g as unknown as {letterSpacing: string}).letterSpacing = `${l.ls * px}px`;
			else (g as unknown as {letterSpacing: string}).letterSpacing = '0px';
			const x = align === 'center' ? (W - ms[i]) / 2 : pad;
			g.fillText(l.t, x, y + px * 0.92);
			y += hs[i];
		});
		return {canvas: c, aspect: W / H};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [key, ok]);
	const tex = useMemo(() => {
		const t = new THREE.CanvasTexture(canvas);
		t.colorSpace = THREE.SRGBColorSpace;
		t.anisotropy = 8;
		return t;
	}, [canvas]);
	return (
		<mesh position={position} rotation={rotation} renderOrder={renderOrder}>
			<planeGeometry args={[height * aspect, height]} />
			{glow > 0 ? (
				<meshStandardMaterial map={tex} emissiveMap={tex} emissive="#ffffff" emissiveIntensity={glow} transparent alphaTest={0.02} opacity={opacity} roughness={1} metalness={0} side={THREE.DoubleSide} />
			) : (
				<meshBasicMaterial map={tex} transparent alphaTest={0.02} opacity={opacity} toneMapped={false} side={THREE.DoubleSide} />
			)}
		</mesh>
	);
};

/* nhiễu giá trị 2D deterministic + fbm (cho vân gỗ, vải, bê tông…) */
const hash2 = (x: number, y: number, s: number) => {
	const n = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453;
	return n - Math.floor(n);
};
export const vnoise = (x: number, y: number, s = 0) => {
	const xi = Math.floor(x);
	const yi = Math.floor(y);
	const xf = x - xi;
	const yf = y - yi;
	const u = xf * xf * (3 - 2 * xf);
	const v = yf * yf * (3 - 2 * yf);
	const a = hash2(xi, yi, s);
	const b = hash2(xi + 1, yi, s);
	const c = hash2(xi, yi + 1, s);
	const d = hash2(xi + 1, yi + 1, s);
	return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
export const fbm = (x: number, y: number, s = 0, oct = 4) => {
	let v = 0;
	let amp = 0.5;
	let fr = 1;
	for (let i = 0; i < oct; i++) {
		v += amp * vnoise(x * fr, y * fr, s + i * 13);
		amp *= 0.5;
		fr *= 2;
	}
	return v / (1 - 0.5 ** oct);
};
const hex3 = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];

/** Canvas VÂN GỖ thủ tục (thớ chạy dọc trục Y của canvas): vòng năm bị bẻ cong bởi nhiễu + thớ mịn + loang màu.
 *  base/dark = màu gỗ sáng/tối; rings = số vòng năm ngang canvas. Dùng làm map và bumpMap. Tốn ~0.5 s lúc mount → bọc useMemo. */
export const woodCanvas = (base = '#dcab72', dark = '#a06a36', seed = 1, w = 768, h = 1536, rings = 7) => {
	const c = document.createElement('canvas');
	c.width = w;
	c.height = h;
	const g = c.getContext('2d')!;
	const img = g.createImageData(w, h);
	const d = img.data;
	const A = hex3(base);
	const D = hex3(dark);
	for (let y = 0; y < h; y++) {
		const v = y / h;
		for (let x = 0; x < w; x++) {
			const u = x / w;
			const warp = fbm(u * 2.4, v * 1.1, seed, 3) * 0.55 + fbm(u * 9, v * 2.2, seed + 5, 2) * 0.07;
			const rc = u * rings + warp * 9;
			const r = rc - Math.floor(rc);
			const soft = 0.5 - 0.5 * Math.cos(r * Math.PI * 2);
			const ring = (0.55 * soft * soft + 0.45 * r * r * (1 - r * r * r * r)) * (0.55 + 0.45 * vnoise(Math.floor(rc) * 3.7, 0, seed + 9)); // vòng năm mềm, mỗi vòng đậm nhạt khác nhau
			const pores = fbm(u * 260, v * 7, seed + 2, 2); // thớ mịn kéo dài theo chiều dọc
			const tone = fbm(u * 1.6, v * 0.9, seed + 3, 3);
			const k = Math.min(1, Math.max(0, 0.5 * ring + 0.3 * (pores - 0.35) + 0.42 * (tone - 0.35)));
			const i = (y * w + x) * 4;
			d[i] = A[0] + (D[0] - A[0]) * k;
			d[i + 1] = A[1] + (D[1] - A[1]) * k;
			d[i + 2] = A[2] + (D[2] - A[2]) * k;
			d[i + 3] = 255;
		}
	}
	g.putImageData(img, 0, 0);
	return c;
};

/** (bản cũ, vân bằng nét vẽ — giữ để tham khảo) */
export const woodCanvasLines = (base = '#d9a66c', dark = '#a8713a', seed = 1, w = 1024, h = 2048) => {
	const c = document.createElement('canvas');
	c.width = w;
	c.height = h;
	const g = c.getContext('2d')!;
	const grad = g.createLinearGradient(0, 0, w, 0);
	grad.addColorStop(0, base);
	grad.addColorStop(0.5, dark + '55');
	grad.addColorStop(1, base);
	g.fillStyle = base;
	g.fillRect(0, 0, w, h);
	g.fillStyle = grad;
	g.globalAlpha = 0.35;
	g.fillRect(0, 0, w, h);
	// thớ gỗ dọc: nhiều đường lượn, đậm nhạt khác nhau
	for (let i = 0; i < 520; i++) {
		const x0 = rnd(i, seed) * w;
		const amp = 6 + rnd(i, seed + 1) * 26;
		const fr = 0.0015 + rnd(i, seed + 2) * 0.004;
		const ph = rnd(i, seed + 3) * 6.28;
		g.beginPath();
		for (let y = 0; y <= h; y += 16) {
			const x = x0 + Math.sin(y * fr + ph) * amp + Math.sin(y * fr * 3.1 + ph * 2) * amp * 0.25;
			if (y === 0) g.moveTo(x, y);
			else g.lineTo(x, y);
		}
		g.strokeStyle = rnd(i, seed + 4) < 0.7 ? dark : '#fff3dc';
		g.globalAlpha = 0.04 + rnd(i, seed + 5) * 0.16;
		g.lineWidth = 0.6 + rnd(i, seed + 6) * 3.2;
		g.stroke();
	}
	// vân cathedral (vòng elip lồng nhau)
	for (let k = 0; k < 3; k++) {
		const cx = (0.2 + rnd(k, seed + 7) * 0.6) * w;
		const cy = (0.15 + rnd(k, seed + 8) * 0.7) * h;
		for (let r = 0; r < 16; r++) {
			g.beginPath();
			g.ellipse(cx, cy, 14 + r * 13, 90 + r * 70, 0, 0, Math.PI * 2);
			g.strokeStyle = dark;
			g.globalAlpha = 0.1 * (1 - r / 16);
			g.lineWidth = 2.5;
			g.stroke();
		}
	}
	g.globalAlpha = 1;
	return c;
};

/** Canvas giấy/bìa: màu nền + hạt mịn + xơ. */
export const paperCanvas = (base = '#efe7d3', seed = 1, w = 1024, h = 1024, grain = 0.06) => {
	const c = document.createElement('canvas');
	c.width = w;
	c.height = h;
	const g = c.getContext('2d')!;
	g.fillStyle = base;
	g.fillRect(0, 0, w, h);
	const img = g.getImageData(0, 0, w, h);
	const d = img.data;
	for (let i = 0; i < d.length; i += 4) {
		const n = (rnd(i / 4, seed) - 0.5) * 255 * grain;
		d[i] += n;
		d[i + 1] += n;
		d[i + 2] += n;
	}
	g.putImageData(img, 0, 0);
	for (let i = 0; i < 260; i++) {
		g.beginPath();
		const x = rnd(i, seed + 2) * w;
		const y = rnd(i, seed + 3) * h;
		const a = rnd(i, seed + 4) * 6.28;
		const l = 8 + rnd(i, seed + 5) * 30;
		g.moveTo(x, y);
		g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
		g.strokeStyle = rnd(i, seed + 6) < 0.5 ? 'rgba(90,70,40,.10)' : 'rgba(255,255,255,.14)';
		g.lineWidth = 1;
		g.stroke();
	}
	return c;
};

/** canvas → THREE texture (sRGB, lặp) */
export const texFrom = (c: HTMLCanvasElement, repeat: [number, number] = [1, 1]) => {
	const t = new THREE.CanvasTexture(c);
	t.colorSpace = THREE.SRGBColorSpace;
	t.wrapS = t.wrapT = THREE.RepeatWrapping;
	t.repeat.set(repeat[0], repeat[1]);
	t.anisotropy = 8;
	return t;
};

/* ───────────────────────── hình khối ───────────────────────── */

/** hộp bo góc (thân điện thoại, sách, đồng hồ, thẻ dày…) */
export const useRoundedBox = (w: number, h: number, d: number, r: number, seg = 6) => useMemo(() => new RoundedBoxGeometry(w, h, d, seg, r), [w, h, d, r, seg]);

/** tấm bo góc dày (thẻ/poster/màn hình): mặt trước hướng +Z, UV 0..1 trên mặt trước */
export const slabGeometry = (w: number, h: number, r: number, depth = 0.02) => {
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
	const geo = new THREE.ExtrudeGeometry(s, {depth, bevelEnabled: true, bevelThickness: Math.min(0.006, depth / 3), bevelSize: Math.min(0.006, depth / 3), bevelSegments: 3, curveSegments: 12});
	geo.translate(0, 0, -depth);
	const pos = geo.getAttribute('position');
	const uv = geo.getAttribute('uv');
	for (let i = 0; i < pos.count; i++) uv.setXY(i, (pos.getX(i) + w / 2) / w, (pos.getY(i) + h / 2) / h);
	uv.needsUpdate = true;
	geo.computeVertexNormals();
	return geo;
};

/** Bụi/hạt sáng lơ lửng nhiều độ sâu → ra bokeh tròn khi có DOF. box = [rộng, cao, sâu] quanh center. */
export const Dust3D: React.FC<{n?: number; box?: V3; center?: V3; color?: string; size?: number; speed?: number; seed?: number; intensity?: number}> = ({n = 60, box = [8, 10, 10], center = [0, 0, 0], color = '#ffe2bf', size = 0.012, speed = 1, seed = 0, intensity = 1.2}) => {
	const f = useCurrentFrame();
	const geo = useMemo(() => new THREE.SphereGeometry(1, 8, 8), []);
	const mat = useMemo(() => new THREE.MeshBasicMaterial({color: new THREE.Color(color).multiplyScalar(intensity), toneMapped: false}), [color, intensity]);
	const t = (f / 30) * speed;
	return (
		<group position={center}>
			{Array.from({length: n}).map((_, i) => {
				const k = i + seed * 1000;
				const x = (rnd(k, 1) - 0.5) * box[0] + Math.sin(t * (0.2 + rnd(k, 4) * 0.3) + k) * 0.25;
				const y0 = (rnd(k, 2) - 0.5) * box[1] + t * (0.04 + rnd(k, 5) * 0.1);
				const y = ((((y0 + box[1] / 2) % box[1]) + box[1]) % box[1]) - box[1] / 2;
				const z = (rnd(k, 3) - 0.5) * box[2];
				const s = size * (0.5 + rnd(k, 6) * 1.6);
				return <mesh key={i} geometry={geo} material={mat} position={[x, y, z]} scale={s} />;
			})}
		</group>
	);
};

/** mặt phẳng nhận bóng (sàn/bàn/tường). rot mặc định nằm ngang (mặt hướng +Y). */
export const Ground: React.FC<{size?: [number, number]; y?: number; color?: string; map?: THREE.Texture | null; rough?: number; metal?: number; bump?: THREE.Texture | null; bumpScale?: number; rotation?: V3; position?: V3; envI?: number}> = ({size = [40, 40], y = 0, color = '#ffffff', map = null, rough = 0.8, metal = 0, bump = null, bumpScale = 0.4, rotation = [-Math.PI / 2, 0, 0], position, envI = 0.5}) => (
	<mesh rotation={rotation} position={position ?? [0, y, 0]} receiveShadow>
		<planeGeometry args={size} />
		<meshStandardMaterial color={color} map={map ?? undefined} bumpMap={bump ?? undefined} bumpScale={bumpScale} roughness={rough} metalness={metal} envMapIntensity={envI} />
	</mesh>
);

/** Bóng tiếp xúc mềm (blob) đặt ngay dưới vật để vật "bám" mặt bàn. size = [rộng, sâu] thế giới; y = cao hơn mặt bàn 1–2 mm. */
export const ContactBlob: React.FC<{size: [number, number]; position: V3; rotY?: number; opacity?: number; color?: string}> = ({size, position, rotY = 0, opacity = 0.28, color = '#1a0d04'}) => {
	const tex = useMemo(() => {
		const c = document.createElement('canvas');
		c.width = c.height = 256;
		const g = c.getContext('2d')!;
		const gr = g.createRadialGradient(128, 128, 20, 128, 128, 128);
		gr.addColorStop(0, 'rgba(255,255,255,1)');
		gr.addColorStop(0.55, 'rgba(255,255,255,.55)');
		gr.addColorStop(1, 'rgba(255,255,255,0)');
		g.fillStyle = gr;
		g.fillRect(0, 0, 256, 256);
		return new THREE.CanvasTexture(c);
	}, []);
	return (
		<mesh position={position} rotation={[-Math.PI / 2, 0, rotY]} renderOrder={1}>
			<planeGeometry args={size} />
			<meshBasicMaterial color={color} alphaMap={tex} transparent opacity={opacity} depthWrite={false} toneMapped={false} />
		</mesh>
	);
};
/** khoảng cách camera để cụm vật (nửaRộng × nửaCao, đơn vị thế giới) vừa khung, theo fov dọc (độ) và tỉ lệ khung (VW/VH) */
export const fitDist = (halfW: number, halfH: number, fovDeg: number, aspect: number) => {
	const t = Math.tan((fovDeg * Math.PI) / 360);
	return Math.max(halfH / t, halfW / (t * aspect));
};

/** đo bề rộng chữ thật (px) bằng canvas — cho các cảnh "camera bám con trỏ". Gọi sau khi useFonts() = true. */
let measureCtx: CanvasRenderingContext2D | null = null;
export const textWidth = (text: string, cssFont: string) => {
	if (typeof document === 'undefined') return text.length * 20;
	if (!measureCtx) measureCtx = document.createElement('canvas').getContext('2d');
	measureCtx!.font = cssFont;
	return measureCtx!.measureText(text).width;
};