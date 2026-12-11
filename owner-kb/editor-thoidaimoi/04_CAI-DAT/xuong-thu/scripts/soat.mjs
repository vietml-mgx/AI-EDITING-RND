#!/usr/bin/env node
// SOÁT NHANH: bundle 1 lần, render nhiều frame (1 trình duyệt), ghép thành tờ ảnh có nhãn frame.
//
//   node scripts/soat.mjs <entry> <CompId[,CompId2]> <frames> <outDir> [--scale 0.5] [--cols 6] [--props '{"a":1}']
//
//   <entry>   file đăng ký composition (vd src/index.ts hoặc src/lab/khoa/entry-s05.tsx)
//   <frames>  danh sách "0,10,20" hoặc dải "0-140:10" (từ-đến:bước), trộn được: "0,5,10-70:12"
//   <outDir>  thư mục ra (tạo nếu chưa có). Mỗi composition 1 thư mục con: <outDir>/<CompId>/f0000.jpg + _sheet.jpg
//
// Ví dụ: node scripts/soat.mjs src/lab/khoa/entry-s05.tsx S05,S05L 0-146:14 qa/khoa/s05 --scale 0.5
import {bundle} from '@remotion/bundler';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import {spawnSync} from 'node:child_process';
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
		opts[argv[i].slice(2)] = argv[i + 1];
		i++;
	} else pos.push(argv[i]);
}
const [entry, compArg, framesArg, outDir] = pos;
if (!entry || !compArg || !framesArg || !outDir) {
	console.error('Cách dùng: node scripts/soat.mjs <entry> <CompId[,CompId2]> <frames> <outDir> [--scale 0.5] [--cols 6]');
	process.exit(1);
}
const scale = Number(opts.scale ?? 0.5);
const inputProps = opts.props ? JSON.parse(opts.props) : {};

const parseFrames = (s) => {
	const out = [];
	for (const part of s.split(',').map((x) => x.trim()).filter(Boolean)) {
		const m = part.match(/^(\d+)-(\d+)(?::(\d+))?$/);
		if (m) {
			const a = +m[1];
			const b = +m[2];
			const st = +(m[3] ?? 1);
			for (let f = a; f <= b; f += st) out.push(f);
		} else out.push(+part);
	}
	return [...new Set(out)].sort((a, b) => a - b);
};
const frames = parseFrames(framesArg);

const t0 = Date.now();
console.log(`• bundle ${entry} …`);
const serveUrl = await bundle({entryPoint: path.resolve(entry), onProgress: () => undefined});
console.log(`• bundle xong ${((Date.now() - t0) / 1000).toFixed(1)} s`);
const chromiumOptions = {gl: 'angle'};
const browser = await openBrowser('chrome', {chromiumOptions});

let failed = false;
for (const id of compArg.split(',').map((x) => x.trim()).filter(Boolean)) {
	try {
		const composition = await selectComposition({serveUrl, id, inputProps, puppeteerInstance: browser, chromiumOptions});
		const dir = path.join(outDir, id);
		fs.mkdirSync(dir, {recursive: true});
		const list = [];
		for (const f of frames) {
			if (f >= composition.durationInFrames) continue;
			const out = path.resolve(dir, `f${String(f).padStart(4, '0')}.jpg`);
			await renderStill({composition, serveUrl, output: out, frame: f, imageFormat: 'jpeg', jpegQuality: 88, scale, inputProps, puppeteerInstance: browser, chromiumOptions, overwrite: true});
			list.push([f, out]);
		}
		// tờ ảnh: mỗi ô cao tối đa 640 px
		const w = Math.round(composition.width * scale);
		const h = Math.round(composition.height * scale);
		const land = w > h;
		const cols = Number(opts.cols ?? (land ? 4 : 6));
		const th = land ? 270 : 480;
		const tw = Math.round((th * w) / h / 2) * 2;
		const rows = Math.ceil(list.length / cols);
		const txt = path.resolve(dir, '_list.txt');
		fs.writeFileSync(txt, list.map(([, p]) => `file '${p.replace(/\\/g, '/')}'\nduration 1`).join('\n'));
		const labels = path.resolve(dir, '_frames.txt');
		fs.writeFileSync(labels, list.map(([f]) => f).join(' '));
		const sheet = path.resolve(dir, '_sheet.jpg');
		const vf = `scale=${tw}:${th},tile=${cols}x${rows}`;
		const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', txt, '-vf', vf, '-frames:v', '1', '-q:v', '3', sheet], {stdio: 'inherit'});
		console.log(`✓ ${id} ${composition.width}×${composition.height}: ${list.length} frame → ${sheet}${r.status === 0 ? '' : ' (ffmpeg lỗi, xem từng file f*.jpg)'}`);
		console.log(`  thứ tự ô (trái→phải, trên→dưới): ${list.map(([f]) => f).join(' ')}`);
	} catch (e) {
		failed = true;
		console.error(`✗ ${id}: ${e && e.message ? e.message : e}`);
	}
}
await browser.close({silent: true});
console.log(`• tổng ${((Date.now() - t0) / 1000).toFixed(1)} s`);
process.exit(failed ? 1 : 0);
