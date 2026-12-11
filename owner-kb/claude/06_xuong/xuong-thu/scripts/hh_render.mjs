#!/usr/bin/env node
// HYBRID HOOK: bundle 1 LẦN vào thư mục cố định trên ổ C (public riêng trên C — ổ G đang lỗi ghi), rồi render nhiều lần.
//   node scripts/hh_render.mjs bundle
//   node scripts/hh_render.mjs stills <frames "0,10,20-40:5"> <outDir> [--scale 0.5] [--props file.json]
//   node scripts/hh_render.mjs video <out.mp4|.mov> [--props file.json] [--codec h264|prores] [--prores hq|4444] [--alpha] [--frames 0-192]
import {bundle} from '@remotion/bundler';
import {openBrowser, renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(ROOT);
const SCR = 'C:/Users/ceomg/AppData/Local/Temp/claude/345157b07edba9f2/d2ddeb26-1fdd-4f2e-bd8e-184ef08b96ba/scratchpad';
const PUB = path.join(SCR, 'hh_pub');
const OUT = path.join(SCR, 'hh_bundle');
const ENTRY = path.resolve('src/lab/hybrid/entry.tsx');
const ID = 'HybridHook';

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
const cmd = pos[0];
const inputProps = opts.props ? JSON.parse(fs.readFileSync(opts.props, 'utf8')) : {};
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
if (!fs.existsSync(path.join(OUT, 'index.html'))) {
	console.error('Chưa có bundle: chạy "node scripts/hh_render.mjs bundle" trước');
	process.exit(1);
}
const serveUrl = OUT;
const browser = await openBrowser('chrome', {chromiumOptions});
const composition = await selectComposition({serveUrl, id: ID, inputProps, puppeteerInstance: browser, chromiumOptions});
if (cmd === 'stills') {
	const frames = parseFrames(pos[1]);
	const dir = path.resolve(pos[2]);
	fs.mkdirSync(dir, {recursive: true});
	const scale = Number(opts.scale ?? 0.5);
	for (const f of frames) {
		const out = path.join(dir, `f${String(f).padStart(4, '0')}.jpg`);
		await renderStill({composition, serveUrl, output: out, frame: f, imageFormat: 'jpeg', jpegQuality: 90, scale, inputProps, puppeteerInstance: browser, chromiumOptions, overwrite: true});
	}
	console.log(`✓ ${frames.length} still → ${dir} (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
} else if (cmd === 'pngseq') {
	// node scripts/hh_render.mjs pngseq <frames> <outDir> --props p.json  → <outDir>/h####.png (RGBA, full res)
	const frames = parseFrames(pos[1]);
	const dir = path.resolve(pos[2]);
	fs.mkdirSync(dir, {recursive: true});
	for (const f of frames) {
		const out = path.join(dir, `h${String(f).padStart(4, '0')}.png`);
		await renderStill({composition, serveUrl, output: out, frame: f, imageFormat: 'png', scale: 1, inputProps, puppeteerInstance: browser, chromiumOptions, overwrite: true});
	}
	console.log(`✓ ${frames.length} png → ${dir} (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
} else if (cmd === 'video') {
	const out = path.resolve(pos[1]);
	const codec = opts.codec ?? 'h264';
	const alpha = opts.alpha === 'true';
	const fr = opts.frames ? opts.frames.split('-').map(Number) : null;
	let last = -1;
	await renderMedia({
		composition,
		serveUrl,
		codec,
		outputLocation: out,
		inputProps,
		puppeteerInstance: browser,
		chromiumOptions,
		concurrency: Number(opts.concurrency ?? 4),
		frameRange: fr ? [fr[0], fr[1]] : null,
		imageFormat: alpha || opts.png === 'true' ? 'png' : 'jpeg', // --png: frame không nén (bản chất lượng cao)
		jpegQuality: 95,
		audioBitrate: opts.abr ?? undefined,
		pixelFormat: alpha ? 'yuva444p10le' : codec === 'prores' ? 'yuv422p10le' : 'yuv420p',
		proResProfile: codec === 'prores' ? (alpha ? '4444' : (opts.prores ?? 'hq')) : undefined,
		crf: codec === 'h264' ? Number(opts.crf ?? 14) : undefined,
		muted: opts.muted === 'true',
		overwrite: true,
		onProgress: ({progress}) => {
			const p = Math.floor(progress * 10);
			if (p !== last) {
				last = p;
				console.log(`  ${p * 10}%`);
			}
		},
	});
	console.log(`✓ ${out} (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
} else {
	console.error('lệnh: bundle | stills | video');
}
await browser.close({silent: true});
process.exit(0);
