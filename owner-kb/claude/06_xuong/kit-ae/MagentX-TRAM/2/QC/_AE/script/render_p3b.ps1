# PHASE 3 lần 2 (14/11): render 3 MG SaaS (aerender → ProRes 4444 1080 → ProRes 422 HQ 2160×3840), clip xem từng MG có tiếng,
# bản ghép xem thử (cat_tho + lớp chữ Phase 2 lần 3 + 3 MG + mix nhạc Phase 1), tờ demo + tờ mép cắt.
# Chạy: powershell -NoProfile -ExecutionPolicy Bypass -File render_p3b.ps1   (KHÔNG chạy script AE khác lúc aerender đang chạy)
$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')
$W = "C:\Users\ceomg\AppData\Local\Temp\viet-tram-work"; $O = "$W\p3v2"; New-Item -ItemType Directory -Force $O | Out-Null
$ar = "C:\Program Files\Adobe\Adobe After Effects 2027\Support Files\aerender.exe"; $proj = "G:\Duc Viet\MagentX\TRAM\2\QC\_AE\TRAM2_v01.aep"
$MIX = "$W\p1c\P1_mix_giong+nhac.wav"; $CHU = "$W\p2\P2v3_chu_1080.mov"
$seg = @(@("MGA_khac-han", 591, 731, "MG-A_19.70-24.37_nhap-vs-fullhd-khac-han"), @("MGB_y-nguyen-net-hon", 1010, 1108, "MG-B_33.67-36.93_checklist-chi-net-hon"), @("MGC_re-hon-khac-it-di", 1171, 1264, "MG-C_39.03-42.13_re-hon-khac-it-di"))
$log = "$O\_render.log"; "bat dau $(Get-Date -Format HH:mm:ss)" | Out-File $log -Encoding utf8
foreach ($s in $seg) {
	$c = $s[0]; $t0 = Get-Date; Remove-Item "$O\${c}_1080.mov" -Force -ErrorAction SilentlyContinue
	& $ar -project $proj -comp $c -RStemplate "Best Settings" -OMtemplate "High Quality with Alpha" -output "$O\${c}_1080.mov" *> "$O\aerender_$c.log"
	"$c aerender exit $LASTEXITCODE $([int]((Get-Date)-$t0).TotalSeconds)s" | Out-File $log -Append -Encoding utf8
	ffmpeg -v error -y -i "$O\${c}_1080.mov" -vf "scale=2160:3840:flags=lanczos,format=yuv422p10le" -c:v prores_ks -profile:v 3 -vendor apl0 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv "$O\$($s[3])_ProRes422HQ_2160x3840.mov"
	$a = $s[1] / 30; $d = ($s[2] - $s[1]) / 30
	ffmpeg -v error -y -i "$O\${c}_1080.mov" -ss $a -t $d -i $MIX -map 0:v -map 1:a -vf "format=yuv420p" -c:v libx264 -crf 18 -preset fast -c:a aac -b:a 192k -shortest "$O\$($s[3])_xem-thu.mp4"
	"$c 4K + xem thu xong $([int]((Get-Date)-$t0).TotalSeconds)s" | Out-File $log -Append -Encoding utf8
}
# bản ghép: footage → lớp chữ → MG (tpad giữ khung cuối để không rớt khung ở mép; enable quyết định lúc tắt)
$in = @("-i", "G:\Duc Viet\MagentX\TRAM\2\cat_tho.mp4", "-i", $CHU); $fc = "[0:v]scale=1080:1920:flags=lanczos[b0];[b0][1:v]overlay=alpha=premultiplied:format=auto[v0]"; $idx = 2; $k = 0
foreach ($s in $seg) { $in += @("-i", "$O\$($s[0])_1080.mov"); $a = ($s[1] - 0.4) / 30; $e0 = ($s[1] - 0.5) / 30; $b = ($s[2] - 0.5) / 30; $fc += ";[$($idx):v]tpad=stop_mode=clone:stop_duration=0.5,setpts=PTS+$a/TB[m$k];[v$k][m$k]overlay=enable='between(t,$e0,$b)':eof_action=pass[v$($k + 1)]"; $k++; $idx++ }   # lùi 0,4 frame: tránh sai số số thực làm trễ 1 frame (đã dính ở MG-B 1010)
$fc += ";[v$k]format=yuv420p[v]"
ffmpeg -v error -y @in -i $MIX -filter_complex $fc -map "[v]" -map "$($idx):a" -c:v libx264 -crf 18 -preset fast -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 256k -movflags +faststart -t 55.833 "$O\P3v2_xem-thu.mp4"
ffmpeg -v error -y -i "$O\P3v2_xem-thu.mp4" -vf "scale=720:1280" -c:v libx264 -crf 24 -preset medium -c:a aac -b:a 192k -movflags +faststart "$O\P3v2_xem-thu_nhe.mp4"
# tờ demo (đúng số frame bằng select) + tờ mép cắt (2 khung trước / 2 khung sau mỗi điểm vào, ra)
$fr = 600,618,632,646,660,690,712,728, 1016,1030,1050,1066,1080,1104, 1176,1196,1214,1232,1250,1262
$sel = ($fr | ForEach-Object { "eq(n,$_)" }) -join '+'
ffmpeg -v error -y -i "$O\P3v2_xem-thu.mp4" -vf "select='$sel',scale=300:534,tile=10x2:padding=4:color=0x101010" -frames:v 1 -q:v 2 "$O\P3v2_demo-sheet.jpg"
ffmpeg -v error -y -i "$O\P3v2_xem-thu.mp4" -vf "select='between(n,589,592)+between(n,729,732)+between(n,1008,1011)+between(n,1106,1109)+between(n,1169,1172)+between(n,1262,1265)',scale=180:320,tile=12x2:padding=2" -frames:v 1 -q:v 3 "$O\P3v2_mep-cat.jpg"
"XONG $(Get-Date -Format HH:mm:ss)" | Out-File $log -Append -Encoding utf8
