// File đăng ký soát riêng của agent o6 (bundle chỉ gồm cảnh của o6 + kit). Dùng với scripts/soat.mjs — xem SPEC.md mục 3.
import React from 'react';
import {AbsoluteFill, Composition, Sequence, registerRoot} from 'remotion';
import '../../fonts';
import {S10, S11} from './s10_s11';
import {FontTest} from './s11_fonttest';

const DOC = {fps: 30, width: 1080, height: 1920};
const NGANG = {fps: 30, width: 1920, height: 1080};

const J10_11: React.FC = () => (
	<AbsoluteFill style={{background: '#000'}}>
		<Sequence durationInFrames={37}>
			<S10 />
		</Sequence>
		<Sequence from={37} durationInFrames={110}>
			<S11 />
		</Sequence>
	</AbsoluteFill>
);

registerRoot(() => (
	<>
		<Composition id="S10" component={S10} durationInFrames={37} {...DOC} />
		<Composition id="S10L" component={S10} durationInFrames={37} {...NGANG} />
		<Composition id="S11" component={S11} durationInFrames={110} {...DOC} />
		<Composition id="S11L" component={S11} durationInFrames={110} {...NGANG} />
		<Composition id="J10-11" component={J10_11} durationInFrames={147} {...DOC} />
		<Composition id="J10-11L" component={J10_11} durationInFrames={147} {...NGANG} />
		<Composition id="FontTest" component={FontTest} durationInFrames={1} {...NGANG} />
	</>
));
