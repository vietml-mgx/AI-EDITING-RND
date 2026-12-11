// Tách nền NHIỀU frame bằng BiRefNet (MIT) qua transformers.js — chạy GPU bằng DirectML (fallback CPU). Không gửi ảnh ra ngoài.
// node tach-nen-gpu.mjs <thư mục frame vào> <thư mục ra> [--skip-existing] [--cpu]
// Dùng node_modules + model cache của xưởng viet-motion (không cài thêm gì).
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';

const XUONG = 'G:/Duc Viet/CLAUDE CODE/viet-motion';
const req = createRequire(XUONG + '/package.json');
const {AutoModel, AutoProcessor, RawImage, env} = await import(pathToFileURL(req.resolve('@huggingface/transformers')).href);
const sharp = (await import(pathToFileURL(req.resolve('sharp')).href)).default;

env.cacheDir = path.join(XUONG, 'viet-motion', '.tools', 'hf-cache');
const args = process.argv.slice(2);
const [inDir, outDir] = args.filter((a) => !a.startsWith('--'));
const skip = args.includes('--skip-existing');
const device = args.includes('--cpu') ? 'cpu' : 'dml';
const MODEL = 'onnx-community/BiRefNet-ONNX';

const t0 = Date.now();
const model = await AutoModel.from_pretrained(MODEL, {dtype: 'fp16', device});
const processor = await AutoProcessor.from_pretrained(MODEL);
console.log(`model (${device}) ${((Date.now() - t0) / 1000).toFixed(1)} s`);
fs.mkdirSync(outDir, {recursive: true});
const files = fs.readdirSync(inDir).filter((f) => /\.(png|jpe?g)$/i.test(f)).sort();
let n = 0;
for (const f of files) {
	const out = path.join(outDir, f.replace(/\.(jpe?g)$/i, '.png'));
	if (skip && fs.existsSync(out)) continue;
	const t1 = Date.now();
	const image = await RawImage.read(path.join(inDir, f));
	const {pixel_values} = await processor(image);
	const outputs = await model({input_image: pixel_values});
	const logits = outputs[Object.keys(outputs)[0]];
	const mask = await RawImage.fromTensor(logits[0].sigmoid().mul(255).to('uint8')).resize(image.width, image.height);
	await sharp(Buffer.from(mask.data), {raw: {width: image.width, height: image.height, channels: 1}}).png().toFile(out);
	n++;
	console.log(`${f} ${((Date.now() - t1) / 1000).toFixed(2)} s (${n}/${files.length})`);
}
console.log(`xong ${n} frame trong ${((Date.now() - t0) / 1000).toFixed(1)} s`);
