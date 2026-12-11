#!/usr/bin/env node
// Render dự án AIMM "HỎI THĂM HỌC VIÊN" (lab src/lab/hoitham). Public + bundle ở C:\Users\ceomg\viet-work\hoitham (không đụng lab khác).
//   node scripts/hoitham_render.mjs bundle
//   node scripts/hoitham_render.mjs stills <Comp> <frames "0,10,20-40:5"> <outDir> [--scale 1] [--log]
//   node scripts/hoitham_render.mjs pngseq <Comp> <outDir> <a-b>[,<c-d>…] [--concurrency 4]
//   node scripts/hoitham_render.mjs video <Comp> <out.mp4> [--crf 16] [--muted]
//   node scripts/hoitham_render.mjs prores <Comp> <out.mov>           (ProRes 4444 có alpha nếu comp trong suốt)
import {bundle} from '@remotion/bundler';
import {openBrowser, renderFrames, renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(ROOT);
const WORK = 'C:/Users/ceomg/viet-work/hoitham';
const PUB = path.join(WORK, 'pub');
const OUT = path.join(WORK, 'bundle');
const ENTRY = path.resolve('src/lab/hoitham/entry.tsx');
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
	fs.rmSync(OUT, {recursive: true, force: true});
	await bundle({entryPoint: ENTRY, publicDir: PUB, outDir: OUT, onProgress: () => undefined});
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
} else if (cmd === 'jpgseq') {
	// chuỗi JPEG (không cần compositor của Remotion — Smart App Control chặn remotion.exe); ghép bằng ffmpeg hệ thống
	const dir = path.resolve(pos[2]);
	fs.mkdirSync(dir, {recursive: true});
	const [a, b] = (pos[3] ?? '0-' + (composition.durationInFrames - 1)).split('-').map(Number);
	await renderFrames({composition, serveUrl, inputProps: {}, outputDir: dir, imageFormat: 'jpeg', jpegQuality: 94, frameRange: [a, b], concurrency: Number(opts.concurrency ?? 4), puppeteerInstance: browser, chromiumOptions, onStart: () => undefined, onFrameUpdate: (n) => { if (n % 100 === 0) console.log('  ' + n + ' frame'); }, timeoutInMilliseconds: Number(opts.timeout ?? 120000)});
	console.log(`✓ JPEG ${a}-${b} → ${dir} (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
} else if (cmd === 'pngseq') {
	const dir = path.resolve(pos[2]);
	fs.mkdirSync(dir, {recursive: true});
	for (const r of pos[3].split(',')) {
		const [a, b] = r.split('-').map(Number);
		const tmp = path.join(dir, `_r${a}`);
		fs.rmSync(tmp, {recursive: true, force: true});
		await renderFrames({composition, serveUrl, inputProps: {}, outputDir: tmp, imageFormat: 'png', frameRange: [a, b], concurrency: Number(opts.concurrency ?? 4), puppeteerInstance: browser, chromiumOptions, onStart: () => undefined, onFrameUpdate: () => undefined, timeoutInMilliseconds: Number(opts.timeout ?? 90000)});
		for (const f of fs.readdirSync(tmp)) {
			const m = f.match(/(\d+)\.png$/);
			if (m) fs.renameSync(path.join(tmp, f), path.join(dir, `f${String(+m[1]).padStart(5, '0')}.png`));
		}
		fs.rmSync(tmp, {recursive: true, force: true});
		console.log(`  ${a}-${b} xong (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
	}
	console.log(`✓ PNG → ${dir}`);
} else if (cmd === 'video' || cmd === 'prores') {
	const out = path.resolve(pos[2]);
	let last = -1;
	const pr = cmd === 'prores';
	await renderMedia({
		composition, serveUrl, codec: pr ? 'prores' : 'h264', proResProfile: pr ? '4444' : undefined, outputLocation: out, puppeteerInstance: browser, chromiumOptions,
		concurrency: Number(opts.concurrency ?? 4), imageFormat: pr ? 'png' : (opts.png === 'true' ? 'png' : 'jpeg'), jpegQuality: 95,
		crf: pr ? undefined : Number(opts.crf ?? 16), pixelFormat: pr ? 'yuva444p10le' : 'yuv420p', muted: opts.muted === 'true', overwrite: true,
		timeoutInMilliseconds: Number(opts.timeout ?? 90000), onBrowserLog: log,
		onProgress: ({progress}) => {
			const p = Math.floor(progress * 10);
			if (p !== last) { last = p; console.log(`  ${p * 10}%`); }
		},
	});
	console.log(`✓ ${out} (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
}
await browser.close({silent: true});
process.exit(0);
