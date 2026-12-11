// node render.cjs <url> <start> <end> <out.mp4|out.jpg>  (cần PLAYWRIGHT_MODULE, CHROME_PATH)
const {chromium} = require(process.env.PLAYWRIGHT_MODULE);
const {spawn} = require('child_process');
(async () => {
  const [url, start, end, out] = [process.argv[2], Number(process.argv[3]), Number(process.argv[4]), process.argv[5]];
  const W = Number(process.env.W || 1080), H = Number(process.env.H || 1920), FPS = process.env.FPS || '30';
  const browser = await chromium.launch({executablePath: process.env.CHROME_PATH});
  const page = await browser.newPage({viewport: {width: W, height: H}});
  page.on('pageerror', e => console.error('[page error]', e.message));
  await page.goto(url);
  await page.waitForFunction(() => window.__pending && window.__pending() === 0 && document.fonts.status === 'loaded', null, {timeout: 30000});
  const err = await page.evaluate(() => window.__error);
  if (err) throw new Error(err);
  await page.waitForTimeout(300);
  if (out.endsWith('.jpg')) {
    for (const f of String(process.argv[3]).split(',')) {
      await page.evaluate(fr => window.__setFrame(fr), Number(f));
      await page.evaluate(() => Promise.all([...document.images].map(i => (i.complete && i.naturalWidth) ? null : new Promise(r => { i.onload = i.onerror = r; }))));
      await page.screenshot({path: out.replace('.jpg', `_${f}.jpg`), type: 'jpeg', quality: 85});
    }
  } else {
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', FPS, '-i', '-',
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', out], {stdio: ['pipe', 'inherit', 'inherit']});
    const t0 = Date.now();
    for (let f = start; f < end; f++) {
      await page.evaluate(fr => window.__setFrame(fr), f);
      await page.evaluate(() => Promise.all([...document.images].map(i => (i.complete && i.naturalWidth) ? null : new Promise(r => { i.onload = i.onerror = r; }))));
      ff.stdin.write(await page.screenshot({type: 'jpeg', quality: 93}));
      if ((f - start) % 60 === 0) console.log(`frame ${f}/${end} (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
    }
    ff.stdin.end();
    await new Promise(r => ff.on('close', r));
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
