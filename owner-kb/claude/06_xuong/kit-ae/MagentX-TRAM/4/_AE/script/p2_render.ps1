# TRAM 4 · Phase 2 · render bản xem chữ + UI trên A-roll (đoạn MG để đen như bản cắt thô) + tiếng (giọng + nhạc ghép) → mp4 + bản nhẹ
# aerender hay "unexpected error" giữa chừng ở 1 frame ngẫu nhiên (lần 2: frame 1147 / 1178) → render từng khúc, khúc nào lỗi thì chạy lại khúc đó, rồi ghép.
param([string]$Ten = "TRAM4_P2v2")
$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')
$W = "C:\Users\ceomg\viet-work\tram4\render"; New-Item -ItemType Directory -Force "$W\khuc" | Out-Null
$ar = "C:\Program Files\Adobe\Adobe After Effects 2027\Support Files\aerender.exe"; $proj = "G:\Duc Viet\MagentX\TRAM\4\_AE\TRAM4.aep"
$mix = "C:\Users\ceomg\viet-work\tram4\nhac\P2_mix_giong+nhac.wav"
$K = @(@(0, 559), @(560, 1119), @(1120, 1631)); $list = @()
for ($i = 0; $i -lt $K.Count; $i++) {
	$o = "$W\khuc\k$i.mov"; $ok = $false
	for ($try = 1; $try -le 3 -and -not $ok; $try++) {
		Remove-Item $o -ErrorAction SilentlyContinue
		& $ar -project $proj -comp "P2_AROLL" -s $K[$i][0] -e $K[$i][1] -RStemplate "Best Settings" -OMtemplate "High Quality with Alpha" -output $o *> "$W\khuc\k$i.log"
		$ok = -not (Select-String -Path "$W\khuc\k$i.log" -Pattern "unexpected error" -Quiet)
		"khuc $i lan $try ok=$ok"
	}
	$list += "file '$($o -replace '\\','/')'"
}
[IO.File]::WriteAllLines("$W\khuc\list.txt", $list)
ffmpeg -v error -y -f concat -safe 0 -i "$W\khuc\list.txt" -c copy "$W\P2_AROLL.mov"
ffmpeg -v error -y -i "$W\P2_AROLL.mov" -i $mix -map 0:v -map 1:a -vf "format=yuv420p" -c:v libx264 -crf 17 -preset slow -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 256k -movflags +faststart -shortest "$W\$($Ten)_chu-UI-aroll.mp4"
ffmpeg -v error -y -i "$W\$($Ten)_chu-UI-aroll.mp4" -vf "scale=720:1280" -c:v libx264 -crf 23 -preset medium -c:a aac -b:a 160k -movflags +faststart "$W\$($Ten)_chu-UI-aroll_nhe.mp4"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$W\$($Ten)_chu-UI-aroll.mp4"
"xong"
