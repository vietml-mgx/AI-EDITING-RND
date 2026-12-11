import React, {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, useCurrentFrame} from 'remotion';
import {createFrame, clearFrame, createFx, composite, hex} from '../vendor/pixelfx/core/index.js';
import * as aurora from '../vendor/pixelfx/fx/weather/aurora.js';
import * as implosion from '../vendor/pixelfx/fx/explosions/implosion.js';
import * as plasma from '../vendor/pixelfx/fx/explosions/plasma-explosion.js';
import * as confetti from '../vendor/pixelfx/fx/ui/confetti.js';
import {X_PATHS} from '../motion/BrandXSvg';

// DEMO pixel art (pixelfx, MIT — Patch/Sprite Fusion): lưới 270×480 phóng đúng 4× (pixel vuông sắc).
// Aurora nền (loop thuần theo t) → implosion hút năng lượng về tâm → nổ plasma → X thương hiệu dạng pixel có khối đùn
// → confetti + chữ pixel (font Anton, cắt ngưỡng alpha để bỏ khử răng cưa, giữ đủ dấu tiếng Việt).
export const PA_FRAMES = 180;
const FPS = 30;
const PX = 4;
const GW = 1080 / PX; // 270
const GH = 1920 / PX; // 480
const CX = GW / 2;
const CY = 268;
// ramp MagentX tối → sáng (mint chỉ ở bậc nóng)
const RAMP = ['#01161b', '#022A32', '#04434b', '#076862', '#0a967a', '#03c996', '#00F7A9', '#c2ffe8', '#ffffff'];
const UPPER = ['#011418', '#022A32', '#053b45', '#0a5a63', '#0f7f86', '#5fd3c8', '#e6fffb'];

type Fx = ReturnType<typeof createFx>;
type Mod = {meta: {duration: number; loop?: boolean}; create?: unknown};
const live = new Map<string, {fx: Fx; i: number}>();
/** Hiệu ứng ở frame-hiệu-ứng i, chỉ phụ thuộc (key, i): pure → t = i/fps; simulated → replay bước 1/fps từ 0 (cache/tab) */
const fxAt = (key: string, mod: Mod, opts: Record<string, unknown>, i: number) => {
	if (!mod.create) {
		const fx = createFx(mod, opts);
		fx.update(i / FPS);
		return fx;
	}
	let s = live.get(key);
	if (!s || s.i > i) live.set(key, (s = {fx: createFx(mod, opts), i: 0}));
	while (s.i < i) {
		s.fx.update(1 / FPS);
		s.i++;
	}
	return s.fx;
};

/** vẽ lên canvas lưới thấp rồi cắt ngưỡng alpha → pixel sắc (không khử răng cưa) */
const crisp = (w: number, h: number, paint: (ctx: CanvasRenderingContext2D) => void, thr = 110) => {
	const c = document.createElement('canvas');
	c.width = w;
	c.height = h;
	const ctx = c.getContext('2d')!;
	paint(ctx);
	const img = ctx.getImageData(0, 0, w, h);
	for (let i = 3; i < img.data.length; i += 4) img.data[i] = img.data[i] > thr ? 255 : 0;
	ctx.putImageData(img, 0, 0);
	return c;
};

const xSprite = (size: number, color: string) =>
	crisp(size + 8, size + 8, (ctx) => {
		ctx.translate(size / 2 + 4, size / 2 + 4);
		ctx.scale(size / 100, size / 100);
		ctx.fillStyle = color;
		X_PATHS.forEach((d) => ctx.fill(new Path2D(d)));
	});

const textSprite = (txt: string, font: string, color: string, w: number, h: number) =>
	crisp(w, h, (ctx) => {
		ctx.font = font;
		ctx.fillStyle = color;
		ctx.textAlign = 'center';
		ctx.textBaseline = 'middle';
		ctx.fillText(txt, w / 2, h / 2);
	});

export const PixelArcade: React.FC = () => {
	const f = useCurrentFrame();
	const out = useRef<HTMLCanvasElement>(null);
	const [fontsReady, setFontsReady] = useState(false);
	const [handle] = useState(() => delayRender('pixel: chờ font Anton'));
	useEffect(() => {
		Promise.all([document.fonts.load('40px Anton'), document.fonts.load('12px "JetBrains Mono"')]).then(() => {
			setFontsReady(true);
			continueRender(handle);
		});
	}, [handle]);
	const buf = useMemo(() => ({frame: createFrame(GW, GH), img: new ImageData(GW, GH)}), []);
	const sprites = useMemo(() => {
		if (!fontsReady) return null;
		const S = 112;
		return {
			S,
			face: xSprite(S, '#00F7A9'),
			hi: xSprite(S, '#c2ffe8'),
			ext: ['#04434b', '#076862', '#0a967a'].map((c) => xSprite(S, c)),
			title: textSprite('MAGENTX', '40px Anton', '#F7F7F2', 200, 52),
			sub: textSprite('KHÔNG CÓ GÌ LÀ KHÔNG THỂ', '15px Anton', '#00F7A9', 240, 24),
		};
	}, [fontsReady]);

	useLayoutEffect(() => {
		const cv = out.current;
		if (!cv || !sprites) return;
		const {frame, img} = buf;
		clearFrame(frame);
		// nền aurora (loop 12 s, đổi sang ramp teal → mint)
		fxAt('aurora', aurora as unknown as Mod, {x: CX, y: 250, palette: RAMP.slice(0, 7), upper: UPPER, seed: 3}, f).draw(frame);
		if (f < 52) fxAt('imp', implosion as unknown as Mod, {x: CX, y: CY, palette: RAMP.slice(1, 8), seed: 2}, f).draw(frame);
		if (f >= 46 && f < 46 + 52) fxAt('pls', plasma as unknown as Mod, {x: CX, y: CY, palette: RAMP.slice(2), accent: ['#022A32', '#076862', '#03c996', '#c2ffe8', '#ffffff'], seed: 7}, f - 46).draw(frame);
		if (f >= 92 && f < 92 + 102) fxAt('cft', confetti as unknown as Mod, {x: CX, y: 452, palette: ['#00F7A9', '#c2ffe8', '#03c996', '#ffffff', '#0a967a', '#5fd3c8', '#F7F7F2'], seed: 11}, f - 92).draw(frame);
		composite(frame, img.data, hex('#011418'));
		const low = document.createElement('canvas');
		low.width = GW;
		low.height = GH;
		const lc = low.getContext('2d')!;
		lc.imageSmoothingEnabled = false;
		lc.putImageData(img, 0, 0);
		// X pixel: xuất hiện ở f=50 với 2 frame trắng (hero frame), bật theo bậc nguyên (1/4 → 1/2 → 1), khối đùn 3 bậc
		if (f >= 50) {
			const step = f < 52 ? 0.5 : f < 54 ? 0.8 : f < 56 ? 1.08 : 1;
			const S = Math.round(sprites.S * step);
			const bob = f > 70 ? Math.round(Math.sin((f - 70) / 14) * 2) : 0;
			const x0 = Math.round(CX - (S + 8) / 2);
			const y0 = Math.round(CY - (S + 8) / 2) + bob;
			if (f < 52) {
				lc.globalCompositeOperation = 'source-over';
				lc.filter = 'brightness(0) invert(1)';
				lc.drawImage(sprites.face, x0, y0, S + 8, S + 8);
				lc.filter = 'none';
			} else {
				sprites.ext.forEach((e, k) => lc.drawImage(e, x0 + (3 - k), y0 + (3 - k), S + 8, S + 8));
				lc.drawImage(sprites.hi, x0 - 1, y0 - 1, S + 8, S + 8);
				lc.drawImage(sprites.face, x0, y0, S + 8, S + 8);
			}
		}
		if (f >= 100) lc.drawImage(sprites.title, Math.round(CX - 100), 352 + (f < 104 ? 4 : 0));
		if (f >= 112 && (f >= 120 || f % 4 < 2)) lc.drawImage(sprites.sub, Math.round(CX - 120), 404);
		const ctx = cv.getContext('2d')!;
		ctx.imageSmoothingEnabled = false;
		ctx.drawImage(low, 0, 0, 1080, 1920);
	});
	return (
		<AbsoluteFill style={{background: '#011418'}}>
			<canvas ref={out} width={1080} height={1920} style={{position: 'absolute', inset: 0}} />
		</AbsoluteFill>
	);
};
