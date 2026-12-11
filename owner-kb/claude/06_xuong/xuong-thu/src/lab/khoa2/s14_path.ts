// S14 · đường thời gian + đường máy quay (toàn hàm thuần của frame, dùng chung cho three và DOM).
// Hành lang chạy dọc trục −z: cổng k đứng ở z = −GAP·k. Máy tới cổng đúng frame ARR[k], đọc thẻ (vẫn trôi),
// thẻ lật lên, máy lao qua cổng; cuối cùng lùi ngược xuyên cả 4 cổng.
// Đường máy = TỔNG các đoạn dịch chuyển chồng lấn nhau (cú lao + quãng trôi), mỗi đoạn một đường cong ease riêng:
// cú lao "vọt nhanh – đáp dài" (97 % quãng xong đúng frame tới), quãng trôi lúc đọc không bao giờ về 0 → một đường liền, không khựng.
import {Easing} from 'remotion';
import {IN_OUT, LAND, type Ease} from '../../motion/easing';
import {P, c01, flo} from './kit';

export type V3 = [number, number, number];

export const ARR = [74, 147, 220, 294]; // frame tới từng cổng (đầu ô nhịp)
export const GAP = 14; // khoảng cách 2 cổng
export const gz = (k: number) => -GAP * k;
export const READ = 46; // đọc thẻ tới ARR + READ rồi thẻ mới lật
export const FLIP0 = 46; // thẻ bắt đầu lật (tính từ ARR)
export const FLIP1 = 58;
export const LEG0 = 25; // cú lao bắt đầu trước frame tới 25 frame …
export const LEG1 = 11; // … và tan hết sau frame tới 11 frame (97 % quãng đã xong ở frame tới)
export const PULL0 = 340; // bắt đầu lùi ngược
export const PULL1 = 367; // đáp (đầu ô nhịp thứ 6)
export const DUR = 441;
export const BEAT = 73.47 / 4;
export const FLIP_MAX = (82 * Math.PI) / 180;

export const PLUM = '#190f22';
export const LV = [
	{img: 'aimm/lv1-foundation.png', ar: 1600 / 310, c: '#ef5f26', c2: '#b9360f', fog: '#1e0f0b', hot: '#ffb27a'},
	{img: 'aimm/lv2-creator-commerce.png', ar: 1600 / 439, c: '#2f66ff', c2: '#1a3fb8', fog: '#080e26', hot: '#9db8ff'},
	{img: 'aimm/lv3-production.png', ar: 1600 / 670, c: '#16a35c', c2: '#0b6b3a', fog: '#061a14', hot: '#8dffbf'},
	{img: 'aimm/lv4-manifesto.png', ar: 1600 / 583, c: '#d1367a', c2: '#8f1d52', fog: '#200a1b', hot: '#ff9ccb'},
];

/** bố cục thế giới 3D theo khung (dọc / ngang) */
export type Lay = {
	land: boolean;
	fov: number; // fov dọc lúc đứng đọc
	fovK: number; // nở thêm khi lao
	gw: number; // lòng cổng: rộng
	gh: number; // lòng cổng: cao
	bar: number; // bề dày thanh khung
	dep: number; // bề sâu khung
	cw: number; // thẻ: rộng
	ch: number; // thẻ: cao
	cy: number; // tâm thẻ (cao)
	dR0: number; // khoảng đọc lúc tới
	dR1: number; // khoảng đọc lúc rời (trôi vào)
	ax0: number; // máy lệch ngang lúc tới
	ax1: number; // … lúc rời
	lx: number; // điểm nhìn lệch ngang (khung ngang: đẩy cổng về 1/3)
	ly: number; // điểm nhìn: cao
	camY: [number, number][]; // cao độ máy ở từng cổng [tới, rời]
	intro: {p0: V3; p1: V3; look: V3};
	fin: {p0: V3; p1: V3; l0: V3; l1: V3};
	paper: {pos: V3; tilt: number; w: number; h: number};
	px: number; // hàng cột hai bên: lệch ngang
};

/** cổng chẵn: máy đứng lệch trái (khung ngang: cổng rơi vào 1/3 phải); cổng lẻ: ngược lại */
export const side = (k: number) => (k % 2 === 0 ? -1 : 1);

export type CamPose = {pos: V3; look: V3; fov: number; roll: number; speed: number};

/** cú lao: lấy đà ngắn → vọt (đỉnh ~4× trung bình) → đáp rất dài. 50 % quãng ở 39 % thời gian, 90 % ở 61 %, 97 % ở 77 %. */
const RUSH: Ease = Easing.bezier(0.6, 0, 0.1, 1);
/** quãng trôi lúc đọc: rời chậm, nhanh dần rồi lơi — tốc độ đổi liên tục, không đều tăm tắp */
const DRIFT: Ease = Easing.bezier(0.3, 0, 0.62, 1);

type Seg = {t0: number; t1: number; d: V3; ease: Ease};
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const track = (base: V3, segs: Seg[]) => (f: number): V3 => {
	let x = base[0];
	let y = base[1];
	let z = base[2];
	for (const s of segs) {
		if (f <= s.t0) continue;
		const e = f >= s.t1 ? 1 : s.ease((f - s.t0) / (s.t1 - s.t0));
		x += s.d[0] * e;
		y += s.d[1] * e;
		z += s.d[2] * e;
	}
	return [x, y, z];
};

const cache = new Map<Lay, (f: number) => CamPose>();
const build = (lay: Lay) => {
	const ps: Seg[] = [];
	const ls: Seg[] = [];
	// mở cảnh: trôi chậm về phía khay giấy
	ps.push({t0: -24, t1: 104, d: sub(lay.intro.p1, lay.intro.p0), ease: DRIFT}); // đoạn giữa (nhanh nhất) rơi đúng lúc đọc câu chốt
	let prevPos = lay.intro.p1;
	let prevLook = lay.intro.look;
	for (let k = 0; k < 4; k++) {
		const s = side(k);
		const z = gz(k);
		const a: V3 = [s * lay.ax0, lay.camY[k][0], z + lay.dR0];
		const b: V3 = [s * lay.ax1, lay.camY[k][1], z + lay.dR1];
		ps.push({t0: ARR[k] - LEG0, t1: ARR[k] + LEG1, d: sub(a, prevPos), ease: RUSH}); // lao tới cổng k
		ps.push({t0: ARR[k] - 6, t1: (k < 3 ? ARR[k] + READ : PULL0) + 13, d: sub(b, a), ease: DRIFT}); // trôi lúc đọc
		prevPos = b;
		const lk: V3 = [s * lay.lx, lay.ly, z];
		const t0 = k === 0 ? 50 : ARR[k - 1] + FLIP0 + 1;
		ls.push({t0, t1: t0 + 15, d: sub(lk, prevLook), ease: IN_OUT});
		prevLook = lk;
	}
	// lùi ngược xuyên 4 cổng rồi trôi tiếp
	ps.push({t0: PULL0 - 2, t1: PULL0 + 38, d: sub(lay.fin.p0, prevPos), ease: RUSH});
	ps.push({t0: PULL1 - 10, t1: DUR + 16, d: sub(lay.fin.p1, lay.fin.p0), ease: DRIFT});
	ls.push({t0: PULL0 - 2, t1: PULL0 + 17, d: sub(lay.fin.l0, prevLook), ease: IN_OUT});
	ls.push({t0: PULL1 - 10, t1: DUR + 16, d: sub(lay.fin.l1, lay.fin.l0), ease: DRIFT});
	const rawPos = track(lay.intro.p0, ps);
	const rawLook = track(lay.intro.look, ls);
	const TAU = Math.PI * 2;
	return (f: number): CamPose => {
		const p = rawPos(f);
		const a = rawPos(f - 0.5);
		const b = rawPos(f + 0.5);
		const speed = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
		const l = rawLook(f);
		// lực nổi hữu cơ (chu kỳ lệch nhau, không lặp trong cảnh) — máy như cầm tay có gimbal, không bao giờ đứng hẳn
		const pos: V3 = [
			p[0] + 0.05 * flo(f, 7) + 0.03 * Math.sin((TAU * f) / 53 + 1),
			p[1] + 0.04 * flo(f, 5, 0.3) + 0.022 * Math.sin((TAU * f) / 47 + 2),
			p[2] + 0.03 * flo(f, 11, 0.2) + 0.03 * Math.sin((TAU * f) / 61),
		];
		const look: V3 = [l[0] + 0.04 * flo(f, 13, 0.6), l[1] + 0.03 * flo(f, 7, 0.9), l[2]];
		const vx = b[0] - a[0];
		const bank = Math.max(-0.07, Math.min(0.07, -vx * 0.45));
		return {pos, look, fov: lay.fov + lay.fovK * (1 - Math.exp(-speed * 1.5)), roll: bank + 0.008 * flo(f, 9, 0.3), speed};
	};
};

export const camAt = (f: number, lay: Lay): CamPose => {
	let fn = cache.get(lay);
	if (!fn) {
		fn = build(lay);
		cache.set(lay, fn);
	}
	return fn(f);
};

/** xung sáng tắt dần sau mốc t0 (0 trước mốc) */
const pop = (f: number, t0: number, len = 12) => (f < t0 ? 0 : (1 - LAND(c01((f - t0) / len))) * (f - t0 < 1 ? 0.6 : 1));

/** độ sáng đèn cổng k: 0.02 (chờ) → bật khi thẻ trước lật → nhấn theo phách */
export const gateOn = (f: number, k: number) => {
	const t0 = k === 0 ? 48 : ARR[k - 1] + FLIP0;
	const e = P(f, t0, t0 + 12, IN_OUT);
	let v = 0.02 + 0.98 * e;
	v += 0.55 * e * pop(f, t0 + 9, 10); // loé lúc vừa bật
	v += 0.3 * pop(f, ARR[k], 14); // nhấn đúng phách tới
	v += 0.035 * e * flo(f, 2, k / 4); // đèn "thở" rất khẽ
	if (f >= PULL1 - 1) {
		v += 0.45 * pop(f, PULL1, 16);
		// xung chạy dọc lộ trình 1→4 theo từng phách
		for (let n = 1; n <= 3; n++) v += 0.4 * pop(f, PULL1 + n * BEAT + k * 3, 12);
	}
	return v;
};

/** góc lật thẻ (rad): 0 = treo thẳng, FLIP_MAX = lật lên trần. Thẻ 4 không lật. */
export const flipAt = (f: number, k: number) => (k < 3 ? FLIP_MAX * P(f, ARR[k] + FLIP0, ARR[k] + FLIP1, IN_OUT) : 0);

const hex = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
export const mixHex = (a: string, b: string, t: number) => {
	const A = hex(a);
	const B = hex(b);
	const k = c01(t);
	return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('');
};

/** màu sương/nền theo vùng: mận (mở) → hổ phách → lam đêm → lục sẫm → rượu vang → mận (tổng kết) */
export const fogAt = (f: number) => {
	let c = mixHex('#0c0712', PLUM, P(f, 0, 14, IN_OUT));
	c = mixHex(c, LV[0].fog, P(f, 50, 66, IN_OUT));
	// máy xuyên khung cổng k ở khoảng ARR[k+1] − 10 → đổi vùng màu quanh mốc đó
	for (let k = 0; k < 3; k++) c = mixHex(c, LV[k + 1].fog, P(f, ARR[k + 1] - 16, ARR[k + 1] - 4, IN_OUT));
	c = mixHex(c, '#170e20', P(f, PULL0 + 4, PULL0 + 24, IN_OUT));
	return c;
};

/** điểm lấy nét (toạ độ thế giới) + độ sâu vùng nét */
export const focusAt = (f: number, lay: Lay): {target: V3; range: number} => {
	const pose = camAt(f, lay);
	// mở cảnh: nét ở tờ giấy sát máy → kéo nét sang thẻ 1
	const toGate = P(f, 50, 64, IN_OUT);
	const pp = lay.paper.pos;
	let t: V3 = [pp[0] + (pose.look[0] - pp[0]) * toGate, pp[1] + (pose.look[1] - pp[1]) * toGate, pp[2] + (pose.look[2] - pp[2]) * toGate];
	let range = 1.2 + 2.6 * toGate;
	const fin = P(f, PULL0, PULL0 + 14, IN_OUT);
	if (fin > 0) {
		const g: V3 = [0, lay.gh * 0.5, gz(0) - 3];
		t = [t[0] + (g[0] - t[0]) * fin, t[1] + (g[1] - t[1]) * fin, t[2] + (g[2] - t[2]) * fin];
		range += 105 * fin; // tổng kết: nét sâu, cổng xa chỉ mềm dần
	}
	return {target: t, range};
};
