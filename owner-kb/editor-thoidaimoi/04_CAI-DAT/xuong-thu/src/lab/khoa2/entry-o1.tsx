// File đăng ký soát riêng của agent o1 (bundle chỉ gồm cảnh của o1 + kit). Dùng với scripts/soat.mjs — xem SPEC.md mục 3.
import React from 'react';
import {AbsoluteFill, Composition, Sequence, registerRoot} from 'remotion';
import '../../fonts';
import {S1, S2} from './s01_s02';

const DOC = {fps: 30, width: 1080, height: 1920};
const NGANG = {fps: 30, width: 1920, height: 1080};

const J01_02: React.FC = () => (
	<AbsoluteFill style={{background: '#000'}}>
		<Sequence durationInFrames={73}>
			<S1 />
		</Sequence>
		<Sequence from={73} durationInFrames={74}>
			<S2 />
		</Sequence>
	</AbsoluteFill>
);

registerRoot(() => (
	<>
		<Composition id="S01" component={S1} durationInFrames={73} {...DOC} />
		<Composition id="S01L" component={S1} durationInFrames={73} {...NGANG} />
		<Composition id="S02" component={S2} durationInFrames={74} {...DOC} />
		<Composition id="S02L" component={S2} durationInFrames={74} {...NGANG} />
		<Composition id="J01-02" component={J01_02} durationInFrames={147} {...DOC} />
		<Composition id="J01-02L" component={J01_02} durationInFrames={147} {...NGANG} />
	</>
));
