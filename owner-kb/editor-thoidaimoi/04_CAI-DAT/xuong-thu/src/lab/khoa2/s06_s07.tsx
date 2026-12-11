// o4 · S6 (đồng hồ LED + chồng sách trên bàn tối — three thật) và S7 (app ghi chú — DOM phẳng). Xem SPEC.md.
import React, {useLayoutEffect, useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {IN_OUT} from '../../motion/easing';
import {P, c01, flo, mix, rnd, useFmt} from './kit';
import {CamRig, ContactBlob, Fx, Stage3D, fbm, font, paperCanvas, texFrom, useCanvasTex, useFonts, useRoundedBox, woodCanvas, type V3} from './kit3d';
import {CLK, LED_ASPECT, LOCK, cam6, clockText, drawLed} from './s06_led';

export {S7} from './s07_notes';

/* ═════════════════════════ S6 · bàn tối, đồng hồ LED chạy tới 02:00 ═════════════════════════ */

const setLS = (g: CanvasRenderingContext2D, px: number) => {
	(g as unknown as {letterSpacing: string}).letterSpacing = `${px.toFixed(2)}px`;
};

/** Vật liệu này dùng môi trường phản chiếu của sân khấu với cường độ RIÊNG (0 = không nhận ánh môi trường; > 1 = bóng hơn). */
const useEnvBoost = (mat: THREE.MeshStandardMaterial, intensity: number) => {
	const scene = useThree((s) => s.scene);
	useLayoutEffect(() => {
		if (scene.environment && mat.envMap !== scene.environment) {
			mat.envMap = scene.environment;
			mat.needsUpdate = true;
		}
		mat.envMapIntensity = intensity;
	});
};

/* ── chữ "Họ / không / lấy được": 1 canvas, vào từng từ (mờ → nét), nằm SAU chồng sách ── */
const TXT_W = 2048;
const TXT_H = 1536;
const TXT_FIT = 1820; // bề rộng dòng "lấy được" trên canvas
const BL2 = 1340; // đường chân dòng "lấy được"
const drawWords = (g: CanvasRenderingContext2D, f: number) => {
	g.font = font(900, 300);
	setLS(g, -6);
	const m = g.measureText('lấy được').width || 1400;
	const big = (300 * TXT_FIT) / m;
	const x0 = (TXT_W - TXT_FIT) / 2;
	const word = (t: string, weight: number, px: number, x: number, bl: number, st: number) => {
		const a = c01((f - st) / 4);
		if (a <= 0) return;
		const p = P(f, st, st + 13);
		const blur = (1 - p) * 18;
		g.save();
		g.globalAlpha = a;
		g.filter = blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : 'none';
		g.font = font(weight, px);
		setLS(g, -0.02 * px);
		g.fillStyle = '#fff';
		g.textBaseline = 'alphabetic';
		g.fillText(t, x, bl + (1 - p) * 34);
		g.restore();
	};
	// thứ tự đọc trên → dưới: "Họ" (lệch phải) → "không" (nhỏ, thụt trái, ngay trên dấu của "lấy") → "lấy được"
	word('Họ', 900, big, x0 + TXT_FIT * 0.36, BL2 - big * 1.4, 3);
	word('không', 700, big * 0.37, x0 + big * 0.05, BL2 - big * 1.03, 8);
	word('lấy được', 900, big, x0, BL2, 12);
};

const Words: React.FC<{span: number; x: number; yb: number; z: number}> = ({span, x, yb, z}) => {
	const f = useCurrentFrame();
	const ok = useFonts();
	const tex = useCanvasTex(TXT_W, TXT_H, (g) => drawWords(g, f), [ok, Math.min(f, 34)]);
	const pw = (span * TXT_W) / TXT_FIT;
	const ph = (pw * TXT_H) / TXT_W;
	// KHÔNG tự phát sáng đều: nền nâu tối rất yếu (emissive) + chỉ sáng lên khi nêm sáng quét tới.
	// Gán envMap riêng với cường độ 0 để môi trường phản chiếu của sân khấu không rọi đều lên chữ.
	const mat = useMemo(() => new THREE.MeshStandardMaterial({map: tex, emissiveMap: tex, emissive: new THREE.Color('#8a5a45'), emissiveIntensity: 0.6, color: new THREE.Color('#fff0dc'), roughness: 1, metalness: 0, transparent: true, alphaTest: 0.03}), [tex]);
	useEnvBoost(mat, 0);
	return (
		<mesh position={[x, yb + ph * (BL2 / TXT_H - 0.5), z]} material={mat}>
			<planeGeometry args={[pw, ph]} />
		</mesh>
	);
};

/* ── nêm sáng ấm: đèn spot THẬT + gobo hình nêm (mép trái mềm, gần thẳng đứng); quét bằng cách dời target.
   Lưu ý đã đo: three 0.187 rọi scene.environment lên cả vật liệu Lambert/Standard → chữ phải tắt env riêng (useEnvBoost 0),
   nếu không chữ sáng xám đều và không thấy nêm. Cường độ spot theo công thức I/d² · N·L · albedo/π (cần ~1700 ở cách 14 đơn vị). ── */
const wedgeGobo = () => {
	const S = 512;
	const c = document.createElement('canvas');
	c.width = c.height = S;
	const g = c.getContext('2d')!;
	g.fillStyle = '#000';
	g.fillRect(0, 0, S, S);
	// nêm: mép trái gần thẳng đứng, hơi ngả (đi qua tâm = target), bên phải sáng
	const SL = 16;
	g.filter = 'blur(8px)';
	g.fillStyle = '#fff';
	g.beginPath();
	g.moveTo(256 + SL, 600);
	g.lineTo(256 - SL, -90);
	g.lineTo(700, -90);
	g.lineTo(700, 600);
	g.closePath();
	g.fill();
	// khe tối mảnh trong nêm (ánh đèn lọt qua khe rèm) → nêm có "thớ", không bệt
	g.filter = 'blur(4px)';
	g.fillStyle = 'rgba(0,0,0,.4)';
	for (const k of [0.062, 0.15]) {
		g.beginPath();
		g.moveTo(256 + S * k + SL - 3, 600);
		g.lineTo(256 + S * k - SL - 3, -90);
		g.lineTo(256 + S * k - SL + 3, -90);
		g.lineTo(256 + S * k + SL + 3, 600);
		g.closePath();
		g.fill();
	}
	g.filter = 'none';
	// tắt dần về mọi mép canvas (không lộ khung vuông của gobo)
	const img = g.getImageData(0, 0, S, S);
	for (let y = 0; y < S; y++)
		for (let x = 0; x < S; x++) {
			const dx = (x - S / 2) / (S / 2);
			const dy = (y - S / 2) / (S / 2);
			const r = Math.hypot(dx, dy);
			const k = 1 - c01((r - 0.55) / 0.42);
			const i = (y * S + x) * 4;
			const kb = 1 - c01((y - 388) / 46); // tắt dần phía dưới: không rọi lên mặt đứng của bàn
			const v = k * k * (3 - 2 * k) * kb * kb * (3 - 2 * kb);
			img.data[i] *= v;
			img.data[i + 1] *= v;
			img.data[i + 2] *= v;
		}
	g.putImageData(img, 0, 0);
	return c;
};
const Wedge: React.FC<{pos: V3; target: V3; intensity: number}> = ({pos, target, intensity}) => {
	const tex = useMemo(() => {
		const t = new THREE.CanvasTexture(wedgeGobo());
		t.colorSpace = THREE.SRGBColorSpace;
		return t;
	}, []);
	const tgt = useMemo(() => new THREE.Object3D(), []);
	useLayoutEffect(() => {
		tgt.position.set(target[0], target[1], target[2]);
		tgt.updateMatrixWorld();
	}, [tgt, target[0], target[1], target[2]]);
	return (
		<>
			<primitive object={tgt} />
			<spotLight position={pos} target={tgt} map={tex} intensity={intensity} color="#ffc48c" angle={0.5} penumbra={0.2} distance={60} decay={2} castShadow shadow-mapSize={[2048, 2048]} shadow-radius={5} shadow-blurSamples={16} shadow-bias={-0.0005} shadow-camera-near={2} shadow-camera-far={34} />
		</>
	);
};

/* ── gáy sách: chữ nhũ in mờ (từ khoá của chính phim — không phải tên cấp độ) ── */
const spineDraw = (kind: 0 | 1 | 2) => (g: CanvasRenderingContext2D, w: number, h: number) => {
	g.clearRect(0, 0, w, h);
	g.textBaseline = 'middle';
	g.textAlign = 'center';
	const rule = (x: number, c: string, lw = 3) => {
		g.fillStyle = c;
		g.fillRect(x, h * 0.16, lw, h * 0.68);
	};
	if (kind === 0) {
		// quyển trên: than đen, chữ bạc nhỏ giãn
		const c = 'rgba(205,198,186,.62)';
		g.fillStyle = c;
		g.font = font(700, 44);
		setLS(g, 16);
		g.fillText('NĂNG LƯỢNG', w * 0.5, h * 0.52);
		rule(w * 0.07, c, 2);
		rule(w * 0.93, c, 2);
		g.fillRect(w * 0.1, h * 0.5 - 1, w * 0.12, 2);
		g.fillRect(w * 0.78, h * 0.5 - 1, w * 0.12, 2);
	} else if (kind === 1) {
		// quyển giữa: xanh cổ vịt, chữ nhũ vàng nghiêng
		const c = 'rgba(226,186,104,.8)';
		g.fillStyle = c;
		g.font = font(700, 78, 'SFU Futura', true);
		setLS(g, 1);
		g.fillText('Câu chuyện', w * 0.5, h * 0.5);
		g.font = font(700, 26);
		setLS(g, 9);
		g.fillText('CỦA BẠN', w * 0.86, h * 0.52);
		rule(w * 0.045, c, 4);
		rule(w * 0.06, c, 2);
		rule(w * 0.955, c, 4);
		g.fillRect(w * 0.1, h * 0.2, w * 0.11, 2);
		g.fillRect(w * 0.1, h * 0.8, w * 0.11, 2);
	} else {
		// quyển dưới: hồng nâu, chữ trắng nhỏ
		const c = 'rgba(244,232,220,.68)';
		g.fillStyle = c;
		g.font = font(900, 50);
		setLS(g, 14);
		g.fillText('TẦM NHÌN', w * 0.66, h * 0.52);
		g.fillRect(w * 0.06, h * 0.3, w * 0.3, 3);
		g.fillRect(w * 0.06, h * 0.7, w * 0.3, 3);
		g.font = font(400, 24);
		setLS(g, 7);
		g.fillText('CỦA BẠN', w * 0.21, h * 0.5);
		rule(w * 0.94, c, 3);
	}
};

const Book: React.FC<{len: number; thick: number; depth: number; pos: V3; yaw: number; color: string; rough: number; coat?: number; kind: 0 | 1 | 2; cloth: THREE.Texture; paper: THREE.Texture}> = ({len, thick, depth, pos, yaw, color, rough, coat = 0, kind, cloth, paper}) => {
	const ok = useFonts();
	const spine = useRoundedBox(len, thick, 0.14, 0.05, 6);
	const board = useRoundedBox(len, 0.028, depth, 0.012, 2);
	const decal = useCanvasTex(1024, 128, spineDraw(kind), [ok, kind]);
	const mat = useMemo(() => new THREE.MeshPhysicalMaterial({color, roughness: rough, clearcoat: coat, clearcoatRoughness: 0.25, bumpMap: cloth, bumpScale: 0.5}), [color, rough, coat, cloth]);
	useEnvBoost(mat, 0.17 + coat * 0.1);
	return (
		<group position={pos} rotation={[0, yaw, 0]}>
			<mesh geometry={board} material={mat} position={[0, thick / 2 - 0.014, 0]} castShadow receiveShadow />
			<mesh geometry={board} material={mat} position={[0, -thick / 2 + 0.014, 0]} castShadow receiveShadow />
			<mesh geometry={spine} material={mat} position={[0, 0, depth / 2 - 0.07]} castShadow />
			{/* ruột giấy: thụt vào so với bìa, lộ ở hai đầu sách */}
			<mesh position={[0, 0, -0.04]} castShadow>
				<boxGeometry args={[len - 0.08, thick - 0.054, depth - 0.12]} />
				<meshStandardMaterial map={paper} color="#cdbfa6" roughness={0.95} />
			</mesh>
			{/* chữ nhũ trên gáy */}
			<mesh position={[0, 0, depth / 2 + 0.0015]}>
				<planeGeometry args={[len * 0.9, Math.min(thick * 0.6, (len * 0.9 * 128) / 1024)]} />
				<meshStandardMaterial map={decal} transparent alphaTest={0.02} depthWrite={false} metalness={0.45} roughness={0.42} envMapIntensity={1.4} />
			</mesh>
		</group>
	);
};

/* ── đồng hồ báo thức: thân bầu dục đen bóng + mặt LED 7 đoạn phát sáng (bloom) ── */
const clockBody = () => {
	const bev = 0.065;
	const w = CLK.w - bev * 2;
	const h = CLK.h - bev * 2;
	const r = h / 2 - 0.004;
	const s = new THREE.Shape();
	s.moveTo(-w / 2 + r, -h / 2);
	s.lineTo(w / 2 - r, -h / 2);
	s.absarc(w / 2 - r, -h / 2 + r, r, -Math.PI / 2, 0, false);
	s.lineTo(w / 2, h / 2 - r);
	s.absarc(w / 2 - r, h / 2 - r, r, 0, Math.PI / 2, false);
	s.lineTo(-w / 2 + r, h / 2);
	s.absarc(-w / 2 + r, h / 2 - r, r, Math.PI / 2, Math.PI, false);
	s.lineTo(-w / 2, -h / 2 + r);
	s.absarc(-w / 2 + r, -h / 2 + r, r, Math.PI, Math.PI * 1.5, false);
	const depth = CLK.d - bev * 2;
	const geo = new THREE.ExtrudeGeometry(s, {depth, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 10, curveSegments: 32});
	geo.translate(0, 0, -depth / 2);
	geo.computeVertexNormals();
	return geo;
};
const LEDC_W = 640;
const LEDC_H = 256;
const Clock: React.FC = () => {
	const f = useCurrentFrame();
	const txt = clockText(f);
	const body = useMemo(clockBody, []);
	const redTgt = useMemo(() => new THREE.Object3D(), []);
	const bodyMat = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#0a0a0b', roughness: 0.2, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.08}), []);
	useEnvBoost(bodyMat, 0.34);
	const hot = 1 + 0.9 * (f >= LOCK ? 1 - P(f, LOCK, LOCK + 7) : 0); // chớp khi chốt 02:00
	const led = useCanvasTex(
		LEDC_W,
		LEDC_H,
		(g, w, h) => {
			g.fillStyle = '#000';
			g.fillRect(0, 0, w, h);
			const sw = w * 0.8;
			const sh = sw / LED_ASPECT;
			drawLed(g, '88:88', (w - sw) / 2, (h - sh) / 2, sh, '#1a0604', null); // đoạn tắt: bóng mờ
			// quầng đỏ vẽ sẵn (đỏ có độ chói thấp nên Bloom hậu kỳ gần như không bắt): quầng rộng + quầng sát + lõi nóng
			g.filter = 'blur(18px)';
			drawLed(g, txt, (w - sw) / 2, (h - sh) / 2, sh, 'rgba(255,34,12,.6)', null);
			g.filter = 'blur(6px)';
			drawLed(g, txt, (w - sw) / 2, (h - sh) / 2, sh, 'rgba(255,52,22,.8)', null);
			g.filter = 'none';
			drawLed(g, txt, (w - sw) / 2, (h - sh) / 2, sh, '#ff5a34', null);
		},
		[txt],
	);
	const glow = useMemo(() => {
		const c = document.createElement('canvas');
		c.width = 256;
		c.height = 256;
		const g = c.getContext('2d')!;
		const gr = g.createRadialGradient(128, 60, 4, 128, 60, 190);
		gr.addColorStop(0, 'rgba(255,70,40,1)');
		gr.addColorStop(0.35, 'rgba(255,50,28,.42)');
		gr.addColorStop(1, 'rgba(255,40,20,0)');
		g.fillStyle = gr;
		g.fillRect(0, 0, 256, 256);
		const t = new THREE.CanvasTexture(c);
		t.colorSpace = THREE.SRGBColorSpace;
		return t;
	}, []);
	const ledMat = useMemo(() => new THREE.MeshBasicMaterial({map: led, toneMapped: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false}), [led]);
	ledMat.color.setRGB(1.7 * hot, 1.25 * hot, 1.1 * hot);
	const pw = CLK.ledW / 0.8;
	const flick = 0.92 + 0.08 * rnd(Math.floor(f / 2), 9);
	return (
		<group position={[CLK.x, CLK.cy, CLK.z]} rotation={[0, CLK.yaw, 0]}>
			<mesh geometry={body} material={bodyMat} castShadow />
			{/* kính mặt số hơi lõm tông */}
			<mesh position={[0, 0, CLK.d / 2 + 0.001]}>
				<planeGeometry args={[pw * 1.02, (pw * LEDC_H) / LEDC_W]} />
				<meshBasicMaterial color="#020202" transparent opacity={0.55} depthWrite={false} />
			</mesh>
			<mesh position={[0, 0, CLK.d / 2 + 0.004]} material={ledMat}>
				<planeGeometry args={[pw, (pw * LEDC_H) / LEDC_W]} />
			</mesh>
			{/* LED hắt đỏ lên mặt bàn: đèn spot đỏ chúc xuống (không soi lên mặt kính) + vệt phản chiếu trên mặt gỗ bóng */}
			<primitive object={redTgt} position={[0, -CLK.cy, CLK.d / 2 + 0.95]} />
			<spotLight position={[0, 0.02, CLK.d / 2 + 0.05]} target={redTgt} color="#ff3a1c" intensity={0.9 * hot * flick} angle={1.0} penumbra={1} distance={3.4} decay={2} />
			<mesh position={[0, -CLK.cy + 0.004, CLK.d / 2 + 0.56]} rotation={[-Math.PI / 2, 0, 0]}>
				<planeGeometry args={[1.6, 1.25]} />
				<meshBasicMaterial map={glow} transparent blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} opacity={0.4 * hot * flick} />
			</mesh>
		</group>
	);
};

const Scene6: React.FC = () => {
	const f = useCurrentFrame();
	const {L} = useFmt();
	const lay = L(
		{txtSpan: 2.8, txtX: 0.02, txtYb: 0.8, txtZ: -1.9, sweep: [2.5, -0.9] as [number, number], wedgeY: 1.7, topX: -0.5, streak: [5.2, 2.4] as [number, number]},
		{txtSpan: 4.0, txtX: 1.74, txtYb: 0.82, txtZ: -1.9, sweep: [4.7, 0.35] as [number, number], wedgeY: 1.9, topX: 0.46, streak: [8.4, 5.2] as [number, number]},
	);
	const wood = useMemo(() => {
		const t = texFrom(woodCanvas('#8a5a3c', '#22120a', 6, 768, 1536, 9), [3, 3]);
		t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping;
		t.center.set(0.5, 0.5);
		t.rotation = Math.PI / 2;
		return t;
	}, []);
	const cloth = useMemo(() => {
		const c = document.createElement('canvas');
		c.width = c.height = 256;
		const g = c.getContext('2d')!;
		const img = g.createImageData(256, 256);
		for (let i = 0; i < 256 * 256; i++) {
			const v = 110 + rnd(i, 3) * 90 + (i % 2) * 20 + (Math.floor(i / 256) % 2) * 20;
			img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
			img.data[i * 4 + 3] = 255;
		}
		g.putImageData(img, 0, 0);
		return texFrom(c, [10, 6]);
	}, []);
	const paper = useMemo(() => {
		const c = paperCanvas('#e6dcc6', 4, 256, 256, 0.08);
		const g = c.getContext('2d')!;
		g.fillStyle = 'rgba(70,50,30,.22)';
		for (let y = 0; y < 256; y += 5) g.fillRect(0, y, 256, 1.4);
		return texFrom(c, [1, 1]);
	}, []);
	const wall = useMemo(() => {
		const c = document.createElement('canvas');
		c.width = c.height = 384;
		const g = c.getContext('2d')!;
		const img = g.createImageData(384, 384);
		for (let y = 0; y < 384; y++)
			for (let x = 0; x < 384; x++) {
				const n = fbm(x / 60, y / 60, 17, 4);
				const v = 0.74 + 0.5 * (n - 0.5);
				const i = (y * 384 + x) * 4;
				img.data[i] = 255 * v;
				img.data[i + 1] = 255 * v;
				img.data[i + 2] = 255 * v;
				img.data[i + 3] = 255;
			}
		g.putImageData(img, 0, 0);
		return texFrom(c, [3, 2]);
	}, []);
	const streak = useMemo(() => {
		const c = document.createElement('canvas');
		c.width = c.height = 512;
		const g = c.getContext('2d')!;
		g.fillStyle = '#000';
		g.fillRect(0, 0, 512, 512);
		const band = (w: number, blur: number, col: string) => {
			g.filter = `blur(${blur}px)`;
			g.fillStyle = col;
			g.beginPath();
			g.moveTo(170 - w, 640);
			g.lineTo(300 - w, -120);
			g.lineTo(300 + w, -120);
			g.lineTo(170 + w, 640);
			g.closePath();
			g.fill();
		};
		band(120, 60, 'rgba(150,84,44,.5)');
		band(46, 26, 'rgba(255,170,104,.55)');
		g.filter = 'none';
		// nan rèm: ánh đèn lọt qua rèm lá → vệt sáng trên tường có các khe tối ngang, mềm
		g.globalCompositeOperation = 'multiply';
		g.filter = 'blur(3px)';
		g.fillStyle = 'rgba(0,0,0,.55)';
		for (let y = -8; y < 520; y += 38) g.fillRect(-20, y, 560, 12);
		g.filter = 'none';
		g.globalCompositeOperation = 'source-over';
		const t = new THREE.CanvasTexture(c);
		t.colorSpace = THREE.SRGBColorSpace;
		return t;
	}, []);
	const tableGeo = useRoundedBox(20, 7, 6.8, 0.04, 5);

	// nêm sáng: lên dần + quét phải → trái (chữ bên phải sáng trước); sau f62 vẫn trôi tiếp, không dừng
	const lit = P(f, 2, 42, IN_OUT);
	const sw = P(f, 4, 58, IN_OUT) + 0.0016 * Math.max(0, f - 40);
	const tx = mix(lay.sweep[0], lay.sweep[1], sw);
	const kick = f >= LOCK ? 1 + 0.3 * (1 - P(f, LOCK, LOCK + 8)) : 1; // đèn "bật nấc" đúng lúc chốt 02:00

	return (
		<>
			<ambientLight intensity={0.06} color="#ffd9bd" />
			{/* fill lạnh rất yếu từ trái-trước: gáy sách và thân đồng hồ đọc được khối */}
			<spotLight position={[-5, 4.5, 8]} intensity={160} color="#a9bddb" angle={0.24} penumbra={1} distance={40} decay={2} />
			<Wedge pos={[4.2, 6.4, 11]} target={[tx, lay.wedgeY, lay.txtZ]} intensity={mix(200, 1750, lit) * kick} />
			{/* đèn hắt từ trên-sau: viền sáng mép trên sách/đồng hồ + mặt bàn bắt sáng thành dải nâu ấm */}
			<spotLight position={[1.5, 6.5, -4.6]} intensity={mix(140, 300, lit) * kick} color="#ffb47a" angle={0.7} penumbra={1} distance={40} decay={2} />

			{/* tường sau: màu nền cố định (không nhận đèn) — vệt sáng trên tường là lớp riêng bên dưới để chủ động vị trí */}
			<mesh position={[0, 4, -5.6]}>
				<planeGeometry args={[48, 24]} />
				<meshBasicMaterial color="#2a1c16" map={wall} />
			</mesh>
			{/* vệt sáng chéo ấm trên tường có nan rèm (đèn ngoài đường lọt qua rèm lá lúc 2 giờ sáng), trôi theo nêm sáng */}
			<mesh position={[mix(lay.streak[0], lay.streak[1], sw), 4.2, -5.55]}>
				<planeGeometry args={[15, 15]} />
				<meshBasicMaterial map={streak} transparent blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} opacity={mix(0.05, 0.62, lit) * kick} />
			</mesh>

			{/* mặt bàn/tủ gỗ tối: khối dày bo mép → mép trước bắt dải highlight, mặt đứng chìm vào tối */}
			<mesh geometry={tableGeo} position={[0, -3.5, -0.55]} receiveShadow>
				<meshPhysicalMaterial map={wood} bumpMap={wood} bumpScale={0.35} color="#b9a08c" roughness={0.45} clearcoat={0.4} clearcoatRoughness={0.3} />
			</mesh>

			<Words span={lay.txtSpan} x={lay.txtX} yb={lay.txtYb} z={lay.txtZ} />

			{/* chồng sách: 2 quyển lớn + 1 quyển nhỏ đặt lệch (phần chữ không bị quyển nhỏ che thì dấu nặng của "được" lộ trọn) */}
			<Book kind={2} len={2.9} thick={0.32} depth={1.9} pos={[0.06, 0.16, 0]} yaw={0.035} color="#7d4a3c" rough={0.62} cloth={cloth} paper={paper} />
			<Book kind={1} len={2.72} thick={0.27} depth={1.78} pos={[-0.05, 0.455, -0.02]} yaw={-0.05} color="#17474d" rough={0.5} coat={0.25} cloth={cloth} paper={paper} />
			<Book kind={0} len={1.86} thick={0.33} depth={1.5} pos={[lay.topX, 0.755, -0.08]} yaw={0.06} color="#1b1f23" rough={0.3} coat={0.7} cloth={cloth} paper={paper} />
			<ContactBlob size={[3.6, 2.6]} position={[0.05, 0.004, 0.05]} opacity={0.5} color="#050201" />

			<Clock />
			<ContactBlob size={[1.7, 0.85]} position={[CLK.x, 0.006, CLK.z + 0.02]} rotY={CLK.yaw} opacity={0.62} color="#030101" />
		</>
	);
};

/* bokeh lớn mờ (lớp ống kính): đĩa sáng ấm trôi ngược hướng máy → có parallax, không đứng yên */
const LensBokeh: React.FC<{camX: number}> = ({camX}) => {
	const f = useCurrentFrame();
	const {VW, VH, L} = useFmt();
	const discs = L(
		[
			{x: 0.83, y: 0.1, r: 0.11, o: 0.1, z: 0.5},
			{x: 0.97, y: 0.2, r: 0.075, o: 0.08, z: 0.7},
			{x: 0.7, y: 0.03, r: 0.06, o: 0.07, z: 0.4},
			{x: 0.1, y: 0.86, r: 0.13, o: 0.085, z: 1.6},
			{x: 0.27, y: 0.95, r: 0.08, o: 0.07, z: 1.3},
			{x: -0.02, y: 0.76, r: 0.07, o: 0.06, z: 1.9},
			{x: 0.8, y: 0.9, r: 0.05, o: 0.05, z: 1.1},
		],
		[
			{x: 0.9, y: 0.12, r: 0.07, o: 0.1, z: 0.5},
			{x: 0.98, y: 0.3, r: 0.05, o: 0.08, z: 0.7},
			{x: 0.8, y: 0.04, r: 0.04, o: 0.07, z: 0.4},
			{x: 0.06, y: 0.84, r: 0.085, o: 0.085, z: 1.6},
			{x: 0.17, y: 0.95, r: 0.055, o: 0.07, z: 1.3},
			{x: 0.0, y: 0.7, r: 0.05, o: 0.06, z: 1.9},
			{x: 0.1, y: 0.2, r: 0.045, o: 0.045, z: 0.6},
			{x: 0.72, y: 0.93, r: 0.04, o: 0.05, z: 1.1},
		],
	);
	return (
		<AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen'}}>
			{discs.map((d, i) => {
				const r = d.r * VW;
				const x = d.x * VW - camX * d.z * 0.06 * VW + flo(f, 7, i / 7) * 6;
				const y = d.y * VH + flo(f, 5, i / 5) * 5 - f * 0.15 * d.z;
				const o = d.o * (0.8 + 0.2 * flo(f, 3, i / 3));
				return <div key={i} style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle, rgba(255,176,120,${(o * 0.75).toFixed(3)}) 0%, rgba(255,170,110,${o.toFixed(3)}) 78%, rgba(255,190,140,${(o * 1.5).toFixed(3)}) 92%, rgba(255,170,110,0) 100%)`, filter: 'blur(2.5px)'}} />;
			})}
		</AbsoluteFill>
	);
};

export const S6: React.FC = () => {
	const f = useCurrentFrame();
	const {land} = useFmt();
	const k = cam6(f, land);
	const breathe: V3 = [k.pos[0] + flo(f, 5) * 0.025, k.pos[1] + flo(f, 7, 0.3) * 0.018, k.pos[2]];
	return (
		<AbsoluteFill style={{background: '#150f0c'}}>
			<Stage3D bg="#150f0c" fov={k.fov} env={0.2} envRot={0.6 + f * 0.004}>
				<CamRig pos={breathe} look={k.look} fov={k.fov} roll={flo(f, 11, 0.2) * 0.004} />
				<Scene6 />
				<Fx focus={k.focus} range={mix(6.5, 4.2, k.u)} bokeh={mix(4.6, 5.5, k.u)} bloom={0.7} thr={0.85} vig={0.72} />
			</Stage3D>
			<LensBokeh camX={k.pos[0]} />
		</AbsoluteFill>
	);
};
