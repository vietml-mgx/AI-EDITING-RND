# TRAM 5 · render bản xem cả video từ comp AE + tiếng (giọng gốc + nhạc ghép Phase 0, nhạc −8 dB, limiter) → mp4 + bản nhẹ
# Máy 32 GB: tắt AE GUI trước (_luu_tat_ae.jsx), aerender -mem_usage 40 60, render 4 khúc (khúc lỗi chạy lại tối đa 3 lần) rồi ghép.
param([string]$Ten = "TRAM5_P1-lan1_aroll", [string]$Comp = "P1_AROLL", [int[]]$Khuc = @(0, 1, 2, 3), [switch]$Ghep)
$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')
$W = "C:\Users\ceomg\viet-work\tram5\render"; New-Item -ItemType Directory -Force "$W\khuc" | Out-Null
$ar = "C:\Program Files\Adobe\Adobe After Effects 2027\Support Files\aerender.exe"; $proj = "G:\Duc Viet\MagentX\TRAM\5\_AE\TRAM5.aep"
$giong = "C:\Users\ceomg\viet-work\tram5\giong_48k.wav"; $nhac = "C:\Users\ceomg\viet-work\tram5\nhac\nhac_ghep.wav"
$K = @(@(0, 422), @(423, 845), @(846, 1267), @(1268, 1688))
foreach ($i in $Khuc) {
	$o = "$W\khuc\k$i.mov"; $ok = $false; $t0 = Get-Date
	for ($try = 1; $try -le 3 -and -not $ok; $try++) {
		Remove-Item $o -ErrorAction SilentlyContinue
		& $ar -project $proj -comp $Comp -s $K[$i][0] -e $K[$i][1] -RStemplate "Best Settings" -OMtemplate "High Quality with Alpha" -mem_usage 40 60 -output $o *> "$W\khuc\k$i.log"
		$ok = (Test-Path $o) -and -not (Select-String -Path "$W\khuc\k$i.log" -Pattern "unexpected error|ERROR" -Quiet)
		"khuc $i lan $try ok=$ok · " + [int]((Get-Date) - $t0).TotalSeconds + " s"
	}
}
if ($Ghep) {
	$list = @(); for ($i = 0; $i -lt $K.Count; $i++) { $list += "file '$("$W\khuc\k$i.mov" -replace '\\','/')'" }
	[IO.File]::WriteAllLines("$W\khuc\list.txt", $list)
	ffmpeg -v error -y -f concat -safe 0 -i "$W\khuc\list.txt" -c copy "$W\$Comp.mov"
	ffmpeg -v error -y -i "$W\$Comp.mov" -i $giong -i $nhac -filter_complex "[1:a]aformat=channel_layouts=stereo[v];[2:a]volume=-8dB[m];[v][m]amix=inputs=2:duration=first:normalize=0,volume=-3.5dB,aresample=192000,alimiter=limit=0.79:attack=1:release=60,aresample=48000[a]" -map 0:v -map "[a]" -vf "format=yuv420p" -c:v libx264 -crf 17 -preset slow -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 256k -movflags +faststart -shortest "$W\$Ten.mp4"
	ffmpeg -v error -y -i "$W\$Ten.mp4" -vf "scale=720:1280" -c:v libx264 -crf 23 -preset medium -c:a aac -b:a 160k -movflags +faststart "$W\$($Ten)_nhe.mp4"
	ffprobe -v error -show_entries format=duration -of csv=p=0 "$W\$Ten.mp4"
	Get-ChildItem "$W\$Ten*.mp4" | ForEach-Object { "{0}  {1:N1} MB" -f $_.Name, ($_.Length / 1MB) }
	"xong"
}
