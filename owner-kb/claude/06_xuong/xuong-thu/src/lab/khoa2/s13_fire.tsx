// S13 · LỬA SỐNG bằng fragment shader (1 ThreeCanvas nhỏ đúng cỡ thẻ, 1 quad).
// Mọi thứ là hàm của uT = frame/30 (không clock, không random). Trong thẻ có nhiều tầng sâu: biển lửa xa (mềm) →
// khung nhà cháy (bóng đen) → lưỡi lửa giữa (có thớ) → bóng chữ X thương hiệu (viền hắt sáng) → lửa tiền cảnh + tàn lửa.
// Cách ghép: cộng dồn "nhiệt" H của từng tầng (vật chắn nhân H về 0), rồi mới đổi H → màu một lần → không có viền tối giả.
// Chữ "LỬA" cũng ghép ngay trong shader: lòng chữ = chính đám lửa ĐẢO MÀU (cam → lam/trắng), hiện theo khối kiểu glitch.
import React, {useLayoutEffect, useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {X_PATHS} from '../../motion/BrandXSvg';
import {PostFxSync} from '../../motion/postfx';

const VERT = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uT;      // giây
uniform float uAsp;    // rộng / cao của thẻ
uniform float uPow;    // "sức lửa" 0.6 … 1.4
uniform float uFlash;  // chớp 0…1
uniform float uTxF;    // số frame kể từ lúc chữ bắt đầu hiện (< 0 = chưa có chữ)
uniform float uXS;     // bề cao ô chứa chữ X (đơn vị = chiều cao thẻ)
uniform float uXa;     // độ đặc của bóng chữ X (1 = đen đặc, 0 = bị lửa nuốt)
uniform vec2 uXc;      // tâm chữ X (x đã nhân uAsp, y hướng lên)
uniform vec4 uTr;      // hộp bao chữ (uv: x0, y0, x1, y1; y hướng lên)
uniform vec2 uGrid;    // lưới khối glitch
uniform sampler2D uX;  // R = bản nhoè, G = bản nét
uniform sampler2D uTx; // R = bản nhoè (quầng), G = bản nét

float h12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 h22(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
// nhiễu gradient (mượt, không lộ ô)
float gn(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*f*(f*(f*6.-15.)+10.);
  float a = dot(h22(i)*2.-1., f);
  float b = dot(h22(i+vec2(1.,0.))*2.-1., f-vec2(1.,0.));
  float c = dot(h22(i+vec2(0.,1.))*2.-1., f-vec2(0.,1.));
  float d = dot(h22(i+vec2(1.,1.))*2.-1., f-vec2(1.,1.));
  return clamp(mix(mix(a,b,u.x), mix(c,d,u.x), u.y)*.78+.5, 0., 1.);
}
// fbm trôi LÊN: tt = quãng trôi (đơn vị ô nhiễu tầng 0); tầng mịn trôi nhanh hơn một chút → hình lửa tự biến đổi
float fb5(vec2 p, float tt){
  float a = .5, s = 0., fr = 1.;
  for (int i = 0; i < 5; i++){
    float k = float(i);
    s += a * gn(p*fr + vec2(k*17.31, -tt*fr*(1.+.22*k) + k*7.77));
    fr *= 2.07; a *= .5;
  }
  return s / .96875;
}
float fb3(vec2 p, float tt){
  float a = .5, s = 0., fr = 1.;
  for (int i = 0; i < 3; i++){
    float k = float(i);
    s += a * gn(p*fr + vec2(k*17.31, -tt*fr*(1.+.22*k) + k*7.77));
    fr *= 2.07; a *= .5;
  }
  return s / .875;
}
float nz(float x, float k){ return clamp((x-.5)*k+.5, 0., 1.); }

// bảng màu lửa: #070100 → #5a0a00 → #d63a00 → #ff8a12 → #ffd66b → #fff4d6
vec3 ramp(float x){
  vec3 c = mix(vec3(.027,.004,0.), vec3(.353,.039,0.), smoothstep(0., .25, x));
  c = mix(c, vec3(.839,.227,0.), smoothstep(.25, .5, x));
  c = mix(c, vec3(1.,.541,.071), smoothstep(.5, .72, x));
  c = mix(c, vec3(1.,.839,.42), smoothstep(.72, .9, x));
  c = mix(c, vec3(1.,.957,.839), smoothstep(.9, 1.08, x));
  return c;
}

// một tầng lưỡi lửa → "nhiệt". p: toạ độ đã nhân tỉ lệ (y hướng lên). fq = tần số (x dày hơn y → lửa kéo dọc),
// v = tốc độ bốc (chiều cao thẻ / giây), bias/fall = ngưỡng và độ thưa dần theo chiều cao
float flameLayer(vec2 p, float t, vec2 fq, float v, float sd, float bias, float fall){
  vec2 q = p * fq;
  float tt = t * v * fq.y;
  q.x += (gn(vec2(p.y*1.4 - t*v, sd*3.1 + p.x*.45)) - .5) * fq.x * .34 * (.35 + p.y);
  vec2 w = vec2(fb3(q*.55 + vec2(sd, 0.), tt*.45), fb3(q*.55 + vec2(sd+7.7, 3.3), tt*.6)) - .5;
  vec2 qq = q + w * 1.5;
  float n = nz(fb5(qq + vec2(sd*1.3, 0.), tt), 2.0);
  float r = 1. - abs(2.*fb3(qq*2.6 + vec2(4.+sd, 1.), tt*2.6*1.2) - 1.);
  float fil = pow(clamp(r, 0., 1.), 4.);
  float d = n + bias - p.y * fall;
  float body = smoothstep(.36, .78, d);
  float core = smoothstep(.60, 1.00, d);
  float edge = body*(1.-body)*4.;
  return body*(.42 + .30*fil) + core*1.0 + edge*fil*.45;
}

// tàn lửa: lưới ô, mỗi ô tối đa 1 đốm (nằm gọn trong ô), bay lên + lắc ngang, kéo vệt theo chiều bay
float sparks(vec2 p, float t, float cells, float v, float sz, float dens, float sd){
  vec2 g = p * cells;
  g.y -= t * v * cells;
  g.x += sin(g.y*.55 + sd) * .35;
  vec2 id = floor(g);
  vec2 f = fract(g) - .5;
  float h = h12(id + sd);
  if (h > dens) return 0.;
  float k = h / dens;
  vec2 o = (h22(id + sd*1.7) - .5) * vec2(.40, .30);
  o.x += sin(t*(2.5 + k*4.) + k*90.) * .05;
  vec2 d = f - o;
  d.y *= .55;
  float s = sz * (.30 + .70*fract(k*57.3));
  float tw = .45 + .55*sin(t*(9. + fract(k*13.7)*14.) + k*50.);
  float br = .25 + .75*pow(fract(k*7.13), 2.);
  return smoothstep(s, s*.12, length(d)) * tw * br;
}

float bar(float x, float c, float w){ return smoothstep(w, w*.5, abs(x - c)); }

void main(){
  vec2 uv = vUv;
  vec2 p = vec2(uv.x * uAsp, uv.y);
  float t = uT;
  float flick = 1. + .06*sin(t*13.1) + .04*sin(t*7.3 + 1.3) + .03*sin(t*23.7 + .6);
  float pw = .45 + .55*uPow;

  // hơi nóng làm rung hình các tầng phía sau
  vec2 hz = vec2(gn(vec2(p.x*6., p.y*4.5 - t*2.4)), gn(vec2(p.x*6. + 9.2, p.y*4.5 - t*2.4 + 4.1))) - .5;
  vec2 ph = p + hz * .018;

  // ── tầng xa: biển lửa mềm, chậm
  float Ib = flameLayer(ph + vec2(3.1, 0.), t, vec2(2.2, .70), .40, 1.7, .10*uPow, .08);
  float glowB = nz(fb3(ph*vec2(.9, .7) + 11., t*.12), 1.7);
  float H = (.05 + .13*glowB + .56*Ib) * pw;

  // ── khung nhà cháy: cột + xà, có chỗ đã bị lửa ăn (bóng đen làm mốc tương phản)
  float bx = ph.x / uAsp;
  float by = uv.y + hz.y*.012;
  float eat = smoothstep(.30, .52, fb3(vec2(bx*5., by*7.) + 21., t*.05));
  float pL = bar(bx + (by-.5)*.022, .085, .030);
  float pR = bar(bx - (by-.5)*.015, .905, .040);
  float pM = bar(bx, .315, .011) * smoothstep(.56, .62, by);
  float lint = bar(by + (bx-.5)*.07, .835, .030) * smoothstep(.03, .09, bx);
  float sill = bar(by - (bx-.5)*.03, .60, .013) * smoothstep(.60, .66, bx);
  float st = max(max(pL, pR), max(max(pM, sill) * eat, lint * (.55 + .45*eat)));
  H *= 1. - .93*st;

  // ── tầng giữa: lưỡi lửa có thớ
  float Im = flameLayer(p, t, vec2(4.0, 1.05), .80, 0., -.04 + .08*uPow, .19);
  float streak = gn(vec2(p.x*46. + hz.x*6., p.y*2.4 - t*4.6));
  Im *= .70 + .60*streak;
  H += Im * 1.28 * flick * pw;

  // ── chữ X thương hiệu đứng giữa lửa: thân đen, mép hắt sáng, vài vệt than hồng sát mép
  vec2 xp = (p + hz*.007 - uXc) / uXS;
  vec2 xuv = clamp(xp + .5, 0., 1.);
  vec2 xs = texture2D(uX, xuv).rg * step(abs(xp.x), .5) * step(abs(xp.y), .5);
  float xm = xs.g, xb = xs.r;
  float rim = xm * (1. - smoothstep(.50, .98, xb));
  float vein = pow(1. - abs(2.*gn(xp*17. + 3.) - 1.), 6.) * (.35 + .65*gn(vec2(xp.x*4., xp.y*4. - t*.7)));
  H *= 1. - .975*xm*uXa;
  H += (rim * (.34 + .26*vein) * flick + xm * .035 * (1. - xuv.y)) * (.35 + .65*uXa);

  // ── lửa tiền cảnh (to, nhanh, liếm chân chữ X)
  float If = flameLayer(p + vec2(1.7, 0.), t, vec2(2.6, .8), 1.2, 5.3, .10*uPow, .85);
  H += If * 1.5 * flick * pw;

  // ── khói/muội tối: cột muội xen giữa các lưỡi lửa + khói trôi phía trên
  float sm = nz(fb3(p*vec2(1.5, 1.1) + vec2(t*.05, 0.), t*.28), 1.9);
  H *= 1. - .50*smoothstep(.42, .85, sm)*smoothstep(.30, 1., uv.y);
  float soot = nz(fb3(vec2(p.x*2.3, p.y*.55) + 31., t*.22), 2.1);
  H *= 1. - .50*smoothstep(.50, .82, soot);

  // ── đống đổ nát cháy đen ở tiền cảnh (đáy thẻ): mốc tối cho caption + lớp gần nhất
  float gh = .050 + .120*gn(vec2(p.x*1.5 + 5., 1.3)) + .055*gn(vec2(p.x*4.9, 4.7)) + .022*gn(vec2(p.x*15., 9.1)) + .008*gn(vec2(p.x*47., 2.2));
  float ground = smoothstep(gh + .008, gh - .003, uv.y);
  float gEdge = smoothstep(gh - .020, gh, uv.y) * ground;
  float coal = smoothstep(.80, .97, gn(p*vec2(31., 39.) + 40.)) * (.35 + .65*gn(vec2(p.x*9. + t*.5, p.y*9. - t*.3)));
  H *= 1. - .985*ground;
  H += ground * (gEdge*.20*(.7 + .3*flick) + coal*.55);

  // nhiệt → màu (nén vùng sáng để không cháy trắng cả mảng)
  float hx = 1. - exp(-H * 1.5);
  vec3 col = ramp(hx * 1.07);

  // ── tàn lửa 3 cỡ (xa nét nhỏ → gần to mờ), dày hơn ở chỗ đang cháy
  float hot = .35 + .65*smoothstep(.25, .8, hx);
  float sp = sparks(p, t, 30., .36, .16, .10, 1.) + sparks(p + 3.3, t, 17., .50, .20, .13, 7.) * 1.15;
  float spBig = sparks(p + 7.1, t, 7., .72, .20, .16, 13.);
  col += vec3(1., .74, .32) * sp * 1.6 * hot * pw;
  col += vec3(1., .55, .16) * spBig * .55 * pw;

  // quầng sáng toả (bloom giả bằng thành phần tần số thấp)
  col += vec3(1., .40, .07) * (.03 + .08*glowB) * pw;
  col += vec3(1., .85, .6) * uFlash * .30;

  // ── chữ LỬA: lòng chữ là chính đám lửa đảo màu, hiện theo khối
  if (uTxF >= 0.) {
    float gl = max(0., 1. - uTxF/7.);
    vec2 tuv = uv;
    float band = floor((uv.y - uTr.y) / (uTr.w - uTr.y) * 6.);
    float fr = floor(uTxF);
    float off = (h12(vec2(band, fr)) - .5) * .22 * gl * step(.45, h12(vec2(band*3.1, fr + 7.)));
    tuv.x += off;
    vec2 g = (tuv - uTr.xy) / (uTr.zw - uTr.xy);
    vec2 cell = floor(g * uGrid);
    float tr = h12(cell + 3.7) * 5.2;
    float age = uTxF - tr;
    float inside = step(0., g.x) * step(g.x, 1.) * step(0., g.y) * step(g.y, 1.);
    vec2 ms = texture2D(uTx, tuv).rg;
    vec2 cc = uTr.xy + (cell + .5) / uGrid * (uTr.zw - uTr.xy);
    float near = step(.22, texture2D(uTx, cc).r);
    float solid = step(0., age) * step(age, 1.6) * near * step(.35, h12(cell + 9.1));
    float shown = step(0., age);
    float m = inside * max(solid, shown * ms.g);
    float halo = texture2D(uTx, uv).r * smoothstep(2., 7., uTxF);

    float lum = dot(col, vec3(.3, .5, .2));
    vec3 inv = 1. - col;
    vec3 lam = mix(vec3(.04, .52, .90), vec3(.25, .83, 1.), smoothstep(.92, .40, lum));
    lam = mix(lam, vec3(.95, .99, 1.), smoothstep(.30, .05, lum));
    vec3 tcol = mix(inv, lam, .62);
    col *= 1. - .5*halo*(1. - m);
    col = mix(col, tcol, m);
    // viền lệch màu trong mấy frame đầu
    float mR = texture2D(uTx, tuv + vec2(.006, 0.)).g * shown * inside;
    float mB = texture2D(uTx, tuv - vec2(.006, 0.)).g * shown * inside;
    col += (vec3(1., .16, .43)*max(0., mR - m) + vec3(.16, .83, 1.)*max(0., mB - m)) * gl * .9;
  }

  // hậu kỳ: tối góc
  vec2 vq = (uv - .5) * vec2(1.05, 1.25);
  col *= 1. - .40*dot(vq, vq);
  gl_FragColor = vec4(clamp(col, 0., 1.), 1.);
}
`;

/** mặt nạ chữ X thương hiệu: R = nhoè (viền hắt sáng), G = nét. Chữ X chiếm 80 % cạnh canvas. */
const xMask = () => {
	const S = 512;
	const c = document.createElement('canvas');
	c.width = c.height = S;
	const g = c.getContext('2d')!;
	g.fillStyle = '#000';
	g.fillRect(0, 0, S, S);
	g.globalCompositeOperation = 'lighter';
	const draw = (color: string, blur: number) => {
		g.save();
		g.filter = blur ? `blur(${blur}px)` : 'none';
		g.fillStyle = color;
		g.translate(S / 2, S / 2);
		g.scale((S * 0.8) / 100, (S * 0.8) / 100);
		for (const d of X_PATHS) g.fill(new Path2D(d));
		g.restore();
	};
	draw('#ff0000', 12);
	draw('#00ff00', 0);
	return c;
};

export type FireText = {text: string; px: number; cx: number; cy: number; ls?: number};

/** mặt nạ chữ (phủ trọn thẻ): R = nhoè (quầng tối quanh chữ), G = nét. Trả kèm hộp bao chữ theo uv (y hướng lên). */
const textMask = (w: number, h: number, tx: FireText) => {
	const S = Math.min(2, 2048 / Math.max(w, h));
	const W = Math.round(w * S);
	const H = Math.round(h * S);
	const c = document.createElement('canvas');
	c.width = W;
	c.height = H;
	const g = c.getContext('2d')!;
	g.fillStyle = '#000';
	g.fillRect(0, 0, W, H);
	const px = tx.px * S;
	g.font = `900 ${px}px "SFU Futura"`;
	(g as unknown as {letterSpacing: string}).letterSpacing = `${((tx.ls ?? 0) * px).toFixed(1)}px`;
	g.textBaseline = 'alphabetic';
	const m = g.measureText(tx.text);
	const capH = g.measureText('L').actualBoundingBoxAscent;
	const left = tx.cx * S - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2 + m.actualBoundingBoxLeft;
	const base = tx.cy * S + capH / 2;
	g.globalCompositeOperation = 'lighter';
	g.save();
	g.filter = `blur(${(px * 0.07).toFixed(1)}px)`;
	g.fillStyle = '#ff0000';
	g.fillText(tx.text, left, base);
	g.restore();
	g.fillStyle = '#00ff00';
	g.fillText(tx.text, left, base);
	const pad = px * 0.05;
	const x0 = (left - m.actualBoundingBoxLeft - pad) / W;
	const x1 = (left + m.actualBoundingBoxRight + pad) / W;
	const top = (base - m.actualBoundingBoxAscent - pad) / H;
	const bot = (base + m.actualBoundingBoxDescent + pad) / H;
	return {canvas: c, rect: [x0, 1 - bot, x1, 1 - top] as [number, number, number, number]};
};

const maskTex = (c: HTMLCanvasElement) => {
	const t = new THREE.CanvasTexture(c);
	t.colorSpace = THREE.NoColorSpace;
	t.generateMipmaps = false;
	t.minFilter = THREE.LinearFilter;
	t.magFilter = THREE.LinearFilter;
	t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
	return t;
};

export type FireProps = {
	/** cỡ thẻ (px thế giới) */
	w: number;
	h: number;
	/** frame của cảnh */
	f: number;
	/** thời gian của lửa (giây); bỏ trống = f/30. Cho phép "gió giật" theo nhịp mà vẫn là hàm của frame */
	t?: number;
	/** sức lửa 0.6…1.4 */
	pow?: number;
	flash?: number;
	/** độ đặc bóng chữ X: 1 = đen đặc, 0 = bị lửa nuốt */
	xa?: number;
	/** frame chữ bắt đầu hiện */
	textAt: number;
	text: FireText;
	/** chữ X: tâm (px thẻ, y từ trên xuống) + bề cao ô chứa (px) */
	x: {cx: number; cy: number; size: number};
	grid?: [number, number];
	dpr?: number;
	/** PHẢI là true (font đã nạp) mới dựng mặt nạ chữ */
	fontsOk: boolean;
};

const Quad: React.FC<FireProps> = ({w, h, f, t, pow = 1, flash = 0, xa = 1, textAt, text, x, grid = [7, 4], fontsOk}) => {
	const txKey = `${text.text}|${text.px}|${text.cx}|${text.cy}|${text.ls ?? 0}`;
	const xTex = useMemo(() => maskTex(xMask()), []);
	const tm = useMemo(() => {
		const r = textMask(w, h, text);
		return {tex: maskTex(r.canvas), rect: r.rect};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [w, h, txKey, fontsOk]);
	const mat = useMemo(
		() =>
			new THREE.ShaderMaterial({
				vertexShader: VERT,
				fragmentShader: FRAG,
				depthTest: false,
				depthWrite: false,
				uniforms: {
					uT: {value: 0},
					uAsp: {value: 1},
					uPow: {value: 1},
					uFlash: {value: 0},
					uTxF: {value: -1},
					uXS: {value: 0.5},
					uXa: {value: 1},
					uXc: {value: new THREE.Vector2(0.5, 0.5)},
					uTr: {value: new THREE.Vector4(0, 0, 1, 1)},
					uGrid: {value: new THREE.Vector2(7, 4)},
					uX: {value: null},
					uTx: {value: null},
				},
			}),
		[],
	);
	// cập nhật uniform theo frame NGAY TRƯỚC lượt vẽ (useLayoutEffect chạy trước advance() của ThreeCanvas)
	useLayoutEffect(() => {
		const u = mat.uniforms;
		u.uT.value = t ?? f / 30;
		u.uAsp.value = w / h;
		u.uPow.value = pow;
		u.uFlash.value = flash;
		u.uTxF.value = f - textAt;
		u.uXS.value = x.size / h;
		u.uXa.value = xa;
		(u.uXc.value as THREE.Vector2).set(x.cx / h, 1 - x.cy / h);
		(u.uTr.value as THREE.Vector4).set(tm.rect[0], tm.rect[1], tm.rect[2], tm.rect[3]);
		(u.uGrid.value as THREE.Vector2).set(grid[0], grid[1]);
		u.uX.value = xTex;
		u.uTx.value = tm.tex;
	});
	return (
		<mesh frustumCulled={false} material={mat}>
			<planeGeometry args={[2, 2]} />
		</mesh>
	);
};

/** Thẻ lửa: canvas WebGL đúng cỡ thẻ (w×h px thế giới), vẽ ở dpr 1.5 để cú đẩy cận không vỡ. */
export const FireCanvas: React.FC<FireProps & {style?: React.CSSProperties}> = ({style, dpr = 1.5, ...p}) => {
	if (!p.fontsOk) return null;
	return (
		<ThreeCanvas width={p.w} height={p.h} dpr={dpr} style={{position: 'absolute', left: 0, top: 0, ...style}} gl={{antialias: false, preserveDrawingBuffer: true, alpha: false}} flat linear>
			<Quad {...p} />
			<PostFxSync passes={2} />
		</ThreeCanvas>
	);
};
