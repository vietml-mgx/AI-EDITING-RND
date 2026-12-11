// o1 · băng cảnh báo vàng-đen (chevron) dùng chung cho S1 (tiền cảnh lệch nét) và cú quét nối S1→S2.
// Tất cả là hàm thuần của frame/tham số; không có state.
import React from 'react';
import {useFmt} from './kit';

const YELLOW = '#F6C21A';
const BLACK = '#0c0c0b';

/** Hình băng dán: nền vàng, 2 viền đen, chevron đen chỉ dọc băng, xen tam giác cảnh báo. shade 0..1 = phần đầu băng chìm trong bóng (ngả cam nâu). */
export const TapeArt: React.FC<{w: number; h: number; id: string; shade?: number; shadeAt?: number; icons?: boolean}> = ({w, h, id, shade = 0, shadeAt = 0.45, icons = true}) => {
	const m = h * 0.045; // lề vàng ngoài viền
	const b = h * 0.1; // viền đen
	const y0 = m + b + h * 0.07;
	const y1 = h - y0;
	const ih = y1 - y0;
	const ym = h / 2;
	const t = ih * 0.52; // bề dày chevron
	const pitch = ih * 1.28;
	const n = Math.ceil(w / pitch) + 2;
	const chev: React.ReactNode[] = [];
	for (let i = -1; i < n; i++) {
		const x = i * pitch;
		if (icons && i % 7 === 3) {
			// tam giác cảnh báo
			const cx = x + pitch * 0.55;
			const r = ih * 0.5;
			chev.push(
				<g key={i}>
					<path d={`M${cx},${ym - r} L${cx + r * 1.08},${ym + r * 0.86} L${cx - r * 1.08},${ym + r * 0.86} Z`} fill={BLACK} />
					<rect x={cx - r * 0.08} y={ym - r * 0.38} width={r * 0.16} height={r * 0.62} fill={YELLOW} />
					<circle cx={cx} cy={ym + r * 0.52} r={r * 0.1} fill={YELLOW} />
				</g>,
			);
			continue;
		}
		chev.push(<path key={i} d={`M${x},${y0} L${x + t},${y0} L${x + t + ih / 2},${ym} L${x + t},${y1} L${x},${y1} L${x + ih / 2},${ym} Z`} fill={BLACK} />);
	}
	return (
		<svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{display: 'block'}}>
			<defs>
				<linearGradient id={`${id}-sh`} x1="0" x2="1" y1="0" y2="0">
					<stop offset="0" stopColor="#3a1402" stopOpacity={0.9 * shade} />
					<stop offset={Math.max(0.01, shadeAt - 0.02)} stopColor="#7a2c06" stopOpacity={0.78 * shade} />
					<stop offset={shadeAt} stopColor="#b84a0c" stopOpacity={0.5 * shade} />
					<stop offset={Math.min(0.99, shadeAt + 0.012)} stopColor="#ffb300" stopOpacity={0} />
					<stop offset="1" stopColor="#fff2a8" stopOpacity={0.16 * shade} />
				</linearGradient>
				<linearGradient id={`${id}-gl`} x1="0" x2="0" y1="0" y2="1">
					<stop offset="0" stopColor="#fff" stopOpacity={0.22} />
					<stop offset="0.35" stopColor="#fff" stopOpacity={0} />
					<stop offset="1" stopColor="#3a1a00" stopOpacity={0.3} />
				</linearGradient>
			</defs>
			<rect width={w} height={h} fill={YELLOW} />
			<rect y={m} width={w} height={b} fill={BLACK} />
			<rect y={h - m - b} width={w} height={b} fill={BLACK} />
			{chev}
			<rect width={w} height={h} fill={`url(#${id}-gl)`} />
			{shade > 0 ? <rect width={w} height={h} fill={`url(#${id}-sh)`} /> : null}
		</svg>
	);
};

/** matrix3d đưa hình chữ nhật (0,0)-(w,h) [transform-origin 0 0] vào tứ giác q = [TL, TR, BR, BL] (px màn hình). */
export const quadMatrix3d = (w: number, h: number, q: [number, number][]) => {
	const [x0, y0] = q[0];
	const [x1, y1] = q[1];
	const [x2, y2] = q[2];
	const [x3, y3] = q[3];
	const dx1 = x1 - x2;
	const dx2 = x3 - x2;
	const dx3 = x0 - x1 + x2 - x3;
	const dy1 = y1 - y2;
	const dy2 = y3 - y2;
	const dy3 = y0 - y1 + y2 - y3;
	const den = dx1 * dy2 - dx2 * dy1;
	if (Math.abs(den) < 1e-9) return null;
	const g = (dx3 * dy2 - dx2 * dy3) / den;
	const hh = (dx1 * dy3 - dx3 * dy1) / den;
	const a = x1 - x0 + g * x1;
	const b = x3 - x0 + hh * x3;
	const d = y1 - y0 + g * y1;
	const e = y3 - y0 + hh * y3;
	const n = (v: number) => (Number.isFinite(v) ? v.toFixed(8) : '0');
	return `matrix3d(${n(a / w)},${n(d / w)},0,${n(g / w)},${n(b / h)},${n(e / h)},0,${n(hh / h)},0,0,1,0,${n(x0)},${n(y0)},0,1)`;
};

/** Cú quét nối S1→S2: một dải băng vàng-đen rất gần ống kính (nhoè mạnh theo phương ngang) lướt từ phải sang trái.
 *  tau = số frame tính từ vết cắt (S1 dùng f − 73 < 0, S2 dùng f ≥ 0).
 *  Mép trái dải: xL = −0.3·tau·VW  → tau −2: phủ 40 % phải · tau −1: phủ 70 % · tau 0: phủ 75 % trái · tau 3: hết. */
export const WipeTape: React.FC<{tau: number}> = ({tau}) => {
	const {VW, VH, land} = useFmt();
	if (tau < -4.2 || tau > 3.2) return null;
	const Wb = VW * 0.75;
	const xL = VW * (-0.3 * tau);
	const ang = land ? -64 : -70;
	const th = Wb * Math.abs(Math.sin((ang * Math.PI) / 180));
	const len = Math.hypot(VW, VH) * 1.9;
	const cx = xL + Wb / 2;
	const pad = 260;
	return (
		<div style={{position: 'absolute', left: -pad, top: -pad, width: VW + 2 * pad, height: VH + 2 * pad, filter: 'url(#o1-wipe-blur)', pointerEvents: 'none'}}>
			<svg width={0} height={0} style={{position: 'absolute'}}>
				<filter id="o1-wipe-blur" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
					<feGaussianBlur stdDeviation={`${land ? 96 : 64} 22`} />
				</filter>
			</svg>
			<div style={{position: 'absolute', left: pad + cx - len / 2, top: pad + VH / 2 - th / 2, width: len, height: th, transform: `rotate(${ang}deg)`, boxShadow: '0 0 120px 40px rgba(0,0,0,.55)'}}>
				<TapeArt w={len} h={th} id="o1-wipe" shade={0.8} shadeAt={0.5} icons={false} />
			</div>
		</div>
	);
};
