// viet-motion: camera 3D theo keyframe cho @remotion/three — đi qua các "trạm" bằng 1 đường liền mạch.
// - Vị trí và điểm nhìn: CatmullRom (centripetal) qua các khoá; thời gian: nội suy bậc 3 đơn điệu (Fritsch–Carlson)
//   → vận tốc liên tục qua mọi khoá (chuyển động cuối cảnh trước = chuyển động đầu cảnh sau, không khựng).
// - Lực "nổi" hữu cơ (tổng sin chu kỳ số nguyên tố) + roll khẽ → camera như trên gimbal, không cứng.
// - projector(): chiếu điểm 3D ra toạ độ màn hình để đặt chữ DOM "sống trong không gian" mà vẫn sắc nét.
import * as THREE from 'three';

export type V3 = [number, number, number];
export type CamKey = {f: number; pos: V3; look: V3; fov: number};
export type CamState = {pos: THREE.Vector3; look: THREE.Vector3; fov: number; roll: number};

/** Nội suy bậc 3 đơn điệu: keys [x, y] tăng dần theo x; đầu/cuối có độ dốc 0 nếu `easeEnds`. */
export const monotone = (keys: [number, number][], easeEnds = true) => {
	const n = keys.length;
	const dx = keys.slice(1).map((k, i) => k[0] - keys[i][0]);
	const dy = keys.slice(1).map((k, i) => k[1] - keys[i][1]);
	const m = dy.map((v, i) => v / dx[i]);
	const t = new Array(n).fill(0);
	for (let i = 1; i < n - 1; i++) {
		t[i] = m[i - 1] * m[i] <= 0 ? 0 : (3 * (dx[i - 1] + dx[i])) / ((2 * dx[i] + dx[i - 1]) / m[i - 1] + (dx[i] + 2 * dx[i - 1]) / m[i]);
	}
	t[0] = easeEnds ? 0 : m[0];
	t[n - 1] = easeEnds ? 0 : m[n - 2];
	return (x: number) => {
		if (x <= keys[0][0]) return keys[0][1];
		if (x >= keys[n - 1][0]) return keys[n - 1][1];
		let i = 0;
		while (x > keys[i + 1][0]) i++;
		const h = dx[i];
		const s = (x - keys[i][0]) / h;
		return (
			(2 * s ** 3 - 3 * s ** 2 + 1) * keys[i][1] +
			(s ** 3 - 2 * s ** 2 + s) * h * t[i] +
			(-2 * s ** 3 + 3 * s ** 2) * keys[i + 1][1] +
			(s ** 3 - s ** 2) * h * t[i + 1]
		);
	};
};

const TAU = Math.PI * 2;
const wave = (f: number, fps: number, sec: number, phase = 0) => Math.sin((TAU * f) / (sec * fps) + phase);

/** Camera đi qua các khoá. `float` = biên độ lực nổi (0 = tắt). */
export const keyedCamera = (keys: CamKey[], fps: number, float = 1) => {
	const posCurve = new THREE.CatmullRomCurve3(keys.map((k) => new THREE.Vector3(...k.pos)), false, 'centripetal');
	const lookCurve = new THREE.CatmullRomCurve3(keys.map((k) => new THREE.Vector3(...k.look)), false, 'centripetal');
	const param = monotone(keys.map((k, i) => [k.f, i / (keys.length - 1)] as [number, number]));
	const fovAt = monotone(keys.map((k) => [k.f, k.fov] as [number, number]));
	return (f: number): CamState => {
		const u = Math.min(1, Math.max(0, param(f)));
		const pos = posCurve.getPoint(u);
		const look = lookCurve.getPoint(u);
		if (float > 0) {
			pos.x += float * (0.1 * wave(f, fps, 7) + 0.045 * wave(f, fps, 3, 1.1));
			pos.y += float * (0.08 * wave(f, fps, 5, 0.4) + 0.035 * wave(f, fps, 2, 2.3));
			pos.z += float * 0.06 * wave(f, fps, 11, 0.9);
			look.x += float * 0.05 * wave(f, fps, 13, 0.7);
			look.y += float * 0.04 * wave(f, fps, 7, 1.9);
		}
		return {pos, look, fov: fovAt(f), roll: (float * 0.8 * wave(f, fps, 9, 0.3) * Math.PI) / 180};
	};
};

/** Áp trạng thái lên camera three.js. */
export const applyCam = (cam: THREE.PerspectiveCamera, s: CamState) => {
	cam.position.copy(s.pos);
	cam.up.set(Math.sin(s.roll), Math.cos(s.roll), 0);
	cam.lookAt(s.look);
	cam.fov = s.fov;
	cam.near = 0.05;
	cam.far = 400;
	cam.updateProjectionMatrix();
	cam.updateMatrixWorld();
};

/** Chiếu điểm 3D → màn hình (px). depth = khoảng cách dọc hướng nhìn; scale(ref) = ref/depth. */
export const projector = (w: number, h: number) => {
	const cam = new THREE.PerspectiveCamera(30, w / h, 0.05, 400);
	return (s: CamState, p: V3) => {
		applyCam(cam, s);
		const v = new THREE.Vector3(...p);
		const dir = new THREE.Vector3();
		cam.getWorldDirection(dir);
		const depth = v.clone().sub(cam.position).dot(dir);
		const ndc = v.clone().project(cam);
		// px trên mỗi đơn vị thế giới ở độ sâu này
		const pxPerUnit = h / 2 / (Math.tan(((s.fov / 2) * Math.PI) / 180) * Math.max(depth, 0.001));
		return {x: ((ndc.x + 1) / 2) * w, y: ((1 - ndc.y) / 2) * h, depth, pxPerUnit, visible: depth > 0.05};
	};
};

/** Độ nhoè (px) theo ống kính: vật ở khoảng cách d khi đang lấy nét ở dFocus. */
export const cocBlur = (d: number, dFocus: number, k = 70, max = 26) => Math.min(max, k * Math.abs(dFocus / Math.max(d, 0.01) - 1));
