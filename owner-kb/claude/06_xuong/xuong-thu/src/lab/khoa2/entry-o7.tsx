// File đăng ký soát riêng của agent o7 (bundle chỉ gồm cảnh của o7 + kit). Dùng với scripts/soat.mjs — xem SPEC.md mục 3.
import React from 'react';
import {AbsoluteFill, Composition, Sequence, registerRoot, useCurrentFrame, useVideoConfig} from 'remotion';
import '../../fonts';
import {S13} from './s13';
import {FireCanvas} from './s13_fire';
import {useFonts} from './kit3d';

const DOC = {fps: 30, width: 1080, height: 1920};
const NGANG = {fps: 30, width: 1920, height: 1080};
void Sequence;

/** composition phụ: chỉ thẻ lửa (soi shader cho nhanh). Không dùng trong phim. */
const FireOnly: React.FC = () => {
	const f = useCurrentFrame();
	const {width, height} = useVideoConfig();
	const ok = useFonts();
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<FireCanvas w={width} h={height} f={f} pow={1} textAt={70} text={{text: 'LỬA', px: height * 0.46, cx: width / 2, cy: height * 0.46, ls: 0.02}} x={{cx: width / 2, cy: height * 0.52, size: height * 0.86}} fontsOk={ok} dpr={1} />
		</AbsoluteFill>
	);
};

registerRoot(() => (
	<>
		<Composition id="S13" component={S13} durationInFrames={110} {...DOC} />
		<Composition id="S13L" component={S13} durationInFrames={110} {...NGANG} />
		<Composition id="S13F" component={FireOnly} durationInFrames={110} fps={30} width={1332} height={990} />
		<Composition id="S13FL" component={FireOnly} durationInFrames={110} fps={30} width={2256} height={960} />
	</>
));
