import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import NHIP from '../../public/mv/magentx-mv.nhip.json';
import {BrandXSvg} from '../motion/BrandXSvg';
import {progress} from '../motion/motion';
import {ENTER} from '../motion/easing';

// DEMO đồng bộ nhạc bằng librosa: điệp khúc MV MagentX (42.44 → 50.1 s).
// - beat/downbeat từ librosa (beat_track + pha trầm), năng lượng theo từng frame video (rms, low, mid, high)
// - X thương hiệu nhún theo kick (năng lượng dải trầm), vòng 72 vạch vẽ lại 2.4 s lịch sử dải trầm
// - mỗi downbeat: đập + loé vòng; mỗi beat: nhịp nhẹ. Đổi nền đen/teal mỗi ô nhịp (≤ 1 lần / 1.7 s)
export const NT_START = 42.44;
export const NT_FRAMES = Math.round((50.1 - 42.44) * 30) + 20;
const FPS = 30;
const W = 1080;
const H = 1920;
const MINT = '#00F7A9';
const TEAL = '#022A32';

type Nhip = {beats: number[]; downbeats: number[]; tempo: number; energy: {rms: number[]; low: number[]; mid: number[]; high: number[]}};
const N = NHIP as unknown as Nhip;
const at = (arr: number[], f: number) => arr[Math.max(0, Math.min(arr.length - 1, f))] ?? 0;
/** thời gian (s) kể từ sự kiện gần nhất ≤ t trong danh sách; Infinity nếu chưa có */
const since = (list: number[], t: number) => {
	let best = Infinity;
	for (const x of list) if (x <= t) best = t - x;
	return best;
};
const countUpTo = (list: number[], t: number) => list.filter((x) => x <= t).length;
// BPM khớp tuyến tính toàn bài (librosa tempo thô bị lượng tử hoá: 143.6 → thực 142.0)
const BPM_FIT = 60 / ((N.beats[N.beats.length - 1] - N.beats[0]) / (N.beats.length - 1));

export const NhipThat: React.FC = () => {
	const f = useCurrentFrame();
	const t = NT_START + f / FPS;
	const gf = Math.round(t * FPS); // frame toàn bài
	const low = at(N.energy.low, gf);
	const high = at(N.energy.high, gf);
	const sb = since(N.beats, t);
	const sd = since(N.downbeats, t);
	const bar = countUpTo(N.downbeats, t);
	const beatN = countUpTo(N.beats, t);
	const inv = bar % 2 === 1;
	const kick = Math.exp(-sd * 9); // đập đầu ô nhịp
	const tick = Math.exp(-sb * 14); // nhịp nhẹ mỗi phách
	const scale = 1 + 0.1 * kick + 0.035 * tick + 0.06 * Math.min(1.2, low);
	const fadeIn = progress(f, 0, 8, ENTER);
	const fadeOut = 1 - progress(f, NT_FRAMES - 14, 14, ENTER);
	const R0 = 330;
	return (
		<AbsoluteFill style={{background: inv ? '#050807' : TEAL, opacity: fadeIn * fadeOut}}>
			<AbsoluteFill style={{background: `radial-gradient(circle at 50% 46%, rgba(0,247,169,${(0.1 + 0.18 * kick).toFixed(3)}) 0%, rgba(0,0,0,0) 55%)`}} />
			{/* vòng 72 vạch: vạch i = năng lượng dải trầm cách đây i/30 giây → lịch sử chạy vòng quanh logo */}
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				<g transform={`translate(${W / 2} ${H * 0.46}) rotate(${(-90 + f * 0.6).toFixed(2)})`}>
					{Array.from({length: 72}, (_, i) => {
						const e = at(N.energy.low, gf - i);
						const h = 14 + 150 * Math.min(1.3, e);
						const a = (i / 72) * 360;
						return (
							<rect
								key={i}
								x={R0}
								y={-4}
								width={h}
								height={8}
								rx={4}
								fill={i < 3 ? '#FFFFFF' : MINT}
								opacity={(1 - i / 80) * (0.35 + 0.65 * Math.min(1, e))}
								transform={`rotate(${a})`}
							/>
						);
					})}
				</g>
				{/* vòng loé mỗi downbeat */}
				<circle cx={W / 2} cy={H * 0.46} r={R0 - 20 + 260 * (1 - Math.exp(-sd * 3))} fill="none" stroke={MINT} strokeWidth={6 * kick} opacity={kick} />
			</svg>
			<div style={{position: 'absolute', left: W / 2, top: H * 0.46, transform: `translate(-50%, -50%) scale(${scale.toFixed(4)})`}}>
				<BrandXSvg size={430} color={MINT} glow={10 + 40 * kick} />
			</div>
			{/* HUD số liệu thật từ librosa */}
			<div style={{position: 'absolute', left: 80, top: 220, fontFamily: '"JetBrains Mono", monospace', fontSize: 28, letterSpacing: '0.16em', color: 'rgba(247,247,242,0.85)', lineHeight: 1.7}}>
				<div>BPM {BPM_FIT.toFixed(1)} · LIBROSA</div>
				<div style={{color: MINT}}>
					BAR {String(bar).padStart(2, '0')} · BEAT {String(((beatN - 1) % 4) + 1)}
				</div>
			</div>
			<div style={{position: 'absolute', left: 80, right: 80, top: 1520, display: 'flex', gap: 14, alignItems: 'flex-end', height: 120}}>
				{(['low', 'mid', 'high'] as const).map((k) => {
					const v = Math.min(1.2, at(N.energy[k], gf));
					return (
						<div key={k} style={{flex: 1}}>
							<div style={{height: 100 * v, background: k === 'low' ? MINT : 'rgba(247,247,242,0.8)', borderRadius: 6}} />
							<div style={{marginTop: 10, fontFamily: '"JetBrains Mono", monospace', fontSize: 22, letterSpacing: '0.2em', color: 'rgba(247,247,242,0.6)'}}>{k.toUpperCase()}</div>
						</div>
					);
				})}
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 1720, textAlign: 'center', fontFamily: 'Anton, sans-serif', fontSize: 64, color: '#F7F7F2', opacity: 0.9 * Math.min(1, high + 0.3)}}>KHÔNG CÓ GÌ LÀ KHÔNG THỂ</div>
			<Audio src={staticFile('mv/magentx-mv.wav')} trimBefore={Math.round(NT_START * FPS)} />
		</AbsoluteFill>
	);
};
