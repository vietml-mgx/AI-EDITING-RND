import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ENTER, EXIT, SETTLE} from '../motion/easing';
import {progress, run, track} from '../motion/motion';
import {Stage, type Nen} from '../motion/Stage';
import {ACCENT, CANVAS, POP_SIZE, SANS, TEXT, VUNG} from '../motion/theme';
import {ascent, assertFits, assertVertical, contentHeight, faceOf, sameWord, stack} from '../motion/viet-text';

// POP-HERO của VIỆT POP: 1–3 từ đắt, bật lên đúng frame từ được nói.
// Animation đúng chuẩn VIỆT POP v0.1 (giữ nguyên số frame ở mọi fps):
//   f0 scale 70%, opacity 0 → f2 opacity 100% → f3 scale 108% → f5 scale 100%. Ease out.
//   Giữ tới hết clip. OUT: cắt cứng (mặc định) hoặc 'mem' = 2 frame cuối scale 95% + fade.
// Một lần vượt 108% rồi về là chủ đích của VIỆT POP; không nảy nhiều nhịp, không slide, không xoay.
// Frame 0 của clip = onset của từ: trong CapCut đặt ĐẦU CLIP đúng chỗ từ bắt đầu được nói.

export type PopHeroProps = {
	text: string; // '\n' để xuống dòng
	accent?: string[]; // từ tô màu ACCENT (2–4 từ mỗi clip là tối đa)
	size?: number; // px, dải VIỆT POP 150–200
	weight?: 800 | 900;
	y?: number; // tâm khối chữ (px). Mặc định: giữa vùng trên
	x?: number; // tâm ngang (px). Mặc định: giữa khung
	canh?: 'toi' | 'sang'; // cảnh tối: glow trắng · cảnh sáng: bóng đen
	ra?: 'cat' | 'mem';
	giay?: number; // độ dài clip (giây)
	nen?: Nen; // để trống = nền trong suốt
	tiktok?: boolean; // chừa thêm cột nút bên phải
};

export const popHeroDefaults: PopHeroProps = {
	text: 'PHÍ TIỀN',
	accent: ['TIỀN'],
	size: 180,
	weight: 900,
	canh: 'toi',
	ra: 'cat',
	giay: 2,
};

export const PopHero: React.FC<PopHeroProps> = (p) => {
	const frame = useCurrentFrame();
	const {width: W, durationInFrames: dur} = useVideoConfig();
	const size = p.size ?? POP_SIZE.hero.def;
	const face = faceOf(p.weight ?? 900);
	const lines = p.text.split('\n');
	const cx = p.x ?? CANVAS.width / 2;
	const cy = p.y ?? (VUNG.tren.y0 + VUNG.tren.y1) / 2;

	assertFits('PopHero', lines, face, size, p.tiktok);
	const lay = stack(lines, face, size, cy);
	assertVertical('PopHero', lay.top, lay.bottom);

	// VIỆT POP pop-in, tính bằng frame
	let scale = track(frame, [
		{at: 0, value: 0.7},
		{at: 3, value: 1.08, ease: ENTER},
		{at: 5, value: 1.0, ease: SETTLE},
	]);
	let opacity = progress(frame, 0, 2, ENTER);
	if (p.ra === 'mem') {
		scale *= run(frame, dur - 2, 2, EXIT, 1, 0.95);
		opacity *= 1 - progress(frame, dur - 2, 2, EXIT);
	}

	const shadow =
		(p.canh ?? 'toi') === 'toi' ? '0 0 28px rgba(255,255,255,0.40)' : '0 6px 15px rgba(0,0,0,0.70)';
	const H = contentHeight(face) * size;

	return (
		<Stage transparent nen={p.nen}>
			<AbsoluteFill
				style={{
					opacity,
					transform: `translateX(${(cx - W / 2).toFixed(2)}px) scale(${scale.toFixed(4)})`,
					transformOrigin: `${(W / 2).toFixed(1)}px ${cy.toFixed(1)}px`,
				}}
			>
				{lay.lines.map((l, i) => (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: 0,
							width: W,
							top: l.baseline - ascent(face) * size,
							height: H,
							lineHeight: `${H}px`,
							textAlign: 'center',
							whiteSpace: 'pre',
							fontFamily: SANS,
							fontWeight: Number(face),
							fontSize: size,
							letterSpacing: 0,
							color: TEXT,
							textShadow: shadow,
						}}
					>
						{l.text.split(/(\s+)/).map((w, j) =>
							(p.accent ?? []).some((a) => sameWord(a, w)) ? (
								<span key={j} style={{color: ACCENT}}>
									{w}
								</span>
							) : (
								<React.Fragment key={j}>{w}</React.Fragment>
							),
						)}
					</div>
				))}
			</AbsoluteFill>
		</Stage>
	);
};
