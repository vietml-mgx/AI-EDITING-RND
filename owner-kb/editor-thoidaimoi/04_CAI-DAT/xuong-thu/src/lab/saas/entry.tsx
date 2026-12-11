// TEST 13/11 · SaaS UI animation (học 10 video YouTube) — node scripts/lab_render.mjs saas bundle | stills SaasTest … | pngseq SaasTest <dir> 0-239
import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {SaasTest, W, H, FPS, N} from './SaasTest';

const Root: React.FC = () => <Composition id="SaasTest" component={SaasTest} durationInFrames={N} fps={FPS} width={W} height={H} />;
registerRoot(Root);
