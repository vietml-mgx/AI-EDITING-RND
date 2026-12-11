// File đăng ký soát riêng của agent o2 (bundle chỉ gồm cảnh của o2 + kit). Dùng với scripts/soat.mjs — xem SPEC.md mục 3.
import React from 'react';
import {AbsoluteFill, Composition, Sequence, registerRoot} from 'remotion';
import '../../fonts';
import {S3, S4} from './s03_s04';

const DOC = {fps: 30, width: 1080, height: 1920};
const NGANG = {fps: 30, width: 1920, height: 1080};

const J03_04: React.FC = () => (
	<AbsoluteFill style={{background: '#000'}}>
		<Sequence durationInFrames={73}>
			<S3 />
		</Sequence>
		<Sequence from={73} durationInFrames={74}>
			<S4 />
		</Sequence>
	</AbsoluteFill>
);

registerRoot(() => (
	<>
		<Composition id="S03" component={S3} durationInFrames={73} {...DOC} />
		<Composition id="S03L" component={S3} durationInFrames={73} {...NGANG} />
		<Composition id="S04" component={S4} durationInFrames={74} {...DOC} />
		<Composition id="S04L" component={S4} durationInFrames={74} {...NGANG} />
		<Composition id="J03-04" component={J03_04} durationInFrames={147} {...DOC} />
		<Composition id="J03-04L" component={J03_04} durationInFrames={147} {...NGANG} />
	</>
));
