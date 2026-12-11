// S11 · vật treo 3D + chữ khổng lồ (110 frame, three thật). Phách mạnh: f37 (SÁNG TẠO) · f55/61/67 (CỨ · ĐỂ · HỌ) · f74 (NHÌN).
// Ý chính v2: chữ là BIỂN TREO THẬT trong không gian (X treo đi TRƯỚC chữ và đổ bóng lên chữ; clapper/CD/poster/đồng hồ SAU chữ;
// điện thoại sát ống kính thành tiền cảnh mờ) + đồ treo chính là đồ của các cảnh trước + đèn rọi quét đúng chữ "NHÌN".
import React, {useEffect, useLayoutEffect, useMemo, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {IN_OUT, LAND} from '../../motion/easing';
import {IN_OUT_80} from '../../motion/motion2';
import {IN3, MONO, P, c01, mix, useFmt} from './kit';
import {CamRig, Dust3D, Fx, KeyLight, Stage3D, type V3, useFonts} from './kit3d';
import {Beam, CD, Clapper, Hang, LedClock, Pool, Poster, Sign, type TC, Wall, XHero, advEm, swing, textCanvas} from './s11_props';

const BG = '#04171c';
const TOP = 4.3; // cao độ trục treo (ngoài khung)
const T1 = 37; // SÁNG TẠO
const T2 = [55, 61, 67]; // CỨ · ĐỂ · HỌ
const T3 = 74; // NHÌN

type Lay = {
	fov: number;
	tx: number; // tâm khối chữ
	ty: number;
	w0: number; // bề rộng "Bạn sẽ tiếp tục"
	w1: number; // bề rộng "SÁNG TẠO" (= bề rộng khối chữ lúc chốt)
	big: number; // hệ số phóng "CỨ ĐỂ HỌ" lúc khổng lồ
	y2: number; // tâm dòng khổng lồ so với ty
	follow: number; // 1 = dòng khổng lồ trượt theo từng từ (khung dọc), 0 = thấy trọn (khung ngang)
	fx: number; // x neo của từ đang đọc / tâm dòng (so với tx)
	wN: number; // bề rộng NHÌN
	nx: number;
	ny: number;
	nz: number;
	g: {x: number; y: number; z: number; ry: number; rz: number; s: number}; // khối chữ lúc lùi về sau
	cam: {z0: number; z1: number; punch: number; pull: number; x0: number; x1: number; truck: number; xEnd: number; y: number; lookX: number; lookY: number};
	X: V3;
	xSize: number;
	xAmp: number;
	sc: number; // tỉ lệ đạo cụ phụ
	clap: V3;
	cd: V3;
	poster: V3;
	fg: V3; // tâm điện thoại tiền cảnh (lớp DOM nhoè, bám camera bằng phép chiếu)
	clock: V3;
	dust: V3;
	hud: {left: number | string; bottom: number; fs: number; align: 'center' | 'left'};
};

/** camera: hàm thuần của frame. Mỗi phách một nhịp máy, giữa các nhịp vẫn trôi + rung tay hữu cơ:
 *  f0 cắt vào khi máy đang lao tới (chậm dần) · f18 lướt ngang một cung (parallax) · f37 punch-in · f55–71 trượt theo chữ ·
 *  f74 lùi + nghiêng (lộ NHÌN) · f92 đẩy nhẹ · f96→110 tăng tốc đẩy vào để cắt sang S12 khi đang chuyển động. */
const camAt = (f: number, c: Lay['cam']) => {
	const a = c01(f / 16);
	const inA = 0.62 * (1 - (1 - a) ** 3) + 0.38 * c01(f / 36);
	const arc = P(f, 11, 27, IN_OUT);
	const punch = P(f, 33, 42, IN_OUT_80);
	const truck = P(f, 53, 71, IN_OUT);
	const pull = P(f, 69, 82, IN_OUT_80);
	const push2 = P(f, 87, 98, IN_OUT_80);
	const mid = Math.max(0, Math.min(f, 70) - 42);
	const late = Math.max(0, f - 82);
	const end = Math.max(0, f - 96);
	const z = mix(c.z0, c.z1, inA) - c.punch * punch - 0.006 * mid + c.pull * pull - 0.005 * late - 0.3 * push2 - 0.00017 * end * end * end;
	const x = mix(c.x0, c.x1, arc) + c.truck * truck * (1 - pull) + c.xEnd * pull + 0.004 * late + 0.03 * Math.sin(f / 17) + 0.014 * Math.sin(f / 7.3 + 1);
	const y = c.y + 0.05 * punch - 0.06 * pull + 0.03 * push2 + 0.024 * Math.sin(f / 21 + 2);
	const lookX = c.lookX + c.truck * 0.8 * truck * (1 - pull) + c.xEnd * 0.5 * pull;
	const roll = 0.012 * Math.sin(f / 13) + 0.02 * (1 - arc) * (1 - punch) + 0.022 * punch * (1 - pull) - 0.045 * pull + 0.018 * push2 + 0.0004 * late;
	return {pos: [x, y, z] as V3, look: [lookX, c.lookY - 0.1 * pull, 0] as V3, roll};
};

/** đèn rọi có target di chuyển theo frame */
const Spot: React.FC<{pos: V3; target: V3; intensity: number; angle?: number; penumbra?: number; color?: string}> = ({pos, target, intensity, angle = 0.16, penumbra = 0.7, color = '#fff3d6'}) => {
	const tgt = useMemo(() => new THREE.Object3D(), []);
	useLayoutEffect(() => {
		tgt.position.set(target[0], target[1], target[2]);
		tgt.updateMatrixWorld();
	}, [tgt, target[0], target[1], target[2]]);
	return (
		<>
			<primitive object={tgt} />
			<spotLight position={pos} target={tgt} intensity={intensity} angle={angle} penumbra={penumbra} color={color} distance={40} decay={2} />
		</>
	);
};

const Mounted: React.FC<{onReady: () => void}> = ({onReady}) => {
	useEffect(() => {
		onReady();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
	return null;
};

type TCS = {
	a: TC[];
	aC: number[]; // tâm từng cụm (em)
	aW: number;
	l1: TC;
	l1W: number;
	w: TC[];
	wC: number[];
	wA: number[];
	wW: number;
	n: TC[];
	nC: number[];
	nW: number;
};
const buildText = (): TCS => {
	const A = ['Bạn sẽ', 'tiếp tục'];
	const aW = advEm('Bạn sẽ tiếp tục', 700, -0.01);
	const aw = A.map((t) => advEm(t, 700, -0.01));
	const W2 = ['CỨ', 'ĐỂ', 'HỌ'];
	const wW = advEm('CỨ ĐỂ HỌ');
	const wA = W2.map((t) => advEm(t));
	const pre = [0, advEm('CỨ '), advEm('CỨ ĐỂ ')];
	const N = ['N', 'H', 'Ì', 'N'];
	const nW = advEm('NHÌN');
	const nA = N.map((t) => advEm(t));
	const nPre = [0, advEm('N'), advEm('NH'), advEm('NHÌ')];
	return {
		a: A.map((t) => textCanvas(t, 230, 700, -0.01)),
		aC: [-aW / 2 + aw[0] / 2, aW / 2 - aw[1] / 2],
		aW,
		l1: textCanvas('SÁNG TẠO', 340),
		l1W: advEm('SÁNG TẠO'),
		w: W2.map((t) => textCanvas(t, 420)),
		wC: pre.map((p, i) => p + wA[i] / 2 - wW / 2 - (i === 0 ? 0.07 : 0)), // nới CỨ ra một chút: móc của Ứ ăn vào khoảng cách chữ
		wA,
		wW,
		n: N.map((t) => textCanvas(t, 420)),
		nC: nPre.map((p, i) => p + nA[i] / 2 - nW / 2),
		nW,
	};
};
const hexLerp = (a: string, b: string, t: number) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), c01(t)).getHexString();
const WIRE_T = '#3a4f55'; // dây của biển chữ: mảnh, chìm

const World: React.FC<{lay: Lay; tcs: TCS}> = ({lay, tcs}) => {
	const f = useCurrentFrame();
	const cam = camAt(f, lay.cam);
	const {tx, ty} = lay;

	/* ── cỡ chữ (đơn vị thế giới / em) ── */
	const emA = lay.w0 / tcs.aW;
	const em1 = lay.w1 / tcs.l1W;
	const em2f = lay.w1 / tcs.wW;
	const em2h = em2f * lay.big;
	const emN = lay.wN / tcs.nW;
	const cap = 0.74; // chiều cao chữ hoa ≈ 0.74 em
	const pitch = 1.36 * em1;

	/* ── tiến độ các nhịp ── */
	const pJ = P(f, 72, 83, IN_OUT_80); // dòng khổng lồ co về bề rộng khối
	const pD = P(f, 72, 86, IN_OUT_80); // khối chữ lùi về sau-trái
	const pS = P(f, 73, 79); // đèn chung dịu, đèn rọi bật
	const late = Math.max(0, f - 86);

	/* ── dòng nhỏ "Bạn sẽ tiếp tục" ── */
	const rec = P(f, 28, 36, IN3); // lùi sâu + mờ dần TRƯỚC khi biển SÁNG TẠO rơi tới (không để 2 dòng chồng nhau)
	const aAt = [3, 11];

	/* ── SÁNG TẠO: rơi xuống trên 2 dây, chùng một nhịp rồi đung đưa ── */
	const d1 = 1 - LAND(c01((f - 34) / 8));
	const sag1 = f > 37 ? -0.045 * Math.exp(-(f - 37) / 5) * Math.cos((f - 37) / 2.6) : 0;
	const y1 = mix(0, pitch / 2, pJ) + 3.2 * d1 + sag1;
	const sway1 = f > 37 ? 0.05 * Math.exp(-(f - 37) / 26) * Math.sin((f - 37) / 6.5) + 0.012 * Math.sin(f / 15) : 0;

	/* ── CỨ · ĐỂ · HỌ ── */
	const em2 = mix(em2h, em2f, pJ);
	const y2 = mix(lay.y2, -pitch / 2, pJ);
	const cFocus = tcs.wC[0] + (tcs.wC[1] - tcs.wC[0]) * IN_OUT(c01((f - 57) / 4.6)) + (tcs.wC[2] - tcs.wC[1]) * IN_OUT(c01((f - 63) / 4.6));
	const lxH = lay.fx - cFocus * em2h * lay.follow - 0.005 * Math.max(0, f - 55);
	const lx = mix(lxH, 0, pJ);

	/* ── khối chữ lùi ── */
	const G = lay.g;
	const gPos: V3 = [tx + G.x * pD - 0.002 * late, ty + G.y * pD + 0.0012 * late, G.z * pD - 0.006 * late];
	const gRot: V3 = [0, G.ry * pD + 0.0016 * late, G.rz * pD];
	const gS = mix(1, G.s, pD);
	const glowW = mix(0.3, 0.16, pS); // mặt chữ tự sáng vừa đủ để vùng bị bóng X che vẫn đọc được

	/* ── NHÌN ── */
	const nPos: V3 = [tx + lay.nx, ty + lay.ny, lay.nz];
	const nScale = 1 + 0.0016 * Math.max(0, f - 82) + 0.04 * Math.sin(Math.PI * c01((f - 90) / 9)); // phách f92: NHÌN nảy nhẹ một nhịp

	/* ── đèn ── */
	const dim = 1 - 0.42 * pS;
	const sweep = P(f, 74, 86, IN_OUT);
	const spotT: V3 = [nPos[0] + mix(-2.1, 0, sweep) + 0.06 * Math.sin(f / 9), nPos[1] + mix(0.5, 0, sweep) + 0.03 * Math.sin(f / 7), nPos[2]];
	const spotP: V3 = [tx - 1.9, 4.4, 5.2];
	const kW = (cam.pos[2] + 4.5) / (cam.pos[2] - nPos[2]); // chiếu điểm ở độ sâu chữ NHÌN ra mặt tường theo tia nhìn của máy

	/* ── nét ── */
	const dist = (p: V3) => Math.hypot(cam.pos[0] - p[0], cam.pos[1] - p[1], cam.pos[2] - p[2]);
	const fA = dist([lay.X[0], lay.X[1], lay.X[2]]);
	const fB = dist([cam.look[0], ty, 0]);
	const fD = dist([nPos[0], nPos[1], nPos[2]]);
	const focus = mix(mix(mix(fA, fB, 0.5), fB, P(f, 30, 40, IN_OUT)), fD, P(f, 72, 82, IN_OUT));

	/* ── vật treo: con lắc + hích ở phách ── */
	const kick: [number, number][] = [
		[T1, 0.07],
		[T3, -0.08],
	];
	const hangOf = (p: V3, drop: number) => ({top: [p[0], TOP, p[2]] as V3, len: TOP - p[1] - drop});
	const hx = hangOf(lay.X, lay.xSize * 0.5 + 0.1);
	const sc = lay.sc;

	return (
		<>
			<CamRig pos={cam.pos} look={cam.look} roll={cam.roll} />
			{/* ánh sáng 3 điểm: key ấm từ phải-trước (đổ bóng X lên chữ) · rim lạnh từ sau-trái · kicker ấm thấp */}
			<ambientLight intensity={0.08} color="#cfe6ea" />
			<KeyLight pos={[tx + 3.2, 6.4, 5.2]} target={[tx, 0.2, 0]} intensity={2.8 * dim} color="#fff0de" size={5.5} soft={1.4} />
			<directionalLight position={[tx - 4.5, 3.2, -4.2]} intensity={2.4 * (1 - 0.15 * pS)} color="#8fe6ff" />
			<pointLight position={[tx - 1.6, -1.9, 2.6]} intensity={4 * dim} color="#ffb070" distance={9} decay={2} />
			{/* đèn rọi "NHÌN" */}
			<Spot pos={spotP} target={spotT} intensity={75 * pS} angle={0.13} penumbra={0.75} />
			<Beam from={[spotP[0] + 0.5, 3.6, nPos[2] - 0.35]} to={[spotT[0], spotT[1], nPos[2] - 0.35]} opacity={0.13 * pS * (0.85 + 0.15 * Math.sin(f / 5))} w0={0.08} w1={lay.wN * 0.8} color="#e6f4ff" />
			{/* vũng sáng của đèn rọi trên tường: quét theo đèn, dừng ngay sau lưng chữ NHÌN (nhìn từ máy) */}
			<Pool position={[cam.pos[0] + (spotT[0] - cam.pos[0]) * kW + 0.2, cam.pos[1] + (spotT[1] - cam.pos[1]) * kW - 0.35, -4.5]} size={lay.wN * kW * 1.6} opacity={0.3 * pS * (0.9 + 0.1 * Math.sin(f / 6))} />

			{/* tường teal: quầng sáng giữa "thở" chậm, dịu đi khi đèn rọi bật */}
			<Wall center={[tx * 0.35, 0.1]} pool={(1.15 + 0.15 * Math.sin(f / 23)) * (1 - 0.35 * pS)} />

			{/* ── SAU chữ ── */}
			<Hang {...hangOf(lay.cd, 0)} az={swing(f, 3.1, 0.15, 0.07, kick)} twist={0.5 + 0.35 * Math.sin(f / 37)} r={0.005}>
				<group position={[0, -0.66 * sc, 0]} rotation={[0.25 * Math.sin(f / 29), 0, f * 0.035]} scale={sc}>
					<CD />
				</group>
			</Hang>
			<Hang {...hangOf(lay.clap, 0)} az={swing(f, 2.7, 0.55, 0.06, kick)} ax={swing(f, 3.3, 0.2, 0.04)} twist={-0.42 + 0.16 * Math.sin(f / 31)} r={0.005}>
				<group rotation={[0, 0, 0.14]} scale={sc}>
					<Clapper fontsOk open={0.3 * (1 - P(f, T3 - 1, T3 + 2, IN3)) + 0.05 * P(f, T3 + 2, T3 + 9) + 0.03 * Math.sin(f / 11)} />
				</group>
			</Hang>
			<Hang {...hangOf(lay.poster, 0)} az={swing(f, 3.7, 0.8, 0.05, kick)} twist={0.45 + 0.4 * Math.sin(f / 43 + 1)} r={0.005}>
				<group scale={sc}>
					<Poster fontsOk />
				</group>
			</Hang>
			<Hang {...hangOf(lay.clock, 0)} az={swing(f, 2.9, 0.35, 0.08, kick)} twist={-0.3 + 0.25 * Math.sin(f / 33)} r={0.005}>
				<group scale={sc}>
					<LedClock colon={f % 30 < 18} />
				</group>
			</Hang>

			{/* ── KHỐI CHỮ (z = 0) ── */}
			{f < 36 ? (
				<group position={[tx, ty - 0.3 * rec, -3.6 * rec]} scale={1 + 0.0016 * f}>
					{tcs.a.map((tc, i) =>
						f >= aAt[i] ? (
							<group key={i} position={[tcs.aC[i] * emA, -0.07 * (1 - P(f, aAt[i], aAt[i] + 7)), 0]} scale={emA}>
								<Sign tc={tc} face={hexLerp(hexLerp('#55686c', '#ffffff', P(f, aAt[i] + 2, aAt[i] + 8, IN_OUT)), '#2c4a50', rec)} glow={mix(0.12, 0.46, P(f, aAt[i] + 2, aAt[i] + 8, IN_OUT)) * (1 - rec)} layers={3} ext={[0, 0, -0.04]} />
							</group>
						) : null,
					)}
				</group>
			) : null}
			<group position={gPos} rotation={gRot} scale={gS}>
				{f >= 34 ? (
					<Hang top={[0, TOP, 0]} len={TOP - y1 - cap * em1 * 0.5 - 0.1} wire="pair" spread={lay.w1 * 0.4} r={0.003} wireColor={WIRE_T} az={sway1 * 0.25} ax={sway1}>
						<group position={[0, -0.1 - cap * em1 * 0.5, 0]} scale={em1}>
							<Sign tc={tcs.l1} glow={glowW} />
						</group>
					</Hang>
				) : null}
				{tcs.w.map((tc, i) => {
					// biển treo VUNG VÀO từ phía ống kính (con lắc quanh trục treo): to + mờ → về mặt phẳng nét đúng phách, rồi lắc tắt dần
					// con lắc tắt dần: θ = θ0·e^(−t/3.2)·cos(πt/6) → qua điểm thấp nhất (mặt phẳng nét) ĐÚNG phách với tốc độ lớn nhất, vọt ra sau 1 nhịp rồi về
					const t0 = T2[i] - 3;
					if (f < t0) return null;
					const tt = f - t0;
					const swingIn = -0.62 * Math.exp(-tt / 3.2) * Math.cos((Math.PI * tt) / 6);
					const sw = f > T2[i] + 8 ? 0.02 * Math.sin((f - T2[i]) / 5.5 + i) : 0;
					const yy = y2;
					return (
						<Hang key={i} top={[lx + tcs.wC[i] * em2, TOP, 0]} len={TOP - yy - cap * em2 * 0.5 - 0.1} r={0.003} wireColor={WIRE_T} ax={swingIn + sw} az={sw * 0.3 * (i % 2 ? -1 : 1)}>
							<group position={[0, -0.1 - cap * em2 * 0.5, 0]} scale={em2}>
								<Sign tc={tc} glow={glowW} ext={[0, 0, -0.1]} />
							</group>
						</Hang>
					);
				})}
			</group>

			{/* ── NHÌN: từng chữ cái rơi lệch nhịp, trước mặt khối chữ ── */}
			<group position={nPos} scale={nScale}>
				{tcs.n.map((tc, j) => {
					const t0 = T3 - 2 + j * 1.5;
					if (f < t0) return null;
					const d = 1 - LAND(c01((f - t0) / 7));
					const tt = f - t0 - 2;
					const wob = tt > 0 ? (j % 2 ? -1 : 1) * 0.16 * Math.exp(-tt / 7) * Math.cos(tt / 2.8) : 0;
					const sag = tt > 0 ? -0.06 * emN * Math.exp(-tt / 5) * Math.cos(tt / 2.5) : 0;
					const yy = 3.0 * d + sag + (j % 2 ? 0.014 : -0.01) * Math.sin(f / 9 + j);
					return (
						<Hang key={j} top={[tcs.nC[j] * emN, TOP - nPos[1], 0]} len={TOP - nPos[1] - yy - cap * emN * 0.5 - 0.08} az={wob * 0.12} r={0.003} wireColor={WIRE_T}>
							<group position={[0, -0.08 - cap * emN * 0.5, 0]} rotation={[0, 0, wob]} scale={emN}>
								{/* đèn rọi quét từ trái sang: từng chữ cái "bắt đèn" lần lượt */}
								<Sign tc={tc} face="#ffd60a" glow={mix(0.3, 0.56, P(f, 76 + j * 2, 80 + j * 2))} glowColor="#ffcc00" side="#151004" sideFar="#050505" ext={[0.055, -0.055, -0.16]} layers={12} />
							</group>
						</Hang>
					);
				})}
			</group>

			{/* ── TRƯỚC chữ: X MagentX trên dây xoắn (vật nét chính) ── */}
			<Hang {...hx} wire="coil" az={swing(f, 2.3, 0.71, lay.xAmp, [[T1, lay.xAmp * 0.5], [T3, -lay.xAmp * 0.7], [92, lay.xAmp * 0.5]])} ax={swing(f, 2.9, 0.3, 0.035)} twist={0.2 + 0.55 * Math.sin(f / 21 + 0.5)}>
				<XHero size={lay.xSize} />
			</Hang>

			<Dust3D n={46} box={lay.dust} center={[tx * 0.5, 0, 0.8]} size={0.006} color="#c8fff2" intensity={1.3} speed={1.4} />
			{/* bụi sát ống kính → đĩa bokeh lớn */}
			<Dust3D n={9} box={[lay.dust[0] * 0.5, lay.dust[1] * 0.6, 2.4]} center={[tx * 0.3, 0, 4.6]} size={0.012} color="#9fffe0" intensity={0.9} speed={2.2} seed={7} />
			<Fx focus={focus} range={1.6} bokeh={5} bloom={0.4} thr={1.05} vig={0.74} tone="neutral" />
		</>
	);
};

/** TIỀN CẢNH sát ống kính: điện thoại màn khoá của S5 — lớp DOM nhoè mạnh (DOF hậu kỳ không nhoè đủ + mép cứng với vật quá gần).
 *  Bám đúng camera three bằng phép chiếu → có parallax thật: lùi ra thì lộ, đẩy vào thì trượt khỏi khung. */
const FgPhone: React.FC<{lay: Lay}> = ({lay}) => {
	const f = useCurrentFrame();
	const {VW, VH} = useFmt();
	const cam = useMemo(() => new THREE.PerspectiveCamera(lay.fov, VW / VH, 0.05, 200), [lay.fov, VW, VH]);
	const c = camAt(f, lay.cam);
	cam.position.set(c.pos[0], c.pos[1], c.pos[2]);
	cam.lookAt(c.look[0], c.look[1], c.look[2]);
	cam.rotateZ(c.roll);
	cam.updateMatrixWorld();
	const sw = swing(f, 2.5, 0.6, 0.06, [
		[T1, 0.05],
		[T3, -0.05],
	]);
	const p = new THREE.Vector3(lay.fg[0] + Math.sin(sw) * 1.6, lay.fg[1], lay.fg[2]).project(cam);
	const d = Math.max(0.5, c.pos[2] - lay.fg[2]);
	const ppu = VH / (2 * d * Math.tan((lay.fov * Math.PI) / 360)); // px trên 1 đơn vị thế giới ở độ sâu của máy
	const w = 0.66 * ppu;
	const h = 1.36 * ppu;
	const x = (p.x * 0.5 + 0.5) * VW;
	const y = (1 - (p.y * 0.5 + 0.5)) * VH;
	if (x < -w || x > VW + w || y - h / 2 > VH + 40) return null;
	const blur = Math.min(26, 0.022 * h);
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<div
				style={{
					position: 'absolute',
					left: x - w / 2,
					top: y - h / 2,
					width: w,
					height: h,
					filter: `blur(${blur.toFixed(1)}px)`,
					borderRadius: w * 0.14,
					transform: `rotate(${((-sw * 1.3 - c.roll) * 57.3 + 7).toFixed(2)}deg)`,
					background: 'linear-gradient(135deg, #3d4a55 0%, #12171d 16%, #07090c 100%)',
					boxShadow: `0 0 0 ${(w * 0.012).toFixed(1)}px rgba(150,190,205,.5), 0 ${(h * 0.03).toFixed(0)}px ${(h * 0.08).toFixed(0)}px rgba(0,0,0,.55)`,
				}}
			>
				<div style={{position: 'absolute', inset: `${(w * 0.03).toFixed(1)}px`, borderRadius: w * 0.11, background: 'radial-gradient(ellipse 90% 60% at 30% 10%, #3f6a94 0%, #1b2f4a 42%, #0a111c 100%)', overflow: 'hidden'}}>
					<div style={{position: 'absolute', left: 0, right: 0, top: '7%', textAlign: 'center', fontFamily: '"SFU Futura", sans-serif', fontWeight: 400, fontSize: w * 0.075, color: 'rgba(255,255,255,.7)'}}>Thứ Bảy</div>
					<div style={{position: 'absolute', left: 0, right: 0, top: '10%', textAlign: 'center', fontFamily: '"SFU Futura", sans-serif', fontWeight: 700, fontSize: w * 0.34, color: 'rgba(235,244,255,.86)'}}>11:54</div>
					<div style={{position: 'absolute', left: '20%', right: '20%', top: '44%', height: '20%', borderRadius: w * 0.07, background: 'rgba(243,236,216,.5)'}} />
				</div>
			</div>
		</AbsoluteFill>
	);
};

export const S11: React.FC = () => {
	const f = useCurrentFrame();
	const {L} = useFmt();
	const ok = useFonts();
	const [hold] = useState(() => delayRender('S11: chờ canvas three dựng xong'));
	const tcs = useMemo(() => (ok ? buildText() : null), [ok]);
	// MỘT bảng bố cục: dọc | ngang (đơn vị thế giới; chữ ở z = 0)
	const lay: Lay = L<Lay>(
		{
			fov: 30,
			tx: 0,
			ty: 0.22,
			w0: 1.62,
			w1: 1.58,
			big: 2.0,
			y2: -0.72,
			follow: 1,
			fx: -0.02,
			wN: 1.3,
			nx: 0,
			ny: -0.62,
			nz: 0.9,
			g: {x: -0.3, y: 0.36, z: -1.2, ry: -0.5, rz: 0.07, s: 0.84},
			cam: {z0: 9.55, z1: 8.4, punch: 1.45, pull: 1.2, x0: -0.6, x1: -0.08, truck: 0.1, xEnd: 0.12, y: 0.12, lookX: 0.02, lookY: 0.12},
			X: [0.46, 0.8, 0.45],
			xSize: 0.7,
			xAmp: 0.065,
			sc: 1,
			clap: [0.06, 2.34, -1.6],
			cd: [-0.95, 1.8, -2.1],
			poster: [-0.55, -1.12, -2.6],
			fg: [-0.74, -1.3, 3.4],
			clock: [0.8, -1.42, -1.2],
			dust: [6, 7, 9],
			hud: {left: 0, bottom: 112, fs: 17, align: 'center'},
		},
		{
			fov: 22,
			tx: -1.3,
			ty: 0.25,
			w0: 2.3,
			w1: 2.3,
			big: 1.45,
			y2: -0.86,
			follow: 0,
			fx: 0.58,
			wN: 2.1,
			nx: 0.26,
			ny: -0.76,
			nz: 0.9,
			g: {x: -0.3, y: 0.34, z: -1.3, ry: -0.42, rz: 0.06, s: 0.84},
			cam: {z0: 11.0, z1: 9.7, punch: 1.5, pull: 1.25, x0: -0.95, x1: -0.1, truck: 0.06, xEnd: 0.2, y: 0.1, lookX: 0.05, lookY: 0.05},
			X: [1.5, 0.74, 0.45],
			xSize: 0.98,
			xAmp: 0.13,
			sc: 1.2,
			clap: [2.75, 1.85, -1.7],
			cd: [0.25, 2.25, -2.3],
			poster: [3.1, 0.2, -2.6],
			fg: [-2.05, -1.1, 3.3],
			clock: [1.3, -1.0, -1.2],
			dust: [11, 6, 9],
			hud: {left: 132, bottom: 70, fs: 17, align: 'left'},
		},
	);
	return (
		<AbsoluteFill style={{background: BG}}>
			{ok && tcs ? (
				<Stage3D bg={BG} fov={lay.fov} env={0.32} envRot={0.6 + f * 0.004} fog={[BG, 9.5, 30]}>
					<World lay={lay} tcs={tcs} />
					<Mounted onReady={() => continueRender(hold)} />
				</Stage3D>
			) : null}
			{ok ? <FgPhone lay={lay} /> : null}
			{/* 2 dòng chữ li ti cố định kiểu HUD (như ref) */}
			<div
				style={{
					position: 'absolute',
					left: lay.hud.left,
					right: lay.hud.align === 'center' ? 0 : undefined,
					bottom: lay.hud.bottom,
					textAlign: lay.hud.align,
					fontFamily: MONO,
					fontSize: lay.hud.fs,
					lineHeight: 1.5,
					letterSpacing: '0.1em',
					color: 'rgba(214,244,240,.34)',
					whiteSpace: 'pre',
				}}
			>
				{/* chỉ lặp lại tên khoá + đúng câu của cảnh này (không thêm câu chữ mới); muốn bỏ lớp HUD thì xoá nguyên thẻ div */}
				{'AI MEDIA MASTERY  ·  MAGENTX\nBẠN SẼ TIẾP TỤC SÁNG TẠO  ·  CỨ ĐỂ HỌ NHÌN'}
			</div>
		</AbsoluteFill>
	);
};
