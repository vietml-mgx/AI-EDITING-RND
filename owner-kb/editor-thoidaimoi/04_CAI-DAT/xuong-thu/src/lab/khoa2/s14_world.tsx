// S14 · thế giới three thật: hành lang 4 cổng sáng (sàn nhám-bóng, khung cổng dày, thẻ cấp độ dày, cột, bụi, sương, giấy photo).
// Mọi giá trị động nhận qua props đã tính từ frame ở s14.tsx (không useFrame, không clock).
// GHI CHÚ HIỆU NĂNG: bản đầu dùng 16 RectAreaLight → shader biên dịch ~25 s ở frame đầu (sát ngưỡng timeout 30 s).
// Bản này tự tính phản chiếu bóng của các THANH ĐÈN (đoạn thẳng phát sáng) ngay trong shader của sàn/khối tối bằng một vòng lặp
// (điểm đại diện + GGX của three) → vẫn ra vệt phản chiếu kéo dài trên sàn nhám-bóng, mà chỉ còn 5 đèn điểm + 1 đèn rọi.
import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {useThree} from '@react-three/fiber';
import {Bloom, DepthOfField, EffectComposer, ToneMapping, Vignette} from '@react-three/postprocessing';
import {ToneMappingMode} from 'postprocessing';
import * as THREE from 'three';
import {PostFxSync} from '../../motion/postfx';
import {rnd} from './kit';
import {font, paperCanvas, slabGeometry, useCanvasTex, useFonts, useImageTex, useRoundedBox} from './kit3d';
import {GAP, LV, gz, type Lay, type V3} from './s14_path';

/* ───────────── không khí: sương + nền đổi màu theo vùng ───────────── */
export const Atmos: React.FC<{color: string; density: number}> = ({color, density}) => {
	const {scene} = useThree();
	const fog = useMemo(() => new THREE.FogExp2('#000000', 0.03), []);
	useLayoutEffect(() => {
		fog.color.set(color);
		fog.density = density;
		scene.fog = fog;
		if (scene.background instanceof THREE.Color) scene.background.set(color);
		else scene.background = new THREE.Color(color);
	}, [scene, fog, color, density]);
	return null;
};

/* ───────────── ống kính: DOF (đổi nét không dựng lại effect) + bloom + vignette + ACES ───────────── */
export const Lens: React.FC<{focus: number; range: number; bokeh?: number; bloom?: number; vig?: number}> = ({focus, range, bokeh = 4.5, bloom = 0.9, vig = 0.62}) => (
	<>
		<EffectComposer multisampling={4}>
			<DepthOfField focusDistance={focus} focusRange={range} bokehScale={bokeh} resolutionScale={1} />
			<Bloom luminanceThreshold={1.0} luminanceSmoothing={0.2} intensity={bloom} mipmapBlur radius={0.82} />
			<Vignette offset={0.26} darkness={vig} />
			<ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
		</EffectComposer>
		<PostFxSync />
	</>
);

/* ───────────── thanh đèn: phản chiếu bóng tự tính trong shader ───────────── */
const NBAR = 20; // mỗi cổng: 2 thanh đứng + thanh trên + 2 dải ngang của thẻ
const BARU = {
	s14A: {value: Array.from({length: NBAR}, () => new THREE.Vector3())},
	s14B: {value: Array.from({length: NBAR}, () => new THREE.Vector3())},
	s14C: {value: Array.from({length: NBAR}, () => new THREE.Vector3())},
	s14W: {value: new Array<number>(NBAR).fill(0.1)},
};
const BAR_DECL = /* glsl */ `
#define S14_NBAR ${NBAR}
uniform vec3 s14A[ S14_NBAR ];
uniform vec3 s14B[ S14_NBAR ];
uniform vec3 s14C[ S14_NBAR ];
uniform float s14W[ S14_NBAR ];
uniform float s14Gain;
`;
const BAR_LOOP = /* glsl */ `
{
	vec3 s14R = reflect( - geometryViewDir, geometryNormal );
	float s14al = max( material.roughness * material.roughness, 0.003 );
	for ( int i = 0; i < S14_NBAR; i ++ ) {
		vec3 s14c = s14C[ i ];
		if ( s14c.r + s14c.g + s14c.b < 0.0005 ) continue;
		vec3 L0 = s14A[ i ] - geometryPosition;
		vec3 Ld = s14B[ i ] - s14A[ i ];
		float RdL = dot( s14R, Ld );
		float den = dot( Ld, Ld ) - RdL * RdL;
		float tt = clamp( ( dot( s14R, L0 ) * RdL - dot( L0, Ld ) ) / max( den, 0.0001 ), 0.0, 1.0 );
		vec3 Lv = L0 + tt * Ld; // điểm trên thanh đèn gần tia phản xạ nhất
		float dd = max( length( Lv ), 0.05 );
		vec3 Ln = Lv / dd;
		float NoL = saturate( dot( geometryNormal, Ln ) );
		// thanh đèn có bề dày → nới thuỳ phản xạ theo góc nhìn thấy của nó (vệt mềm, không thành "kim")
		PhysicalMaterial s14m = material;
		float s14aw = saturate( s14al + s14W[ i ] / ( 1.6 * dd ) );
		s14m.roughness = sqrt( s14aw );
		float nrm = s14al / saturate( s14al + 0.22 * length( Ld ) / dd );
		reflectedLight.directSpecular += s14Gain * s14c * BRDF_GGX( Ln, geometryViewDir, geometryNormal, s14m ) * ( NoL * nrm / ( 0.6 + dd * dd ) );
	}
}
`;
const withBars = <T extends THREE.MeshStandardMaterial>(m: T, gain = 1): T => {
	m.onBeforeCompile = (sh) => {
		sh.uniforms.s14A = BARU.s14A;
		sh.uniforms.s14B = BARU.s14B;
		sh.uniforms.s14C = BARU.s14C;
		sh.uniforms.s14W = BARU.s14W;
		sh.uniforms.s14Gain = {value: gain};
		sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\n${BAR_DECL}`).replace('#include <lights_fragment_begin>', `#include <lights_fragment_begin>\n${BAR_LOOP}`);
	};
	m.customProgramCacheKey = () => 's14bars';
	return m;
};
/** khối tối bóng dùng chung (khung cổng, cột, khay, dây treo) → chỉ 1 chương trình shader */
let darkM: THREE.MeshStandardMaterial | null = null;
const dark = () => (darkM ??= withBars(new THREE.MeshStandardMaterial({color: '#17131c', roughness: 0.33, metalness: 0.72, envMapIntensity: 0.6}), 0.5));

/** đặt các thanh đèn (toạ độ thế giới → không gian nhìn) cho frame hiện tại. Đặt SAU <CamRig> trong cây. */
export const Bars: React.FC<{lay: Lay; on: number[]; flips: number[]; f: number}> = ({lay, on, flips, f}) => {
	const {camera} = useThree();
	const cols = useMemo(() => LV.map((l) => ({bar: new THREE.Color(l.c).lerp(new THREE.Color(l.hot), 0.35), card: new THREE.Color(l.c)})), []);
	useLayoutEffect(() => {
		camera.updateMatrixWorld();
		const inv = camera.matrixWorldInverse;
		const {gw, gh, dep, cw, ch, cy} = lay;
		let i = 0;
		const put = (ax: number, ay: number, az: number, bx: number, by: number, bz: number, c: THREE.Color, gain: number, w: number) => {
			BARU.s14A.value[i].set(ax, ay, az).applyMatrix4(inv);
			BARU.s14B.value[i].set(bx, by, bz).applyMatrix4(inv);
			BARU.s14C.value[i].set(c.r * gain, c.g * gain, c.b * gain);
			BARU.s14W.value[i] = w;
			i++;
		};
		for (let k = 0; k < 4; k++) {
			const z = gz(k) + dep / 2 + 0.05;
			const x = gw / 2 + 0.075;
			const o = on[k];
			put(-x, 0.04, z, -x, gh, z, cols[k].bar, 44 * o, 0.26);
			put(x, 0.04, z, x, gh, z, cols[k].bar, 44 * o, 0.26);
			put(-x, gh + 0.075, z, x, gh + 0.075, z, cols[k].bar, 30 * o, 0.26);
			for (const q of [-1, 1]) {
				const r = gh - cy + (q * ch) / 4;
				const y = gh - r * Math.cos(flips[k]);
				const zz = gz(k) - r * Math.sin(flips[k]) + 0.05;
				put(-cw * 0.42, y, zz, cw * 0.42, y, zz, cols[k].card, 15 * o, ch * 0.5);
			}
		}
	}, [camera, lay, cols, f, on[0], on[1], on[2], on[3], flips[0], flips[1], flips[2]]);
	return null;
};

/* ───────────── sàn: đá tối đánh bóng dở, có mạch ghép ───────────── */
const hsh = (x: number, y: number, s: number) => {
	const n = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453;
	return n - Math.floor(n);
};
/** nhiễu giá trị lặp được (chu kỳ per ô lưới) */
const tnoise = (x: number, y: number, per: number, s: number) => {
	const xi = Math.floor(x);
	const yi = Math.floor(y);
	const xf = x - xi;
	const yf = y - yi;
	const u = xf * xf * (3 - 2 * xf);
	const v = yf * yf * (3 - 2 * yf);
	const w = (n: number) => ((n % per) + per) % per;
	const a = hsh(w(xi), w(yi), s);
	const b = hsh(w(xi + 1), w(yi), s);
	const c = hsh(w(xi), w(yi + 1), s);
	const d = hsh(w(xi + 1), w(yi + 1), s);
	return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const tfbm = (u: number, v: number, base: number, s: number, oct: number) => {
	let val = 0;
	let amp = 0.5;
	let fr = base;
	let norm = 0;
	for (let i = 0; i < oct; i++) {
		val += amp * tnoise(u * fr, v * fr, fr, s + i * 13);
		norm += amp;
		amp *= 0.5;
		fr *= 2;
	}
	return val / norm;
};
const SLAB = 3.5; // cạnh 1 tấm đá (đơn vị thế giới); texture chứa 2×2 tấm
const floorMaps = (rep: [number, number]) => {
	const N = 512;
	const mk = () => {
		const c = document.createElement('canvas');
		c.width = c.height = N;
		return c;
	};
	const cA = mk();
	const cR = mk();
	const cB = mk();
	const gA = cA.getContext('2d')!;
	const gR = cR.getContext('2d')!;
	const gB = cB.getContext('2d')!;
	const iA = gA.createImageData(N, N);
	const iR = gR.createImageData(N, N);
	const iB = gB.createImageData(N, N);
	for (let y = 0; y < N; y++) {
		for (let x = 0; x < N; x++) {
			const u = x / N;
			const v = y / N;
			const blot = tfbm(u, v, 3, 1, 5); // loang lớn: chỗ bóng, chỗ nhám
			const fine = tfbm(u, v, 56, 5, 2); // hạt mịn
			const du = Math.min(u % 0.5, 0.5 - (u % 0.5)) * N;
			const dv = Math.min(v % 0.5, 0.5 - (v % 0.5)) * N;
			const seam = Math.max(0, 1 - Math.min(du, dv) / 1.7); // mạch ghép
			const rough = Math.min(0.96, Math.max(0.1, 0.14 + 0.52 * blot + 0.14 * (fine - 0.5) + 0.4 * seam));
			const alb = 0.78 + 0.44 * blot - 0.55 * seam;
			const bump = Math.min(1, Math.max(0, 0.5 + 0.3 * (fine - 0.5) + 0.3 * (blot - 0.5) - 0.5 * seam));
			const i = (y * N + x) * 4;
			iA.data[i] = 58 * alb;
			iA.data[i + 1] = 47 * alb;
			iA.data[i + 2] = 68 * alb;
			iA.data[i + 3] = 255;
			iR.data[i] = iR.data[i + 1] = iR.data[i + 2] = rough * 255;
			iR.data[i + 3] = 255;
			iB.data[i] = iB.data[i + 1] = iB.data[i + 2] = bump * 255;
			iB.data[i + 3] = 255;
		}
	}
	gA.putImageData(iA, 0, 0);
	gR.putImageData(iR, 0, 0);
	gB.putImageData(iB, 0, 0);
	const tex = (c: HTMLCanvasElement, srgb: boolean) => {
		const t = new THREE.CanvasTexture(c);
		t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
		t.wrapS = t.wrapT = THREE.RepeatWrapping;
		t.repeat.set(rep[0], rep[1]);
		t.anisotropy = 8;
		return t;
	};
	return {map: tex(cA, true), rough: tex(cR, false), bump: tex(cB, false)};
};

export const Floor: React.FC = () => {
	const W = 84;
	const D = 154;
	const mat = useMemo(() => {
		const m = floorMaps([W / (SLAB * 2), D / (SLAB * 2)]);
		return withBars(new THREE.MeshStandardMaterial({map: m.map, roughnessMap: m.rough, roughness: 1, metalness: 0, bumpMap: m.bump, bumpScale: 0.35, envMapIntensity: 0.1}), 1);
	}, []);
	return (
		<mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -21]} material={mat}>
			<planeGeometry args={[W, D]} />
		</mesh>
	);
};

/* ───────────── cổng: khung dày tối + viền LED + đèn thật hắt sàn ───────────── */
const once = <T,>(make: () => T) => {
	let v: T | null = null;
	return () => (v ??= make());
};
const haloTex = once(() => {
	const c = document.createElement('canvas');
	c.width = c.height = 256;
	const g = c.getContext('2d')!;
	const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
	gr.addColorStop(0, 'rgba(255,255,255,1)');
	gr.addColorStop(0.35, 'rgba(255,255,255,.42)');
	gr.addColorStop(0.7, 'rgba(255,255,255,.1)');
	gr.addColorStop(1, 'rgba(255,255,255,0)');
	g.fillStyle = gr;
	g.fillRect(0, 0, 256, 256);
	return new THREE.CanvasTexture(c);
});
/** dải sáng trong lòng khung: sáng ở giữa, tối dần về 2 mép (như máng đèn có tấm tán sáng) */
const troughTex = once(() => {
	const c = document.createElement('canvas');
	c.width = 128;
	c.height = 8;
	const g = c.getContext('2d')!;
	const gr = g.createLinearGradient(0, 0, 128, 0);
	gr.addColorStop(0, 'rgb(28,28,28)');
	gr.addColorStop(0.36, 'rgb(120,120,120)');
	gr.addColorStop(0.5, 'rgb(255,255,255)');
	gr.addColorStop(0.64, 'rgb(120,120,120)');
	gr.addColorStop(1, 'rgb(28,28,28)');
	g.fillStyle = gr;
	g.fillRect(0, 0, 128, 8);
	const t = new THREE.CanvasTexture(c);
	t.colorSpace = THREE.SRGBColorSpace;
	return t;
});

export const Gate: React.FC<{k: number; on: number; lay: Lay}> = ({k, on, lay}) => {
	const {gw, gh, bar, dep} = lay;
	const lv = LV[k];
	const sideGeo = useRoundedBox(bar, gh + bar, dep, 0.035, 4);
	const topGeo = useRoundedBox(gw + 2 * bar, bar, dep, 0.035, 4);
	const body = dark();
	const led = useMemo(() => new THREE.MeshBasicMaterial({toneMapped: false, fog: false}), []);
	const inner = useMemo(() => new THREE.MeshBasicMaterial({map: troughTex(), toneMapped: false}), []);
	const halo = useMemo(() => new THREE.MeshBasicMaterial({map: haloTex(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false}), []);
	const base = useMemo(() => new THREE.Color(lv.c), [lv.c]);
	const hot = useMemo(() => new THREE.Color(lv.c).lerp(new THREE.Color(lv.hot), 0.55), [lv.c, lv.hot]);
	useLayoutEffect(() => {
		led.color.copy(hot).multiplyScalar(0.012 + 3.4 * on);
		inner.color.copy(base).lerp(hot, 0.3).multiplyScalar(0.01 + 1.5 * on);
		halo.color.copy(base).multiplyScalar(0.085 * on);
	}, [led, inner, halo, base, hot, on]);
	const zf = dep / 2 + 0.006; // mặt trước khung
	const e = 0.075; // viền LED cách mép trong
	const lw = 0.055; // bề rộng viền LED
	return (
		<group position={[0, 0, gz(k)]}>
			<mesh geometry={sideGeo} material={body} position={[-(gw + bar) / 2, (gh + bar) / 2, 0]} />
			<mesh geometry={sideGeo} material={body} position={[(gw + bar) / 2, (gh + bar) / 2, 0]} />
			<mesh geometry={topGeo} material={body} position={[0, gh + bar / 2, 0]} />
			<mesh material={body} position={[0, 0.025, 0]}>
				<boxGeometry args={[gw, 0.05, dep]} />
			</mesh>
			{/* viền LED mặt trước (bắt bloom) */}
			<mesh material={led} position={[-(gw / 2 + e), gh / 2 + e / 2, zf]}>
				<boxGeometry args={[lw, gh + e, 0.014]} />
			</mesh>
			<mesh material={led} position={[gw / 2 + e, gh / 2 + e / 2, zf]}>
				<boxGeometry args={[lw, gh + e, 0.014]} />
			</mesh>
			<mesh material={led} position={[0, gh + e, zf]}>
				<boxGeometry args={[gw + 2 * e + lw, lw, 0.014]} />
			</mesh>
			<mesh material={led} position={[0, 0.058, dep / 2 - 0.03]}>
				<boxGeometry args={[gw, 0.022, 0.03]} />
			</mesh>
			{/* lòng khung: máng đèn dịu (thấy rõ khi máy lao qua) */}
			<mesh material={inner} position={[-gw / 2 + 0.003, gh / 2, 0]} rotation={[0, Math.PI / 2, 0]}>
				<planeGeometry args={[dep * 0.9, gh]} />
			</mesh>
			<mesh material={inner} position={[gw / 2 - 0.003, gh / 2, 0]} rotation={[0, -Math.PI / 2, 0]}>
				<planeGeometry args={[dep * 0.9, gh]} />
			</mesh>
			<mesh material={inner} position={[0, gh - 0.003, 0]} rotation={[Math.PI / 2, 0, -Math.PI / 2]}>
				<planeGeometry args={[dep * 0.9, gw]} />
			</mesh>
			{/* quầng sương quanh cổng */}
			<mesh material={halo} position={[0, gh * 0.5, -0.5]}>
				<planeGeometry args={[gw + 9, gh + 8]} />
			</mesh>
			{/* đèn điểm thật: vũng sáng màu trên sàn trước cổng + hắt lên cột, thẻ */}
			<pointLight color={lv.c} intensity={46 * on} distance={17} decay={2} position={[0, 0.9, 1.5]} />
		</group>
	);
};

/* ───────────── thẻ cấp độ: tấm dày treo trong cổng, badge PNG trên nền màu cấp độ ───────────── */
const drawFace = (g: CanvasRenderingContext2D, w: number, h: number, k: number, img: CanvasImageSource | null, r: number) => {
	const lv = LV[k];
	const gr = g.createLinearGradient(0, 0, w * 0.75, h);
	gr.addColorStop(0, lv.c);
	gr.addColorStop(1, lv.c2);
	g.fillStyle = gr;
	g.fillRect(0, 0, w, h);
	const hl = g.createRadialGradient(w * 0.22, h * 0.08, 0, w * 0.22, h * 0.08, w * 0.85);
	hl.addColorStop(0, 'rgba(255,255,255,.13)');
	hl.addColorStop(1, 'rgba(255,255,255,0)');
	g.fillStyle = hl;
	g.fillRect(0, 0, w, h);
	// hạt giấy in
	for (let i = 0; i < 12000; i++) {
		g.fillStyle = rnd(i, 3) < 0.5 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.07)';
		g.fillRect(rnd(i, 1) * w, rnd(i, 2) * h, 2, 2);
	}
	// số cấp độ lớn, chìm
	g.textAlign = 'right';
	g.textBaseline = 'alphabetic';
	g.font = font(900, Math.round(h * 0.7));
	g.fillStyle = 'rgba(255,255,255,.07)';
	g.fillText(`0${k + 1}`, w - 36, h * 0.79);
	// nhãn
	g.textAlign = 'left';
	g.font = font(700, 62);
	(g as unknown as {letterSpacing: string}).letterSpacing = '10px';
	g.fillStyle = 'rgba(255,255,255,.94)';
	g.fillText(`CẤP ĐỘ 0${k + 1} / 04`, 84, 142);
	(g as unknown as {letterSpacing: string}).letterSpacing = '0px';
	// badge
	if (img) {
		const bw = w * 0.8;
		const bh = bw / lv.ar;
		g.save();
		g.shadowColor = 'rgba(0,0,0,.28)';
		g.shadowBlur = 26;
		g.shadowOffsetY = 12;
		g.drawImage(img, (w - bw) / 2, h * 0.54 - bh / 2, bw, bh);
		g.restore();
	}
	// thanh tiến độ 4 đoạn
	const x0 = 84;
	const bwid = (w - 2 * x0 - 3 * 18) / 4;
	for (let i = 0; i < 4; i++) {
		g.fillStyle = i <= k ? 'rgba(255,255,255,.95)' : 'rgba(255,255,255,.26)';
		g.beginPath();
		g.roundRect(x0 + i * (bwid + 18), h - 104, bwid, 12, 6);
		g.fill();
	}
	// viền sáng (cả mép bên của tấm lấy màu này)
	g.strokeStyle = 'rgba(255,255,255,.6)';
	g.lineWidth = 7;
	g.beginPath();
	g.roundRect(4, 4, w - 8, h - 8, r - 4);
	g.stroke();
};

export const Card: React.FC<{k: number; on: number; flip: number; sway: number; lay: Lay}> = ({k, on, flip, sway, lay}) => {
	const {cw, ch, cy, gh} = lay;
	const lv = LV[k];
	const ok = useFonts();
	const img = useImageTex(lv.img);
	const TW = 1500;
	const TH = Math.round((TW * ch) / cw);
	const rad = 0.13;
	const face = useCanvasTex(TW, TH, (g, w, h) => drawFace(g, w, h, k, (img.image as CanvasImageSource) ?? null, (rad / cw) * TW), [ok, img, k]);
	face.anisotropy = 16;
	const slab = useMemo(() => slabGeometry(cw, ch, rad, 0.09), [cw, ch]);
	const rimGeo = useMemo(() => slabGeometry(cw + 0.07, ch + 0.07, rad + 0.035, 0.03), [cw, ch]);
	const rim = useMemo(() => new THREE.MeshBasicMaterial({toneMapped: false}), []);
	const hot = useMemo(() => new THREE.Color(lv.c).lerp(new THREE.Color(lv.hot), 0.6), [lv.c, lv.hot]);
	useLayoutEffect(() => {
		rim.color.copy(hot).multiplyScalar(0.01 + 2.3 * on);
	}, [rim, hot, on]);
	const drop = gh - (cy + ch / 2); // dây treo
	const lit = Math.min(1.25, on);
	const dv = 0.1 + 0.9 * Math.min(1, on); // chưa bật đèn thì thẻ chìm trong tối
	const dim: V3 = [dv, dv, dv];
	return (
		<group position={[0, gh, gz(k)]} rotation={[flip, 0, 0]}>
			<group rotation={[0, sway * 0.05, sway * 0.012]}>
				<mesh material={dark()} position={[-cw * 0.36, -drop / 2, -0.045]}>
					<cylinderGeometry args={[0.014, 0.014, drop + 0.1, 8]} />
				</mesh>
				<mesh material={dark()} position={[cw * 0.36, -drop / 2, -0.045]}>
					<cylinderGeometry args={[0.014, 0.014, drop + 0.1, 8]} />
				</mesh>
				<group position={[0, -(gh - cy), 0]}>
					<mesh geometry={slab}>
						<meshStandardMaterial map={face} emissiveMap={face} emissive="#ffffff" emissiveIntensity={0.01 + 0.44 * lit} color={dim} roughness={0.42} metalness={0} envMapIntensity={0.5} />
					</mesh>
					<mesh geometry={rimGeo} material={rim} position={[0, 0, -0.03]} />
				</group>
			</group>
		</group>
	);
};

/* ───────────── đèn rọi ấm (đi theo cổng đang đọc): cho mặt thẻ và khung có khối ───────────── */
export const KeySpot: React.FC<{pos: V3; target: V3; intensity: number}> = ({pos, target, intensity}) => {
	const tgt = useMemo(() => new THREE.Object3D(), []);
	useLayoutEffect(() => {
		tgt.position.set(target[0], target[1], target[2]);
		tgt.updateMatrixWorld();
	}, [tgt, target[0], target[1], target[2]]);
	return (
		<>
			<primitive object={tgt} />
			<spotLight position={pos} target={tgt} color="#ffe6cc" intensity={intensity} angle={0.36} penumbra={0.95} distance={40} decay={2} />
		</>
	);
};

/* ───────────── bụi sáng gắn thế giới (instanced) — kéo vệt theo tốc độ máy ───────────── */
export const Motes: React.FC<{f: number; speed: number; cam: V3; gain?: number; n?: number; spread?: number}> = ({f, speed, cam, gain = 1, n = 460, spread = 8}) => {
	const ref = useRef<THREE.InstancedMesh>(null);
	const geo = useMemo(() => new THREE.SphereGeometry(1, 8, 6), []);
	const mat = useMemo(() => new THREE.MeshBasicMaterial({toneMapped: false}), []);
	useLayoutEffect(() => {
		const m = ref.current;
		if (!m) return;
		const c = new THREE.Color();
		const warm = new THREE.Color('#ffe2c4');
		for (let i = 0; i < n; i++) {
			const z = 27 - rnd(i, 3) * 88;
			const k = Math.min(3, Math.max(0, Math.round((-z + 4) / GAP)));
			// đa số hạt mờ nhạt, vài hạt sáng hẳn → ra bokeh có lớp lang chứ không thành "tuyết"
			c.set(LV[k].hot).lerp(warm, 0.3 + 0.5 * rnd(i, 8)).multiplyScalar(0.16 + 1.7 * rnd(i, 9) ** 3);
			m.setColorAt(i, c);
		}
		if (m.instanceColor) m.instanceColor.needsUpdate = true;
	}, [n]);
	useLayoutEffect(() => {
		const m = ref.current;
		if (!m) return;
		const o = new THREE.Object3D();
		const t = f / 30;
		const stretch = 1 + Math.min(40, speed * 16);
		for (let i = 0; i < n; i++) {
			const x = (rnd(i, 1) - 0.5) * spread + Math.sin(t * (0.2 + rnd(i, 4) * 0.3) + i) * 0.22;
			const H = 5.6;
			const y0 = rnd(i, 2) * H + t * (0.03 + rnd(i, 5) * 0.07);
			const y = 0.12 + (y0 % H);
			const z = 27 - rnd(i, 3) * 88 + Math.cos(t * (0.15 + rnd(i, 6) * 0.2) + i * 1.7) * 0.2;
			// hạt sát ống kính thu nhỏ dần về 0 (tránh đĩa bokeh khổng lồ mép cứng)
			const d = Math.hypot(x - cam[0], y - cam[1], z - cam[2]);
			const near = Math.min(1, Math.max(0, (d - 1.5) / 3));
			const s = (0.006 + rnd(i, 7) ** 2 * 0.024) * gain * near * near * (3 - 2 * near);
			o.position.set(x, y, z);
			o.scale.set(s, s, s * stretch);
			o.updateMatrix();
			m.setMatrixAt(i, o.matrix);
		}
		m.instanceMatrix.needsUpdate = true;
	}, [f, speed, gain, n, spread, cam[0], cam[1], cam[2]]);
	return <instancedMesh ref={ref} args={[geo, mat, n]} frustumCulled={false} />;
};

/* ───────────── hàng cột hai bên hành lang: khối tối bóng bắt ánh đèn cổng + khe sáng mảnh theo màu vùng ───────────── */
const PIL_Z = Array.from({length: 14}, (_, j) => 11.67 - 4.667 * j);
export const Pillars: React.FC<{lay: Lay; on: number[]; slit?: number}> = ({lay, on, slit = 1}) => {
	const H = lay.gh + 2.8;
	const geo = useRoundedBox(0.36, H, 0.36, 0.035, 3);
	const slits = useMemo(() => LV.map(() => new THREE.MeshBasicMaterial({toneMapped: false})), []);
	useLayoutEffect(() => {
		LV.forEach((lv, k) => slits[k].color.set(lv.c).lerp(new THREE.Color(lv.hot), 0.4).multiplyScalar(0.01 + 0.8 * slit * Math.min(1.3, on[k])));
	}, [slits, slit, on[0], on[1], on[2], on[3]]);
	return (
		<>
			{PIL_Z.map((z, j) => {
				const k = Math.min(3, Math.max(0, Math.floor(-z / GAP + 1)));
				return [-1, 1].map((s) => (
					<group key={`${j}${s}`} position={[s * lay.px, 0, z]}>
						<mesh geometry={geo} material={dark()} position={[0, H / 2, 0]} />
						<mesh material={slits[k]} position={[-s * 0.183, H * 0.45, 0]}>
							<boxGeometry args={[0.012, H * 0.82, 0.028]} />
						</mesh>
					</group>
				));
			})}
		</>
	);
};

/* ───────────── mở cảnh: khay máy photocopy + tờ giấy chạy ra TRẮNG TRƠN ───────────── */
const drawPaper = (W: number, H: number) => {
	const c = paperCanvas('#f2ede1', 7, W, H, 0.05);
	const g = c.getContext('2d')!;
	// vệt trục lăn mờ
	for (let i = 0; i < 7; i++) {
		g.fillStyle = `rgba(60,60,70,${(0.012 + rnd(i, 21) * 0.02).toFixed(3)})`;
		g.fillRect(0, rnd(i, 22) * H, W, 3 + rnd(i, 23) * 9);
	}
	// khung nét đứt: chỗ lẽ ra là logo
	const fw = W * 0.72;
	const fh = (fw * 730) / 1203;
	const fx = (W - fw) / 2;
	const fy = H * 0.3;
	g.strokeStyle = 'rgba(40,40,50,.5)';
	g.lineWidth = 3;
	g.setLineDash([16, 12]);
	g.strokeRect(fx, fy, fw, fh);
	g.setLineDash([]);
	// dấu chữ thập ở tâm khung
	g.beginPath();
	g.moveTo(W / 2 - 16, fy + fh / 2);
	g.lineTo(W / 2 + 16, fy + fh / 2);
	g.moveTo(W / 2, fy + fh / 2 - 16);
	g.lineTo(W / 2, fy + fh / 2 + 16);
	g.strokeStyle = 'rgba(40,40,50,.35)';
	g.lineWidth = 2;
	g.stroke();
	// nhãn mono
	g.fillStyle = '#17171c';
	g.fillRect(fx, H * 0.115, 22, 22);
	g.font = font(700, 50, 'JetBrains Mono');
	g.textBaseline = 'alphabetic';
	g.fillText('BẢN SAO 01', fx + 38, H * 0.115 + 24);
	// vài đốm mực
	for (let i = 0; i < 22; i++) {
		g.fillStyle = `rgba(30,30,40,${(0.1 + rnd(i, 31) * 0.25).toFixed(2)})`;
		g.beginPath();
		g.arc(rnd(i, 32) * W, rnd(i, 33) * H, 0.8 + rnd(i, 34) * 1.8, 0, 6.3);
		g.fill();
	}
	return c;
};

export const CopyTray: React.FC<{lay: Lay; feed: number; shake: number; glow: number; sink?: number}> = ({lay, feed, shake, glow, sink = 0}) => {
	const ok = useFonts();
	const {pos, tilt, w, h} = lay.paper;
	const tex = useMemo(() => {
		const t = new THREE.CanvasTexture(drawPaper(724, Math.round((724 * h) / w)));
		t.colorSpace = THREE.SRGBColorSpace;
		t.anisotropy = 8;
		return t;
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [ok, w, h]);
	const sheet = useMemo(() => slabGeometry(w, h, 0.012, 0.004), [w, h]);
	const tray = useRoundedBox(w + 0.34, 0.05, h + 1.2, 0.02, 4);
	const rail = useRoundedBox(0.035, 0.06, h + 1.2, 0.012, 3);
	return (
		<group position={[pos[0], pos[1] - sink, pos[2]]} rotation={[tilt - Math.PI / 2, 0, 0]}>
			{/* khay: nhựa đen bóng (sink: khay tụt khỏi khung khi máy cất cánh lao đi) */}
			<mesh geometry={tray} material={dark()} rotation={[Math.PI / 2, 0, 0]} position={[0, -0.35, -0.034]} />
			{[-1, 1].map((s) => (
				<mesh key={s} geometry={rail} material={dark()} rotation={[Math.PI / 2, 0, 0]} position={[s * (w / 2 + 0.06), -0.35, 0.012]} />
			))}
			{/* tờ giấy: trượt dọc khay từ dưới mép khung lên */}
			<mesh geometry={sheet} position={[shake * 0.004, -(1 - feed) * (h + 0.5), 0.006 + Math.abs(shake) * 0.002]}>
				<meshStandardMaterial map={tex} emissiveMap={tex} emissive="#ffffff" emissiveIntensity={0.05 + 0.5 * glow} roughness={0.92} metalness={0} envMapIntensity={0.5} />
			</mesh>
		</group>
	);
};
