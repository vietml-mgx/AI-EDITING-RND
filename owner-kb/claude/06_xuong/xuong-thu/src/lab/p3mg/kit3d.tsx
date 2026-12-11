// PHASE 3 · v2 — "PHÒNG DỰNG TRONG BÓNG TỐI" dựng thành KHÔNG GIAN 3D THẬT (Việt QC1: "kết hợp 3D camera, texture kĩ hơn, bớt 2D, chuyển động
// có breath + easing mượt"). CSS 3D: thế giới đặt quanh tâm khung, camera = biến đổi ngược của thế giới (dolly/truck/yaw/pitch), mọi
// keyframe nội suy easeInOutCubic + "thở" liên tục (sin chu kỳ lẻ 4.7/5.3/6.1/7.2 s) → không frame nào đứng chết.
// Lấy nét theo chiều sâu (DOF): lớp càng xa mặt phẳng nét càng nhoè (039). Texture thật từ Pinterest: tường plaster teal, dải phim scan,
// bụi xước phim (chỉ trên tường xa), light leak teal–cam (cú drop / vết cắt).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {W, H, FPS} from './kit';

export const PERSP = 1400;
export type Cam = {x: number; y: number; z: number; yaw: number; pitch: number; roll: number; focus: number};
export type CamKey = Partial<Cam> & {f: number; e?: 'io' | 'out' | 'in' | 'sine'};
const EASE = {
	io: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
	out: (t: number) => 1 - Math.pow(1 - t, 3),
	in: (t: number) => t * t * t,
	sine: (t: number) => -(Math.cos(Math.PI * t) - 1) / 2,
};
const Z: Cam = {x: 0, y: 0, z: 0, yaw: 0, pitch: 0, roll: 0, focus: 0};
export const camAt = (f: number, keys: CamKey[], breathe = 1): Cam => {
	const full: (Cam & {f: number; e?: CamKey['e']})[] = [];
	keys.forEach((k, i) => full.push({...(i ? full[i - 1] : Z), ...k} as Cam & {f: number}));
	let a = full[0], b = full[0], t = 0;
	if (f >= full[full.length - 1].f) a = b = full[full.length - 1];
	else if (f > full[0].f)
		for (let i = 0; i < full.length - 1; i++)
			if (f >= full[i].f && f <= full[i + 1].f) { a = full[i]; b = full[i + 1]; t = EASE[b.e ?? 'io']((f - a.f) / Math.max(1, b.f - a.f)); break; }
	const L = (k: keyof Cam) => a[k] + (b[k] - a[k]) * t;
	const s = f / FPS;
	return {
		x: L('x') + breathe * 11 * Math.sin((2 * Math.PI * s) / 4.7),
		y: L('y') + breathe * 7 * Math.sin((2 * Math.PI * s) / 6.1 + 1),
		z: L('z') + breathe * 14 * Math.sin((2 * Math.PI * s) / 5.9 + 2.2),
		yaw: L('yaw') + breathe * 0.7 * Math.sin((2 * Math.PI * s) / 5.3 + 0.5),
		pitch: L('pitch') + breathe * 0.45 * Math.sin((2 * Math.PI * s) / 7.2 + 2),
		roll: L('roll') + breathe * 0.25 * Math.sin((2 * Math.PI * s) / 8.1 + 4),
		focus: L('focus'),
	};
};

// thế giới 3D: gốc toạ độ = tâm khung, z dương = về phía người xem
export const World: React.FC<{cam: Cam; children: React.ReactNode}> = ({cam, children}) => (
	<div style={{position: 'absolute', inset: 0, perspective: PERSP, perspectiveOrigin: '50% 50%', overflow: 'hidden'}}>
		<div style={{position: 'absolute', left: W / 2, top: H / 2, width: 0, height: 0, transformStyle: 'preserve-3d', transform: `rotateZ(${cam.roll}deg) rotateX(${cam.pitch}deg) rotateY(${cam.yaw}deg) translate3d(${-cam.x}px, ${-cam.y}px, ${cam.z}px)`}}>{children}</div>
	</div>
);

// 1 lớp phẳng cỡ khung (toạ độ bên trong = toạ độ khung 1440×1080) đặt ở độ sâu z; DOF tự nhoè theo |z − focus|; "thở" lơ lửng riêng
export const Layer: React.FC<{cam: Cam; z: number; x?: number; y?: number; rx?: number; ry?: number; rz?: number; s?: number; op?: number; dof?: number; fl?: [number, number, number]; f?: number; children: React.ReactNode}> = ({cam, z, x = 0, y = 0, rx = 0, ry = 0, rz = 0, s = 1, op = 1, dof = 1, fl, f = 0, children}) => {
	const blur = Math.min(18, Math.abs(z - cam.focus) * 0.011 * dof);
	const fy = fl ? fl[0] * Math.sin((2 * Math.PI * f) / (fl[1] * FPS) + fl[2]) : 0;
	return (
		<div style={{position: 'absolute', left: -W / 2, top: -H / 2, width: W, height: H, transform: `translate3d(${x}px, ${y + fy}px, ${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${s})`, opacity: op, filter: blur > 0.4 ? `blur(${blur.toFixed(1)}px)` : undefined}}>
			{children}
		</div>
	);
};

// mặt phẳng texture trong không gian (tâm tại x,y,z)
export const Tex: React.FC<{src: string; w: number; h: number; x?: number; y?: number; z: number; rx?: number; ry?: number; rz?: number; op?: number; filter?: string; blend?: React.CSSProperties['mixBlendMode']; pos?: string; cam?: Cam; dof?: number}> = ({src, w, h, x = 0, y = 0, z, rx = 0, ry = 0, rz = 0, op = 1, filter, blend, pos, cam, dof = 0}) => {
	const blur = cam && dof ? Math.min(30, Math.abs(z - cam.focus) * 0.011 * dof) : 0;
	return (
		<div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `translateZ(${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`, opacity: op, mixBlendMode: blend, overflow: 'hidden', filter: [filter, blur > 0.4 ? `blur(${blur.toFixed(1)}px)` : ''].filter(Boolean).join(' ') || undefined}}>
			<Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos ?? '50% 50%'}} />
		</div>
	);
};

// vách tường plaster teal ở xa + bụi xước phim nhẹ (CHỈ trên tường, không phủ chữ)
export const Wall: React.FC<{z?: number; bright?: number; dust?: number}> = ({z = -1800, bright = 0.42, dust = 0.22}) => (
	<>
		<Tex src="tex/tuong.jpg" w={4600} h={3500} z={z} filter={`brightness(${bright}) saturate(0.95) contrast(1.05)`} />
		<Tex src="tex/bui.jpg" w={4600} h={3500} z={z + 2} op={dust} blend="screen" filter="grayscale(1) contrast(1.4)" />
	</>
);

// vignette + quầng sáng mềm ở màn hình (ngoài 3D)
export const Grade: React.FC<{halo?: number; hx?: number; hy?: number}> = ({halo = 1, hx = 0.56, hy = 0.42}) => (
	<>
		<div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 36% 40% at ${hx * 100}% ${hy * 100}%, rgba(70,150,155,${0.22 * halo}) 0%, rgba(0,0,0,0) 100%)`, mixBlendMode: 'screen'}} />
		<div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 300px 80px rgba(0,0,0,0.62)'}} />
	</>
);

// light leak teal–cam quét qua (screen) — dùng cho cú drop và vết cắt
export const Leak: React.FC<{amt: number; src?: string; x?: number; rot?: number}> = ({amt, src = 'tex/leak.jpg', x = 0, rot = 0}) =>
	amt > 0.01 ? (
		<div style={{position: 'absolute', left: -200 + x, top: -150, width: W + 400, height: H + 300, mixBlendMode: 'screen', opacity: amt, transform: `rotate(${rot}deg)`}}>
			<Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(8px) saturate(1.1)'}} />
		</div>
	) : null;
