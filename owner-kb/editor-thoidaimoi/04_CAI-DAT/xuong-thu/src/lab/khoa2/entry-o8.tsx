// File đăng ký soát riêng của agent o8 (bundle chỉ gồm cảnh của o8 + kit). Dùng với scripts/soat.mjs — xem SPEC.md mục 3.
import React from 'react';
import {AbsoluteFill, Composition, Sequence, registerRoot} from 'remotion';
import '../../fonts';
import {S14} from './s14';

const DOC = {fps: 30, width: 1080, height: 1920};
const NGANG = {fps: 30, width: 1920, height: 1080};
void AbsoluteFill;
void Sequence;

registerRoot(() => (
	<>
		<Composition id="S14" component={S14} durationInFrames={441} {...DOC} />
		<Composition id="S14L" component={S14} durationInFrames={441} {...NGANG} />
	</>
));
