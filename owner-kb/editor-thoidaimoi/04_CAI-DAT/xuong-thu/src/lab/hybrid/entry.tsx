// HYBRID HOOK bản chính thức (4:3 1664×1248, 24 fps). Soát: node scripts/soat.mjs src/lab/hybrid/entry.tsx HybridHook <frames> qa/hybrid-hook/soat
import React from 'react';
import {Composition, registerRoot} from 'remotion';
import '../../fonts';
import {HybridHook, HH_FRAMES, W, H, HHProps} from './HybridHook';

const Root: React.FC = () => (
	<>
		<Composition id="HybridHook" component={HybridHook as React.FC<Record<string, unknown>>} durationInFrames={HH_FRAMES} fps={24} width={W} height={H} defaultProps={{layer: 'all', nen: 'trong', soft: 2} as HHProps} />
	</>
);
registerRoot(Root);
