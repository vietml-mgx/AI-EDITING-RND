#!/usr/bin/env node
// Render các cảnh TEST (mục 1c skill viet-moi-lung: mỗi kỹ thuật mới 1 đoạn test 5–10 s). Giống hh_render.mjs nhưng chọn lab:
//   node scripts/lab_render.mjs <lab> bundle                      (entry src/lab/<lab>/entry.tsx, public = scratchpad/<lab>/pub)
//   node scripts/lab_render.mjs <lab> stills <Comp> <frames "0,10,20-40:5"> <outDir> [--scale 0.5]
//   node scripts/lab_render.mjs <lab> video <Comp> <out.mp4> [--crf 14] [--png] [--muted] [--concurrency 4]
import {bundle} from '@remotion/bundler';
import {openBrowser, renderFrames, renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(ROOT);
const SCR = 'C:/Users/ceomg/AppData/Local/Temp/claude/345157b07edba9f2/d2ddeb26-1fdd-4f2e-bd8e-184ef08b96ba/scratchpad';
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
const [lab, cmd] = pos;
const PUB = path.join(SCR, lab, 'pub');
const OUT = path.join(SCR, lab, 'bundle');
const ENTRY = path.resolve(`src/lab/${lab}/entry.tsx`);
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
const composition = await selectComposition({serveUrl, id: pos[2], inputProps: {}, puppeteerInstance: browser, chromiumOptions});
if (cmd === 'stills') {
	const frames = parseFrames(pos[3]);
	const dir = path.resolve(pos[4]);
	fs.mkdirSync(dir, {recursive: true});
	for (const f of frames) {
		await renderStill({composition, serveUrl, output: path.join(dir, `f${String(f).padStart(4, '0')}.jpg`), frame: f, imageFormat: 'jpeg', jpegQuality: 90, scale: Number(opts.scale ?? 0.5), puppeteerInstance: browser, chromiumOptions, overwrite: true, timeoutInMilliseconds: Number(opts.timeout ?? 30000), onBrowserLog: opts.log === 'true' ? (l) => console.log('[browser]', l.type, l.text) : undefined});
	}
	console.log(`✓ ${frames.length} still → ${dir} (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
} else if (cmd === 'pngseq') {
	// node scripts/lab_render.mjs <lab> pngseq <Comp> <outDir> <a-b>[,<c-d>…] [--concurrency 4] — PNG nền trong suốt, tên f<frame 5 số>.png
	const dir = path.resolve(pos[3]);
	fs.mkdirSync(dir, {recursive: true});
	for (const r of pos[4].split(',')) {
		const [a, b] = r.split('-').map(Number);
		const tmp = path.join(dir, `_r${a}`);
		fs.rmSync(tmp, {recursive: true, force: true});
		await renderFrames({composition, serveUrl, inputProps: {}, outputDir: tmp, imageFormat: 'png', frameRange: [a, b], concurrency: Number(opts.concurrency ?? 4), puppeteerInstance: browser, chromiumOptions, onStart: () => undefined, onFrameUpdate: () => undefined, timeoutInMilliseconds: Number(opts.timeout ?? 60000)});
		for (const f of fs.readdirSync(tmp)) {
			const m = f.match(/(\d+)\.png$/);
			if (m) fs.renameSync(path.join(tmp, f), path.join(dir, `f${String(+m[1]).padStart(5, '0')}.png`));
		}
		fs.rmSync(tmp, {recursive: true, force: true});
		console.log(`  ${a}-${b} xong (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
	}
	console.log(`✓ PNG → ${dir}`);
} else if (cmd === 'video') {
	const out = path.resolve(pos[3]);
	let last = -1;
	await renderMedia({
		composition, serveUrl, codec: 'h264', outputLocation: out, puppeteerInstance: browser, chromiumOptions,
		concurrency: Number(opts.concurrency ?? 4), imageFormat: opts.png === 'true' ? 'png' : 'jpeg', jpegQuality: 95,
		crf: Number(opts.crf ?? 14), pixelFormat: 'yuv420p', muted: opts.muted === 'true', overwrite: true,
		onProgress: ({progress}) => {
			const p = Math.floor(progress * 10);
			if (p !== last) { last = p; console.log(`  ${p * 10}%`); }
		},
	});
	console.log(`✓ ${out} (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
}
await browser.close({silent: true});
process.exit(0);
