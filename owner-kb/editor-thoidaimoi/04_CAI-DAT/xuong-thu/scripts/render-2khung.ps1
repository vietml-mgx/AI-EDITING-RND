# render 2 khung (doc + ngang) cho 1 video: render TUAN TU (2 render 3D song song -> mat WebGL context, loi "reading 'alpha'"),
# chuan am luong -14 LUFS, xuat ban xem dien thoai (<10 MB) vao xuat\demo-dem-2026-11-11 cua xuong chinh de up Drive.
# Dung: & "G:\Duc Viet\setup\CLAUDE\xuong-thu\scripts\render-2khung.ps1" -Doc KhongCopyDuocV2 -Ngang KhongCopyDuocV2Ngang -Ten demo_12_khong-copy-duoc-v2_aimm-60s
param(
	[Parameter(Mandatory = $true)][string]$Doc,
	[string]$Ngang = '',
	[Parameter(Mandatory = $true)][string]$Ten,
	[int]$Conc = 4,
	[string]$Entry = 'src/index.ts'
)
$ErrorActionPreference = 'Continue'
$x = 'G:\Duc Viet\setup\CLAUDE\xuong-thu'
Set-Location $x
$drive = 'G:\Duc Viet\CLAUDE CODE\viet-motion\viet-motion\xuat\demo-dem-2026-11-11'
New-Item -ItemType Directory -Force "$x\qa\_render" | Out-Null
$jobs = @(@{id = $Doc; name = "${Ten}_9x16"; scale = '720:1280'})
if ($Ngang) { $jobs += @{id = $Ngang; name = "${Ten}_16x9"; scale = '1280:720'} }
$t0 = Get-Date
foreach ($j in $jobs) {
	$raw = "$x\xuat\$($j.name)_raw.mp4"
	$fin = "$x\xuat\$($j.name).mp4"
	$log = "$x\qa\_render\$($j.id).log"
	$t1 = Get-Date
	cmd /c "npx remotion render $Entry $($j.id) `"$raw`" --codec=h264 --crf=16 --image-format=jpeg --jpeg-quality=95 --concurrency=$Conc --log=error > `"$log`" 2>&1"
	if (-not (Test-Path $raw)) { "MISSING $raw"; Get-Content $log -Tail 30; continue }
	"render $($j.id): {0:N1} min" -f ((Get-Date) - $t1).TotalMinutes
	ffmpeg -v error -y -i $raw -c:v copy -af 'loudnorm=I=-14:TP=-1.5:LRA=11' -c:a aac -b:a 256k -ar 48000 $fin
	Remove-Item $raw -Force
	ffmpeg -v error -y -i $fin -vf "scale=$($j.scale)" -c:v libx264 -preset slow -b:v 1050k -maxrate 1300k -bufsize 2600k -c:a aac -b:a 128k -movflags +faststart "$drive\$($j.name).mp4"
	$mb = [math]::Round((Get-Item $fin).Length / 1MB, 1); $mb2 = [math]::Round((Get-Item "$drive\$($j.name).mp4").Length / 1MB, 2)
	"OK $($j.name): full $mb MB ($fin) / drive $mb2 MB"
}
"total {0:N1} min" -f ((Get-Date) - $t0).TotalMinutes
