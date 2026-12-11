#!/usr/bin/env node
// Render CHUNG cho mọi dự án lab dạng chuỗi ảnh (bản tổng quát của hoitham_render.mjs, 15/11/2026).
// Smart App Control chặn remotion.exe (compositor) + ffprobe.exe của Remotion → KHÔNG dùng renderMedia, OffthreadVideo, <Audio>.
// → render chuỗi JPEG/PNG bằng renderFrames rồi ghép hình + tiếng bằng ffmpeg HỆ THỐNG (lệnh ở skill viet-moi-lung › promo-ui-nhip-higgs.md).
//   node scripts/seq_render.mjs bundle --entry src/lab/<du-an>/entry.tsx --work C:/Users/ceomg/viet-work/<du-an>
//   node scripts/seq_render.mjs stills <Comp> <frames "0,10,20-40:5"> <outDir> --work …
//   node scripts/seq_render.mjs jpgseq <Comp> <outDir> [a-b] --work … [--concurrency 3]
//   node scripts/seq_render.mjs pngseq <Comp> <outDir> [a-b] --work … [--concurrency 3]      (cho ProRes 4444 / comp trong suốt)
// public = <work>/pub · bundle = <work>/bundle. Tên khung ra: element-<số khung>.jpeg|png (số chữ số = độ dài của số khung cuối).
// RAM: render nền dễ bị ngắt khi máy thiếu RAM (AE mở song song) → chạy foreground, concurrency 2–3; render lại đúng đoạn thiếu bằng a-b.
import {bundle} from '@remotion/bundler';
import {openBrowser, renderFrames, renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(ROOT);
const argv = process.argv.slice(2);
const opts = {};
const pos = [];
for (let i = 0; i < argv.length; i++) {
	if (argv[i].startsWith('--')) {
		const k = argv[i].slice(2);
		const v = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : 'true';
		opts[k] = v;
	} else pos.push(argv[i]);
}
const [cmd] = pos;
if (!opts.work) { console.error('thiếu --work <thư mục làm việc của dự án>'); process.exit(2); }
const PUB = path.join(opts.work, 'pub');
const OUT = path.join(opts.work, 'bundle');
const chromiumOptions = {gl: 'angle'};
const parseFrames = (s) => {
	const out = [];
	for (const part of s.split(',').map((x) => x.trim()).filter(Boolean)) {
		const m = part.match(/^(\d+)-(\d+)(?::(\d+))?$/);
		if (m) for (let f = +m[1]; f <= +m[2]; f += +(m[3] ?? 1)) out.push(f);
		else out.push(+part);
	}
	return [...new Set(out)].sort((a, b) => a - b);
};
const t0 = Date.now();
if (cmd === 'bundle') {
	if (!opts.entry) { console.error('thiếu --entry src/lab/<du-an>/entry.tsx'); process.exit(2); }
	fs.rmSync(OUT, {recursive: true, force: true});
	await bundle({entryPoint: path.resolve(opts.entry), publicDir: PUB, outDir: OUT, onProgress: () => undefined});
	console.log(`• bundle → ${OUT} (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
	process.exit(0);
}
const serveUrl = OUT;
const browser = await openBrowser('chrome', {chromiumOptions});
const composition = await selectComposition({serveUrl, id: pos[1], inputProps: {}, puppeteerInstance: browser, chromiumOptions});
const log = opts.log === 'true' ? (l) => console.log('[browser]', l.type, l.text) : undefined;
if (cmd === 'stills') {
	const frames = parseFrames(pos[2]);
	const dir = path.resolve(pos[3]);
	fs.mkdirSync(dir, {recursive: true});
	for (const f of frames) {
		await renderStill({composition, serveUrl, output: path.join(dir, `f${String(f).padStart(4, '0')}.jpg`), frame: f, imageFormat: 'jpeg', jpegQuality: 92, scale: Number(opts.scale ?? 1), puppeteerInstance: browser, chromiumOptions, overwrite: true, timeoutInMilliseconds: Number(opts.timeout ?? 60000), onBrowserLog: log});
	}
	console.log(`✓ ${frames.length} still → ${dir} (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
} else if (cmd === 'jpgseq' || cmd === 'pngseq') {
	const png = cmd === 'pngseq';
	const dir = path.resolve(pos[2]);
	fs.mkdirSync(dir, {recursive: true});
	const [a, b] = (pos[3] ?? '0-' + (composition.durationInFrames - 1)).split('-').map(Number);
	await renderFrames({composition, serveUrl, inputProps: {}, outputDir: dir, imageFormat: png ? 'png' : 'jpeg', jpegQuality: 94, frameRange: [a, b], concurrency: Number(opts.concurrency ?? 3), puppeteerInstance: browser, chromiumOptions, onStart: () => undefined, onFrameUpdate: (n) => { if (n % 100 === 0) console.log('  ' + n + ' frame'); }, timeoutInMilliseconds: Number(opts.timeout ?? 120000)});
	console.log(`✓ ${png ? 'PNG' : 'JPEG'} ${a}-${b} → ${dir} (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
} else {
	console.error('lệnh: bundle | stills | jpgseq | pngseq');
}
await browser.close({silent: true}).catch(() => undefined); // "No target with given id" cuối lượt: vô hại
process.exit(0);
