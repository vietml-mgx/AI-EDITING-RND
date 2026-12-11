// viet-motion · CHUYỂN ĐỘNG v2 (học từ Jake In Motion, MahdiEdits, Ben Marriott, Bart_VFX… — notes F_motion-craft.md)
// Vì sao bản cũ "plain/cứng": easing đỉnh tốc độ chỉ ~1.5× trung bình, giữa 2 chuyển động có frame dừng, mọi phần tử
// cùng 1 công thức, nhiều khoảng đứng chết. Bộ này sửa đúng các điểm đó. Mọi thứ là hàm thuần của frame.
import React from 'react';
import {Easing, useCurrentFrame} from 'remotion';
import {EXIT, LAND, ENTER, IN_OUT, EXPO_OUT, type Ease} from './easing';
const bez = (a: number, b: number, c: number, d: number): Ease => Easing.bezier(a, b, c, d);

/* ── đường cong mới (R1, R14) ─────────────────────────────────────────── */
/** A→B hai đầu đứng yên, influence 80% kiểu AE → đỉnh tốc độ ~5× trung bình (rõ, "đắt") */
export const IN_OUT_80: Ease = bez(0.8, 0, 0.2, 1);
/** pop vọt ~8% MỘT nhịp rồi về, không nảy (ζ ≥ 0.7) — dùng khi cần pop không theo frame cố định */
export const POP_OVER_8: Ease = bez(0.34, 1.5, 0.64, 1);

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const seg = (f: number, a: number, d: number) => clamp01((f - a) / d);

/* ── R9 cascade: N đơn vị trong tổng D frame → mỗi đơn vị chạy D/2, lệch D/(2N) ─────── */
export const cascade = (f: number, start: number, i: number, N: number, D: number, ease: Ease = LAND) => {
	const st = start + (i * D) / (2 * N);
	return ease(seg(f, st, D / 2));
};

/* ── R7 nối 2 chuyển động không dừng: move 2 bắt đầu ở 40–60% move 1 ─────────────── */
export const chain = (f: number, pts: number[], starts: number[], durs: number[], eases: Ease[] = []) =>
	pts.slice(1).reduce((acc, p, k) => acc + (p - pts[k]) * (eases[k] ?? IN_OUT)(seg(f, starts[k], durs[k])), pts[0]);

/* ── "ease rồi TRÔI TIẾP" (gu Việt, ref 039–057): vào nhanh, giảm tới tốc độ trôi v1 (px/frame) rồi giữ v1 — không bao giờ dừng.
 * Vận tốc: v(t) = v1 + (v0 − v1)·e^(−t/τ) → vị trí đóng: x = v1·t + (v0 − v1)·τ·(1 − e^(−t/τ)).
 * Ví dụ thẻ ref 049: v0 ≈ 10 px/f (309 px/s), v1 ≈ 2.8 px/f (84 px/s), τ ≈ 6 f. Trả về độ dời (px) tính từ lúc bắt đầu. */
export const easeToDrift = (f: number, start: number, v0: number, v1: number, tau = 6) => {
	const t = Math.max(0, f - start);
	return v1 * t + (v0 - v1) * tau * (1 - Math.exp(-t / tau));
};

/* ── R12 lấy đà: lùi 12% trong 4 frame rồi lao bằng LAND ─────────────────────── */
export const anticipate = (f: number, start: number, from: number, to: number, dur = 14, back = 0.12, antF = 4) => {
	const d = to - from;
	const a = bez(0.6, 0, 1, 0.4)(seg(f, start, antF)); // SNAPPY_IN
	const m = LAND(seg(f, start + antF, dur));
	return from - back * d * a + (d + back * d) * m;
};

/* ── R16 cú va: biến dạng 0 → max → 0 trong ~15 frame, cú sau giảm 1 / 0.7 / 0.2 ───── */
export const impact = (f: number, hits: number[], k = [1, 0.7, 0.2], len = 15) =>
	hits.reduce((s, h, i) => s + (f >= h ? (k[i] ?? 0.2) * (1 - LAND(seg(f, h, len))) * (f - h < 2 ? (f - h + 1) / 2 : 1) : 0), 0);

/* ── vận tốc từ hàm vị trí (R13 skew theo quán tính, R21 motion blur) ─────────────── */
export const vel = (fn: (f: number) => number, f: number) => fn(f) - fn(f - 1);
/** skew kéo trễ 6–12° khi phanh: dùng vận tốc của 2 frame trước */
export const skewFollow = (fn: (f: number) => number, f: number, k = 0.35, max = 12) => Math.max(-max, Math.min(max, -k * vel(fn, f - 2)));

/** Motion blur theo trục chuyển động (shutter 180°: vệt 0.5·v px). Chỉ bật khi |v| > 6 px/frame. */
export const DirBlur: React.FC<{id: string; vx: number; vy: number; children: React.ReactNode}> = ({id, vx, vy, children}) => {
	const sx = Math.abs(vx) > 6 ? Math.min(40, 0.25 * Math.abs(vx)) : 0;
	const sy = Math.abs(vy) > 6 ? Math.min(40, 0.25 * Math.abs(vy)) : 0;
	if (!sx && !sy) return <>{children}</>;
	return (
		<>
			<svg width={0} height={0} style={{position: 'absolute'}}>
				<filter id={id} x="-50%" y="-50%" width="200%" height="200%">
					<feGaussianBlur stdDeviation={`${sx.toFixed(1)} ${sy.toFixed(1)}`} />
				</filter>
			</svg>
			<div style={{filter: `url(#${id})`}}>{children}</div>
		</>
	);
};

/* ── KineticWords: chữ vào theo từ, đúng 29 luật ─────────────────────────────────── *
 * - từ vào bằng LAND từ lệch 0.6em (hướng đổi theo dòng: R25), opacity xong trong 3 frame (opacity trước chuyển động)
 * - stagger cascade (R9), motion blur dọc khi nhanh (R21), skew kéo trễ khi phanh (R13)
 * - từ nhấn (hero): scale POP_OVER_8 + màu accent; từ phụ: nhỏ hơn
 * - exit: cả cụm ease-in nhanh gấp đôi, quãng ngắn 2/3 (R3) — cụm sau vào khi cụm trước còn 1/3 (R8)          */
export type KWord = {w: string; hero?: boolean; at?: number};
export const KineticWords: React.FC<{
	words: KWord[];
	start: number; // frame bắt đầu
	dur?: number; // tổng thời gian cascade (frame)
	exitAt?: number; // frame bắt đầu exit
	dir?: 'up' | 'left' | 'right' | 'down';
	size: number;
	color?: string;
	accent?: string;
	font?: string;
	weight?: number;
	align?: 'center' | 'left';
	style?: React.CSSProperties;
	id: string;
}> = ({words, start, dur = 18, exitAt, dir = 'up', size, color = '#F7F7F2', accent = '#00F7A9', font = '"Be Vietnam Pro", sans-serif', weight = 800, align = 'center', style, id}) => {
	const f = useCurrentFrame();
	const N = words.length;
	const ex = exitAt != null ? EXIT(seg(f, exitAt, 8)) : 0;
	if (f < start - 1 || ex >= 1) return null;
	const off = 0.6 * size;
	const axis = dir === 'up' || dir === 'down' ? 'y' : 'x';
	const sign = dir === 'up' || dir === 'left' ? 1 : -1;
	return (
		<div style={{display: 'flex', flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : 'flex-start', gap: `0 ${0.28 * size}px`, transform: `translateY(${(-0.4 * off * ex).toFixed(1)}px)`, opacity: 1 - ex, ...style}}>
			{words.map((w, i) => {
				const st = w.at ?? start + (i * dur) / (2 * N);
				const pos = (ff: number) => sign * off * (1 - LAND(seg(ff, st, dur / 2)));
				const p = pos(f);
				const v = vel(pos, f);
				const sk = axis === 'x' ? skewFollow(pos, f, 0.3) : 0;
				const o = seg(f, st, 3);
				const sc = w.hero ? 0.7 + 0.3 * POP_OVER_8(seg(f, st, 10)) : 1;
				const tf = axis === 'y' ? `translateY(${p.toFixed(1)}px)` : `translateX(${p.toFixed(1)}px) skewX(${sk.toFixed(2)}deg)`;
				return (
					<DirBlur key={i} id={`${id}-${i}`} vx={axis === 'x' ? v : 0} vy={axis === 'y' ? v : 0}>
						<span
							style={{
								display: 'inline-block',
								fontFamily: font,
								fontWeight: weight,
								fontSize: w.hero ? size * 1.0 : size * 0.72,
								lineHeight: 1.15,
								letterSpacing: '-0.025em',
								color: w.hero ? accent : color,
								textShadow: w.hero ? `0 0 26px ${accent}88` : '0 0 14px rgba(255,255,255,.22)',
								opacity: o,
								transform: `${tf} scale(${sc.toFixed(4)})`,
								transformOrigin: '50% 70%',
							}}
						>
							{w.w}
						</span>
					</DirBlur>
				);
			})}
		</div>
	);
};

/* ── velocityProbe: tự soát 1 hàm vị trí (checklist F mục 2–4) ─────────────────────── */
export const velocityProbe = (fn: (f: number) => number, s: number, e: number) => {
	const v: number[] = [];
	for (let f = s + 1; f <= e; f++) v.push(Math.abs(fn(f) - fn(f - 1)));
	const peak = Math.max(...v);
	const avg = v.reduce((a, b) => a + b, 0) / v.length || 1e-9;
	let jumps = 0;
	for (let i = 1; i < v.length; i++) if (Math.abs(v[i] - v[i - 1]) > 0.3 * peak) jumps++;
	return {peakToAvg: +(peak / avg).toFixed(2), stopsMid: v.slice(1, -1).filter((x) => x < 0.01).length, jumps};
};

export {LAND, ENTER, EXIT, IN_OUT, EXPO_OUT};
