// KEYFRAME + EASING — Việt 12/11: "thay vì vẽ lại frame by frame hãy dùng keyframe và easing cho keyframe đó tăng giảm tốc mượt mà kèm pound,
// chuyển động phải khớp với lời nói và beat nhạc". Mọi chuyển động chính = danh sách keyframe [frame, giá trị, easing tới key sau],
// nội suy bằng đường cong bezier như graph editor AE / CapCut. Keyframe đặt ĐÚNG frame từ được nói (seg_data words) hoặc ĐÚNG beat 146 BPM.
import {Easing} from 'remotion';

export type Ez = 'lin' | 'ease' | 'out' | 'in' | 'expoOut' | 'expoIn' | 'hold';
const BZ: Record<Ez, (t: number) => number> = {
	lin: (t) => t,
	ease: Easing.bezier(0.33, 0, 0.67, 1), // "easy ease" của AE: tăng tốc rồi hãm đều
	out: Easing.bezier(0.16, 1, 0.3, 1), // lao nhanh → hãm êm dài
	in: Easing.bezier(0.7, 0, 0.84, 0), // khởi chậm → tăng tốc (dồn vào vết cắt)
	expoOut: Easing.bezier(0.19, 1, 0.22, 1),
	expoIn: Easing.bezier(0.95, 0.05, 0.795, 0.035),
	hold: (t) => (t < 1 ? 0 : 1),
};
export type Key = [number, number, Ez?];
export const kf = (f: number, keys: Key[]): number => {
	if (f <= keys[0][0]) return keys[0][1];
	for (let i = 0; i < keys.length - 1; i++) {
		const [f0, v0, e = 'ease'] = keys[i];
		const [f1, v1] = keys[i + 1];
		if (f <= f1) return v0 + (v1 - v0) * BZ[e]((f - f0) / Math.max(1e-6, f1 - f0));
	}
	return keys[keys.length - 1][1];
};

// POUND (chữ nảy của Việt): 1 frame trước khi nói chữ to 150% → đập xuống 94% ở +3 → về 100% ở +7
export const pound = (f: number, o: number, big = 1.5): number => kf(f, [[o - 1, big, 'out'], [o + 3, 0.94, 'ease'], [o + 7, 1]]);
export const poundBlur = (f: number, o: number): number => kf(f, [[o - 1, 12, 'out'], [o + 2, 0]]);
export const fadeIn = (f: number, o: number, d = 2): number => kf(f, [[o - 1, 0, 'lin'], [o - 1 + d, 1]]);

// nảy camera / vật theo beat: mỗi hit lên +amp trong 2 frame (ease-out) rồi về 0 trong 9 frame (easy ease)
export const beatPunch = (f: number, hits: number[], amp = 0.025): number =>
	hits.reduce((s, b) => s + (f >= b - 1 && f <= b + 11 ? kf(f, [[b - 1, 0, 'out'], [b + 1, amp, 'ease'], [b + 11, 0]]) : 0), 0);
