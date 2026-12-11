// viet-motion: vật lý THẬT nhưng DETERMINISTIC cho Remotion (Rapier, MIT).
// Remotion render frame lộn xộn và song song nhiều tab → KHÔNG được để vật lý chạy theo thời gian thực.
// Cách làm: mô phỏng trước toàn bộ từ frame 0 → N với bước cố định (1/120 s), lưu vị trí + quaternion mỗi frame,
// cache theo `key`. Mỗi tab tự mô phỏng lại y hệt (cùng đầu vào → cùng kết quả), frame nào cũng chỉ việc tra bảng.
import RAPIER from '@dimforge/rapier3d-compat';

export type R = typeof RAPIER;
export type Pose = {p: [number, number, number]; q: [number, number, number, number]};

let ready: Promise<R> | null = null;
export const loadRapier = (): Promise<R> => (ready ??= RAPIER.init().then(() => RAPIER));

const cache = new Map<string, Pose[][]>();

/**
 * @param setup tạo world + body, trả về danh sách body cần ghi lại (theo thứ tự id)
 * @param frames số frame video; @param fps; @param sub số bước vật lý mỗi frame (fps 30 × 4 = 120 Hz)
 * @param onStep tuỳ chọn: can thiệp theo frame (vd tung bóng ở frame 40) — vẫn deterministic vì theo số frame
 */
export const simulate = (
	R: R,
	key: string,
	setup: (world: InstanceType<R['World']>) => InstanceType<R['RigidBody']>[] | ReturnType<InstanceType<R['World']>['createRigidBody']>[],
	frames: number,
	fps = 30,
	sub = 4,
	onStep?: (frame: number, world: InstanceType<R['World']>) => void,
): Pose[][] => {
	const hit = cache.get(key);
	if (hit) return hit;
	const world = new R.World({x: 0, y: -9.81, z: 0});
	world.timestep = 1 / (fps * sub);
	const bodies = setup(world);
	const out: Pose[][] = [];
	const snap = () =>
		bodies.map((b) => {
			const t = b.translation();
			const r = b.rotation();
			return {p: [t.x, t.y, t.z], q: [r.x, r.y, r.z, r.w]} as Pose;
		});
	for (let f = 0; f < frames; f++) {
		out.push(snap());
		onStep?.(f, world);
		for (let s = 0; s < sub; s++) world.step();
	}
	world.free();
	cache.set(key, out);
	return out;
};
