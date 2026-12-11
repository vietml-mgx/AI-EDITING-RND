// S5 · ĐIỆN THOẠI TRÊN BÀN GỖ, NẮNG CỬA SỔ (ref 068 · 7.43–11.33 s) — three.js thật + lớp DOM ghim vào không gian.
// 4 nhịp máy như ref: vào từ phải → punch-in lúc thông báo → bật ra góc khác → lia sang bong bóng + đẩy.
// P2 (đỉnh của phim, f91–147): "Hệ điều hành từ chối" — bôi đen «bạn» → menu → nhấn Sao chép → lắc đầu → Không thể sao chép.
// Luật: mọi giá trị là hàm của frame; camera/đèn cập nhật trong useLayoutEffect.
import React, {useLayoutEffect, useMemo} from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {toCreasedNormals} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {IN_OUT, LAND, type Ease} from '../../motion/easing';
import {IN_OUT_80, POP_OVER_8} from '../../motion/motion2';
import {P, Vig, c01, flo, mix, rnd, useFmt} from './kit';
import {Fx, Stage3D, slabGeometry, useCanvasTex, useFonts, useImageTex, useRoundedBox, type V3} from './kit3d';
import {LOCK_H, LOCK_W, T_WAKE, drawLock} from './s05_lock';
import {BUB_H, BubbleUI, T_BUB, T_HIT, bubbleMetrics, type BubM} from './s05_ui';

const D2R = Math.PI / 180;

/* ánh sáng + màu — đã CÂN THEO REF bằng số đo (ref: vùng nắng ≈ 245/190/134, vùng bóng ≈ 180/140/100; bản này ≈ 235/183/135 và 165/132/97).
 * tone 'neutral' giữ đúng màu gỗ đào-be (ACES làm vùng nắng bạc màu); nắng 1 đèn spot + gobo, bù sáng bằng hemisphere mạnh cho tương phản thấp, mềm như ref. */
type Grade = {sun: number; sunCol: string; hemi: number; sky: string; gnd: string; env: number; tint: string; tone: 'aces' | 'agx' | 'neutral' | 'none'; vig: number; vigDom: number; sh: 'percentage' | 'variance'; shR: number};
const G: Grade = {sun: 4.0, sunCol: '#ffe8d4', hemi: 1.3, sky: '#f0f2ff', gnd: '#e0d0c8', env: 0.13, tint: '#ffffff', tone: 'neutral', vig: 0.3, vigDom: 0.22, sh: 'variance', shR: 5};

/* ───────────────────────── bố cục + đường máy (MỘT bảng cho mỗi khung) ───────────────────────── */
// Thế giới: mặt bàn y = 0, +X sang phải, +Z về phía đáy khung. 1 đơn vị ≈ 5 cm. Điện thoại 1.5 × 3.1 nằm ở gốc.
// Khoá máy: tx,tz = điểm nhìn trên bàn · hv = nửa chiều cao vùng thấy (đơn vị thế giới, càng nhỏ càng cận)
//           th = độ nghiêng so với phương thẳng đứng · ph = góc quay quanh trục đứng · roll (độ)
type Key = {tx: number; tz: number; hv: number; th: number; ph: number; roll: number};
type Lay = {
	fov: number;
	a0: Key; // f0: đang trượt vào từ phải
	a: Key; // đậu (rộng)
	b: Key; // punch-in vào thông báo
	c: Key; // bật ra, góc khác
	d: Key; // lia tới bong bóng
	e: Key; // cuối cảnh (đẩy vào bong bóng)
	phoneYaw: number; // độ
	bub: {x: number; z: number; y: number; w: number}; // tâm + bề rộng thế giới của bong bóng
	sunTarget: V3;
};
const DOC: Lay = {
	fov: 27,
	a0: {tx: -0.9, tz: 0.3, hv: 2.9, th: 27, ph: 11, roll: 3.2},
	a: {tx: 0.02, tz: 0.06, hv: 2.52, th: 24, ph: 3, roll: 0.6},
	b: {tx: -0.06, tz: 0.42, hv: 1.52, th: 19, ph: -1, roll: -1.2},
	c: {tx: -0.16, tz: 0.02, hv: 2.9, th: 26, ph: -8, roll: -2.6},
	d: {tx: 1.5, tz: -0.18, hv: 2.56, th: 21, ph: -3, roll: -1.2},
	e: {tx: 1.61, tz: -0.32, hv: 2.36, th: 19, ph: -1.5, roll: -0.6},
	phoneYaw: -8,
	bub: {x: 1.56, z: -0.1, y: 0.16, w: 1.56},
	sunTarget: [0.55, 0, 0.05],
};
const NGANG: Lay = {
	fov: 25,
	a0: {tx: -0.3, tz: 0.2, hv: 2.5, th: 27, ph: 9, roll: 2.4},
	a: {tx: 1.0, tz: 0.04, hv: 2.22, th: 24, ph: 3, roll: 0.5},
	b: {tx: 0.06, tz: 0.4, hv: 1.12, th: 20, ph: -1, roll: -1},
	c: {tx: 1.25, tz: 0.0, hv: 2.42, th: 26, ph: -6, roll: -2},
	d: {tx: 1.08, tz: -0.12, hv: 1.56, th: 21, ph: -3, roll: -1},
	e: {tx: 1.1, tz: -0.2, hv: 1.4, th: 19, ph: -1.5, roll: -0.5},
	phoneYaw: -9,
	bub: {x: 1.56, z: -0.1, y: 0.16, w: 1.56},
	sunTarget: [0.55, 0, 0.05],
};

export type CamSt = {pos: V3; look: V3; fov: number; roll: number; az: number};

/** camera = hàm THUẦN của frame (dùng chung cho three lẫn lớp DOM ghim) */
const PUNCH: Ease = Easing.bezier(0.5, 0, 0.12, 1); // punch-in: lấy đà 3 frame rồi lao, hãm dài (đỉnh tốc độ rơi đúng phách 2)
const WHIP: Ease = Easing.bezier(0.4, 0, 0.2, 1); // bật ra: rời nhanh hơn IN_OUT_80 để trúng phách 3
/** các pha của cảnh (0..1), dùng chung cho camera + lấy nét. Phách: 18 · 37 · 55 · 73 · 92 · 110 · 129 */
const phases = (f: number) => {
	const E = P(f, 0, 24, LAND); // vào từ phải, đậu
	const PIN = P(f, 34.5, 47.5, PUNCH); // punch-in lúc thông báo tới
	const OUT = P(f, 53, 68, WHIP); // bật ra góc khác
	const PU = PIN * (1 - OUT);
	const PAN = P(f, 70, 92, IN_OUT_80); // lia sang bong bóng
	const u = c01((f - 90) / 57);
	const PUSH = 0.25 * u + 0.75 * u * u * u; // đẩy vào bong bóng, NHANH DẦN tới vết cắt (không đều, không dừng)
	const HIT = P(f, T_HIT, T_HIT + 7, LAND); // cú nhấn ở phách chốt
	// trôi chậm suốt cảnh (+0.11 %/frame) + trôi thêm trong 2 đoạn "giữ" (trước punch, trong punch) để không frame nào đứng
	// + lấy đà: lùi nhẹ ~3 % trong 5 frame ngay trước cú punch-in (rồi mới lao vào)
	const creep = 0.0011 * f + (0.07 * Math.pow(c01((f - 8) / 28), 1.7) - 0.034 * P(f, 29.5, 34.5, IN_OUT)) * (1 - PIN) + 0.03 * Math.pow(c01((f - 43) / 12), 1.5) * (1 - OUT);
	return {E, PIN, OUT, PU, PAN, PUSH, HIT, creep};
};
const camAt = (f: number, lay: Lay): CamSt => {
	const {E, OUT, PU, PAN, PUSH, HIT, creep} = phases(f);
	const g = (k: keyof Key) => lay.a0[k] + (lay.a[k] - lay.a0[k]) * E + (lay.b[k] - lay.a[k]) * PU + (lay.c[k] - lay.a[k]) * OUT + (lay.d[k] - lay.c[k]) * PAN + (lay.e[k] - lay.d[k]) * PUSH;
	const lg = (k: 'hv') => Math.log(lay.a0[k]) + Math.log(lay.a[k] / lay.a0[k]) * E + Math.log(lay.b[k] / lay.a[k]) * PU + Math.log(lay.c[k] / lay.a[k]) * OUT + Math.log(lay.d[k] / lay.c[k]) * PAN + Math.log(lay.e[k] / lay.d[k]) * PUSH;
	const hv = Math.exp(lg('hv') - creep - 0.05 * HIT);
	const k = hv / 2.8; // lực nổi tỉ lệ theo cỡ khung để độ rung trên hình không đổi
	const tx = g('tx') + k * (0.04 * flo(f, 5, 0.1) + 0.022 * flo(f, 3, 0.4));
	const tz = g('tz') + k * (0.035 * flo(f, 7, 0.3) + 0.015 * flo(f, 3, 0.7));
	const ty = 0.1 + (lay.bub.y - 0.1) * PAN;
	const th = (g('th') + 0.4 * flo(f, 11, 0.2)) * D2R;
	const ph = (g('ph') + 0.7 * flo(f, 7, 0.6)) * D2R;
	const roll = (g('roll') + 0.35 * flo(f, 5, 0.8)) * D2R;
	const d = hv / Math.tan((lay.fov * D2R) / 2);
	return {
		pos: [tx + d * Math.sin(th) * Math.sin(ph), ty + d * Math.cos(th), tz + d * Math.sin(th) * Math.cos(ph)],
		look: [tx, ty, tz],
		fov: lay.fov,
		roll,
		az: ph,
	};
};
const applyCam = (cam: THREE.PerspectiveCamera, s: CamSt) => {
	cam.position.set(s.pos[0], s.pos[1], s.pos[2]);
	cam.up.set(-Math.sin(s.az), 0, -Math.cos(s.az)); // "phía trên khung" = hướng −Z của mặt bàn (ổn định cả khi nhìn gần thẳng xuống)
	cam.lookAt(s.look[0], s.look[1], s.look[2]);
	if (s.roll) cam.rotateZ(s.roll);
	if (cam.fov !== s.fov) {
		cam.fov = s.fov;
		cam.updateProjectionMatrix();
	}
	cam.updateMatrixWorld(true);
};
/** chiếu điểm 3D → px màn hình (cùng phép chiếu với camera three) */
const SCRATCH = new THREE.PerspectiveCamera(30, 1, 0.05, 200);
const makeProj = (s: CamSt, VW: number, VH: number) => {
	SCRATCH.aspect = VW / VH;
	SCRATCH.fov = s.fov - 1; // ép applyCam cập nhật ma trận chiếu
	applyCam(SCRATCH, s);
	const dir = new THREE.Vector3();
	SCRATCH.getWorldDirection(dir);
	const camPos = SCRATCH.position.clone();
	const mv = SCRATCH.matrixWorldInverse.clone();
	const pj = SCRATCH.projectionMatrix.clone();
	const tanH = Math.tan((s.fov * D2R) / 2);
	return (p: V3) => {
		const v = new THREE.Vector3(p[0], p[1], p[2]);
		const depth = v.clone().sub(camPos).dot(dir);
		const n = v.applyMatrix4(mv).applyMatrix4(pj);
		return {x: ((n.x + 1) / 2) * VW, y: ((1 - n.y) / 2) * VH, depth, ppu: VH / 2 / (tanH * Math.max(depth, 0.01))};
	};
};
const Rig: React.FC<{st: CamSt}> = ({st}) => {
	const {camera} = useThree();
	useLayoutEffect(() => {
		applyCam(camera as THREE.PerspectiveCamera, st);
	});
	return null;
};

/* ───────────────────────── nắng cửa sổ: spot + gobo vẽ theo toạ độ MẶT BÀN ───────────────────────── */
const SUN_OFF: V3 = [-5.6, 6.6, -6.4]; // vị trí đèn so với điểm ngắm (nắng từ trên-trái-sau → bóng đổ xuống phải)
const SUN_ANGLE = 0.6;
const GOBO = 1024;
const WIN_ROT = -13 * D2R; // khung cửa xoay trên mặt bàn (đố ngang dốc lên bên phải như ref)
/** điểm trên bàn (toạ độ so với điểm ngắm của đèn) → px trên gobo */
const tableToGobo = (() => {
	const Z = new THREE.Vector3(SUN_OFF[0], SUN_OFF[1], SUN_OFF[2]).normalize(); // trục z camera đèn (ngược hướng chiếu)
	const X = new THREE.Vector3(0, 1, 0).cross(Z).normalize();
	const Y = Z.clone().cross(X);
	const L = new THREE.Vector3(SUN_OFF[0], SUN_OFF[1], SUN_OFF[2]);
	const t = Math.tan(SUN_ANGLE);
	return (px: number, pz: number): [number, number] => {
		const v = new THREE.Vector3(px, 0, pz).sub(L);
		const zc = -v.dot(Z);
		const u = 0.5 + (0.5 * v.dot(X)) / (zc * t);
		const w = 0.5 + (0.5 * v.dot(Y)) / (zc * t);
		return [u * GOBO, (1 - w) * GOBO];
	};
})();
const rot2 = (x: number, z: number, a: number): [number, number] => [x * Math.cos(a) - z * Math.sin(a), x * Math.sin(a) + z * Math.cos(a)];
const quad = (g: CanvasRenderingContext2D, cx: number, cz: number, w: number, h: number, a: number) => {
	const cs: [number, number][] = [
		[-w / 2, -h / 2],
		[w / 2, -h / 2],
		[w / 2, h / 2],
		[-w / 2, h / 2],
	];
	g.beginPath();
	cs.forEach(([x, z], i) => {
		const [rx, rz] = rot2(cx + x, cz + z, a);
		const [u, v] = tableToGobo(rx, rz);
		if (i) g.lineTo(u, v);
		else g.moveTo(u, v);
	});
	g.closePath();
	g.fill();
};
/** khung cửa 2 × 3 ô kính (đơn vị mặt bàn), mép mềm */
const windowBase = () => {
	const c = document.createElement('canvas');
	c.width = c.height = GOBO;
	const g = c.getContext('2d')!;
	g.fillStyle = '#000';
	g.fillRect(0, 0, GOBO, GOBO);
	g.filter = 'blur(5px)';
	g.fillStyle = '#fff';
	const pw = 3.1;
	const ph = 3.8;
	const bar = 0.5;
	// ô giữa (i=0, j=0) ôm quanh điểm ngắm; 3 cột × 3 hàng
	for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) quad(g, i * (pw + bar), j * (ph + bar), pw, ph, WIN_ROT);
	g.filter = 'none';
	return c;
};
/** bóng lá lay trong nắng (vẽ lại mỗi frame, đè lên khung cửa) */
const LEAVES: {x: number; z: number; l: number; w: number; a: number}[] = Array.from({length: 8}, (_, i) => ({
	x: -3.1 + rnd(i, 51) * 2.3,
	z: -3.5 + rnd(i, 52) * 2.0,
	l: 0.5 + rnd(i, 53) * 0.45,
	w: 0.17 + rnd(i, 54) * 0.13,
	a: rnd(i, 55) * Math.PI,
}));
const Sun: React.FC<{f: number; target: V3; intensity: number; color: string}> = ({f, target, intensity, color}) => {
	const base = useMemo(windowBase, []);
	const tex = useMemo(() => {
		const c = document.createElement('canvas');
		c.width = c.height = GOBO;
		const t = new THREE.CanvasTexture(c);
		t.colorSpace = THREE.SRGBColorSpace;
		return t;
	}, []);
	const tgt = useMemo(() => new THREE.Object3D(), []);
	useLayoutEffect(() => {
		const g = (tex.image as HTMLCanvasElement).getContext('2d')!;
		g.setTransform(1, 0, 0, 1, 0, 0);
		g.globalAlpha = 1;
		g.filter = 'none';
		g.drawImage(base, 0, 0);
		g.filter = 'blur(4px)';
		g.fillStyle = 'rgba(0,0,0,0.46)';
		LEAVES.forEach((lf, i) => {
			const sx = lf.x + 0.14 * flo(f, 5, rnd(i, 61)) + 0.07 * flo(f, 3, rnd(i, 62));
			const sz = lf.z + 0.1 * flo(f, 7, rnd(i, 63));
			const a = lf.a + 0.16 * flo(f, 5, rnd(i, 64));
			g.beginPath();
			for (let k = 0; k <= 16; k++) {
				const t = (k / 16) * Math.PI * 2;
				const ex = Math.cos(t) * lf.l * (0.5 + 0.5 * Math.abs(Math.cos(t / 2))) * 0.62;
				const ez = Math.sin(t) * lf.w;
				const [rx, rz] = rot2(ex, ez, a);
				const [u, v] = tableToGobo(sx + rx, sz + rz);
				if (k) g.lineTo(u, v);
				else g.moveTo(u, v);
			}
			g.closePath();
			g.fill();
		});
		g.filter = 'none';
		tex.needsUpdate = true;
		tgt.position.set(target[0], target[1], target[2]);
		tgt.updateMatrixWorld();
	});
	return (
		<>
			<primitive object={tgt} />
			<spotLight
				position={[target[0] + SUN_OFF[0], target[1] + SUN_OFF[1], target[2] + SUN_OFF[2]]}
				target={tgt}
				map={tex}
				intensity={intensity}
				color={color}
				angle={SUN_ANGLE}
				penumbra={0.15}
				decay={0}
				castShadow
				shadow-mapSize={[2048, 2048]}
				shadow-radius={G.shR}
				shadow-blurSamples={16}
				shadow-bias={-0.0004}
				shadow-normalBias={0.015}
				shadow-camera-near={4}
				shadow-camera-far={30}
			/>
		</>
	);
};

/* ───────────────────────── bàn gỗ ───────────────────────── */
const Table: React.FC<{tint: string}> = ({tint}) => {
	const map = useImageTex('khoa2/o3/wood.jpg');
	const bump = useImageTex('khoa2/o3/wood_bump.jpg');
	useLayoutEffect(() => {
		for (const t of [map, bump]) {
			t.wrapS = t.wrapT = THREE.RepeatWrapping;
			t.repeat.set(48 / 6, 48 / 12); // 1 ô = 6 (ngang thớ) × 12 (dọc thớ) đơn vị
			t.offset.set(0.37, 0.21);
			t.anisotropy = 16;
			t.needsUpdate = true;
		}
		bump.colorSpace = THREE.NoColorSpace;
	}, [map, bump]);
	return (
		<mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
			<planeGeometry args={[48, 48]} />
			<meshPhysicalMaterial color={tint} map={map} bumpMap={bump} bumpScale={0.9} roughness={0.58} metalness={0} clearcoat={0.22} clearcoatRoughness={0.42} envMapIntensity={0.55} />
		</mesh>
	);
};

/* ───────────────────────── đồ trên bàn (lấp bề ngang ở khung 16:9; khung dọc gần như không thấy) ───────────────────────── */
const Mug: React.FC<{position: V3; rot?: number}> = ({position, rot = 0}) => {
	const cup = useMemo(() => {
		// biên dạng cốc sứ: đáy bo, thân hơi phình, miệng dày bo tròn
		const pts: [number, number][] = [
			[0, 0],
			[0.5, 0],
			[0.58, 0.02],
			[0.64, 0.09],
			[0.74, 0.45],
			[0.79, 0.85],
			[0.805, 1.02],
			[0.8, 1.07],
			[0.775, 1.095],
			[0.74, 1.095],
			[0.715, 1.07],
			[0.7, 0.95],
			[0.6, 0.18],
			[0, 0.15],
		];
		const g = new THREE.LatheGeometry(
			pts.map(([r, y]) => new THREE.Vector2(r, y)),
			56,
		);
		g.computeVertexNormals();
		return g;
	}, []);
	const handle = useMemo(() => new THREE.TorusGeometry(0.3, 0.075, 14, 36, Math.PI), []);
	return (
		<group position={position} rotation={[0, rot, 0]}>
			<mesh geometry={cup} castShadow receiveShadow>
				<meshPhysicalMaterial color="#efe6d6" roughness={0.32} clearcoat={0.9} clearcoatRoughness={0.18} envMapIntensity={1.2} side={THREE.DoubleSide} />
			</mesh>
			<mesh geometry={handle} position={[0.7, 0.58, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
				<meshPhysicalMaterial color="#efe6d6" roughness={0.32} clearcoat={0.9} clearcoatRoughness={0.18} envMapIntensity={1.2} />
			</mesh>
			{/* cà phê */}
			<mesh position={[0, 0.9, 0]} rotation={[-Math.PI / 2, 0, 0]}>
				<circleGeometry args={[0.7, 48]} />
				<meshPhysicalMaterial color="#2b1408" roughness={0.12} clearcoat={1} clearcoatRoughness={0.05} envMapIntensity={1.6} />
			</mesh>
		</group>
	);
};
const Notebook: React.FC<{position: V3; rot?: number}> = ({position, rot = 0}) => {
	const cover = useMemo(() => slabGeometry(3.0, 4.2, 0.14, 0.03), []);
	const pages = useRoundedBox(2.92, 0.15, 4.12, 0.03, 3);
	const pencil = useMemo(() => {
		const g = new THREE.CylinderGeometry(0.058, 0.058, 2.7, 6);
		g.rotateZ(Math.PI / 2);
		return g;
	}, []);
	const tip = useMemo(() => {
		const g = new THREE.ConeGeometry(0.058, 0.26, 12);
		g.rotateZ(-Math.PI / 2);
		return g;
	}, []);
	return (
		<group position={position} rotation={[0, rot, 0]}>
			<mesh geometry={pages} position={[0, 0.085, 0]} castShadow receiveShadow>
				<meshStandardMaterial color="#efe6cf" roughness={0.9} />
			</mesh>
			<mesh geometry={cover} position={[0, 0.2, 0]} rotation={[-Math.PI / 2, 0, 0]} castShadow receiveShadow>
				<meshPhysicalMaterial color="#1e3a37" roughness={0.62} clearcoat={0.25} clearcoatRoughness={0.5} envMapIntensity={0.8} />
			</mesh>
			{/* dây chun */}
			<mesh position={[1.05, 0.214, 0]} castShadow>
				<boxGeometry args={[0.1, 0.012, 4.22]} />
				<meshStandardMaterial color="#0f1f1d" roughness={0.8} />
			</mesh>
			{/* bút chì */}
			<group position={[-0.3, 0.262, 0.2]} rotation={[0, 1.02, 0]}>
				<mesh geometry={pencil} castShadow>
					<meshPhysicalMaterial color="#e2a92c" roughness={0.4} clearcoat={0.5} clearcoatRoughness={0.3} />
				</mesh>
				<mesh geometry={tip} position={[1.48, 0, 0]} castShadow>
					<meshStandardMaterial color="#e4c39a" roughness={0.8} />
				</mesh>
				<mesh position={[-1.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
					<cylinderGeometry args={[0.06, 0.06, 0.16, 12]} />
					<meshPhysicalMaterial color="#c7c9cc" metalness={1} roughness={0.3} />
				</mesh>
			</group>
		</group>
	);
};

/* ───────────────────────── điện thoại ───────────────────────── */
const PW = 1.5;
const PH = 3.1;
const PT = 0.17; // dày
const PR = 0.3; // bo góc
const RIM = 0.034; // viền kim loại lộ quanh kính
const rrShape = (w: number, h: number, r: number) => {
	const s = new THREE.Shape();
	const x = -w / 2;
	const y = -h / 2;
	s.moveTo(x + r, y);
	s.lineTo(x + w - r, y);
	s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
	s.lineTo(x + w, y + h - r);
	s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
	s.lineTo(x + r, y + h);
	s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
	s.lineTo(x, y + r);
	s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
	return s;
};
/** thân máy: tấm bo góc lớn + vát cạnh tròn (viền kim loại bắt sáng), nằm trên bàn (đáy y = 0, đầu máy hướng −Z) */
const phoneBody = () => {
	const b = 0.03;
	let g: THREE.BufferGeometry = new THREE.ExtrudeGeometry(rrShape(PW - 2 * b, PH - 2 * b, PR - b), {depth: PT - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 7, curveSegments: 28});
	g.rotateX(-Math.PI / 2);
	g.translate(0, b, 0);
	g = toCreasedNormals(g, Math.PI / 5);
	return g;
};
/** bóng tiếp xúc mềm hình chữ nhật bo góc (vật "bám" mặt bàn). alphaMap đọc kênh G → vẽ TRẮNG trên nền ĐEN đặc (không dùng alpha của canvas). */
const SoftShadow: React.FC<{w: number; h: number; r: number; position: V3; rotY: number; opacity: number; margin?: number; color?: string}> = ({w, h, r, position, rotY, opacity, margin = 0.3, color = '#2a1305'}) => {
	const tex = useMemo(() => {
		const c = document.createElement('canvas');
		const k = 110; // px / đơn vị
		c.width = Math.round((w + 2 * margin) * k);
		c.height = Math.round((h + 2 * margin) * k);
		const g = c.getContext('2d')!;
		g.fillStyle = '#000';
		g.fillRect(0, 0, c.width, c.height);
		g.filter = `blur(${(margin * k * 0.3).toFixed(1)}px)`;
		g.fillStyle = '#fff';
		g.beginPath();
		g.roundRect(margin * k, margin * k, w * k, h * k, r * k);
		g.fill();
		const t = new THREE.CanvasTexture(c);
		t.colorSpace = THREE.NoColorSpace;
		return t;
	}, [w, h, r, margin]);
	return (
		<mesh position={position} rotation={[-Math.PI / 2, 0, rotY]} renderOrder={1}>
			<planeGeometry args={[w + 2 * margin, h + 2 * margin]} />
			<meshBasicMaterial color={color} alphaMap={tex} transparent opacity={opacity} depthWrite={false} toneMapped={false} />
		</mesh>
	);
};

/** Vật bóng (kim loại, kính, sứ) cần phản chiếu mạnh hơn mặt bàn: gán thẳng envMap của cảnh vào material
 *  (three chỉ dùng scene.environmentIntensity cho material KHÔNG có envMap riêng → envMapIntensity của material mới có tác dụng). */
const useEnvBoost = (mats: THREE.MeshStandardMaterial[], rot: number) => {
	const {scene} = useThree();
	useLayoutEffect(() => {
		for (const m of mats) {
			if (m.envMap !== scene.environment) {
				m.envMap = scene.environment;
				m.needsUpdate = true;
			}
			m.envMapRotation.set(0, rot, 0);
		}
	});
};
const Phone: React.FC<{f: number; ok: boolean; yaw: number; envRot: number}> = ({f, ok, yaw, envRot}) => {
	const body = useMemo(phoneBody, []);
	const glass = useMemo(() => slabGeometry(PW - 2 * RIM, PH - 2 * RIM, PR - RIM, 0.014), []);
	const btn = useRoundedBox(0.026, 0.05, 0.34, 0.012, 4);
	const btnS = useRoundedBox(0.026, 0.05, 0.2, 0.012, 4);
	const screen = useCanvasTex(LOCK_W, LOCK_H, (g) => drawLock(g, f), [ok, f]);
	const wake = P(f, T_WAKE, T_WAKE + 5);
	const flash = f >= T_WAKE ? P(f, T_WAKE, T_WAKE + 3) - P(f, T_WAKE + 3, T_WAKE + 12, IN_OUT) : 0; // loé nhẹ lúc màn hình bật
	const metal = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#dcdee2', metalness: 1, roughness: 0.2, envMapIntensity: 1.15, clearcoat: 0.5, clearcoatRoughness: 0.15}), []);
	// màn hình: phần lớn là ÁNH SÁNG PHÁT RA (emissive) để chữ giữ tương phản; phần khuếch tán (color xám × map) chỉ để nắng/bóng cửa sổ còn in lên màn
	const glassMat = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#959595', map: screen, emissiveMap: screen, emissive: '#ffffff', roughness: 0.14, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 0.22}), [screen]);
	useEnvBoost([metal, glassMat], envRot);
	glassMat.emissiveIntensity = mix(0.36, 0.56, wake) + 0.14 * flash;
	return (
		<group rotation={[0, yaw * D2R, 0]}>
			<mesh geometry={body} material={metal} castShadow receiveShadow />
			{/* mặt kính + màn khoá */}
			<mesh geometry={glass} material={glassMat} position={[0, PT + 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow />
			{/* nút cạnh */}
			<mesh geometry={btn} material={metal} position={[PW / 2 + 0.006, PT * 0.5, -0.55]} castShadow />
			<mesh geometry={btnS} material={metal} position={[-PW / 2 - 0.006, PT * 0.5, -0.78]} castShadow />
			<mesh geometry={btnS} material={metal} position={[-PW / 2 - 0.006, PT * 0.5, -0.5]} castShadow />
		</group>
	);
};

/* ───────────────────────── bong bóng: vật "ma" chỉ để đổ bóng thật xuống bàn (hình vẽ bằng DOM) ───────────────────────── */
type BubSt = {c: V3; l: V3; r: V3; s: number; a: number; hw: number; hh: number};
const bubAt = (f: number, lay: Lay, m: BubM): BubSt => {
	const slide = (1 - P(f, T_BUB, T_BUB + 12, LAND)) * 1.7;
	const s = 0.7 + 0.3 * POP_OVER_8(c01((f - T_BUB) / 9));
	const hover = 0.014 * flo(f, 3, 0.2) + 0.03 * (1 - P(f, T_BUB, T_BUB + 16, LAND));
	const c: V3 = [lay.bub.x + slide + 0.012 * flo(f, 5, 0.5), lay.bub.y + hover, lay.bub.z - slide * 0.08];
	const hw = (lay.bub.w / 2) * s;
	return {c, l: [c[0] - hw, c[1], c[2]], r: [c[0] + hw, c[1], c[2]], s, a: c01((f - T_BUB) / 2.5), hw, hh: (hw * BUB_H) / m.W0};
};
const BubGhost: React.FC<{b: BubSt; show: boolean; aspect: number}> = ({b, show, aspect}) => {
	const geo = useMemo(() => slabGeometry(aspect, 1, 0.5, 0.02), [aspect]);
	if (!show) return null;
	// viên thuốc nằm ngang: không vẽ màu (colorWrite=false) nhưng vẫn đổ bóng
	return (
		<group position={b.c} scale={[b.hh * 2, 1, b.hh * 2]}>
			<mesh geometry={geo} rotation={[-Math.PI / 2, 0, 0]} castShadow>
				<meshBasicMaterial colorWrite={false} depthWrite={false} />
			</mesh>
		</group>
	);
};

/* ───────────────────────── lớp DOM: ghost ống kính lục giác, bụi nắng, lá tiền cảnh ───────────────────────── */
const HEX = 'polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0 50%)';
const HexGhosts: React.FC<{sx: number; sy: number; VW: number; VH: number; f: number}> = ({sx, sy, VW, VH, f}) => {
	const cx = VW / 2;
	const cy = VH / 2;
	return (
		<AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen'}}>
			{Array.from({length: 8}).map((_, i) => {
				const k = -0.25 + i * 0.24 + rnd(i, 71) * 0.1; // vị trí dọc trục "nguồn sáng → tâm khung"
				const x = cx + (cx - sx) * k + (rnd(i, 72) - 0.5) * 240 + flo(f, 7 + i, i / 8) * 14;
				const y = cy + (cy - sy) * k + (rnd(i, 73) - 0.5) * 200 + flo(f, 5 + i, i / 5) * 12;
				const r = (70 + rnd(i, 74) * 110) * (VH > VW ? 1 : 0.9);
				const col = i % 3 === 0 ? '255,150,190' : i % 3 === 1 ? '196,150,255' : '255,186,130';
				const o = (0.1 + rnd(i, 75) * 0.09) * (0.75 + 0.25 * flo(f, 3 + i, i / 7));
				return <div key={i} style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, clipPath: HEX, background: `radial-gradient(circle at 50% 50%, rgba(${col},${(o * 0.55).toFixed(3)}) 0%, rgba(${col},${o.toFixed(3)}) 78%, rgba(${col},${(o * 1.5).toFixed(3)}) 100%)`, filter: 'blur(1.6px)', transform: `rotate(${(12 + i * 7).toFixed(0)}deg)`}} />;
			})}
		</AbsoluteFill>
	);
};

/** thứ ở GẦN ống kính (lá cây mờ ở mép khung): ghim vào điểm 3D cao trên mặt bàn → parallax mạnh khi máy đi */
const LEAF_PATH = 'M0 0 C 40 -70 150 -92 260 -18 C 150 46 46 52 0 0 Z';
const FgLeaves: React.FC<{pr: (p: V3) => {x: number; y: number; depth: number; ppu: number}; focus: number; f: number; land: boolean}> = ({pr, focus, f, land}) => {
	const clusters: {p: V3; rot: number; n: number; s: number}[] = land
		? [
				{p: [-3.1, 2.6, -1.9], rot: 28, n: 5, s: 1.25},
				{p: [4.9, 2.9, 2.1], rot: 205, n: 5, s: 1.3},
				{p: [4.6, 2.3, -2.3], rot: 150, n: 4, s: 1.0},
			]
		: [
				{p: [-1.6, 2.5, -1.85], rot: 38, n: 5, s: 1.1},
				{p: [2.75, 2.6, 3.5], rot: 214, n: 4, s: 0.9},
				{p: [3.45, 2.2, -1.75], rot: 160, n: 4, s: 1.0},
			];
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			{clusters.map((c, ci) => {
				const q = pr([c.p[0] + 0.05 * flo(f, 5, ci / 3), c.p[1], c.p[2] + 0.04 * flo(f, 7, ci / 4)]);
				if (q.depth < 0.6) return null;
				const sc = (q.ppu / 300) * c.s;
				const blur = Math.min(46, 9 + 30 * Math.abs(focus / q.depth - 1) * (q.ppu / 300));
				return (
					<div key={ci} style={{position: 'absolute', left: q.x, top: q.y, width: 0, height: 0, transform: `rotate(${(c.rot + 2.5 * flo(f, 5, ci / 3)).toFixed(2)}deg) scale(${sc.toFixed(4)})`, filter: `blur(${blur.toFixed(1)}px)`}}>
						<svg width={10} height={10} style={{overflow: 'visible', position: 'absolute'}}>
							{Array.from({length: c.n}).map((_, i) => {
								const a = -52 + (i * 104) / (c.n - 1) + 5 * flo(f, 3 + i, i / 5 + ci);
								const ls = 1.25 + rnd(i + ci * 10, 81) * 0.75;
								return (
									<g key={i} transform={`rotate(${a.toFixed(2)}) scale(${ls.toFixed(3)})`}>
										<path d={LEAF_PATH} fill={i % 2 ? '#2c4a26' : '#3a5c2c'} />
										<path d="M4 0 C 90 -30 170 -30 250 -18" stroke="#6f8f45" strokeWidth={5} fill="none" opacity={0.5} />
									</g>
								);
							})}
						</svg>
					</div>
				);
			})}
		</AbsoluteFill>
	);
};

/* ───────────────────────── CẢNH ───────────────────────── */
export const S5: React.FC = () => {
	const f = useCurrentFrame();
	const {VW, VH, land, L} = useFmt();
	const ok = useFonts();
	const lay = L(DOC, NGANG);
	// eslint-disable-next-line react-hooks/exhaustive-deps
	const m = useMemo(bubbleMetrics, [ok]);

	const st = camAt(f, lay);
	const pr = makeProj(st, VW, VH);
	const b = bubAt(f, lay, m);
	const pl = pr(b.l);
	const prr = pr(b.r);
	const bcx = (pl.x + prr.x) / 2;
	const bcy = (pl.y + prr.y) / 2;
	const bLen = Math.hypot(prr.x - pl.x, prr.y - pl.y);
	const bAng = Math.atan2(prr.y - pl.y, prr.x - pl.x);
	const bScale = bLen / m.W0;
	// nhoè chuyển động lúc bong bóng lao vào
	const b0 = bubAt(f - 1, lay, m);
	const vpx = Math.abs(b0.c[0] - b.c[0]) * pl.ppu;
	const mblur = f >= T_BUB && vpx > 5 ? Math.min(26, 0.3 * vpx) / Math.max(bScale, 0.2) : 0;

	// lấy nét: màn hình → thông báo (punch-in) → bong bóng (rack)
	const {PU} = phases(f);
	const RACK = P(f, T_BUB + 1, T_BUB + 15, IN_OUT);
	const yaw = lay.phoneYaw * D2R;
	const notiZ = 0.34;
	const fp: V3 = [mix(mix(0, Math.sin(yaw) * notiZ, PU), lay.bub.x, RACK), mix(PT, lay.bub.y, RACK), mix(mix(0.05, Math.cos(yaw) * notiZ, PU), lay.bub.z, RACK)];
	const focus = pr(fp).depth - 0.4 * RACK; // bong bóng là DOM (luôn nét) → kéo mặt phẳng nét lên cao để bàn + máy mềm đi
	const range = mix(mix(2.7, 2.1, PU), 1.0, RACK);
	const bokeh = mix(mix(4.5, 4.2, PU), 6, RACK);

	// nắng trôi chậm (khung cửa + bóng lá dịch dần sang phải-xuống)
	const sunT: V3 = [lay.sunTarget[0] + f * 0.0052, 0, lay.sunTarget[2] + f * 0.0022];
	// nguồn "ghost ống kính": một điểm nắng trên bàn phía trên-trái máy
	const src = pr([lay.sunTarget[0] - 1.6, 0, -2.4]);
	const envRot = 0.5 + f * 0.007; // môi trường phản chiếu xoay chậm → vệt sáng trượt trên kính + viền thép

	return (
		<AbsoluteFill style={{background: '#c99866', overflow: 'hidden'}}>
			<Stage3D bg="#c99866" fov={lay.fov} env={G.env} envRot={envRot} shadowType={G.sh}>
				<Rig st={st} />
				<hemisphereLight args={[G.sky, G.gnd, G.hemi]} />
				<Sun f={f} target={sunT} intensity={G.sun} color={G.sunCol} />
				<Table tint={G.tint} />
				{land ? (
					<>
						<Mug position={[4.05, 0, -1.1]} rot={-0.7} />
						<Notebook position={[4.8, 0, 2.5]} rot={0.3} />
					</>
				) : null}
				<SoftShadow w={PW} h={PH} r={PR} position={[0.02, 0.003, 0.03]} rotY={yaw} opacity={0.42} />
				<Phone f={f} ok={ok} yaw={lay.phoneYaw} envRot={envRot} />
				<BubGhost b={b} show={f >= T_BUB} aspect={m.W0 / BUB_H} />
				<Fx focus={focus} range={range} bokeh={bokeh} bloom={0.34} thr={0.92} vig={G.vig} tone={G.tone} />
			</Stage3D>
			<HexGhosts sx={src.x} sy={src.y} VW={VW} VH={VH} f={f} />
			{/* bong bóng + menu từ chối: DOM sắc nét, ghim theo 2 đầu bong bóng trong không gian */}
			{f >= T_BUB ? (
				<div style={{position: 'absolute', left: bcx, top: bcy, width: 0, height: 0, transform: `rotate(${bAng.toFixed(5)}rad) scale(${bScale.toFixed(5)})`, opacity: b.a, filter: mblur > 0.4 ? `blur(${mblur.toFixed(1)}px)` : undefined}}>
					<div style={{position: 'absolute', left: -m.W0 / 2, top: -BUB_H / 2}}>
						<BubbleUI f={f} m={m} />
					</div>
				</div>
			) : null}
			<FgLeaves pr={pr} focus={focus} f={f} land={land} />
			<Vig c="70,32,6" o={G.vigDom} inner={48} />
		</AbsoluteFill>
	);
};
