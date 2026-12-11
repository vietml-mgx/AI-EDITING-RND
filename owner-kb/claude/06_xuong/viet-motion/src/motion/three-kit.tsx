// viet-motion: hình khối dùng chung cho cảnh 3D (@remotion/three). Tất cả deterministic.
import {useMemo} from 'react';
import * as THREE from 'three';
import {MAGENTX, colorAt} from './palette';

export const TAU = Math.PI * 2;

/** Màu dọc hành trình brand (poline) → THREE.Color (sRGB). */
export const tone3 = (t: number, anchors: string[] = MAGENTX) => {
	const c = colorAt(anchors, t);
	return new THREE.Color().setHSL(c[0] / 360, c[1], c[2], THREE.SRGBColorSpace);
};

export const roundedRect = (w: number, h: number, r: number) => {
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
	return s;
};

/** Thẻ phẳng bo góc có UV 0–1 phủ đúng khung (để dán ảnh/video). */
export const cardGeometry = (w: number, h: number, r: number) => {
	const g = new THREE.ShapeGeometry(roundedRect(w, h, r), 16);
	const pos = g.attributes.position;
	const uv = new Float32Array(pos.count * 2);
	for (let i = 0; i < pos.count; i++) {
		uv[i * 2] = (pos.getX(i) + w / 2) / w;
		uv[i * 2 + 1] = (pos.getY(i) + h / 2) / h;
	}
	g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
	return g;
};

/** Texture phủ kín (cover) thẻ tỉ lệ cardAspect, zoom quanh tiêu điểm (fx, fy 0–1, gốc dưới trái). */
export const coverTexture = (src: THREE.Texture, imgAspect: number, cardAspect: number, zoom = 1, fx = 0.5, fy = 0.5, flip = false) => {
	const t = src.clone();
	t.colorSpace = THREE.SRGBColorSpace;
	let rx = 1;
	let ry = 1;
	if (imgAspect > cardAspect) rx = cardAspect / imgAspect;
	else ry = imgAspect / cardAspect;
	rx /= zoom;
	ry /= zoom;
	const ox = Math.min(1 - rx, Math.max(0, fx - rx / 2));
	const oy = Math.min(1 - ry, Math.max(0, fy - ry / 2));
	t.wrapS = THREE.RepeatWrapping;
	t.repeat.set(flip ? -rx : rx, ry);
	t.offset.set(flip ? ox + rx : ox, oy);
	t.needsUpdate = true;
	return t;
};

/** Viên thuốc (nút) khối, vát mép mềm. */
export const pillGeometry = (w: number, h: number, depth = 0.28) => {
	const g = new THREE.ExtrudeGeometry(roundedRect(w, h, h / 2), {
		depth,
		bevelEnabled: true,
		bevelThickness: 0.06,
		bevelSize: 0.06,
		bevelSegments: 5,
		curveSegments: 18,
	});
	g.center();
	return g;
};

/** Chữ X của logo MagentX = 2 thanh bo tròn vát mềm. */
export const useXGeometry = () =>
	useMemo(() => {
		const bar = (rot: number) => {
			const g = new THREE.ExtrudeGeometry(roundedRect(3.2, 0.62, 0.31), {
				depth: 0.42,
				bevelEnabled: true,
				bevelThickness: 0.1,
				bevelSize: 0.1,
				bevelSegments: 5,
				curveSegments: 14,
			});
			g.center();
			g.rotateZ(rot);
			return g;
		};
		return [bar(Math.PI / 4), bar(-Math.PI / 4)];
	}, []);

/** Con trỏ chuột (mũi tên) khối, đầu nhọn tại gốc toạ độ. */
export const arrowGeometry = () => {
	const s = new THREE.Shape();
	const p: [number, number][] = [
		[0, 0],
		[0, -1.0],
		[0.25, -0.76],
		[0.43, -1.17],
		[0.6, -1.1],
		[0.42, -0.7],
		[0.74, -0.7],
	];
	s.moveTo(...p[0]);
	p.slice(1).forEach((q) => s.lineTo(...q));
	s.lineTo(...p[0]);
	return new THREE.ExtrudeGeometry(s, {depth: 0.08, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 3});
};

/** Vệt bóng mềm hữu cơ (alpha map) — vẽ bằng canvas, deterministic theo seed. */
export const blobTexture = (seed: number, size = 256) => {
	const c = document.createElement('canvas');
	c.width = size;
	c.height = size;
	const g = c.getContext('2d') as CanvasRenderingContext2D;
	g.fillStyle = '#000';
	g.fillRect(0, 0, size, size);
	g.filter = `blur(${Math.round(size * 0.07)}px)`;
	g.fillStyle = '#fff';
	g.beginPath();
	const n = 48;
	for (let i = 0; i <= n; i++) {
		const a = (i / n) * TAU;
		const r = size * (0.26 + 0.07 * Math.sin(a * 3 + seed) + 0.04 * Math.cos(a * 2 + seed * 1.7));
		const x = size / 2 + Math.cos(a) * r;
		const y = size / 2 + Math.sin(a) * r * 0.78;
		if (i === 0) g.moveTo(x, y);
		else g.lineTo(x, y);
	}
	g.fill();
	const t = new THREE.CanvasTexture(c);
	t.needsUpdate = true;
	return t;
};
