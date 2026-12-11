// S11 · đạo cụ treo (three thật): chữ khối (biển treo), dây thẳng/dây xoắn, X MagentX, clapper kem sọc màu, đĩa CD,
// poster cam (S1), đồng hồ LED 02:00 (S6), tường teal có hoạ tiết, chùm đèn rọi + vũng sáng. (Điện thoại S5 là lớp DOM nhoè ở s11_scene.)
// Mọi texture vẽ bằng canvas (không tải gì), ngẫu nhiên qua rnd(); mọi chuyển động do cảnh truyền vào theo frame.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {xGeometry} from '../../motion/brandX';
import {rnd} from './kit';
import {type V3, fbm, font, paperCanvas, slabGeometry, useRoundedBox} from './kit3d';

const TAU = Math.PI * 2;
const mkTex = (c: HTMLCanvasElement, aniso = 8) => {
	const t = new THREE.CanvasTexture(c);
	t.colorSpace = THREE.SRGBColorSpace;
	t.anisotropy = aniso;
	t.generateMipmaps = true;
	t.minFilter = THREE.LinearMipmapLinearFilter;
	return t;
};
const mkCanvas = (w: number, h: number) => {
	const c = document.createElement('canvas');
	c.width = w;
	c.height = h;
	return [c, c.getContext('2d')!] as const;
};

/* ───────────────────────── chữ: canvas → tấm → khối nhiều lớp ───────────────────────── */

export type TC = {canvas: HTMLCanvasElement; px: number; W: number; H: number; cx: number; cy: number; adv: number; cap: number};
/** Vẽ 1 dòng chữ Futura lên canvas vừa khít (chừa dấu chồng/dấu nặng). Gốc neo = giữa bề ngang, giữa chiều cao chữ hoa. */
// LƯU Ý NÉT CHỮ: trong bộ SFU Futura, 700 (Bold) mới là nét DÀY + BÈ NGANG nhất; 900 (Heavy) mảnh hơn Bold (đúng như Futura gốc).
export const textCanvas = (text: string, px: number, weight: number | string = 700, ls = -0.02, color = '#fff', italic = false): TC => {
	const [c, g] = mkCanvas(8, 8);
	const setup = () => {
		g.font = font(weight, px, 'SFU Futura', italic);
		(g as unknown as {letterSpacing: string}).letterSpacing = `${(ls * px).toFixed(2)}px`;
		g.textBaseline = 'alphabetic';
	};
	setup();
	const m = g.measureText(text);
	const adv = m.width - ls * px;
	const cap = g.measureText('H').actualBoundingBoxAscent;
	const pad = Math.ceil(px * 0.1);
	const asc = Math.max(m.actualBoundingBoxAscent, cap);
	const desc = Math.max(0, m.actualBoundingBoxDescent);
	const left = Math.max(0, m.actualBoundingBoxLeft);
	const W = Math.ceil(left + Math.max(m.actualBoundingBoxRight, adv) + pad * 2);
	const H = Math.ceil(asc + desc + pad * 2);
	c.width = W;
	c.height = H;
	setup();
	g.fillStyle = color;
	const ox = pad + left;
	const oy = pad + asc;
	g.fillText(text, ox, oy);
	return {canvas: c, px, W, H, cx: ox + adv / 2, cy: oy - cap / 2, adv, cap};
};
/** bề rộng (đơn vị em) của chuỗi theo đúng font/letter-spacing của textCanvas */
export const advEm = (text: string, weight: number | string = 700, ls = -0.02) => {
	const [, g] = mkCanvas(8, 8);
	g.font = font(weight, 200);
	(g as unknown as {letterSpacing: string}).letterSpacing = `${(ls * 200).toFixed(2)}px`;
	return g.measureText(text).width / 200;
};

/** Chữ KHỐI trong không gian: nhiều lớp tấm chữ xếp lùi (alphaTest → ghi depth, đổ/nhận bóng, chịu DOF).
 *  Hình dựng ở cỡ 1 em = 1 đơn vị → đặt `scale={em}` ở group cha. ext = véc-tơ đùn tổng (đơn vị em). */
export const Sign: React.FC<{
	tc: TC;
	face?: string;
	glow?: number; // emissive của mặt chữ (để vẫn sáng khi ở vùng bóng)
	glowColor?: string;
	side?: string;
	sideFar?: string;
	ext?: V3;
	layers?: number;
	lit?: boolean;
	cast?: boolean;
}> = ({tc, face = '#ffffff', glow = 0.6, glowColor, side = '#7fa2a8', sideFar = '#1d3d44', ext = [0, 0, -0.12], layers = 9, cast = true}) => {
	const tex = useMemo(() => mkTex(tc.canvas, 16), [tc]);
	const geo = useMemo(() => {
		const k = 1 / tc.px;
		const g = new THREE.PlaneGeometry(tc.W * k, tc.H * k);
		g.translate((tc.W / 2 - tc.cx) * k, -(tc.H / 2 - tc.cy) * k, 0);
		return g;
	}, [tc]);
	const cols = useMemo(() => Array.from({length: layers}, (_, i) => new THREE.Color(side).lerp(new THREE.Color(sideFar), layers > 1 ? i / (layers - 1) : 0)), [side, sideFar, layers]);
	return (
		<group>
			{cols.map((c, i) => {
				const t = (i + 1) / layers;
				return (
					<mesh key={i} geometry={geo} position={[ext[0] * t, ext[1] * t, ext[2] * t]} castShadow={cast && i === layers - 1}>
						<meshStandardMaterial map={tex} color={c} alphaTest={0.5} alphaToCoverage roughness={0.7} metalness={0} />
					</mesh>
				);
			})}
			<mesh geometry={geo} receiveShadow>
				<meshStandardMaterial map={tex} color={face} emissive={glowColor ?? face} emissiveIntensity={glow} alphaTest={0.5} alphaToCoverage roughness={0.55} metalness={0} envMapIntensity={0.4} />
			</mesh>
		</group>
	);
};

/* ───────────────────────── dây treo ───────────────────────── */

/** con lắc deterministic: dao động nền + các cú hích tắt dần tại mốc phách. kicks = [frame, biên độ rad][] */
export const swing = (f: number, per: number, ph: number, amp: number, kicks: [number, number][] = []) => {
	let a = amp * Math.sin(TAU * (f / 30 / per + ph));
	for (const [at, k] of kicks) if (f > at) a += k * Math.exp(-(f - at) / 20) * Math.sin((TAU * (f - at)) / 30 / per);
	return a;
};

class CoilCurve extends THREE.Curve<THREE.Vector3> {
	constructor(
		private len: number,
		private r: number,
		private turns: number,
		private straight: number,
	) {
		super();
	}
	getPoint(t: number, target = new THREE.Vector3()) {
		const s0 = this.straight;
		const u = Math.max(0, (t - s0) / (1 - s0));
		const ramp = Math.min(1, u / 0.05) * Math.min(1, (1 - u) / 0.03);
		const k = ramp * ramp * (3 - 2 * ramp);
		const a = TAU * this.turns * u;
		return target.set(this.r * k * Math.cos(a), -this.len * t, this.r * k * Math.sin(a));
	}
}
/** dây xoắn lò xo kiểu dây ống nghe điện thoại bàn (chi tiết nhận diện của ref): đoạn trên thẳng, đoạn dưới xoắn */
export const useCoil = (len: number, r = 0.036, pitch = 0.05, straight = 0.34, tube = 0.0105) =>
	useMemo(() => {
		const turns = Math.round((len * (1 - straight)) / pitch);
		return new THREE.TubeGeometry(new CoilCurve(len, r, turns, straight), turns * 30 + 60, tube, 6, false);
	}, [len, r, pitch, straight, tube]);

const wireGeo = new THREE.CylinderGeometry(1, 1, 1, 6);
/** Treo vật: trục quay ở `top`, dây dài `len`, vật (children) gắn ở đầu dưới (gốc toạ độ của children = điểm móc).
 *  az/ax = góc lắc (rad) quanh trục z/x; twist = xoay quanh dây. wire: 'line' | 'coil' | 'pair' (2 dây cách nhau spread) | 'none'. */
export const Hang: React.FC<{top: V3; len: number; az?: number; ax?: number; twist?: number; wire?: 'line' | 'coil' | 'pair' | 'none'; r?: number; spread?: number; wireColor?: string; children?: React.ReactNode}> = ({top, len, az = 0, ax = 0, twist = 0, wire = 'line', r = 0.006, spread = 0.5, wireColor = '#74838a', children}) => {
	const coil = useCoil(wire === 'coil' ? len : 1);
	const xs = wire === 'pair' ? [-spread, spread] : [0];
	return (
		<group position={top} rotation={[ax, 0, az]}>
			{wire === 'coil' ? (
				<mesh geometry={coil} castShadow>
					<meshPhysicalMaterial color="#2a2130" roughness={0.32} metalness={0.1} clearcoat={0.8} clearcoatRoughness={0.25} envMapIntensity={2.2} />
				</mesh>
			) : wire === 'none' ? null : (
				xs.map((x) => (
					<mesh key={x} geometry={wireGeo} position={[x, -len / 2, 0]} scale={[r, len, r]}>
						<meshStandardMaterial color={wireColor} roughness={0.42} metalness={0.7} envMapIntensity={1.3} />
					</mesh>
				))
			)}
			<group position={[0, -len, 0]} rotation={[0, twist, 0]}>
				{children}
			</group>
		</group>
	);
};

/* ───────────────────────── chữ X MagentX (vật nét chính) ───────────────────────── */
export const XHero: React.FC<{size?: number; tilt?: number}> = ({size = 0.74, tilt = 0.1}) => {
	const geo = useMemo(() => xGeometry(size, size * 0.24, size * 0.045), [size]);
	return (
		<group>
			{/* khoen móc + cổ nối */}
			<mesh position={[0, -0.03, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
				<torusGeometry args={[0.032, 0.008, 8, 24]} />
				<meshStandardMaterial color="#cfd6da" roughness={0.25} metalness={1} envMapIntensity={2.5} />
			</mesh>
			<mesh position={[0, -0.085, 0]}>
				<cylinderGeometry args={[0.012, 0.018, 0.06, 10]} />
				<meshStandardMaterial color="#20262a" roughness={0.4} metalness={0.8} />
			</mesh>
			<mesh geometry={geo} position={[0.02, -0.1 - size * 0.5, 0]} rotation={[0, 0, tilt]} castShadow receiveShadow>
				<meshPhysicalMaterial color="#00cf8c" emissive="#00F7A9" emissiveIntensity={0.2} roughness={0.3} metalness={0} clearcoat={0.7} clearcoatRoughness={0.16} envMapIntensity={1.1} />
			</mesh>
		</group>
	);
};

/* ───────────────────────── clapper kem sọc màu (đúng kiểu clapper cảnh cuối) ───────────────────────── */
const STRIPE = ['#1d6fe0', '#efe7d3', '#c0271c', '#efe7d3', '#f2b824', '#efe7d3', '#16a35c', '#efe7d3'];
const stripeCanvas = (seed: number) => {
	const [c, g] = mkCanvas(640, 80);
	g.fillStyle = '#efe7d3';
	g.fillRect(0, 0, 640, 80);
	const bw = 46;
	for (let i = -3; i < 20; i++) {
		g.fillStyle = STRIPE[(((i + seed) % STRIPE.length) + STRIPE.length) % STRIPE.length];
		g.beginPath();
		g.moveTo(i * bw, 80);
		g.lineTo(i * bw + bw, 80);
		g.lineTo(i * bw + bw + 44, 0);
		g.lineTo(i * bw + 44, 0);
		g.closePath();
		g.fill();
	}
	// xước + hạt giấy
	for (let i = 0; i < 500; i++) {
		g.fillStyle = rnd(i, seed + 3) < 0.5 ? 'rgba(255,255,255,.10)' : 'rgba(0,0,0,.08)';
		g.fillRect(rnd(i, seed + 4) * 640, rnd(i, seed + 5) * 80, 1 + rnd(i, seed + 6) * 5, 1);
	}
	return c;
};
const boardCanvas = (fontsOk: boolean) => {
	const W = 1024;
	const H = 716;
	const [c, g] = mkCanvas(W, H);
	g.drawImage(paperCanvas('#efe7d3', 5, W, H, 0.07), 0, 0);
	// kem ngả vàng hơn một chút để không cháy trắng dưới đèn
	g.fillStyle = 'rgba(150,120,60,.16)';
	g.fillRect(0, 0, W, H);
	const ink = '#1c1b19';
	g.strokeStyle = ink;
	g.lineWidth = 11;
	g.strokeRect(26, 26, W - 52, H - 52);
	const rows = [26, 250, 470, H - 26];
	g.lineWidth = 8;
	for (const y of [rows[1], rows[2]]) {
		g.beginPath();
		g.moveTo(26, y);
		g.lineTo(W - 26, y);
		g.stroke();
	}
	const vline = (x: number, y0: number, y1: number) => {
		g.beginPath();
		g.moveTo(x, y0);
		g.lineTo(x, y1);
		g.stroke();
	};
	vline(W * 0.5, rows[1], rows[2]);
	vline(W * 0.75, rows[1], rows[2]);
	vline(W * 0.5, rows[2], rows[3]);
	if (fontsOk) {
		g.fillStyle = ink;
		g.font = font(700, 38);
		(g as unknown as {letterSpacing: string}).letterSpacing = '2px';
		const lab = (t: string, x: number, y: number) => g.fillText(t, x, y);
		lab('PROD.', 48, 72);
		lab('SCENE', 48, rows[1] + 44);
		lab('TAKE', W * 0.5 + 20, rows[1] + 44);
		lab('BẢN SAO', W * 0.75 + 20, rows[1] + 44);
		lab('ĐẠO DIỄN', 48, rows[2] + 44);
		lab('MÁY QUAY', W * 0.5 + 20, rows[2] + 44);
	}
	return c;
};
/** open = góc hé của thanh trên (rad) */
export const Clapper: React.FC<{open?: number; fontsOk: boolean}> = ({open = 0.3, fontsOk}) => {
	const board = useMemo(() => slabGeometry(1.0, 0.7, 0.03, 0.035), []);
	const stick = useRoundedBox(1.04, 0.125, 0.06, 0.014, 4);
	const bTex = useMemo(() => mkTex(boardCanvas(fontsOk)), [fontsOk]);
	const s1 = useMemo(() => mkTex(stripeCanvas(0)), []);
	const s2 = useMemo(() => mkTex(stripeCanvas(3)), []);
	return (
		<group position={[0, -0.16, 0]}>
			{/* thanh dưới (cố định) */}
			<mesh geometry={stick} position={[0, 0, 0]} castShadow>
				<meshStandardMaterial map={s1} roughness={0.6} />
			</mesh>
			{/* thanh trên: bản lề ở đầu trái */}
			<group position={[-0.52, 0.068, 0]} rotation={[0, 0, open]}>
				<mesh geometry={stick} position={[0.52, 0.066, 0]} castShadow>
					<meshStandardMaterial map={s2} roughness={0.6} />
				</mesh>
				<mesh position={[0.02, 0.03, 0.035]} rotation={[Math.PI / 2, 0, 0]}>
					<cylinderGeometry args={[0.032, 0.032, 0.012, 16]} />
					<meshStandardMaterial color="#b9c0c4" metalness={1} roughness={0.3} envMapIntensity={2} />
				</mesh>
			</group>
			<mesh geometry={board} position={[0, -0.425, 0]} castShadow receiveShadow>
				<meshStandardMaterial map={bTex} roughness={0.82} />
			</mesh>
		</group>
	);
};

/* ───────────────────────── đĩa CD ───────────────────────── */
const cdCanvas = () => {
	const n = 768;
	const [c, g] = mkCanvas(n, n);
	const cg = g.createConicGradient(0.4, n / 2, n / 2);
	const stops = ['#f4f7fa', '#9fb0ba', '#ffe7c0', '#e9eef2', '#b6f1ff', '#8894a0', '#f7d7ff', '#eef2f5', '#a8b8c2', '#d9ffe9', '#f4f7fa'];
	stops.forEach((s, i) => cg.addColorStop(i / (stops.length - 1), s));
	g.fillStyle = cg;
	g.fillRect(0, 0, n, n);
	// rãnh đồng tâm mảnh
	for (let r = 0.2; r < 0.5; r += 0.006) {
		g.beginPath();
		g.arc(n / 2, n / 2, r * n, 0, TAU);
		g.strokeStyle = `rgba(40,60,80,${(0.03 + 0.05 * rnd(Math.round(r * 1000), 1)).toFixed(3)})`;
		g.lineWidth = 1;
		g.stroke();
	}
	// vành trong (nhựa trong) + vòng in
	g.beginPath();
	g.arc(n / 2, n / 2, 0.172 * n, 0, TAU);
	g.fillStyle = '#c9d2d8';
	g.fill();
	g.beginPath();
	g.arc(n / 2, n / 2, 0.172 * n, 0, TAU);
	g.strokeStyle = 'rgba(60,70,80,.55)';
	g.lineWidth = 3;
	g.stroke();
	g.beginPath();
	g.arc(n / 2, n / 2, 0.118 * n, 0, TAU);
	g.strokeStyle = 'rgba(255,255,255,.8)';
	g.lineWidth = 5;
	g.stroke();
	g.beginPath();
	g.arc(n / 2, n / 2, 0.495 * n, 0, TAU);
	g.strokeStyle = 'rgba(255,255,255,.7)';
	g.lineWidth = 4;
	g.stroke();
	return c;
};
export const CD: React.FC<{R?: number}> = ({R = 0.6}) => {
	const geo = useMemo(() => {
		const s = new THREE.Shape();
		s.absarc(0, 0, R, 0, TAU, false);
		const h = new THREE.Path();
		h.absarc(0, 0, R * 0.125, 0, TAU, true);
		s.holes.push(h);
		const g = new THREE.ExtrudeGeometry(s, {depth: 0.012, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 2, curveSegments: 64});
		g.translate(0, 0, -0.006);
		const pos = g.getAttribute('position');
		const uv = g.getAttribute('uv');
		for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / (2 * R) + 0.5, pos.getY(i) / (2 * R) + 0.5);
		uv.needsUpdate = true;
		g.computeVertexNormals();
		return g;
	}, [R]);
	const tex = useMemo(() => mkTex(cdCanvas()), []);
	return (
		<mesh geometry={geo} castShadow>
			<meshPhysicalMaterial map={tex} metalness={0.82} roughness={0.36} iridescence={1} iridescenceIOR={1.7} iridescenceThicknessRange={[180, 820]} envMapIntensity={2.3} />
		</mesh>
	);
};

/* ───────────────────────── poster cam của S1 ───────────────────────── */
const posterCanvas = (fontsOk: boolean) => {
	const W = 736;
	const H = 992;
	const [c, g] = mkCanvas(W, H);
	g.drawImage(paperCanvas('#E8571F', 9, W, H, 0.09), 0, 0);
	// loang mực in
	const gr = g.createLinearGradient(0, 0, W, H);
	gr.addColorStop(0, 'rgba(255,170,90,.22)');
	gr.addColorStop(1, 'rgba(120,20,0,.22)');
	g.fillStyle = gr;
	g.fillRect(0, 0, W, H);
	// viền trắng giấy in
	g.strokeStyle = '#f4efe4';
	g.lineWidth = 34;
	g.strokeRect(17, 17, W - 34, H - 34);
	if (fontsOk) {
		const fit = (t: string, weight: number, max: number, start: number) => {
			let px = start;
			g.font = font(weight, px);
			const w = g.measureText(t).width;
			if (w > max) px = Math.floor((px * max) / w);
			g.font = font(weight, px);
			return px;
		};
		(g as unknown as {letterSpacing: string}).letterSpacing = '-2px';
		g.textAlign = 'left';
		const x = 78;
		const maxW = W - 156;
		g.fillStyle = '#17110d';
		let y = 250;
		let px = fit('HỌ CŨNG', 900, maxW, 118);
		g.fillText('HỌ CŨNG', x, y);
		y += px * 0.5;
		px = fit('CÓ AI', 700, maxW, 236); // 700 = nét dày nhất của SFU Futura → dòng nặng nhất
		y += px * 1.0;
		g.fillStyle = '#fff8ec';
		g.fillText('CÓ AI', x, y);
		g.fillStyle = '#17110d';
		px = fit('NHƯ BẠN', 900, maxW, 126);
		y += px * 1.42;
		g.fillText('NHƯ BẠN', x, y);
		(g as unknown as {letterSpacing: string}).letterSpacing = '0px';
		g.font = font(400, 27);
		g.fillStyle = 'rgba(23,17,13,.86)';
		g.fillText('Cùng công cụ. Cùng prompt. Cùng model.', x, H - 96);
		g.fillRect(x, H - 150, maxW, 4);
	}
	// băng vàng-đen ở góc
	g.save();
	g.translate(W - 190, 20);
	g.rotate(0.5);
	for (let i = 0; i < 9; i++) {
		g.fillStyle = i % 2 ? '#15120d' : '#f6c21a';
		g.beginPath();
		g.moveTo(i * 34, 0);
		g.lineTo(i * 34 + 34, 0);
		g.lineTo(i * 34 + 14, 62);
		g.lineTo(i * 34 - 20, 62);
		g.closePath();
		g.fill();
	}
	g.restore();
	return c;
};
export const Poster: React.FC<{fontsOk: boolean; w?: number; h?: number}> = ({fontsOk, w = 0.92, h = 1.24}) => {
	const geo = useMemo(() => {
		const g = new THREE.PlaneGeometry(w, h, 18, 6);
		const p = g.getAttribute('position');
		for (let i = 0; i < p.count; i++) {
			const u = p.getX(i) / w;
			const v = p.getY(i) / h;
			p.setZ(i, 0.045 * Math.cos(Math.PI * u) - 0.02 * (0.5 - v) * (0.5 - v) * Math.sin(Math.PI * (u + 0.5)));
		}
		g.computeVertexNormals();
		return g;
	}, [w, h]);
	const tex = useMemo(() => mkTex(posterCanvas(fontsOk)), [fontsOk]);
	return (
		<group>
			{/* kẹp giấy */}
			<mesh position={[0, -0.03, 0.03]} castShadow>
				<boxGeometry args={[0.2, 0.1, 0.05]} />
				<meshStandardMaterial color="#15181b" roughness={0.35} metalness={0.7} envMapIntensity={2} />
			</mesh>
			<mesh geometry={geo} position={[0, -0.05 - h / 2, 0]} castShadow receiveShadow>
				<meshStandardMaterial map={tex} roughness={0.78} side={THREE.DoubleSide} />
			</mesh>
		</group>
	);
};

/* ───────────────────────── đồng hồ LED đỏ 02:00 của S6 ───────────────────────── */
const SEG: Record<string, number[]> = {'0': [1, 1, 1, 1, 1, 1, 0], '1': [0, 1, 1, 0, 0, 0, 0], '2': [1, 1, 0, 1, 1, 0, 1]};
const ledCanvas = (colon: boolean) => {
	const W = 640;
	const H = 240;
	const [c, g] = mkCanvas(W, H);
	g.fillStyle = '#120403';
	g.fillRect(0, 0, W, H);
	const dw = 96;
	const dh = 150;
	const t = 20;
	const seg = (x: number, y: number, w: number, h: number, on: boolean) => {
		g.fillStyle = on ? '#ff3a26' : 'rgba(255,58,38,.06)';
		g.beginPath();
		g.roundRect(x, y, w, h, Math.min(w, h) / 2);
		g.fill();
	};
	const digit = (ch: string, x: number) => {
		const s = SEG[ch];
		const y = (H - dh) / 2;
		seg(x + t * 0.6, y, dw - t * 1.2, t, !!s[0]); // a
		seg(x + dw - t, y + t * 0.5, t, dh / 2 - t * 0.6, !!s[1]); // b
		seg(x + dw - t, y + dh / 2 + t * 0.1, t, dh / 2 - t * 0.6, !!s[2]); // c
		seg(x + t * 0.6, y + dh - t, dw - t * 1.2, t, !!s[3]); // d
		seg(x, y + dh / 2 + t * 0.1, t, dh / 2 - t * 0.6, !!s[4]); // e
		seg(x, y + t * 0.5, t, dh / 2 - t * 0.6, !!s[5]); // f
		seg(x + t * 0.6, y + dh / 2 - t / 2, dw - t * 1.2, t, !!s[6]); // g
	};
	const xs = [58, 182, 362, 486];
	'0200'.split('').forEach((ch, i) => digit(ch, xs[i]));
	if (colon) {
		g.fillStyle = '#ff3a26';
		g.beginPath();
		g.arc(W / 2, H / 2 - 34, 11, 0, TAU);
		g.arc(W / 2, H / 2 + 34, 11, 0, TAU);
		g.fill();
	}
	return c;
};
export const LedClock: React.FC<{colon?: boolean; glow?: number}> = ({colon = true, glow = 3.2}) => {
	const body = useRoundedBox(0.94, 0.44, 0.34, 0.075, 6);
	const texOn = useMemo(() => mkTex(ledCanvas(true)), []);
	const texOff = useMemo(() => mkTex(ledCanvas(false)), []);
	const tex = colon ? texOn : texOff;
	return (
		<group position={[0, -0.3, 0]}>
			<mesh geometry={body} castShadow receiveShadow>
				<meshPhysicalMaterial color="#1a1310" roughness={0.5} metalness={0.2} clearcoat={0.5} clearcoatRoughness={0.3} envMapIntensity={1.8} />
			</mesh>
			<mesh position={[0, 0, 0.1705]}>
				<planeGeometry args={[0.8, 0.3]} />
				<meshStandardMaterial color="#000000" emissiveMap={tex} emissive="#ffffff" emissiveIntensity={glow} roughness={0.2} />
			</mesh>
			<mesh position={[0, 0.25, 0]}>
				<cylinderGeometry args={[0.012, 0.012, 0.08, 8]} />
				<meshStandardMaterial color="#b9c0c4" metalness={1} roughness={0.3} />
			</mesh>
		</group>
	);
};

/* ───────────────────────── tường nền teal có hoạ tiết + hạt (để DOF có thứ làm mờ) ───────────────────────── */
const wallCanvas = () => {
	const W = 2048;
	const H = 1536;
	const [c, g] = mkCanvas(W, H);
	g.fillStyle = '#0a3038';
	g.fillRect(0, 0, W, H);
	// loang lớn (vữa/sơn không đều): fbm ở độ phân giải thấp rồi phóng mềm
	const [m, mg] = mkCanvas(256, 192);
	const img = mg.createImageData(256, 192);
	for (let y = 0; y < 192; y++)
		for (let x = 0; x < 256; x++) {
			const v = fbm(x / 34, y / 34, 3, 4);
			const v2 = fbm(x / 9, y / 9, 8, 3);
			const k = Math.max(0, Math.min(1, 0.5 + (v - 0.5) * 1.9 + (v2 - 0.5) * 0.5));
			const i = (y * 256 + x) * 4;
			img.data[i] = 3 + 12 * k;
			img.data[i + 1] = 18 + 60 * k;
			img.data[i + 2] = 24 + 68 * k;
			img.data[i + 3] = 255;
		}
	mg.putImageData(img, 0, 0);
	g.globalAlpha = 0.85;
	g.imageSmoothingQuality = 'high';
	g.drawImage(m, 0, 0, W, H);
	g.globalAlpha = 1;
	// vòng tròn đồng tâm lớn (ref có cung tròn mờ ở nửa dưới)
	const cx = W * 0.5;
	const cy = H * 0.56;
	[150, 235, 330, 345, 470, 640, 655, 860].forEach((r, i) => {
		g.beginPath();
		g.arc(cx, cy, r, 0, TAU);
		g.strokeStyle = `rgba(170,240,240,${i % 3 === 1 ? 0.2 : 0.11})`;
		g.lineWidth = i % 3 === 1 ? 3 : 10;
		g.stroke();
	});
	// vạch chia quanh vòng (như mặt đồng hồ/ống kính)
	g.strokeStyle = 'rgba(170,240,240,.16)';
	g.lineWidth = 3;
	for (let i = 0; i < 120; i++) {
		const a = (i / 120) * TAU;
		const r0 = 560;
		const r1 = i % 5 === 0 ? 606 : 584;
		g.beginPath();
		g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
		g.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
		g.stroke();
	}
	// lưới chấm halftone thưa
	g.fillStyle = 'rgba(190,250,250,.10)';
	for (let y = 24; y < H; y += 48) for (let x = 24 + ((y / 48) % 2) * 24; x < W; x += 48) g.fillRect(x, y, 3, 3);
	// đốm bụi sơn + vết xước
	for (let i = 0; i < 4200; i++) {
		const s = 1 + rnd(i, 31) * 2.4;
		g.fillStyle = rnd(i, 32) < 0.7 ? `rgba(200,255,250,${(0.05 + rnd(i, 33) * 0.16).toFixed(3)})` : `rgba(0,10,12,${(0.12 + rnd(i, 33) * 0.25).toFixed(3)})`;
		g.fillRect(rnd(i, 34) * W, rnd(i, 35) * H, s, s);
	}
	for (let i = 0; i < 90; i++) {
		const x = rnd(i, 41) * W;
		const y = rnd(i, 42) * H;
		const a = rnd(i, 43) * TAU;
		const l = 30 + rnd(i, 44) * 160;
		g.beginPath();
		g.moveTo(x, y);
		g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
		g.strokeStyle = `rgba(190,250,250,${(0.04 + rnd(i, 45) * 0.08).toFixed(3)})`;
		g.lineWidth = 1 + rnd(i, 46);
		g.stroke();
	}
	return c;
};
/** pool = cường độ quầng sáng giữa tường (nung vào emissive để KHÔNG cần đèn — đèn thật sẽ nhuộm cả chữ lẫn dây treo) */
export const Wall: React.FC<{z?: number; size?: [number, number]; center?: [number, number]; pool?: number}> = ({z = -4.6, size = [26, 19.5], center = [0, 0], pool = 1}) => {
	const [tex, glow] = useMemo(() => {
		const base = wallCanvas();
		const [c, g] = mkCanvas(base.width / 2, base.height / 2);
		g.drawImage(base, 0, 0, c.width, c.height);
		// giữ hoạ tiết ở vùng giữa, tắt dần ra mép (quầng tròn mềm)
		const cx = c.width * 0.5;
		const cy = c.height * 0.5;
		const gr = g.createRadialGradient(cx, cy, 0, cx, cy, c.height * 0.36);
		gr.addColorStop(0, 'rgba(0,0,0,1)');
		gr.addColorStop(0.45, 'rgba(0,0,0,.6)');
		gr.addColorStop(1, 'rgba(0,0,0,0)');
		g.globalCompositeOperation = 'destination-in';
		g.fillStyle = gr;
		g.fillRect(0, 0, c.width, c.height);
		g.globalCompositeOperation = 'destination-over';
		g.fillStyle = '#000';
		g.fillRect(0, 0, c.width, c.height);
		return [mkTex(base), mkTex(c)];
	}, []);
	return (
		<mesh position={[center[0], center[1], z]} receiveShadow>
			<planeGeometry args={size} />
			<meshStandardMaterial map={tex} bumpMap={tex} bumpScale={0.6} emissiveMap={glow} emissive="#9ff4f0" emissiveIntensity={pool} roughness={0.92} metalness={0} envMapIntensity={0.25} />
		</mesh>
	);
};

/* ───────────────────────── vũng sáng của đèn rọi trên tường (cộng sáng, mép mềm) ───────────────────────── */
export const Pool: React.FC<{position: V3; size: number; opacity: number; color?: string}> = ({position, size, opacity, color = '#7fe9e6'}) => {
	const tex = useMemo(() => {
		const [c, g] = mkCanvas(256, 256);
		const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
		gr.addColorStop(0, 'rgba(255,255,255,1)');
		gr.addColorStop(0.55, 'rgba(255,255,255,.82)');
		gr.addColorStop(0.72, 'rgba(255,255,255,.3)');
		gr.addColorStop(1, 'rgba(255,255,255,0)');
		g.fillStyle = gr;
		g.fillRect(0, 0, 256, 256);
		return mkTex(c);
	}, []);
	if (opacity <= 0.002) return null;
	return (
		<mesh position={position} renderOrder={2}>
			<planeGeometry args={[size, size]} />
			<meshBasicMaterial map={tex} color={color} transparent opacity={opacity} blending={THREE.AdditiveBlending} depthWrite={false} fog={false} />
		</mesh>
	);
};

/* ───────────────────────── chùm sáng đèn rọi (giả volumetric) ───────────────────────── */
/** nêm sáng từ `from` tới `to` (toạ độ thế giới, cùng z gần đúng); w0/w1 = bề rộng đầu/cuối */
export const Beam: React.FC<{from: V3; to: V3; w0?: number; w1?: number; opacity: number; color?: string}> = ({from, to, w0 = 0.12, w1 = 1.3, opacity, color = '#fff1c4'}) => {
	const tex = useMemo(() => {
		const [c, g] = mkCanvas(128, 256);
		const gr = g.createLinearGradient(0, 0, 0, 256);
		gr.addColorStop(0, 'rgba(255,255,255,.95)');
		gr.addColorStop(0.5, 'rgba(255,255,255,.45)');
		gr.addColorStop(1, 'rgba(255,255,255,0)');
		g.fillStyle = gr;
		g.fillRect(0, 0, 128, 256);
		// mềm 2 mép ngang
		const gx = g.createLinearGradient(0, 0, 128, 0);
		gx.addColorStop(0, 'rgba(0,0,0,1)');
		gx.addColorStop(0.5, 'rgba(0,0,0,0)');
		gx.addColorStop(1, 'rgba(0,0,0,1)');
		g.globalCompositeOperation = 'destination-out';
		g.fillStyle = gx;
		g.fillRect(0, 0, 128, 256);
		return mkTex(c);
	}, []);
	const geo = useMemo(() => {
		const g = new THREE.PlaneGeometry(1, 1, 1, 1);
		// đỉnh trên hẹp (w0), đáy rộng (w1): chỉnh trực tiếp 4 đỉnh, gốc ở đỉnh trên
		const p = g.getAttribute('position');
		p.setXYZ(0, -w0 / 2, 0, 0);
		p.setXYZ(1, w0 / 2, 0, 0);
		p.setXYZ(2, -w1 / 2, -1, 0);
		p.setXYZ(3, w1 / 2, -1, 0);
		p.needsUpdate = true;
		return g;
	}, [w0, w1]);
	const dx = to[0] - from[0];
	const dy = to[1] - from[1];
	const len = Math.hypot(dx, dy) * 1.25;
	const ang = Math.atan2(dx, -dy);
	if (opacity <= 0.002) return null;
	return (
		<mesh geometry={geo} position={from} rotation={[0, 0, ang]} scale={[1, len, 1]} renderOrder={5}>
			<meshBasicMaterial map={tex} color={color} transparent opacity={opacity} blending={THREE.AdditiveBlending} depthWrite={false} fog={false} side={THREE.DoubleSide} />
		</mesh>
	);
};
