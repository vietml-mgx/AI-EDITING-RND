// Lyric "MAGENTX – KHÔNG CÓ GÌ LÀ KHÔNG THỂ" — timing từng từ (giây) lấy bằng whisper.cpp chạy máy
// (audio lọc dải giọng + lyric chuẩn của Việt làm prompt), đối chiếu onset giọng và lưới beat 141.72 BPM.
// Cú pháp: hàng chữ ngăn bằng " / ", từ nhấn mint có tiền tố "*". times = mốc bắt đầu từng từ theo thứ tự.

export type Word = {w: string; t: number; accent: boolean; row: number};
export type Line = {id: string; words: Word[]; rows: number; start: number; end: number};

const mk = (id: string, text: string, times: number[], end?: number): Line => {
	const rows = text.split(' / ');
	const words: Word[] = [];
	rows.forEach((r, ri) =>
		r
			.split(' ')
			.filter(Boolean)
			.forEach((w) => words.push({w: w.replace(/^\*/, ''), accent: w.startsWith('*'), t: 0, row: ri})),
	);
	if (words.length !== times.length) throw new Error(`[lyrics] ${id}: ${words.length} từ nhưng ${times.length} mốc`);
	words.forEach((w, i) => (w.t = times[i]));
	return {id, words, rows: rows.length, start: times[0], end: end ?? times[times.length - 1] + 0.45};
};

export const LY = {
	yeah: mk('yeah', 'Yeah / yeah / yeah!', [0.6, 1.0, 1.4]),
	letters: mk('letters', 'M A G E N T *X', [2.22, 2.43, 2.65, 2.86, 3.92, 4.34, 4.76]),
	ai: mk('ai', 'AI / *Creative / in the / house!', [5.83, 6.03, 7.25, 7.5, 7.73]),
	bon: mk('bon', 'Bốn anh em, / *một chiến tuyến!', [8.48, 9.04, 9.38, 9.84, 10.4, 11.19]),
	mgx1: mk('mgx1', '*MagentX!', [11.73]),
	go: mk('go', "Let's / *go!", [14.03, 14.65]),

	v1: mk('v1', 'Bước vào / *studio, / anh em / đã sẵn sàng', [15.28, 15.61, 15.7, 15.99, 16.1, 16.18, 16.36, 16.52], 16.75),
	v2: mk('v2', 'Ý tưởng / trong đầu, / biến thành / cả *kho *vàng', [16.81, 16.87, 17.17, 17.36, 17.59, 17.77, 17.95, 18.1, 18.21], 18.6),
	v3: mk('v3', 'Không cần / phép thuật, / vẫn tạo ra / *bất *ngờ', [18.68, 18.86, 19.01, 19.16, 19.37, 19.52, 19.67, 19.84, 20.11], 20.33),
	v4: mk('v4', '*AI / trong tay, / tương lai / không còn xa!', [20.38, 20.49, 20.76, 20.92, 21.3, 21.46, 21.79, 22.01], 22.12),
	v5: mk('v5', 'Mai Tự Hào, / *production / là thủ lĩnh', [22.16, 22.29, 22.39, 22.58, 22.87, 22.97, 23.14], 23.38),
	v6: mk('v6', 'Cầm trịch / cả team, / mọi thứ phải / *lung *linh', [23.41, 23.58, 23.75, 23.92, 24.12, 24.29, 24.46, 24.67, 24.82], 25.1),
	v7: mk('v7', 'Từ *concept / tới set, / anh lo / từng *góc *máy', [25.16, 25.31, 25.58, 25.78, 26.04, 26.14, 26.21, 26.42, 26.59], 26.84),
	v8: mk('v8', '*Leader / hô một tiếng, / cả ekip / chạy ngay!', [26.87, 27.08, 27.21, 27.37, 27.72, 27.93, 28.15, 28.47], 28.72),
	v9: mk('v9', 'Đức Việt / bước vào, / *timeline / bắt đầu cháy', [28.77, 28.88, 29.04, 29.23, 29.33, 29.63, 29.76, 29.92], 30.2),
	v10: mk('v10', '*Cut / từng frame một, / *transition / quá bay', [30.22, 30.32, 30.42, 30.72, 30.95, 31.42, 31.61], 31.9),
	v11: mk('v11', '*Effect / lên đỉnh, / màu sắc / phải thật nét', [31.92, 32.25, 32.33, 32.72, 32.92, 33.14, 33.36, 33.6], 33.86),
	v12: mk('v12', 'Talent / chuyên edit, / *render / là auto chất!', [33.88, 34.12, 34.44, 34.6, 34.84, 34.96, 35.32], 35.65),

	p1: mk('p1', 'Từ một ý tưởng, / ta xây thành / *thế *giới', [35.72, 35.87, 36.05, 36.12, 36.42, 36.49, 36.64, 36.87, 37.06], 37.36),
	p2: mk('p2', 'Không có / giới hạn nào / ngăn bước / *ta *tới', [37.39, 37.62, 37.73, 37.95, 38.13, 38.28, 38.46, 38.72, 38.79], 39.2),
	p3: mk('p3', 'Một team, / một *dream, / cùng nhau / đi tiếp', [39.26, 39.42, 39.61, 39.78, 39.95, 40.16, 40.4, 40.57], 40.9),
	p4: mk('p4', '*MagentX, / we make / it *real!', [40.92, 41.76, 41.88, 42.12, 42.24], 42.44),

	c1: mk('c1', '*MagentX! / X! X! / Hey!', [42.68, 43.25, 43.65, 44.05], 44.5),
	c2: mk('c2', 'Biến điều / *không thể / thành điều / *có *thể!', [44.54, 44.72, 44.87, 45.06, 45.22, 45.41, 45.63, 45.72], 46.0),
	c3: mk('c3', '*MagentX! / X! X! / Woo!', [46.04, 46.4, 46.7, 47.0], 47.3),
	c4: mk('c4', 'Sáng tạo / không ngừng, / chẳng ai / *cản *được!', [47.32, 47.64, 47.92, 48.29, 48.72, 49.08, 49.26, 49.56], 50.1),
};

export const DURATION_S = 51.6; // nhạc 50.15s + giữ logo
