// File đăng ký soát riêng của agent o5 (bundle chỉ gồm cảnh của o5 + kit). Dùng với scripts/soat.mjs — xem SPEC.md mục 3.
import React from 'react';
import {AbsoluteFill, Composition, Sequence, registerRoot} from 'remotion';
import '../../fonts';
import {S8, S9, S12} from './s08_s09_s12';

const DOC = {fps: 30, width: 1080, height: 1920};
const NGANG = {fps: 30, width: 1920, height: 1080};

const J08_09: React.FC = () => (
	<AbsoluteFill style={{background: '#000'}}>
		<Sequence durationInFrames={147}>
			<S8 />
		</Sequence>
		<Sequence from={147} durationInFrames={73}>
			<S9 />
		</Sequence>
	</AbsoluteFill>
);

registerRoot(() => (
	<>
		<Composition id="S08" component={S8} durationInFrames={147} {...DOC} />
		<Composition id="S08L" component={S8} durationInFrames={147} {...NGANG} />
		<Composition id="S09" component={S9} durationInFrames={73} {...DOC} />
		<Composition id="S09L" component={S9} durationInFrames={73} {...NGANG} />
		<Composition id="S12" component={S12} durationInFrames={37} {...DOC} />
		<Composition id="S12L" component={S12} durationInFrames={37} {...NGANG} />
		<Composition id="J08-09" component={J08_09} durationInFrames={220} {...DOC} />
		<Composition id="J08-09L" component={J08_09} durationInFrames={220} {...NGANG} />
	</>
));
