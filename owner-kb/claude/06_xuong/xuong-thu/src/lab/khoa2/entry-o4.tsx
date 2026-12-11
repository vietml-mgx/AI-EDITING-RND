// File đăng ký soát riêng của agent o4 (bundle chỉ gồm cảnh của o4 + kit). Dùng với scripts/soat.mjs — xem SPEC.md mục 3.
import React from 'react';
import {AbsoluteFill, Composition, Sequence, registerRoot} from 'remotion';
import '../../fonts';
import {S6, S7} from './s06_s07';

const DOC = {fps: 30, width: 1080, height: 1920};
const NGANG = {fps: 30, width: 1920, height: 1080};

const J06_07: React.FC = () => (
	<AbsoluteFill style={{background: '#000'}}>
		<Sequence durationInFrames={73}>
			<S6 />
		</Sequence>
		<Sequence from={73} durationInFrames={74}>
			<S7 />
		</Sequence>
	</AbsoluteFill>
);

// (o4 thêm) thử S6 khi KHÔNG nằm ở frame 0 của composition — giống lúc ghép phim (S6 bắt đầu ở frame 441 sau nền sáng của S5)
const T06: React.FC = () => (
	<AbsoluteFill style={{background: '#e9c89a'}}>
		<Sequence from={12} durationInFrames={73}>
			<S6 />
		</Sequence>
	</AbsoluteFill>
);

registerRoot(() => (
	<>
		<Composition id="T06" component={T06} durationInFrames={85} {...DOC} />
		<Composition id="T06L" component={T06} durationInFrames={85} {...NGANG} />
		<Composition id="S06" component={S6} durationInFrames={73} {...DOC} />
		<Composition id="S06L" component={S6} durationInFrames={73} {...NGANG} />
		<Composition id="S07" component={S7} durationInFrames={74} {...DOC} />
		<Composition id="S07L" component={S7} durationInFrames={74} {...NGANG} />
		<Composition id="J06-07" component={J06_07} durationInFrames={147} {...DOC} />
		<Composition id="J06-07L" component={J06_07} durationInFrames={147} {...NGANG} />
	</>
));
