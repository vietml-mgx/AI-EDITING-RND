// Đăng ký riêng hook "4 tay" để soát/render nhanh: node scripts/soat.mjs src/lab/hook/entry.tsx HookTay <frames> qa/hook-cam/soat
import React from 'react';
import {Composition, registerRoot} from 'remotion';
import '../../fonts';
import {HookTay, HT_FRAMES} from './HookTay';

registerRoot(() => <Composition id="HookTay" component={HookTay} durationInFrames={HT_FRAMES} fps={30} width={1920} height={1080} />);
