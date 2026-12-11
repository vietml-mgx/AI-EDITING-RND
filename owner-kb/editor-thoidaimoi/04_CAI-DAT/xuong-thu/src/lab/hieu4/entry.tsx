// HIEU 4 — look MG. Render:
//   node scripts/seq_render.mjs bundle --entry src/lab/hieu4/entry.tsx --work D:/viet-work/HIEU4
//   node scripts/seq_render.mjs stills LOOK-M1 "0-2" D:/viet-work/HIEU4/QC/LOOK/2/mg --work D:/viet-work/HIEU4
import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Look} from './Look';
import {Ribbon} from './Ribbon';

const Root: React.FC = () => (
	<>
		{(['M1', 'M2', 'M3'] as const).map((k) => (
			<Composition key={k} id={`LOOK-${k}`} component={Look} durationInFrames={3} fps={30} width={1080} height={1920} defaultProps={{opt: k}} />
		))}
		<Composition id="RIBBON" component={Ribbon} durationInFrames={90} fps={30} width={1080} height={1920} defaultProps={{phase: 0}} />
	</>
);
registerRoot(Root);
