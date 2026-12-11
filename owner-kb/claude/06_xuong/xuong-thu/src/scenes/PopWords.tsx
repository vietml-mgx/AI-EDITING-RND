import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ENTER, SETTLE, STAND} from '../motion/easing';
import {progress, run, track} from '../motion/motion';
import {Stage, type Nen} from '../motion/Stage';
import {ACCENT, CANVAS, SANS, TEXT, VUNG} from '../motion/theme';
import {IN_MOVE_MS, IN_OPACITY_MS, RISE_PX, frames} from '../motion/timing';
import {
	ascent,
	assertFits,
	assertVertical,
	capHeight,
	contentHeight,
	faceOf,
	lineBottom,
	lineTop,
	lineWidth,
} from '../motion/viet-text';

// Chữ động theo TỪNG TỪ, mỗi từ hiện đúng frame nó được nói (neo theo từ).
// Đây là thứ làm tay trong CapCut rất cực (mỗi từ một layer, keyframe từng cái); ở đây chỉ cần
// danh sách từ + frame của từng từ (lấy từ SRT/transcript có timing theo từ).
//
// Mỗi dòng có cỡ và độ đậm riêng → làm được "cặp tương phản" premium: dòng nối nhỏ, nhẹ
// ("Bạn đang") + từ khóa khổng lồ in hoa ("PHÍ TIỀN"), một từ khóa mang ACCENT.
// Vị trí mọi từ cố định từ frame 0 (không nhảy chỗ khi từ sau hiện ra).
// QUY ƯỚC: từ đầu tiên f = 0, và trong CapCut đặt ĐẦU CLIP đúng onset của từ đầu tiên.

export type Tu = {t: string; f: number; accent?: boolean};
export type Dong = {tu: Tu[]; size?: number; weight?: 500 | 700 | 800 | 900};

export type PopWordsProps = {
	dong: Dong[];
	y?: number; // tâm khối chữ (px). Mặc định: giữa vùng dưới
	x?: number; // tâm ngang (px)
	kieu?: 'pop' | 'len'; // pop = VIỆT POP 70→108→100% · len = hiện mờ + nhích lên 8px (êm, cho CAP)
	canh?: 'toi' | 'sang';
	giay?: number;
	nen?: Nen;
	tiktok?: boolean;
};

export const popWordsDefaults: PopWordsProps = {
	dong: [
		{
			size: 64,
			weight: 700,
			tu: [
				{t: 'Bạn', f: 0},
				{t: 'đang', f: 6},
			],
		},
		{
			size: 170,
			weight: 900,
			tu: [
				{t: 'PHÍ', f: 12},
				{t: 'TIỀN', f: 19, accent: true},
			],
		},
	],
	kieu: 'pop',
	canh: 'toi',
	giay: 2.5,
};

const DEFAULT_SIZE = 110;
const GAP_EM = 0.06; // khe giữa mực dưới dòng trên và dấu cao nhất dòng dưới, theo cỡ dòng dưới
const MIN_LEAD = 1.08;

export const PopWords: React.FC<PopWordsProps> = (p) => {
	const frame = useCurrentFrame();
	const W = CANVAS.width;
	const cx = p.x ?? W / 2;
	const cy = p.y ?? (VUNG.duoi.y0 + VUNG.duoi.y1) / 2;

	// thứ tự đọc phải đi cùng thứ tự thời gian
	const all = p.dong.flatMap((d) => d.tu);
	all.forEach((w, i) => {
		if (w.f < 0 || (i > 0 && w.f < all[i - 1].f)) {
			throw new Error(`[PopWords] Frame của từ "${w.t}" (${w.f}) nhỏ hơn từ trước nó. Từ phải hiện theo thứ tự đọc.`);
		}
	});

	// xếp dòng: baseline dòng sau cách dòng trước đủ để dấu không chạm chân chữ
	const rows = p.dong.map((d) => {
		const size = d.size ?? DEFAULT_SIZE;
		const face = faceOf(d.weight ?? 800);
		const text = d.tu.map((w) => w.t).join(' ');
		assertFits('PopWords', [text], face, size, p.tiktok);
		return {d, size, face, text};
	});
	const baselines: number[] = [];
	rows.forEach((r, i) => {
		if (i === 0) {
			baselines.push(0);
			return;
		}
		const prev = rows[i - 1];
		const need =
			lineBottom(prev.text, prev.face) * prev.size + lineTop(r.text, r.face) * r.size + GAP_EM * r.size;
		baselines.push(baselines[i - 1] + Math.max(need, MIN_LEAD * r.size));
	});
	// căn quang học: từ đỉnh chữ hoa dòng đầu tới baseline dòng cuối, tâm tại cy
	const capTop = -capHeight(rows[0].face) * rows[0].size;
	const shift = cy - (capTop + baselines[baselines.length - 1]) / 2;
	const top = Math.min(...rows.map((r, i) => baselines[i] + shift - lineTop(r.text, r.face) * r.size));
	const bottom = Math.max(...rows.map((r, i) => baselines[i] + shift + lineBottom(r.text, r.face) * r.size));
	assertVertical('PopWords', top, bottom);

	const shadow =
		(p.canh ?? 'toi') === 'toi' ? '0 0 28px rgba(255,255,255,0.40)' : '0 6px 15px rgba(0,0,0,0.70)';

	return (
		<Stage transparent nen={p.nen}>
			<AbsoluteFill>
				{rows.map((r, i) => {
					const baseline = baselines[i] + shift;
					const H = contentHeight(r.face) * r.size;
					const space = lineWidth(' ', r.face, r.size);
					const total = lineWidth(r.text, r.face, r.size);
					let x = cx - total / 2;
					return r.d.tu.map((w, j) => {
						const ww = lineWidth(w.t, r.face, r.size);
						const left = x;
						x += ww + space;
						const local = frame - w.f;
						if (local < 0) return null;
						let scale = 1;
						let dy = 0;
						let opacity: number;
						if ((p.kieu ?? 'pop') === 'pop') {
							scale = track(local, [
								{at: 0, value: 0.7},
								{at: 3, value: 1.08, ease: ENTER},
								{at: 5, value: 1.0, ease: SETTLE},
							]);
							opacity = progress(local, 0, 2, ENTER);
						} else {
							opacity = progress(local, 0, frames(IN_OPACITY_MS), ENTER);
							dy = run(local, 0, frames(IN_MOVE_MS), STAND, RISE_PX, 0);
						}
						return (
							<div
								key={`${i}-${j}`}
								style={{
									position: 'absolute',
									left,
									width: ww + 2, // +2px: bảng advance bỏ qua kerning
									top: baseline - ascent(r.face) * r.size,
									height: H,
									lineHeight: `${H}px`,
									whiteSpace: 'pre',
									textAlign: 'center',
									fontFamily: SANS,
									fontWeight: Number(r.face),
									fontSize: r.size,
									color: w.accent ? ACCENT : TEXT,
									textShadow: shadow,
									opacity,
									transform: `translateY(${dy.toFixed(2)}px) scale(${scale.toFixed(4)})`,
									transformOrigin: `50% ${(ascent(r.face) * r.size - (capHeight(r.face) * r.size) / 2).toFixed(1)}px`,
								}}
							>
								{w.t}
							</div>
						);
					});
				})}
			</AbsoluteFill>
		</Stage>
	);
};
