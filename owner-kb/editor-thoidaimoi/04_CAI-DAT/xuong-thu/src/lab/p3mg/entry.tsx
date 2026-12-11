// PHASE 3 clip "4 cách cắt video" — MG thay 6 đoạn nền đen. Mỗi đoạn 1 composition, đúng độ dài đoạn đen (30 fps, 1440×1080).
// v1 (QC1): Mg1..Mg4 (2D) · v2 (QC2): M1..M4 (không gian 3D + texture). Render: node scripts/lab_render.mjs p3mg bundle | pngseq <Comp> <dir> 0-<n-1>
import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {S1, S2, S3, S4} from './Segs';
import {M1, M2, M3, M4} from './Segs3D';
import {SEG, W, H, FPS} from './kit';
import {MiniVietSheet} from './MiniVietSheet';
import {C1, C2, C3, C4, C5, C6} from './SegsClean';
import {X1, X2, X3, X4, X5, X6} from './SegsXanh';

const Root: React.FC = () => (
	<>
		<Composition id="Mg1" component={S1} durationInFrames={SEG(1).n} fps={FPS} width={W} height={H} />
		<Composition id="Mg2" component={S2} durationInFrames={SEG(2).n} fps={FPS} width={W} height={H} />
		<Composition id="Mg3" component={S3} durationInFrames={SEG(3).n} fps={FPS} width={W} height={H} />
		<Composition id="Mg4" component={S4} durationInFrames={SEG(4).n} fps={FPS} width={W} height={H} />
		<Composition id="M1" component={M1} durationInFrames={SEG(1).n} fps={FPS} width={W} height={H} />
		<Composition id="M2" component={M2} durationInFrames={SEG(2).n} fps={FPS} width={W} height={H} />
		<Composition id="M3" component={M3} durationInFrames={SEG(3).n} fps={FPS} width={W} height={H} />
		<Composition id="M4" component={M4} durationInFrames={SEG(4).n} fps={FPS} width={W} height={H} />
		{[C1, C2, C3, C4, C5, C6].map((Comp, i) => (
			<Composition key={i} id={`C${i + 1}`} component={Comp} durationInFrames={SEG(i + 1).n} fps={FPS} width={W} height={H} />
		))}
		{[X1, X2, X3, X4, X5, X6].map((Comp, i) => (
			<Composition key={`x${i}`} id={`X${i + 1}`} component={Comp} durationInFrames={SEG(i + 1).n} fps={FPS} width={W} height={H} />
		))}
		<Composition id="MiniVietSheet" component={MiniVietSheet} durationInFrames={1} fps={FPS} width={W} height={H} />
	</>
);
registerRoot(Root);
