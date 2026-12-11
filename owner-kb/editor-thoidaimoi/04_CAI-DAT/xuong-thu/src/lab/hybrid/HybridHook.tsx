// HYBRID HOOK — BẢN CHÍNH THỨC (Việt chốt 2026-11-11) · 4:3 1664×1248 · 24 fps · 193 frame (8,04 s)
// Clip: "VIỆT MỎI LƯNG\10_11\HYBRID1 DONE.mp4" — hook 0–3,333 s (f0–79) + CTA 10,333–15,042 s (f80–192), CẮT CỨNG.
// Brief: Futura trắng + VÀNG #F4C70F; viền chữ gaussian blur (mức 2) + glow (mức 3).
//   v2 (Việt xem bố cục): "chiều sâu, đa dạng, camera 3D, đổi aperture, chữ TRACKING THEO ĐẦU, quanh đầu, không ra sát 2 rìa"
//   → chữ là vật 3D trong không gian quanh đầu (trụ quanh đầu, vòng chữ quanh cổ áo, vòm hào quang ngả sau), đi sau người
//     thì bị người che; camera xoay nhẹ quanh đầu (nền parallax), aperture: nền nhoè/rõ theo nhịp; chữ bay từ camera vào nhoè→nét.
//   4 tay mọc đúng "bốn cách" (motion blur, bóng đổ chỗ sát người) → cuối hook ĐỒ VẬT tan bụi, TAY RỤT VÀO.
//   KHÔNG đổi màu (không grade/wash/vignette/grain) — Việt tự grade.
// Lớp xuất: layer 'all' (xem) | 'footage' (nền + người + tay + bụi → grade) | 'text' (chữ + vệt sáng), nen 'trong' | 'den'.
import React, {useEffect, useLayoutEffect, useState} from 'react';
import {AbsoluteFill, Audio, Img, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {LAND, IN_OUT, EXIT} from '../../motion/easing';
import {POP_OVER_8} from '../../motion/motion2';
import {FONTS_READY} from '../../fonts';
import TAY from '../../../public/footage/hybrid-hook/tay.json';
import DAU from '../../../public/footage/hybrid-hook/dau.json';
import DAUC from '../../../public/footage/hybrid-hook/dau_cta.json';
import ASSETS from '../../../public/footage/hybrid-hook/assets.json';

export const W = 1664;
export const H = 1248;
export const HOOK = 80; // f0–79 = hook, f80– = CTA
export const HH_FRAMES = 193;
const YEL = '#F4C70F';
/* 13/11 (Việt: "bản hook + CTA nhưng chữ màu xanh như MG"): bảng màu chọn qua props `mau` / `loe`.
 * Mặc định = v14 vàng y nguyên. Xanh = #2BD378 + glow cùng họ với chữ A-roll xanh (ChuARoll GLOW_Y). */
type Pal = {acc: string; glowY: string; arc: string; armGrad: string; armGlow: string};
const PAL_VANG: Pal = {
	acc: YEL,
	glowY: '0 0 3px rgba(255,238,160,.9), 0 0 13px rgba(244,199,15,.85), 0 0 38px rgba(244,199,15,.55), 0 0 85px rgba(244,172,15,.3), 0 3px 12px rgba(0,0,0,.24)',
	arc: 'rgba(244,199,15,.95)',
	armGrad: 'linear-gradient(180deg, #FFE066, #F4C70F 50%, #F09A0F)',
	armGlow: 'drop-shadow(0 0 4px rgba(255,246,200,1)) drop-shadow(0 0 16px rgba(250,204,48,.8))',
};
const PAL_XANH: Pal = {
	acc: '#2BD378',
	glowY: '0 0 3px rgba(170,255,205,.9), 0 0 13px rgba(43,211,120,.85), 0 0 38px rgba(43,211,120,.55), 0 0 85px rgba(30,180,100,.3), 0 3px 12px rgba(0,0,0,.24)',
	arc: 'rgba(43,211,120,.95)',
	armGrad: 'linear-gradient(180deg, #8CF5B8, #2BD378 50%, #149E5A)',
	armGlow: 'drop-shadow(0 0 4px rgba(214,255,230,1)) drop-shadow(0 0 16px rgba(43,211,120,.8))',
};
type Rim = {bloom: string; core: string};
const RIM_AM: Rim = {
	bloom: 'drop-shadow(0 0 7px rgba(255,247,210,1)) drop-shadow(0 0 22px rgba(255,210,72,.95)) drop-shadow(0 0 58px rgba(250,180,32,.8)) drop-shadow(0 0 120px rgba(244,152,15,.55))',
	core: 'drop-shadow(0 0 2px rgba(255,248,225,1)) drop-shadow(0 0 8px rgba(255,214,90,.9))',
};
const RIM_XANH: Rim = {
	bloom: 'drop-shadow(0 0 7px rgba(226,255,238,1)) drop-shadow(0 0 22px rgba(96,232,156,.95)) drop-shadow(0 0 58px rgba(43,211,120,.8)) drop-shadow(0 0 120px rgba(22,160,92,.55))',
	core: 'drop-shadow(0 0 2px rgba(232,255,242,1)) drop-shadow(0 0 8px rgba(96,232,156,.9))',
};
let PAL: Pal = PAL_VANG; // gán 1 lần đầu mỗi lượt render trong HybridHook (props cố định cả clip)
let RIM: Rim = RIM_AM;
const FUT = '"SFU Futura", sans-serif';
const DIR = 'footage/hybrid-hook/';
const HAS = ASSETS as unknown as {bg: boolean; nguoi: boolean; nguoiCta: boolean; armmatte?: boolean; rim?: boolean};

export type HHProps = {layer?: 'all' | 'footage' | 'text' | 'armmatte'; nen?: 'trong' | 'den'; soft?: number; mau?: 'vang' | 'xanh'; loe?: 'am' | 'xanh'};

/* ── nhịp (frame @24): đo bằng sóng âm, không hiện chữ trước khi nói ── */
const T = {day: 1.4, la: 6, bon: 10.6, cach: 17, de: 24, cat: 27.8, video: 32.2, ma: 43.7, moi: 46.8, editor: 52.6, nen: 58.8, thanh: 65.3, thao: 72.5, end: 76.8};
const C = {nhan: 83, tai: 93.1, lieu: 96.7, ky: 118.8, thuat: 122.6, nay: 128.4, thi: 133, comment: 135.8, cut: 146.4, o: 150, ben: 152.9, duoi: 157.2, minh: 164.4, gui: 170.2, ngay: 178.8, cho: 182.4, ban: 184.6, end: 187.2};

const c01 = (x: number) => Math.min(1, Math.max(0, x));
const P = (f: number, a: number, b: number, e: (t: number) => number = LAND) => e(c01((f - a) / (b - a)));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const flo = (f: number, per: number, ph = 0) => Math.sin((f / 24 / per + ph) * Math.PI * 2);
const pad4 = (n: number) => String(n).padStart(4, '0');
const RAD = Math.PI / 180;

type Dau = {top: number; hx: number; hw: number; shoulder: number};
const DH = DAU as unknown as Record<string, Dau>;
const DC = DAUC as unknown as Record<string, Dau>;
const near = (tab: Record<string, Dau>, n: number): Dau => {
	const ks = Object.keys(tab).map(Number).sort((a, b) => a - b);
	let lo = ks[0];
	let hi = ks[ks.length - 1];
	for (const k of ks) {
		if (k <= n) lo = k;
		if (k >= n) {
			hi = k;
			break;
		}
	}
	if (lo === hi) return tab[String(lo)];
	const t = (n - lo) / (hi - lo);
	const A = tab[String(lo)];
	const B = tab[String(hi)];
	return {top: mix(A.top, B.top, t), hx: mix(A.hx, B.hx, t), hw: mix(A.hw, B.hw, t), shoulder: mix(A.shoulder, B.shoulder, t)};
};
/** đầu theo frame xuất (hook: frame nguồn = f; CTA: frame nguồn trong cảnh CTA = f − 80) */
const dauAt = (f: number): Dau => (f < HOOK ? near(DH, Math.max(0, f)) : near(DC, Math.max(0, f - HOOK)));
/** tâm đầu (ngang mũi) đã làm mượt ±3 frame, trong cùng 1 cảnh — chữ bám theo điểm này */
const headAt = (f: number) => {
	const lb = f < HOOK ? 0 : HOOK;
	const ub = f < HOOK ? HOOK - 1 : HH_FRAMES - 1;
	let x = 0;
	let top = 0;
	let hw = 0;
	let n = 0;
	for (let k = -3; k <= 3; k++) {
		const w = 4 - Math.abs(k);
		const d = dauAt(Math.min(ub, Math.max(lb, f + k)));
		x += d.hx * w;
		top += d.top * w;
		hw += d.hw * w;
		n += w;
	}
	x /= n;
	top /= n;
	hw /= n;
	return {x, y: top + 0.56 * hw, top, hw, k: hw / 287}; // 287 = bề rộng đầu trung vị ở hook (bố cục chữ dựng theo cỡ này)
};

type Arm = {file: string; hand: string; obj: string; x: number; y: number; w: number; h: number; pivot: [number, number]; center: [number, number]; particles: number[][]; delta?: number};
const ARMS = ((TAY as unknown as {arms: Arm[]}).arms ?? []) as Arm[];

const useFontsReady = () => {
	const [ok, setOk] = useState(false);
	const [h] = useState(() => delayRender('hybrid: font'));
	useEffect(() => {
		FONTS_READY.catch(() => undefined).then(() => {
			setOk(true);
			continueRender(h);
		});
	}, [h]);
	return ok;
};
/** ảnh dùng làm CSS mask phải giải mã xong trước khi chụp frame */
const usePreload = (urls: string[]) => {
	const key = urls.join('|');
	useLayoutEffect(() => {
		if (!urls.length) return undefined;
		const h = delayRender('mask ' + key);
		let done = false;
		Promise.all(
			urls.map((u) => {
				const im = new Image();
				im.src = u;
				return im.decode().catch(() => undefined);
			}),
		).then(() => {
			if (!done) {
				done = true;
				continueRender(h);
			}
		});
		return () => {
			if (!done) {
				done = true;
				continueRender(h);
			}
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [key]);
};
let mctx: CanvasRenderingContext2D | null = null;
const measure = (s: string, font: string) => {
	if (!mctx) mctx = document.createElement('canvas').getContext('2d');
	mctx!.font = font;
	return mctx!.measureText(s).width;
};

/* ── CAMERA 3D: zoom quanh mặt + xoay nhẹ quanh đầu (yaw: chữ quay, nền trượt parallax) + aperture (độ nhoè nền) ── */
type Cam = {s: number; px: number; py: number; dx: number; dy: number; yaw: number; roll: number; ap: number};
const PH = {x: 889, y: 250}; // Việt chọn cận 2,1×: tâm zoom trên mặt, đỉnh tóc không bị cắt
const PC = {x: 885, y: 470}; // punch-in quanh cằm–ngực: mặt vẫn lớn lên, vòng chữ CUT không bị đẩy ra mép dưới
const PULL0 = 10;
/** hook: CHỈ MỘT cú zoom out — vọt nhanh (τ 4 frame) rồi chậm dần tới hết hook */
const pullT = (f: number) => {
	const u = f - PULL0;
	if (u <= 0) return 0;
	const ue = u - 1.0 * (1 - Math.exp(-u / 1.0));
	const LEN = HOOK - PULL0;
	const fast = (1 - Math.exp(-ue / 4)) / (1 - Math.exp(-LEN / 4));
	const slow = 1 - (1 - Math.min(1, ue / LEN)) ** 2;
	return Math.min(1, 0.9 * fast + 0.1 * slow);
};
const hit = (f: number, at: number) => (f >= at ? Math.exp(-(f - at) / 2.6) * Math.sin((f - at) * 2.3) : 0);
const camAt = (f: number): Cam => {
	if (f < HOOK) {
		const t = pullT(f);
		const sClose = mix(2.1, 2.14, P(f, 0, PULL0, IN_OUT));
		const s = Math.exp(mix(Math.log(sClose), Math.log(1.04), t));
		const sh = 6 * hit(f, Math.round(T.bon)) + 5 * hit(f, Math.round(T.cach));
		// cận: aperture mở (nền nhoè sâu) → lùi ra khép lại (nền rõ dần) → vòm chữ vào: mở nhẹ lại
		const ap = mix(16, 3, t) + 2.4 * P(f, T.ma - 4, T.editor, IN_OUT); // cận: bokeh sâu → lùi ra rack nét dần (aperture đổi rõ)
		const yaw = mix(-11, 5, t) + 1.2 * flo(f, 3.3);
		return {s, px: PH.x, py: PH.y, dx: sh, dy: -sh * 0.6, yaw, roll: mix(1.4, 0, t), ap};
	}
	// CTA (Việt): PUNCH-IN NHANH rồi EASE CHẬM tới hết; aperture mở dần → tách Việt khỏi nền
	const u = Math.max(0, f - HOOK);
	const fast = 1 - Math.exp(-u / 3);
	const slow = 1 - (1 - Math.min(1, u / (HH_FRAMES - 1 - HOOK))) ** 2;
	const sh = 4 * hit(f, Math.ceil(C.cut));
	const m = 0.72 * fast + 0.28 * slow;
	return {s: 1 + 0.1 * fast + 0.06 * slow, px: PC.x, py: PC.y, dx: sh, dy: -sh * 0.5, yaw: mix(9, -5, m) + 1 * flo(f, 3.7), roll: mix(-1.2, 0, fast), ap: mix(3.5, 9.5, m)};
};
const proj = (c: Cam, x: number, y: number): [number, number] => [c.px + (x - c.px) * c.s + c.dx, c.py + (y - c.py) * c.s + c.dy];
/** nhoè camera thật: số mẫu theo độ dời góc khung giữa f−1 và f; mẫu KHÔNG vượt qua vết cắt (f80) */
const camSamples = (f: number): Cam[] => {
	const lb = f < HOOK ? 0 : HOOK;
	const a = camAt(f);
	const b = camAt(Math.max(lb, f - 1));
	let disp = 0;
	for (const [X, Y] of [
		[0, 0],
		[W, H],
		[W, 0],
		[0, H],
	]) {
		const wx = a.px + (X - a.px - a.dx) / a.s;
		const wy = a.py + (Y - a.py - a.dy) / a.s;
		const [qx, qy] = proj(b, wx, wy);
		disp = Math.max(disp, Math.hypot(qx - X, qy - Y));
	}
	disp = Math.max(disp, Math.abs(a.yaw - b.yaw) * 6);
	const n = disp < 3 ? 1 : Math.min(24, Math.ceil(disp / 2.4));
	return Array.from({length: n}, (_, k) => camAt(Math.max(lb, f - (k / Math.max(1, n)) * 0.55)));
};
const camStyle = (c: Cam): React.CSSProperties => ({
	position: 'absolute',
	left: 0,
	top: 0,
	width: W,
	height: H,
	transformOrigin: '0 0',
	transform: `translate(${(c.px * (1 - c.s) + c.dx).toFixed(2)}px, ${(c.py * (1 - c.s) + c.dy).toFixed(2)}px) scale(${c.s.toFixed(4)})`,
});
/** nền: dolly (co giãn ít hơn người: s^0.85) + trượt ngược hướng xoay → có chiều sâu; luôn dư mép (×1.04) */
const bgStyle = (c: Cam): React.CSSProperties => {
	const sb = Math.pow(c.s, 0.85) * 1.045;
	const par = -c.yaw * 3; // parallax rõ hơn (chấm: "không thấy parallax")
	return {
		position: 'absolute',
		left: 0,
		top: 0,
		width: W,
		height: H,
		transformOrigin: '0 0',
		transform: `translate(${(c.px * (1 - sb) + c.dx + par).toFixed(2)}px, ${(c.py * (1 - sb) + c.dy).toFixed(2)}px) scale(${sb.toFixed(4)})`,
	};
};

/* ── 4 cánh tay (chỉ hook) ── mọc đúng "bốn cách" → đung đưa → ĐỒ VẬT tan bụi → TAY RỤT VÀO sau lưng */
const ARM_DELAY = [0, 2, 1, 3];
const DS = 61;
const DIS_LEN = 10;
const RT0 = 64;
const RT1 = 78;
const ARM_ORDER = [0, 1, 2, 3]; // thứ tự vẽ (sau = nằm trên). Việt 11/11: tay cầm KÉO nằm trên tay cầm BÀN PHÍM
const armAnim = (i: number, a: Arm) => {
	const start = PULL0 + 1 + ARM_DELAY[i];
	const d = dauAt(start + 6);
	const body = [d.hx, d.top + 330];
	const v = [a.center[0] - a.pivot[0], a.center[1] - a.pivot[1]];
	const toBody = [body[0] - a.pivot[0], body[1] - a.pivot[1]];
	let delta = ((Math.atan2(toBody[1], toBody[0]) - Math.atan2(v[1], v[0])) * 180) / Math.PI;
	while (delta > 180) delta -= 360;
	while (delta < -180) delta += 360;
	delta = Math.max(-55, Math.min(55, delta));
	if (a.delta !== undefined) delta = a.delta;
	const len = Math.hypot(toBody[0], toBody[1]) || 1;
	const pullX = (toBody[0] / len) * 130;
	const pullY = (toBody[1] / len) * 130;
	const e = (ff: number) => POP_OVER_8(c01((ff - start) / 8));
	// v3 (chấm: rụt tay để lại bóng ma mờ): KHÔNG mờ dần — cả cánh tay TRƯỢT hẳn vào giữa thân (sau matte người), tăng tốc, có nhoè
	const rt = (ff: number) => P(ff, RT0 + i * 0.8, RT1, (t) => t * t * (3 - 2 * t) * (0.4 + 0.6 * t));
	const TGT = [889, 960];
	const RX = TGT[0] - a.center[0];
	const RY = TGT[1] - a.center[1];
	const sway = (ff: number) => 3.4 * flo(ff, 2.1 + i * 0.37, i * 0.21) + 1.4 * flo(ff, 0.9 + i * 0.19, 0.5) + 0.5 * flo(ff, 0.31 + i * 0.05, i * 0.3); // tay 'sống': lắc lệch pha + rung nhẹ cầm đồ
	const swayIn = (ff: number) => c01((ff - start - 8) / 10) * (1 - rt(ff));
	const rot = (ff: number) => delta * (1 - e(ff)) + sway(ff) * swayIn(ff) + delta * 0.25 * rt(ff);
	const tx = (ff: number) => pullX * (1 - e(ff)) + RX * rt(ff) + 4 * flo(ff, 1.9 + i * 0.29, 0.25 + i * 0.3) * swayIn(ff);
	const ty = (ff: number) => pullY * (1 - e(ff)) + RY * rt(ff) + 5 * flo(ff, 1.5 + i * 0.23, i * 0.4) * swayIn(ff);
	const sc = (ff: number) => mix(0.82 + 0.18 * e(ff), 0.86, rt(ff));
	return {start, rot, sc, tx, ty, rt};
};
const disOf = (f: number, i: number) => P(f, DS + i * 1.5, DS + i * 1.5 + DIS_LEN, (t) => t);
const tanSrc = (i: number, f: number) => `tay/tan/obj${i + 1}_${String(Math.round(f)).padStart(3, '0')}.png`;
const armTf = (i: number, a: Arm, ff: number) => {
	const {rot, sc, tx, ty} = armAnim(i, a);
	return `translate(${tx(ff).toFixed(1)}px, ${ty(ff).toFixed(1)}px) rotate(${rot(ff).toFixed(2)}deg) scale(${sc(ff).toFixed(4)})`;
};
const armMoving = (i: number, a: Arm, f: number) => {
	const {start, rt} = armAnim(i, a);
	return f < start + 9 || (rt(f) > 0.001 && rt(f) < 0.999);
};
const armVisible = (i: number, a: Arm, f: number) => {
	const {start, rt} = armAnim(i, a);
	return f >= start - 1 && f < HOOK && rt(f) < 0.995;
};
const armOpacity = (i: number, a: Arm, f: number) => {
	const {start} = armAnim(i, a);
	return c01((f - start + 1) / 2);
};

const ArmImg: React.FC<{f: number; i: number; a: Arm; src: string; filter?: string; off?: [number, number]; mb?: boolean}> = ({f, i, a, src, filter, off = [0, 0], mb = true}) => {
	const N = mb && armMoving(i, a, f) ? 16 : 1;
	const origin = `${(a.pivot[0] - a.x).toFixed(1)}px ${(a.pivot[1] - a.y).toFixed(1)}px`;
	const imgs = Array.from({length: N}).map((_, k) => (
		<Img
			key={k}
			src={staticFile(DIR + src)}
			style={{position: 'absolute', left: a.x + off[0], top: a.y + off[1], width: a.w, height: a.h, transformOrigin: origin, transform: armTf(i, a, f - (k / N) * (armAnim(i, a).rt(f) > 0.001 ? 0.45 : 0.9)), opacity: N > 1 ? 1 / N : 1, mixBlendMode: N > 1 ? 'plus-lighter' : undefined, filter}}
		/>
	));
	return N > 1 ? <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, isolation: 'isolate'}}>{imgs}</div> : <>{imgs}</>;
};
/** bóng tay đổ lên tường (nắng từ cửa sổ bên trái → bóng lệch phải-xuống), nhoè theo nền */
const ArmShadows: React.FC<{f: number}> = ({f}) => (
	<>
		{ARM_ORDER.map((i) => {
			const a = ARMS[i];
			if (!a || !armVisible(i, a, f)) return null;
			const dis = disOf(f, i);
			return (
				<div key={i} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, opacity: 0.3 * armOpacity(i, a, f)}}>
					<ArmImg f={f} i={i} a={a} src={a.hand} filter="brightness(0) blur(13px)" off={[22, 24]} mb={false} />
					{dis < 1 && (
						<div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, opacity: 1 - dis}}>
							<ArmImg f={f} i={i} a={a} src={a.obj} filter="brightness(0) blur(13px)" off={[22, 24]} mb={false} />
						</div>
					)}
				</div>
			);
		})}
	</>
);
const Arms: React.FC<{f: number; shade?: string}> = ({f, shade}) => (
	<>
		{ARM_ORDER.map((i) => {
			const a = ARMS[i];
			if (!a || !armVisible(i, a, f)) return null;
			const dis = disOf(f, i);
			return (
				<React.Fragment key={i}>
					<div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, opacity: armOpacity(i, a, f)}}>
						<ArmImg f={f} i={i} a={a} src={a.hand} filter="brightness(0.93) saturate(0.95)" />
						{dis < 1 && <ArmImg f={f} i={i} a={a} src={dis > 0 ? tanSrc(i, f) : a.obj} />}
					</div>
					{shade && <ArmShadeOne f={f} i={i} person={shade} />}
				</React.Fragment>
			);
		})}
	</>
);
/** ĐỔ BÓNG LÊN TAY (Việt 11/11: "tay ở sau thân nên tối hơn thân", soi ảnh ref) — chỉ vẽ TRÊN da cánh tay
 *  (mask = ảnh tay TRỪ ảnh đồ vật đang cầm → không làm bẩn chuột / tai nghe / bàn phím / kéo), vẽ NGAY SAU cánh tay đó
 *  (tay vẽ sau sẽ đè lên → bóng của tay dưới không lem lên tay trên):
 *  (a) tối dần về gốc tay (chỗ chui ra từ sau lưng) + cả cánh tay hơi tối hơn thân,
 *  (b) bóng thân đổ lên tay: lớp sát mép (gọn, đậm) + lớp rộng (mềm), lệch phải-xuống theo nắng cửa sổ bên trái,
 *  (c) tay nằm TRÊN đổ bóng xuống tay nằm DƯỚI. */
const OVER: Record<number, number> = {0: 1, 2: 3}; // tay dưới → tay nằm trên nó (chuột ← tai nghe, bàn phím ← kéo)
const ArmShadeOne: React.FC<{f: number; i: number; person: string}> = ({f, i, person}) => {
	const a = ARMS[i];
	const {rot, sc, tx, ty} = armAnim(i, a);
	const k = armMoving(i, a, f) ? 0.45 : 1;
	const url = `url(${staticFile(DIR + a.hand)})`;
	const dis = disOf(f, i);
	const objUrl = dis < 1 ? `url(${staticFile(DIR + (dis > 0 ? tanSrc(i, f) : a.obj))})` : null;
	const mask = (objUrl ? {maskImage: `${url}, ${objUrl}`, maskSize: '100% 100%, 100% 100%', maskRepeat: 'no-repeat, no-repeat', maskComposite: 'subtract'} : {maskImage: url, maskSize: '100% 100%', maskRepeat: 'no-repeat'}) as React.CSSProperties;
	const lx = a.pivot[0] - a.x;
	const ly = a.pivot[1] - a.y;
	const len = Math.hypot(a.center[0] - a.pivot[0], a.center[1] - a.pivot[1]);
	const j = OVER[i];
	const b = j === undefined ? undefined : ARMS[j];
	const full: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: W, height: H};
	return (
		<div style={{position: 'absolute', left: a.x, top: a.y, width: a.w, height: a.h, transformOrigin: `${lx}px ${ly}px`, transform: armTf(i, a, f), ...mask, opacity: armOpacity(i, a, f), overflow: 'hidden'}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: a.w, height: a.h, background: `radial-gradient(circle at ${lx.toFixed(0)}px ${ly.toFixed(0)}px, rgba(8,6,10,.5) 0px, rgba(8,6,10,.34) ${(len * 0.5).toFixed(0)}px, rgba(8,6,10,.15) ${(len * 1.05).toFixed(0)}px, rgba(8,6,10,.08) ${(len * 1.7).toFixed(0)}px)`}} />
			<div style={{position: 'absolute', left: -a.x, top: -a.y, width: W, height: H, transformOrigin: `${a.pivot[0]}px ${a.pivot[1]}px`, transform: `scale(${(1 / sc(f)).toFixed(5)}) rotate(${(-rot(f)).toFixed(2)}deg) translate(${(-tx(f)).toFixed(1)}px, ${(-ty(f)).toFixed(1)}px)`, opacity: k}}>
				<Img src={staticFile(DIR + person)} style={{...full, left: 12, top: 7, filter: 'brightness(0) blur(8px)', opacity: 0.45}} />
				<Img src={staticFile(DIR + person)} style={{...full, left: 26, top: 14, filter: 'brightness(0) blur(34px)', opacity: 0.5}} />
				{b && j !== undefined && armVisible(j, b, f) && (
					<div style={{...full, opacity: 0.5}}>
						<ArmImg f={f} i={j} a={b} src={b.hand} filter="brightness(0) blur(12px)" off={[10, 18]} mb={false} />
					</div>
				)}
			</div>
		</div>
	);
};
/** bụi CHỈ từ đồ vật (v3 theo chấm: dày ~3×, mang màu pixel của vật, tan từ mép vào, bay CÓ HƯỚNG ra ngoài–lên + xoáy, nhỏ dần) */
const Particles: React.FC<{f: number}> = ({f}) => {
	if (f < DS || f >= HOOK) return null;
	const dots: React.ReactNode[] = [];
	const fgDots: React.ReactNode[] = [];
	ARMS.forEach((a, i) => {
		const {rot, ty, tx, sc} = armAnim(i, a);
		const [px, py] = a.pivot;
		// hướng gió riêng mỗi vật: ra xa thân + lên
		const ox = a.center[0] - 889;
		const oy = a.center[1] - 700;
		const ol = Math.hypot(ox, oy) || 1;
		const wx = (ox / ol) * 0.8 + 0.15;
		const wy = (oy / ol) * 0.35 - 0.75;
		(a.particles ?? []).forEach((pt, k) => {
			const [x0, y0, r, g, b, Dp] = pt;
			const t0 = DS + i * 1.5 + ((Dp + 0.15) / 1.3) * DIS_LEN + 0.2;
			const t = f - t0;
			const LIFE = 14 + ((k * 7) % 8); // v13 (lỗi 8): bụi sống lâu hơn (0,6–0,9 s), toả rộng thành đám như ref
			if (t < 0 || t > LIFE) return;
			const th = (rot(t0) * Math.PI) / 180;
			const s0 = sc(t0);
			const vx = (x0 - px) * s0;
			const vy = (y0 - py) * s0;
			const x = px + tx(t0) + vx * Math.cos(th) - vy * Math.sin(th);
			const y = py + ty(t0) + vx * Math.sin(th) + vy * Math.cos(th);
			const ang = (((k * 2654435761) % 1000) / 1000) * Math.PI * 2;
			const sp = 5 + (((k * 40503) % 100) / 100) * 9;
			const go = t * (0.35 + 0.8 * c01(t / 6)); // tăng tốc như gió cuốn
			const turb = 0.9 * Math.sin(x0 * 0.021 + t * 0.45) + 0.6 * Math.cos(y0 * 0.017 - t * 0.38);
			const dx = (wx * 0.8 + 0.75 * Math.cos(ang) + 0.45 * Math.cos(turb * 2)) * sp * go * 0.8;
			const dy = (wy * 0.8 + 0.75 * Math.sin(ang) + 0.45 * Math.sin(turb * 2)) * sp * go * 0.8;
			const hi = k % 5 === 0; // 1/5 hạt bắt nắng
			const m = hi ? 1.7 : 1;
			const col = `rgb(${Math.min(255, Math.round(r * m + (hi ? 30 : 0)))},${Math.min(255, Math.round(g * m + (hi ? 22 : 0)))},${Math.min(255, Math.round(b * m + (hi ? 10 : 0)))})`;
			// chấm v7: chiều sâu — 1/24 hạt là hạt TIỀN CẢNH to, nhoè (bokeh), bay nhanh hơn, mờ hơn
			const fg = k % 14 === 0;
			const s = (fg ? 3.6 + ((k * 13) % 5) * 1.1 : 1.0 + ((k * 97) % 4) * 0.6) * (1 - 0.5 * (t / LIFE));
			const o = c01((t + 0.6) / 1.2) * (1 - (t / LIFE) ** 1.5) * (fg ? 0.55 : 0.95);
			const kf = fg ? 1.7 : 1;
			(fg ? fgDots : dots).push(<circle key={i + '-' + k} cx={(x + dx * kf).toFixed(1)} cy={(y + dy * kf).toFixed(1)} r={s.toFixed(2)} fill={col} opacity={o.toFixed(3)} />);
		});
	});
	return (
		<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
			<defs>
				<filter id="hh-bokeh" x="-50%" y="-50%" width="200%" height="200%">
					<feGaussianBlur stdDeviation={1.8} />
				</filter>
				<filter id="hh-bokeh-big" x="-50%" y="-50%" width="200%" height="200%">
					<feGaussianBlur stdDeviation={4.5} />
				</filter>
			</defs>
			{dots}
			<g filter="url(#hh-bokeh)">{fgDots}</g>
		</svg>
	);
};

/* ── thế giới (footage) theo 1 mẫu camera: nền sạch (nhoè theo aperture, parallax) + tay + người ── */
const personSrc = (f: number) => (f < HOOK ? `nguoi/h${pad4(f)}.png` : `nguoi/c${pad4(f - HOOK)}.png`);
const World: React.FC<{f: number; c: Cam}> = ({f, c}) => {
	const hook = f < HOOK;
	const raw = hook ? `hook/h${pad4(f)}.png` : `cta/c${pad4(f - HOOK)}.png`;
	const hasP = hook ? HAS.nguoi : HAS.nguoiCta;
	const split = HAS.bg && hasP;
	const bg = hook ? `bg/h${pad4(f)}.jpg` : `bg/c${pad4(f - HOOK)}.jpg`;
	const anyArm = hook && ARMS.some((a, i) => armVisible(i, a, f));
	const sb = Math.pow(c.s, 0.85) * 1.045;
	return (
		<>
			{split ? (
				<div style={bgStyle(c)}>
					<Img src={staticFile(DIR + bg)} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, filter: `blur(${(c.ap / sb).toFixed(2)}px)`}} />
				</div>
			) : (
				<div style={camStyle(c)}>
					<Img src={staticFile(DIR + raw)} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />
				</div>
			)}
			<div style={camStyle(c)}>
				{anyArm && (
					<>
						<ArmShadows f={f} />
						<Arms f={f} shade={hasP ? personSrc(f) : undefined} />
					</>
				)}
				{(split || (anyArm && hasP)) && <Img src={staticFile(DIR + personSrc(f))} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />}
			</div>
		</>
	);
};

/* ══ CHỮ (Việt chốt 11/11 tối): Futura REGULAR trắng + Futura BOLD vàng, VIẾT THƯỜNG toàn bộ; viền gaussian blur nhẹ;
 *    glow: chữ VÀNG phát sáng mạnh hơn chữ trắng (trắng chỉ quầng mỏng để nổi trên nền) ══ */
const SoftCtx = React.createContext(4);
const GLOW: Record<'w' | 'y', {e: number; sh: string}> = {
	w: {e: 1.0, sh: '0 0 6px rgba(255,248,232,.42), 0 0 20px rgba(255,244,222,.2), 0 3px 12px rgba(0,0,0,.36)'},
	y: {e: 1.0, sh: '0 0 3px rgba(255,238,160,.9), 0 0 13px rgba(244,199,15,.85), 0 0 38px rgba(244,199,15,.55), 0 0 85px rgba(244,172,15,.3), 0 3px 12px rgba(0,0,0,.24)'},
};
const useSoft = (col: 'w' | 'y', extraBlur = 0): React.CSSProperties => {
	const g = GLOW[col];
	return {color: col === 'y' ? PAL.acc : '#fff', textShadow: col === 'y' ? PAL.glowY : g.sh, filter: `blur(${Math.min(14, g.e + extraBlur).toFixed(2)}px)`};
};

/* ── cảnh 3D quanh đầu: gốc toạ độ = tâm đầu (bám theo đầu), x phải, y xuống, z về phía camera ── */
const PERSP = 1100;
const ZCUT = -12; // z sau xoay < ZCUT → chữ ở SAU người (bị người che)
type Pass = 'back' | 'front';
const Ctx3 = React.createContext<{yaw: number; pass: Pass; k: number}>({yaw: 0, pass: 'front', k: 1});
const zAfterYaw = (x: number, z: number, yaw: number) => -x * Math.sin(yaw * RAD) + z * Math.cos(yaw * RAD);

/** 1 vật chữ trong không gian 3D. Độ nhoè = nhoè viền + DOF theo |z| (tiêu cự ở mặt phẳng đầu) + nhoè vào/ra */
const T3: React.FC<{p: [number, number, number]; ry?: number; rx?: number; rz?: number; sc?: number; op: number; size: number; weight: number; col: 'w' | 'y'; align?: 'c' | 'l' | 'r' | 'b'; blur?: number; forcePass?: Pass; children: React.ReactNode}> = ({p, ry = 0, rx = 0, rz = 0, sc = 1, op, size, weight, col, align = 'c', blur = 0, forcePass, children}) => {
	const {yaw, pass, k} = React.useContext(Ctx3);
	const [x, y, z] = [p[0] * k, p[1] * k, p[2] * k];
	const zp = zAfterYaw(x, z, yaw);
	const myPass: Pass = forcePass ?? (zp < ZCUT ? 'back' : 'front');
	const dof = Math.min(10, Math.abs(zp) * 0.011);
	const st = useSoft(col, blur + dof);
	if (myPass !== pass || op <= 0.002) return null;
	const al = align === 'c' ? 'translate(-50%, -50%)' : align === 'l' ? 'translate(0, -50%)' : align === 'r' ? 'translate(-100%, -50%)' : 'translate(-50%, -88%)';
	return (
		<div style={{position: 'absolute', left: 0, top: 0, transformStyle: 'preserve-3d', transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${(sc * k).toFixed(4)})`}}>
			<div style={{position: 'absolute', left: 0, top: 0, transform: al, fontFamily: FUT, fontWeight: weight, fontSize: size, lineHeight: 1, whiteSpace: 'pre', ...st, opacity: c01(op)}}>{children}</div>
		</div>
	);
};
/* ── CHỮ TRÊN CUNG TRÒN trong 1 mặt phẳng 3D (ref 069: mỗi câu là 1 DÒNG LIỀN uốn quanh đầu / ôm ngực, không rải từng từ) ──
 * side 'top' = vòng hào quang trên đầu (chữ nằm ngoài cung) · 'bot' = cung cười ôm ngực (chữ nằm trong cung)
 * o = điểm đỉnh/đáy cung (toạ độ quanh tâm đầu, px khi đầu rộng 287); rx > 0: 2 đầu vòng hào quang chồm về camera,
 * 2 đầu cung ngực lùi ra sau (ôm thân). Vị trí đích của từng từ cố định từ frame 0 (căn giữa theo cả câu).
 * v13 (Việt: "animation chữ 3D, bay vòng ra sau chủ thể, từ dưới camera lên, từ xa vào gần") — MỖI TỪ là 1 vật 3D riêng:
 *   ent 'orbit' = từ nấp SAU đầu/thân (bị người + tay che thật) rồi QUAY VÒNG quanh trục dọc của người ra đúng chỗ (từ ở giữa: trồi lên từ sau đầu, xa → gần)
 *   ent 'rise'  = bay từ DƯỚI CAMERA lên: sát ống kính (to, nhoè, nằm ngả) → lùi vào đúng chỗ, dựng thẳng dậy
 *   ent 'spin'  = từ gần camera lao vào + xoay quanh trục dọc của chính nó (biển hiệu quay)
 *   out = đi ngược lại đúng đường đã vào (vòng ra sau người / rơi xuống dưới camera). */
type RW = {t: string; y?: boolean; at: number};
type Ent = 'orbit' | 'rise' | 'spin';
const ENT_LEN: Record<Ent, number> = {orbit: 10, rise: 9, spin: 9};
const ringFont = (w: RW, size: number) => `${w.y ? 700 : 400} ${size}px "SFU Futura"`;
/** xoay 1 điểm theo đúng thứ tự CSS: rotateZ → rotateX → rotateY */
const rotP = (p: [number, number, number], rz: number, rx: number, ry: number): [number, number, number] => {
	let [x, y, z] = p;
	let c = Math.cos(rz * RAD);
	let s = Math.sin(rz * RAD);
	[x, y] = [x * c - y * s, x * s + y * c];
	c = Math.cos(rx * RAD);
	s = Math.sin(rx * RAD);
	[y, z] = [y * c - z * s, y * s + z * c];
	c = Math.cos(ry * RAD);
	s = Math.sin(ry * RAD);
	[x, z] = [x * c + z * s, -x * s + z * c];
	return [x, y, z];
};
const Ring3: React.FC<{id: string; f: number; o: [number, number, number]; R: number; side: 'top' | 'bot'; size: number; words: RW[]; ent: Ent; rx?: number; ry?: number; rz?: number; shift?: number; out?: number; sweep?: number; arrow?: number}> = ({id, f, o, R, side, size, words, ent, rx = 0, ry = 0, rz = 0, shift = 0, out, sweep, arrow}) => {
	const {yaw, pass, k} = React.useContext(Ctx3);
	const first = words[0].at;
	if (f < Math.min(first, sweep ?? first) - 0.5) return null;
	if (out !== undefined && f >= out + 8 + words.length * 0.5) return null;
	const widths = words.map((w) => measure(w.t, ringFont(w, size)));
	const gap = size * 0.3;
	const total = widths.reduce((s, v) => s + v, 0) + gap * (words.length - 1);
	const sg = side === 'top' ? 1 : -1;
	const A = Math.min(Math.PI * 0.95, (total / 2 + Math.abs(shift) + size * 2) / R);
	const arcPt = (r: number, a: number): [number, number] => [r * Math.sin(a), sg * (R - r * Math.cos(a))];
	const arcD = (r: number) => {
		const [x0, y0] = arcPt(r, -A);
		const [x1, y1] = arcPt(r, A);
		return `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${2 * A > Math.PI ? 1 : 0} ${sg > 0 ? 1 : 0} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
	};
	const L = 2 * A * R;
	let s0 = L / 2 - total / 2 + shift;
	const offs = widths.map((wd) => {
		const v = s0;
		s0 += wd + gap;
		return v;
	});
	const base: [number, number, number] = [o[0] * k, o[1] * k, o[2] * k];
	const d = arcD(R);
	/** đường bay của 1 vật có tâm đích nằm ở cung-độ a: trả về transform + lượt vẽ (trước / sau người) + độ nhoè */
	const fly = (a: number, u: number) => {
		const [mx, my] = arcPt(R + sg * size * 0.3, a);
		const rp = rotP([mx * k, my * k, 0], rz, rx, ry);
		const fin = [base[0] + rp[0], base[1] + rp[1], base[2] + rp[2]];
		let orb = 0;
		let dy = 0;
		let dz = 0;
		let tilt = 0;
		let spin = 0;
		if (ent === 'orbit') {
			const xn = c01(Math.abs(fin[0]) / (300 * k)); // từ ở 2 bên: quay vòng quanh người; từ ở giữa: trồi lên từ sau đầu
			orb = (fin[0] < 0 ? -1 : 1) * 96 * u * xn;
			dy = 170 * u * (1 - xn);
			dz = -380 * u * (1 - xn);
		} else if (ent === 'rise') {
			dy = 340 * u;
			dz = 430 * u;
			tilt = -58 * u;
		} else {
			spin = 105 * u;
			dz = 240 * u;
		}
		const px = fin[0];
		const pz = fin[2] + dz * k;
		const X = px * Math.cos(orb * RAD) + pz * Math.sin(orb * RAD);
		const Z = -px * Math.sin(orb * RAD) + pz * Math.cos(orb * RAD);
		const zp = zAfterYaw(X, Z, yaw);
		const myPass: Pass = ent === 'orbit' && u > 0.1 && zp < -40 ? 'back' : 'front';
		const tf = `rotateY(${orb.toFixed(2)}deg) translate3d(${base[0].toFixed(1)}px, ${(base[1] + dy * k).toFixed(1)}px, ${(base[2] + dz * k).toFixed(1)}px) rotateY(${(ry + spin).toFixed(2)}deg) rotateX(${(rx + tilt).toFixed(2)}deg) rotateZ(${rz}deg) scale(${k.toFixed(4)})`;
		return {tf, myPass, blur: Math.min(9, Math.abs(zp) * 0.011) + u * 5};
	};
	const plane = (key: string, tf: string, child: React.ReactNode, defs?: React.ReactNode) => (
		<div key={key} style={{position: 'absolute', left: 0, top: 0, transformStyle: 'preserve-3d', transform: tf}}>
			<svg width={2} height={2} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
				{defs}
				{child}
			</svg>
		</div>
	);
	const els: React.ReactNode[] = [];
	// vệt sáng chạy dọc cung ngay trước từ đầu tiên (Việt giữ "vệt sáng quét theo vòm")
	const sa = sweep === undefined ? 0 : P(f, sweep, sweep + 2) * (1 - P(f, sweep + 7, sweep + 11));
	if (sa > 0.001 && pass === 'front') {
		const sw = P(f, sweep ?? 0, (sweep ?? 0) + 8, (u) => u);
		els.push(
			plane(
				'sweep',
				fly(0, 0).tf,
				<g opacity={sa} style={{filter: 'blur(4px)'}}>
					<path d={arcD(R + sg * size * 0.35)} fill="none" stroke="rgba(255,255,255,.95)" strokeWidth={size * 0.22} strokeLinecap="round" pathLength={1} strokeDasharray="0.4 3" strokeDashoffset={(0.4 - 1.4 * sw).toFixed(3)} />
					<path d={arcD(R + sg * size * 0.95)} fill="none" stroke={PAL.arc} strokeWidth={size * 0.15} strokeLinecap="round" pathLength={1} strokeDasharray="0.35 3" strokeDashoffset={(0.35 - 1.35 * sw).toFixed(3)} />
				</g>,
			),
		);
	}
	const awayOf = (at: number, i: number) => {
		const e = P(f, at, at + ENT_LEN[ent]);
		const ex = out === undefined ? 0 : P(f, out + i * 0.5, out + 7 + i * 0.5, EXIT);
		return {u: Math.min(1, 1 - e + ex), ex};
	};
	words.forEach((w, i) => {
		if (f < w.at) return;
		const {u, ex} = awayOf(w.at, i);
		const fl = fly((offs[i] + widths[i] / 2 - L / 2) / R, u);
		if (fl.myPass !== pass) return;
		const op = c01((f - w.at) / 2.5) * (1 - P(ex, 0.45, 1, (t) => t));
		if (op <= 0.002) return;
		const pid = `${id}-${i}`;
		els.push(
			plane(
				'w' + i,
				fl.tf,
				<RingWord pid={pid} f={f} w={w} size={size} off={offs[i]} wd={widths[i]} blur={fl.blur} op={op} />,
				<defs>
					<path id={pid} d={d} />
				</defs>,
			),
		);
	});
	if (arrow !== undefined && f >= arrow) {
		const i = words.length - 1;
		const {u, ex} = awayOf(arrow, i);
		const a = (offs[i] + widths[i] + size * 0.42 - L / 2) / R;
		const fl = fly(a, u);
		if (fl.myPass === pass) {
			const [ax, ay] = arcPt(R + sg * size * 0.36, a);
			const bob = f > arrow + 9 ? 9 * Math.abs(Math.sin(((f - arrow - 9) / 24) * Math.PI * 1.6)) : 0;
			els.push(plane('arrow', fl.tf, <ArrowG x={ax} y={ay} th={sg * a} bob={bob} op={c01((f - arrow) / 2.5) * (1 - P(ex, 0.45, 1, (t) => t))} blur={fl.blur} sz={size} />));
		}
	}
	return <>{els}</>;
};
const RingWord: React.FC<{pid: string; f: number; w: RW; size: number; off: number; wd: number; blur: number; op: number}> = ({pid, f, w, size, off, wd, blur, op}) => {
	const pop = w.y ? mix(1.15, 1, POP_OVER_8(c01((f - w.at) / 8))) : 1;
	const st = useSoft(w.y ? 'y' : 'w', blur);
	return (
		<text fontFamily={FUT} fontWeight={w.y ? 700 : 400} fontSize={size * pop} fill={st.color as string} style={{textShadow: st.textShadow, filter: st.filter, opacity: op}}>
			<textPath href={`#${pid}`} startOffset={(off - (wd * (pop - 1)) / 2).toFixed(1)}>
				{w.t}
			</textPath>
		</text>
	);
};
/** mũi tên ↓ vàng nằm trên cung, sau từ cuối (Futura không có glyph mũi tên) */
const ArrowG: React.FC<{x: number; y: number; th: number; bob: number; op: number; blur: number; sz: number}> = ({x, y, th, bob, op, blur, sz}) => {
	const st = useSoft('y', blur);
	return (
		<g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((th * 180) / Math.PI).toFixed(2)}) translate(0 ${bob.toFixed(1)}) scale(${(sz / 90).toFixed(3)})`} opacity={op} style={{filter: `${st.filter} drop-shadow(0 0 4px rgba(255,238,160,.9)) drop-shadow(0 0 14px rgba(244,199,15,.75)) drop-shadow(0 0 36px rgba(244,199,15,.4))`}}>
			<path d="M0 -36 L0 32 M-24 10 L0 34 L24 10" fill="none" stroke={PAL.acc} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
		</g>
	);
};

/* ── BỐ CỤC CHỮ v12 (Việt 11/11 tối: "layout text chưa ưng") — soi lại ref 069: mỗi cụm câu là 1 DÒNG LIỀN uốn cung quanh người:
 *    (1) cận: 1 cụm nhỏ cạnh miệng ("Nobody") → (2) VÒNG HÀO QUANG trên đầu ("for the camera you use", từ khoá vàng nằm trong dòng)
 *    → (3) CUNG ÔM NGỰC ("but for what you have to") → (4) 1 cụm chốt vàng to, nghiêng 3D ("SAY"). Chữ giữ nguyên tới vết cắt. */
const HookText: React.FC<{f: number}> = ({f}) => {
	const d = P(f, T.day, T.day + 8);
	const dx = P(f, PULL0 + 2, PULL0 + 6, EXIT);
	// "đây là": nấp sau đầu rồi quay vòng quanh đầu ra bên trái miệng (T3 tự chuyển lượt sau/trước người theo z)
	const th = -96 * (1 - d) * RAD;
	const [qx, qz] = [-215, 20];
	return (
		<>
			{f >= T.day && dx < 1 && (
				<T3 p={[qx * Math.cos(th) + qz * Math.sin(th), 108, -qx * Math.sin(th) + qz * Math.cos(th) - 200 * dx]} ry={16 - 96 * (1 - d)} op={c01((f - T.day) / 2.5) * (1 - dx)} size={56} weight={400} col="w" align="r" blur={(1 - d) * 5 + dx * 8}>
					đây là
				</T3>
			)}
			<Ring3
				id="h-halo"
				ent="orbit"
				f={f}
				o={[0, -178, -30]}
				R={700}
				side="top"
				size={102}
				rx={18}
				rz={6}
				sweep={PULL0 + 2}
				words={[
					{t: 'bốn', y: true, at: T.bon},
					{t: 'cách', y: true, at: T.cach},
					{t: 'để', at: T.de},
					{t: 'cắt', at: T.cat},
					{t: 'video', at: T.video},
				]}
			/>
			<Ring3
				id="h-smile"
				ent="rise"
				f={f}
				o={[0, 345, 60]}
				R={950}
				side="bot"
				size={100}
				rx={24}
				words={[
					{t: 'mà', at: T.ma},
					{t: 'mọi', at: T.moi},
					{t: 'editor', at: T.editor},
					{t: 'nên', at: T.nen},
				]}
			/>
			<Ring3
				id="h-punch"
				ent="orbit"
				f={f}
				o={[10, 548, 120]}
				R={1500}
				side="bot"
				size={138}
				rx={18}
				ry={-16}
				rz={-6}
				words={[
					{t: 'thành', y: true, at: T.thanh},
					{t: 'thạo', y: true, at: T.thao},
				]}
			/>
		</>
	);
};

/* ── CTA: cùng ngữ pháp (hào quang trên đầu → cung ngực), 3 nhịp theo cụm lời; “cut” + "ở bên dưới ↓" giữ tới hết ── */
const CtaText: React.FC<{f: number}> = ({f}) => (
	<>
		<Ring3
			id="c1-halo"
			ent="orbit"
			f={f}
			o={[0, -140, -30]}
			R={600}
			side="top"
			size={100}
			rx={18}
			rz={-3}
			sweep={C.nhan - 3}
			out={C.thi}
			words={[
				{t: 'nhận', at: C.nhan},
				{t: 'tài', y: true, at: C.tai},
				{t: 'liệu', y: true, at: C.lieu},
			]}
		/>
		<Ring3
			id="c1-smile"
			ent="rise"
			f={f}
			o={[0, 330, 60]}
			R={900}
			side="bot"
			size={98}
			rx={24}
			out={C.thi}
			words={[
				{t: 'kỹ', at: C.ky},
				{t: 'thuật', at: C.thuat},
				{t: 'này', at: C.nay},
			]}
		/>
		<Ring3 id="c2-halo" ent="orbit" f={f} o={[0, -140, -30]} R={600} side="top" size={100} rx={18} rz={3} out={C.minh - 4} words={[{t: 'comment', at: C.comment + 1.5}]} />
		<Ring3 id="c2-cut" ent="spin" f={f} o={[0, 402, 90]} R={1300} side="bot" size={190} rx={18} words={[{t: '“cut”', y: true, at: C.cut}]} />
		<Ring3
			id="c2-duoi"
			ent="rise"
			f={f}
			o={[0, 560, 80]}
			R={900}
			side="bot"
			size={74}
			rx={20}
			arrow={C.duoi + 2}
			words={[
				{t: 'ở', at: C.o},
				{t: 'bên', at: C.ben},
				{t: 'dưới', at: C.duoi},
			]}
		/>
		<Ring3
			id="c3-halo"
			ent="orbit"
			f={f}
			o={[0, -140, -30]}
			R={640}
			side="top"
			size={92}
			shift={-20}
			rx={18}
			rz={3}
			words={[
				{t: 'mình', at: C.minh + 1}, // vòng cũ ("comment") rời hẳn rồi mới vào — không chồng 2 vòng
				{t: 'gửi', at: C.gui},
				{t: 'ngay', at: C.ngay},
				{t: 'cho', at: C.cho},
				{t: 'bạn', at: C.ban},
			]}
		/>
	</>
);

/** LOÉ VIỀN ĐẦU (Việt: chỉ ở viền, không chạm da; v13: "đang giống stroke → cần glow phát sáng mạnh hơn")
 *  = QUẦNG SÁNG toả ra NGOÀI viền đầu/vai (bloom nhiều tầng: lõi trắng nóng 7 px → vàng 22 px → cam 58 px → cam rộng 120 px),
 *  chỉ vẽ ở ngoài bóng người (mask trừ matte người) nên không dính vào da/tóc; + dải sáng mảnh chạy dọc mép tóc (bake rim/h####.png, chỉ hook).
 *  Hook: loé ngay trước cú lùi (ref 0.75–1.2 s). CTA (lỗi 7): loé lại đúng chữ "cut". */
const rimAmt = (f: number) => {
	const lin = (u: number) => u;
	const GAIN = 0.5; // Việt 12/11 (xem v13): "cú loé hơi quá, giảm xuống 50%"
	if (f < HOOK) return GAIN * P(f, 4, 6.5, lin) * (1 - P(f, 10.5, 15, lin)) * (0.84 + 0.16 * Math.sin(f * 2.3)); // chập chờn như ánh sáng thật
	return GAIN * 0.85 * P(f, C.cut - 0.5, C.cut + 1.5, lin) * (1 - P(f, C.cut + 3, C.cut + 10, lin));
};
const RimFlash: React.FC<{f: number}> = ({f}) => {
	const a = rimAmt(f);
	if (a <= 0.001) return null;
	const h = headAt(f);
	const person = staticFile(DIR + personSrc(f));
	const full: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: W, height: H};
	// chỉ quanh đầu, tắt dần ở vai
	const rad = `radial-gradient(ellipse ${(1.7 * h.hw).toFixed(0)}px ${(1.6 * h.hw).toFixed(0)}px at ${h.x.toFixed(0)}px ${(h.top + 0.4 * h.hw).toFixed(0)}px, #000 50%, transparent 100%)`;
	const bloom = RIM.bloom;
	const s = mix(6, 40, P(f, 4.5, 11.5, (u) => u * u * (3 - 2 * u)));
	const m = `linear-gradient(172deg, transparent ${(s - 16).toFixed(1)}%, #000 ${(s - 4).toFixed(1)}%, #000 ${(s + 4).toFixed(1)}%, transparent ${(s + 15).toFixed(1)}%)`;
	const core = f < 22 && HAS.rim ? `rim/h${pad4(Math.min(21, Math.round(f)))}.png` : null;
	return (
		<>
			<div style={{...full, opacity: Math.min(1, a * 1.1), WebkitMaskImage: rad, maskImage: rad}}>
				<div style={maskOut([person])}>
					<Img src={person} style={{...full, filter: bloom}} />
					<Img src={person} style={{...full, filter: bloom, opacity: 0.7}} />
				</div>
			</div>
			{core && (
				<div style={{...full, opacity: Math.min(1, a * 1.15), filter: RIM.core}}>
					<div style={{...full, WebkitMaskImage: m, maskImage: m}}>
						<Img src={staticFile(DIR + core)} style={full} />
						<Img src={staticFile(DIR + core)} style={full} />
					</div>
				</div>
			)}
		</>
	);
};
/** chấm v9: hạt bụi TIỀN CẢNH thấy được — 16 đốm bokeh lớn (Ø 40–90 px), sáng ấm, mờ, bay ngang qua TRƯỚC thân và chữ (lớp chữ) */
const FgBokeh: React.FC<{f: number}> = ({f}) => {
	if (f < DS || f >= HOOK) return null;
	const dots: React.ReactNode[] = [];
	ARMS.forEach((a, i) => {
		const ps = a.particles ?? [];
		if (!ps.length) return;
		for (let j = 0; j < 4; j++) {
			const pt = ps[(j * 977 + i * 131) % ps.length];
			const t0 = DS + i * 1.5 + 2 + j * 1.7;
			const t = f - t0;
			const LIFE = 9;
			if (t < 0 || t > LIFE) continue;
			const dir = a.center[0] < 889 ? 1 : -1;
			const x = pt[0] + dir * (26 + j * 7) * t * (0.6 + 0.5 * c01(t / 4));
			const y = pt[1] - (5 + j * 3) * t + 14 * Math.sin(t * 0.5 + j);
			const r = 22 + ((j * 7 + i * 5) % 26);
			const hd = headAt(f);
			const dh = Math.hypot(x - hd.x, y - (hd.top + 0.55 * hd.hw)) - r; // không đè lên đầu/tóc (chấm v10: đổi màu tóc)
			const o = c01((t + 0.5) / 1.5) * (1 - (t / LIFE) ** 1.4) * 0.55 * c01((dh - 0.55 * hd.hw) / (0.35 * hd.hw));
			const cr = Math.round(0.45 * pt[2] + 0.55 * 255);
			const cg = Math.round(0.45 * pt[3] + 0.55 * 218);
			const cb = Math.round(0.45 * pt[4] + 0.55 * 160);
			dots.push(<circle key={`b${i}-${j}`} cx={x.toFixed(1)} cy={y.toFixed(1)} r={r} fill={`rgb(${cr},${cg},${cb})`} opacity={o.toFixed(3)} />);
		}
	});
	return (
		<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
			<defs>
				<filter id="hh-fgbokeh" x="-60%" y="-60%" width="220%" height="220%">
					<feGaussianBlur stdDeviation={5} />
				</filter>
			</defs>
			<g filter="url(#hh-fgbokeh)">{dots}</g>
		</svg>
	);
};
/** ref 069 @1.31 s: tay hiện thành BÓNG MÀU PHÁT SÁNG (đỏ ở ref → vàng) rồi mới thành tay thật.
 *  v13 (lỗi 4 + 5): trước đây bóng vàng đục 40 % đứng yên ở dáng cuối → pha màu da ra xanh rêu + thành "bóng ma" khi tay chưa tới.
 *  Giờ bóng BÁM THEO cánh tay đang mọc (cùng transform), vàng sáng ĐẶC + viền phát sáng, chỉ ~3 frame, tắt nhanh (không còn pha bán trong suốt).
 *  Ở lớp chữ (không bị grade), sau người. */
const flashOf = (i: number, a: Arm, f: number) => {
	const {start} = armAnim(i, a);
	return c01((f - start - 1.5) / 1) * (1 - c01((f - start - 4) / 1.5));
};
const ArmFlash: React.FC<{f: number}> = ({f}) => (
	<>
		{ARM_ORDER.map((i) => {
			const a = ARMS[i];
			if (!a || f >= HOOK) return null;
			const o = flashOf(i, a, f);
			if (o <= 0.002) return null;
			const url = `url(${staticFile(DIR + a.file)})`;
			const N = 3;
			return (
				<div key={i} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, opacity: o, filter: PAL.armGlow}}>
					{Array.from({length: N}).map((_, q) => (
						<div
							key={q}
							style={{
								position: 'absolute',
								left: a.x,
								top: a.y,
								width: a.w,
								height: a.h,
								transformOrigin: `${(a.pivot[0] - a.x).toFixed(1)}px ${(a.pivot[1] - a.y).toFixed(1)}px`,
								transform: armTf(i, a, f - (q / N) * 0.5),
								opacity: 0.62,
								background: PAL.armGrad,
								WebkitMaskImage: url,
								WebkitMaskSize: '100% 100%',
								maskImage: url,
								maskSize: '100% 100%',
							}}
						/>
					))}
				</div>
			);
		})}
	</>
);
/** 1 lượt cảnh chữ (back = sau người: bị matte NGƯỜI + matte TAY/VẬT che như ref "yo_use"; front = trước người) theo 1 mẫu camera */
const maskOut = (urls: string[]): React.CSSProperties => {
	// gradient đặc TRỪ (người ∪ tay): mask-composite áp từ lớp dưới lên — 'add' gộp các matte, 'subtract' lấy phần còn lại
	const layers = [`linear-gradient(#000, #000)`, ...urls.map((u) => `url(${u})`)].join(', ');
	const ops = ['subtract', ...urls.slice(1).map(() => 'add'), 'add'].slice(0, urls.length + 1).join(', ');
	return {position: 'absolute', left: 0, top: 0, width: W, height: H, maskImage: layers, maskSize: `${W}px ${H}px`, maskRepeat: 'no-repeat', maskPosition: '0 0', maskComposite: ops} as React.CSSProperties;
};
const TextPass: React.FC<{f: number; c: Cam; pass: Pass}> = ({f, c, pass}) => {
	const h = headAt(f);
	const person = staticFile(DIR + personSrc(f));
	const hasP = f < HOOK ? HAS.nguoi : HAS.nguoiCta;
	const arms = f < HOOK && HAS.armmatte && ARMS.some((a, i) => armVisible(i, a, f)) ? [staticFile(DIR + `armmatte/h${pad4(f)}.png`)] : [];
	const scene = (
		<div style={{position: 'absolute', left: h.x, top: h.y, width: 0, height: 0, perspective: `${PERSP}px`, perspectiveOrigin: '0px 0px'}}>
			<div style={{position: 'absolute', left: 0, top: 0, transformStyle: 'preserve-3d', transform: `rotateZ(${c.roll.toFixed(2)}deg) rotateY(${c.yaw.toFixed(2)}deg)`}}>
				<Ctx3.Provider value={{yaw: c.yaw, pass, k: h.k}}>{f < HOOK ? <HookText f={f} /> : <CtaText f={f} />}</Ctx3.Provider>
			</div>
		</div>
	);
	if (pass === 'front' || !hasP)
		return (
			<div style={camStyle(c)}>
				{scene}
				{pass === 'front' && <FgBokeh f={f} />}
			</div>
		);
	return (
		<div style={camStyle(c)}>
			<div style={maskOut([person, ...arms])}>{scene}</div>
		</div>
	);
};

export const HybridHook: React.FC<HHProps> = ({layer = 'all', nen = 'trong', soft = 4, mau = 'vang', loe = 'am'}) => {
	PAL = mau === 'xanh' ? PAL_XANH : PAL_VANG;
	RIM = loe === 'xanh' ? RIM_XANH : RIM_AM;
	const f = useCurrentFrame();
	const ok = useFontsReady();
	const cams = camSamples(f);
	const c = cams[0];
	const tcams = cams.length > 12 ? cams.filter((_, k) => k % Math.ceil(cams.length / 12) === 0) : cams; // chữ: tối đa 12 mẫu nhoè (nhiều hơn → quầng glow bị vân)
	const hasP = f < HOOK ? HAS.nguoi : HAS.nguoiCta;
	const armsOn = f < HOOK && ARMS.some((a, i) => armVisible(i, a, f));
	usePreload(layer !== 'footage' && layer !== 'armmatte' && hasP ? [staticFile(DIR + personSrc(f)), ...(armsOn && HAS.armmatte ? [staticFile(DIR + `armmatte/h${pad4(f)}.png`)] : [])] : []);
	usePreload(f < HOOK && HAS.nguoi ? ARMS.flatMap((a, i) => [staticFile(DIR + a.hand), staticFile(DIR + a.file), staticFile(DIR + (disOf(f, i) > 0 && disOf(f, i) < 1 ? tanSrc(i, f) : a.obj))]) : []);
	if (layer === 'armmatte') {
		// lượt phụ: bóng trắng của tay + đồ vật (toạ độ thế giới, không camera) → làm matte che chữ ở lượt chính
		return (
			<AbsoluteFill style={{background: 'transparent'}}>
				{armsOn && (
					<div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, filter: 'brightness(0) invert(1)'}}>
						<Arms f={f} />
					</div>
				)}
			</AbsoluteFill>
		);
	}
	const showFoot = layer !== 'text';
	const showText = layer !== 'footage' && ok;
	const bg = layer === 'text' ? (nen === 'den' ? '#000' : 'transparent') : '#000';
	const textAll = (ck: Cam) => (
		<>
			<TextPass f={f} c={ck} pass="back" />
			<TextPass f={f} c={ck} pass="front" />
		</>
	);
	return (
		<SoftCtx.Provider value={soft}>
			<AbsoluteFill style={{background: bg, overflow: 'hidden'}}>
				{layer !== 'text' && <Audio src={staticFile(DIR + 'audio_cut.wav')} />}
				{showFoot && (
					<>
						{cams.map((cc, k) => (
							<div key={k} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, opacity: 1 / (k + 1)}}>
								<World f={f} c={cc} />
							</div>
						))}
						{f >= DS && f < HOOK && (
							<div style={camStyle(c)}>
								<Particles f={f} />
							</div>
						)}
					</>
				)}
				{showText && hasP && (
					<div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, mixBlendMode: 'screen'}}>
						{/* LỚP ÁNH SÁNG (loé viền đầu + bóng tay phát sáng): vẽ 1 lần theo camera chính, hoà kiểu SCREEN lên footage —
						    là ánh sáng cộng thêm nên không pha ra màu xanh rêu, không bị vân lượng tử như khi chia nhiều mẫu camera */}
						<div style={camStyle(c)}>
							{f < HOOK && (
								<div style={maskOut([staticFile(DIR + personSrc(f))])}>
									<ArmFlash f={f} />
								</div>
							)}
						</div>
					</div>
				)}
				{/* quầng loé viền đầu: hoà thường (đậm, rực) — chỉ nằm NGOÀI bóng người nên không dính da */}
				{showText && hasP && (
					<div style={camStyle(c)}>
						<RimFlash f={f} />
					</div>
				)}
				{showText &&
					(tcams.length > 3 ? (
						<div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, isolation: 'isolate'}}>
							{tcams.map((ck, k) => (
								<div key={k} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, opacity: 1 / tcams.length, mixBlendMode: 'plus-lighter'}}>
									{textAll(ck)}
								</div>
							))}
						</div>
					) : (
						textAll(c)
					))}
			</AbsoluteFill>
		</SoftCtx.Provider>
	);
};

