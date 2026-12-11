# PHASE 3–5: render 6 comp MG / B-roll bằng aerender (ProRes 4444 làm bản trung gian) → phóng 2× thành ProRes 422 HQ 2160×3840
# → dựng lại 3 bản ghép xem thử (P3: chữ + MG · P4: thêm B-roll hook · P5: thêm SFX) → tờ demo + clip xem thử từng MG.
# Chạy: powershell -File render_p3.ps1     (KHÔNG chạy script AE khác trong lúc aerender đang chạy)
$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')
$W = "C:\Users\ceomg\AppData\Local\Temp\viet-tram-work"; $O = "$W\p3"; New-Item -ItemType Directory -Force $O | Out-Null
$S = "G:\Duc Viet\MagentX\TRAM\2\QC\_AE\script"
$ar = "C:\Program Files\Adobe\Adobe After Effects 2027\Support Files\aerender.exe"
$proj = "G:\Duc Viet\MagentX\TRAM\2\QC\_AE\TRAM2_v01.aep"
$seg = @(@("MG1",252,322), @("MG2",591,812), @("MG3",918,1108), @("MG4",1171,1264), @("BR1",1326,1402), @("MG5",1402,1468))
$names = @{ "MG1" = "MG1_08.40-10.73_sai-goc-may-dien-xuat"; "MG2" = "MG2_19.70-27.07_gen-lai-khac-han-mat-tien"; "MG3" = "MG3_30.60-36.93_giu-y-nguyen-net-hon"; "MG4" = "MG4_39.03-42.13_re-hon-khac-it-di"; "BR1" = "BROLL1_44.20-46.73_NEN-DEN_anh-Hieu-dang-giang"; "MG5" = "MG5_46.73-48.93_hieu-loi-nam-o-dau" }
$log = "$O\_render.log"; "bat dau $(Get-Date -Format HH:mm:ss)" | Out-File $log -Encoding utf8
foreach ($s in $seg) {
	$n = $s[0]; $t0 = Get-Date; Remove-Item "$O\${n}_1080.mov" -Force -ErrorAction SilentlyContinue
	& $ar -project $proj -comp $n -RStemplate "Best Settings" -OMtemplate "High Quality with Alpha" -output "$O\${n}_1080.mov" *> "$O\aerender_$n.log"
	"$n aerender exit $LASTEXITCODE $([int]((Get-Date)-$t0).TotalSeconds)s" | Out-File $log -Append -Encoding utf8
	ffmpeg -v error -y -i "$O\${n}_1080.mov" -vf "scale=2160:3840:flags=lanczos,format=yuv422p10le" -c:v prores_ks -profile:v 3 -vendor apl0 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv "$O\${n}_2160.mov"
	$a = $s[1] / 30; $d = ($s[2] - $s[1]) / 30
	ffmpeg -v error -y -i "$O\${n}_1080.mov" -ss $a -t $d -i "$W\p1c\P1_mix_giong+nhac.wav" -map 0:v -map 1:a -vf "format=yuv420p" -c:v libx264 -crf 18 -preset fast -c:a aac -b:a 192k -shortest "$O\$($names[$n])_xem-thu.mp4"
	"$n 4K + xem thu xong $([int]((Get-Date)-$t0).TotalSeconds)s" | Out-File $log -Append -Encoding utf8
}
& "$S\ghep.ps1" -Out "$O\P3_xem-thu.mp4" -Audio "$W\p1c\P1_mix_giong+nhac.wav" | Out-File $log -Append -Encoding utf8
& "$S\ghep.ps1" -Out "$W\p4\P4_xem-thu.mp4" -Audio "$W\p1c\P1_mix_giong+nhac.wav" -HookBroll "$W\p4\B0_hook_1080.mov" | Out-File $log -Append -Encoding utf8
& "$S\ghep.ps1" -Out "$W\p5\P5_XEM-THU_day-du.mp4" -Audio "$W\p5\P5_MIX_giong+nhac+sfx.wav" -HookBroll "$W\p4\B0_hook_1080.mov" | Out-File $log -Append -Encoding utf8
# tờ demo P3 (lấy đúng số frame bằng select, không seek) + tờ mép cắt để soát khung lạc
$fr = 250,253,290,318,321,322,589,592,640,690,730,760,806,811,812,917,919,990,1060,1090,1107,1108,1170,1172,1230,1262,1264,1325,1327,1400,1403,1445,1467,1468
$sel = ($fr | ForEach-Object { "eq(n,$_)" }) -join '+'
ffmpeg -v error -y -i "$O\P3_xem-thu.mp4" -vf "select='$sel',scale=300:534,drawbox=0:0:300:4:color=black,tile=9x4" -frames:v 1 -q:v 3 "$O\P3_demo-sheet.jpg"
ffmpeg -v error -y -i "$W\p5\P5_XEM-THU_day-du.mp4" -vf "select='between(n,24,27)+between(n,51,54)+between(n,250,253)+between(n,320,323)+between(n,589,592)+between(n,810,813)+between(n,916,919)+between(n,1106,1109)+between(n,1169,1172)+between(n,1262,1265)+between(n,1324,1327)+between(n,1400,1403)+between(n,1466,1469)',scale=150:267,tile=13x4" -frames:v 1 -q:v 3 "$W\qc\p5_mep.jpg"
"XONG $(Get-Date -Format HH:mm:ss)" | Out-File $log -Append -Encoding utf8
