// Still PNG có alpha (seq_render.mjs `stills` chỉ xuất JPEG).
//   node scripts/still_png.mjs <Comp> <frame> <out.png> --work <dir>
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
const a = process.argv.slice(2);
const wi = a.indexOf('--work'); const work = a[wi + 1];
const [id, frame, out] = a;
const serveUrl = path.join(work, 'bundle');
const chromiumOptions = {gl: 'angle'};
const browser = await openBrowser('chrome', {chromiumOptions});
const composition = await selectComposition({serveUrl, id, inputProps: {}, puppeteerInstance: browser, chromiumOptions});
await renderStill({composition, serveUrl, output: path.resolve(out), frame: Number(frame), imageFormat: 'png', puppeteerInstance: browser, chromiumOptions, overwrite: true});
console.log('✓', out);
await browser.close({silent: true}).catch(() => undefined);
process.exit(0);
