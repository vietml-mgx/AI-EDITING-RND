// o1 · S2 — playlist là một TẤM VẬT THỂ nghiêng trong khoảng đen (DOM 2.5D nhiều tầng).
// Nhịp máy: toàn cảnh (vào bằng đà whip của S1) → punch vào chữ "Gu" (phách 2) → whip xuống/ngang sang danh sách (phách 3),
// tên bài 1–2 được gõ lại → bấm Play (phách 4) → máy duỗi thẳng, lao vào nút: frame cuối = nền đen + hình tròn mint 620 px.
import React, {useMemo} from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {IN_OUT_80} from '../../motion/motion2';
import {X_PATHS} from '../../motion/BrandXSvg';
import {FUT, MINT, OUT3, P, c01, mix, useFmt} from './kit';
import {WipeTape} from './s01_tape';

const TRACKS = ['Cứ để họ copy', 'Prompt của bạn', 'Công cụ của bạn', 'Bảng màu của bạn', 'Cả font của bạn', 'Cả trend bạn bắt', 'Cả caption của bạn'];
const ARTIST = 'AI Media Mastery';
const PERSP = 2000;
const BTN = 120; // đường kính nút Play (px panel)
const END_D = 620; // đường kính nút ở frame cuối (hợp đồng mối nối S2→S3)
const PRESS = 55;
const DIVE0 = 60;
const LASTF = 73;
const TYPE1 = 31; // frame bắt đầu gõ bài 1
const TYPE2 = 43;

type Key = {x: number; y: number; Z: number; rx: number; ry: number; rz: number};
type Lay2 = {
	PW: number;
	PH: number;
	cover: {x: number; y: number; s: number};
	title: {x: number; y: number; px: number};
	sub: {x: number; y: number};
	btn: {x: number; y: number}; // tâm nút Play
	head: {x: number; y: number; w: number};
	rows: {x: number; y: number; pitch: number; artistX: number | null};
	K0: Key;
	K1: Key;
	K2: Key;
	enter: {x: number; y: number; rz: number};
	late: {x: number; y: number; rz: number}; // trôi mỗi frame sau khi tới danh sách
	whipBlur: [number, number]; // hệ số nhoè theo trục khi whip sang danh sách
	band: number; // nửa bề dày dải nét (px màn hình theo chiều sâu)
};
const LAY_P: Lay2 = {
	PW: 1000,
	PH: 1960,
	cover: {x: 70, y: 110, s: 360},
	title: {x: 452, y: 150, px: 290},
	sub: {x: 462, y: 510},
	btn: {x: 130, y: 690},
	head: {x: 76, y: 800, w: 850},
	rows: {x: 76, y: 892, pitch: 138, artistX: null},
	K0: {x: 610, y: 600, Z: 0.9, rx: -42, ry: -12, rz: 27},
	K1: {x: 455, y: 390, Z: 1.42, rx: -30, ry: -9, rz: 20},
	K2: {x: 392, y: 1080, Z: 1.4, rx: -24, ry: -5, rz: 8},
	enter: {x: -760, y: -220, rz: 9},
	late: {x: -2.6, y: 1.6, rz: -0.5},
	whipBlur: [0.05, 0.3],
	band: 46,
};
const LAY_L: Lay2 = {
	PW: 2600,
	PH: 1440,
	cover: {x: 110, y: 120, s: 520},
	title: {x: 120, y: 650, px: 330},
	sub: {x: 136, y: 1070},
	btn: {x: 1220, y: 220},
	head: {x: 1160, y: 340, w: 1330},
	rows: {x: 1160, y: 430, pitch: 128, artistX: 1900},
	K0: {x: 1280, y: 640, Z: 0.6, rx: -30, ry: -12, rz: 13},
	K1: {x: 500, y: 575, Z: 1.0, rx: -24, ry: 12, rz: 10},
	K2: {x: 1690, y: 520, Z: 1.2, rx: -19, ry: -8, rz: 4},
	enter: {x: -1700, y: -120, rz: 6},
	late: {x: 2.2, y: 0.8, rz: -0.34},
	whipBlur: [0.3, 0.05],
	band: 130,
};

/** cú punch vào chữ "Gu": lấy đà ngắn rồi lao, đáp mềm đúng phách 2 */
const PUNCH = Easing.bezier(0.55, 0, 0.15, 1);
/** lao vào nút: nhanh ở giữa, còn đà ở frame cuối (không hãm về 0) nhưng chạm đích đúng frame cuối */
const DIVE_E = Easing.bezier(0.6, 0, 0.3, 1);
const dive = (f: number) => {
	if (f <= DIVE0) return 0;
	const span = LASTF - DIVE0 + 2.5;
	return Math.min(1, DIVE_E(c01((f - DIVE0) / span)) / DIVE_E((LASTF - DIVE0) / span));
};

type Cam2 = Key & {inn: number; a: number; b: number; c: number};
const camS2 = (f: number, K: Lay2): Cam2 => {
	const inn = 1 - P(f, 0, 10, OUT3);
	const a = P(f, 8, 19, PUNCH);
	const b = P(f, 27, 38, IN_OUT_80);
	const c = dive(f);
	const l0 = Math.max(0, f - 36);
	const late = 0.6 * l0 + 6 * (1 - Math.exp(-l0 / 6)); // trôi sau khi tới danh sách: nhanh rồi chậm dần (không đều tốc)
	const kick = f < PRESS ? 0 : Math.min(1, (f - PRESS + 1) / 2) * Math.exp(-(f - PRESS) / 3.2); // cú bấm Play: máy giật vào 1 nhịp
	const dr = Math.max(0, f - 16); // trôi sau cú punch
	const K2: Key = {x: K.K2.x + K.late.x * late, y: K.K2.y + K.late.y * late, Z: K.K2.Z * Math.exp(0.0026 * late + 0.045 * kick), rx: K.K2.rx + 0.06 * late, ry: K.K2.ry + 0.05 * late, rz: K.K2.rz + K.late.rz * late - 0.5 * kick};
	const K1: Key = {x: K.K1.x + 0.5 * dr, y: K.K1.y + 0.9 * dr, Z: K.K1.Z * Math.exp(0.0034 * dr), rx: K.K1.rx + 0.08 * dr, ry: K.K1.ry, rz: K.K1.rz - 0.2 * dr};
	const K0: Key = {x: K.K0.x + K.enter.x * inn, y: K.K0.y + K.enter.y * inn, Z: K.K0.Z * Math.exp(0.004 * f), rx: K.K0.rx, ry: K.K0.ry, rz: K.K0.rz + K.enter.rz * inn - 0.12 * f};
	const K3: Key = {x: K.btn.x, y: K.btn.y, Z: END_D / BTN, rx: 0, ry: 0, rz: 0};
	const lerp = (k: keyof Key) => {
		const log = k === 'Z';
		const v = (q: Key) => (log ? Math.log(q[k]) : q[k]);
		let r = mix(v(K0), v(K1), a);
		r = mix(r, v(K2), b);
		r = mix(r, v(K3), c);
		return log ? Math.exp(r) : r;
	};
	return {x: lerp('x'), y: lerp('y'), Z: lerp('Z'), rx: lerp('rx'), ry: lerp('ry'), rz: lerp('rz'), inn, a, b, c};
};

/** màu hex nhân độ sáng k (0..1) */
const shade = (hex: string, k: number) => `rgb(${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * k)).join(',')})`;
const sin = (d: number) => Math.sin((d * Math.PI) / 180);
const cos = (d: number) => Math.cos((d * Math.PI) / 180);
const typedN = (text: string, n: number) => Array.from(text.normalize('NFC')).slice(0, Math.max(0, Math.floor(n))).join('');

/** ô nhiễu giấy (data URL, tạo 1 lần) */
const usePaperNoise = () =>
	useMemo(() => {
		if (typeof document === 'undefined') return '';
		const n = 128;
		const c = document.createElement('canvas');
		c.width = c.height = n;
		const g = c.getContext('2d')!;
		const img = g.createImageData(n, n);
		for (let i = 0; i < n * n; i++) {
			let h = (i * 2654435761) >>> 0;
			h ^= h >>> 15;
			h = Math.imul(h, 0x2c1b3c6d);
			h ^= h >>> 12;
			const v = 170 + ((h >>> 0) % 86);
			img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
			img.data[i * 4 + 3] = 255;
		}
		g.putImageData(img, 0, 0);
		return c.toDataURL('image/png');
	}, []);

const Ico: React.FC<{d: string; size?: number; circle?: boolean; o?: number}> = ({d, size = 58, circle = false, o = 0.72}) => (
	<svg width={size} height={size} viewBox="0 0 24 24" style={{display: 'block'}}>
		{circle ? <circle cx={12} cy={12} r={10} stroke={`rgba(255,255,255,${o})`} strokeWidth={1.5} fill="none" /> : null}
		<path d={d} stroke={`rgba(255,255,255,${o})`} strokeWidth={1.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

export const S2: React.FC = () => {
	const f = useCurrentFrame();
	const {VW, VH, land, L} = useFmt();
	const K = L(LAY_P, LAY_L);
	const noise = usePaperNoise();
	const cam = camS2(f, K);
	const prev = f < 1 ? camS2(f + 1, K) : camS2(f - 1, K); // f0: lấy vận tốc của frame kế (đang whip vào)
	const {c} = cam;
	const zk = 1 - c; // độ nổi các tầng xẹp dần khi lao vào nút (để cỡ nút cuối chính xác)
	const dz = PERSP * (1 - 1 / cam.Z);

	// nhấn Play
	const pr = f - PRESS;
	// lún 0.86 (2 frame) → vọt 1.12 (4 frame) → về 1 (6 frame): một nhịp, không nảy lại
	const pressS = pr < 0 ? 1 : pr < 2 ? mix(1, 0.86, (pr + 1) / 2) : pr < 6 ? mix(0.86, 1.12, OUT3((pr - 1) / 4)) : mix(1.12, 1, P(pr, 5, 12, IN_OUT_80));
	const lit = c01((f - PRESS) / 3); // nút chuyển sang mint phẳng
	const ripple = c01((f - PRESS - 1) / 12);
	const playing = f > PRESS + 1;

	// điểm nét + vũng sáng (toạ độ panel)
	const rack = P(f, PRESS - 1, PRESS + 7, IN_OUT_80);
	const fx = mix(cam.x, K.btn.x, rack);
	const fy = mix(cam.y, K.btn.y, rack);
	const lx = mix(mix(K.title.x - 40, cam.x - 40, cam.b), K.btn.x, Math.max(rack * 0.6, c));
	const ly = mix(mix(K.cover.y + K.cover.s * 0.55, cam.y - 90, cam.b), K.btn.y, Math.max(rack * 0.6, c));
	const lr = mix(mix(mix(land ? 1700 : 1250, land ? 900 : 780, cam.a), land ? 760 : 640, cam.b), 240, c);
	const depth = (x: number, y: number) => (y - fy) * sin(cam.rx) - (x - fx) * sin(cam.ry) * cos(cam.rx);
	const blurOf = (x: number, y: number, k = 1) => {
		const s = Math.min(15, Math.max(0, (Math.abs(depth(x, y)) * cam.Z - K.band) * 0.034)) * k * (1 - c);
		return s / cam.Z;
	};
	const litOf = (x: number, y: number) => {
		const d2 = ((x - lx) / lr) ** 2 + ((y - ly) / (lr * 0.82)) ** 2;
		return mix(0.16, 1, Math.exp(-d2 * 1.15));
	};
	const fl = (b: number) => (b > 0.25 ? `blur(${b.toFixed(2)}px)` : undefined);
	const gone = 1 - c01((f - DIVE0 - 1) / 9); // mọi thứ trừ nút Play tan dần khi lao vào
	const faceK = (1 - c) ** 2.2; // độ sáng mặt tấm + cạnh: về 0 (đen tuyệt đối) đúng frame cuối
	const at = (x: number, y: number, z: number, extra?: React.CSSProperties): React.CSSProperties => ({position: 'absolute', left: x, top: y, transform: `translateZ(${(z * zk).toFixed(2)}px)`, ...extra});

	// nhoè chuyển động theo trục (whip vào, whip sang danh sách, lao vào nút)
	const vx = (cam.x - prev.x) * cam.Z;
	const vy = (cam.y - prev.y) * cam.Z;
	const mbK = (1 - c) ** 3 * (f > DIVE0 ? 0.35 : 1); // lao vào nút: gần như không nhoè (nút phải sắc ở frame cuối)
	const mbx = Math.min(46, Math.abs(vx) * (f < 12 ? 0.3 : K.whipBlur[0] + 0.12)) * mbK;
	const mby = Math.min(40, Math.abs(vy) * (f < 12 ? 0.12 : K.whipBlur[1] + 0.06)) * mbK;
	const mb = mbx > 0.8 || mby > 0.8;

	// bloom chữ/bìa mạnh lên ở cú punch
	const punch = 1 + 0.6 * (1 - P(f, 16, 26, OUT3)) * (f >= 12 ? 1 : 0);
	const coverLit = litOf(K.cover.x + K.cover.s / 2, K.cover.y + K.cover.s / 2);
	const titleLit = litOf(K.title.x + K.title.px * 0.6, K.title.y + K.title.px * 0.6);

	// gõ lại tên bài 1–2
	const n1 = (f - TYPE1) * 1.15;
	const n2 = (f - TYPE2) * 1.5;
	const len1 = Array.from(TRACKS[0]).length;
	const len2 = Array.from(TRACKS[1]).length;

	const coverCx = K.cover.x + K.cover.s / 2;
	const coverCy = K.cover.y + K.cover.s / 2;
	const coverB = blurOf(coverCx, coverCy, 0.8);
	const titleB = blurOf(K.title.x + 200, K.title.y + K.title.px * 0.6, 0.9);
	const btnB = blurOf(K.btn.x, K.btn.y) * (1 - rack);
	const sideCols = ['#5a6d69', '#465754', '#3a4946', '#303e3c', '#283533', '#212c2b', '#1b2524', '#161f1e', '#121a19', '#0f1515', '#0c1111', '#090d0d'];
	const R = land ? 64 : 56;
	const iconX = [116, 232, 340, 448, 546];

	return (
		<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
			<svg width={0} height={0} style={{position: 'absolute'}}>
				<filter id="o1-s2-mb" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
					<feGaussianBlur stdDeviation={`${mbx.toFixed(1)} ${mby.toFixed(1)}`} edgeMode="duplicate" />
				</filter>
				<filter id="o1-s2-sketch" x="-10%" y="-10%" width="120%" height="120%">
					<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={4} result="n" />
					<feDisplacementMap in="SourceGraphic" in2="n" scale={7} xChannelSelector="R" yChannelSelector="G" />
				</filter>
			</svg>
			<AbsoluteFill style={{perspective: PERSP, filter: mb ? 'url(#o1-s2-mb)' : undefined}}>
				<div
					style={{
						position: 'absolute',
						left: VW / 2,
						top: VH / 2,
						width: 0,
						height: 0,
						transformStyle: 'preserve-3d',
						transform: `translateZ(${dz.toFixed(2)}px) rotateZ(${cam.rz.toFixed(3)}deg) rotateX(${cam.rx.toFixed(3)}deg) rotateY(${cam.ry.toFixed(3)}deg) translate3d(${(-cam.x).toFixed(2)}px, ${(-cam.y).toFixed(2)}px, 0)`,
					}}
				>
					{/* cạnh dày của tấm (xếp lát) */}
					{c < 0.999
						? sideCols.map((col, i) => (
								<div key={i} style={at(0, 0, -(i + 1) * 4.2, {width: K.PW, height: K.PH, borderRadius: R, background: shade(col, faceK)})} />
							))
						: null}
					{/* mặt tấm: vũng sáng + phần còn lại chìm vào đen (luôn đặc: lao vào nút thì tối dần về đen, không mờ dần) */}
					{c < 0.999 ? (
						<div
							style={at(0, 0, 0, {
								width: K.PW,
								height: K.PH,
								borderRadius: R,
								overflow: 'hidden',
								background: `radial-gradient(ellipse ${lr * 1.25}px ${lr}px at ${lx.toFixed(0)}px ${ly.toFixed(0)}px, #2c3d3a 0%, #1b2927 20%, #101918 46%, #070b0b 78%, #040606 100%)`,
								boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,.09), inset 0 2px 0 rgba(255,255,255,.14)',
							})}
						>
							{/* vệt phản chiếu trượt chậm trên mặt kính */}
							<div style={{position: 'absolute', inset: 0, background: 'linear-gradient(112deg, transparent 38%, rgba(190,230,225,.055) 47%, rgba(190,230,225,.02) 53%, transparent 60%)', backgroundSize: '220% 100%', backgroundPosition: `${(110 - f * 1.5).toFixed(1)}% 0`}} />
							<div style={{position: 'absolute', inset: 0, backgroundImage: `url(${noise})`, opacity: 0.05, mixBlendMode: 'overlay'}} />
							{/* lao vào nút: mặt tấm tối dần về đen, chỉ còn nút sáng */}
							{c > 0 ? <div style={{position: 'absolute', inset: 0, background: '#000', opacity: 1 - faceK}} /> : null}
						</div>
					) : null}

					{gone > 0.01 ? (
						<div style={{position: 'absolute', left: 0, top: 0, transformStyle: 'preserve-3d', opacity: 1}}>
							{/* bóng bìa đổ lên tấm */}
							<div style={at(K.cover.x + 34, K.cover.y + 58, 1, {width: K.cover.s, height: K.cover.s, background: 'rgba(0,0,0,.85)', filter: 'blur(34px)', transform: `translateZ(${zk.toFixed(2)}px) rotate(-6deg)`, opacity: gone})} />
							{/* quầng bloom của bìa */}
							<div style={at(K.cover.x - 60, K.cover.y - 60, 2, {width: K.cover.s + 120, height: K.cover.s + 120, borderRadius: '30%', background: `radial-gradient(closest-side, rgba(235,245,240,${(0.2 * coverLit * punch).toFixed(3)}), transparent)`, filter: 'blur(26px)', opacity: gone})} />
							{/* bìa album: giấy dày nổi khỏi tấm */}
							{[0, 1, 2, 3].map((i) => (
								<div key={i} style={at(K.cover.x, K.cover.y, 54 + i * 5, {width: K.cover.s, height: K.cover.s, background: i < 3 ? ['#77736a', '#8f8b81', '#aaa69b'][i] : undefined, transform: `translateZ(${((54 + i * 5) * zk).toFixed(2)}px) rotate(-6deg)`, opacity: gone, filter: fl(coverB)})}>
									{i === 3 ? (
										<div style={{position: 'absolute', inset: 0, background: `linear-gradient(135deg, #f7f4ec, #e4e0d5)`, boxShadow: 'inset 0 2px 0 rgba(255,255,255,.9), inset 0 -3px 8px rgba(0,0,0,.08)', filter: `brightness(${mix(0.42, 1.06, coverLit).toFixed(3)})`, overflow: 'hidden'}}>
											<div style={{position: 'absolute', inset: 0, backgroundImage: `url(${noise})`, opacity: 0.5, mixBlendMode: 'multiply'}} />
											{/* "Gu" kiểu phác chì: Futura Heavy chỉ nét + gạch chéo */}
											<div style={{position: 'absolute', left: 0, right: 0, top: K.cover.s * 0.1, textAlign: 'center', filter: 'url(#o1-s2-sketch)'}}>
												<span
													style={{
														fontFamily: FUT,
														fontWeight: 900,
														fontSize: K.cover.s * 0.52,
														lineHeight: 1.25,
														letterSpacing: '-0.02em',
														WebkitTextStroke: `${(K.cover.s * 0.008).toFixed(1)}px #2b2b2e`,
														backgroundImage: 'repeating-linear-gradient(-52deg, rgba(40,40,44,.78) 0 1.6px, transparent 1.6px 7px)',
														WebkitBackgroundClip: 'text',
														backgroundClip: 'text',
														color: 'transparent',
													}}
												>
													Gu
												</span>
											</div>
											<svg width={K.cover.s * 0.1} height={K.cover.s * 0.1} viewBox="-50 -50 100 100" style={{position: 'absolute', left: K.cover.s * 0.08, bottom: K.cover.s * 0.07, opacity: 0.8}}>
												{X_PATHS.map((d, i2) => (
													<path key={i2} d={d} fill="#2b2b2e" />
												))}
											</svg>
											<div style={{position: 'absolute', right: K.cover.s * 0.08, bottom: K.cover.s * 0.085, width: K.cover.s * 0.3, height: 2, background: 'rgba(43,43,46,.55)'}} />
											<div style={{position: 'absolute', right: K.cover.s * 0.08, bottom: K.cover.s * 0.12, width: K.cover.s * 0.18, height: 2, background: 'rgba(43,43,46,.4)'}} />
										</div>
									) : null}
								</div>
							))}
							{/* tiêu đề lớn */}
							<div
								style={at(K.title.x, K.title.y, 22, {
									fontFamily: FUT,
									fontWeight: 900,
									fontSize: K.title.px,
									lineHeight: 1.25,
									letterSpacing: '-0.03em',
									color: `rgba(255,255,255,${mix(0.3, 1, titleLit).toFixed(3)})`,
									textShadow: `0 0 ${22 * punch}px rgba(255,255,255,${(0.5 * titleLit).toFixed(3)}), 0 0 ${70 * punch}px rgba(235,255,250,${(0.32 * titleLit).toFixed(3)}), 0 0 ${160 * punch}px rgba(220,255,245,${(0.2 * titleLit).toFixed(3)})`,
									whiteSpace: 'nowrap',
									opacity: gone,
									filter: fl(titleB),
								})}
							>
								Gu
							</div>
							{/* dòng phụ có avatar */}
							<div style={at(K.sub.x, K.sub.y, 10, {display: 'flex', alignItems: 'center', gap: 14, whiteSpace: 'nowrap', opacity: gone * mix(0.35, 1, litOf(K.sub.x + 150, K.sub.y)), filter: fl(blurOf(K.sub.x + 150, K.sub.y + 20))})}>
								<div style={{width: 42, height: 42, borderRadius: '50%', background: '#04181c', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.12)'}}>
									<svg width={24} height={24} viewBox="-50 -50 100 100">
										{X_PATHS.map((d, i2) => (
											<path key={i2} d={d} fill={MINT} />
										))}
									</svg>
								</div>
								<span style={{fontFamily: FUT, fontWeight: 400, fontSize: 31, lineHeight: 1.3, color: 'rgba(255,255,255,.72)'}}>MagentX · danh sách phát</span>
							</div>
							{/* hàng nút phụ */}
							<div style={at(K.btn.x, K.btn.y, 14, {opacity: gone * mix(0.3, 1, litOf(K.btn.x + 300, K.btn.y)), filter: fl(blurOf(K.btn.x + 300, K.btn.y))})}>
								{/* thumbnail: tấm poster cam của S1 */}
								<div style={{position: 'absolute', left: iconX[0] - 43, top: -43, width: 86, height: 86, borderRadius: 12, background: 'linear-gradient(150deg,#ee5f24,#d2440f)', border: '3px solid rgba(255,255,255,.9)', boxSizing: 'border-box', transform: 'rotate(5deg)', boxShadow: '0 10px 22px rgba(0,0,0,.55)', overflow: 'hidden'}}>
									<div style={{position: 'absolute', left: 14, top: 14, width: 40, height: 8, background: '#1a0c05'}} />
									<div style={{position: 'absolute', left: 14, top: 27, width: 52, height: 13, background: '#1a0c05'}} />
									<div style={{position: 'absolute', left: 14, top: 45, width: 44, height: 8, background: '#1a0c05'}} />
								</div>
								<div style={{position: 'absolute', left: iconX[1] - 29, top: -29}}>
									<Ico d="M3 7h3.2c1.7 0 2.6 0.8 3.6 2.4l2.4 5.2c1 1.6 1.9 2.4 3.6 2.4H21M21 17l-2.6 -2.4M21 17l-2.6 2.4M3 17h3.2c1.2 0 2 -0.4 2.7 -1.3M21 7h-5.2c-1.2 0 -2 0.4 -2.7 1.3M21 7l-2.6 -2.4M21 7l-2.6 2.4" />
								</div>
								<div style={{position: 'absolute', left: iconX[2] - 29, top: -29}}>
									<Ico circle d="M12 7.5v9M7.5 12h9" />
								</div>
								<div style={{position: 'absolute', left: iconX[3] - 29, top: -29}}>
									<Ico circle d="M12 7v9M8.2 12.6L12 16.2l3.8 -3.6" />
								</div>
								<div style={{position: 'absolute', left: iconX[4] - 29, top: -29}}>
									<svg width={58} height={58} viewBox="0 0 24 24">
										{[6, 12, 18].map((x) => (
											<circle key={x} cx={x} cy={12} r={1.5} fill="rgba(255,255,255,.72)" />
										))}
									</svg>
								</div>
							</div>
							{/* đầu bảng */}
							<div style={at(K.head.x, K.head.y, 0, {width: K.head.w, opacity: gone * mix(0.25, 1, litOf(K.head.x + 200, K.head.y)), filter: fl(blurOf(K.head.x + 300, K.head.y + 20))})}>
								<div style={{fontFamily: FUT, fontWeight: 400, fontSize: 28, lineHeight: 1.3, color: 'rgba(255,255,255,.5)', whiteSpace: 'nowrap'}}>
									<span style={{display: 'inline-block', width: 94, paddingLeft: 12, boxSizing: 'border-box'}}>#</span>
									Tiêu đề
								</div>
								<div style={{height: 2, marginTop: 14, background: 'linear-gradient(90deg, rgba(255,255,255,.2), rgba(255,255,255,.05))'}} />
							</div>
							{/* danh sách bài */}
							{TRACKS.map((tr, i) => {
								const ry = K.rows.y + i * K.rows.pitch;
								const cy = ry + K.rows.pitch * 0.42;
								const rowLit = litOf(K.rows.x + 360, cy);
								const far = 1 - c01((cy - fy - 260) / 640) * 0.8; // hàng dưới chìm dần
								const on = i === 0;
								const isTyped = i < 2;
								const text = i === 0 ? typedN(tr, n1) : i === 1 ? typedN(tr, n2) : '';
								const rest = isTyped ? tr.normalize('NFC').slice(text.length) : tr;
								const hot = isTyped && text.length > 0 ? 1 : 0;
								const caret = (i === 0 && f >= TYPE1 - 1 && f < TYPE2 - 1) || (i === 1 && f >= TYPE2 - 1 && n2 < len2 + 9);
								const sc = isTyped ? 1 + 0.12 * (i === 0 ? c01((f - TYPE1) / 5) : c01((f - TYPE2) / 5)) : 1;
								const o = gone * far * mix(0.2, 1, rowLit);
								const b = blurOf(K.rows.x + 360, cy);
								return (
									<div key={tr} style={at(K.rows.x, ry, hot ? 8 : 0, {width: K.head.w, height: K.rows.pitch, opacity: o, filter: fl(b)})}>
										<div style={{position: 'absolute', left: 12, top: K.rows.pitch * 0.2, width: 70, fontFamily: FUT, fontWeight: 400, fontSize: 36, lineHeight: 1.3, color: on && playing ? MINT : 'rgba(255,255,255,.5)'}}>
											{i === 0 && playing ? (
												<span style={{display: 'inline-flex', alignItems: 'flex-end', gap: 5, height: 36}}>
													{[0, 1, 2].map((k) => (
														<span key={k} style={{display: 'inline-block', width: 6, height: 10 + 22 * (0.5 + 0.5 * Math.sin(f * (1.5 + k * 0.45) + k * 2.1)), background: MINT, borderRadius: 2}} />
													))}
												</span>
											) : (
												i + 1
											)}
										</div>
										<div style={{position: 'absolute', left: 94, top: K.rows.artistX ? K.rows.pitch * 0.12 : 0, transformOrigin: '0 60%', transform: `scale(${sc.toFixed(4)})`, fontFamily: FUT, fontWeight: 700, fontSize: 54, lineHeight: 1.3, letterSpacing: '-0.015em', whiteSpace: 'pre', color: 'rgba(255,255,255,.7)'}}>
											{/* phần đã "gõ lại": trắng, sáng, có quầng; phần còn lại vẫn mờ như các bài khác */}
											{text ? <span style={{color: '#fff', textShadow: '0 0 18px rgba(255,255,255,.42), 0 0 46px rgba(220,255,245,.24)'}}>{text}</span> : null}
											{caret ? (
												<span style={{display: 'inline-block', width: 0, height: 0, position: 'relative'}}>
													<span style={{position: 'absolute', left: 1, top: -44, width: 4, height: 52, background: MINT, boxShadow: `0 0 12px ${MINT}`, opacity: (i === 0 && n1 < len1) || (i === 1 && n2 < len2) || Math.floor(f / 5) % 2 === 0 ? 1 : 0.15}} />
												</span>
											) : null}
											{rest ? <span style={{opacity: isTyped && caret ? 0.55 : 1}}>{rest}</span> : null}
										</div>
										<div
											style={
												K.rows.artistX
													? {position: 'absolute', left: K.rows.artistX - K.rows.x, top: K.rows.pitch * 0.25, fontFamily: FUT, fontWeight: 400, fontSize: 31, lineHeight: 1.3, color: 'rgba(255,255,255,.46)', whiteSpace: 'nowrap'}
													: {position: 'absolute', left: 96, top: 72 + (isTyped ? 5 * (sc - 1) * 8 : 0), fontFamily: FUT, fontWeight: 400, fontSize: 30, lineHeight: 1.3, color: 'rgba(255,255,255,.46)', whiteSpace: 'nowrap'}
											}
										>
											{ARTIST}
										</div>
									</div>
								);
							})}
						</div>
					) : null}

					{/* nút Play — nhân vật của cú nối sang S3 */}
					<div style={at(K.btn.x, K.btn.y, 20, {width: 0, height: 0, filter: fl(btnB)})}>
						{/* quầng + ripple khi bấm */}
						{f >= PRESS && c < 1 ? <div style={{position: 'absolute', left: -BTN * 1.4, top: -BTN * 1.4, width: BTN * 2.8, height: BTN * 2.8, borderRadius: '50%', background: `radial-gradient(closest-side, rgba(0,247,169,${(0.42 * lit * (1 - c)).toFixed(3)}), transparent)`}} /> : null}
						{ripple > 0 && ripple < 1 ? <div style={{position: 'absolute', left: -BTN / 2, top: -BTN / 2, width: BTN, height: BTN, borderRadius: '50%', boxSizing: 'border-box', border: `${(5 * (1 - ripple) + 1).toFixed(1)}px solid ${MINT}`, transform: `scale(${mix(1, 2.5, OUT3(ripple)).toFixed(3)})`, opacity: 1 - ripple}} /> : null}
						<div style={{position: 'absolute', left: -BTN / 2, top: -BTN / 2, width: BTN, height: BTN, borderRadius: '50%', transform: `scale(${pressS.toFixed(4)})`, background: lit >= 1 ? MINT : '#17b062', boxShadow: c > 0.6 ? undefined : `0 ${10 * (1 - c)}px ${26 * (1 - c)}px rgba(0,0,0,${(0.55 * (1 - c)).toFixed(2)})`, overflow: 'hidden'}}>
							<div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 36% 28%, #7df0b4, #1fbf6e 62%, #129455 100%)', opacity: 1 - lit}} />
							<div style={{position: 'absolute', inset: 0, background: MINT, opacity: lit}} />
							{(() => {
								const h = (200 * BTN) / END_D; // tam giác cao 200 px ở frame cuối
								const w = (h * Math.sqrt(3)) / 2;
								return (
									<svg width={BTN} height={BTN} viewBox={`${-BTN / 2} ${-BTN / 2} ${BTN} ${BTN}`} style={{position: 'absolute', left: 0, top: 0}}>
										<path d={`M${(-w / 3).toFixed(3)},${(-h / 2).toFixed(3)} L${((2 * w) / 3).toFixed(3)},0 L${(-w / 3).toFixed(3)},${(h / 2).toFixed(3)} Z`} fill="#04211c" />
									</svg>
								);
							})()}
						</div>
					</div>
				</div>
			</AbsoluteFill>
			{/* lớp phủ ngoài camera: đáy khung chìm vào đen + viền tối (tan khi lao vào nút) */}
			<AbsoluteFill style={{pointerEvents: 'none', opacity: (1 - c) * mix(1, 0.55, cam.b), background: land ? 'linear-gradient(90deg, rgba(0,0,0,.5) 0%, transparent 22%, transparent 70%, rgba(0,0,0,.72) 100%)' : 'linear-gradient(180deg, rgba(0,0,0,.35) 0%, transparent 16%, transparent 58%, rgba(0,0,0,.86) 100%)'}} />
			<AbsoluteFill style={{pointerEvents: 'none', opacity: 1 - c, background: 'radial-gradient(ellipse at 50% 50%, transparent 52%, rgba(0,0,0,.6) 100%)'}} />
			<WipeTape tau={f} />
		</AbsoluteFill>
	);
};
