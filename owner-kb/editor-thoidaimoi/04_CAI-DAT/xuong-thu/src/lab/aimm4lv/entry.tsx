// AIMM · 4 LEVEL — storyboard + tờ so màu (mockup tĩnh). Render:
//   node scripts/seq_render.mjs bundle --entry src/lab/aimm4lv/entry.tsx --work C:/Users/ceomg/viet-work/aimm4lv
//   node scripts/seq_render.mjs stills SB_A "0-14" <dir> --work C:/Users/ceomg/viet-work/aimm4lv
import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Board, PANELS, VPANELS} from './Board';

const Root: React.FC = () => (
	<>
		{(['A', 'B', 'C'] as const).map((k) => (
			<React.Fragment key={k}>
				<Composition id={`SB-${k}`} component={Board} durationInFrames={PANELS.length} fps={30} width={1920} height={1080} defaultProps={{pal: k, vertical: false}} />
				<Composition id={`SBV-${k}`} component={Board} durationInFrames={VPANELS.length} fps={30} width={1080} height={1920} defaultProps={{pal: k, vertical: true}} />
			</React.Fragment>
		))}
		<Composition id="SBS-C" component={Board} durationInFrames={PANELS.length} fps={30} width={1920} height={1080} defaultProps={{pal: 'C' as const, vertical: false, bare: true}} />
		<Composition id="SBSV-C" component={Board} durationInFrames={VPANELS.length} fps={30} width={1080} height={1920} defaultProps={{pal: 'C' as const, vertical: true, bare: true}} />
	</>
);
registerRoot(Root);
