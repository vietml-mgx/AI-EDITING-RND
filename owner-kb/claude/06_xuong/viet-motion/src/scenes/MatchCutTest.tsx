import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {ENTER, GLIDE, IN_OUT, LAND, WRITE} from '../motion/easing';
import {cycle, progress, run} from '../motion/motion';
import {CANVAS, MONO, SANS} from '../motion/theme';

// TEST DẠNG 2 · CẮT KHỚP CHUYỂN ĐỘNG (match cut) — 10s, 9:16, màu MagentX. Học từ ref 021 (Flowz).
// 5 cảnh rời, 4 vết cắt cứng thật; mỗi vết cắt giấu trong chuyển động:
//  luật 1: cắt đúng lúc nhanh nhất — cảnh trước tăng tốc vào cắt (ease-in mũ 3), cảnh sau bắt đầu đúng tốc độ đó rồi chậm dần (ease-out mũ 3)
//          khớp tốc độ: ra quãng dA trong N frame, vào quãng dB trong M frame → dB = dA·M/N
//  luật 2: cùng hướng, cùng trục · luật 3: vật bàn giao cùng vị trí/cỡ ở frame cắt · luật 4: đổi nền sáng↔tối · luật 5: hình học tối giản lặp lại
// props.debug = hiện nhãn tên vết cắt + thanh thời gian để soát.

export type MatchCutTestProps = {debug?: boolean};

const W = CANVAS.width;
const H = CANVAS.height;
const CX = W / 2;
const CY = H / 2;
const DARK = '#022A32';
const MINT = '#00F7A9';
const LIGHT_BG = 'radial-gradient(ellipse 90% 70% at 50% 40%, #F2FFFA 0%, #D4F6EA 60%, #BFEFDF 100%)';
const DARK_BG = 'radial-gradient(ellipse 85% 65% at 50% 42%, #0C4650 0%, #04303A 55%, #01181E 100%)';
const SOFT = '0 0 1.5px rgba(255,255,255,0.55), 0 0 22px rgba(255,255,255,0.14)';
const SOFT_MINT = '0 0 1.5px rgba(0,247,169,0.8), 0 0 26px rgba(0,247,169,0.45)';

/* ── công cụ khớp tốc độ ───────────────────────────────────────────────── */
const K = 3;
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
/** Ra khỏi cảnh: tăng tốc vào cú cắt (t^K). Tốc độ cuối = K·(to−from)/(end−start). */
const outVal = (f: number, start: number, end: number, from: number, to: number) => from + (to - from) * clamp01((f - start) / (end - start)) ** K;
/** Vào cảnh: bắt đầu nhanh rồi chậm dần (1−(1−t)^K). Tốc độ đầu = K·(to−from)/(end−start). */
const inVal = (f: number, start: number, end: number, from: number, to: number) => from + (to - from) * (1 - (1 - clamp01((f - start) / (end - start))) ** K);
/** Quãng cảnh sau phải đi để khớp tốc độ cảnh trước: dB = dA·M/N. */
const match = (dA: number, N: number, M: number) => (dA * M) / N;

/* ── mốc vết cắt (frame) ───────────────────────────────────────────────── */
const CUT = [60, 114, 168, 228];
const CUT_NAME = ['phình → phình (nút → thẻ)', 'đi lên → đi lên', 'co về tâm → co tiếp (thanh → gạch chân)', 'chấm nở → iris phủ khung'];
const TOTAL = 300;

/* ── số liệu bàn giao từng vết cắt ─────────────────────────────────────── */
// cắt 1: chiều cao khối (pill → thẻ)
const C1 = {N: 18, M: 24, h0: 132, hCut: 600};
const C1_dB = match(C1.hCut - C1.h0, C1.N, C1.M); // ≈ 624
// cắt 2: trượt dọc lên
const C2 = {N: 16, M: 22, dA: 700};
const C2_dB = match(C2.dA, C2.N, C2.M); // ≈ 962
// cắt 3: co (log scale) — thanh prompt → gạch chân
const C3 = {N: 16, M: 16, sCut: 0.3};
const C3_dB = match(Math.log(C3.sCut), C3.N, C3.M); // log
// cắt 4: đường kính iris
const C4 = {N: 16, M: 16, d0: 12, dCut: 1600};
const C4_dB = match(C4.dCut - C4.d0, C4.N, C4.M); // ≈ 1588

const Bg: React.FC<{light: boolean}> = ({light}) => <AbsoluteFill style={{background: light ? LIGHT_BG : DARK_BG}} />;

const fadeUp = (f: number, at: number) => ({opacity: progress(f, at, 8, ENTER), transform: `translateY(${run(f, at, 12, LAND, 14, 0).toFixed(2)}px)`});
const leave = (f: number, at: number, dur = 6) => 1 - progress(f, at, dur, ENTER);

const Cursor: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
	<svg width={60} height={80} viewBox="0 0 30 40" style={{position: 'absolute', left: x, top: y, transform: `scale(${s})`, transformOrigin: '0 0', opacity: o, filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.25))'}}>
		<path d="M1 1 L1 30 L8.5 23 L13.5 35 L18.5 33 L13.5 21.5 L23 21.5 Z" fill="#FFFFFF" stroke={DARK} strokeWidth={1.6} strokeLinejoin="round" />
	</svg>
);

/* ── CẢNH 1 (sáng): nút Generate → phình cao (ra) ───────────────────────── */
const Scene1: React.FC<{f: number}> = ({f}) => {
	const press = f >= 26 && f < 32 ? 0.96 : 1;
	const h = f < CUT[0] - C1.N ? C1.h0 : outVal(f, CUT[0] - C1.N, CUT[0], C1.h0, C1.hCut);
	// bề ngang và bo góc ổn định trước cú cắt (vận tốc ≈ 0 ở frame cắt) → chuyển động nhìn thấy qua cắt là chiều cao
	const w = run(f, CUT[0] - C1.N, C1.N - 2, IN_OUT, 440, 880);
	const r = Math.min(h / 2, run(f, CUT[0] - C1.N, C1.N - 2, IN_OUT, 66, 48));
	const cx = run(f, 6, 20, GLIDE, 0, 1);
	const blur = f >= CUT[0] - 2 ? 2 : 0;
	return (
		<>
			<Bg light />
			<div style={{position: 'absolute', left: 0, width: W, top: 690, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 72, letterSpacing: '-0.02em', color: DARK, ...fadeUp(f, 6), opacity: progress(f, 6, 8, ENTER) * leave(f, 40)}}>
				Bấm gen lại?
			</div>
			<div
				style={{
					position: 'absolute',
					left: CX - (w * press) / 2,
					top: CY - (h * press) / 2,
					width: w * press,
					height: h * press,
					borderRadius: r,
					background: DARK,
					// viền mint sáng dần khi phình — "sợi dây" nối vật bàn giao qua vết cắt sang thẻ ở cảnh 2
					boxShadow: `0 24px 60px rgba(2,42,50,0.35), 0 0 0 3px rgba(0,247,169,${Math.min(1, Math.max(f >= 26 ? 0.9 * Math.exp(-(f - 26) / 10) + 0.25 : 0.25, 0.25 + 0.55 * progress(f, CUT[0] - C1.N, C1.N, ENTER))).toFixed(3)})`,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					filter: blur ? `blur(${blur}px)` : undefined,
				}}
			>
				<span style={{fontFamily: SANS, fontWeight: 600, fontSize: 44, color: '#FFFFFF', opacity: leave(f, CUT[0] - C1.N, 6)}}>✦ Generate</span>
			</div>
			<Cursor x={720 - 140 * cx + 260 * progress(f, 34, 12, ENTER)} y={1180 - 180 * cx + 300 * progress(f, 34, 12, ENTER)} s={press === 1 ? 1 : 0.94} o={progress(f, 4, 6, ENTER) * leave(f, 40, 8)} />
		</>
	);
};

/* ── CẢNH 2 (tối): khối phình tiếp thành thẻ 4 take (vào) → vút lên (ra) ─── */
const PH = staticFile('footage/mot-chu/placeholder-mat.png');
const POS = ['50% 28%', '42% 30%', '58% 32%', '50% 24%'];
const ZOOM = [150, 190, 230, 170];
const Scene2: React.FC<{f: number}> = ({f}) => {
	const h = inVal(f, CUT[0], CUT[0] + C1.M, C1.hCut, C1.hCut + C1_dB);
	const w = run(f, CUT[0], C1.M, IN_OUT, 880, 920);
	const r = run(f, CUT[0], C1.M, IN_OUT, 48, 40);
	const up = f < CUT[1] - C2.N ? 0 : outVal(f, CUT[1] - C2.N, CUT[1], 0, -C2.dA);
	const blur = f <= CUT[0] + 1 ? 2 : f >= CUT[1] - 2 ? 3 : 0;
	const grid = progress(f, CUT[0] + 10, 14, ENTER);
	return (
		<>
			<Bg light={false} />
			<div style={{position: 'absolute', inset: 0, transform: `translateY(${up.toFixed(2)}px)`, filter: blur ? `blur(${blur}px)` : undefined}}>
				<div style={{position: 'absolute', left: 0, width: W, top: 236, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 52, color: '#FFFFFF', textShadow: SOFT, ...fadeUp(f, CUT[0] + 18)}}>
					4 bản. Bản nào cũng <span style={{color: MINT, textShadow: SOFT_MINT}}>khóc</span>.
				</div>
				<div
					style={{
						position: 'absolute',
						left: CX - w / 2,
						top: CY - h / 2,
						width: w,
						height: h,
						borderRadius: r,
						background: '#12505B',
						boxShadow: `0 0 0 3px rgba(0,247,169,${run(f, CUT[0], 20, LAND, 0.8, 0.5).toFixed(3)}), 0 0 40px rgba(0,247,169,0.18), 0 30px 80px rgba(0,0,0,0.45)`,
						overflow: 'hidden',
					}}
				>
					<div style={{position: 'absolute', inset: 22, display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 16, opacity: grid}}>
						{[0, 1, 2, 3].map((i) => (
							<div key={i} style={{position: 'relative', borderRadius: 26, overflow: 'hidden', background: `url(${PH}) ${POS[i]} / ${ZOOM[i]}% no-repeat`, filter: 'saturate(0.85) contrast(1.15) brightness(0.8)'}}>
								<div style={{position: 'absolute', left: 16, top: 14, fontFamily: MONO, fontSize: 18, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.7)'}}>TAKE {i + 1}</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</>
	);
};

/* ── CẢNH 3 (sáng): thanh prompt trồi lên (vào) → co về tâm (ra) ────────── */
const Scene3: React.FC<{f: number}> = ({f}) => {
	const y = inVal(f, CUT[1], CUT[1] + C2.M, C2_dB, 0);
	const sc = f < CUT[2] - C3.N ? 1 : Math.exp(outVal(f, CUT[2] - C3.N, CUT[2], 0, Math.log(C3.sCut)));
	const mintify = progress(f, CUT[2] - 8, 8, ENTER); // thanh hoá mint khi co — để cảnh sau nhận đúng vật
	const blur = f <= CUT[1] + 1 ? 3 : f >= CUT[2] - 2 ? 1.5 : 0;
	const notOn = f >= CUT[1] + 26;
	return (
		<>
			<Bg light />
			<div style={{position: 'absolute', inset: 0, transform: `translateY(${y.toFixed(2)}px)`, filter: blur ? `blur(${blur}px)` : undefined}}>
				<div style={{position: 'absolute', left: 0, width: W, top: 770, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 56, color: DARK, opacity: leave(f, CUT[2] - C3.N - 4, 8)}}>
					Prompt ghi rõ:
				</div>
				<div
					style={{
						position: 'absolute',
						left: CX - 380,
						top: CY - 60,
						width: 760,
						height: 120,
						borderRadius: 60,
						background: mintify > 0 ? `color-mix(in oklch, ${DARK} ${(100 - mintify * 100).toFixed(1)}%, ${MINT})` : DARK,
						boxShadow: '0 24px 60px rgba(2,42,50,0.3)',
						transform: `scale(${sc.toFixed(4)})`,
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
					}}
				>
					<span style={{fontFamily: MONO, fontSize: 44, color: '#FFFFFF', opacity: leave(f, CUT[2] - C3.N, 6), whiteSpace: 'pre'}}>
						<span style={{color: 'rgba(214,240,236,0.55)'}}>prompt › </span>
						<span style={{color: notOn ? MINT : '#FFFFFF', textShadow: notOn ? SOFT_MINT : 'none'}}>not</span> crying
					</span>
				</div>
			</div>
		</>
	);
};

/* ── CẢNH 4 (tối): viên mint co tiếp thành gạch chân "1 CHỮ" (vào) → nở thành iris (ra) ── */
const Scene4: React.FC<{f: number}> = ({f}) => {
	const s = Math.exp(inVal(f, CUT[2], CUT[2] + C3.M, Math.log(C3.sCut), Math.log(C3.sCut) + C3_dB));
	const bw = 760 * s;
	const bh = 120 * s;
	const exiting = f >= CUT[3] - C4.N;
	const dw = exiting ? outVal(f, CUT[3] - C4.N, CUT[3], bw, C4.dCut) : bw;
	const dh = exiting ? outVal(f, CUT[3] - C4.N, CUT[3], Math.max(bh, C4.d0), C4.dCut) : bh;
	const txt = leave(f, CUT[3] - C4.N - 4, 6);
	return (
		<>
			<Bg light={false} />
			<div style={{position: 'absolute', left: 0, width: W, top: 640, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 70, letterSpacing: '-0.02em', color: '#FFFFFF', textShadow: SOFT, ...fadeUp(f, CUT[2] + 8), opacity: progress(f, CUT[2] + 8, 8, ENTER) * txt}}>
				THỦ PHẠM LÀ
			</div>
			<div style={{position: 'absolute', left: 0, width: W, top: 742, textAlign: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 168, letterSpacing: '-0.02em', color: MINT, textShadow: SOFT_MINT, ...fadeUp(f, CUT[2] + 14), opacity: progress(f, CUT[2] + 14, 8, ENTER) * txt}}>
				1 CHỮ
			</div>
			<div
				style={{
					position: 'absolute',
					left: CX - dw / 2,
					top: CY - dh / 2,
					width: dw,
					height: dh,
					borderRadius: Math.max(dw, dh),
					background: exiting ? `color-mix(in oklch, ${MINT} ${(100 - 100 * progress(f, CUT[3] - 10, 10, ENTER)).toFixed(1)}%, #E6FBF3)` : MINT,
					boxShadow: exiting ? 'none' : `0 0 18px ${MINT}`,
				}}
			/>
		</>
	);
};

/* ── CẢNH 5 (sáng): iris nở tiếp phủ khung (vào) → bản sửa ─────────────── */
const Scene5: React.FC<{f: number}> = ({f}) => {
	const d = inVal(f, CUT[3], CUT[3] + C4.M, C4.dCut, C4.dCut + C4_dB);
	const full = 'eyes wet, jaw clenched, holding it in';
	const n = Math.round(progress(f, CUT[3] + 18, 28, WRITE) * full.length);
	const typed = full.slice(0, n);
	const seg = (a: number, b: number, on: boolean) => (
		<span style={{color: on ? MINT : '#FFFFFF', textShadow: on ? SOFT_MINT : 'none'}}>{typed.slice(a, b)}</span>
	);
	return (
		<>
			<Bg light={false} />
			<div style={{position: 'absolute', left: CX - d / 2, top: CY - d / 2, width: d, height: d, borderRadius: d, background: LIGHT_BG}} />
			<div style={{position: 'absolute', left: 0, width: W, top: 640, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 64, letterSpacing: '-0.02em', color: DARK, ...fadeUp(f, CUT[3] + 8)}}>
				Sửa đúng một dòng.
			</div>
			<div style={{position: 'absolute', left: CX - 420, top: 800, width: 840, height: 240, borderRadius: 40, background: DARK, boxShadow: '0 24px 60px rgba(2,42,50,0.3)', ...fadeUp(f, CUT[3] + 12)}}>
				<div style={{position: 'absolute', left: 48, top: 52, fontFamily: MONO, fontSize: 42, lineHeight: 1.55, color: '#FFFFFF', whiteSpace: 'pre'}}>
					{seg(0, 8, f >= CUT[3] + 50)}
					{seg(8, 10, false)}
					{seg(10, 22, f >= CUT[3] + 56)}
					{seg(22, 23, false)}
					{'\n'}
					{seg(24, 37, f >= CUT[3] + 62)}
					{n < full.length || cycle(f, CUT[3] + 46, 16) < 0.5 ? <span style={{color: MINT}}>|</span> : null}
				</div>
			</div>
			<div style={{position: 'absolute', left: 0, width: W, top: 1130, textAlign: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 92, letterSpacing: '-0.02em', color: DARK, ...fadeUp(f, CUT[3] + 54)}}>
				Ra đúng ý.
				<div style={{margin: '6px auto 0', width: 300 * progress(f, CUT[3] + 60, 12, GLIDE), height: 12, borderRadius: 6, background: MINT}} />
			</div>
		</>
	);
};

const Debug: React.FC<{f: number}> = ({f}) => {
	const i = CUT.findIndex((c) => Math.abs(f - c) <= 14);
	return (
		<>
			{i >= 0 && (
				<div style={{position: 'absolute', left: 40, top: 160, padding: '10px 18px', borderRadius: 12, background: 'rgba(0,0,0,0.6)', fontFamily: MONO, fontSize: 26, color: '#FFE45C', whiteSpace: 'pre'}}>
					CUT {i + 1} · {CUT_NAME[i]}
					{'\n'}
					{f < CUT[i] ? `trước cắt ${CUT[i] - f}f · tăng tốc` : `sau cắt ${f - CUT[i]}f · chậm dần`}
				</div>
			)}
			<div style={{position: 'absolute', left: 40, right: 40, bottom: 120, height: 6, background: 'rgba(0,0,0,0.35)', borderRadius: 3}}>
				{CUT.map((c) => (
					<div key={c} style={{position: 'absolute', left: `${(c / TOTAL) * 100}%`, top: -8, width: 3, height: 22, background: '#FF4D4D'}} />
				))}
				<div style={{position: 'absolute', left: 0, width: `${(f / TOTAL) * 100}%`, height: 6, background: '#FFE45C', borderRadius: 3}} />
			</div>
		</>
	);
};

export const MatchCutTest: React.FC<MatchCutTestProps> = ({debug}) => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: DARK}}>
			{f < CUT[0] && <Scene1 f={f} />}
			{f >= CUT[0] && f < CUT[1] && <Scene2 f={f} />}
			{f >= CUT[1] && f < CUT[2] && <Scene3 f={f} />}
			{f >= CUT[2] && f < CUT[3] && <Scene4 f={f} />}
			{f >= CUT[3] && <Scene5 f={f} />}
			{debug && <Debug f={f} />}
		</AbsoluteFill>
	);
};

export const MATCHCUT_FRAMES = TOTAL;
