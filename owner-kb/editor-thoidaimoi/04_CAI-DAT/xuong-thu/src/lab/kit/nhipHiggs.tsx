// KIT "NHỊP HIGGS" — bộ hàm dùng lại cho MG UI / promo nhịp dày (rút từ AIMM HỎI THĂM V2 lần 4 + V3 test, 14–15/11/2026).
// Gốc đã chạy thật: src/lab/hoitham/V3Full.tsx (không import file đó — copy sang đây để dự án sau dùng độc lập).
// Đọc trước: skill viet-moi-lung › promo-ui-nhip-higgs.md (DNA, chỉ tiêu đo, quy trình render, lỗi đã gặp).
// LUẬT: mọi chuyển động là hàm của frame g (có thể lẻ khi motion blur Sub lấy mẫu); không Math.random / Date.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

/* ───────── easing ───────── */
export const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** tiến độ 0→1 từ khung a trong n khung */
export const prog = (g: number, a: number, n: number) => cl((g - a) / n);
export const OUT3 = (t: number) => 1 - (1 - cl(t)) ** 3;
export const IN3 = (t: number) => cl(t) ** 3;
export const INOUT = (t: number) => (cl(t) < 0.5 ? 4 * cl(t) ** 3 : 1 - (-2 * cl(t) + 2) ** 3 / 2);
/** đuôi dài (Việt: "di chuyển nhanh rồi đứng yên không có easing") */
export const OUT5 = (t: number) => 1 - (1 - cl(t)) ** 5;
export const SINE = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * cl(t));
/** cubic-bezier như CSS (x1,y1,x2,y2) — giải x→t bằng chia đôi */
export const bezier = (x1: number, y1: number, x2: number, y2: number) => (x: number) => {
	const bx = (t: number) => 3 * x1 * t * (1 - t) ** 2 + 3 * x2 * t * t * (1 - t) + t ** 3;
	const by = (t: number) => 3 * y1 * t * (1 - t) ** 2 + 3 * y2 * t * t * (1 - t) + t ** 3;
	const xx = cl(x);
	let lo = 0, hi = 1, t = xx;
	for (let i = 0; i < 28; i++) { const v = bx(t) - xx; if (Math.abs(v) < 1e-6) break; if (v > 0) hi = t; else lo = t; t = (lo + hi) / 2; }
	return by(t);
};
/** lướt máy: khởi động êm, hãm đuôi rất dài */
export const GLIDE = bezier(0.52, 0, 0.1, 1);
/** lùi máy khỏi thẻ: bung nhanh hơn GLIDE, đuôi dài */
export const PULL = bezier(0.3, 0, 0.1, 1);
/** phần tử bay vào: 1–2 khung tăng tốc, lắng dài */
export const RISE = bezier(0.2, 0.55, 0.15, 1);
/** NÉT HIGGS: vào gắt (đỉnh tốc 1–3 khung đầu), hãm gọn ~6 khung — đo ref: rise 1–3, decay 2–5 khung */
export const SNAP = bezier(0.2, 0.7, 0.1, 1);

/* ───────── nhịp nhạc ───────── */
/** BEATS = [bar, phách, giây] (sinh từ luoi.json). tAt(bar, 2.5) = giữa phách 2 và 3. F = khung nguyên. */
export const makeBeats = (BEATS: [number, number, number][], fps: number) => {
	const IDX = new Map(BEATS.map((b, i) => [`${b[0]}:${b[1]}`, i] as [string, number]));
	const tAt = (bar: number, beat = 1) => {
		const b0 = Math.floor(beat), fr = beat - b0;
		const i = IDX.get(`${bar}:${b0}`);
		if (i === undefined) throw new Error(`không có phách ${bar}:${b0}`);
		const t0 = Math.max(0, BEATS[i][2]);
		if (!fr) return t0;
		const t1 = i + 1 < BEATS.length ? BEATS[i + 1][2] : t0 + (i > 0 ? t0 - BEATS[i - 1][2] : 0.6); // phách cuối: lấy độ dài phách trước
		return t0 + (t1 - t0) * fr;
	};
	const F = (bar: number, beat = 1) => Math.round(tAt(bar, beat) * fps);
	return {tAt, F};
};

/* ───────── sống liên tục (không khung chết) ───────── */
/** trôi nhẹ cho mọi phần tử đã đứng: dx, dy px · dr độ · ds tỉ lệ */
export const idle = (g: number, seed: number, amp = 1, fps = 24) => ({
	dx: amp * 3 * Math.sin((g / fps) * 0.9 + seed * 1.7),
	dy: amp * 4 * Math.sin((g / fps) * 1.15 + seed * 2.3),
	dr: amp * 0.8 * Math.sin((g / fps) * 0.7 + seed),
	ds: amp * 0.012 * Math.sin((g / fps) * 0.8 + seed * 0.6),
});
/** nảy vào: bắt đầu 2 khung trước mốc, lắng đuôi dài */
export const pop = (g: number, f0: number, n = 12) => {
	const p = cl((g - (f0 - 2)) / n);
	return {p, s: p <= 0 ? 0 : 0.7 + 0.3 * OUT5(p) + Math.sin(Math.PI * cl(p * 1.25)) * 0.035 * (1 - p), a: cl(p * 3)};
};
/** sticker "đập": 1,3 → 1 đuôi dài, sau đó lắc nhẹ liên tục */
export const slap = (g: number, f0: number, seed = 0, fps = 24) => {
	const p = cl((g - (f0 - 1)) / 12);
	const w = idle(g, seed + 3, p, fps);
	return {a: p > 0 ? 1 : 0, s: lerp(1.3, 1, OUT5(p)) + w.ds, r: lerp(7, 0, OUT5(p)) + w.dr * 1.6};
};
/** kênh máy theo SỰ KIỆN: [khung, giá trị đích, số khung] — mỗi sự kiện lướt SNAP tới đích (cộng dồn, chồng được) + trôi đều drift/khung.
 *  Dùng cho px/py/log-scale/rx/ry/rz của máy chat: mỗi phách 1 sự kiện → ~2 cú chuyển động/giây như ref. */
export const evCh = (v0: number, ev: [number, number, number][], drift = 0) => (g: number) => {
	let v = v0, prev = v0;
	for (const [f, tg, n] of ev) { v += (tg - prev) * SNAP((g - f) / n); prev = tg; }
	return v + drift * g;
};
/** punch theo phách: 2 khung vọt lên, hãm mũ (tau khung) — cộng vào scale: 1 + Σ a·kick(g, f, 6) */
export const kick = (g: number, f0: number, tau = 6) => { const d = g - f0; return d < -2 ? 0 : d < 0 ? SINE((d + 2) / 2) : Math.exp(-d / tau); };
/** máy nhiều điểm dừng không bao giờ đứng: TRÔI ĐỀU + các cú lướt GLIDE chồng lên (vận tốc liền ở mọi khoá).
 *  win = cửa sổ [giây bắt đầu, giây tới] mỗi cú lướt; targets = giá trị đúng lúc tới; bump = lệch sin² giữa đường (vd lùi máy nhẹ);
 *  exit = đẩy tăng tốc 0,5 s cuối (dồn vào cú cắt), total = độ dài đoạn (giây). Trả hàm theo GIÂY tính từ đầu đoạn. */
export const chanWin = (win: [number, number][], start: number, drift: number, targets: number[], bump = 0, exit = 0, total = 0) => {
	const D: number[] = [];
	let acc = 0;
	targets.forEach((tg, i) => { D.push(tg - (start + drift * win[i][1] + acc)); acc += D[i]; });
	return (t: number) => {
		let v = start + drift * t;
		win.forEach((w, i) => { const p = cl((t - w[0]) / (w[1] - w[0])); v += D[i] * GLIDE(p) + (i > 0 ? bump * Math.sin(Math.PI * p) ** 2 : 0); });
		return v + (exit ? exit * IN3((t - (total - 0.5)) / 0.5) : 0);
	};
};

/* ───────── hiệu ứng "nét Higgs" ───────── */
export const hash = (i: number, s: number) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
export const rgba = (hex: string, a: number) => { const n = parseInt(hex.slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`; };
/** quầng glow bùng + lõi trắng + hạt bokeh (click / biến hoá / nhân bản). Trên footage: color trắng + pc màu nhấn (màu đặc phủ footage trông bẩn). */
export const Burst: React.FC<{g: number; f0: number; x: number; y: number; color: string; pc?: string; size?: number; n?: number; seed?: number; dur?: number; o?: number}> = ({g, f0, x, y, color, pc, size = 520, n = 16, seed = 1, dur = 16, o = 1}) => {
	const p = (g - f0) / dur;
	if (p < 0 || p > 1) return null;
	const q = cl(p);
	return (
		<div style={{position: 'absolute', left: 0, top: 0, width: 0, height: 0, pointerEvents: 'none', opacity: o}}>
			<div style={{position: 'absolute', left: x - size, top: y - size, width: size * 2, height: size * 2, borderRadius: '50%', background: `radial-gradient(closest-side, ${rgba(color, 0.95)} 0%, ${rgba(color, 0.5)} 38%, ${rgba(color, 0)} 100%)`, opacity: 1 - SINE(q), transform: `scale(${0.3 + 0.9 * OUT3(q * 1.4)})`}} />
			<div style={{position: 'absolute', left: x - size * 0.4, top: y - size * 0.4, width: size * 0.8, height: size * 0.8, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(255,255,255,0.95), rgba(255,255,255,0))', opacity: 1 - SINE(q * 1.8), transform: `scale(${0.4 + 0.9 * OUT3(q * 2)})`}} />
			{Array.from({length: n}, (_, i) => {
				const a = hash(i, seed) * Math.PI * 2, sp = 0.4 + 0.85 * hash(i, seed + 7), r0 = size * (0.018 + 0.05 * hash(i, seed + 3));
				const d = size * 1.2 * sp * OUT3(q * 1.15);
				const rr = r0 * (1 + 0.5 * q);
				return <div key={i} style={{position: 'absolute', left: x + Math.cos(a) * d - rr, top: y + Math.sin(a) * d * 0.8 - rr, width: 2 * rr, height: 2 * rr, borderRadius: '50%', background: i % 4 === 0 ? '#fff' : pc ?? color, opacity: (1 - SINE(q)) * (0.55 + 0.45 * hash(i, seed + 5)), filter: `blur(${(rr * (0.15 + 0.35 * hash(i, seed + 9))).toFixed(1)}px)`}} />;
			})}
		</div>
	);
};
/** TRANSFORM kiểu Higgs (ref 15,4–16,4 s; Việt khen): bấm → nguồn phủ KHỐI MÀU phát sáng (4 khung) → tan thành HẠT bay cong sang chỗ mới
 *  → hạt tụ thành thẻ đích (khối màu, viền glow) → khối màu tan, lộ nội dung. Trả các pha 0→1 theo khung bấm f0 (~23 khung ≈ 1 s @24). */
export const morph = (g: number, f0: number) => ({
	fill: SNAP(prog(g, f0, 4)), // khối màu phủ nguồn
	melt: prog(g, f0 + 4, 9), // nguồn tan (khối màu mờ + nở)
	fly: prog(g, f0 + 3, 14), // hạt bay → truyền vào Dust.p
	form: SNAP(prog(g, f0 + 8, 8)), // thẻ đích bung tới chỗ (còn là khối màu)
	reveal: SINE(prog(g, f0 + 15, 8)), // khối màu đích tan → lộ video
});
export type Rect = {x: number; y: number; w: number; h: number};
/** dòng hạt từ hình nguồn a sang hình đích b (tâm + cỡ), cong lên 120–380 px, lệch nhịp nhau. 80 hạt cho thẻ lớn. */
export const Dust: React.FC<{p: number; a: Rect; b: Rect; color: string; n?: number; seed?: number}> = ({p, a, b, color, n = 46, seed = 1}) => {
	if (p <= 0 || p >= 1) return null;
	return (
		<>
			{Array.from({length: n}, (_, i) => {
				const d0 = 0.42 * hash(i, seed + 1);
				const t = cl((p - d0) / 0.58);
				if (t <= 0 || t >= 1) return null;
				const e = INOUT(t);
				const sx = a.x + (hash(i, seed + 2) - 0.5) * a.w, sy = a.y + (hash(i, seed + 3) - 0.5) * a.h;
				const ex = b.x + (hash(i, seed + 4) - 0.5) * b.w * 0.9, ey = b.y + (hash(i, seed + 5) - 0.5) * b.h * 0.9;
				const lift = -(120 + 260 * hash(i, seed + 6)) * Math.sin(Math.PI * e);
				const x = lerp(sx, ex, e) + Math.sin(e * 6 + i) * 18, y = lerp(sy, ey, e) + lift;
				const r = 5 + 13 * hash(i, seed + 7);
				return <div key={i} style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: '50%', background: i % 3 === 0 ? '#fff' : color, boxShadow: `0 0 ${(r * 3).toFixed(0)}px ${rgba(color, 0.95)}`, opacity: cl(Math.sin(Math.PI * t) * 1.6) * (0.7 + 0.3 * hash(i, seed + 8)), filter: `blur(${(0.5 + 2 * hash(i, seed + 9)).toFixed(1)}px)`}} />;
			})}
		</>
	);
};
/** loé sáng toàn khung 2–5 khung (cú drop, cú bung thẻ) */
export const Flash: React.FC<{g: number; f0: number; n?: number; color?: string; o?: number}> = ({g, f0, n = 5, color = '#fff', o = 0.85}) => {
	const p = (g - f0) / n;
	if (p < 0 || p > 1) return null;
	return <AbsoluteFill style={{background: color, opacity: o * (1 - SINE(p)), pointerEvents: 'none'}} />;
};

/* ───────── footage = CHUỖI JPEG (SAC chặn remotion.exe → không OffthreadVideo; <Video> tua lệch → giật) ───────── */
/** SEQN = {tên: số khung} (sinh khi tách chuỗi, ảnh ở public/<dir>/<tên>/0000.jpg). Không có chuỗi → public/thumb/<tên>.jpg */
export const makeSeq = (SEQN: Record<string, number>, dir = 'seqs') => {
	const src = (k: string, i: number) => (SEQN[k] ? staticFile(`${dir}/${k}/${String(Math.max(0, Math.min(SEQN[k] - 1, Math.round(i)))).padStart(4, '0')}.jpg`) : staticFile(`thumb/${k}.jpg`));
	/** video trong thẻ cắt theo danh sách [khung bắt đầu, shot, khung nguồn đầu?] — chọn theo khung NGUYÊN để vết cắt không trộn 2 shot dưới motion blur */
	const cutAt = (g: number, list: [number, string, number?][], from = 3) => {
		const gi = Math.round(g);
		let cur = list[0];
		for (const it of list) if (gi >= it[0]) cur = it;
		return src(cur[1], (cur[2] ?? from) + gi - cur[0]);
	};
	/** thay <OffthreadVideo>: chạy theo khung của Sequence cha × rate + startFrom, hoặc at = chỉ số khung tự tính (co giãn thời gian) */
	const Seq: React.FC<{name: string; startFrom?: number; rate?: number; at?: number; style?: React.CSSProperties}> = ({name, startFrom = 0, rate = 1, at, style}) => {
		const lf = useCurrentFrame();
		return <Img src={src(name, at ?? Math.round(lf * rate) + startFrom)} style={style} />;
	};
	return {src, cutAt, Seq};
};

/* ───────── motion blur THẬT (Việt: "keyframe chưa mượt") ─────────
   24 fps không nhoè thì cú vào nhanh trông như nhảy khung. Lấy n mẫu thời gian trong 1 khung (màn trập 180°) rồi trộn trung bình
   (lớp k opacity 1/(k+1)). Chọn cảnh theo khung NGUYÊN ở ngoài Sub; video bên trong dùng Math.round(g). n = 8 thường, 20 ở cú cực nhanh. */
export const SubId = React.createContext('');
export const Sub: React.FC<{g: number; n?: number; shutter?: number; render: (gf: number) => React.ReactNode}> = ({g, n = 8, shutter = 0.5, render}) => (
	<AbsoluteFill>
		{Array.from({length: n}, (_, k) => (
			<SubId.Provider key={k} value={`_${k}`}>
				<AbsoluteFill style={{opacity: 1 / (k + 1)}}>{render(g + shutter * (k / (n - 1) - 0.5))}</AbsoluteFill>
			</SubId.Provider>
		))}
	</AbsoluteFill>
);
/** nhoè hướng (whip): bx, by px — id SVG riêng cho từng mẫu Sub */
export const MBlur: React.FC<{id: string; bx: number; by: number; children: React.ReactNode; style?: React.CSSProperties}> = ({id: id0, bx, by, children, style}) => {
	const id = id0 + React.useContext(SubId);
	const on = bx > 0.4 || by > 0.4;
	return (
		<div style={{position: 'absolute', inset: 0, filter: on ? `url(#${id})` : undefined, ...style}}>
			{on ? (
				<svg width={0} height={0} style={{position: 'absolute'}}>
					<filter id={id} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={`${bx.toFixed(1)} ${by.toFixed(1)}`} /></filter>
				</svg>
			) : null}
			{children}
		</div>
	);
};
export const Grain: React.FC<{f: number; w: number; h: number; o?: number}> = ({f, w, h, o = 0.065}) => {
	const seed = Math.floor(f / 2) % 9;
	return (
		<svg width={w} height={h} style={{position: 'absolute', inset: 0, mixBlendMode: 'overlay', opacity: o, pointerEvents: 'none'}}>
			<filter id={`gr${seed}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={seed} /><feColorMatrix type="saturate" values="0" /></filter>
			<rect width="100%" height="100%" filter={`url(#gr${seed})`} />
		</svg>
	);
};

/* ───────── vòng thẻ 3D (carousel) ───────── */
/** chiếu tâm thẻ ở góc phi (độ) của vòng nghiêng ra màn hình: {x, y, k = hệ số phóng} — để 1 thẻ RỜI vòng thành lớp 2D bay vào máy
 *  (bay trong không gian vòng bị nghiêng + phối cảnh kéo rơi khỏi đáy khung). Cấu hình V3: R 1050, P 1500, cy 560, oy H·0,4, tz −760, tilt 10. */
export const ringProj = (RG: {R: number; P: number; cy: number; oy: number; tz: number; tilt: number}, W: number) => (phi: number, yoff: number) => {
	const r = (phi * Math.PI) / 180, th = (RG.tilt * Math.PI) / 180;
	const x = RG.R * Math.sin(r), z0 = RG.R * Math.cos(r);
	const y1 = yoff * Math.cos(th) + z0 * Math.sin(th);
	const z1 = -yoff * Math.sin(th) + z0 * Math.cos(th) + RG.tz;
	const k = RG.P / (RG.P - z1);
	return {x: W / 2 + x * k, y: RG.oy + (RG.cy + y1 - RG.oy) * k, k};
};
