# TRAM 5 · bản hoàn chỉnh lần 3 (16/11, sửa lỗi 7:29 lộ cắt thô ở iris T1): P2_TR_MIX đã thay B-roll Kling, KHÔNG grade (GOC look 0), giọng + nhạc (mix an toàn −13,4 LUFS / −1,3 dBTP), không SFX
$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')
$W = "C:\Users\ceomg\viet-work\tram5\render"; $X = "C:\Users\ceomg\viet-work\tram5\xuat3"; New-Item -ItemType Directory -Force $X | Out-Null
$mix = "C:\Users\ceomg\viet-work\tram5\xuat\_mix_giong_nhac_safe.wav"; $T = "TRAM5_HOAN-CHINH_lan3"
. "G:\Duc Viet\MagentX\TRAM\2\QC\_AE\script\ae.ps1"; $S = "G:\Duc Viet\MagentX\TRAM\5\_AE\script\jsx"
if (Get-Process AfterFX -ErrorAction SilentlyContinue) { Run-AE "_luu_tat_ae.jsx" "tatae" 120; Start-Sleep 10 }
& "G:\Duc Viet\MagentX\TRAM\5\_AE\script\p1_render.ps1" -Comp "P2_TR_MIX"
$list = @(); for ($i = 0; $i -lt 4; $i++) { $list += "file '$("$W\khuc\k$i.mov" -replace '\\','/')'" }; [IO.File]::WriteAllLines("$W\khuc\list.txt", $list)
ffmpeg -v error -y -f concat -safe 0 -i "$W\khuc\list.txt" -c copy "$W\P2_TR_MIX.mov"
$CT = "-color_primaries bt709 -color_trc bt709 -colorspace bt709"
cmd /c "ffmpeg -v error -y -i `"$W\P2_TR_MIX.mov`" -i `"$mix`" -map 0:v -map 1:a -vf format=yuv422p10le -c:v prores_ks -profile:v 3 -vendor apl0 $CT -c:a pcm_s24le -shortest `"$X\$($T)_ProRes422HQ_1080x1920.mov`""
cmd /c "ffmpeg -v error -y -i `"$W\P2_TR_MIX.mov`" -i `"$mix`" -map 0:v -map 1:a -vf format=yuv420p -c:v libx264 -crf 14 -preset slow $CT -c:a aac -b:a 320k -movflags +faststart -shortest `"$X\$($T)_HQ_1080x1920.mp4`""
# bản xem điện thoại 1080p < 28 MB (2 pass) + bản nhẹ 720p cho Drive
$vb = 3600
cmd /c "ffmpeg -v error -y -i `"$X\$($T)_HQ_1080x1920.mp4`" -c:v libx264 -b:v $($vb)k -preset slow -pass 1 -passlogfile `"$X\_p`" -an -f mp4 NUL"
cmd /c "ffmpeg -v error -y -i `"$X\$($T)_HQ_1080x1920.mp4`" -c:v libx264 -b:v $($vb)k -preset slow -pass 2 -passlogfile `"$X\_p`" $CT -c:a aac -b:a 192k -movflags +faststart `"$X\$($T)_xem-dien-thoai_1080p.mp4`""
Remove-Item "$X\_p*" -ErrorAction SilentlyContinue
ffmpeg -v error -y -i "$X\$($T)_HQ_1080x1920.mp4" -vf "scale=720:1280" -c:v libx264 -crf 26 -preset medium -c:a aac -b:a 160k -movflags +faststart "$X\$($T)_nhe-720p.mp4"
Get-ChildItem $X | ForEach-Object { "{0}  {1:N1} MB" -f $_.Name, ($_.Length / 1MB) }
"xong"
