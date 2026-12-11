// PHASE 2 clip "4 cách cắt video" — chữ A-roll. ChuARoll = lớp chữ SAU người (nền trong suốt; che sau người ghép bằng Python: clip1\p2\ghep.py)
// ChuARollFront = lớp chữ TRƯỚC người (chỉ nửa trước vòng 3D "quay đầu"). Render: node scripts/lab_render.mjs p2chu bundle | pngseq <Comp> <dir> <a-b>[,…]
import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {ChuARoll, W, H, N} from './ChuARoll';

const Root: React.FC = () => (
	<>
		<Composition id="ChuARoll" component={ChuARoll} durationInFrames={N} fps={30} width={W} height={H} defaultProps={{layer: 'back' as const}} />
		<Composition id="ChuARollFront" component={ChuARoll} durationInFrames={N} fps={30} width={W} height={H} defaultProps={{layer: 'front' as const}} />
	</>
);
registerRoot(Root);
