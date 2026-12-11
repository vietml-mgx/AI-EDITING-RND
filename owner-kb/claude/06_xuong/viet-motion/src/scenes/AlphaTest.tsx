import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ENTER, SETTLE} from '../motion/easing';
import {progress, track} from '../motion/motion';
import {Stage, type Nen} from '../motion/Stage';
import {ACCENT, CANVAS, SANS, TEXT} from '../motion/theme';
import {ascent, contentHeight} from '../motion/viet-text';

// Clip thử 2 giây: xem CapCut trên máy Việt đọc nền trong suốt (alpha) đúng hay sai.
// Mỗi thứ trên hình thử một kiểu viền trong suốt khác nhau:
//   1. chữ trắng có glow mềm (đúng kiểu VIỆT POP cảnh tối) → lỗi alpha lộ ra thành quầng màu/viền xám
//   2. thanh ACCENT mờ 50%                                → nửa trong suốt có bị đậm lên hay nhạt đi
//   3. đĩa màu tan dần ra trong suốt                       → lỗi premultiply lộ thành vòng tối hoặc vòng sáng
//   4. đường mảnh 2px                                      → viền răng cưa / viền đen
// Đặt clip lên một cảnh SÁNG và một cảnh TỐI, phóng to 400% ở mép chữ và mép đĩa.

export type AlphaTestProps = {nen?: Nen};

export const AlphaTest: React.FC<AlphaTestProps> = ({nen}) => {
	const frame = useCurrentFrame();
	const W = CANVAS.width;
	const size = 120;
	const H = contentHeight('900') * size;
	const scale = track(frame, [
		{at: 0, value: 0.7},
		{at: 3, value: 1.08, ease: ENTER},
		{at: 5, value: 1.0, ease: SETTLE},
	]);
	const opacity = progress(frame, 0, 2, ENTER);

	return (
		<Stage transparent nen={nen}>
			<AbsoluteFill style={{opacity, transform: `scale(${scale.toFixed(4)})`, transformOrigin: `${W / 2}px 430px`}}>
				<div
					style={{
						position: 'absolute',
						left: 0,
						width: W,
						top: 430 + (0.74 * size) / 2 - ascent('900') * size,
						height: H,
						lineHeight: `${H}px`,
						textAlign: 'center',
						fontFamily: SANS,
						fontWeight: 900,
						fontSize: size,
						color: TEXT,
						textShadow: '0 0 28px rgba(255,255,255,0.40)',
					}}
				>
					TRONG SUỐT
				</div>
			</AbsoluteFill>
			<div style={{position: 'absolute', left: (W - 640) / 2, top: 600, width: 640, height: 28, background: ACCENT, opacity: 0.5}} />
			<div
				style={{
					position: 'absolute',
					left: W / 2 - 220,
					top: 760,
					width: 440,
					height: 440,
					borderRadius: '50%',
					background: `radial-gradient(circle, ${ACCENT} 0%, ${ACCENT} 18%, ${ACCENT}00 70%)`,
				}}
			/>
			<div style={{position: 'absolute', left: (W - 720) / 2, top: 1290, width: 720, height: 2, background: TEXT, opacity: 0.8}} />
			<div
				style={{
					position: 'absolute',
					left: 0,
					width: W,
					top: 1330,
					textAlign: 'center',
					fontFamily: SANS,
					fontWeight: 500,
					fontSize: 28,
					letterSpacing: '0.1em',
					color: TEXT,
				}}
			>
				viet-motion · alpha test · {CANVAS.fps} fps
			</div>
		</Stage>
	);
};
