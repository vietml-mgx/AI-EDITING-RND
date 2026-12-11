// File đăng ký soát riêng của agent o3 (bundle chỉ gồm cảnh của o3 + kit). Dùng với scripts/soat.mjs — xem SPEC.md mục 3.
import React from 'react';
import {AbsoluteFill, Composition, Sequence, registerRoot} from 'remotion';
import '../../fonts';
import {S5} from './s05';
import {LOCK_H, LOCK_W, LockDbg} from './s05_lock';

const DOC = {fps: 30, width: 1080, height: 1920};
const NGANG = {fps: 30, width: 1920, height: 1080};
void AbsoluteFill;
void Sequence;

registerRoot(() => (
	<>
		<Composition id="S05" component={S5} durationInFrames={147} {...DOC} />
		<Composition id="S05L" component={S5} durationInFrames={147} {...NGANG} />
		{/* composition phụ: xem phẳng màn khoá (texture mặt kính) để soát chữ */}
		<Composition id="S05lock" component={LockDbg} durationInFrames={147} fps={30} width={LOCK_W} height={LOCK_H} />
	</>
));
