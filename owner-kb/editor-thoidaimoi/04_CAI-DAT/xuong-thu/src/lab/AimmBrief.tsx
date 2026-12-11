import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {LivingBg, Drift} from '../motion/LivingBg';
import {cascade, DirBlur, impact, IN_OUT_80, POP_OVER_8, seg, vel} from '../motion/motion2';
import {EXIT, LAND, IN_OUT, EXPO_OUT} from '../motion/easing';
import {span} from '../motion/motion';

// VIDEO MẪU "BRIEF → THÀNH PHẨM" (2026-11-11): promo 17 s khoá AI MEDIA MASTERY, giọng đọc tiếng Việt (VieNeu "Trúc Ly"),
// nhạc = beat KHÔNG LỜI tách từ MV MagentX (Demucs), cắt cảnh đúng downbeat 142 BPM, chữ theo từng từ của lời đọc (whisper).
// Áp luật chuyển động v2 (notes F): ease đỉnh ≥3×, không dừng giữa chuỗi, stagger cascade, blur theo vận tốc, cú va có hệ quả.
// Áp luật chuyển cảnh (notes G): 2 cảnh đọc chung 1 tiến độ, nhanh nhất đúng frame cắt; mỗi mối nối 1 kiểu, không crossfade.
export const AB_FRAMES = 510;
const FPS = 30;
const W = 1080;
const MINT = '#00F7A9';
const LIME = '#D2F214';
const PINK = '#F03070';
const WHITE = '#F7F7F2';
const SANS = '"Be Vietnam Pro", sans-serif';
const MONO = '"JetBrains Mono", monospace';
const F = (s: number) => Math.round(s * FPS);
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

/* ── mốc (giây, toàn video) ── downbeat nhạc: 0.007 + 1.6897·k */
const CUT1 = 3.387;
const CUT2 = 8.457;
const CUT3 = 11.836;
const VO = [
	{src: 'vo/truc-ly/01.wav', at: 0.45},
	{src: 'vo/truc-ly/02.wav', at: 3.75},
	{src: 'vo/truc-ly/03.wav', at: 8.55},
	{src: 'vo/truc-ly/04.wav', at: 11.95},
];
const VO_LEN = [2.8, 3.84, 2.48, 2.32];
// onset từng từ (whisper, đã cộng mốc câu)
const T = {
	ban: 0.53, lam: 0.68, noi: 0.86, dung: 1.08, moi: 1.26, ngay: 1.48, ma: 1.84, dungAI: 1.95, ai: 2.25, van: 2.37, con: 2.67, roi: 2.91,
	aimm: 3.84, khoa: 4.65, hoc: 4.9, ai2: 5.16, thuc: 5.47, chien: 5.59, cho: 5.96, nguoi: 6.12, lam2: 6.55, noi2: 6.76, dung2: 7.02,
	bon: 8.67, cap: 8.69, tu: 9.26, nen: 9.35, den: 9.86, lamphim: 10.15, phim: 10.34, bang: 10.52, ai3: 10.8,
	dang: 12.05, ky: 12.26, ngay2: 12.38, hom: 12.57, nay: 12.76, bat: 13.06, dau: 13.21, tu2: 13.44, cap2: 13.64, do2: 13.79, mot: 13.99,
};

/* ── chữ theo từ (xuất hiện đúng onset, LAND từ dưới, opacity 3f, blur dọc khi nhanh) ── */
const Word: React.FC<{w: string; at: number; size: number; color?: string; hero?: boolean; id: string; dir?: number}> = ({w, at, size, color = WHITE, hero, id, dir = 1}) => {
	const f = useCurrentFrame();
	const st = F(at) - 1; // R22: frame đầu đã đang chạy
	const off = 0.55 * size * dir;
	const pos = (ff: number) => off * (1 - LAND(seg(ff, st, 9)));
	if (f < st) return null;
	const sc = hero ? 0.72 + 0.28 * POP_OVER_8(seg(f, st, 10)) : 1;
	return (
		<DirBlur id={id} vx={0} vy={vel(pos, f)}>
			<span style={{display: 'inline-block', fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.12, letterSpacing: '-0.03em', color, textShadow: hero ? `0 0 30px ${color}99` : '0 0 14px rgba(255,255,255,.25)', opacity: seg(f, st, 3), transform: `translateY(${pos(f).toFixed(1)}px) scale(${sc.toFixed(4)})`, transformOrigin: '50% 70%', whiteSpace: 'pre'}}>
				{w}
			</span>
		</DirBlur>
	);
};
const Row: React.FC<{children: React.ReactNode; gap?: number}> = ({children, gap = 22}) => <div style={{display: 'flex', justifyContent: 'center', gap, alignItems: 'baseline'}}>{children}</div>;

/** camera cảnh: đẩy vào + trôi dọc liên tục suốt cảnh (≈1–3 px/frame), ease 2 đầu — không bao giờ đứng chết */
const Cam: React.FC<{a: number; b: number; zoom?: number; dy?: number; children: React.ReactNode}> = ({a, b, zoom = 0.1, dy = -70, children}) => {
	const f = useCurrentFrame();
	const k = IN_OUT(seg(f, F(a), F(b) - F(a)));
	return <AbsoluteFill style={{transform: `translateY(${(dy * k).toFixed(2)}px) scale(${(1 + zoom * k).toFixed(4)})`, transformOrigin: '50% 45%'}}>{children}</AbsoluteFill>;
};

/* ══ CẢNH 1 · "rối": thẻ công cụ trôi lộn xộn + dây rối → bị hút vào tâm, dây duỗi thành vạch mint ══ */
const CHIPS = ['Prompt', 'Ảnh AI', 'Video AI', 'Giọng đọc', 'Phụ đề', 'Dựng'];
const chipPos = (i: number, t: number, suck: number) => {
	const bx = span(i, 3, 170, 910);
	const by = span(i, 5, 1060, 1700);
	const x = bx + 70 * Math.sin(t * (1.3 + i * 0.21) + i) + 26 * Math.sin(t * 3.1 + i * 2);
	const y = by + 60 * Math.cos(t * (1.1 + i * 0.17) + i * 1.7);
	return {x: lerp(x, 540, suck), y: lerp(y, 1240, suck)};
};
const Scene1: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / FPS;
	// hút: lấy đà 4f (đẩy ra 8%) rồi lao vào bằng ease-in, nhanh nhất ĐÚNG frame cắt
	const a = F(CUT1) - 14;
	const suck = f < a ? 0 : f < a + 4 ? -0.08 * seg(f, a, 4) : -0.08 + 1.08 * Math.pow(seg(f, a + 4, 10), 2.4);
	const straight = IN_OUT_80(seg(f, a - 6, 18));
	const pts = CHIPS.map((_, i) => chipPos(i, t, Math.max(0, suck)));
	const sorted = [...pts].sort((p, q) => p.x - q.x);
	const d = sorted
		.map((p, i) => {
			const y = lerp(p.y + (i % 2 ? -90 : 90), 1240, straight);
			const x = lerp(p.x, 140 + (800 * i) / (sorted.length - 1), straight);
			return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
		})
		.join(' ');
	const roiShake = f >= F(T.roi) && f < F(T.roi) + 12 ? 6 * Math.sin(f * 2.1) * (1 - seg(f, F(T.roi), 12)) : 0;
	return (
		<AbsoluteFill>
			<Drift depth={0.3} seed={1}>
				<svg width={W} height={1920} style={{position: 'absolute', inset: 0}}>
					<path d={d} fill="none" stroke={MINT} strokeWidth={3 + 3 * straight} strokeLinejoin="round" opacity={0.55 + 0.45 * straight} style={{filter: `drop-shadow(0 0 ${8 + 14 * straight}px ${MINT})`}} />
				</svg>
				{CHIPS.map((c, i) => {
					const p = pts[i];
					const s = 1 - 0.85 * clamp(suck);
					const appear = LAND(seg(f, 6 + i * 3, 12));
					return (
						<div key={c} style={{position: 'absolute', left: p.x, top: p.y, transform: `translate(-50%,-50%) rotate(${(12 * Math.sin(t * 1.7 + i * 2) * (1 - straight)).toFixed(2)}deg) scale(${(s * appear).toFixed(4)})`, opacity: appear}}>
							<div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '24px 36px', borderRadius: 24, background: 'rgba(6,52,61,.72)', border: '1px solid rgba(255,255,255,.12)', boxShadow: '0 20px 40px rgba(0,0,0,.35)', backdropFilter: 'blur(8px)', fontFamily: SANS, fontWeight: 600, fontSize: 46, color: WHITE, whiteSpace: 'nowrap'}}>
								<div style={{width: 14, height: 14, borderRadius: 7, background: i % 2 ? MINT : 'rgba(255,255,255,.6)'}} />
								{c}
							</div>
						</div>
					);
				})}
			</Drift>
			<Drift depth={0.7} seed={2}>
				<div style={{position: 'absolute', left: 0, right: 0, top: 380, transform: `translateX(${roiShake.toFixed(1)}px) scale(${(1 + 0.25 * Math.pow(clamp(suck), 2)).toFixed(4)})`, opacity: 1 - Math.pow(clamp(suck), 3), transformOrigin: '50% 60%'}}>
					<Row>
						<Word id="w1" w="Bạn" at={T.ban} size={92} />
						<Word id="w2" w="làm" at={T.lam} size={92} />
						<Word id="w3" w="nội dung" at={T.noi} size={92} />
					</Row>
					<Row>
						<Word id="w4" w="mỗi ngày," at={T.moi} size={92} />
					</Row>
					<Row>
						<Word id="w5" w="mà dùng" at={T.ma} size={70} color="rgba(247,247,242,.75)" />
						<Word id="w6" w="AI" at={T.ai} size={70} color="rgba(247,247,242,.75)" />
						<Word id="w7" w="vẫn còn" at={T.van} size={70} color="rgba(247,247,242,.75)" />
					</Row>
					<Row>
						<Word id="w8" w="RỐI?" at={T.roi} size={230} color={MINT} hero />
					</Row>
				</div>
			</Drift>
		</AbsoluteFill>
	);
};

/* ══ CẢNH 2 · vạch mint mở thành cửa sổ → logo thật; chữ theo lời ══ */
const Scene2: React.FC = () => {
	const f = useCurrentFrame();
	const c = F(CUT1);
	const open = IN_OUT_80(seg(f, c, 16)); // vạch 6px → cửa sổ 920×480
	const zoom = lerp(1.18, 1, EXPO_OUT(seg(f, c, 22))); // nhận đà zoom-match từ cảnh 1
	const winH = lerp(6, 520, open);
	const winW = lerp(800, 960, open);
	const sweep = seg(f, F(T.aimm) + 6, 22);
	// thoát (direction match lên trên): ease-in, nhanh nhất đúng CUT2
	const ex = Math.pow(seg(f, F(CUT2) - 9, 9), 2.4);
	const upY = -1400 * ex;
	return (
		<AbsoluteFill style={{transform: `translateY(${upY.toFixed(1)}px)`}}>
			<DirBlur id="s2up" vx={0} vy={-1400 * (Math.pow(seg(f, F(CUT2) - 9, 9), 2.4) - Math.pow(seg(f - 1, F(CUT2) - 9, 9), 2.4))}>
				<div style={{position: 'absolute', left: W / 2, top: 760 + 16 * Math.sin((f / FPS) * 2.4), width: winW, height: winH, transform: `translate(-50%,-50%) scale(${zoom.toFixed(4)}) rotate(${(0.7 * Math.sin((f / FPS) * 1.7)).toFixed(3)}deg)`, borderRadius: lerp(3, 36, open), overflow: 'hidden', background: 'rgba(1,20,24,.55)', border: `${lerp(0, 1.5, open)}px solid rgba(0,247,169,.35)`, boxShadow: open > 0.3 ? '0 40px 120px rgba(0,0,0,.45)' : `0 0 24px ${MINT}`}}>
					<div style={{position: 'absolute', inset: 0, background: open < 0.15 ? MINT : 'transparent'}} />
					<Img src={staticFile('aimm/logo-trang.png')} style={{position: 'absolute', left: '50%', top: '50%', width: 780, transform: `translate(-50%,-50%) scale(${lerp(1.12, 1, LAND(seg(f, c + 4, 24))).toFixed(4)})`, opacity: seg(f, c + 3, 6)}} />
					{/* light sweep qua logo đúng lúc đọc "Mastery" */}
					<div style={{position: 'absolute', inset: 0, background: `linear-gradient(110deg, rgba(255,255,255,0) ${(-30 + 160 * sweep).toFixed(1)}%, rgba(255,255,255,.22) ${(-20 + 160 * sweep).toFixed(1)}%, rgba(255,255,255,0) ${(-10 + 160 * sweep).toFixed(1)}%)`, mixBlendMode: 'screen'}} />
				</div>
				<Drift depth={0.6} seed={4}>
					<div style={{position: 'absolute', left: 0, right: 0, top: 1110}}>
						<Row gap={18}>
							<Word id="k1" w="Khoá học" at={T.khoa} size={74} />
							<Word id="k2" w="AI" at={T.ai2} size={74} />
						</Row>
						<Row>
							<Word id="k3" w="thực chiến" at={T.thuc} size={150} color={MINT} hero />
						</Row>
						<Row gap={16}>
							<Word id="k4" w="cho người" at={T.cho} size={62} color="rgba(247,247,242,.8)" />
							<Word id="k5" w="làm nội dung" at={T.lam2} size={62} color="rgba(247,247,242,.8)" />
						</Row>
					</div>
				</Drift>
			</DirBlur>
		</AbsoluteFill>
	);
};

/* ══ CẢNH 3 · 4 cấp độ: thẻ bay lên cùng vận tốc lúc cắt, xếp chiều sâu, camera đi LV1 → LV4 ══ */
const LV = [
	{src: 'aimm/lv1-foundation.png', w: 1600, h: 310, at: T.nen},
	{src: 'aimm/lv2-creator-commerce.png', w: 1600, h: 439, at: T.den},
	{src: 'aimm/lv3-brand-production.png', w: 1600, h: 670, at: T.lamphim},
	{src: 'aimm/lv4-manifesto.png', w: 1600, h: 583, at: T.ai3},
];
const Scene3: React.FC = () => {
	const f = useCurrentFrame();
	const c = F(CUT2);
	// vào: tiếp đà đi lên (cùng vận tốc lúc cắt) rồi LAND
	const enterY = 1400 * (1 - LAND(seg(f, c, 16)));
	// camera dọc: theo cấp đang được nhắc (LV1 → LV4), nối liền không dừng (overlap)
	const focus = [T.nen, T.den, T.lamphim, T.ai3].reduce((acc, at, i) => (i === 0 ? 0 : acc + IN_OUT(seg(f, F(at) - 4, 14))), 0);
	const camY = focus * 250;
	// thoát: thẻ LV4 phình phủ khung (container expand), nhanh nhất đúng CUT3
	const exp = Math.pow(seg(f, F(CUT3) - 12, 12), 2.2);
	return (
		<AbsoluteFill>
			<div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', transform: `translateY(${(enterY * 0.6 - camY * 0.3).toFixed(1)}px)`, opacity: (1 - exp) * (1 - Math.min(1, focus / 1.2))}}>
				<span style={{fontFamily: MONO, fontSize: 28, letterSpacing: '0.3em', color: LIME}}>LỘ TRÌNH</span>
				<div style={{marginTop: 4}}>
					<Word id="c1" w="4 cấp độ" at={T.bon} size={140} hero color={WHITE} />
				</div>
			</div>
			<div style={{position: 'absolute', inset: 0, transform: `translateY(${(enterY - camY).toFixed(1)}px)`}}>
				{LV.map((L, i) => {
					const active = f >= F(L.at) - 2;
					const lift = active ? LAND(seg(f, F(L.at) - 2, 12)) : 0;
					const inC = cascade(f, c, i, 4, 22, LAND);
					const isLast = i === 3;
					const s = 1;
					// LV4 nở thành cả khung (rộng + cao, bo góc → 0, tâm dời về giữa khung) rồi tan vào nền — container expand, không crossfade cảnh
					const ce = isLast ? exp : 0;
					const cw = lerp(760, 1500, ce);
					const ch = lerp(210, 2300, ce);
					const toMid = isLast ? (960 - (760 + 3 * 250 - 40 - 750)) * ce : 0;
					const y = 760 + i * 250 - 40 * lift;
					const x = W / 2 + (i % 2 ? 40 : -40) * (1 - lift);
					const maxW = 600;
					const sc = Math.min(maxW / L.w, 150 / L.h);
					return (
						<div key={i} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) translateY(${((1 - inC) * 260 + toMid).toFixed(1)}px) rotate(${((i % 2 ? 2.5 : -2.5) * (1 - lift)).toFixed(2)}deg) scale(${((0.92 + 0.08 * lift) * s).toFixed(4)})`, zIndex: isLast ? 5 : i, opacity: isLast ? 1 : 1 - exp}}>
							<div style={{width: cw, height: ch, borderRadius: lerp(28, 0, ce), background: `rgba(247,247,242,${(1 - Math.pow(ce, 1.3)).toFixed(3)})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: active && !(isLast && exp > 0.05) ? `0 30px 70px rgba(0,0,0,.45), 0 0 0 4px ${LIME}` : '0 20px 50px rgba(0,0,0,.35)', filter: active || isLast ? undefined : 'brightness(.82)', transition: 'none'}}>
								<Img src={staticFile(L.src)} style={{width: L.w * sc, height: L.h * sc, opacity: isLast ? 1 - seg(exp, 0.3, 0.5) : 1}} />
								<div style={{position: 'absolute', left: 26, top: 18, fontFamily: MONO, fontSize: 22, color: active ? '#1E1E1E' : '#8a8a8a', letterSpacing: '0.2em'}}>{`LV${i + 1}`}</div>
							</div>
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

/* ══ CẢNH 4 · lockup + CTA (cú va đúng beat + vòng hệ quả) ══ */
const Scene4: React.FC = () => {
	const f = useCurrentFrame();
	const c = F(CUT3);
	const logoIn = LAND(seg(f, c, 20));
	const reveal = 35 + 85 * EXPO_OUT(seg(f, c, 14)); // R8: vào khi đã lộ ~1/3, không có frame trống sau cắt
	const ctaAt = F(T.dang) - 2;
	const cta = POP_OVER_8(seg(f, ctaAt, 10));
	const hit = impact(f, [ctaAt + 4]);
	const ring = seg(f, ctaAt + 4, 18);
	const sub = f >= F(T.bat) - 2;
	const beat = 1.6897; // 1 ô nhịp
	const sinceBar = ((f / FPS - 0.007) % beat) / beat;
	const pulse = f > ctaAt + 14 ? 0.035 * Math.exp(-sinceBar * 9) : 0;
	const sw = ((f / FPS - 0.007) % (beat * 2)) / (beat * 2);
	return (
		<AbsoluteFill>
			{/* 4 badge cấp độ trôi chậm phía sau (chiều sâu: xa = nhỏ, mờ, chậm) */}
			{LV.map((L, i) => {
				const tt = f / FPS;
				const depth = [0.35, 0.6, 0.45, 0.8][i];
				const ang = (i / 4) * Math.PI * 2 + tt * (0.22 + 0.05 * i);
				const x = W / 2 + Math.cos(ang) * (360 + 60 * depth);
				const y = 900 + Math.sin(ang) * (520 + 80 * depth);
				const sc = Math.min(300 / L.w, 90 / L.h) * (0.7 + 0.5 * depth);
				const inA = LAND(seg(f, c + 8 + i * 4, 18));
				return (
					<div key={i} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${inA.toFixed(3)})`, opacity: 0.22 + 0.25 * depth, filter: `blur(${((1 - depth) * 7).toFixed(1)}px)`}}>
						<div style={{padding: '14px 22px', borderRadius: 16, background: 'rgba(247,247,242,.92)'}}>
							<Img src={staticFile(L.src)} style={{width: L.w * sc, height: L.h * sc, display: 'block'}} />
						</div>
					</div>
				);
			})}
			{/* vòng hạt sáng bung ra lúc CTA đập (hệ quả cú va) */}
			{f >= ctaAt + 4 && f < ctaAt + 34 && (
				<svg width={W} height={1920} style={{position: 'absolute', inset: 0}}>
					{Array.from({length: 18}, (_, k) => {
						const p = LAND(seg(f, ctaAt + 4, 28));
						const a = (k / 18) * Math.PI * 2 + 0.3;
						const r = 140 + 300 * p;
						return <circle key={k} cx={W / 2 + Math.cos(a) * r * 1.6} cy={1215 + Math.sin(a) * r * 0.55} r={5 * (1 - p) + 1} fill={k % 3 ? LIME : WHITE} opacity={1 - p} />;
					})}
				</svg>
			)}
			<Drift depth={0.5} seed={7}>
				<div style={{position: 'absolute', left: W / 2 - 390, top: 560, width: 780, height: (780 * 730) / 1203, transform: `scale(${lerp(1.15, 1, logoIn).toFixed(4)})`, WebkitMaskImage: `linear-gradient(100deg, #000 ${(reveal - 12).toFixed(1)}%, transparent ${(reveal + 12).toFixed(1)}%)`}}>
					<Img src={staticFile('aimm/logo-cauvong-trang.png')} style={{width: '100%', height: '100%'}} />
					<div style={{position: 'absolute', inset: 0, background: `linear-gradient(105deg, rgba(255,255,255,0) ${(-30 + 170 * sw).toFixed(1)}%, rgba(255,255,255,.28) ${(-22 + 170 * sw).toFixed(1)}%, rgba(255,255,255,0) ${(-14 + 170 * sw).toFixed(1)}%)`, mixBlendMode: 'screen', WebkitMaskImage: 'url(' + staticFile('aimm/logo-cauvong-trang.png') + ')', WebkitMaskSize: '100% 100%'}} />
				</div>
				<div style={{position: 'absolute', left: 0, right: 0, top: 1150, textAlign: 'center'}}>
					{ring > 0 && ring < 1 && <div style={{position: 'absolute', left: W / 2 - 230, top: -20, width: 460, height: 130, borderRadius: 999, border: `${(6 * (1 - ring)).toFixed(1)}px solid ${LIME}`, transform: `scale(${(1 + 0.6 * LAND(ring)).toFixed(4)})`, opacity: 1 - ring}} />}
					<div style={{display: 'inline-block', padding: '26px 70px', borderRadius: 999, background: LIME, color: '#1E1E1E', fontFamily: SANS, fontWeight: 800, fontSize: 50, boxShadow: `0 12px 0 ${PINK}`, transform: `scale(${(Math.max(0, cta) * (1 - 0.06 * hit + pulse)).toFixed(4)}, ${(Math.max(0, cta) * (1 + 0.05 * hit + pulse)).toFixed(4)})`, opacity: f >= ctaAt ? 1 : 0}}>Đăng ký ngay</div>
				</div>
				<div style={{position: 'absolute', left: 0, right: 0, top: 1330}}>
					{sub && (
						<Row gap={14}>
							<Word id="z1" w="Bắt đầu từ" at={T.bat} size={46} color="rgba(247,247,242,.8)" />
							<Word id="z2" w="cấp độ 1" at={T.cap2} size={46} color={LIME} />
						</Row>
					)}
				</div>
				<div style={{position: 'absolute', left: 0, right: 0, top: 1620, textAlign: 'center', opacity: seg(f, F(14.6), 12)}}>
					<Img src={staticFile('brand/magentx-logo.png')} style={{width: 280, opacity: 0.85}} />
				</div>
			</Drift>
		</AbsoluteFill>
	);
};

/* ══ âm thanh: nhạc hạ ~10 dB dưới lời đọc, fade cuối ══ */
const musicVolume = (f: number) => {
	const t = f / FPS;
	let duck = 0;
	VO.forEach((v, i) => {
		const a = v.at - 0.15;
		const b = v.at + VO_LEN[i] + 0.1;
		duck = Math.max(duck, clamp(Math.min((t - a) / 0.2, (b - t) / 0.3)));
	});
	const fadeIn = clamp(t / 0.3);
	const fadeOut = clamp((AB_FRAMES / FPS - t) / 0.9);
	return 0.62 * (1 - 0.68 * duck) * fadeIn * fadeOut;
};

export const AimmBrief: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: '#022A32'}}>
			<LivingBg energy={2.2} dust={64} grain={0.11} />
			{f < F(CUT1) + 1 && (<Cam a={0} b={CUT1} zoom={0.12} dy={-90}><Scene1 /></Cam>)}
			{f >= F(CUT1) && f < F(CUT2) + 1 && (<Cam a={CUT1} b={CUT2} zoom={0.18} dy={-120}><Scene2 /></Cam>)}
			{f >= F(CUT2) && f < F(CUT3) + 1 && <Scene3 />}
			{f >= F(CUT3) && (<Cam a={CUT3} b={17} zoom={0.2} dy={-110}><Scene4 /></Cam>)}
			<Audio src={staticFile('music/magentx-beat-khong-loi.wav')} trimBefore={Math.round(15.346 * FPS)} volume={musicVolume} />
			{VO.map((v, i) => (
				<Sequence key={i} from={F(v.at)}>
					<Audio src={staticFile(v.src)} volume={1} />
				</Sequence>
			))}
		</AbsoluteFill>
	);
};
