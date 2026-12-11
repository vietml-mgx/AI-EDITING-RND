# render v2 (ascii)
param([int]$Conc = 4)
$ErrorActionPreference = 'Continue'
$x = 'G:\Duc Viet\setup\CLAUDE\xuong-thu'
Set-Location $x
$out = "$x\xuat"
$drive = 'G:\Duc Viet\CLAUDE CODE\viet-motion\viet-motion\xuat\demo-dem-2026-11-11'
$jobs = @(
	@{id = 'KhongCopyDuocV2'; name = 'demo_12_khong-copy-duoc-v2_aimm-60s_9x16'; scale = '720:1280'},
	@{id = 'KhongCopyDuocV2Ngang'; name = 'demo_12_khong-copy-duoc-v2_aimm-60s_16x9'; scale = '1280:720'}
)
$t0 = Get-Date
$procs = foreach ($j in $jobs) {
	$raw = "$out\$($j.name)_raw.mp4"
	$log = "$x\qa\khoa2\render_$($j.id).log"
	Start-Process -FilePath 'cmd.exe' -ArgumentList "/c npx remotion render src/index.ts $($j.id) `"$raw`" --codec=h264 --crf=16 --image-format=jpeg --jpeg-quality=95 --concurrency=$Conc --log=error > `"$log`" 2>&1" -WorkingDirectory $x -PassThru -WindowStyle Hidden
}
$procs | Wait-Process
"render done {0:N1} min" -f ((Get-Date) - $t0).TotalMinutes
foreach ($j in $jobs) {
	$raw = "$out\$($j.name)_raw.mp4"
	$fin = "$out\$($j.name).mp4"
	if (-not (Test-Path $raw)) { "MISSING $raw"; Get-Content "$x\qa\khoa2\render_$($j.id).log" -Tail 30; continue }
	ffmpeg -v error -y -i $raw -c:v copy -af 'loudnorm=I=-14:TP=-1.5:LRA=11' -c:a aac -b:a 256k -ar 48000 $fin
	Remove-Item $raw -Force
	ffmpeg -v error -y -i $fin -vf "scale=$($j.scale)" -c:v libx264 -preset slow -b:v 1050k -maxrate 1300k -bufsize 2600k -c:a aac -b:a 128k -movflags +faststart "$drive\$($j.name).mp4"
	$mb = [math]::Round((Get-Item $fin).Length / 1MB, 1); $mb2 = [math]::Round((Get-Item "$drive\$($j.name).mp4").Length / 1MB, 2)
	"OK $($j.name): full $mb MB / drive $mb2 MB"
}
"total {0:N1} min" -f ((Get-Date) - $t0).TotalMinutes
