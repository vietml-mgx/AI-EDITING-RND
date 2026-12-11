// "KHÔNG COPY ĐƯỢC BẠN" · promo khoá AI MEDIA MASTERY · 9:16 · 60 s · theo ~90% DNA ref 068 (EarnEdits "They can't copy you")
// 15 cảnh mixed-media, cắt đúng ô nhịp beat "Bouncy Trap Groove" (98 BPM, 1 ô = 73.47 frame, nhạc bắt đầu tại 7.512 s).
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, interpolate} from 'remotion';
import {B, Grain} from './khoa/kit';
import {S1, S2, S3, S4, S5, S6, S7} from './khoa/A';
import {S8, S9, S10, S11, S12, S13} from './khoa/B';
import {S14, S15} from './khoa/C';

export const KCD_FRAMES = 1800;
const half = (k: number) => Math.round((k + 0.5) * 73.47);
// [bắt đầu, cảnh]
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
export const KCD_CUTS = CUTS.map((c) => c[0]);

export const KhongCopyDuoc: React.FC = () => (
	<AbsoluteFill style={{background: '#000'}}>
		{CUTS.map(([from, C], i) => {
			const to = i < CUTS.length - 1 ? CUTS[i + 1][0] : KCD_FRAMES;
			return (
				<Sequence key={i} from={from} durationInFrames={to - from}>
					<C />
				</Sequence>
			);
		})}
		<Grain o={0.085} />
		<Audio
			src={staticFile('music/bouncy-trap-groove.wav')}
			trimBefore={Math.round(7.512 * 30)}
			volume={(f) => interpolate(f, [0, 8, KCD_FRAMES - 40, KCD_FRAMES - 2], [0, 0.9, 0.9, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
		/>
	</AbsoluteFill>
);
