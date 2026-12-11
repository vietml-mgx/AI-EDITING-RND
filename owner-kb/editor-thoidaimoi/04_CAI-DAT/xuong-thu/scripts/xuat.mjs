#!/usr/bin/env node
// Lệnh xuất của viet-motion. Chạy được trên Windows, Mac, Linux. Không sửa gì trong CapCut.
//
//   npm run test-alpha                              → 5 file thử alpha trong xuat/AlphaTest/
//   npm run xuat -- anh   <Canh> <f1,f2,...>        → ảnh soát từng frame vào qa/<Canh>/
//   npm run xuat -- alpha <Canh>                    → xuat/<ten>.mov  ProRes 4444 nền trong suốt (đè lên A-roll)
//   npm run xuat -- mp4   <Canh>                    → xuat/<ten>.mp4  H.264 (cảnh full khung, không cần trong suốt)
//   npm run xuat -- png   <Canh> <frame>            → xuat/<ten>_f<frame>.png  ảnh trong suốt (animate tiếp trong CapCut)
//   npm run xuat -- ghep  <frame-that.png> <mg.png> → qa/ghep_<mg>.png  ghép MG lên frame A-roll + vạch safe zone
//
// Tuỳ chọn: --props <file.json | 'json'>   --ten <tên file>   --nen den|xanh|#rrggbb
// Bản nền đen/xanh dùng khi CapCut không đọc được alpha (xem HUONG-DAN.md).

import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(ROOT);
const CFG = JSON.parse(fs.readFileSync('viet.config.json', 'utf8'));
const ENTRY = 'src/index.ts';
const WIN = process.platform === 'win32';

const say = (s) => console.log(s);
const die = (s) => {
	console.error(`\n✗ ${s}`);
	process.exit(1);
};

// Windows chạy qua cmd.exe (npx là file .cmd), nên tham số có dấu cách/ký tự lạ phải bọc ngoặc kép.
const q = (a) => (WIN && !/^[\w./:\\=@-]+$/.test(a) ? `"${a}"` : a);
function run(cmd, args, {quiet = false} = {}) {
	const r = spawnSync(cmd, WIN ? args.map(q) : args, {stdio: quiet ? 'ignore' : 'inherit', shell: WIN});
	return r.status === 0;
}
function remotion(args) {
	if (!run('npx', ['remotion', ...args])) die(`Remotion báo lỗi khi chạy: remotion ${args.join(' ')}`);
}

/* ── tham số ─────────────────────────────────────────────────────────── */

const argv = process.argv.slice(2);
const opts = {};
const pos = [];
for (let i = 0; i < argv.length; i++) {
	if (argv[i].startsWith('--')) {
		opts[argv[i].slice(2)] = argv[i + 1];
		i++;
	} else pos.push(argv[i]);
}
const [cmd, comp, extra] = pos;

// props luôn ghi ra file tạm (tránh lỗi dấu ngoặc kép trên Windows)
let propsN = 0;
function propsFile(over = {}) {
	let props = {};
	if (opts.props) {
		props = fs.existsSync(opts.props) ? JSON.parse(fs.readFileSync(opts.props, 'utf8')) : JSON.parse(opts.props);
	}
	if (opts.nen) props.nen = opts.nen;
	Object.assign(props, over);
	fs.mkdirSync('.tmp', {recursive: true});
	const f = path.join('.tmp', `props-${process.pid}-${propsN++}.json`);
	fs.writeFileSync(f, JSON.stringify(props));
	return f.split(path.sep).join('/');
}
const ten = () => (opts.ten || comp).replace(/[^\w.-]+/g, '_');

/* ── ffmpeg: máy có sẵn, nếu không thì bản đi kèm Remotion ──────────────── */

function ffmpeg() {
	if (run('ffmpeg', ['-version'], {quiet: true})) return ['ffmpeg', []];
	if (run('npx', ['remotion', 'ffmpeg', '-version'], {quiet: true})) return ['npx', ['remotion', 'ffmpeg']];
	return null;
}

// Remotion ghi alpha "straight". Có bản CapCut (Mac) hiểu alpha là "premultiplied" và vẽ quầng màu
// quanh glow. Đổi sang premultiplied bằng ffmpeg. Máy Việt cần cái nào: chạy test-alpha rồi xem.
function premultiply(src, dst) {
	const ff = ffmpeg();
	if (!ff) {
		say('⚠ Không tìm thấy ffmpeg: bỏ qua bước premultiply. Cài ffmpeg (winget install Gyan.FFmpeg) rồi chạy lại.');
		return false;
	}
	const [bin, pre] = ff;
	const ok = run(bin, [...pre, '-y', '-loglevel', 'error', '-i', src, '-vf', 'premultiply=inplace=1',
		'-c:v', 'prores_ks', '-profile:v', '4444', '-pix_fmt', 'yuva444p10le', '-vendor', 'apl0', '-an', dst]);
	if (!ok) say('⚠ ffmpeg không premultiply được file này.');
	return ok;
}

const ALPHA = ['--codec=prores', '--prores-profile=4444', '--pixel-format=yuva444p10le', '--image-format=png'];
const MP4 = ['--codec=h264', '--crf=16', '--image-format=jpeg', '--jpeg-quality=95'];

function renderAlpha(out, props, {pm} = {}) {
	remotion(['render', ENTRY, comp, out, ...ALPHA, `--props=${props}`]);
	if (pm) {
		const tmp = out.replace(/\.mov$/, '.pm-tmp.mov');
		if (premultiply(out, tmp)) fs.renameSync(tmp, out);
	}
}

/* ── lệnh ────────────────────────────────────────────────────────────── */

fs.mkdirSync('xuat', {recursive: true});
fs.mkdirSync('qa', {recursive: true});

switch (cmd) {
	case 'test': {
		const d = 'xuat/AlphaTest';
		fs.mkdirSync(d, {recursive: true});
		const compSave = 'AlphaTest';
		const r = (args) => remotion(args);
		say('\n1/5 · thang.mov (alpha straight)');
		r(['render', ENTRY, compSave, `${d}/thang.mov`, ...ALPHA, `--props=${propsFile()}`]);
		say('\n2/5 · premult.mov (alpha premultiplied)');
		if (!premultiply(`${d}/thang.mov`, `${d}/premult.mov`)) say('   → bỏ qua premult.mov');
		say('\n3/5 · nen-den.mp4 (dự phòng: Blend Screen)');
		r(['render', ENTRY, compSave, `${d}/nen-den.mp4`, ...MP4, `--props=${propsFile({nen: 'den'})}`]);
		say('\n4/5 · nen-xanh.mp4 (dự phòng: Chroma key)');
		r(['render', ENTRY, compSave, `${d}/nen-xanh.mp4`, ...MP4, `--props=${propsFile({nen: 'xanh'})}`]);
		say('\n5/5 · khung.png (ảnh trong suốt)');
		r(['still', ENTRY, compSave, `${d}/khung.png`, '--frame=30', '--image-format=png', `--props=${propsFile()}`]);
		say(`\n✓ Xong. Mở thư mục ${d} và làm bước "Test alpha trong CapCut" trong HUONG-DAN.md.`);
		break;
	}
	case 'anh': {
		if (!comp || !extra) die('Cách dùng: npm run xuat -- anh <Canh> 0,5,30');
		const d = `qa/${comp}`;
		fs.mkdirSync(d, {recursive: true});
		const props = propsFile();
		for (const f of extra.split(',').map((s) => s.trim()).filter(Boolean)) {
			const out = `${d}/${ten()}-${String(f).padStart(4, '0')}.png`;
			remotion(['still', ENTRY, comp, out, `--frame=${f}`, '--image-format=png', `--props=${props}`]);
			say(out);
		}
		break;
	}
	case 'alpha': {
		if (!comp) die('Cách dùng: npm run xuat -- alpha <Canh>');
		if (CFG.premultiply === null) {
			say('⚠ Chưa chốt premultiply trong viet.config.json (chạy npm run test-alpha và test trong CapCut trước). Tạm xuất bản straight.');
		}
		const out = `xuat/${ten()}.mov`;
		renderAlpha(out, propsFile(), {pm: CFG.premultiply === true});
		say(`\n✓ ${out}  ·  ProRes 4444 nền trong suốt${CFG.premultiply === true ? ' (premultiplied)' : ''}`);
		break;
	}
	case 'mp4': {
		if (!comp) die('Cách dùng: npm run xuat -- mp4 <Canh>');
		const out = `xuat/${ten()}.mp4`;
		remotion(['render', ENTRY, comp, out, ...MP4, `--props=${propsFile()}`]);
		say(`\n✓ ${out}  ·  H.264, không có nền trong suốt`);
		break;
	}
	case 'png': {
		if (!comp) die('Cách dùng: npm run xuat -- png <Canh> <frame>');
		const f = extra ?? '0';
		const out = `xuat/${ten()}_f${f}.png`;
		remotion(['still', ENTRY, comp, out, `--frame=${f}`, '--image-format=png', `--props=${propsFile()}`]);
		say(`\n✓ ${out}  ·  PNG nền trong suốt`);
		break;
	}
	case 'ghep': {
		const [, bg, mg] = pos;
		if (!bg || !mg) die('Cách dùng: npm run xuat -- ghep <frame-A-roll.png> <mg.png>');
		const ff = ffmpeg();
		if (!ff) die('Cần ffmpeg để ghép ảnh (winget install Gyan.FFmpeg).');
		const [bin, pre] = ff;
		const {width: W, height: H, safe: S} = CFG;
		const out = `qa/ghep_${path.basename(mg, path.extname(mg))}.png`;
		const lines = [
			`drawbox=x=0:y=${S.top}:w=${W}:h=2:color=red@0.7:t=fill`,
			`drawbox=x=0:y=${S.bottom}:w=${W}:h=2:color=red@0.7:t=fill`,
			`drawbox=x=${S.side}:y=0:w=2:h=${H}:color=red@0.5:t=fill`,
			`drawbox=x=${W - S.side}:y=0:w=2:h=${H}:color=red@0.5:t=fill`,
		].join(',');
		const fc = `[0:v]scale=${W}:${H}[b];[1:v]scale=${W}:${H}[m];[b][m]overlay=0:0,${lines}`;
		if (!run(bin, [...pre, '-y', '-loglevel', 'error', '-i', bg, '-i', mg, '-filter_complex', fc, '-frames:v', '1', out])) die('ffmpeg không ghép được.');
		say(`✓ ${out}  (vạch đỏ = safe zone)`);
		break;
	}
	default:
		say(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 13).join('\n'));
}
