# TRAM 4 · Phase 3 · render bản xem cả video (A-roll + chữ/UI Phase 2 + MG Phase 3) + tiếng (giọng + nhạc ghép) → mp4 + bản nhẹ
# aerender hay "unexpected error" ở frame ngẫu nhiên → render từng khúc, khúc lỗi thì chạy lại, rồi ghép.
# Máy 32 GB + pagefile nhỏ: tắt AE GUI trước khi render (_luu_tat_ae.jsx), aerender giới hạn bộ nhớ (-mem_usage), chạy từng nửa (-Khuc 0,1 rồi -Khuc 2,3 -Ghep).
param([string]$Ten = "TRAM4_P3-lan5_motion", [string]$Comp = "P3_FULL", [int[]]$Khuc = @(0, 1, 2, 3), [switch]$Ghep)
$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')
$W = "C:\Users\ceomg\viet-work\tram4\render3"; New-Item -ItemType Directory -Force "$W\khuc" | Out-Null
$ar = "C:\Program Files\Adobe\Adobe After Effects 2027\Support Files\aerender.exe"; $proj = "G:\Duc Viet\MagentX\TRAM\4\_AE\TRAM4.aep"
$mix = "C:\Users\ceomg\viet-work\tram4\nhac\P2_mix_giong+nhac.wav"
$K = @(@(0, 409), @(410, 819), @(820, 1229), @(1230, 1631))
foreach ($i in $Khuc) {
	$o = "$W\khuc\k$i.mov"; $ok = $false; $t0 = Get-Date
	for ($try = 1; $try -le 3 -and -not $ok; $try++) {
		Remove-Item $o -ErrorAction SilentlyContinue
		& $ar -project $proj -comp $Comp -s $K[$i][0] -e $K[$i][1] -RStemplate "Best Settings" -OMtemplate "High Quality with Alpha" -mem_usage 40 60 -output $o *> "$W\khuc\k$i.log"
		$ok = (Test-Path $o) -and -not (Select-String -Path "$W\khuc\k$i.log" -Pattern "unexpected error" -Quiet)
		"khuc $i lan $try ok=$ok · " + [int]((Get-Date) - $t0).TotalSeconds + " s"
	}
}
if ($Ghep) {
	$list = @(); for ($i = 0; $i -lt $K.Count; $i++) { $list += "file '$("$W\khuc\k$i.mov" -replace '\\','/')'" }
	[IO.File]::WriteAllLines("$W\khuc\list.txt", $list)
	ffmpeg -v error -y -f concat -safe 0 -i "$W\khuc\list.txt" -c copy "$W\P3_FULL.mov"
	ffmpeg -v error -y -i "$W\P3_FULL.mov" -i $mix -map 0:v -map 1:a -vf "format=yuv420p" -c:v libx264 -crf 17 -preset slow -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 256k -movflags +faststart -shortest "$W\$Ten.mp4"
	ffmpeg -v error -y -i "$W\$Ten.mp4" -vf "scale=720:1280" -c:v libx264 -crf 23 -preset medium -c:a aac -b:a 160k -movflags +faststart "$W\$($Ten)_nhe.mp4"
	ffprobe -v error -show_entries format=duration -of csv=p=0 "$W\$Ten.mp4"
	"xong"
}
