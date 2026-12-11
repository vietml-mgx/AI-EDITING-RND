// "KHÔNG COPY ĐƯỢC BẠN" v2 · promo khoá AI MEDIA MASTERY · 60 s · chạy cả 1080×1920 lẫn 1920×1080
// ~90 % DNA ref 068 (EarnEdits "They can't copy you"). 15 cảnh, cắt đúng ô nhịp beat "Bouncy Trap Groove" (98 BPM).
// Đặc tả: src/lab/khoa2/SPEC.md. Cảnh: src/lab/khoa2/sXX*.tsx.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {B, flo, useFmt} from './khoa2/kit';
import {S1, S2} from './khoa2/s01_s02';
import {S3, S4} from './khoa2/s03_s04';
import {S5} from './khoa2/s05';
import {S6, S7} from './khoa2/s06_s07';
import {S8, S9, S12} from './khoa2/s08_s09_s12';
import {S10, S11} from './khoa2/s10_s11';
import {S13} from './khoa2/s13';
import {S14} from './khoa2/s14';
import {S15} from './khoa2/s15';

export const KCD2_FRAMES = 1800;
const half = (k: number) => Math.round((k + 0.5) * 73.47);
// [frame bắt đầu, cảnh]
const CUTS: [number, React.FC][] = [
	[0, S1],
	[B(1), S2],
	[B(2), S3],
	[B(3), S4],
	[B(4), S5],
	[B(6), S6],
	[B(7), S7],
	[B(8), S8],
	[B(10), S9],
	[B(11), S10],
	[half(11), S11],
	[B(13), S12],
	[half(13), S13],
	[B(15), S14],
	[B(21), S15],
];
export const KCD2_CUTS = CUTS.map((c) => c[0]);

/** Lớp hoàn thiện chung: hạt 2 lớp (screen cho vùng tối + multiply cho vùng sáng), đổi seed mỗi frame. */
const Finish: React.FC = () => {
	const f = useCurrentFrame();
	const {VW, VH} = useFmt();
	const layer = (id: string, seed: number, blend: 'screen' | 'multiply', o: number, invert: boolean) => (
		<AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: blend, opacity: o}}>
			<svg width={VW / 2} height={VH / 2} style={{transform: 'scale(2)', transformOrigin: '0 0'}}>
				<filter id={id}>
					<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} />
					<feColorMatrix type="matrix" values={invert ? '-0.33 -0.33 -0.33 0 1.5  -0.33 -0.33 -0.33 0 1.5  -0.33 -0.33 -0.33 0 1.5  0 0 0 0 1' : '0.33 0.33 0.33 0 -0.2  0.33 0.33 0.33 0 -0.2  0.33 0.33 0.33 0 -0.2  0 0 0 0 1'} />
				</filter>
				<rect width="100%" height="100%" filter={`url(#${id})`} />
			</svg>
		</AbsoluteFill>
	);
	return (
		<>
			{layer('kc2-g1', f % 89, 'screen', 0.16, false)}
			{layer('kc2-g2', (f * 7 + 13) % 97, 'multiply', 0.1, true)}
		</>
	);
};

export const KhongCopyDuoc2: React.FC = () => {
	const f = useCurrentFrame();
	// rung tay rất khẽ toàn khung (±1.5 px, ±0.12°) — chu kỳ nguyên tố, deterministic
	const hx = flo(f, 3.1) * 1.1 + flo(f, 1.3, 0.3) * 0.4;
	const hy = flo(f, 2.3, 0.2) * 1.0 + flo(f, 0.9, 0.6) * 0.4;
	const hr = flo(f, 5.3, 0.4) * 0.1;
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<AbsoluteFill style={{transform: `translate(${hx.toFixed(2)}px, ${hy.toFixed(2)}px) rotate(${hr.toFixed(3)}deg) scale(1.006)`}}>
				{CUTS.map(([from, C], i) => {
					const to = i < CUTS.length - 1 ? CUTS[i + 1][0] : KCD2_FRAMES;
					return (
						<Sequence key={i} from={from} durationInFrames={to - from}>
							<C />
						</Sequence>
					);
				})}
			</AbsoluteFill>
			<Finish />
			<Audio
				src={staticFile('music/bouncy-trap-groove.wav')}
				trimBefore={Math.round(7.512 * 30)}
				volume={(fr) => interpolate(fr, [0, 8, KCD2_FRAMES - 40, KCD2_FRAMES - 2], [0, 0.9, 0.9, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
			/>
		</AbsoluteFill>
	);
};
