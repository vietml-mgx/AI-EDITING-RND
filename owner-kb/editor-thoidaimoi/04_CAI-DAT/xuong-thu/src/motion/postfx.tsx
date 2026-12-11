import React, {useEffect} from 'react';
import {continueRender, delayRender, useCurrentFrame} from 'remotion';
import {useThree} from '@react-three/fiber';

/**
 * Bắt buộc đặt NGAY SAU <EffectComposer> bên trong <ThreeCanvas> của Remotion.
 *
 * Vì sao: khi render, ThreeCanvas đặt frameloop="never" và chỉ gọi advance() 1 lần lúc frame mount.
 * EffectComposer (@react-three/postprocessing) tạo composer + pass bằng setState ở các lượt render sau,
 * nhưng đã đăng ký useFrame ưu tiên 1 → R3F bỏ lượt vẽ mặc định → lượt advance duy nhất vẽ ra khung TRỐNG.
 * Component này giữ frame (delayRender), chờ vài nhịp cho composer dựng xong rồi advance() lại, xong mới thả.
 */
export const PostFxSync: React.FC<{passes?: number; waitMs?: number}> = ({passes = 3, waitMs = 16}) => {
	const frame = useCurrentFrame();
	const {advance, gl, scene} = useThree();
	useEffect(() => {
		const handle = delayRender(`PostFxSync frame ${frame}`);
		let n = 0;
		let done = false;
		let timer: ReturnType<typeof setTimeout>;
		const tick = () => {
			n++;
			advance(performance.now());
			if ((globalThis as {__PFX_DEBUG?: boolean}).__PFX_DEBUG === true) {
				const ctx = gl.getContext();
				const px = new Uint8Array(4);
				ctx.readPixels(Math.floor(ctx.drawingBufferWidth / 2), Math.floor(ctx.drawingBufferHeight / 2), 1, 1, ctx.RGBA, ctx.UNSIGNED_BYTE, px);
				const px2 = new Uint8Array(4);
				ctx.readPixels(10, 10, 1, 1, ctx.RGBA, ctx.UNSIGNED_BYTE, px2);
				console.log(`[PFX] f=${frame} n=${n} calls=${gl.info.render.calls} err=${ctx.getError()} center=${px.join(',')} corner=${px2.join(',')} autoClear=${gl.autoClear} children=${scene.children.length} buf=${ctx.drawingBufferWidth}x${ctx.drawingBufferHeight}`);
			}
			if (n < passes) timer = setTimeout(tick, waitMs);
			else {
				done = true;
				continueRender(handle);
			}
		};
		timer = setTimeout(tick, waitMs);
		return () => {
			clearTimeout(timer);
			if (!done) continueRender(handle);
		};
	}, [frame, advance, passes, waitMs]);
	return null;
};
