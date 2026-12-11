// "KHÔNG COPY ĐƯỢC BẠN" v2 · agent o6 · S10 (tường chữ lặp — DOM phẳng) + S11 (vật treo 3D + chữ khổng lồ — three thật)
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {LAND} from '../../motion/easing';
import {IN_OUT_80, easeToDrift} from '../../motion/motion2';
import {Cam, FUT, P, WH, WW, c01, mix, rnd, useFmt} from './kit';
export {S11} from './s11_scene';

/* ───────────────────────── S10 · tường chữ "Cứ để họ sao chép" (37 frame) ─────────────────────────
 * Hợp đồng S9→S10: f0 tường đang lao về phía máy (scale 0.74 → 1.12, ease-out, nhanh nhất ở f0), nền #e2e2e2.
 * Phẳng 0° như ref. Chiều sâu = lệch nét theo hàng (tilt-shift) + cột lục nổi có bóng + điểm sáng giữa/góc tối + vệt sáng quét.
 * Nhịp: f0 lao vào (từ "in" rải rác) · f1/f5/f9 cột lục bật từ ngoài vào (nốt móc kép) · f18 (phách) punch nhẹ + vệt sáng · cắt cứng f37. */
const TOK = ['Cứ', 'để họ', 'sao chép'];
const HI = [0, 1, 2, 1, 0]; // hàng −2…+2 của cột giữa: Cứ / để họ / sao chép / để họ / Cứ
const G_AT = [1, 5, 9, 5, 1]; // frame bật lục của từng hàng (ngoài vào trong)
const hexMix = (a: string, b: string, t: number) => {
	const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
	const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
	return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * t)).join(',')})`;
};

/** ô giấy có hạt + xơ (seed cố định, dính vào tường) → data URL để lát nền */
const usePaperTile = () =>
	useMemo(() => {
		if (typeof document === 'undefined') return '';
		const n = 256;
		const c = document.createElement('canvas');
		c.width = c.height = n;
		const g = c.getContext('2d')!;
		const img = g.createImageData(n, n);
		for (let i = 0; i < n * n; i++) {
			const v = 196 + rnd(i, 7) * 59 - (rnd(i, 11) > 0.985 ? 46 : 0);
			img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
			img.data[i * 4 + 3] = 255;
		}
		g.putImageData(img, 0, 0);
		for (let i = 0; i < 26; i++) {
			const x = rnd(i, 21) * n;
			const y = rnd(i, 22) * n;
			const a = rnd(i, 23) * 6.28;
			const l = 6 + rnd(i, 24) * 22;
			g.beginPath();
			g.moveTo(x, y);
			g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
			g.strokeStyle = rnd(i, 25) < 0.5 ? 'rgba(120,120,116,.35)' : 'rgba(255,255,255,.5)';
			g.lineWidth = 1;
			g.stroke();
		}
		return c.toDataURL('image/png');
	}, []);

export const S10: React.FC = () => {
	const f = useCurrentFrame();
	const {L} = useFmt();
	const paper = usePaperTile();
	// MỘT bảng bố cục: dọc | ngang
	const lay = L(
		{half: 8, fs: 146, rh: 196, side: 4, rowW: 3200, s0: 0.74, s1: 1.12, gap: 54, blurK: 1.5, blurMax: 7, driftY: 0.7},
		{half: 6, fs: 102, rh: 134, side: 7, rowW: 4200, s0: 0.8, s1: 1.16, gap: 36, blurK: 1.7, blurMax: 5, driftY: 0.35},
	);
	// camera: lao vào (nhanh nhất ở f0) → trôi tiếp; phách f18: punch nhẹ
	const acc = Math.max(0, f - 23); // cuối cảnh: zoom tăng tốc dần → cắt cứng sang S11 khi đang lao tới
	const s = mix(lay.s0, lay.s1, LAND(c01(f / 15))) + 0.0022 * f + 0.05 * P(f, 16, 23, IN_OUT_80) + 0.00022 * acc * acc;
	const inBlur = 7 * (1 - P(f, 0, 5));
	const beat = P(f, 17, 26, LAND);
	const sweep = c01((f - 13) / 24);
	return (
		<AbsoluteFill style={{background: '#e2e2e2'}}>
			{/* điểm sáng giữa (giấy được rọi) — nằm DƯỚI chữ để lục vẫn đậm */}
			<AbsoluteFill style={{pointerEvents: 'none', background: `radial-gradient(ellipse 60% 46% at ${(50 + 3 * Math.sin(f / 19)).toFixed(2)}% 48%, rgba(255,255,255,.78), rgba(255,255,255,.3) 52%, rgba(255,255,255,0) 80%)`}} />
			<Cam s={s} y={-14 + f * lay.driftY} blur={inBlur}>
				{/* giấy: hạt + xơ dính vào tường (phóng theo máy) */}
				<div style={{position: 'absolute', left: WW / 2 - 2200, top: WH / 2 - 2000, width: 4400, height: 4000, backgroundImage: `url(${paper})`, backgroundSize: '384px 384px', mixBlendMode: 'multiply', opacity: 0.5}} />
				{Array.from({length: lay.half * 2 + 1}).map((_, idx) => {
					const r = idx - lay.half;
					const hi = Math.abs(r) <= 2;
					const tok = hi ? HI[r + 2] : (((r * 2 + 1) % 3) + 3) % 3;
					const dir = r % 2 === 0 ? 1 : -1;
					const slide = hi ? 0 : dir * (26 + easeToDrift(f, 0, 3.4, 1.2, 6));
					const blur = hi ? 0 : Math.min(lay.blurMax, (Math.abs(r) - 2) * lay.blurK);
					const far = c01((Math.abs(r) - 1) / (lay.half - 1));
					const grey = hexMix('#a3a3a0', '#c6c6c3', far);
					const left = Array.from({length: lay.side}, (_, j) => TOK[(tok - 1 - j + 300) % 3]).reverse();
					const right = Array.from({length: lay.side}, (_, j) => TOK[(tok + 1 + j) % 3]);
					const word = (w: string, c: number) => {
						const t0 = rnd(r * 31 + c + 400, 3) * 9 - 5.4; // ~60 % số từ đã có ở f0, còn lại "in" ra tới f4
						return (
							<span key={c} style={{display: 'inline-block', margin: `0 ${lay.gap / 2}px`, opacity: c01((f - t0) / 2)}}>
								{w}
							</span>
						);
					};
					const gOn = hi && f >= G_AT[r + 2];
					const gp = hi ? P(f, G_AT[r + 2], G_AT[r + 2] + 8, LAND) : 0;
					const gScale = gOn ? mix(1.13, 1.045, gp) + 0.03 * Math.sin(Math.PI * c01((f - 17) / 8)) * (1 - 0.4 * Math.abs(r)) + 0.0009 * Math.max(0, f - 18) : 1;
					return (
						<div
							key={r}
							style={{
								position: 'absolute',
								left: WW / 2 - lay.rowW / 2,
								top: WH / 2 + r * lay.rh - lay.rh / 2,
								width: lay.rowW,
								height: lay.rh,
								display: 'flex',
								alignItems: 'center',
								fontFamily: FUT,
								fontWeight: 700, // SFU Futura: 700 (Bold) là nét dày nhất của bộ — 900 (Heavy) mảnh hơn
								fontSize: lay.fs,
								lineHeight: `${lay.rh}px`,
								letterSpacing: '-0.02em',
								whiteSpace: 'nowrap',
								color: grey,
								transform: `translateX(${slide.toFixed(1)}px)`,
								filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : undefined,
							}}
						>
							<div style={{flex: '1 1 0', display: 'flex', justifyContent: 'flex-end', minWidth: 0}}>{left.map((w, j) => word(w, j))}</div>
							<div
								style={{
									flex: 'none',
									margin: `0 ${(lay.gap * 0.85).toFixed(0)}px`, // rộng hơn khe thường: từ lục phóng 4–5 % + có bóng, không được dính từ xám bên cạnh
									color: gOn ? hexMix('#35a060', '#0d5a2b', gp) : grey,
									opacity: hi ? 1 : c01((f - (rnd(r * 31 + 77, 3) * 9 - 4.2)) / 2),
									transform: `scale(${gScale.toFixed(4)})`,
									// cột lục NỔI khỏi tường: bóng mềm 2 lớp lớn dần theo nhịp
									filter: gOn ? `drop-shadow(0 ${(3 + 9 * gp + 5 * beat).toFixed(1)}px ${(5 + 13 * gp + 8 * beat).toFixed(1)}px rgba(6,40,18,${(0.2 + 0.08 * beat).toFixed(3)})) drop-shadow(0 1px 1px rgba(6,40,18,.25))` : undefined,
									position: 'relative',
									zIndex: 2,
								}}
							>
								{TOK[tok]}
							</div>
							<div style={{flex: '1 1 0', display: 'flex', justifyContent: 'flex-start', minWidth: 0}}>{right.map((w, j) => word(w, j + 40))}</div>
						</div>
					);
				})}
			</Cam>
			{/* mép trên/dưới rửa trắng nhẹ (hàng xa chìm vào sáng) */}
			<AbsoluteFill style={{pointerEvents: 'none', background: 'linear-gradient(180deg, rgba(240,240,238,.55) 0%, rgba(240,240,238,0) 16%, rgba(240,240,238,0) 84%, rgba(240,240,238,.55) 100%)'}} />
			{/* vệt sáng quét chéo 1 lần sau phách */}
			<AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'soft-light', opacity: 0.9 * Math.sin(Math.PI * sweep)}}>
				<div style={{position: 'absolute', inset: '-20%', background: 'linear-gradient(104deg, transparent 40%, rgba(255,255,255,.95) 50%, transparent 60%)', transform: `translateX(${mix(-70, 70, sweep).toFixed(1)}%)`, filter: 'blur(40px)'}} />
			</AbsoluteFill>
			{/* bốn góc tối như ref (giấy/màn chiếu được quay lại) */}
			<AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse 74% 70% at 50% 50%, rgba(0,0,0,0) 66%, rgba(18,20,18,.13) 86%, rgba(8,10,8,.4) 100%)', mixBlendMode: 'multiply'}} />
		</AbsoluteFill>
	);
};
