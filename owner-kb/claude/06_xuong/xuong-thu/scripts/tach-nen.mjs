// Tách nền ảnh chân dung bằng BiRefNet (MIT) chạy máy qua transformers.js. Không gửi ảnh ra ngoài.
// node scripts/tach-nen.mjs <in.jpg> <out.png>
import fs from 'node:fs';
import path from 'node:path';
import {AutoModel, AutoProcessor, RawImage, env} from '@huggingface/transformers';
import sharp from 'sharp';

env.cacheDir = path.resolve('.tools/hf-cache');
const [, , input, output] = process.argv;
const MODEL = 'onnx-community/BiRefNet-ONNX';

const model = await AutoModel.from_pretrained(MODEL, {dtype: 'fp16'});
const processor = await AutoProcessor.from_pretrained(MODEL);
const image = await RawImage.read(input);
const {pixel_values} = await processor(image);
const outputs = await model({input_image: pixel_values});
const key = Object.keys(outputs)[0];
const logits = outputs[key];
const maskData = (await RawImage.fromTensor(logits[0].sigmoid().mul(255).to('uint8')).resize(image.width, image.height)).data;

const rgb = await sharp(input).removeAlpha().raw().toBuffer();
const rgba = Buffer.alloc(image.width * image.height * 4);
for (let i = 0; i < image.width * image.height; i++) {
	rgba[i * 4] = rgb[i * 3];
	rgba[i * 4 + 1] = rgb[i * 3 + 1];
	rgba[i * 4 + 2] = rgb[i * 3 + 2];
	rgba[i * 4 + 3] = maskData[i];
}
fs.mkdirSync(path.dirname(output), {recursive: true});
await sharp(rgba, {raw: {width: image.width, height: image.height, channels: 4}}).png().toFile(output);
console.log('ok', output, image.width, image.height);
