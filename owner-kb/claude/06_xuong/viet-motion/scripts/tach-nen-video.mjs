// Tách nền NHIỀU frame (thư mục ảnh) bằng BiRefNet (MIT) chạy máy qua transformers.js. Không gửi ảnh ra ngoài.
// node scripts/tach-nen-video.mjs <thư mục frame vào (*.png|*.jpg)> <thư mục ra> [--skip-existing]
// Ra: <tên>.png = ảnh xám 8-bit (alpha mask, cùng kích thước frame). Model nạp 1 lần.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {AutoModel, AutoProcessor, RawImage, env} from '@huggingface/transformers';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
env.cacheDir = path.join(ROOT, '.tools', 'hf-cache');
const [, , inDir, outDir, flag] = process.argv;
const skip = flag === '--skip-existing';
const MODEL = 'onnx-community/BiRefNet-ONNX';

const t0 = Date.now();
const model = await AutoModel.from_pretrained(MODEL, {dtype: 'fp16'});
const processor = await AutoProcessor.from_pretrained(MODEL);
console.log(`model ${((Date.now() - t0) / 1000).toFixed(1)} s`);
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
