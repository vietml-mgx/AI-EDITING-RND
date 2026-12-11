// Chữ X thương hiệu MagentX dạng hình học 3D (three.js) — 3 mảnh dò từ Logo-62.png (IoU 99.8%).
import * as THREE from 'three';
import POLY from '../../public/brand/magentx-x.poly.json';

type P = {hole: boolean; area: number; norm: [number, number][]};
export const X_PIECES: [number, number][][] = (POLY.polys as unknown as P[])
	.filter((p) => !p.hole)
	.sort((a, b) => b.area - a.area)
	.map((p) => p.norm);

/** Hình 2D của từng mảnh (đơn vị: cạnh lớn nhất của cả logo = size), trục y hướng lên */
export const xShapes = (size: number) =>
	X_PIECES.map((pts) => {
		const s = new THREE.Shape();
		pts.forEach(([x, y], i) => (i ? s.lineTo(x * size, y * size) : s.moveTo(x * size, y * size)));
		s.closePath();
		return s;
	});

/** Khối đùn có vát cạnh, mặt trước hướng +Z, tâm độ dày ở z=0 */
export const xGeometry = (size: number, depth: number, bevel = 0.03) => {
	const g = new THREE.ExtrudeGeometry(xShapes(size), {depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 1});
	g.translate(0, 0, -depth / 2);
	g.computeVertexNormals();
	return g;
};

/** Đỉnh + chỉ số tam giác cho collider trimesh của Rapier */
export const trimeshOf = (g: THREE.BufferGeometry) => {
	const pos = g.getAttribute('position');
	const vertices = new Float32Array(pos.array as ArrayLike<number>);
	const indices = g.index ? new Uint32Array(g.index.array as ArrayLike<number>) : new Uint32Array(Array.from({length: pos.count}, (_, i) => i));
	return {vertices, indices};
};
