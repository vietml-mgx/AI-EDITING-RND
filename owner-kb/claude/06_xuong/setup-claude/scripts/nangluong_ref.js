// ĐO NHỊP REF NGAY TRONG CHROME (không tải video về) — cùng thước với nangluong.py (24 fps, 96×54, độ sáng dải đầy; đã kiểm: ffmpeg format=gray khớp tỉ lệ 1,003)
// Dán vào javascript_tool sau khi mở trang có video (FB / IG / Pinterest; IG + Pinterest chặn eval → nạp qua <script src=blob:…> như hoc-ref-kit).
// KHÔNG chờ requestAnimationFrame (tab nền bị bóp còn ~1 fps) — chỉ seek + chờ 'seeked' (~7 ms/khung). Video dài: đo từng đoạn ≤ 20 s mỗi lệnh (giới hạn ~45 s/lệnh).
//   await __NL(0, 20)        → {seg, ev_s, dead, low1, fast5, rise, decay, cuts, mean, p50}
//   __NL_D                    → mảng D của lần đo gần nhất (đừng in cả mảng: output bị cắt — tính số ngay trong trang)
window.__NL = async function (a, b, fps = 24) {
	const v = [...document.querySelectorAll('video')].sort((x, y) => y.getBoundingClientRect().width - x.getBoundingClientRect().width)[0];
	if (!v) return {err: 'no video'};
	v.pause(); v.muted = true;
	const W = 96, H = 54, c = document.createElement('canvas'); c.width = W; c.height = H;
	const g = c.getContext('2d', {willReadFrequently: true});
	const seek = (t) => new Promise((r) => { const to = setTimeout(r, 1500); v.addEventListener('seeked', () => { clearTimeout(to); r(); }, {once: true}); v.currentTime = t; });
	const lum = () => { g.drawImage(v, 0, 0, W, H); const d = g.getImageData(0, 0, W, H).data; const y = new Float32Array(W * H); for (let i = 0; i < W * H; i++) y[i] = 0.299 * d[4 * i] + 0.587 * d[4 * i + 1] + 0.114 * d[4 * i + 2]; return y; };
	b = Math.min(b, v.duration - 0.05);
	const D = [0]; let prev = null;
	for (let t = a; t < b; t += 1 / fps) {
		await seek(t); const y = lum();
		if (prev) { let s = 0; for (let i = 0; i < y.length; i++) s += Math.abs(y[i] - prev[i]); D.push(s / y.length); }
		prev = y;
	}
	window.__NL_D = D;
	const x = D.filter((q) => q < 70).sort((p, q) => p - q), qt = (p) => +x[Math.floor(p * (x.length - 1))].toFixed(2);
	const pk = [];
	for (let i = 3; i < D.length - 3; i++) {
		const mx3 = Math.max(...D.slice(i - 3, i)), mx3b = Math.max(...D.slice(i + 1, i + 4));
		if (D[i] > 4 && D[i] < 70 && D[i] >= mx3 && D[i] >= mx3b) {
			let r = 0; while (i - r - 1 >= 0 && D[i - r - 1] > 0.3 * D[i] && r < 40) r++;
			let d = 0; while (i + d + 1 < D.length && D[i + d + 1] > 0.3 * D[i] && d < 60) d++;
			pk.push([r, d]);
		}
	}
	const med = (arr) => { if (!arr.length) return null; const s = [...arr].sort((p, q) => p - q); return s[Math.floor(s.length / 2)]; };
	const pc = (f) => Math.round((x.filter(f).length / x.length) * 100);
	return {seg: `${a}-${b.toFixed(1)}`, ev_s: +(pk.length / (D.length / fps)).toFixed(2), dead: pc((q) => q < 0.45), low1: pc((q) => q < 1), fast5: pc((q) => q > 5),
		rise: med(pk.map((p) => p[0])), decay: med(pk.map((p) => p[1])), cuts: D.filter((q) => q >= 70).length, mean: +(x.reduce((s, q) => s + q, 0) / x.length).toFixed(2), p50: qt(0.5)};
};
'__NL sẵn sàng';
