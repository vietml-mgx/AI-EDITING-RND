import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BG} from './theme';

// A plain stage. No glow, no grid, no gradient, no vignette: the frame is the
// subject and the type. `transparent` renders with no background at all for
// an alpha export that will be laid over footage in CapCut.
//
// `camera` is one CSS transform string for the whole picture (see
// `track()` in motion.ts for the values). Every shot should have one — a frame
// that only fades in, sits, and fades out reads as a slide.
//
// viet-motion: thêm `nen` để render bản dự phòng khi CapCut không đọc alpha:
//   'den'  → nền đen #000000, trong CapCut dùng Blend "Screen" (chỉ đúng cho graphic sáng màu)
//   'xanh' → nền xanh #00FF00, trong CapCut dùng Remove BG → Chroma key
//   '#rrggbb' → nền màu bất kỳ (cảnh full khung, xuất MP4)
export type Nen = 'den' | 'xanh' | string | undefined;

export const nenColor = (nen: Nen, transparent: boolean): string => {
	if (nen === 'den') return '#000000';
	if (nen === 'xanh') return '#00FF00';
	if (nen && nen.startsWith('#')) return nen;
	return transparent ? 'transparent' : BG;
};

export const Stage: React.FC<{
	children: React.ReactNode;
	transparent?: boolean;
	nen?: Nen;
	camera?: string;
	origin?: string;
}> = ({children, transparent = false, nen, camera, origin = '50% 50%'}) => (
	<AbsoluteFill style={{backgroundColor: nenColor(nen, transparent), overflow: 'hidden'}}>
		<AbsoluteFill style={{transform: camera, transformOrigin: origin}}>{children}</AbsoluteFill>
	</AbsoluteFill>
);
