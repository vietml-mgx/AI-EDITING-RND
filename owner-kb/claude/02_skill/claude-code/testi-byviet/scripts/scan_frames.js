// READ-ONLY: grab frames from a list of clips (one path per line in <list>) at given fractions → <out>/<NNN>_<k>.jpg
//   node scan_frames.js <list.txt> <outDir> [fractions e.g. 0.3,0.7] [height]
const fs = require('fs'), path = require('path'), cp = require('child_process');
const [LIST, OUT, FR = '0.5', HT = '540'] = process.argv.slice(2);
const env = Object.assign({}, process.env, { Path: [process.env.Path, cp.execSync('powershell -NoProfile -Command "[Environment]::GetEnvironmentVariable(\'Path\',\'Machine\') + \';\' + [Environment]::GetEnvironmentVariable(\'Path\',\'User\')"').toString().trim()].join(';') });
fs.mkdirSync(OUT, { recursive: true });
const files = fs.readFileSync(LIST, 'utf8').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
const fr = FR.split(',').map(Number), idx = [];
files.forEach((f, i) => {
  let dur = 0; try { dur = +cp.execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], { env }).toString().trim(); } catch { }
  fr.forEach((q, k) => {
    const o = `${OUT}/${String(i + 1).padStart(3, '0')}_${k}.jpg`;
    try { cp.execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(Math.max(0, dur * q)), '-i', f, '-frames:v', '1', '-vf', `scale=-2:${HT}`, o], { env }); } catch { }
  });
  idx.push(`${String(i + 1).padStart(3, '0')}  ${path.basename(f)}  ${dur.toFixed(1)}s`);
});
fs.writeFileSync(`${OUT}/index.txt`, idx.join('\n')); console.log(idx.length + ' clips');
