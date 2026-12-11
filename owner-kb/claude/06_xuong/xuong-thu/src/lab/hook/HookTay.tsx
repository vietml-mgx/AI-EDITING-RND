// HOOK "4 TAY" v6c · 16:9 · 3.27 s — v6: camera lùi + tay mọc đúng "bốn cách", BỐN CÁCH đỏ khối nện, chữ/loé không che mặt,
// motion blur camera bằng nhiều mẫu, nhịp đẩy vào–bật lùi ở loé vàng. Bám sát hook ref 069 (IG "Nobody watches your VIDEOS / for the camera you use /
// but for what you have to SAY") trên footage thật của Việt (public/footage/hook-cam/hybrid01.mp4).
// Đo trên khung ref (refs/069…/hd-hook-a…d.jpg) + góp ý của agent chấm độc lập (v3c: 63 %):
//   • cận cực chặt (mắt ~31 % cao, cằm ~75–80 %), nền mờ ấm có bokeh; chữ trắng nét THƯỜNG, chữ đỏ ĐẬM
//   • loé vàng dài (điểm sáng ở mũi → mặt vàng đặc → sao phát sáng bị mép trên cắt) → viền vàng ôm người + zoom lùi có nhoè
//   • cảnh rộng: người giữ màu thật, chỉ tay + đồ vật đỏ trong 4 frame đầu; vệt trắng dài + vệt đỏ quét theo vòm rồi "đông" thành chữ
//   • vòm chữ dài ~1200 px, nằm SAU tay/đồ vật; đỏ phẳng (glow nhẹ)
//   • chỉ ĐỒ VẬT tan thành bụi mịn (nâu đen + màu vật), giữ hình vật vài frame rồi tản; TAY Ở LẠI
//   • "nên" (+8°) dẫn xuống "THÀNH THẠO" đỏ có độ dày 3D, xiên −15°, góc dưới phải, trượt vào từ trái có nhoè ngang
import React, {useEffect, useMemo, useState} from 'react';
import {AbsoluteFill, Audio, Img, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {LAND, IN_OUT, EXIT} from '../../motion/easing';
import {POP_OVER_8, IN_OUT_80} from '../../motion/motion2';
import {FONTS_READY} from '../../fonts';
import TAY from '../../../public/footage/hook-cam/tay.json';
import DAU from '../../../public/footage/hook-cam/dau.json';

export const HT_FRAMES = 98;
const W = 1920;
const H = 1080;
const RED = '#ff1a1f';
const RED_FLAT = '#e3001b';
const FUT = '"SFU Futura", sans-serif';

const ms = (v: number) => (v / 1000) * 30;
const T = {day: ms(100), la: ms(270), bon: ms(440), cach: ms(710), de: ms(1010), cat: ms(1230), video: ms(1490), ma: ms(1840), moi: ms(1920), editor: ms(2130), nen: ms(2460), thanh: ms(2550), thao: ms(2800), end: ms(3220)};
const CUT = 56; // chuyển cận → rộng ngay sau "video"
const DS = 72; // cánh tay bắt đầu tan (ngay trước chữ "nên")

const c01 = (x: number) => Math.min(1, Math.max(0, x));
const P = (f: number, a: number, b: number, e: (t: number) => number = LAND) => e(c01((f - a) / (b - a)));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const flo = (f: number, per: number, ph = 0) => Math.sin((f / 30 / per + ph) * Math.PI * 2);
const pad4 = (n: number) => String(n).padStart(4, '0');

type Dau = {top: number; hx: number; hw: number; shoulder: number};
const DD = DAU as unknown as Record<string, Dau>;
const dauAt = (f: number): Dau => DD[String(Math.min(116, Math.max(0, Math.round(f))))] ?? DD['52'];
type Arm = {file: string; hand: string; obj: string; label: string; x: number; y: number; w: number; h: number; pivot: [number, number]; center: [number, number]; particles: number[][]};
const ARMS = (TAY as unknown as {arms: Arm[]}).arms;

const useFontsReady = () => {
	const [ok, setOk] = useState(false);
	const [h] = useState(() => delayRender('hook: font'));
	useEffect(() => {
		FONTS_READY.catch(() => undefined).then(() => {
			setOk(true);
			continueRender(h);
		});
	}, [h]);
	return ok;
};
let mctx: CanvasRenderingContext2D | null = null;
const measure = (s: string, font: string) => {
	if (!mctx) mctx = document.createElement('canvas').getContext('2d');
	mctx!.font = font;
	return mctx!.measureText(s).width;
};

/* ── camera ── */
const FACE = (() => {
	const d = dauAt(40);
	return {x: d.hx, y: d.top + d.hw * 0.62}; // ngang mắt
})();
const WIDE_O = {x: 1000, y: 470};
const FACE_W = (() => {
	const d = dauAt(50);
	return {x: d.hx, y: d.top + d.hw * 0.62};
})();
// Việt chốt (v6): camera lùi ra + tay mọc ĐÚNG chữ "bốn cách"; nhấn mạnh "bốn cách"; chữ không che mặt.
const PULL0 = Math.round(T.bon) - 1; // f12: bắt đầu lùi
/** Việt (v9): CHỈ MỘT cú zoom out — vọt nhanh 1 phát ngay "bốn", rồi chậm dần liên tục tới hết hook (không đẩy vào/bật ra nữa).
 * 90 % hàm mũ τ = 4.5 frame (vọt) + 10 % ease-out kéo dài tới cuối (trôi chậm dần); 1.2 frame đầu mồi êm để không giật. */
const pullT = (f: number) => {
	const u = f - PULL0;
	if (u <= 0) return 0;
	const ue = u - 1.2 * (1 - Math.exp(-u / 1.2));
	const LEN = HT_FRAMES - PULL0;
	const fast = (1 - Math.exp(-ue / 4.5)) / (1 - Math.exp(-LEN / 4.5));
	const slow = 1 - (1 - Math.min(1, ue / LEN)) ** 2;
	return Math.min(1, 0.9 * fast + 0.1 * slow);
};
/** rung khung ở 2 cú nhấn "BỐN" và "CÁCH" */
const hit = (f: number, at: number) => (f >= at ? Math.exp(-(f - at) / 3) * Math.sin((f - at) * 2.2) : 0);
const camAt = (f: number) => {
	const t = pullT(f);
	const sClose = mix(3.15, 3.22, P(f, 0, PULL0, IN_OUT));
	const s = Math.exp(mix(Math.log(sClose), Math.log(1.08), t)); // lùi theo log-scale
	const ox = mix(FACE.x, WIDE_O.x, t);
	const oy = mix(FACE.y, WIDE_O.y, t);
	const sh = 9 * hit(f, Math.round(T.bon)) + 7 * hit(f, Math.round(T.cach));
	const sx = mix(960 + flo(f, 3.1) * 8, 960 + flo(f, 3.7) * 3, t) + sh;
	const sy = mix(340 + flo(f, 2.3, 0.3) * 6, 502 + flo(f, 2.9, 0.4) * 2, t) - sh * 0.6;
	return {s, ox, oy, sx, sy, t};
};
type Cam = ReturnType<typeof camAt>;
const proj = (c: Cam, x: number, y: number) => [c.sx + (x - c.ox) * c.s, c.sy + (y - c.oy) * c.s];
/** nhoè chuyển động thật của camera: số mẫu theo độ dời lớn nhất của 2 góc khung giữa frame f−1 và f */
const camSamples = (f: number) => {
	const a = camAt(f);
	const b = camAt(f - 1);
	let disp = 0;
	for (const [X, Y] of [
		[0, 0],
		[W, H],
		[W, 0],
		[0, H],
	]) {
		const wx = a.ox + (X - a.sx) / a.s;
		const wy = a.oy + (Y - a.sy) / a.s;
		const [px, py] = proj(b, wx, wy);
		disp = Math.max(disp, Math.hypot(px - X, py - Y));
	}
	const n = disp < 4 ? 1 : Math.min(28, Math.ceil(disp / 2.6)); // mẫu cách nhau ≤ ~1.5 px ở rìa khung → nhoè liền, không bậc
	return Array.from({length: n}, (_, k) => camAt(f - (k / Math.max(1, n)) * 0.55)); // màn trập ~200°
};
const camStyle = (c: Cam): React.CSSProperties => ({
	position: 'absolute',
	left: 0,
	top: 0,
	width: W,
	height: H,
	transformOrigin: '0 0',
	transform: `translate(${(c.sx - c.ox * c.s).toFixed(2)}px, ${(c.sy - c.oy * c.s).toFixed(2)}px) scale(${c.s.toFixed(4)})`,
});

/* ── 4 cánh tay ── (keyframe: ẩn sau lưng → trượt + xoay ra, vọt 8 % → đứng → đung đưa nhẹ) */
const ARM_DELAY = [0, 2, 1, 3];
const armAnim = (i: number, a: Arm) => {
	const start = PULL0 + 2 + ARM_DELAY[i];
	const d = dauAt(start + 6);
	const body = [d.hx, d.top + 330];
	const v = [a.center[0] - a.pivot[0], a.center[1] - a.pivot[1]];
	const toBody = [body[0] - a.pivot[0], body[1] - a.pivot[1]];
	let delta = ((Math.atan2(toBody[1], toBody[0]) - Math.atan2(v[1], v[0])) * 180) / Math.PI;
	while (delta > 180) delta -= 360;
	while (delta < -180) delta += 360;
	delta = Math.max(-55, Math.min(55, delta));
	if (i === 2) delta = 22; // tay bàn phím: mọc từ sau vai phải chéo lên, không quét ngang qua đỉnh đầu (chấm v9–v10)
	const len = Math.hypot(toBody[0], toBody[1]) || 1;
	const pullX = (toBody[0] / len) * 140;
	const pullY = (toBody[1] / len) * 140;
	const e = (ff: number) => POP_OVER_8(c01((ff - start) / 9));
	const sway = (ff: number) => 2.1 * flo(ff, 2.3 + i * 0.37, i * 0.21) + 0.9 * flo(ff, 1.1 + i * 0.19, 0.5);
	const swayIn = (ff: number) => c01((ff - start - 9) / 10);
	// v9 — Việt: đồ vật tan thì cánh tay RỤT VÀO NHẸ (xoay ~35 % về phía lưng + kéo vào ~55 px, ease in-out), vừa rụt vừa tan bụi
	const rt = (ff: number) => P(ff, DS + 2 + i, HT_FRAMES + 2, IN_OUT);
	const rot = (ff: number) => delta * (1 - e(ff)) + sway(ff) * swayIn(ff) + delta * 0.35 * rt(ff);
	const tx = (ff: number) => pullX * (1 - e(ff)) + pullX * 0.4 * rt(ff);
	const ty = (ff: number) => pullY * (1 - e(ff)) + 3 * flo(ff, 1.7 + i * 0.23, i * 0.4) * swayIn(ff) + pullY * 0.4 * rt(ff);
	const sc = (ff: number) => 0.82 + 0.18 * e(ff) - 0.05 * rt(ff);
	return {start, rot, sc, tx, ty};
};
const DIS_LEN = 17; // tan trong ~0.57 s → bụi sạch trước khi hết hook (khớp hook_v10.py)
const disOf = (f: number, i: number) => P(f, DS + i * 1.5, DS + i * 1.5 + DIS_LEN, (t) => t);
/* v9 — Việt: CẢ CÁNH TAY (kèm đồ vật) tan thành bụi mịn. Mặt tan là vòng tròn quanh điểm vai (pivot) co dần:
 * đầu ngón/đồ vật tan trước, lùi về vai sau cùng. R(dis) = mix(R0+30, −80, dis). */
const armR0 = (a: Arm) =>
	Math.max(
		...[
			[a.x, a.y],
			[a.x + a.w, a.y],
			[a.x, a.y + a.h],
			[a.x + a.w, a.y + a.h],
		].map(([x, y]) => Math.hypot(x - a.pivot[0], y - a.pivot[1])),
	);
const frontR = (a: Arm, dis: number) => mix(armR0(a) + 30, -80, dis);
/** ảnh tay đang tan ở frame f (bake bởi hook_v10.py: tay/tan/arm{n}_{fff}.png) */
const tanSrc = (i: number, f: number) => `tay/tan/arm${i + 1}_${String(Math.round(f)).padStart(3, '0')}.png`;
/** mặt tan lượn sóng: hợp của 3 vòng lệch tâm nhẹ (mép không tròn trơn) */
const dissolveMask = (a: Arm, dis: number, ox = 0, oy = 0) => {
	const R = frontR(a, dis);
	const px = a.pivot[0] + ox; // vai dời theo cú rụt tay
	const py = a.pivot[1] + oy;
	const ring = (dx: number, dy: number, dr: number) => `radial-gradient(circle at ${(px + dx).toFixed(0)}px ${(py + dy).toFixed(0)}px, #000 ${Math.max(0, R + dr - 90).toFixed(0)}px, transparent ${Math.max(1, R + dr).toFixed(0)}px)`;
	return [ring(0, 0, 0), ring(34, -22, -26), ring(-28, 30, -18)].join(', ');
};
/** tay kéo vẽ TRƯỚC tay bàn phím → cẳng tay bàn phím nối liền khuỷu, không còn "khuỷu mồ côi" dưới tay kéo */
const ARM_ORDER = [0, 1, 3, 2];
const RED_SIL = 'brightness(0) saturate(100%) invert(16%) sepia(97%) saturate(7456%) hue-rotate(358deg) brightness(115%) contrast(118%)';

const ArmImg: React.FC<{f: number; i: number; a: Arm; src: string; filter?: string; shadow?: boolean; mb?: boolean}> = ({f, i, a, src, filter, shadow, mb = true}) => {
	const {start, rot, sc, tx, ty} = armAnim(i, a);
	const N = mb && f < start + 9 ? 22 : 1; // nhoè chuyển động thật lúc mọc: 14 mẫu, cộng trung bình (plus-lighter) → vệt liền, không bậc
	const origin = `${(a.pivot[0] - a.x).toFixed(1)}px ${(a.pivot[1] - a.y).toFixed(1)}px`;
	const sh = shadow ? [26, 30] : [0, 0];
	const imgs = Array.from({length: N}).map((_, k) => {
		const ff = f - (k / N) * 0.9;
		return (
			<Img
				key={k}
				src={staticFile('footage/hook-cam/' + src)}
				style={{position: 'absolute', left: a.x + sh[0], top: a.y + sh[1], width: a.w, height: a.h, transformOrigin: origin, transform: `translate(${tx(ff).toFixed(1)}px, ${ty(ff).toFixed(1)}px) rotate(${rot(ff).toFixed(2)}deg) scale(${sc(ff).toFixed(4)})`, opacity: N > 1 ? 1 / N : 1, mixBlendMode: N > 1 ? 'plus-lighter' : undefined, filter}}
			/>
		);
	});
	return N > 1 ? <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, isolation: 'isolate'}}>{imgs}</div> : <>{imgs}</>;
};

/** lớp tay: shadow = bóng đổ lên tường; còn lại: tay (ở lại) + đồ vật (tan) + lớp đỏ đè trong 4 frame đầu */
const Arms: React.FC<{f: number; shadow?: boolean; only?: number[]}> = ({f, shadow, only}) => (
	<>
		{ARM_ORDER.filter((i) => !only || only.includes(i)).map((i) => {
			const a = ARMS[i];
			const {start} = armAnim(i, a);
			if (f < start - 1) return null;
			const appear = c01((f - start + 1) / 2);
			const dis = disOf(f, i);
			if (shadow) {
				// bóng trên tường tan cùng cánh tay
				if (dis >= 1) return null;
				return (
					<div key={i} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, opacity: 0.3 * appear * (1 - dis)}}>
						<ArmImg f={f} i={i} a={a} src={dis > 0 ? tanSrc(i, f) : a.file} filter="brightness(0) blur(14px)" shadow mb={false} />
					</div>
				);
			}
			if (dis >= 1) return null;
			// tay mọc: bóng đỏ rõ như ref 1.31 s (chấm v9: đỏ quá nhạt)
			const red = (1 - P(f, start + 1, start + 6, (t) => t)) * 0.5 * pullT(f); // như v9
			return (
				<div key={i} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, opacity: appear}}>
					{/* v10: tan kiểu ĂN MÒN bake sẵn từng frame (hook_v10.py): mặt tan sắc đầu ngón → vai, mép hoá tro 2–3 px */}
					<ArmImg f={f} i={i} a={a} src={dis > 0 ? tanSrc(i, f) : a.file} />
					{red > 0.001 && (
						<div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, opacity: red * 0.9}}>
							<ArmImg f={f} i={i} a={a} src={a.file} filter={RED_SIL} />
						</div>
					)}
				</div>
			);
		})}
	</>
);

/** tan dạng ĂN MÒN: nhiễu tần số thấp (mảng lớn, mép rách) — ngưỡng chạy 0.1→0.85 nên p=0 còn nguyên, p=1 sạch hẳn */
const TanFilter: React.FC<{id: string; seed: number; p: number}> = ({id, seed, p}) => {
	const thr = 0.1 + 0.75 * p;
	return (
		<svg width={0} height={0} style={{position: 'absolute'}}>
			<filter id={id} x="0" y="0" width="100%" height="100%" filterUnits="userSpaceOnUse">
				<feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves={4} seed={seed} result="n" />
				<feColorMatrix in="n" type="matrix" values={`0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  12 0 0 0 ${(-12 * thr).toFixed(3)}`} result="m" />
				<feComposite in="SourceGraphic" in2="m" operator="in" />
			</filter>
		</svg>
	);
};

/* bụi mịn từ CẢ CÁNH TAY: mỗi hạt bung ra đúng lúc mặt tan đi qua chỗ nó (xa vai → bung trước), ~50 % màu da/vật, 50 % tro nâu;
 * vị trí hạt xoay theo dáng đung đưa của tay lúc bung; bay lên + ra ngoài, xoáy curl, tăng tốc như gió cuốn */
const Particles: React.FC<{f: number}> = ({f}) => {
	if (f < DS) return null;
	return (
		<>
			{ARMS.map((a, i) => {
				const {rot, ty, tx, sc} = armAnim(i, a);
				const R0 = armR0(a);
				const [px, py] = a.pivot;
				const side = a.center[0] < 1000 ? -1 : 1;
				const low = a.center[1] > 600; // tay thấp: bụi trôi ngang-xuống ra ngoài khung, không dồn sau "THÀNH THẠO"
				return a.particles.map((pt, k) => {
					const [x0, y0, r, g, b, Dp] = pt;
					// bung ĐÚNG lúc mặt tan đi qua điểm này (cùng ngưỡng với ảnh bake: thr = −0.15 + dis·1.3)
					const t0 = DS + i * 1.5 + ((Dp + 0.15) / 1.3) * DIS_LEN + 0.3;
					const t = f - t0;
					const LIFE = 12;
					if (t < 0 || t > LIFE) return null;
					// vị trí lúc bung = điểm trên cánh tay đang đung đưa + rụt (translate · rotate · scale quanh vai, như CSS)
					const th = (rot(t0) * Math.PI) / 180;
					const s0 = sc(t0);
					const vx = (x0 - px) * s0;
					const vy = (y0 - py) * s0;
					const x = px + tx(t0) + vx * Math.cos(th) - vy * Math.sin(th);
					const y = py + ty(t0) + vx * Math.sin(th) + vy * Math.cos(th);
					const ang = (((k * 2654435761) % 1000) / 1000) * Math.PI * 2;
					const sp = 6 + (((k * 40503) % 100) / 100) * 9; // 6–15 px/frame
					const go = t * (0.45 + 0.7 * c01(t / 6));
					const curl = 0.16 * go + 0.6 * Math.sin((x0 + y0) * 0.013 + t * 0.25);
					const dx = (side * 0.75 + 0.55 * Math.cos(ang + curl)) * sp * go * 0.7;
					const dy = ((low ? 0.2 : -0.65) + 0.5 * Math.sin(ang + curl)) * sp * go * 0.7;
					const dark = k % 2 === 0;
					const shade = 30 + ((k * 13) % 26);
					const col = dark ? `rgb(${shade + 16},${shade + 2},${shade - 6})` : `rgb(${r},${g},${b})`;
					const s = 1.5 + ((k * 97) % 3) * 0.8; // 1.5–3.1 px: bụi nhỏ
					return <div key={i + '-' + k} style={{position: 'absolute', left: x + dx, top: y + dy, width: s, height: s, borderRadius: '50%', background: col, opacity: c01((t + 0.5) / 1.5) * (1 - t / LIFE) * 0.95 * (1 - P(f, 93, 97, (q) => q))}} />;
				});
			})}
		</>
	);
};

/* ── chữ ── */
const shadowW = '0 2px 10px rgba(0,0,0,.55), 0 0 26px rgba(0,0,0,.3)';
const glowR = `0 0 12px rgba(255,30,35,.85), 0 0 34px rgba(255,20,30,.5), 0 2px 6px rgba(60,0,0,.5)`;
const glowSoft = `0 0 10px rgba(255,20,30,.28), 0 3px 8px rgba(40,0,0,.45)`;

const inn = (f: number, at: number, dx = 0, dy = 18) => {
	const p = P(f, at, at + 9);
	return {opacity: c01((f - at) / 3), transform: `translate(${((1 - p) * dx).toFixed(1)}px, ${((1 - p) * dy).toFixed(1)}px)`, filter: `blur(${((1 - p) * 10).toFixed(1)}px)`};
};

const ArcText: React.FC<{f: number; at: number; d: string; size: number; weight: number; color: string; glow?: string; id: string; style?: React.CSSProperties; spacing?: number; children: React.ReactNode}> = ({f, at, d, size, weight, color, glow, id, style, spacing = 0, children}) => {
	if (f < at + 0.5) return null; // chấm v10: frame đầu chữ còn mờ + nhoè trông như vết loang đỏ → hiện muộn nửa frame
	const p = P(f, at, at + 9);
	const off = mix(-28, 0, p);
	return (
		<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>
			<defs>
				<path id={id} d={d} />
			</defs>
			<text fontFamily={FUT} fontWeight={weight} fontSize={size} fill={color} letterSpacing={spacing} style={{textShadow: c01((f - at) / 3) > 0.3 ? glow : undefined, filter: `blur(${((1 - p) * 9).toFixed(1)}px)`, opacity: c01((f - at) / 3)}}>
				<textPath href={`#${id}`} startOffset={`${off.toFixed(1)}%`}>
					{children}
				</textPath>
			</text>
		</svg>
	);
};

/* ── mái vòm chữ "mà mọi editor" ── */
type Glyph = {ch: string; w: number; red: boolean; at: number};
const RING_PX = 150; // v13: căn giữa, "mà" ≈ −35°, "editor" chạy tới ≈ +37°
const RF = (red: boolean) => `${red ? 900 : 400} ${RING_PX}px "SFU Futura"`;
const TRACK = 7; // khít lại ~15 % (chấm v7: "editor" thưa)
const useRing = (ok: boolean) =>
	useMemo(() => {
		if (!ok) return {glyphs: [] as Glyph[], total: 0};
		const words: [string, boolean, number][] = [
			['mà', false, T.ma],
			['mọi', false, T.moi],
			['editor', true, T.editor],
		];
		const glyphs: Glyph[] = [];
		let total = 0;
		words.forEach(([w, red, at], wi) => {
			for (const ch of w) {
				const cw = measure(ch, RF(red)) + TRACK;
				glyphs.push({ch, w: cw, red, at});
				total += cw;
			}
			if (wi < words.length - 1) {
				const sw = measure(' ', RF(false)) * 1.1;
				glyphs.push({ch: ' ', w: sw, red: false, at});
				total += sw;
			}
		});
		return {glyphs, total};
	}, [ok]);

/* v6h (góp ý chấm): vòm là cung tròn lớn R≈1110 tâm dưới đầu — đỉnh đè lên tóc 10–15 px, hai đầu rơi xuống ngang mắt,
 * quét ~70°; chữ nghiêng theo tiếp tuyến + co ngang theo cos(góc) như vòng chữ 3D. Neo gần cố định (30 % theo đầu) → không trôi. */
const RARC = 820; // cung chặt hơn → 2 đầu rơi xuống gần ngang mắt (quét ~85°)
const DOME = (f: number) => {
	const d = dauAt(f);
	const apex = 170 + 0.3 * (d.top - 170) + 14;
	return {cx: 1064 + 0.3 * (d.hx - 1064), cy: apex + RARC};
};
/** bố cục vòm: căn giữa đỉnh, khoảng trắng "mà|mọi" rộng thêm 36 px; trả về tâm từng ký tự (px dọc cung) + mép các khoảng trống */
const ringLayout = (f: number, glyphs: Glyph[], total: number) => {
	const EXTRA = 36;
	const gi = glyphs.findIndex((g) => g.ch === ' ');
	const base: number[] = [];
	let s0 = -(total + EXTRA) / 2;
	let gapA = 0;
	let gapB = 0;
	glyphs.forEach((g, i) => {
		const w = g.w + (i === gi ? EXTRA : 0);
		if (i === gi) gapA = s0;
		base.push(s0 + w / 2);
		s0 += w;
		if (i === gi) gapB = s0;
	});
	const slide = mix(420, 0, P(f, CUT + 1, CUT + 14, LAND)); // trượt vào theo cung rồi đứng yên
	return {base, slide, gapA: gapA + slide, gapB: gapB + slide, end: s0 + slide};
};
/** mask chỉ cho tay vẽ đè chữ trong dải vòm VÀ chỉ trong các khoảng trống (giữa "mà|mọi", sau "r") — không chữ nào bị che nét */
const ringOcclusion = (f: number, glyphs: Glyph[], total: number) => {
	const {cx, cy} = DOME(f);
	const {gapA, gapB, end} = ringLayout(f, glyphs, total);
	const deg = (s: number) => {
		const d = ((s / RARC) * 180) / Math.PI;
		return d < 0 ? 360 + d : d;
	};
	const a1 = deg(gapA + 10);
	const a2 = deg(gapB - 10);
	const r1 = deg(end + 8);
	const at = `at ${cx.toFixed(0)}px ${cy.toFixed(0)}px`;
	const band = `radial-gradient(circle ${at}, transparent ${RARC - 45}px, #000 ${RARC - 25}px, #000 ${RARC + 150}px, transparent ${RARC + 175}px)`;
	const win = `conic-gradient(from 0deg ${at}, transparent 0deg, transparent ${r1.toFixed(2)}deg, #000 ${(r1 + 1.2).toFixed(2)}deg, #000 60deg, transparent 61deg, transparent ${(a1 - 1).toFixed(2)}deg, #000 ${a1.toFixed(2)}deg, #000 ${a2.toFixed(2)}deg, transparent ${(a2 + 1).toFixed(2)}deg, transparent 360deg)`;
	return {band, win};
};
/** điểm trên cung theo góc φ (0 = đỉnh, dương = sang phải) */
const domePt = (f: number, phi: number, r = RARC) => {
	const {cx, cy} = DOME(f);
	return [cx + r * Math.sin(phi), cy - r * Math.cos(phi)];
};

const Ring: React.FC<{f: number; glyphs: Glyph[]; total: number}> = ({f, glyphs, total}) => {
	if (f < CUT || !glyphs.length) return null;
	// v13 (chấm v12: lệch + tay che "à" thành "mờ"): căn GIỮA đỉnh đầu, đối xứng; chữ luôn TRƯỚC tay
	const {base, slide} = ringLayout(f, glyphs, total);
	return (
		<>
			{glyphs.map((g, i) => {
				if (g.ch === ' ' || f < g.at - 1) return null;
				const phi = (base[i] + slide) / RARC;
				const [x, y] = domePt(f, phi);
				const ang = (phi * 180) / Math.PI;
				const persp = Math.max(0.86, Math.cos(phi)); // co ngang nhẹ ở hai đầu như vòng chữ 3D (không bóp méo chữ)
				const sc = 0.9 + 0.1 * persp;
				const pin = P(f, g.at, g.at + 8);
				const op = c01((f - g.at) / 3);
				return (
					<span
						key={i}
						style={{
							position: 'absolute',
							left: x,
							top: y,
							fontFamily: FUT,
							fontWeight: g.red ? 900 : 400,
							fontSize: RING_PX,
							lineHeight: 1,
							color: g.red ? RED_FLAT : '#fff',
							textShadow: g.red ? `${glowSoft}, 2px 2px 6px rgba(0,0,0,.35)` : `2px 2px 6px rgba(0,0,0,.4), ${shadowW}`,
							transform: `translate(-50%, -85%) rotate(${ang.toFixed(1)}deg) scale(${(sc * persp * mix(0.78, 1, pin)).toFixed(3)}, ${(sc * mix(0.78, 1, pin)).toFixed(3)}) translateY(${((1 - pin) * -30).toFixed(1)}px)`,
							transformOrigin: '50% 85%',
							opacity: op,
							filter: (1 - pin) * 8 > 0.2 ? `blur(${((1 - pin) * 8).toFixed(1)}px)` : undefined,
							whiteSpace: 'pre',
						}}
					>
						{g.ch}
					</span>
				);
			})}
		</>
	);
};

/* vệt trắng dài + vệt đỏ quét theo vòm (ref 1.31) rồi "đông" thành chữ ở f62 */
const DomeStreak: React.FC<{f: number}> = ({f}) => {
	const a = P(f, CUT - 1, CUT + 1) * (1 - P(f, CUT + 5, CUT + 8));
	if (a <= 0.001) return null;
	const arc = (p0: number, p1: number, r: number) => {
		const pts: string[] = [];
		for (let k = 0; k <= 40; k++) {
			const [x, y] = domePt(f, p0 + ((p1 - p0) * k) / 40, r);
			pts.push(`${k ? 'L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)}`);
		}
		return pts.join(' ');
	};
	const sweep = P(f, CUT - 1, CUT + 5, (u) => u);
	// một vệt duy nhất mỗi đường (khoảng trống dasharray dài hơn cả đường) → không còn đốm đỏ lẻ ở mép
	return (
		<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: a, filter: 'blur(4px)'}}>
			<path d={arc(-0.75, 0.6, RARC - 20)} fill="none" stroke="rgba(255,255,255,.95)" strokeWidth={30} strokeLinecap="round" pathLength={1} strokeDasharray="0.55 3" strokeDashoffset={(0.55 - 1.55 * sweep).toFixed(3)} />
			<path d={arc(-0.35, 0.72, RARC + 90)} fill="none" stroke="rgba(255,30,35,.95)" strokeWidth={26} strokeLinecap="round" pathLength={1} strokeDasharray="0.5 3" strokeDashoffset={(0.5 - 1.5 * sweep).toFixed(3)} />
		</svg>
	);
};

/* chữ đỏ khối 3D dùng chung (độ dày đỏ thẫm 6 lớp + bóng) */
const Block3D: React.FC<{size: number; children: React.ReactNode; glow?: number}> = ({size, children, glow = 0.45}) => {
	const layer = (fill: string, d: number, extra?: React.CSSProperties) => (
		<div style={{position: 'absolute', left: 0, top: 0, transform: `translate(${d}px, ${d}px)`, fontFamily: FUT, fontWeight: 900, fontSize: size, lineHeight: 0.98, color: fill, whiteSpace: 'nowrap', ...extra}}>{children}</div>
	);
	return (
		<div style={{position: 'relative', width: 'max-content', filter: 'drop-shadow(0 14px 18px rgba(0,0,0,.5))'}}>
			{[7, 6, 5, 4, 3, 2, 1].map((k) => (
				<React.Fragment key={k}>{layer('#6e0010', k * 2)}</React.Fragment>
			))}
			{layer(RED, 0, {position: 'relative', textShadow: `0 0 16px rgba(255,30,35,${glow})`})}
		</div>
	);
};

/* cảnh cận: chỉ "Đây là" (trắng, nét thường) ở trái mặt; tắt khi camera bắt đầu lùi */
const TextA: React.FC<{f: number}> = ({f}) => {
	const out = P(f, PULL0 - 1, PULL0 + 1, (t) => t);
	if (out >= 1) return null;
	return (
		<AbsoluteFill style={{opacity: 1 - out, filter: out > 0 ? `blur(${(out * 8).toFixed(1)}px)` : undefined}}>
			<div style={{position: 'absolute', left: 300, top: 560, fontFamily: FUT, fontWeight: 400, fontSize: 96, color: '#fff', textShadow: shadowW, ...inn(f, T.day, -24, 10)}}>Đây là</div>
		</AbsoluteFill>
	);
};

/* NHẤN MẠNH "BỐN CÁCH": đỏ khối 3D to, mỗi chữ nện xuống (1.45→1, vọt nhẹ) đúng lúc nói, cùng lúc camera lùi + tay mọc.
 * Đặt bên trái dưới vai (không che mặt), xiên −8°, giữ tới khi "để cắt" vào thì trượt ra. */
const BonCach: React.FC<{f: number}> = ({f}) => {
	const b0 = Math.round(T.bon);
	const c0 = Math.round(T.cach);
	if (f < b0 - 1) return null;
	const out = P(f, T.de - 2, T.de + 5, EXIT);
	if (out >= 1) return null;
	const pop = (at: number) => {
		const u = c01((f - at) / 7);
		return {s: mix(1.45, 1, POP_OVER_8(u)), o: c01((f - at + 1) / 2), b: (1 - c01((f - at) / 4)) * 8};
	};
	const pb = pop(b0);
	const pc = pop(c0);
	return (
		<div style={{position: 'absolute', left: 120, top: 600, transform: `rotate(-8deg) translateX(${(-260 * out).toFixed(1)}px)`, transformOrigin: '0 50%', opacity: 1 - out, filter: out > 0 ? `blur(${(out * 10).toFixed(1)}px)` : undefined}}>
			<div style={{position: 'absolute', left: 0, top: 0, transform: `scale(${pb.s.toFixed(3)})`, transformOrigin: '30% 60%', opacity: pb.o, filter: pb.b > 0.3 ? `blur(${pb.b.toFixed(1)}px)` : undefined}}>
				<Block3D size={230}>BỐN</Block3D>
			</div>
			{f >= c0 - 1 && (
				<div style={{position: 'absolute', left: 120, top: 232, transform: `scale(${pc.s.toFixed(3)})`, transformOrigin: '30% 60%', opacity: pc.o, filter: pc.b > 0.3 ? `blur(${pc.b.toFixed(1)}px)` : undefined}}>
					<Block3D size={190}>CÁCH</Block3D>
				</div>
			)}
		</div>
	);
};

/* "để cắt" (trắng) + "VIDEO" (đỏ to cong, phối cảnh) — cảnh rộng, bên phải dưới vai, không che mặt; trượt ra trước vòm chữ */
const TextVideo: React.FC<{f: number}> = ({f}) => {
	if (f < T.de - 1) return null;
	const out = P(f, CUT - 3, CUT + 2, EXIT);
	if (out >= 1) return null;
	return (
		<AbsoluteFill style={{opacity: 1 - out, transform: `translateX(${(220 * out).toFixed(1)}px)`, filter: out > 0 ? `blur(${(out * 10).toFixed(1)}px)` : undefined}}>
			<div style={{position: 'absolute', left: 1240, top: 492, fontFamily: FUT, fontWeight: 400, fontSize: 96, color: '#fff', textShadow: shadowW, ...inn(f, T.de, 24, 10)}}>
				để <span style={{opacity: c01((f - T.cat) / 3)}}>cắt</span>
			</div>
			<ArcText f={f} at={T.video} id="arc-video" d="M 1170 880 Q 1490 690 1880 820" size={214} weight={900} color={RED} glow={glowR} spacing={4} style={{transform: 'perspective(1500px) rotateY(-4deg) rotateX(6deg)', transformOrigin: '1520px 820px'}}>
				VIDEO
			</ArcText>
		</AbsoluteFill>
	);
};
/* chữ dưới cảnh rộng (toạ độ màn hình): "nên" (+8°) dẫn xuống "THÀNH THẠO" đỏ 3D xiên −15° góc dưới phải */
const TextB: React.FC<{f: number}> = ({f}) => {
	if (f < CUT) return null;
	const pt = P(f, T.thanh, T.thanh + 6, (u) => 1 - (1 - u) ** 3);
	const v = f >= T.thanh && f < T.thanh + 6 ? (1 - pt) * 70 : 0;
	const thao = c01((f - T.thao) / 2);
	const word = (fill: string, dx: number, dy: number, extra?: React.CSSProperties) => (
		<div
			style={{
				position: 'absolute',
				left: 0,
				top: 0,
				transform: `translate(${dx}px, ${dy}px)`,
				fontFamily: FUT,
				fontWeight: 900,
				fontSize: 196,
				lineHeight: 0.98,
				color: fill,
				whiteSpace: 'nowrap',
				...extra,
			}}
		>
			THÀNH
			<br />
			<span style={{opacity: thao, marginLeft: '0.55em'}}>THẠO</span>
		</div>
	);
	return (
		<AbsoluteFill>
			{/* "nên" trên cung thấp ngang ngực, dẫn mắt sang "THÀNH THẠO" (ref: "but for what you have to" cong) */}
			<ArcText f={f} at={T.nen} id="arc-nen" d="M 230 790 Q 470 640 760 700" size={184} weight={400} color="#fff" glow={shadowW}>
				nên
			</ArcText>
			{f >= T.thanh - 1 && (
				<div
					style={{
						position: 'absolute',
						left: 1495,
						top: 800,
						transform: `translate(-50%, -50%) translateX(${(-240 * (1 - pt)).toFixed(1)}px) perspective(1300px) rotateY(-12deg) rotate(-15deg)`,
						opacity: c01((f - T.thanh + 1) / 2),
						filter: `drop-shadow(0 14px 18px rgba(0,0,0,.5))${v > 1 ? ` url(#ht-hblur)` : ''}`,
					}}
				>
					<div style={{position: 'relative', width: 'max-content'}}>
						{[6, 5, 4, 3, 2, 1].map((k) => (
							<React.Fragment key={k}>{word('#6e0010', k * 2, k * 2, {position: 'absolute'})}</React.Fragment>
						))}
						{word(RED, 0, 0, {position: 'relative', textShadow: '0 0 14px rgba(255,30,35,.4)'})}
					</div>
				</div>
			)}
			<svg width={0} height={0} style={{position: 'absolute'}}>
				<filter id="ht-hblur" x="-20%" y="-20%" width="140%" height="140%">
					<feGaussianBlur stdDeviation={`${(v * 0.35).toFixed(1)} 0`} />
				</filter>
			</svg>
		</AbsoluteFill>
	);
};

/* ── loé vàng (ref 0.75–1.12): điểm sáng ở mũi lớn dần → mặt vàng đặc → sao phát sáng ── */
const flashA = (f: number) => P(f, 45, 49) * (1 - P(f, 53, 56, EXIT));
/* Việt (v6): bỏ ngôi sao ("quê") → TRACK KEYFRAME của editor: hạt keyframe ◆ trên vạch timeline, playhead quét qua,
 * chạm hạt nào hạt đó bật sáng — "ý tưởng của editor" loé trên đầu. Vàng #FFD21F, lõi #FFF3A0. */
const KF: React.FC<{x: number; y: number; r: number; o: number; lit: number; id: string}> = ({x, y, r, o, lit, id}) => (
	<svg width={r * 4} height={r * 4} viewBox="-2 -2 4 4" style={{position: 'absolute', left: x - r * 2, top: y - r * 2, opacity: o, overflow: 'visible', filter: `drop-shadow(0 0 ${(2 + 6 * lit).toFixed(1)}px rgba(255,214,40,.8)) drop-shadow(0 0 ${(6 + 12 * lit).toFixed(1)}px rgba(255,180,0,${(0.2 + 0.3 * lit).toFixed(2)}))`}}>
		<defs>
			<linearGradient id={id} x1="0" y1="-1" x2="0" y2="1" gradientUnits="userSpaceOnUse">
				<stop offset="0" stopColor="#FFF3A0" />
				<stop offset="1" stopColor="#FFD21F" />
			</linearGradient>
		</defs>
		<path d="M0,-1 L1,0 L0,1 L-1,0Z" fill={`url(#${id})`} stroke="#FFF6C4" strokeWidth={0.1} strokeLinejoin="round" />
	</svg>
);
/** loé màn hình: track keyframe + quầng nhẹ quanh đầu (Việt: không che mặt) — bám theo mặt qua camera */
const Flash: React.FC<{f: number; c: Cam}> = ({f, c}) => {
	const a = flashA(f);
	if (a <= 0.001) return null;
	const grow = P(f, 45, 50);
	const [fx, fy] = proj(c, FACE_W.x, FACE_W.y);
	const [, headY] = proj(c, FACE_W.x, dauAt(f).top);
	const k = c.s / 1.12;
	const r = (40 + 120 * grow) * k;
	const ty = Math.max(100, headY - 48 * k); // sát trên đỉnh đầu, mũ playhead không chạm mép trên
	const sp = 128 * k; // khoảng cách 2 keyframe
	const half = sp * 2 + 50 * k;
	const line = P(f, 45, 49, LAND); // vạch timeline mở từ giữa ra
	const PH0 = 45.5;
	const PH1 = 52.5;
	const ph = mix(-half, half, c01((f - PH0) / (PH1 - PH0))); // playhead chạy đều như thanh tiến độ
	const phO = a * c01((f - PH0 + 1) / 2) * (1 - P(f, PH1, PH1 + 2, (u) => u));
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<div style={{position: 'absolute', left: fx, top: ty, width: 0, height: 0, transform: 'rotate(-2deg)'}}>
				<div style={{position: 'absolute', left: -half, top: -1.5 * k, width: half * 2, height: 3 * k, borderRadius: 3, background: 'linear-gradient(90deg, transparent, rgba(255,228,130,.9) 10%, rgba(255,228,130,.9) 90%, transparent)', boxShadow: '0 0 12px rgba(255,200,40,.75)', transform: `scaleX(${line.toFixed(3)})`, opacity: a}} />
				{[-2, -1, 0, 1, 2].map((i) => {
					const x = i * sp;
					const ti = PH0 + ((PH1 - PH0) * (x + half)) / (2 * half); // frame playhead chạm hạt
					const u = c01((f - ti + 1) / 4);
					const sc = POP_OVER_8(u);
					const lit = 1 - c01((f - ti) / 5);
					const big = i === 0 ? 1.3 : 1;
					return <KF key={i} id={`ht-kf-${i}`} x={x} y={0} r={28 * k * big * Math.max(0.01, sc)} o={a * c01((f - ti + 1.5) / 1.5)} lit={f >= ti - 1 ? lit : 0} />;
				})}
				{/* playhead: vạch trắng + mũ "nhà" như trong phần mềm dựng */}
				<div style={{position: 'absolute', left: ph - 1.5 * k, top: -34 * k, width: 3 * k, height: 74 * k, background: '#fff', boxShadow: '0 0 10px rgba(255,255,255,.8)', opacity: phO}} />
				<svg width={24 * k} height={22 * k} viewBox="0 0 24 22" style={{position: 'absolute', left: ph - 12 * k, top: -54 * k, opacity: phO, filter: 'drop-shadow(0 0 6px rgba(255,255,255,.8))'}}>
					<path d="M2,2 H22 V13 L12,20 L2,13Z" fill="#fff" stroke="#fff" strokeWidth={2} strokeLinejoin="round" />
				</svg>
			</div>
		</AbsoluteFill>
	);
};
/** quầng vàng SAU lưng người (toạ độ thế giới) — đầu sáng rực mà mặt vẫn rõ */
const Halo: React.FC<{f: number}> = ({f}) => {
	const a = flashA(f);
	if (a <= 0.001) return null;
	const grow = P(f, 45, 50);
	const r = 60 + 170 * grow;
	return (
		<>
			<div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, background: `radial-gradient(ellipse ${(r * 2.3).toFixed(0)}px ${(r * 2).toFixed(0)}px at ${FACE_W.x}px ${FACE_W.y - 40}px, rgba(255,226,70,1), rgba(255,180,30,.6) 42%, transparent 75%)`, mixBlendMode: 'screen', opacity: a * 0.22}} />
			<div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, background: `radial-gradient(circle ${(r * 0.9).toFixed(0)}px at ${FACE_W.x}px ${FACE_W.y - 60}px, rgba(255,250,215,1), transparent 70%)`, mixBlendMode: 'screen', opacity: a * 0.12}} />
		</>
	);
};

/* v7b — Việt: "glow rất nhẹ và tinh tế, quét nhanh một lượt". Soi từng frame ref 0.63–1.23 s:
 * glint nhỏ ở chóp mũi → dải sáng vàng lan từ mũi ra theo KHỐI mặt (chỗ nhô/sáng mới ăn sáng, hốc tối giữ tối)
 * → chạm mép thành viền mảnh rồi tắt. Toạ độ thế giới (đi theo camera). */
const NOSE = {x: FACE_W.x + 4, y: FACE_W.y + 48};
const LightSweep: React.FC<{f: number; person: string}> = ({f, person}) => {
	const glint = P(f, 44, 48) * (1 - P(f, 49.5, 52));
	const u = c01((f - 48) / 8);
	const r = mix(12, 440, u ** 1.35); // dải sáng tăng tốc dần ra mép như ref
	const swA = P(f, 47.5, 49.5) * (1 - P(f, 55, 57.5));
	const st = (v: number) => `${Math.max(0, v).toFixed(0)}px`;
	const mask = `radial-gradient(circle at ${NOSE.x}px ${NOSE.y}px, rgba(0,0,0,.12) 0px, rgba(0,0,0,.12) ${st(r - 120)}, #000 ${st(r - 40)}, #000 ${st(r)}, transparent ${st(r + 70)})`;
	return (
		<>
			{swA > 0.001 && (
				<div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, WebkitMaskImage: mask, maskImage: mask, mixBlendMode: 'screen', opacity: 0.6 * swA}}>
					{/* chỉ vùng sáng của mặt/tóc thành vàng (contrast cao giữ hốc tối) */}
					<Img src={person} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, filter: 'grayscale(1) brightness(1.1) contrast(2.7) sepia(1) saturate(5.5) hue-rotate(-4deg)'}} />
				</div>
			)}
			{glint > 0.001 && (
				<>
					<div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, background: `radial-gradient(circle ${(70 * glint).toFixed(0)}px at ${NOSE.x}px ${NOSE.y}px, rgba(255,232,150,.4), transparent 100%)`, mixBlendMode: 'screen', opacity: glint}} />
					<div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, background: `radial-gradient(circle ${(6 + 20 * glint).toFixed(1)}px at ${NOSE.x}px ${NOSE.y}px, rgba(255,255,245,1), rgba(255,244,190,.7) 45%, transparent 100%)`, mixBlendMode: 'screen', opacity: glint}} />
				</>
			)}
		</>
	);
};

/* viền vàng-cam MẢNH ôm người khi dải sáng chạm mép (ref 1.13–1.23) */
const rimA = (f: number) => P(f, 53, 55.5) * (1 - P(f, 57, 60));

/* v9 — Việt: "không muốn glow dính vào da, glow nhẹ ở viền thôi". Viền sáng nằm SAU người (chỉ loang ra ngoài mép, không
 * phủ lên da), mềm và rộng như ref 1.17–1.23 s, quét 1 lượt chéo từ trên-trái xuống dưới-phải trong ~0.3 s rồi tắt. */
const RimSweep: React.FC<{f: number; person: string}> = ({f, person}) => {
	const a = P(f, 46, 49) * (1 - P(f, 55, 59));
	if (a <= 0.001) return null;
	const p = mix(-30, 135, P(f, 46, 56, (u) => u)); // vị trí dải quét (%)
	const band = `linear-gradient(120deg, rgba(0,0,0,.28) 0%, rgba(0,0,0,.28) ${(p - 34).toFixed(1)}%, #000 ${(p - 12).toFixed(1)}%, #000 ${(p + 6).toFixed(1)}%, rgba(0,0,0,.28) ${(p + 26).toFixed(1)}%, rgba(0,0,0,.28) 100%)`;
	const sil = (blur: number, col: string, op: number) => (
		<Img src={person} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, filter: `brightness(0) invert(1) ${col} blur(${blur}px)`, opacity: op}} />
	);
	return (
		<div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, WebkitMaskImage: band, maskImage: band, mixBlendMode: 'screen', opacity: a}}>
			{sil(7, 'sepia(1) saturate(3.5) hue-rotate(-8deg) brightness(1.05)', 0.75)}
			{sil(22, 'sepia(1) saturate(6) hue-rotate(-24deg) brightness(.95)', 0.55)}
		</div>
	);
};

/* chớp đỏ trước cắt (chỉ ở cảnh cận) */
const RedWash: React.FC<{f: number}> = ({f}) => {
	const a = P(f, CUT - 3, CUT - 1) * (1 - P(f, CUT, CUT + 3)) * 0.5;
	if (a <= 0.001) return null;
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<AbsoluteFill style={{background: RED, mixBlendMode: 'multiply', opacity: a * 0.55}} />
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(255,80,60,.9), transparent 65%)', mixBlendMode: 'screen', opacity: a * 0.45}} />
		</AbsoluteFill>
	);
};

/* nền ấm (đèn hổ phách sau lưng; cảnh cận có bokeh) — nằm SAU người */
const WarmBg: React.FC<{f: number; wide: boolean}> = ({f, wide}) => (
	<>
		<div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, background: 'linear-gradient(180deg, rgba(70,32,8,.45), rgba(30,12,2,.6))', mixBlendMode: 'multiply'}} />
		{wide ? (
			<>
				<div style={{position: 'absolute', left: 417 - 210 + flo(f, 7) * 8, top: 412 - 210, width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,176,102,.55), rgba(255,140,60,.15) 50%, transparent 72%)', mixBlendMode: 'screen'}} />
				<div style={{position: 'absolute', left: 1483 - 210 + flo(f, 5, 0.3) * 8, top: 412 - 210, width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,176,102,.5), rgba(255,140,60,.14) 50%, transparent 72%)', mixBlendMode: 'screen'}} />
				<div style={{position: 'absolute', left: 1450 - 280 + flo(f, 6, 0.6) * 6, top: 250 - 280, width: 560, height: 560, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,190,110,.42), rgba(255,150,70,.12) 50%, transparent 72%)', mixBlendMode: 'screen'}} />
				{/* bokeh đèn ấm trên tường: cỡ/độ sáng khác nhau, mép mềm, rìa khung hơi "mắt mèo" (chấm v7: đĩa đều + mép cứng trông giả) */}
				{[
					[240, 280, 120, 0.4, 1],
					[120, 640, 48, 0.3, 0.8],
					[360, 700, 84, 0.26, 1],
					[1760, 620, 170, 0.3, 0.82],
					[1650, 140, 58, 0.42, 1],
					[560, 110, 40, 0.34, 1],
					[1880, 300, 96, 0.22, 0.72],
					[60, 160, 140, 0.18, 0.75],
				].map(([x, y, r, o, ell], k) => (
					<div key={k} style={{position: 'absolute', left: x - r + flo(f, 4 + k * 0.7, k * 0.3) * 4, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', transform: `scaleX(${ell})`, background: `radial-gradient(circle, rgba(255,180,100,${o}), rgba(255,150,70,${(o * 0.5).toFixed(2)}) 55%, transparent 72%)`, mixBlendMode: 'screen', filter: `blur(${(4 + r / 25).toFixed(1)}px)`}} />
				))}
				{/* làm dịu thanh chéo tối sau lưng (đường đồ hoạ mạnh nhất khung, chĩa vào mặt) */}
				<div style={{position: 'absolute', left: 60, top: 270, width: 1000, height: 150, transformOrigin: '0 50%', transform: 'rotate(34deg)', background: 'linear-gradient(180deg, transparent, rgba(150,95,50,.55) 50%, transparent)', mixBlendMode: 'screen', filter: 'blur(26px)'}} />
			</>
		) : (
			<>
				{[
					[1330, 170, 70],
					[1420, 240, 46],
					[1290, 290, 36],
					[1480, 150, 54],
					[640, 210, 50],
				].map(([x, y, r], k) => (
					<div key={k} style={{position: 'absolute', left: x - r + flo(f, 5 + k, k * 0.2) * 3, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,200,120,.75), rgba(255,160,80,.35) 60%, transparent 72%)', mixBlendMode: 'screen', filter: 'blur(2px)'}} />
				))}
			</>
		)}
	</>
);

const Grade: React.FC<{f: number}> = ({f}) => (
	<>
		<AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 46%, transparent 46%, rgba(8,4,1,.55) 100%)'}} />
		<AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'overlay', opacity: 0.12}}>
			<svg width={W / 2} height={H / 2} style={{transform: 'scale(2)', transformOrigin: '0 0'}}>
				<filter id="ht-grain">
					<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 97} />
					<feColorMatrix type="saturate" values="0" />
				</filter>
				<rect width="100%" height="100%" filter="url(#ht-grain)" />
			</svg>
		</AbsoluteFill>
	</>
);

/** toàn bộ thế giới trong camera (nền, tay, vòm chữ, người, bụi) — vẽ lại theo từng mẫu camera để có motion blur thật */
const World: React.FC<{f: number; c: Cam}> = ({f, c}) => {
	const wide = f >= PULL0;
	const tw = c.t;
	const pf = Math.min(116, Math.max(0, f));
	// v10: matte co 2 px (bỏ viền sáng tóc ở cảnh cận) + ánh sáng tính từ ĐỘ SÂU (Video Depth Anything, hook_v10.py)
	const person = staticFile(`footage/hook-cam/nguoi2/h${pad4(pf)}.png`);
	const personStyle: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: W, height: H};
	return (
		<>
			{/* grade (tương phản, bão hoà, ấm) CHỈ áp lên NỀN — người + tay giữ màu da gốc */}
			<div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, filter: 'contrast(1.27) saturate(1.34) brightness(0.98)'}}>
				{/* v12: nền SẠCH đã làm mờ có loại trừ người (hook_bgclean.py, σ7) — hết quầng tối ôm đầu/vai ở cận cảnh */}
				<Img src={staticFile(`footage/hook-cam/bgclean/h${pad4(Math.min(98, pf))}.jpg`)} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, filter: `brightness(${mix(0.8, 0.84, tw).toFixed(3)}) contrast(1.12)`}} />
				<div style={{position: 'absolute', inset: 0, opacity: 1 - tw}}>
					<WarmBg f={f} wide={false} />
				</div>
				<div style={{position: 'absolute', inset: 0, opacity: tw}}>
					<WarmBg f={f} wide />
				</div>
				<div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, background: 'linear-gradient(180deg, rgba(255,170,90,.26), rgba(255,140,60,.3))', mixBlendMode: 'soft-light'}} />
				{/* chớp đỏ chuyển cảnh CHỈ trên nền — sau cả người lẫn tay/đồ vật (không đổi màu da, không nhuộm chuột/bàn phím) */}
				<RedWash f={f} />
			</div>
			{/* viền sáng quét nằm SAU cả tay lẫn người → chỉ loang ra nền quanh mép, không dính da */}
			<RimSweep f={f} person={person} />
			{wide && (
				<>
					<Arms f={f} shadow />
					<Arms f={f} />
					{/* bóng tiếp xúc: thân người đổ bóng lên tay phía sau (AO chỗ tay chui sau lưng); nhạt đi lúc viền sáng quét */}
					{/* chỉ từ vai trở xuống (chỗ tay chui sau lưng) — không tạo quầng tối quanh đầu */}
					<div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, WebkitMaskImage: 'linear-gradient(180deg, transparent 330px, #000 470px)', maskImage: 'linear-gradient(180deg, transparent 330px, #000 470px)'}}>
						<Img src={person} style={{...personStyle, filter: 'brightness(0) blur(22px)', opacity: 0.42 * tw * (1 - 0.85 * P(f, 46, 49) * (1 - P(f, 55, 59))), transform: 'translate(0px, 10px) scale(1.02)', transformOrigin: '50% 60%'}} />
					</div>
					<DomeStreak f={f} />
				</>
			)}
			<Img
				src={person}
				style={{
					...personStyle,
					filter:
						c.s > 2 ? 'url(#ht-sharp)' : undefined,
				}}
			/>
			{/* v11 — Việt: "đừng động vào màu da nữa": KHÔNG relight/viền/grade trên người + tay (giữ màu gốc footage) */}
		</>
	);
};

/** biến đổi màn hình đưa ảnh ở camera c0 sang camera ck, lấy k = 70 % → chữ (lớp màn hình) nhoè + rung theo camera như ref 1.20 s */
const relCam = (c0: Cam, ck: Cam, k = 0.7) => {
	const r = ck.s / c0.s;
	const tx = ck.sx + (c0.ox - ck.ox) * ck.s - r * c0.sx;
	const ty = ck.sy + (c0.oy - ck.oy) * ck.s - r * c0.sy;
	return `translate(${(k * tx).toFixed(2)}px, ${(k * ty).toFixed(2)}px) scale(${(1 + k * (r - 1)).toFixed(5)})`;
};

export const HookTay: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFontsReady();
	const {glyphs, total} = useRing(ok);
	const cams = camSamples(f);
	const c = cams[0];
	const rim = rimA(f);
	const texts = (
		<>
			<TextA f={f} />
			<BonCach f={f} />
			<TextVideo f={f} />
			<TextB f={f} />
		</>
	);
	return (
		<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
			<svg width={0} height={0} style={{position: 'absolute'}}>
				<filter id="ht-sharp">
					<feConvolveMatrix order="3" kernelMatrix="0 -0.55 0 -0.55 3.2 -0.55 0 -0.55 0" preserveAlpha="true" />
				</filter>
			</svg>
			{/* tiếng gốc của clip (nền giờ là ảnh sạch bake sẵn, không còn OffthreadVideo) */}
			<Audio src={staticFile('footage/hook-cam/hybrid01.mp4')} />
			<AbsoluteFill>
				{cams.map((ck, k) => (
					<div key={k} style={{...camStyle(ck), opacity: k === 0 ? 1 : 1 / (k + 1)}}>
						<World f={f} c={ck} />
					</div>
				))}
				{/* bụi vẽ 1 lần theo camera chính (hạt nhỏ, không cần nhân bản) */}
				{f >= DS && (
					<div style={camStyle(c)}>
						<Particles f={f} />
					</div>
				)}
				{/* vòm chữ trên cùng lớp thế giới: đè tóc 10–15 px (ref), trước bụi để luôn đọc rõ; không chạm mặt */}
				{f >= CUT && (
					<div style={camStyle(c)}>
						<Ring f={f} glyphs={glyphs} total={total} />
						{/* v12 (ref: đồ vật cầm tay che chữ vòm): tay chuột + tay bàn phím đi qua TRƯỚC chữ, đúng khoảng trống giữa "mà|mọi"
						 * và sau "r" — chỉ vẽ trong dải vòm (mask hình vành khuyên) nên không đè lên người */}
						{(() => {
							const {band, win} = ringOcclusion(f, glyphs, total);
							return (
								<div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, WebkitMaskImage: band, maskImage: band}}>
									<div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, WebkitMaskImage: win, maskImage: win}}>
										<Arms f={f} only={[0, 2]} />
									</div>
								</div>
							);
						})()}
					</div>
				)}
			</AbsoluteFill>
			{cams.length > 1 ? (
				<AbsoluteFill style={{isolation: 'isolate'}}>
					{cams.map((ck, k) => (
						<AbsoluteFill key={k} style={{transformOrigin: '0 0', transform: relCam(c, ck), opacity: 1 / cams.length, mixBlendMode: 'plus-lighter'}}>
							{texts}
						</AbsoluteFill>
					))}
				</AbsoluteFill>
			) : (
				texts
			)}
			<Flash f={f} c={c} />
			<Grade f={f} />
		</AbsoluteFill>
	);
};
