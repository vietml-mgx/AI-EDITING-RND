// S15 · khung ngắm máy quay + clapper + thẻ phim cấp độ + con dấu BẢN GỐC + CTA/end card (257 frame) — DOM 2.5D nhiều tầng.
// Thế giới thật bằng translateZ: mặt bàn −60 · bảng 0 · thanh cố định +18 · thanh gập +34 · thẻ phim +14…+32 · bụi tiền cảnh +150…+600.
// Camera = scale3d (tương đương dolly thật) + rotateX/Y/Z + pan, áp lên CẢ thế giới → nền, bóng, bụi đều có parallax.
// Mốc: f0–3 chớp trắng tan (f0 = trắng 100 %) · f0–14 vào nét · f6–25 gõ nhãn đỏ · f10–36 điền tay ô slate · f28–38 giật lùi
//      · f30/48/67/85 thẻ rơi (chạm bảng f37/55/74/92 = đúng lưới phách) · f96–116 thanh gập mở · f110–138 gõ "đều ở AI MEDIA MASTERY"
//      · f130–142 gạch chân đỏ · f136–144 lấy đà · f147 ĐẬP + cán dấu nện BẢN GỐC · f147–161 lùi ra end card · f151 logo khoá
//      · f156/163 "Đăng ký" / "ngay" · f177 dòng phụ · f184 thẻ CẤP ĐỘ 01 nhấc lên · f197 logo MagentX · f220 bấm chụp + ảnh bay vào
//      ô thumbnail · f236 vệt sáng quét CTA · f239 gợn qua 4 thẻ · đẩy vào liên tục tới frame cuối.
// Muốn thẻ CHẠM bảng đúng f30/48/67/85 (thay vì bắt đầu rơi): đổi DROP thành [23, 41, 60, 78].
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {IN_OUT, LAND} from '../../motion/easing';
import {IN_OUT_80} from '../../motion/motion2';
import {FUT, IN3, OUT3, P, c01, flo, mix, rnd, useFmt} from './kit';
import {BH, BW, Bar, Board, CARD, CREAM, type Caster, Defs, FIX, FLAP, FilmCard, FilmStrip, Icon, LX, LY, Leaf, PIV, RED, STAMP, Stamper, TABLE_Z, Table} from './s15_parts';

const SLAM = 147;
const PERSP = 1400;
const DROP = [30, 48, 67, 85]; // thẻ bắt đầu rơi (chạm bảng sau 7 frame = đúng phách 37/55/74/92)
const FALL = 7;
const CARDS = [
	{x: -372, y: 546, r: -7, z: 14},
	{x: -124, y: 560, r: 4, z: 20},
	{x: 124, y: 548, r: -3, z: 26},
	{x: 372, y: 562, r: 6, z: 32},
];

type Pose = {cx: number; cy: number; s: number; rx: number; ry: number; rz: number};
type Lay = {
	pic: {l: number; t: number; w: number; h: number}; // vùng ảnh của khung ngắm (px khung)
	A: Pose & {vx: number}; // cận macro mở cảnh (trôi ngang vx px thế giới/frame)
	B: Pose & {vx: number; vs: number}; // lùi ra thấy cả bảng, lia theo thẻ rơi
	D: Pose & {vs: number; py: number; ps: number}; // ngước lên khe thanh gập + dòng gõ (py/ps: lấy đà lùi trước cú đập)
	E: Pose & {vs: number; vx: number}; // end card (cx/cy/s = trạng thái ở frame cuối trừ đi phần trôi: đẩy vào vs/frame, trôi ngang vx px thế giới/frame)
	cta: {x: number; logoY: number; logoW: number; l1Y: number; l1S: number; two: boolean; subY: number; subS: number; mxY: number; mxW: number};
	shutter: [number, number];
	thumb: [number, number];
	flip: [number, number];
	bandB: [number, number]; // dải lệch nét phía dưới ở đoạn thẻ rơi: [độ nhoè px, mép trên dải (0..1 chiều cao ô ngắm)] — thẻ phải nằm trong vùng nét
};
const mixP = (a: Pose, b: Pose, t: number): Pose => ({cx: mix(a.cx, b.cx, t), cy: mix(a.cy, b.cy, t), s: mix(a.s, b.s, t), rx: mix(a.rx, b.rx, t), ry: mix(a.ry, b.ry, t), rz: mix(a.rz, b.rz, t)});

/** camera là hàm thuần của frame (shake=false: chỉ đường đi chính, dùng để tính nhoè chuyển động) */
const camAt = (f: number, lay: Lay, shake = true): Pose => {
	const A: Pose = {cx: lay.A.cx + f * lay.A.vx, cy: lay.A.cy + f * 0.3, s: lay.A.s + f * 0.0034, rx: lay.A.rx, ry: lay.A.ry + f * 0.1, rz: lay.A.rz + f * 0.035};
	const tb = f - 38;
	const B: Pose = {cx: lay.B.cx + tb * lay.B.vx + 14 * Math.sin(tb / 9), cy: lay.B.cy + tb * 0.4, s: lay.B.s + tb * lay.B.vs, rx: lay.B.rx, ry: lay.B.ry - tb * 0.12, rz: lay.B.rz - tb * 0.024};
	const td = f - 124;
	const pre = IN3(c01((f - 138) / 9)); // lấy đà: máy bắt đầu lùi + ngả xuống ngay trước cú đập
	const dr = td < 0 ? td * 0.55 : 16 * (1 - Math.exp(-td / 9)); // pan tới nơi rồi chậm dần (không dừng hẳn)…
	const D: Pose = {cx: lay.D.cx + dr, cy: lay.D.cy - dr * 0.55 + pre * lay.D.py, s: lay.D.s + (Math.max(0, f - 108) ** 2.4 / 38 ** 1.4) * lay.D.vs - pre * lay.D.ps, rx: lay.D.rx, ry: lay.D.ry - td * 0.05, rz: lay.D.rz + td * 0.022}; // …trong khi cú đẩy vào nhanh dần tới cú đập
	const te = f - SLAM;
	const E: Pose = {cx: lay.E.cx + (te - 110) * lay.E.vx, cy: lay.E.cy, s: lay.E.s + te * lay.E.vs, rx: lay.E.rx + te * 0.008, ry: lay.E.ry + te * 0.014, rz: lay.E.rz - 0.7 + te * 0.0115}; // end card: đẩy vào + xoay rất chậm, không bao giờ dừng
	let p = mixP(A, B, P(f, 28, 38, IN_OUT_80));
	p = mixP(p, D, P(f, 96, 124, IN_OUT_80));
	p = mixP(p, E, P(f, SLAM, SLAM + 14, LAND));
	if (!shake) return p;
	// tay cầm máy (chu kỳ nguyên tố) + rung va chạm: 4 thẻ chạm bảng, cú đập
	let sx = flo(f, 5) * 7 + flo(f, 3, 0.3) * 3.5;
	let sy = flo(f, 7, 0.2) * 6 + flo(f, 2, 0.6) * 2.2;
	let sr = flo(f, 11) * 0.3;
	for (const d of DROP) {
		const t = f - (d + FALL);
		if (t >= 0) {
			const e = Math.exp(-t / 3.2);
			sy += 7 * e * Math.cos(t * 1.7);
			sr += 0.22 * e * Math.sin(t * 1.9 + d);
		}
	}
	if (te >= 0) {
		const e = Math.exp(-te / 4.5);
		sx += 18 * e * Math.sin(te * 2.3);
		sy += 12 * e * Math.cos(te * 1.9);
		sr += 1.1 * e * Math.sin(te * 2.1);
	}
	return {cx: p.cx + sx / p.s, cy: p.cy + sy / p.s, s: p.s, rx: p.rx + flo(f, 7, 0.5) * 0.5, ry: p.ry + flo(f, 5, 0.7) * 0.7, rz: p.rz + sr};
};

/* ── dòng gõ trong khe thanh gập ── */
const L1 = 'đều ở';
const L2 = 'AI MEDIA MASTERY';
const Typed: React.FC<{f: number}> = ({f}) => {
	const n = ((f - 110) * 24) / 30; // số ký tự đã gõ (thực) — bắt đầu khi khe thanh gập đã mở đủ, không ký tự nào bị thanh che
	const ch = (t: string, off: number) =>
		t.split('').map((c, i) => {
			const a = c01(n - (off + i));
			return (
				<span key={i} style={{opacity: a, whiteSpace: 'pre'}}>
					{c}
				</span>
			);
		});
	const ul = P(f, 130, 142, IN_OUT);
	if (f < 109 || f >= SLAM) return null; // cú đập "nuốt" dòng chữ
	return (
		<div style={{position: 'absolute', left: 0, top: 0, transform: `translate3d(-104px, -262px, ${TABLE_Z + 3}px)`, whiteSpace: 'nowrap', color: '#fff', textShadow: '0 0 18px rgba(255,238,214,.32)'}}>
			<div style={{fontFamily: FUT, fontWeight: 400, fontStyle: 'italic', fontSize: 54, lineHeight: 1.3, letterSpacing: '0.01em', color: 'rgba(255,255,255,.94)'}}>{ch(L1, 0)}</div>
			<div style={{position: 'relative', display: 'inline-block', fontFamily: FUT, fontWeight: 900, fontStyle: 'italic', fontSize: 60, lineHeight: 1.3, letterSpacing: '0.012em'}}>
				{ch(L2, L1.length + 1)}
				{/* gạch chân đỏ vẽ tay: lộ dần từ trái sang (cắt bằng clip-path vì dash + non-scaling-stroke không dùng được pathLength) */}
				<svg viewBox="0 0 100 12" preserveAspectRatio="none" style={{position: 'absolute', left: -2, bottom: -9, width: '101%', height: 14, overflow: 'visible', clipPath: `inset(-12px ${(100 * (1 - ul)).toFixed(2)}% -12px -12px)`}}>
					<path d="M0,7 C22,3 48,10 70,6 S92,4 100,7" stroke={RED} strokeWidth={6} fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
				</svg>
			</div>
		</div>
	);
};

/* ── CTA + logo: nằm TRONG thế giới (trôi cùng camera), nổi +8 trên mặt bàn ── */
const Cta: React.FC<{f: number; lay: Lay}> = ({f, lay}) => {
	const c = lay.cta;
	if (f < SLAM + 3) return null;
	const word = (t: string, at: number, color: string, key: string) => {
		const p = P(f, at, at + 12, LAND);
		const o = c01((f - at) / 5);
		const g = c01((f - 236) / 16); // vệt sáng quét qua chữ
		return (
			<span key={key} style={{display: 'inline-block', marginRight: '0.24em', opacity: 0.45 * Math.min(1, o * 4) + 0.55 * o, transform: `translateY(${((1 - p) * 60).toFixed(1)}px)`, backgroundImage: `linear-gradient(105deg, ${color} ${(g * 150 - 40).toFixed(1)}%, #ffffff ${(g * 150 - 22).toFixed(1)}%, ${color} ${(g * 150 - 4).toFixed(1)}%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', padding: '0 0.04em'}}>
				{t}
			</span>
		);
	};
	const lg = P(f, SLAM + 4, SLAM + 18, LAND);
	const sub = P(f, 177, 190, LAND);
	const mx = P(f, 197, 211, LAND);
	const mxPop = 1 + 0.04 * Math.exp(-Math.max(0, f - 220) / 5) * (f >= 220 ? 1 : 0);
	return (
		<div style={{position: 'absolute', left: 0, top: 0, width: 0, height: 0, transform: `translate3d(${c.x}px, 0px, ${TABLE_Z + 8}px)`}}>
			<Img src={staticFile('aimm/logo-cauvong-trang.png')} style={{position: 'absolute', left: 0, top: c.logoY, width: c.logoW, height: (c.logoW * 730) / 1203, maxWidth: 'none', opacity: c01((f - (SLAM + 4)) / 5), transform: `translateY(${((1 - lg) * 46).toFixed(1)}px) scale(${(1.1 - 0.1 * lg).toFixed(4)})`, transformOrigin: '0 50%', filter: `drop-shadow(0 10px 18px rgba(0,0,0,.55)) blur(${((1 - lg) * 6).toFixed(1)}px)`}} />
			<div style={{position: 'absolute', left: -6, top: c.l1Y, fontFamily: FUT, fontWeight: 900, fontSize: c.l1S, lineHeight: 1.25, letterSpacing: '-0.02em', whiteSpace: 'nowrap', filter: 'drop-shadow(0 10px 22px rgba(0,0,0,.6)) drop-shadow(0 0 26px rgba(255,214,170,.14))'}}>
				{word('Đăng ký', 156, '#f6efe0', 'a')}
				{c.two ? <br /> : null}
				{word('ngay', 163, '#ffb48a', 'b')}
			</div>
			<div style={{position: 'absolute', left: 0, top: c.subY, display: 'flex', alignItems: 'center', fontFamily: FUT, fontWeight: 700, fontSize: c.subS, lineHeight: 1.3, color: CREAM, whiteSpace: 'nowrap', opacity: c01((f - 177) / 5), transform: `translateY(${((1 - sub) * 34).toFixed(1)}px)`, clipPath: `inset(-20% ${(100 * (1 - P(f, 177, 189, OUT3))).toFixed(1)}% -20% -5%)`, filter: 'drop-shadow(0 6px 14px rgba(0,0,0,.6))'}}>
				<div style={{width: 0, height: 0, borderLeft: `${c.subS * 0.34}px solid #ffb48a`, borderTop: `${c.subS * 0.22}px solid transparent`, borderBottom: `${c.subS * 0.22}px solid transparent`, marginRight: c.subS * 0.3, transform: `translateX(${(flo(f, 2) * 3).toFixed(1)}px)`}} />
				bắt đầu từ cấp độ 01
			</div>
			<Img src={staticFile('brand/magentx-logo.png')} style={{position: 'absolute', left: 0, top: c.mxY, width: c.mxW, height: (c.mxW * 350) / 1450, maxWidth: 'none', opacity: 0.94 * c01((f - 197) / 6), transform: `translateY(${((1 - mx) * 22).toFixed(1)}px) scale(${mxPop.toFixed(4)})`, transformOrigin: '0 50%'}} />
		</div>
	);
};

/* ── bụi lơ lửng nhiều tầng: hạt nhỏ gần mặt bàn + đốm bokeh to sát ống kính ── */
const Motes: React.FC<{f: number; s: number}> = ({f, s}) => (
	<>
		{Array.from({length: 42}).map((_, i) => {
			const big = i < 11;
			const z = big ? 360 + rnd(i, 71) * 260 : 60 + rnd(i, 71) * 300;
			if (s * z > 1180) return null;
			const sp = 0.25 + rnd(i, 72) * 0.9;
			const x = ((rnd(i, 73) * 2400 + f * sp * (big ? 1.4 : 0.8)) % 2400) - 1200 + (big ? 0 : 300);
			const y = ((rnd(i, 74) * 2200 - f * sp * 0.5 + 22000) % 2200) - 800;
			const r = big ? 22 + rnd(i, 75) * 40 : 2 + rnd(i, 75) * 3.5;
			const o = big ? 0.07 + rnd(i, 76) * 0.09 : (0.22 + rnd(i, 76) * 0.4) * (0.6 + 0.4 * flo(f, 3 + (i % 4), rnd(i, 77)));
			return <Leaf key={i} x={x} y={y} z={z} w={r * 2} h={r * 2} blur={big ? 7 + rnd(i, 78) * 6 : 0.6 + z / 110} style={{borderRadius: '50%', background: big ? `radial-gradient(circle, rgba(255,232,200,${(o * 0.75).toFixed(3)}) 55%, rgba(255,240,214,${o.toFixed(3)}) 80%, rgba(255,240,214,0) 100%)` : `rgba(255,244,226,${o.toFixed(3)})`}} />;
		})}
	</>
);

/* ── toàn bộ hình trong ô ngắm tại frame f ── */
const Shot: React.FC<{f: number; lay: Lay; VW: number; VH: number}> = ({f, lay, VW, VH}) => {
	const cam = camAt(f, lay);
	const {pic} = lay;
	const ox = pic.l + pic.w / 2;
	const oy = pic.t + pic.h / 2;
	const te = f - SLAM;

	// thanh gập: mở f100–122, lấy đà f136–144, đập 3 frame (tăng tốc), nảy 1 nhịp nhỏ
	let ang = -(32 * P(f, 96, 116, IN_OUT) + 4.5 * P(f, 136, 144, IN_OUT));
	if (f >= 144 && f < SLAM) ang *= 1 - ((f - 144) / 3) ** 2;
	if (te >= 0) ang = te < 6 ? -3.2 * Math.exp(-te / 2.4) * Math.sin((te / 6) * Math.PI) : 0;
	const lift = ang * 0.14; // đầu tự do nhấc về phía máy khi mở
	const ar = (ang * Math.PI) / 180;
	const flapC = {x: PIV.x + (FLAP.len / 2 - FLAP.back) * Math.cos(ar) + (FLAP.h / 2) * Math.sin(ar), y: PIV.y + (FLAP.len / 2 - FLAP.back) * Math.sin(ar) - (FLAP.h / 2) * Math.cos(ar)};
	const flapBlur = f >= 144 && f <= SLAM ? [0, 5, 10, 3][f - 144] : 0;

	// 4 thẻ phim
	const cards = CARDS.map((c, k) => {
		const t0 = f - DROP[k];
		if (t0 < 0) return null;
		const u = c01(t0 / FALL);
		if (cam.s * (c.z + 900 * (1 - u * u)) > 1250) return null; // còn ở sau/sát mặt phẳng mắt → chưa vẽ (tránh đa giác vỡ phối cảnh)
		const t = t0 - FALL;
		const sg = k % 2 ? 1 : -1;
		const wob = t >= 0 ? Math.exp(-t / 4) * Math.cos(t * 1.15) : 0;
		const j = te - k >= 0 ? Math.exp(-(te - k) / 3.6) : 0; // nảy khi clapper đập (lệch nhau 1 frame)
		// đuôi: f184 thẻ CẤP ĐỘ 01 nhấc lên (khớp dòng "bắt đầu từ cấp độ 01"); f239 một gợn chạy qua 4 thẻ
		const pop = k === 0 ? P(f, 184, 191, LAND) - P(f, 199, 212, IN_OUT) : 0;
		const tr = f - (239 + 2 * k);
		const rip = tr >= 0 ? Math.exp(-tr / 4) * Math.abs(Math.sin(tr * 0.8)) : 0;
		return {
			k,
			x: c.x + sg * 9 * (t >= 0 ? 1 - LAND(c01(t / 10)) : 1) + sg * 3 * j * Math.sin((te - k) * 1.6) - 10 * pop,
			y: c.y - 12 * j * Math.abs(Math.sin((te - k) * 0.9)) - 14 * pop - 7 * rip,
			z: c.z + 900 * (1 - u * u) + 16 * j * Math.abs(Math.sin((te - k) * 0.9)) + 62 * pop + 22 * rip,
			r: c.r + sg * 26 * (1 - u) ** 1.5 + sg * 2.6 * wob + sg * 2.6 * j * Math.cos((te - k) * 1.3) + 3.5 * pop + sg * 1.8 * rip,
			blur: ((1 - u * u) * 900 * 13) / 900,
			sc: 1 + 0.035 * (t >= 0 ? Math.exp(-t / 2.5) : 0) + 0.05 * pop,
		};
	});

	// cán dấu: lao xuống f140–147, ấn 3 frame, nhấc đi
	const su = c01((f - 140) / 7);
	const sv = c01((te - 2) / 7) ** 1.6;
	const stz = te < 0 ? 6 + 840 * (1 - su * su) : 6 + 860 * sv;
	const stOn = f >= 140 && sv < 1 && cam.s * (stz + 210) < 1260;
	const stp = {x: STAMP.x + (te < 0 ? 30 * (1 - su) : -360 * sv), y: STAMP.y + (te < 0 ? 60 * (1 - su) : 500 * sv), z: stz, r: STAMP.r + 14 * sv, blur: te < 0 ? (1 - su * su) * 16 : sv * 18};

	// vật đổ bóng (toạ độ thế giới)
	const casters: Caster[] = [
		{x: 0, y: BH / 2, w: BW, h: BH, z: -8, rad: 16, k: 1.25},
		{x: FIX.x + FIX.w / 2, y: FIX.y + FIX.h / 2, w: FIX.w, h: FIX.h, z: FIX.z, rad: 7, k: 1.1},
		{x: flapC.x, y: flapC.y, w: FLAP.len, h: FLAP.h, r: ang, z: FLAP.z + Math.abs(lift) * 7, rad: 7, k: 1.1},
	];
	for (const c of cards) if (c) casters.push({x: c.x, y: c.y, w: CARD.w, h: CARD.h, r: c.r, z: c.z, rad: 7, k: 1.15});
	if (stOn) casters.push({x: stp.x, y: stp.y, w: STAMP.w + 56, h: STAMP.h + 50, r: stp.r, z: stp.z + 20, rad: 18, k: 1.3});
	const onBoard = casters.slice(1);

	// va chạm: clapper giật nhẹ
	const kick = te >= 0 ? Math.exp(-te / 3) : 0;
	const kx = 5 * kick * Math.sin(te * 2.6);
	const ky = 9 * kick * Math.cos(te * 2.2);

	// lấy nét + phơi sáng đầu cảnh, nhoè chuyển động khi giật lùi
	const foc = 1 - P(f, 0, 14, OUT3);
	// nhoè chuyển động tự động theo vận tốc camera trên màn hình (pan + zoom), chỉ bật khi > 7 px/frame
	const c1 = camAt(f, lay, false);
	const c0 = camAt(f - 1, lay, false);
	const vpx = Math.hypot((c1.cx - c0.cx) * c1.s, (c1.cy - c0.cy) * c1.s) + (Math.abs(c1.s - c0.s) / c1.s) * 520;
	const mb = f > 0 && te !== 0 ? Math.min(7, Math.max(0, 0.1 * (vpx - 8))) : 0; // frame chạm (f147) giữ sắc như chớp đèn
	const gblur = 17 * foc + 0.3 * mb; // tâm khung giữ gần nét, rìa nhoè mạnh (lớp "zoom blur" hình vành bên dưới)
	const expo = 1 + 0.75 * (1 - P(f, 0, 9, OUT3));

	// lệch nét theo dải (tilt-shift): mạnh ở cận macro và lúc dồn nét vào dòng gõ, tắt ở end card
	const o1 = P(f, 28, 38, IN_OUT_80);
	const up = P(f, 96, 124, IN_OUT_80);
	const bk = P(f, SLAM, SLAM + 8, LAND);
	const rk = P(f, 139, SLAM, IN_OUT); // dồn nét từ dòng chữ xuống chỗ con dấu sắp nện
	const tsB = mix(mix(7, lay.bandB[0], o1), 9 * (1 - rk), up) * (1 - bk) + 1.6 * bk;
	const tsT = mix(mix(5, 2.6, o1), 3.2 + 5 * rk, up) * (1 - bk) + 1.6 * bk;
	const yB = mix(mix(0.56, lay.bandB[1], o1), 0.6, up) * (1 - bk) + 0.86 * bk;
	const yT = mix(mix(0.26, 0.2, o1), 0.09 + 0.24 * rk, up) * (1 - bk) + 0.1 * bk;
	const band = (top: number, h: number, blur: number, mask: string, key: string) =>
		blur < 0.3 ? null : <div key={key} style={{position: 'absolute', left: pic.l, top, width: pic.w, height: h, backdropFilter: `blur(${blur.toFixed(1)}px)`, WebkitBackdropFilter: `blur(${blur.toFixed(1)}px)`, maskImage: mask, WebkitMaskImage: mask}} />;

	const sweep = (f * 5.2) % 1900;
	const tf = `scale3d(${cam.s.toFixed(4)}, ${cam.s.toFixed(4)}, ${cam.s.toFixed(4)}) rotateX(${cam.rx.toFixed(3)}deg) rotateY(${cam.ry.toFixed(3)}deg) rotateZ(${cam.rz.toFixed(3)}deg) translate3d(${(-cam.cx).toFixed(2)}px, ${(-cam.cy).toFixed(2)}px, 0px)`;
	const puff = te >= 0 && te < 18;

	return (
		<div style={{position: 'absolute', left: 0, top: 0, width: VW, height: VH, overflow: 'hidden', background: '#0b0a0a'}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: VW, height: VH, perspective: PERSP, perspectiveOrigin: `${ox}px ${oy}px`, filter: gblur > 0.3 || expo > 1.01 ? `blur(${gblur.toFixed(1)}px) brightness(${expo.toFixed(3)})` : undefined}}>
				<div style={{position: 'absolute', left: ox, top: oy, width: 0, height: 0, transformStyle: 'preserve-3d', transform: tf}}>
					<Table casters={casters} lx={f * 3.4} />
					{/* quầng sáng hắt từ giấy xuống bàn */}
					<Leaf x={-40} y={250} z={TABLE_Z + 1} w={1700} h={1400} style={{borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(255,232,196,.13), rgba(255,232,196,.04) 45%, transparent 68%)'}} />
					{/* dải phim âm bản: một dải luồn dưới mép trái bảng, một dải vắt góc trên phải */}
					<Leaf x={-770} y={215} z={TABLE_Z + 3} w={1100} h={126} r={-20}>
						<FilmStrip w={1100} />
					</Leaf>
					<Leaf x={640} y={-520} z={TABLE_Z + 3} w={1000} h={126} r={17}>
						<FilmStrip w={1000} />
					</Leaf>
					<Typed f={f} />
					<Cta f={f} lay={lay} />
					{/* CLAPPER */}
					<div style={{position: 'absolute', left: 0, top: 0, width: 0, height: 0, transformStyle: 'preserve-3d', transform: `translate3d(${kx.toFixed(2)}px, ${ky.toFixed(2)}px, 0px)`}}>
						{[5, 4, 3, 2, 1].map((i) => (
							<Leaf key={i} x={0.7 * i} y={BH / 2 + 1.5 * i} z={-3 * i} w={BW} h={BH} style={{borderRadius: 16, background: `linear-gradient(170deg, rgb(${196 - i * 14},${186 - i * 14},${158 - i * 15}), rgb(${150 - i * 13},${140 - i * 13},${112 - i * 12}))`}} />
						))}
						<Leaf x={0} y={BH / 2} z={0} w={BW} h={BH}>
							<Board f={f} casters={onBoard} stamp={te >= 0 ? 1 : 0} fresh={te >= 0 ? Math.exp(-te / 9) : 0} sweep={sweep} />
						</Leaf>
						{[4, 3, 2, 1].map((i) => (
							<Leaf key={'fx' + i} x={FIX.x + FIX.w / 2 + 0.4 * i} y={FIX.y + FIX.h / 2 + 1.5 * i} z={FIX.z - 4 * i} w={FIX.w} h={FIX.h} style={{borderRadius: 7, background: '#050505'}} />
						))}
						<Leaf x={FIX.x + FIX.w / 2} y={FIX.y + FIX.h / 2} z={FIX.z} w={FIX.w} h={FIX.h} style={{overflow: 'hidden', borderRadius: 7}}>
							<Bar w={FIX.w} h={FIX.h} dir={-1} seed={81} />
							<div style={{position: 'absolute', left: 0, top: 0}}>
								<div style={{position: 'absolute', left: flapC.x + LX * 16 - FLAP.len / 2 - FIX.x, top: flapC.y + LY * 16 - FLAP.h / 2 - FIX.y, width: FLAP.len, height: FLAP.h, borderRadius: 7, background: 'rgba(0,0,0,.55)', transform: `rotate(${ang.toFixed(2)}deg)`, filter: 'blur(7px)'}} />
							</div>
						</Leaf>
						{/* thanh gập: xoay quanh bản lề + nhấc đầu tự do */}
						<div style={{position: 'absolute', left: 0, top: 0, width: 0, height: 0, transformStyle: 'preserve-3d', transform: `translate3d(${PIV.x}px, ${PIV.y}px, 0px) rotateZ(${ang.toFixed(3)}deg) rotateY(${lift.toFixed(3)}deg)`}}>
							{[3, 2, 1].map((i) => (
								<Leaf key={i} x={FLAP.len / 2 - FLAP.back + 0.4 * i} y={-FLAP.h / 2 + 1.5 * i} z={FLAP.z - 4 * i} w={FLAP.len} h={FLAP.h} blur={flapBlur} style={{borderRadius: 7, background: '#050505'}} />
							))}
							<Leaf x={FLAP.len / 2 - FLAP.back} y={-FLAP.h / 2} z={FLAP.z} w={FLAP.len} h={FLAP.h} blur={flapBlur}>
								<Bar w={FLAP.len} h={FLAP.h} dir={1} seed={91} />
							</Leaf>
						</div>
						{cards.map((c) =>
							c ? (
								<Leaf key={c.k} x={c.x} y={c.y} z={c.z} w={CARD.w} h={CARD.h} r={c.r} blur={c.blur} sc={c.sc}>
									<FilmCard k={c.k} g={(f * 4.2 + c.k * 96) % 640} />
								</Leaf>
							) : null,
						)}
					</div>
					{stOn ? <Stamper x={stp.x} y={stp.y} z={stp.z} r={stp.r} blur={stp.blur} /> : null}
					{/* bụi phấn bắn ra khi đập */}
					{puff
						? Array.from({length: 22}).map((_, i) => {
								const along = i < 14;
								const x0 = along ? -430 + rnd(i, 91) * 880 : STAMP.x + (rnd(i, 91) - 0.5) * (STAMP.w + 40);
								const y0 = along ? -84 + (rnd(i, 92) - 0.5) * 10 : STAMP.y + (rnd(i, 92) < 0.5 ? -1 : 1) * (STAMP.h / 2 + 8);
								const a = along ? -Math.PI / 2 + (rnd(i, 93) - 0.5) * 2.4 : rnd(i, 93) * 6.283;
								const v = 30 + rnd(i, 94) * 110;
								const d = v * (1 - Math.exp(-te / 5));
								const r = 2 + rnd(i, 95) * 4;
								return <Leaf key={i} x={x0 + Math.cos(a) * d} y={y0 + Math.sin(a) * d} z={40 + d * 0.5} w={r * 2} h={r * 2} blur={1 + d / 60} o={0.7 * (1 - te / 18)} style={{borderRadius: '50%', background: along ? '#f3ecdc' : '#e9b7a8'}} />;
							})
						: null}
					<Motes f={f} s={cam.s} />
				</div>
			</div>
			{/* lệch nét theo dải */}
			{band(pic.t, pic.h * yT, tsT, 'linear-gradient(to bottom, #000 0%, #000 25%, transparent 100%)', 't1')}
			{band(pic.t, pic.h * yT * 0.55, tsT * 1.3, 'linear-gradient(to bottom, #000 0%, transparent 100%)', 't2')}
			{band(pic.t + pic.h * yB, pic.h * (1 - yB), tsB, 'linear-gradient(to bottom, transparent 0%, #000 70%)', 'b1')}
			{band(pic.t + pic.h * (yB + (1 - yB) * 0.45), pic.h * (1 - yB) * 0.55, tsB * 1.2, 'linear-gradient(to bottom, transparent 0%, #000 80%)', 'b2')}
			{/* nhoè chuyển động kiểu zoom: rìa nhoè, tâm nét */}
			{band(pic.t, pic.h, mb * 1.5, 'radial-gradient(ellipse 62% 62% at 50% 50%, transparent 18%, #000 92%)', 'zb')}
			{/* tối 4 góc trong ô ngắm */}
			<div style={{position: 'absolute', left: pic.l, top: pic.t, width: pic.w, height: pic.h, background: 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 48%, rgba(0,0,0,.5) 100%)'}} />
		</div>
	);
};

/* ── giao diện máy quay (bám khung): dọc = 2 dải trên/dưới; ngang = dải trái + dải phải ── */
const MODES = ['SLO-MO', 'VIDEO', 'PHOTO', 'PORTRAIT', 'PANO'];
const Ui: React.FC<{f: number; lay: Lay; land: boolean; VW: number; VH: number}> = ({f, lay, land, VW, VH}) => {
	const {pic} = lay;
	const lit = P(f, 0, 14, IN_OUT);
	const g = Math.round(mix(0x55, 0xff, lit));
	const pr = (a: number) => (f >= a ? (f < a + 3 ? (f - a + 1) / 3 : Math.max(0, 1 - (f - a - 2) / 6)) : 0);
	const press = Math.max(pr(220), 0.5 * pr(SLAM));
	const core = 100 - 20 * press + 1.2 * flo(f, 2);
	const modeStyle = (i: number): React.CSSProperties => ({fontFamily: FUT, fontWeight: 700, fontSize: land ? 18 : 21, lineHeight: 1.3, letterSpacing: '0.16em', color: i === 2 ? '#f2c230' : 'rgba(255,255,255,.72)', whiteSpace: 'nowrap'});
	const round = (c: [number, number], d: number, style: React.CSSProperties, children?: React.ReactNode) => (
		<div style={{position: 'absolute', left: c[0] - d / 2, top: c[1] - d / 2, width: d, height: d, borderRadius: '50%', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', ...style}}>{children}</div>
	);
	return (
		<>
			{land ? (
				<>
					<div style={{position: 'absolute', left: 0, top: 0, width: pic.l, height: VH, background: '#000'}} />
					<div style={{position: 'absolute', left: pic.l + pic.w, top: 0, width: VW - pic.l - pic.w, height: VH, background: '#000'}} />
					{(['flash', 'live', 'timer', 'filter'] as const).map((k, i) => (
						<div key={k} style={{position: 'absolute', left: pic.l / 2 - 22, top: 168 + i * 248 - 22}}>
							<Icon kind={k} o={i === 0 ? 0.9 : 0.75} />
						</div>
					))}
					<div style={{position: 'absolute', right: VW - (lay.shutter[0] - 90), top: lay.shutter[1] - 2 * 58 - 12, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 0}}>
						{MODES.map((m, i) => (
							<div key={m} style={{...modeStyle(i), height: 58, display: 'flex', alignItems: 'center'}}>
								{m}
							</div>
						))}
					</div>
				</>
			) : (
				<>
					<div style={{position: 'absolute', left: 0, top: 0, width: VW, height: pic.t, background: '#000'}} />
					<div style={{position: 'absolute', left: 0, top: pic.t + pic.h, width: VW, height: VH - pic.t - pic.h, background: '#000'}} />
					{(
						[
							['flash', 84],
							['chev', 540],
							['live', 870],
							['filter', 994],
						] as const
					).map(([k, x]) => (
						<div key={k} style={{position: 'absolute', left: x - 22, top: pic.t / 2 + 6 - 22}}>
							<Icon kind={k} o={k === 'chev' ? 0.9 : 0.8} />
						</div>
					))}
					{MODES.map((m, i) => (
						<div key={m} style={{...modeStyle(i), position: 'absolute', left: 540 + (i - 2) * 196 - 150, width: 300, textAlign: 'center', top: pic.t + pic.h + 30}}>
							{m}
						</div>
					))}
				</>
			)}
			{/* nút chụp: lõi xám → trắng khi máy "lên hình", nhấn theo phách */}
			{round(lay.shutter, 124, {border: '6px solid #fff'}, <div style={{width: core, height: core, borderRadius: '50%', background: `rgb(${g},${g},${g})`}} />)}
			{round(lay.flip, 78, {background: '#1d1d1d'}, <Icon kind="flip" size={40} o={0.92} rot={land ? 90 : 0} />)}
			<div style={{position: 'absolute', left: lay.thumb[0] - 44, top: lay.thumb[1] - 44, width: 88, height: 88, borderRadius: 11, background: '#141414', boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,.14)'}} />
		</>
	);
};

export const S15: React.FC = () => {
	const f = useCurrentFrame();
	const {VW, VH, land, L} = useFmt();
	// MỘT bảng bố cục: khung dọc 1080×1920 | khung ngang 1920×1080
	const lay = L<Lay>(
		{
			pic: {l: 0, t: 110, w: 1080, h: 1440},
			A: {cx: -228, cy: 178, s: 1.78, rx: 10, ry: -5, rz: -2.4, vx: 2.2},
			B: {cx: -118, cy: 262, s: 1.14, rx: 7, ry: 4, rz: 1.6, vx: 2.1, vs: -0.0018},
			D: {cx: 130, cy: 96, s: 1.45, rx: 5, ry: 2.5, rz: -1.3, vs: 0.0042, py: 30, ps: 0.08},
			E: {cx: 0, cy: 600, s: 0.695, rx: 3.5, ry: -0.6, rz: 0, vs: 0.0015, vx: 0},
			cta: {x: -450, logoY: 708, logoW: 330, l1Y: 900, l1S: 148, two: false, subY: 1086, subS: 74, mxY: 1234, mxW: 250},
			shutter: [540, 1768],
			thumb: [112, 1768],
			flip: [968, 1768],
			bandB: [3.2, 0.74],
		},
		{
			pic: {l: 120, t: 0, w: 1480, h: 1080},
			A: {cx: -150, cy: 118, s: 1.9, rx: 10, ry: -6, rz: -2.2, vx: 2.6},
			B: {cx: -110, cy: 250, s: 1.16, rx: 7, ry: 5, rz: 1.4, vx: 3.2, vs: 0.001},
			D: {cx: 80, cy: 78, s: 1.42, rx: 5.5, ry: 3, rz: -1.1, vs: 0.004, py: 60, ps: 0.14},
			E: {cx: 275, cy: 250, s: 0.713, rx: 3.5, ry: -1, rz: 0, vs: 0.0017, vx: 1.0},
			cta: {x: 552, logoY: -122, logoW: 330, l1Y: 76, l1S: 128, two: true, subY: 420, subS: 44, mxY: 520, mxW: 240},
			shutter: [1812, 540],
			thumb: [1812, 842],
			flip: [1812, 238],
			bandB: [1.4, 0.9],
		},
	);
	const {pic} = lay;

	// "ảnh vừa chụp" bay vào ô thumbnail (f220)
	const SHOOT = 220;
	const fly = P(f, SHOOT + 1, SHOOT + 14, LAND);
	const k = 88 / Math.min(pic.w, pic.h);
	const pcx = pic.l + pic.w / 2;
	const pcy = pic.t + pic.h / 2;
	const cropX = ((pic.w - Math.min(pic.w, pic.h)) / 2) * fly;
	const cropY = ((pic.h - Math.min(pic.w, pic.h)) / 2) * fly;
	const sc = mix(1, k, fly);

	// chớp: f0–3 trắng toàn khung (nối màn trập S14); cú đập + bấm chụp chỉ chớp trong ô ngắm
	const white = f < 4 ? [1, 0.72, 0.4, 0.13][f] : 0;
	const blink = f >= SLAM && f < SLAM + 3 ? [0.16, 0.09, 0.03][f - SLAM] : f >= SHOOT && f < SHOOT + 3 ? [0.3, 0.16, 0.05][f - SHOOT] : 0;
	// ô lấy nét vàng: bật khi máy bắt nét (mở cảnh) và khi dồn nét lên dòng gõ
	const camNow = camAt(f, lay);
	const focusBox = (at: number, dur: number, w: [number, number], key: string) => {
		const t = f - at;
		if (t < 0 || t > dur) return null;
		// bám theo điểm thế giới (chiếu gần đúng: bỏ qua nghiêng vài độ)
		const c = [pcx + camNow.s * (w[0] - camNow.cx), pcy + camNow.s * (w[1] - camNow.cy)];
		const sz = 168 * (1 + 0.5 * (1 - LAND(c01(t / 7))));
		const o = (t < 2 ? (t + 1) / 3 : 1) * (t >= dur - 12 && t < dur - 10 ? 0.35 : 1) * (1 - c01((t - (dur - 6)) / 6));
		return (
			<div key={key} style={{position: 'absolute', left: c[0] - sz / 2, top: c[1] - sz / 2, width: sz, height: sz, boxSizing: 'border-box', border: '2.5px solid #f2c230', opacity: o}}>
				{[0, 1, 2, 3].map((i) => (
					<div key={i} style={{position: 'absolute', background: '#f2c230', ...(i < 2 ? {left: '50%', width: 2.5, height: 12, marginLeft: -1.25, [i ? 'bottom' : 'top']: 0} : {top: '50%', height: 2.5, width: 12, marginTop: -1.25, [i === 2 ? 'left' : 'right']: 0})}} />
				))}
			</div>
		);
	};

	return (
		<AbsoluteFill style={{background: '#000'}}>
			<Defs />
			<Shot f={f} lay={lay} VW={VW} VH={VH} />
			{focusBox(3, 20, [-240, 48], 'f1')}
			{focusBox(104, 17, [-28, -222], 'f2')}
			{blink > 0 ? <div style={{position: 'absolute', left: pic.l, top: pic.t, width: pic.w, height: pic.h, background: '#fff', opacity: blink}} /> : null}
			<Ui f={f} lay={lay} land={land} VW={VW} VH={VH} />
			{f > SHOOT ? (
				<div style={{position: 'absolute', left: 0, top: 0, width: VW, height: VH, transformOrigin: `${pcx}px ${pcy}px`, transform: `translate(${((lay.thumb[0] - pcx) * fly).toFixed(2)}px, ${((lay.thumb[1] - pcy) * fly).toFixed(2)}px) scale(${sc.toFixed(5)})`, clipPath: `inset(${(pic.t + cropY).toFixed(1)}px ${(VW - pic.l - pic.w + cropX).toFixed(1)}px ${(VH - pic.t - pic.h + cropY).toFixed(1)}px ${(pic.l + cropX).toFixed(1)}px round ${(11 / sc).toFixed(1)}px)`}}>
					<Shot f={SHOOT} lay={lay} VW={VW} VH={VH} />
					<div style={{position: 'absolute', inset: 0, background: '#fff', opacity: 0.55 * (1 - P(f, SHOOT, SHOOT + 10, OUT3))}} />
					<div style={{position: 'absolute', left: pic.l + cropX, top: pic.t + cropY, width: pic.w - 2 * cropX, height: pic.h - 2 * cropY, boxSizing: 'border-box', border: `${(2.5 / sc).toFixed(1)}px solid rgba(255,255,255,${(0.9 * fly).toFixed(2)})`, borderRadius: 11 / sc}} />
				</div>
			) : null}
			{white > 0 ? <AbsoluteFill style={{background: '#fff', opacity: white}} /> : null}
		</AbsoluteFill>
	);
};
