// File đăng ký soát riêng của agent o9 (bundle chỉ gồm cảnh của o9 + kit). Dùng với scripts/soat.mjs — xem SPEC.md mục 3.
import React from 'react';
import {AbsoluteFill, Composition, Sequence, registerRoot} from 'remotion';
import '../../fonts';
import {S15} from './s15';

const DOC = {fps: 30, width: 1080, height: 1920};
const NGANG = {fps: 30, width: 1920, height: 1080};
void AbsoluteFill;
void Sequence;

registerRoot(() => (
	<>
		<Composition id="S15" component={S15} durationInFrames={257} {...DOC} />
		<Composition id="S15L" component={S15} durationInFrames={257} {...NGANG} />
	</>
));
