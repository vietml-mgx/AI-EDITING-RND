# Render bản xem cả clip TRAM SaaS (55,8 s): aerender comp SAAS → ProRes → ghép tiếng (mix giọng + nhạc Phase 1 + SFX theo vết cắt) → mp4 + bản nhẹ.
# Bản nháp cho Việt QC: CHƯA xuất lớp ProRes giao (chờ Việt chốt).
$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')
$W = "C:\Users\ceomg\viet-work\tram-saas\render"; New-Item -ItemType Directory -Force $W | Out-Null
$ar = "C:\Program Files\Adobe\Adobe After Effects 2027\Support Files\aerender.exe"; $proj = "G:\Duc Viet\MagentX\TRAM\2\SAAS\_AE\TRAM2_SAAS.aep"
$MIX = "G:\Duc Viet\MagentX\TRAM\2\QC\PHASE 1 - nhac\1\P1_mix_giong+nhac.wav"; $SFX = "G:\Duc Viet\MagentX\TRAM\2\QC\PHASE 5 - SFX + ban ghep\1\SFX-da-dung"
$log = "$W\_full.log"; "bat dau $(Get-Date -Format HH:mm:ss)" | Out-File $log -Encoding utf8
$mov = "$W\SAAS_full_1080.mov"
if ($args -notcontains "-amthanh") { Remove-Item $mov -ErrorAction SilentlyContinue; & $ar -project $proj -comp "SAAS" -RStemplate "Best Settings" -OMtemplate "High Quality with Alpha" -output $mov *> "$W\aerender_full.log" }
"aerender exit $LASTEXITCODE $(Get-Date -Format HH:mm:ss)" | Out-File $log -Append -Encoding utf8
# [frame, file, đỉnh dB] — whoosh ~ −16…−19, va chạm trầm ~ −10…−14 (gu Việt: thưa mà nặng), UI −16…−20
$cues = @(
	@(26, "whoosh-light-glide-brief-09.wav", -19), @(109, "impact-heavy-film-thump-01.wav", -10), @(138, "ui-confirm-key-01.mp3", -16), @(174, "whoosh-firm-glide-brief-03.wav", -15), @(238, "impact-deep-thud-01.mp3", -11),
	@(245, "whoosh-firm-glide-brief-06.wav", -17), @(266, "ui-pointer-tick-02.wav", -19), @(289, "ui-pointer-tick-02.wav", -19), @(312, "whoosh-light-glide-speeding-01.wav", -17), @(314, "ui-pointer-tick-02.wav", -19),
	@(360, "ui-confirm-key-02.mp3", -16), @(383, "whoosh-light-glide-brief-12.wav", -18), @(451, "whoosh-firm-glide-brief-08.wav", -17), @(461, "foley-change-fall-chink-01.wav", -16), @(490, "ui-lens-spin-tick-01.wav", -18),
	@(526, "foley-change-fall-chink-02.wav", -17), @(538, "foley-change-fall-chink-04.wav", -17), @(551, "whoosh-light-glide-speeding-01.wav", -17), @(562, "impact-heavy-film-thump-02.wav", -12), @(636, "magic-brief-twinkle-01.mp3", -18),
	@(666, "ui-confirm-key-01.mp3", -15), @(686, "whoosh-light-glide-brief-14.wav", -19), @(706, "impact-deep-thud-01.mp3", -14), @(722, "whoosh-firm-glide-brief-10.wav", -16), @(737, "foley-change-fall-chink-01.wav", -18),
	@(747, "foley-change-fall-chink-02.wav", -18), @(776, "magic-brief-twinkle-01.mp3", -18), @(790, "glitch-crisp-dropout-01.wav", -19), @(803, "whoosh-light-glide-brief-10.wav", -18), @(877, "ui-confirm-key-03.mp3", -17),
	@(909, "whoosh-firm-glide-brief-03.wav", -16), @(990, "ui-pointer-tick-02.wav", -20), @(1022, "ui-check-chime-01.mp3", -19), @(1046, "ui-check-chime-01.mp3", -19), @(1064, "ui-check-chime-01.mp3", -19),
	@(1080, "magic-chime-shimmer-01.mp3", -17), @(1099, "whoosh-light-glide-brief-12.wav", -18), @(1158, "impact-deep-thud-01.mp3", -13), @(1164, "whoosh-firm-glide-brief-06.wav", -17), @(1213, "ui-check-chime-01.mp3", -18),
	@(1228, "ui-lens-spin-tick-01.wav", -18), @(1252, "ui-pointer-tick-02.wav", -18), @(1255, "whoosh-light-glide-speeding-01.wav", -17), @(1311, "bell-change-touch-01.mp3", -19), @(1315, "whoosh-light-glide-brief-09.wav", -19),
	@(1326, "impact-heavy-film-thump-03.wav", -13), @(1381, "glitch-brief-broken-burst-01.wav", -21), @(1398, "glitch-brief-broken-burst-01.wav", -21), @(1401, "whoosh-firm-glide-brief-10.wav", -16), @(1441, "ui-lens-spin-tick-01.wav", -18),
	@(1449, "ui-confirm-key-02.mp3", -17), @(1459, "whoosh-light-glide-brief-14.wav", -18), @(1470, "ui-confirm-key-01.mp3", -17), @(1497, "ui-confirm-key-02.mp3", -17), @(1541, "ui-confirm-key-03.mp3", -17),
	@(1565, "whoosh-light-glide-speeding-01.wav", -18), @(1589, "magic-brief-twinkle-01.mp3", -18), @(1592, "ui-confirm-key-02.mp3", -16), @(1637, "whoosh-firm-glide-brief-08.wav", -16), @(1654, "impact-heavy-film-thump-05.wav", -11),
	@(1655, "magic-chime-shimmer-01.mp3", -20)
)
$in = @("-i", $MIX); $fc = "[0:v]format=yuv420p[v];[1:a]atrim=0:55.833,asetpts=PTS-STARTPTS[m]"; $mix = "[m]"; $k = 1
foreach ($c in $cues) {
	$p = Join-Path $SFX $c[1]; if (-not (Test-Path -LiteralPath $p)) { "THIEU $($c[1])" | Out-File $log -Append -Encoding utf8; continue }
	$mx = (ffmpeg -hide_banner -i $p -af volumedetect -f null NUL 2>&1 | Select-String 'max_volume: (-?[\d\.]+)').Matches[0].Groups[1].Value; $g = [double]$c[2] - [double]$mx
	$d = [int]([double]$c[0] / 30 * 1000); $in += @("-i", $p); $fc += ";[$($k + 1):a]aformat=sample_rates=48000:channel_layouts=stereo,volume=$($g)dB,adelay=$($d)|$($d)[s$k]"; $mix += "[s$k]"; $k++
}
$fc += ";$($mix)amix=inputs=$k`:normalize=0:duration=first,alimiter=limit=0.79,loudnorm=I=-11:TP=-1.5:LRA=9,aresample=48000[a]"
ffmpeg -v error -y -i $mov @in -filter_complex $fc -map "[v]" -map "[a]" -c:v libx264 -crf 17 -preset slow -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 256k -movflags +faststart -shortest "$W\TRAM-SAAS_full_v1.mp4"
ffmpeg -v error -y -i "$W\TRAM-SAAS_full_v1.mp4" -vf "scale=720:1280" -c:v libx264 -crf 23 -preset medium -c:a aac -b:a 160k -movflags +faststart "$W\TRAM-SAAS_full_v1_nhe.mp4"
"XONG $(Get-Date -Format HH:mm:ss) · $k nguon tieng" | Out-File $log -Append -Encoding utf8
