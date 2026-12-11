// TEST 12/11 — công cụ mới (SAM 2.1 + RVM, MediaPipe, troika). Render: node scripts/lab_render.mjs test12 bundle | stills | video
import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {TestBamDau, W, H, N} from './TestBamDau';

const Root: React.FC = () => (
	<>
		<Composition id="TestBamDau" component={TestBamDau} durationInFrames={N} fps={24} width={W} height={H} />
	</>
);
registerRoot(Root);
