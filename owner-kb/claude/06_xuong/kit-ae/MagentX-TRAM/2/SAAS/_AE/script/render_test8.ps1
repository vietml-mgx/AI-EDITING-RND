# Render đoạn test 8,4 s bản SaaS: aerender TEST_8s → ProRes 4444 → ghép tiếng (mix giọng + nhạc Phase 1 + vài SFX) → mp4 + bản nhẹ.
$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')
$W = "C:\Users\ceomg\viet-work\tram-saas\render"; New-Item -ItemType Directory -Force $W | Out-Null
$ar = "C:\Program Files\Adobe\Adobe After Effects 2027\Support Files\aerender.exe"; $proj = "G:\Duc Viet\MagentX\TRAM\2\SAAS\_AE\TRAM2_SAAS.aep"
$MIX = "G:\Duc Viet\MagentX\TRAM\2\QC\PHASE 1 - nhac\1\P1_mix_giong+nhac.wav"; $SFX = "G:\Duc Viet\MagentX\TRAM\2\QC\PHASE 5 - SFX + ban ghep\1\SFX-da-dung"
$log = "$W\_test8.log"; "bat dau $(Get-Date -Format HH:mm:ss)" | Out-File $log -Encoding utf8
if (-not (Test-Path "$W\TEST_8s_1080.mov")) { & $ar -project $proj -comp "TEST_8s" -RStemplate "Best Settings" -OMtemplate "High Quality with Alpha" -output "$W\TEST_8s_1080.mov" *> "$W\aerender_test8.log" }
"aerender exit $LASTEXITCODE" | Out-File $log -Append -Encoding utf8
# SFX: chuẩn hoá đỉnh từng file về mức mục tiêu rồi đặt đúng frame
$cues = @(@(26, "whoosh-light-glide-brief-09.wav", -19), @(109, "impact-heavy-film-thump-01.wav", -10), @(138, "ui-confirm-key-01.mp3", -16), @(174, "whoosh-firm-glide-brief-03.wav", -15), @(238, "impact-deep-thud-01.mp3", -11))
$in = @("-i", $MIX); $fc = "[0:v]format=yuv420p[v];[1:a]atrim=0:8.4,asetpts=PTS-STARTPTS[m]"; $mix = "[m]"; $k = 1   # đầu vào 0 = hình, 1 = mix, 2… = SFX
foreach ($c in $cues) {
	$p = Join-Path $SFX $c[1]; if (-not (Test-Path -LiteralPath $p)) { "THIEU $($c[1])" | Out-File $log -Append -Encoding utf8; continue }
	$mx = (ffmpeg -hide_banner -i $p -af volumedetect -f null NUL 2>&1 | Select-String 'max_volume: (-?[\d\.]+)').Matches[0].Groups[1].Value; $g = [double]$c[2] - [double]$mx
	$d = [int]([double]$c[0] / 30 * 1000); $in += @("-i", $p); $fc += ";[$($k + 1):a]aformat=sample_rates=48000:channel_layouts=stereo,volume=$($g)dB,adelay=$($d)|$($d)[s$k]"; $mix += "[s$k]"; $k++
}
$fc += ";$($mix)amix=inputs=$k`:normalize=0:duration=first,alimiter=limit=0.89[a]"
ffmpeg -v error -y -i "$W\TEST_8s_1080.mov" @in -filter_complex $fc -map "[v]" -map "[a]" -c:v libx264 -crf 17 -preset slow -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 256k -movflags +faststart -shortest "$W\TRAM-SAAS_test-8s.mp4"
ffmpeg -v error -y -i "$W\TRAM-SAAS_test-8s.mp4" -vf "scale=720:1280" -c:v libx264 -crf 22 -preset medium -c:a aac -b:a 192k -movflags +faststart "$W\TRAM-SAAS_test-8s_nhe.mp4"
"XONG $(Get-Date -Format HH:mm:ss)" | Out-File $log -Append -Encoding utf8
