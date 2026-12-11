# TRAM 5 · QC B-roll "prompt đi xin" (Kling) — tải clip, tờ frame dày, tờ so với OUTPUT ĐẸP
# usage: broll_xin_qc.ps1 -Ten K1 -Url <mp4 url>
param([string]$Ten, [string]$Url)
$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')
$o = "C:\Users\ceomg\viet-work\tram5\broll_xin"; New-Item -ItemType Directory -Force $o | Out-Null
$f = "$o\$Ten.mp4"
if ($Url) { & curl.exe -s -L -o $f $Url }
ffprobe -v error -show_entries stream=codec_type,width,height,r_frame_rate,duration -of csv=p=0 $f
$FT = "fontfile='C\:/Windows/Fonts/arial.ttf'"
# tờ dày 4 fps (24 ô)
ffmpeg -v error -y -i $f -vf "fps=4,scale=216:384,drawtext=$($FT):text='%{pts\:hms}':x=4:y=4:fontsize=16:fontcolor=yellow,tile=8x3" -frames:v 1 "$o\sheet_$Ten.jpg"
# tờ so: hàng trên OUTPUT ĐẸP, hàng dưới bản này, cùng mốc giây
$dep = "G:\Duc Viet\MagentX\TRAM\5\1.mp4"; if (-not (Test-Path $dep)) { $dep = "G:\Duc Viet\MagentX\TRAM\5\OUTPUT DEP.mp4" }   # Việt đổi tên OUTPUT DEP → 1.mp4 (16/11) $ts = 0.5, 1.5, 2.6, 3.3, 4.2, 5.0, 5.8
$i = 0; foreach ($t in $ts) {
	ffmpeg -v error -y -ss $t -i $dep -frames:v 1 -vf "scale=270:480" "$o\_c_d$i.png"
	ffmpeg -v error -y -ss $t -i $f -frames:v 1 -vf "scale=270:480" "$o\_c_x$i.png"; $i++ }
$in = ""; for ($k = 0; $k -lt $ts.Count; $k++) { $in += " -i `"$o\_c_d$k.png`"" }; for ($k = 0; $k -lt $ts.Count; $k++) { $in += " -i `"$o\_c_x$k.png`"" }
$n = $ts.Count; $top = ""; $bot = ""; for ($k = 0; $k -lt $n; $k++) { $top += "[$k]"; $bot += "[$($k + $n)]" }
$fc = "$($top)hstack=$n,drawtext=$($FT):text='DEP (prompt phan tang)':x=8:y=8:fontsize=22:fontcolor=lime[a];$($bot)hstack=$n,drawtext=$($FT):text='$Ten (prompt di xin)':x=8:y=8:fontsize=22:fontcolor=red[b];[a][b]vstack"
cmd /c "ffmpeg -v error -y $in -filter_complex `"$fc`" `"$o\so_$Ten.jpg`""
Remove-Item "$o\_c_*.png"
"xong: $o\sheet_$Ten.jpg · $o\so_$Ten.jpg"
