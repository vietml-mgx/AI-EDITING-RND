// AIMM · HỎI THĂM HỌC VIÊN — node scripts/hoitham_render.mjs bundle | stills <Comp> <frames> <dir>
import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {ChatHT, W, H, FPS, N} from './ChatHT';
import {V2SF} from './V2SF';
import {V2Full, V2N, FPS as V2FPS} from './V2Full';
import {V3Full, V3N} from './V3Full';

const Root: React.FC = () => (
	<>
		<Composition id="ChatHT" component={ChatHT} durationInFrames={N} fps={FPS} width={W} height={H} />
		<Composition id="V2Full" component={V2Full} durationInFrames={V2N} fps={V2FPS} width={1920} height={1080} />
		<Composition id="V3Full" component={V3Full} durationInFrames={V3N} fps={V2FPS} width={1920} height={1080} />
		{[1, 2, 3, 4, 5, 6].map((k) => (
			<Composition key={k} id={`V2SF${k}`} component={V2SF} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{sf: k}} />
		))}
	</>
);
registerRoot(Root);
