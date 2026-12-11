// S5 · MÀN KHOÁ điện thoại vẽ bằng canvas 2D (làm texture cho mặt kính). Hàm thuần của frame.
// Canvas LOCK_W × LOCK_H phủ TOÀN BỘ mặt kính (kể cả viền đen quanh màn hình).
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {X_PATHS} from '../../motion/BrandXSvg';
import {POP_OVER_8} from '../../motion/motion2';
import {P, c01, rnd} from './kit';
import {font, useFonts} from './kit3d';

export const LOCK_W = 1024;
export const LOCK_H = 2170;
const BZ = 22; // viền đen quanh màn hình (px)
const RD = 150; // bán kính bo màn hình

/** mốc thời gian dùng chung với cảnh */
export const T_WAKE = 17.5; // màn hình "thức dậy" (phách 1 = f18.4)
export const T_NOTI = 35.5; // thông báo rơi xuống (phách 2 = f36.7)

type G = CanvasRenderingContext2D;

/* ── số đồng hồ: nét đều, kéo cao như màn khoá của ref (vẽ path, không ép font) ── */
const strokeDigit = (g: G, ch: string, x: number, y: number, h: number, sw: number): number => {
	const hw = sw / 2;
	g.beginPath();
	if (ch === '1') {
		const w = 108;
		const sx = x + w - hw;
		g.moveTo(sx, y);
		g.lineTo(sx, y + h);
		g.moveTo(sx - sw * 0.12, y + hw * 1.0);
		g.lineTo(x + hw * 0.35, y + h * 0.128);
		g.stroke();
		return w;
	}
	if (ch === '5') {
		const w = 190;
		const rx = (w - sw) / 2;
		const cx = x + hw + rx;
		const cy1 = y + h * 0.4 + hw + rx;
		const cy2 = y + h - hw - rx;
		g.moveTo(x + w - 6, y + hw);
		g.lineTo(x + hw + 16, y + hw);
		g.lineTo(x + hw, cy1);
		g.arc(cx, cy1, rx, Math.PI, Math.PI * 2);
		g.lineTo(cx + rx, cy2);
		g.arc(cx, cy2, rx, 0, Math.PI * 0.86);
		g.stroke();
		return w;
	}
	if (ch === '4') {
		const w = 210;
		const sx = x + w * 0.715;
		const by = y + h * 0.72;
		g.moveTo(sx, y + h);
		g.lineTo(sx, y + hw * 0.5);
		g.lineTo(x + hw * 0.95, by);
		g.lineTo(x + w + 2, by);
		g.stroke();
		return w;
	}
	// dấu hai chấm
	const w = 52;
	g.arc(x + w / 2, y + h * 0.375, sw * 0.6, 0, Math.PI * 2);
	g.moveTo(x + w / 2 + sw * 0.6, y + h * 0.76);
	g.arc(x + w / 2, y + h * 0.76, sw * 0.6, 0, Math.PI * 2);
	g.fill();
	return w;
};
const CLOCK = '11:54';
const clockWidth = (gap: number) => {
	const ws: Record<string, number> = {'1': 108, '5': 190, '4': 210, ':': 52};
	return CLOCK.split('').reduce((a, c) => a + ws[c], 0) + gap * (CLOCK.length - 1);
};
const drawClock = (g: G, cx: number, y: number, h: number) => {
	const gap = 34;
	const sw = 46;
	const tw = clockWidth(gap);
	const gr = g.createLinearGradient(0, y, 0, y + h);
	gr.addColorStop(0, 'rgba(226,228,236,0.34)');
	gr.addColorStop(0.5, 'rgba(232,234,240,0.46)');
	gr.addColorStop(1, 'rgba(250,250,252,0.66)');
	g.save();
	g.strokeStyle = gr;
	g.fillStyle = gr;
	g.lineWidth = sw;
	g.lineJoin = 'miter';
	g.miterLimit = 3;
	g.lineCap = 'butt';
	let x = cx - tw / 2;
	for (const ch of CLOCK) x += strokeDigit(g, ch, x, y, h, sw) + gap;
	g.restore();
};

/* ── sticker bong bóng lời thoại: chữ Futura Heavy nghiêng, từng chữ lệch nhẹ cho ra chất viết tay ── */
const STK = [
	[0.14, 0.04],
	[0.58, 0.0],
	[0.96, 0.11],
	[1.0, 0.5],
	[0.9, 0.78],
	[0.52, 0.84],
	[0.36, 1.0],
	[0.35, 0.83],
	[0.08, 0.77],
	[0.0, 0.38],
];
const drawSticker = (g: G, cx: number, cy: number, s: number) => {
	const w = 560;
	const h = 600;
	g.save();
	g.translate(cx, cy);
	g.rotate((-5 * Math.PI) / 180);
	g.scale(s, s);
	g.beginPath();
	STK.forEach(([px, py], i) => (i ? g.lineTo((px - 0.5) * w, (py - 0.5) * h) : g.moveTo((px - 0.5) * w, (py - 0.5) * h)));
	g.closePath();
	const gr = g.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
	gr.addColorStop(0, '#fbf5e4');
	gr.addColorStop(1, '#ece2c8');
	g.fillStyle = gr;
	g.fill();
	// chữ
	const px = 100;
	const lh = px * 1.3;
	const lines = ['KHÔNG.', 'MÌNH', 'THẮNG.'];
	g.font = font(900, px, 'SFU Futura', true);
	g.fillStyle = '#141311';
	g.textBaseline = 'alphabetic';
	g.textAlign = 'left';
	lines.forEach((ln, li) => {
		const chars = Array.from(ln.normalize('NFC'));
		const ws = chars.map((c) => g.measureText(c).width + 3);
		const tw = ws.reduce((a, b) => a + b, 0);
		let x = -tw / 2 - 6 + (li === 1 ? 8 : 0);
		const y = -h * 0.5 + h * 0.4 + (li - 1) * lh + px * 0.36 - 8;
		chars.forEach((c, i) => {
			const k = li * 10 + i;
			g.save();
			g.translate(x + ws[i] / 2, y + (rnd(k, 31) - 0.5) * 9);
			g.rotate(((rnd(k, 32) - 0.5) * 6 * Math.PI) / 180);
			g.fillText(c, -ws[i] / 2, 0);
			g.restore();
			x += ws[i];
		});
	});
	g.restore();
};

/* ── thông báo MagentX ── */
const drawNoti = (g: G, cx: number, cy: number, f: number) => {
	if (f < T_NOTI) return;
	const n = POP_OVER_8(c01((f - T_NOTI) / 10));
	const a = c01((f - T_NOTI) / 3);
	const w = 908;
	const h = 204;
	g.save();
	g.translate(cx, cy - (1 - n) * 120);
	g.scale(0.8 + 0.2 * n, 0.8 + 0.2 * n);
	g.globalAlpha = a;
	g.shadowColor = 'rgba(0,0,0,0.5)';
	g.shadowBlur = 54;
	g.shadowOffsetY = 24;
	g.fillStyle = 'rgba(246,246,248,0.992)';
	g.beginPath();
	g.roundRect(-w / 2, -h / 2, w, h, 56);
	g.fill();
	g.shadowColor = 'transparent';
	// icon app: ô tối + chữ X MagentX (3 mảnh)
	const ic = 132;
	const ix = -w / 2 + 36;
	g.fillStyle = '#04181c';
	g.beginPath();
	g.roundRect(ix, -ic / 2, ic, ic, 34);
	g.fill();
	g.save();
	g.translate(ix + ic / 2, 0);
	g.scale(0.84, 0.84);
	g.fillStyle = '#00F7A9';
	for (const d of X_PATHS) g.fill(new Path2D(d));
	g.restore();
	// chữ
	const tx = ix + ic + 30;
	g.textAlign = 'left';
	g.textBaseline = 'alphabetic';
	g.fillStyle = '#101012';
	g.font = font(700, 50);
	g.fillText('MagentX', tx, -16);
	g.fillStyle = '#38383c';
	g.font = font(400, 47);
	g.fillText('Gu của bạn là của bạn.', tx, 52);
	g.fillStyle = '#8c8c92';
	g.font = font(400, 34);
	g.textAlign = 'right';
	g.fillText('bây giờ', w / 2 - 40, -36);
	g.restore();
};

/* ── icon nhỏ (vẽ path: Futura không có ký hiệu) ── */
const drawStatus = (g: G, y: number) => {
	g.save();
	g.fillStyle = 'rgba(255,255,255,0.92)';
	g.strokeStyle = 'rgba(255,255,255,0.92)';
	// sóng
	let x = 742;
	for (let i = 0; i < 4; i++) {
		const bh = 12 + i * 7;
		g.beginPath();
		g.roundRect(x + i * 14, y + 16 - bh, 9, bh, 2.5);
		g.fill();
	}
	// wifi
	x = 836;
	g.lineWidth = 6.5;
	g.lineCap = 'round';
	for (let i = 0; i < 3; i++) {
		g.beginPath();
		g.arc(x, y + 14, 9 + i * 11, Math.PI * 1.25, Math.PI * 1.75);
		g.stroke();
	}
	g.beginPath();
	g.arc(x, y + 13, 4.5, 0, Math.PI * 2);
	g.fill();
	// pin
	x = 884;
	g.lineWidth = 3;
	g.globalAlpha = 0.55;
	g.beginPath();
	g.roundRect(x, y - 14, 62, 30, 9);
	g.stroke();
	g.globalAlpha = 1;
	g.beginPath();
	g.roundRect(x + 5, y - 9, 44, 20, 5);
	g.fill();
	g.beginPath();
	g.roundRect(x + 65, y - 5, 5, 12, 2);
	g.fill();
	g.restore();
};
const drawButtons = (g: G, y: number) => {
	const r = 66;
	for (const [bx, kind] of [
		[150, 0],
		[LOCK_W - 150, 1],
	] as const) {
		g.save();
		g.translate(bx, y);
		g.fillStyle = 'rgba(255,255,255,0.15)';
		g.beginPath();
		g.arc(0, 0, r, 0, Math.PI * 2);
		g.fill();
		g.fillStyle = 'rgba(255,255,255,0.95)';
		if (kind === 0) {
			// đèn pin
			g.beginPath();
			g.moveTo(-19, -34);
			g.lineTo(19, -34);
			g.lineTo(19, -20);
			g.lineTo(10, -8);
			g.lineTo(10, 30);
			g.quadraticCurveTo(10, 36, 4, 36);
			g.lineTo(-4, 36);
			g.quadraticCurveTo(-10, 36, -10, 30);
			g.lineTo(-10, -8);
			g.lineTo(-19, -20);
			g.closePath();
			g.fill();
			g.fillStyle = 'rgba(20,20,24,0.9)';
			g.beginPath();
			g.roundRect(-3.5, 2, 7, 15, 3.5);
			g.fill();
		} else {
			// máy ảnh
			g.beginPath();
			g.roundRect(-34, -20, 68, 46, 10);
			g.fill();
			g.beginPath();
			g.roundRect(-14, -30, 28, 14, 5);
			g.fill();
			g.fillStyle = 'rgba(20,20,24,0.92)';
			g.beginPath();
			g.arc(0, 3, 13.5, 0, Math.PI * 2);
			g.fill();
			g.fillStyle = 'rgba(255,255,255,0.95)';
			g.beginPath();
			g.arc(0, 3, 7, 0, Math.PI * 2);
			g.fill();
		}
		g.restore();
	}
};

/** Vẽ toàn bộ màn khoá tại frame f. */
export const drawLock = (g: G, f: number) => {
	const W = LOCK_W;
	const H = LOCK_H;
	const wake = P(f, T_WAKE, T_WAKE + 5); // màn hình "thức dậy" đúng phách 1, trước khi thông báo tới
	g.fillStyle = '#040405';
	g.fillRect(0, 0, W, H);
	g.save();
	g.beginPath();
	g.roundRect(BZ, BZ, W - 2 * BZ, H - 2 * BZ, RD);
	g.clip();
	// nền
	const bg = g.createLinearGradient(0, 0, W * 0.4, H);
	bg.addColorStop(0, '#24242b');
	bg.addColorStop(0.5, '#15151a');
	bg.addColorStop(1, '#0b0b0e');
	g.fillStyle = bg;
	g.fillRect(0, 0, W, H);
	const halo = g.createRadialGradient(W * 0.3, H * 0.2, 40, W * 0.3, H * 0.2, H * 0.55);
	halo.addColorStop(0, 'rgba(150,140,190,0.13)');
	halo.addColorStop(1, 'rgba(150,140,190,0)');
	g.fillStyle = halo;
	g.fillRect(0, 0, W, H);

	// ngày + đồng hồ
	g.textAlign = 'center';
	g.textBaseline = 'alphabetic';
	g.fillStyle = 'rgba(255,255,255,0.74)';
	g.font = font(400, 52);
	g.fillText('Thứ Bảy', W / 2, 226);
	drawClock(g, W / 2, 272, 850);

	// sticker (pop nhẹ đầu cảnh)
	drawSticker(g, W / 2 + 6, 1432, 0.9 + 0.1 * POP_OVER_8(c01((f - 3) / 10)));
	drawButtons(g, 1972);
	// thanh home
	g.fillStyle = 'rgba(255,255,255,0.86)';
	g.beginPath();
	g.roundRect(W / 2 - 165, H - 66, 330, 12, 6);
	g.fill();
	// trạng thái
	drawStatus(g, BZ + 46);
	// màn hình còn "ngủ" (always-on, tối hơn) cho tới phách 1
	if (wake < 1) {
		g.fillStyle = `rgba(0,0,0,${(0.34 * (1 - wake)).toFixed(3)})`;
		g.fillRect(0, 0, W, H);
	}
	drawNoti(g, W / 2, 1326, f);
	// vệt phản chiếu chạy chéo qua kính (lớp sống)
	const sweep = (t: number, o: number) => {
		if (t <= 0 || t >= 1) return;
		g.save();
		g.globalCompositeOperation = 'screen';
		g.translate(W / 2, H * (-0.25 + 1.5 * t));
		g.rotate((-24 * Math.PI) / 180);
		const sg = g.createLinearGradient(0, -260, 0, 260);
		sg.addColorStop(0, 'rgba(255,240,220,0)');
		sg.addColorStop(0.45, `rgba(255,240,220,${o})`);
		sg.addColorStop(0.55, `rgba(255,240,220,${o * 0.8})`);
		sg.addColorStop(1, 'rgba(255,240,220,0)');
		g.fillStyle = sg;
		g.fillRect(-W * 1.5, -260, W * 3, 520);
		g.restore();
	};
	sweep((f - 17) / 20, 0.2);
	sweep((f - 56) / 22, 0.16);
	g.restore();
	// tai thỏ
	g.fillStyle = '#040405';
	g.beginPath();
	g.roundRect(W / 2 - 205, -40, 410, BZ + 40 + 60, 36);
	g.fill();
	g.fillStyle = '#16161c';
	g.beginPath();
	g.roundRect(W / 2 - 56, BZ + 20, 112, 11, 5.5);
	g.fill();
	g.fillStyle = '#12141f';
	g.beginPath();
	g.arc(W / 2 + 104, BZ + 26, 13, 0, Math.PI * 2);
	g.fill();
	g.fillStyle = 'rgba(90,110,190,0.5)';
	g.beginPath();
	g.arc(W / 2 + 101, BZ + 23, 4, 0, Math.PI * 2);
	g.fill();
};

/** Composition soát phụ: xem phẳng màn khoá (không three). */
export const LockDbg: React.FC = () => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const ref = useRef<HTMLCanvasElement>(null);
	useLayoutEffect(() => {
		const g = ref.current?.getContext('2d');
		if (!g) return;
		g.setTransform(1, 0, 0, 1, 0, 0);
		g.clearRect(0, 0, LOCK_W, LOCK_H);
		drawLock(g, f);
	}, [f, ok]);
	return (
		<AbsoluteFill style={{background: '#7a6a58'}}>
			<canvas ref={ref} width={LOCK_W} height={LOCK_H} />
		</AbsoluteFill>
	);
};
