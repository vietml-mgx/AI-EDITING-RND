// "KHÔNG COPY ĐƯỢC BẠN" v2 · agent o5 · S8 thẻ 3 mốc (camera bám con trỏ) · S9 chữ + sao 4 cánh · S12 câu trên nền trắng.
// Ba cảnh này PHẲNG như ref (0° nghiêng). Chiều sâu = bóng mềm nhiều lớp, mốc nổi neumorphism, sao tiền cảnh lệch nét,
// zoom/trượt liền mạch, nhoè theo trục khi quất dòng. Mọi bề rộng chữ ĐO THẬT bằng canvas sau khi font nạp xong.
// S8 và S9 là MỘT thế giới liền (component Soft, g = frame tính từ đầu S8): S9 chỉ là Soft chạy tiếp từ g = 147.
import React, {useEffect, useMemo, useState} from 'react';
import {AbsoluteFill, Easing, continueRender, delayRender, useCurrentFrame} from 'remotion';
import {FONTS_READY} from '../../fonts';
import {IN_OUT, LAND} from '../../motion/easing';
import {IN_OUT_80, POP_OVER_8, easeToDrift} from '../../motion/motion2';
import {Cam, FUT, IN3, OUT3, P, WH, WW, c01, flo, mix, rnd, useFmt} from './kit';

/* ───────────────────────── tiện ích riêng của o5 ───────────────────────── */

/** true khi mọi font đã nạp → lúc đó mới đo chữ (trước đó canvas đo bằng font mặc định). */
let fontsOk = false;
const useFontsReady = () => {
	const [ok, setOk] = useState(fontsOk);
	useEffect(() => {
		if (ok) return;
		const h = delayRender('o5: chờ font để đo chữ');
		let alive = true;
		FONTS_READY.catch(() => undefined).then(() => {
			fontsOk = true;
			if (alive) setOk(true);
			continueRender(h);
		});
		return () => {
			alive = false;
		};
	}, [ok]);
	return ok;
};

/** đo bề rộng chữ Futura thật (px), cộng letter-spacing (em) như DOM. */
let mctx: CanvasRenderingContext2D | null = null;
const measure = (text: string, weight: number, px: number, lsEm = 0) => {
	if (typeof document === 'undefined') return text.length * px * 0.5;
	if (!mctx) mctx = document.createElement('canvas').getContext('2d');
	const g = mctx!;
	g.font = `${weight} ${px}px "SFU Futura"`;
	(g as unknown as {textRendering: string}).textRendering = 'geometricPrecision';
	return g.measureText(text).width + lsEm * px * Array.from(text).length;
};

/** kẹp mềm: không gãy vận tốc khi camera bắt đầu/ngừng bám con trỏ. lo == hi → trả đúng lo. */
const softClamp = (x: number, lo: number, hi: number, k: number) => {
	const kk = Math.min(k, (hi - lo) * 0.5);
	if (kk < 0.5) return Math.min(hi, Math.max(lo, x));
	const a = (x + lo + Math.sqrt((x - lo) ** 2 + kk * kk)) / 2;
	return (a + hi - Math.sqrt((a - hi) ** 2 + kk * kk)) / 2;
};

/** nhịp gõ thật: mỗi ký tự một thời điểm (frame) — nhanh trong từ, khựng nhẹ đầu từ mới, phần lặp lại gõ lướt. */
const typeTimes = (cs: string[], start: number, dur: number, seed: number, fastUntil = 0) => {
	const w = cs.map((_, i) => {
		let k = 0.7 + 0.6 * rnd(i + 1, seed);
		if (i > 0 && cs[i - 1] === ' ') k += 0.55;
		if (i < fastUntil) k *= 0.62;
		return k;
	});
	w[0] = 0;
	const tot = w.reduce((a, b) => a + b, 0);
	let acc = 0;
	return w.map((k) => {
		acc += k;
		return start + (dur * acc) / tot;
	});
};
const typedCount = (T: number[], f: number) => {
	let n = 0;
	while (n < T.length && T[n] <= f) n++;
	return n;
};
/** vị trí con trỏ LIÊN TỤC (px tính từ đầu dòng) để camera bám mượt, không giật theo từng ký tự. */
const caretRaw = (W: number[], T: number[], f: number) => {
	const n = T.length;
	if (f <= T[0]) return 0;
	if (f >= T[n - 1]) return W[n];
	let k = 0;
	while (k < n - 1 && T[k + 1] <= f) k++;
	const idx = Math.min(n, k + 0.5 + (f - T[k]) / (T[k + 1] - T[k]));
	const i0 = Math.floor(idx);
	return mix(W[i0], W[Math.min(n, i0 + 1)], idx - i0);
};
const caretSmooth = (W: number[], T: number[], f: number) => (caretRaw(W, T, f - 2) + 2 * caretRaw(W, T, f - 1) + 3 * caretRaw(W, T, f) + 2 * caretRaw(W, T, f + 1) + caretRaw(W, T, f + 2)) / 9;

const gray = (v: number) => {
	const k = Math.round(v);
	return `rgb(${k},${k},${k})`;
};

/** nhoè theo trục (motion blur của cú quất): luôn giữ nguyên cây DOM, chỉ bật/tắt filter. */
const AxisBlur: React.FC<{id: string; sx?: number; sy?: number; children: React.ReactNode}> = ({id, sx = 0, sy = 0, children}) => {
	const {VW, VH} = useFmt();
	const on = sx > 0.4 || sy > 0.4;
	return (
		<AbsoluteFill style={on ? {filter: `url(#${id})`} : undefined}>
			{on ? (
				<svg width={0} height={0} style={{position: 'absolute'}}>
					<filter id={id} filterUnits="userSpaceOnUse" x={-170} y={-170} width={VW + 340} height={VH + 340} colorInterpolationFilters="sRGB">
						<feGaussianBlur stdDeviation={`${sx.toFixed(1)} ${sy.toFixed(1)}`} />
					</filter>
				</svg>
			) : null}
			{children}
		</AbsoluteFill>
	);
};

/* ───────────────────────── S8 + S9 · một thế giới sáng liền nhau ───────────────────────── */

const S8N = 147; // độ dài S8 (frame)
const L8 = ['Họ không giả được năng lượng của bạn', 'Họ không giả được câu chuyện của bạn', 'Họ không có tầm nhìn của bạn'].map((s) => s.normalize('NFC'));
const NODE = [5, 55, 92]; // mốc bật (55 và 92 = phách 3 và 5)
const TYPE0 = [8, 59, 96]; // bắt đầu gõ
const TYPED = [36, 30, 22]; // số frame gõ
const FAST = [0, 18, 9]; // số ký tự đầu là phần lặp lại → gõ lướt
const PULL = [115, 131]; // lùi ra thấy trọn thẻ
const HAND = [129, 160]; // cú trượt dọc S8 → S9 (thẻ lao lên, chữ S9 từ dưới vào) — vắt qua vết cắt g = 147
const LA = ['Công cụ', 'thì', 'copy được'];
const LB = ['Nhưng', 'gu', 'thì', 'không'];
const AT1 = [-6, 1, 5]; // từ của câu 1 (frame S9)
const SWAP = 18; // đổi câu + sao nổ (phách 2 của S9)
const PUNCH = [36, 46]; // punch-in vào "không" (phách 3)
const FIN = [54, 73]; // tăng tốc xuyên vào "không" → S10

/** cú quất về đầu dòng: lấy đà ngắn, lao nhanh, hạ cánh DÀI (không khựng) rồi nhập vào nhịp trôi của dòng mới */
const WHIP = Easing.bezier(0.72, 0, 0.22, 1);
/** cú zoom vào lúc gõ dòng 1: lấy đà, nhanh nhất ở khoảng 40 %, rồi hạ dần vào nhịp trôi (không có đoạn tốc độ đều) */
const ZOOM8 = Easing.bezier(0.5, 0, 0.3, 1);
const whipP = (g: number, i: number) => P(g, NODE[i] - 7, NODE[i] + 9, WHIP);
/** phần DỌC của cú quất chạy trễ và dài hơn phần ngang → đường đi cong, lúc đổi chiều ngang khung vẫn đang lướt dọc */
const dropP = (g: number, i: number) => P(g, NODE[i] - 6, NODE[i] + 18, IN_OUT);

const BLUE = '#1492ff';
const STAR_D = 'M0,-1 C0.13,-0.36 0.36,-0.13 1,0 C0.36,0.13 0.13,0.36 0,1 C-0.13,0.36 -0.36,0.13 -1,0 C-0.36,-0.13 -0.13,-0.36 0,-1Z';

type SoftLay = {
	// S8
	fs8: number;
	textX: number;
	padR: number;
	CH: number;
	rows: number[];
	nodeX: number;
	nodeD: number;
	sFull: number;
	sType: number;
	sPull: number;
	q: number;
	rowShift: number;
	mL: number;
	mR: number;
	creep: number;
	// S9
	fs1: number;
	fs2: number;
	maxW: number;
	sP: number;
	sEnd: number;
	qK: number;
	par: number;
	/** sao tiền cảnh: [dx, dy, cỡ, blur, hướng xoay] */
	big: number[][];
	/** sao B ở lại góc khung suốt đoạn giữ: [lệch tâm x (theo VW), lệch tâm y (theo VH), cỡ px màn hình] */
	peek: number[];
	/** quãng trượt dọc S8 → S9 (theo VH): đủ để thẻ ra hẳn, đủ ngắn để thẻ và chữ cùng có mặt trong khung */
	dK: number;
};

const useSoftGeo = () => {
	const {VW, VH, land, L} = useFmt();
	const ok = useFontsReady();
	return useMemo(() => {
		const lay: SoftLay = L<SoftLay>(
			{
				fs8: 54, textX: 226, padR: 100, CH: 700, rows: [152, 350, 548], nodeX: 130, nodeD: 104,
				sFull: 0.68, sType: 1.58, sPull: 0.74, q: 0.62, rowShift: 96, mL: 60, mR: 60, creep: 1,
				fs1: 76, fs2: 88, maxW: 0.74, sP: 2.2, sEnd: 3.8, qK: 0.56, par: 1.7,
				big: [
					[-330, -560, 640, 14, 1],
					[370, 500, 600, 11, -1],
				],
				peek: [0.37, 0.43, 600],
				dK: 0.74,
			},
			{
				fs8: 62, textX: 214, padR: 96, CH: 640, rows: [140, 320, 500], nodeX: 122, nodeD: 100,
				sFull: 0.86, sType: 1.42, sPull: 0.93, q: 0.6, rowShift: 30, mL: 76, mR: 70, creep: 1.2,
				fs1: 100, fs2: 120, maxW: 0.66, sP: 1.9, sEnd: 3.4, qK: 0.58, par: 1.7,
				big: [
					[-690, -330, 620, 14, 1],
					[650, 320, 580, 11, -1],
					[-930, 250, 360, 20, -1],
					[900, -360, 300, 18, 1],
				],
				peek: [0.43, 0.4, 520],
				dK: 0.95,
			},
		);
		// S8: bề rộng từng tiền tố (để đặt con trỏ + cho camera bám) và thời điểm từng ký tự
		const cs = L8.map((l) => Array.from(l));
		const W = cs.map((c) => {
			const out = [0];
			for (let k = 1; k <= c.length; k++) out.push(measure(c.slice(0, k).join(''), 400, lay.fs8));
			return out;
		});
		const T = cs.map((c, i) => typeTimes(c, TYPE0[i], TYPED[i], i + 1, FAST[i]));
		const wMax = Math.max(...W.map((w) => w[w.length - 1]));
		const CWD = Math.round(lay.textX + wMax + lay.padR);
		const X0 = WW / 2 - CWD / 2;
		const Y0 = WH / 2 - lay.CH / 2;
		// S9: 2 câu, đặt từng từ bằng bề rộng đo thật
		let fs1 = lay.fs1;
		let w1 = measure(LA.join(' '), 700, fs1, -0.01);
		if (w1 > lay.maxW * VW) {
			fs1 = Math.floor((fs1 * lay.maxW * VW) / w1);
			w1 = measure(LA.join(' '), 700, fs1, -0.01);
		}
		const xa = LA.map((_, k) => (k ? measure(LA.slice(0, k).join(' ') + ' ', 700, fs1, -0.01) : 0));
		let fs2 = lay.fs2;
		let w2 = measure(LB.join(' '), 900, fs2, -0.02);
		if (w2 > lay.maxW * VW) {
			fs2 = Math.floor((fs2 * lay.maxW * VW) / w2);
			w2 = measure(LB.join(' '), 900, fs2, -0.02);
		}
		const xb = LB.map((_, k) => (k ? measure(LB.slice(0, k).join(' ') + ' ', 900, fs2, -0.02) : 0));
		const wK = measure('không', 900, fs2, -0.02);
		const kL = WW / 2 - w2 / 2 + xb[3]; // mép trái chữ "không" (thế giới)
		return {lay, cs, W, T, CWD, X0, Y0, fs1, w1, xa, fs2, w2, xb, wK, kL, kCx: kL + wK / 2, D: VH * lay.dK};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [ok, land, VW, VH]);
};
type SoftGeo = ReturnType<typeof useSoftGeo>;

/** camera S8: zoom liền một mạch + bám con trỏ (bề rộng đo thật) + quất về đầu dòng + lùi ra. Trả props cho <Cam>. */
const cam8 = (g: number, G: SoftGeo, VW: number) => {
	const {lay, X0, Y0, CWD} = G;
	const pull = P(g, PULL[0], PULL[1], IN_OUT_80);
	let s = lay.sFull * (0.6 + 0.4 * P(g, 0, 14, LAND)) + (lay.sType - lay.sFull) * P(g, 5, 50, ZOOM8) + 0.0009 * Math.max(0, g - 48);
	s = mix(s, lay.sPull - 0.0016 * (g - PULL[1]), pull); // lùi ra xong vẫn trôi lùi tiếp, không đứng
	const r0 = whipP(g, 1);
	const r1 = whipP(g, 2);
	const zoomed = c01((s - lay.sFull) / (lay.sType - lay.sFull));
	const midX = X0 + CWD / 2;
	const lo = Math.min(X0 - lay.mL / s + VW / (2 * s), midX);
	const hi = Math.max(X0 + CWD + lay.mR / s - VW / (2 * s), midX);
	// bám con trỏ (kẹp mềm trong thẻ) + trôi phải rất chậm suốt lúc gõ để khung không bao giờ đứng hẳn
	const creep = (i: number) => {
		const u = c01((g - TYPE0[i] + 10) / 46);
		return lay.creep * 46 * (0.4 * u + 0.6 * u * u) * zoomed; // nhanh dần, không đều tăm tắp
	};
	const look = (i: number) => softClamp(X0 + lay.textX + caretSmooth(G.W[i], G.T[i], g) - ((lay.q - 0.5) * VW) / s, lo, hi, 130) + creep(i);
	const lx = mix(mix(look(0), look(1), r0), look(2), r1);
	const ly = Y0 + lay.CH / 2 - ((1 - (dropP(g, 1) + dropP(g, 2))) * lay.rowShift * zoomed) / s;
	// vận tốc màn hình CHỈ của cú quất (px/frame) → nhoè ngang; lúc bám con trỏ thì chữ phải nét
	const wv = (Math.abs(r0 - whipP(g - 1, 1)) * Math.abs(look(1) - look(0)) + Math.abs(r1 - whipP(g - 1, 2)) * Math.abs(look(2) - look(1))) * s;
	return {s, x: lx - WW / 2, y: ly - WH / 2, wv};
};

/** camera S9 (t = frame S9): đứng → punch-in vào "không" → giữ trôi → tăng tốc xuyên. */
const cam9 = (t: number, G: SoftGeo, VW: number) => {
	const {lay} = G;
	const pz = P(t, PUNCH[0], PUNCH[1], IN_OUT_80);
	const fin = P(t, FIN[0], FIN[1], (u) => u * u * u * u); // ease-in dốc: nhanh nhất ở frame cuối (khớp S10 mở bằng ease-out)
	const hold = Math.max(0, t - PUNCH[1] + 2);
	// đoạn giữ: trôi vào NHANH DẦN (không đều tăm tắp) rồi nhập vào cú đẩy cuối
	const s = 1 + 0.0015 * Math.max(0, t) + 0.07 * P(t, SWAP, SWAP + 12, LAND) + (lay.sP - 1.1) * pz + 0.0032 * hold + 0.00022 * hold * hold + (lay.sEnd - lay.sP - 0.37) * fin;
	const q = mix(lay.qK, 0.5, fin);
	const hx = Math.min(hold, 16) + 0.25 * Math.max(0, hold - 16); // trôi ngang chậm lại khi cú đẩy cuối bắt đầu → "không" vẫn nằm giữa khung ở frame cuối
	const x = pz * (G.kCx - WW / 2 - ((q - 0.5) * VW) / s) + 0.45 * hx + 0.02 * Math.min(hold, 16) ** 2;
	// chữ hạ cánh xong vẫn trôi lên rất chậm (1.3 px/frame) cho tới cú punch-in
	const rise = 1.3 * Math.min(PUNCH[0], Math.max(-6, t));
	const y = mix(rise / s, -G.fs2 * 0.16, pz);
	return {s, x, y, pz, fin};
};

const cardShadow = (e: number) =>
	[
		'inset 0 2px 0 rgba(255,255,255,1)',
		'inset 0 -5px 8px rgba(24,32,60,.03)',
		`0 2px 4px rgba(24,32,56,${(0.07 * e).toFixed(3)})`,
		`${(6 * e).toFixed(1)}px ${(16 * e).toFixed(1)}px 28px -8px rgba(24,32,56,${(0.11 * e).toFixed(3)})`,
		`${(16 * e).toFixed(1)}px ${(48 * e).toFixed(1)}px 84px -24px rgba(24,32,56,${(0.16 * e).toFixed(3)})`,
		`${(30 * e).toFixed(1)}px ${(110 * e).toFixed(1)}px 170px -50px rgba(24,32,56,${(0.2 * e).toFixed(3)})`,
	].join(', ');

/** icon mang nghĩa: tia sét (năng lượng) · trang giấy (câu chuyện) · con mắt (tầm nhìn). c = màu icon, cut = màu khoét. */
const Icon8: React.FC<{i: number; c: string; cut: string; size: number; o: number}> = ({i, c, cut, size, o}) => (
	<svg width={size} height={size} viewBox="0 0 24 24" style={{position: 'absolute', left: '50%', top: '50%', marginLeft: -size / 2, marginTop: -size / 2, opacity: o}}>
		{i === 0 ? (
			<path d="M13.8 2 5.6 13.2h5l-1.2 8.8 9-11.4h-5.4z" fill={c} />
		) : i === 1 ? (
			<>
				<path d="M7.2 2.8h6.4l5 5v11.6a1.8 1.8 0 0 1-1.8 1.8H7.2a1.8 1.8 0 0 1-1.8-1.8V4.6a1.8 1.8 0 0 1 1.8-1.8z" fill={c} />
				<path d="M8.7 11h6.6M8.7 14.1h6.6M8.7 17.2h4" stroke={cut} strokeWidth={1.5} strokeLinecap="round" fill="none" />
				<path d="M13.4 3v3.6a1.4 1.4 0 0 0 1.4 1.4h3.6" stroke={cut} strokeWidth={1.2} fill="none" />
			</>
		) : (
			<>
				<path d="M1.6 12c2.9-4.6 6.4-6.5 10.4-6.5S19.5 7.4 22.4 12c-2.9 4.6-6.4 6.5-10.4 6.5S4.5 16.6 1.6 12z" fill={c} />
				<circle cx={12} cy={12} r={3.7} fill={cut} />
				<circle cx={12} cy={12} r={1.5} fill={c} />
			</>
		)}
	</svg>
);

/** mốc tròn: tắt = đĩa nổi neumorphism; bật = xanh có chuyển sắc + quầng + vòng lan. */
const Node8: React.FC<{i: number; g: number; x: number; y: number; d: number}> = ({i, g, x, y, d}) => {
	const at = NODE[i];
	const on = P(g, at, at + 6, OUT3);
	const pop = g >= at ? 0.8 + 0.2 * POP_OVER_8(c01((g - at) / 10)) : 1;
	const ring = c01((g - at) / 15);
	const breathe = 1 + 0.012 * flo(g, 3, i * 0.31) * on;
	return (
		<div style={{position: 'absolute', left: x - d / 2, top: y - d / 2, width: d, height: d}}>
			{/* bóng tiếp xúc trên mặt thẻ (không co theo pop → thấy mốc nhấc lên) */}
			<div style={{position: 'absolute', left: d * 0.14, top: d * 0.3, width: d * 0.9, height: d * 0.86, borderRadius: '50%', background: on > 0.02 ? `rgba(20,110,235,${(0.3 * on).toFixed(3)})` : 'transparent', filter: 'blur(14px)'}} />
			{g >= at && ring < 1 ? <div style={{position: 'absolute', inset: 0, borderRadius: '50%', border: `3px solid ${BLUE}`, opacity: 0.5 * (1 - OUT3(ring)), transform: `scale(${(1 + 1.05 * OUT3(ring)).toFixed(3)})`}} /> : null}
			<div style={{position: 'absolute', inset: 0, transform: `scale(${(pop * breathe).toFixed(4)})`}}>
				<div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: 'linear-gradient(145deg, #ffffff 0%, #e4e5eb 100%)', boxShadow: '7px 9px 18px rgba(150,156,172,.42), -6px -6px 14px rgba(255,255,255,.95), inset 0 0 0 1px rgba(255,255,255,.7)'}} />
				<Icon8 i={i} c="#b9bcc6" cut="#f0f1f4" size={d * 0.46} o={1 - on} />
				<div
					style={{
						position: 'absolute',
						inset: 0,
						borderRadius: '50%',
						opacity: on,
						background: 'radial-gradient(circle at 32% 26%, #86cdff 0%, #1e9bff 44%, #0a76ec 100%)',
						boxShadow: '0 12px 26px rgba(20,146,255,.42), 0 2px 5px rgba(10,80,190,.3), inset 0 2px 1px rgba(255,255,255,.55), inset 0 -4px 8px rgba(0,60,160,.32)',
					}}
				/>
				<Icon8 i={i} c="#ffffff" cut="#1588f6" size={d * 0.46} o={on} />
			</div>
		</div>
	);
};

/** sao 4 cánh có chuyển sắc + mép mềm. (cx, cy) = tâm sao trong hộp cha (px). Ánh sáng giữ hướng trên-trái dù sao xoay. */
const Star: React.FC<{id: string; cx: number; cy: number; size: number; rot: number; blur?: number; o?: number; glow?: number}> = ({id, cx, cy, size, rot, blur = 0, o = 1, glow = 0}) => {
	if (size < 1 || o < 0.01) return null;
	const fl = [blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : '', glow > 0 ? `drop-shadow(0 0 ${glow.toFixed(0)}px rgba(0,232,130,.5))` : ''].filter(Boolean).join(' ');
	return (
		<svg width={size} height={size} viewBox="-1 -1 2 2" style={{position: 'absolute', left: cx - size / 2, top: cy - size / 2, overflow: 'visible', transform: `rotate(${rot.toFixed(2)}deg)`, opacity: o, filter: fl || undefined}}>
			<defs>
				<radialGradient id={id} gradientUnits="userSpaceOnUse" cx={-0.22} cy={-0.3} r={1.25} gradientTransform={`rotate(${(-rot).toFixed(2)})`}>
					<stop offset="0%" stopColor="#a9ffd8" />
					<stop offset="36%" stopColor="#27f79c" />
					<stop offset="100%" stopColor="#00dc78" />
				</radialGradient>
			</defs>
			<path d={STAR_D} fill={`url(#${id})`} />
		</svg>
	);
};

const wavePath = (w: number, amp: number, lam: number, ph: number) => {
	let d = '';
	const n = Math.ceil(w / 3);
	for (let i = 0; i <= n; i++) {
		const x = (i / n) * w;
		d += `${i ? 'L' : 'M'}${x.toFixed(1)},${(amp * Math.sin((x / lam) * Math.PI * 2 + ph)).toFixed(2)}`;
	}
	return d;
};

/** hạt giấy mịn (lặp liền mép, sinh 1 lần, deterministic): chấm tối/sáng alpha rất thấp + vài sợi xơ → "bức tường" có chất liệu. */
const NOISE_N = 512;
let noiseUrl: string | null = null;
const getNoiseUrl = () => {
	if (noiseUrl || typeof document === 'undefined') return noiseUrl;
	const N = NOISE_N;
	const c = document.createElement('canvas');
	c.width = c.height = N;
	const g = c.getContext('2d')!;
	const img = g.createImageData(N, N);
	// nhiễu giá trị lặp liền mép: ô lưới `cell` px, băm theo chỉ số ô (mod số ô)
	const lat = (x: number, y: number, cell: number, k: number) => {
		const P0 = N / cell;
		const fx = x / cell;
		const fy = y / cell;
		const ix = Math.floor(fx);
		const iy = Math.floor(fy);
		const u = fx - ix;
		const v = fy - iy;
		const h = (a: number, b: number) => rnd(((a % P0) + P0) % P0 + (((b % P0) + P0) % P0) * 977, k);
		const su = u * u * (3 - 2 * u);
		const sv = v * v * (3 - 2 * v);
		return mix(mix(h(ix, iy), h(ix + 1, iy), su), mix(h(ix, iy + 1), h(ix + 1, iy + 1), su), sv);
	};
	for (let y = 0; y < N; y++) {
		for (let x = 0; x < N; x++) {
			const v = 0.5 * lat(x, y, 2, 3) + 0.32 * lat(x, y, 4, 5) + 0.18 * lat(x, y, 16, 7);
			const d = (v - 0.5) * 2.4;
			const i = (y * N + x) * 4;
			const dark = d < 0;
			img.data[i] = img.data[i + 1] = img.data[i + 2] = dark ? 40 : 255;
			img.data[i + 3] = Math.min(255, Math.abs(d) * (dark ? 0.066 : 0.095) * 255);
		}
	}
	g.putImageData(img, 0, 0);
	for (let i = 0; i < 110; i++) {
		const x = 34 + rnd(i, 11) * (N - 68);
		const y = 34 + rnd(i, 12) * (N - 68);
		const a = rnd(i, 13) * Math.PI * 2;
		const l = 8 + rnd(i, 14) * 22;
		g.beginPath();
		g.moveTo(x, y);
		g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + (rnd(i, 15) - 0.5) * 8, y + Math.sin(a) * l * 0.5 + (rnd(i, 16) - 0.5) * 8, x + Math.cos(a) * l, y + Math.sin(a) * l);
		g.strokeStyle = rnd(i, 17) < 0.45 ? 'rgba(70,74,90,.055)' : 'rgba(255,255,255,.16)';
		g.lineWidth = 0.9;
		g.stroke();
	}
	noiseUrl = c.toDataURL('image/png');
	return noiseUrl;
};

/** bức tường giấy nằm SAU thẻ/chữ (xa ống kính hơn → zoom/trượt chậm hơn: parallax thật). s = scale, (x, y) = dời px màn hình. */
const Wall: React.FC<{s: number; x: number; y: number; o: number}> = ({s, x, y, o}) => {
	const {VW, VH} = useFmt();
	const url = getNoiseUrl();
	if (!url || o < 0.01) return null;
	const tile = NOISE_N * s;
	const mx = ((x % tile) + tile) % tile;
	const my = ((y % tile) + tile) % tile;
	const half = Math.ceil(Math.max(VW, VH) / 2 / Math.max(0.3, s)) + NOISE_N * 2;
	return (
		<div
			style={{
				position: 'absolute',
				left: VW / 2 - half,
				top: VH / 2 - half,
				width: half * 2,
				height: half * 2,
				opacity: o,
				backgroundImage: `url(${url})`,
				backgroundSize: `${NOISE_N}px ${NOISE_N}px`,
				backgroundPosition: `${half}px ${half}px`,
				transformOrigin: '50% 50%',
				transform: `translate(${mx.toFixed(2)}px, ${my.toFixed(2)}px) scale(${s.toFixed(4)})`,
			}}
		/>
	);
};

/** nền chung S8–S9: #ececec + ánh sáng có hướng (trên-trái) + vệt sáng trôi. k = 0 → phẳng #ececec (đúng hợp đồng mối nối). */
const SoftBg: React.FC<{g: number; k: number}> = ({g, k}) => (
	<AbsoluteFill style={{background: '#ececec', overflow: 'hidden'}}>
		{k > 0.01 ? (
			<>
				<AbsoluteFill style={{opacity: k, background: 'radial-gradient(120% 78% at 20% 10%, rgba(255,255,255,.8) 0%, rgba(255,255,255,0) 62%), radial-gradient(115% 72% at 88% 100%, rgba(112,120,146,.16) 0%, rgba(112,120,146,0) 64%)'}} />
				<div style={{position: 'absolute', inset: '-45%', opacity: 0.5 * k, background: 'linear-gradient(118deg, transparent 40%, rgba(255,255,255,.95) 50%, transparent 60%)', transform: `translateX(${(-260 + g * 2.1).toFixed(1)}px)`, filter: 'blur(70px)'}} />
			</>
		) : null}
	</AbsoluteFill>
);

const Soft: React.FC<{g: number}> = ({g}) => {
	const {VW, VH} = useFmt();
	const G = useSoftGeo();
	const {lay, X0, Y0, CWD} = G;
	const t = g - S8N; // frame S9

	/* ── cú trượt dọc S8 → S9 (px màn hình) ── */
	const hpAt = (gg: number) => P(gg, HAND[0], HAND[1], IN_OUT);
	const hp = hpAt(g);
	const hv = (hp - hpAt(g - 1)) * G.D; // px/frame
	const dip = 30 * (P(g, HAND[0] - 8, HAND[0] + 1, IN_OUT) - P(g, HAND[0] + 1, HAND[0] + 9, IN_OUT)); // lấy đà: thẻ chùng xuống rồi mới lao lên

	/* ── lớp thẻ (S8) ── */
	const c8 = cam8(g, G, VW);
	const cardOn = hp * G.D < VH / 2 + (lay.CH / 2) * c8.s + 260;
	const lift = P(g, 0, 16, LAND);
	const cur = g < NODE[1] ? 0 : g < NODE[2] ? 1 : 2;

	/* ── lớp chữ (S9) ── */
	const c9 = cam9(t, G, VW);
	const textOn = g >= HAND[0] && (1 - hp) * G.D < VH / 2 + 160;
	const out1 = P(t, SWAP - 4.5, SWAP - 1, IN3);
	const lh1 = Math.round(G.fs1 * 1.3);
	const lh2 = Math.round(G.fs2 * 1.3);
	const base2 = lh2 / 2 + G.fs2 * 0.36; // đường chân chữ câu 2 (tính từ đỉnh hộp dòng)
	const und = P(t, PUNCH[0] + 5, PUNCH[0] + 16, IN_OUT);
	const sFg = 1 + lay.par * (c9.s - 1);
	// nhoè theo tốc độ zoom: nhẹ ở cú punch-in, mạnh dần ở cú đẩy xuyên cuối cảnh
	const zv = Math.abs(c9.s - cam9(t - 1, G, VW).s) / c9.s;
	const endBlur = Math.min(6, 34 * Math.max(0, zv - 0.035)) * (t < FIN[0] ? 1 : 0) + 11 * P(t, 67, 73, IN3);
	const bgK = P(g, 0, 16, IN_OUT) * (1 - P(t, 60, 72, IN_OUT));

	/* ── bức tường giấy phía sau: xa hơn thẻ/chữ nên zoom và trượt chậm hơn (mũ 0.7) → parallax thật khi máy quất/đẩy ── */
	const wS8 = c8.s ** 0.7;
	const wS9 = c9.s ** 0.7;
	const wS = mix(wS8, wS9, hp);
	const wX = -mix(c8.x * wS8, c9.x * wS9, hp);
	const wY = -(mix(c8.y * wS8, c9.y * wS9, hp) + 0.7 * (hp * G.D - dip));

	/* sao nhỏ nằm cùng mặt phẳng chữ: bung to rồi CO VỀ bám vào chữ "không" */
	const settle = P(t, SWAP + 8, PUNCH[1] - 2, IN_OUT_80);
	const kx = G.kL - WW / 2;
	const tw = 1 + 0.07 * flo(t, 1.3);
	const small = [
		{id: 'c', x0: -G.w2 * 0.34, y0: -G.fs2 * 2.0, s0: G.fs2 * 2.0, x1: kx - G.fs2 * 0.04, y1: -G.fs2 * 0.86, s1: G.fs2 * 0.92, blur: 1.3, dir: 1, at: 1},
		{id: 'd', x0: G.w2 * 0.38, y0: -G.fs2 * 3.3, s0: G.fs2 * 0.8, x1: kx + G.wK + G.fs2 * 0.42, y1: -G.fs2 * 1.62, s1: G.fs2 * 0.36, blur: 0.5, dir: -1, at: 3},
	];

	return (
		<AbsoluteFill>
			<SoftBg g={g} k={bgK} />
			<AxisBlur id="o5-wall" sx={Math.min(22, 0.2 * Math.max(0, 0.7 * c8.wv - 5))} sy={Math.min(24, 0.2 * Math.max(0, 0.7 * hv - 6))}>
				<Wall s={wS} x={wX} y={wY} o={bgK} />
			</AxisBlur>

			{cardOn ? (
				<AxisBlur id="o5-whip8" sx={Math.min(26, 0.2 * Math.max(0, c8.wv - 5))} sy={Math.min(30, 0.2 * Math.max(0, hv - 6))}>
					<Cam s={c8.s} x={c8.x} y={c8.y + (hp * G.D - dip) / c8.s}>
						<div style={{position: 'absolute', left: X0, top: Y0, width: CWD, height: lay.CH, opacity: c01((g + 2) / 4)}}>
							<div style={{position: 'absolute', inset: 0, borderRadius: lay.CH * 0.17, background: 'linear-gradient(168deg, #ffffff 0%, #fafafa 46%, #f5f5f6 100%)', boxShadow: cardShadow(0.35 + 0.65 * lift)}} />
							{/* thanh nối: rãnh xám, đổ xanh từ trên xuống ngay trước khi mốc kế bật */}
							{[0, 1].map((i) => {
								const fill = P(g, NODE[i + 1] - 13, NODE[i + 1], IN_OUT);
								const len = lay.rows[i + 1] - lay.rows[i];
								return (
									<div key={i} style={{position: 'absolute', left: lay.nodeX - 4, top: lay.rows[i], width: 8, height: len, borderRadius: 4, background: '#e3e4e9', boxShadow: 'inset 1px 1px 2px rgba(120,126,146,.35), 1px 1px 0 rgba(255,255,255,.9)'}}>
										<div style={{width: 8, height: len * fill, borderRadius: 4, background: 'linear-gradient(180deg, #2ea2ff, #1287f6)', boxShadow: fill > 0.02 ? '0 0 12px rgba(20,146,255,.55)' : undefined}} />
									</div>
								);
							})}
							{[0, 1, 2].map((i) => (
								<Node8 key={i} i={i} g={g} x={lay.nodeX} y={lay.rows[i]} d={lay.nodeD} />
							))}
							{G.cs.map((cs, i) => {
								const n = typedCount(G.T[i], g);
								const lh = Math.round(lay.fs8 * 1.36);
								const typing = g >= G.T[i][0] - 1 && g <= G.T[i][cs.length - 1] + 1;
								const blink = typing ? 1 : (((g - NODE[i]) % 16) + 16) % 16 < 9 ? 1 : 0.12;
								const caretOn = cur === i && g >= NODE[i] && g < HAND[0] + 6;
								return (
									<div key={i} style={{position: 'absolute', left: lay.textX, top: lay.rows[i] - lh / 2, height: lh, lineHeight: `${lh}px`, fontFamily: FUT, fontWeight: 400, fontSize: lay.fs8, color: '#17181a', whiteSpace: 'pre', textRendering: 'geometricPrecision'}}>
										{cs.slice(0, n).join('')}
										{caretOn ? <div style={{position: 'absolute', left: G.W[i][n] + 5, top: (lh - lay.fs8 * 1.04) / 2, width: 3.5, height: lay.fs8 * 1.04, borderRadius: 2, background: BLUE, boxShadow: '0 0 8px rgba(20,146,255,.45)', opacity: blink}} /> : null}
									</div>
								);
							})}
						</div>
					</Cam>
				</AxisBlur>
			) : null}

			{textOn ? (
				<AxisBlur id="o5-whip9" sy={Math.min(30, 0.2 * Math.max(0, hv - 6))}>
					<Cam s={c9.s} x={c9.x} y={c9.y - ((1 - hp) * G.D) / c9.s} blur={endBlur}>
						{t < SWAP - 1 ? (
							<div style={{position: 'absolute', left: WW / 2 - G.w1 / 2, top: WH / 2 - lh1 / 2, width: G.w1, height: lh1, lineHeight: `${lh1}px`, fontFamily: FUT, fontWeight: 700, fontSize: G.fs1, letterSpacing: '-0.01em', whiteSpace: 'pre', textRendering: 'geometricPrecision', opacity: 1 - out1, transform: `translateY(${(-46 * out1).toFixed(1)}px)`}}>
								{LA.map((w, k) => {
									const p = P(t, AT1[k], AT1[k] + 9, LAND);
									const dark = P(t, AT1[k] + 1.5, AT1[k] + 7.5, IN_OUT);
									return (
										<span key={k} style={{position: 'absolute', left: G.xa[k], top: 0, opacity: c01((t - AT1[k] + 1) / 2), color: gray(mix(170, 17, dark)), transform: `translateY(${((1 - p) * 26).toFixed(1)}px)`}}>
											{w}
										</span>
									);
								})}
							</div>
						) : null}
						{t >= SWAP - 1 ? (
							<>
								<div style={{position: 'absolute', left: WW / 2 - G.w2 / 2, top: WH / 2 - lh2 / 2, width: G.w2, height: lh2, lineHeight: `${lh2}px`, fontFamily: FUT, fontWeight: 900, fontSize: G.fs2, letterSpacing: '-0.02em', whiteSpace: 'pre', color: '#0c0c0c', textRendering: 'geometricPrecision'}}>
									{LB.map((w, k) => {
										const at = SWAP - 1 + k * 2;
										const p = P(t, at, at + 10, LAND);
										return (
											<span key={k} style={{position: 'absolute', left: G.xb[k], top: 0, opacity: c01((t - at + 1) / 3), transform: `translateY(${((1 - p) * 48).toFixed(1)}px)`}}>
												{w}
												{k === 3 && und > 0.001 ? (
													<svg width={G.wK + 8} height={G.fs2 * 0.3} viewBox={`-4 ${-G.fs2 * 0.15} ${G.wK + 8} ${G.fs2 * 0.3}`} style={{position: 'absolute', left: -4, top: base2 + G.fs2 * 0.2, overflow: 'visible'}}>
														<path d={wavePath(G.wK, G.fs2 * 0.062, G.wK / 5.2, t * 0.24)} stroke="#12b866" strokeWidth={G.fs2 * 0.066} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - und} />
													</svg>
												) : null}
											</span>
										);
									})}
								</div>
								{small.map((st) => {
									const pop = POP_OVER_8(c01((t - SWAP + 1 - st.at) / 9));
									const size = mix(st.s0, st.s1, settle) * pop * (settle > 0.9 ? tw : 1);
									const spin = st.dir * (easeToDrift(t, SWAP, 5, 0.5, 7) - 30);
									return <Star key={st.id} id={`o5-st-${st.id}`} cx={WW / 2 + mix(st.x0, st.x1, settle)} cy={WH / 2 + mix(st.y0, st.y1, settle)} size={size} rot={spin} blur={st.blur} glow={10} />;
								})}
							</>
						) : null}
					</Cam>
				</AxisBlur>
			) : null}

			{/* sao tiền cảnh lệch nét: lớp gần ống kính (zoom mạnh hơn lớp chữ → parallax), xoay chậm dần, lướt ra khi punch-in */}
			{t >= SWAP - 1 ? (
				<AbsoluteFill style={{overflow: 'hidden'}}>
					{lay.big.map((b, i) => {
						const at = SWAP - 1.5 + i * 1.5;
						const pop = POP_OVER_8(c01((t - at) / 9));
						const spin = b[4] * (easeToDrift(t, SWAP, 5.5, 0.45, 8) - 34);
						const away = 1 + 0.006 * Math.max(0, t - SWAP);
						// vị trí tự nhiên trên màn hình (lệch tâm khung): lớp gần nên zoom/trượt mạnh hơn lớp chữ
						let sx = sFg * (b[0] * away - c9.x);
						let sy = sFg * (b[1] * away - c9.y);
						let size = b[2] * sFg * pop;
						let o = 1 - P(t, PUNCH[0] + 2, PUNCH[1] + 1, IN_OUT);
						let blur = Math.min(40, b[3] * sFg);
						if (i === 1) {
							// sao B không biến mất: về nằm ở góc dưới-phải làm tiền cảnh mờ suốt đoạn giữ, rồi lướt qua ống kính ở cú đẩy cuối
							const rush = 1 + 0.9 * c9.fin;
							const hold = Math.max(0, t - PUNCH[1]);
							sx = mix(sx, lay.peek[0] * VW + 0.7 * hold, c9.pz) * rush;
							sy = mix(sy, lay.peek[1] * VH + 0.5 * hold, c9.pz) * rush;
							size = mix(size, lay.peek[2], c9.pz) * (1 + 0.7 * c9.fin);
							o = 1 - 0.12 * c9.pz;
							blur = mix(blur, 24, c9.pz);
						}
						return <Star key={i} id={`o5-big-${i}`} cx={VW / 2 + sx} cy={VH / 2 + sy} size={size} rot={spin} blur={blur} o={o} glow={26} />;
					})}
				</AbsoluteFill>
			) : null}
		</AbsoluteFill>
	);
};

export const S8: React.FC = () => <Soft g={useCurrentFrame()} />;
export const S9: React.FC = () => <Soft g={useCurrentFrame() + S8N} />;

/* ───────────────────────── S12 · "Bạn cứ đi tiếp." trên nền trắng ───────────────────────── */
const W12 = [
	{w: 'Bạn cứ', at: 0},
	{w: 'đi', at: 8},
	{w: 'tiếp.', at: 15},
];
export const S12: React.FC = () => {
	const f = useCurrentFrame();
	const {VW, VH, land, L} = useFmt();
	const ok = useFontsReady();
	// cx: dời tâm dòng (khung dọc né cột nút bên phải của TikTok/Reels: chữ nằm trong x 100–940 lúc đọc)
	const lay = L({fs: 104, maxW: 0.76, in0: 150, drift: 1.7, out: 0.9, cx: 14}, {fs: 146, maxW: 0.62, in0: 240, drift: 2.6, out: 0.62, cx: 30});
	const m = useMemo(() => {
		const txt = W12.map((x) => x.w);
		let fs = lay.fs;
		let w = measure(txt.join(' '), 700, fs, -0.015);
		if (w > lay.maxW * VW) {
			fs = Math.floor((fs * lay.maxW * VW) / w);
			w = measure(txt.join(' '), 700, fs, -0.015);
		}
		return {fs, w, xs: txt.map((_, k) => (k ? measure(txt.slice(0, k).join(' ') + ' ', 700, fs, -0.015) : 0))};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [ok, land, VW]);
	// cả dòng: vào có đà (đang chạy sẵn ở f0) → trôi trái đều → tăng tốc quất ra trái
	const xAt = (ff: number) => lay.in0 * (1 - LAND(c01((ff + 1.5) / 11))) - lay.drift * ff - lay.out * VW * IN3(c01((ff - 28) / 9));
	const x = xAt(f);
	const v = x - xAt(f - 1);
	const lh = Math.round(m.fs * 1.3);
	return (
		<AbsoluteFill style={{background: '#fff'}}>
			<AxisBlur id="o5-whip12" sx={Math.abs(v) > 8 ? Math.min(34, 0.24 * Math.abs(v)) : 0}>
				<div style={{position: 'absolute', left: VW / 2 - m.w / 2 + lay.cx, top: VH / 2 - lh / 2, width: m.w, height: lh, lineHeight: `${lh}px`, fontFamily: FUT, fontWeight: 700, fontSize: m.fs, letterSpacing: '-0.015em', whiteSpace: 'pre', textRendering: 'geometricPrecision', transform: `translateX(${x.toFixed(1)}px) skewX(${Math.max(-9, Math.min(9, v * 0.05)).toFixed(2)}deg)`}}>
					{W12.map((it, k) => {
						const p = P(f, it.at, it.at + 8, LAND);
						const dark = P(f, it.at + 1, it.at + 7.5, IN_OUT);
						return (
							<span key={k} style={{position: 'absolute', left: m.xs[k], top: 0, opacity: c01((f - it.at + 2) / 2), color: gray(mix(178, 10, dark)), transform: `translateX(${((1 - p) * m.fs * 0.42).toFixed(1)}px)`}}>
								{it.w}
							</span>
						);
					})}
				</div>
			</AxisBlur>
		</AbsoluteFill>
	);
};
