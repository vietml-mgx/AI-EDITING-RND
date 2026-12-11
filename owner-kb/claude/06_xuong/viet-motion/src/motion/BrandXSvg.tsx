// Chữ X thương hiệu MagentX dạng SVG (3 mảnh dò từ Logo-62.png). Dùng cho 2D: logo, iris, mask, icon.
import React from 'react';
import POLY from '../../public/brand/magentx-x.poly.json';

type P = {hole: boolean; area: number; pts: [number, number][]};
const polys = (POLY.polys as unknown as P[]).filter((p) => !p.hole).sort((a, b) => b.area - a.area);
const [bx0, by0, bx1, by1] = POLY.bbox as [number, number, number, number];
const S = Math.max(bx1 - bx0, by1 - by0);
const cx = (bx0 + bx1) / 2;
const cy = (by0 + by1) / 2;
/** path từng mảnh, toạ độ chuẩn hoá: tâm (0,0), cạnh lớn nhất = 100 */
export const X_PATHS = polys.map((p) => 'M' + p.pts.map(([x, y]) => `${(((x - cx) / S) * 100).toFixed(2)} ${(((y - cy) / S) * 100).toFixed(2)}`).join(' L') + ' Z');

export const BrandXSvg: React.FC<{size: number; color?: string; glow?: number; style?: React.CSSProperties; pieceStyle?: (i: number) => React.SVGProps<SVGPathElement>}> = ({
	size,
	color = '#00F7A9',
	glow = 0,
	style,
	pieceStyle,
}) => (
	<svg width={size} height={size} viewBox="-50 -50 100 100" style={{overflow: 'visible', filter: glow ? `drop-shadow(0 0 ${glow}px ${color})` : undefined, ...style}}>
		{X_PATHS.map((d, i) => (
			<path key={i} d={d} fill={color} {...pieceStyle?.(i)} />
		))}
	</svg>
);
