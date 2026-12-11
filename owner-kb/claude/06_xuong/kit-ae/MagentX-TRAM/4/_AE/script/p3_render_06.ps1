# TRAM 4 · Phase 3 · render clip test 4 s của thẻ 6 (cửa sổ kính + camera 3D bay, DOF) bằng aerender → mp4 + bản nhẹ + khung giữa (t = 2 s) làm styleframe
param([string]$Comp = "SF3v4_06_MG3_cua-so-3D", [string]$Ten = "TRAM4_P3-lan4_the6_camera-3D_4s")
$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')
$W = "C:\Users\ceomg\viet-work\tram4\render"; New-Item -ItemType Directory -Force $W | Out-Null
$ar = "C:\Program Files\Adobe\Adobe After Effects 2027\Support Files\aerender.exe"; $proj = "G:\Duc Viet\MagentX\TRAM\4\_AE\TRAM4.aep"
$o = "$W\the6.mov"; $ok = $false
for ($try = 1; $try -le 3 -and -not $ok; $try++) {
	Remove-Item $o -ErrorAction SilentlyContinue
	& $ar -project $proj -comp $Comp -s 0 -e 119 -RStemplate "Best Settings" -OMtemplate "High Quality with Alpha" -output $o *> "$W\the6.log"
	$ok = (Test-Path $o) -and -not (Select-String -Path "$W\the6.log" -Pattern "unexpected error" -Quiet)
	"lan $try ok=$ok"
}
ffmpeg -v error -y -i $o -vf "format=yuv420p" -c:v libx264 -crf 17 -preset slow -color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart "$W\$Ten.mp4"
ffmpeg -v error -y -i "$W\$Ten.mp4" -vf "scale=720:1280" -c:v libx264 -crf 22 -preset medium -movflags +faststart "$W\$($Ten)_nhe.mp4"
ffmpeg -v error -y -ss 2.0 -i $o -frames:v 1 "$W\the6_khung-giua.png"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$W\$Ten.mp4"
"xong"
