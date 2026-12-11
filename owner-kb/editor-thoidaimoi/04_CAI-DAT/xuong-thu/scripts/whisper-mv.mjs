// Lấy timing từng từ của bài hát bằng whisper.cpp chạy máy (offline). Không gửi âm thanh ra ngoài.
// node scripts/whisper-mv.mjs <file.wav> <out.json>
// Windows: bản whisper.cpp giải nén vào .tools/whisper.cpp/Release → phải chép sang build/bin (Remotion tìm ở đó).
import path from 'node:path';
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {downloadWhisperModel, installWhisperCpp, transcribe, toCaptions} from '@remotion/install-whisper-cpp';

const [, , input, out] = process.argv;
const to = path.resolve('.tools/whisper.cpp');
const version = '1.7.6';
const model = 'large-v3-turbo';

await installWhisperCpp({to, version, printOutput: true});
await downloadWhisperModel({model, folder: to, printOutput: true});
const rel = path.join(to, 'Release');
const bin = path.join(to, 'build', 'bin');
if (fs.existsSync(rel) && !fs.existsSync(path.join(bin, 'whisper-cli.exe'))) {
	fs.mkdirSync(bin, {recursive: true});
	for (const f of fs.readdirSync(rel)) fs.copyFileSync(path.join(rel, f), path.join(bin, f));
}

// whisper.cpp cần WAV 16kHz mono
const wav16 = path.resolve('.tmp/mv-16k.wav');
fs.mkdirSync(path.dirname(wav16), {recursive: true});
const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', input, '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', wav16]);
if (r.status !== 0) throw new Error('ffmpeg convert failed');

const res = await transcribe({
	inputPath: wav16,
	whisperPath: to,
	whisperCppVersion: version,
	model,
	language: 'vi',
	tokenLevelTimestamps: true,
	printOutput: false,
	additionalArgs: ['--split-on-word'],
});
const {captions} = toCaptions({whisperCppOutput: res});
fs.writeFileSync(out, JSON.stringify(captions, null, 1));
console.log(captions.map((c) => `${(c.startMs / 1000).toFixed(2)} ${c.text}`).join('\n'));
