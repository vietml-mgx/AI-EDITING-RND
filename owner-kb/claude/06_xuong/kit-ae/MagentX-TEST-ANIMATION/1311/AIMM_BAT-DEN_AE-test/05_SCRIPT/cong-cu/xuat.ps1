# Đóng gói bản giao BẬT ĐÈN từ file ProRes aerender + bản mix âm thanh.
# LƯU Ý PowerShell không phân biệt hoa/thường ($a = $A, $n = $N) → mọi biến đặt tên dài, khác hẳn nhau.
param([string]$Ver = "v02", [switch]$BoQuaMaster)
$DuAn = "G:\Duc Viet\MagentX\TEST ANIMATION\1311\AIMM_BAT-DEN_AE-test"
$Scratch = "C:\Users\ceomg\AppData\Local\Temp\claude\345157b07edba9f2\d2ddeb26-1fdd-4f2e-bd8e-184ef08b96ba\scratchpad\ae"
$VideoGoc = "$DuAn\03_XUAT\_render\BATDEN_video_$Ver.mov"
$AmThanh = "$DuAn\04_AM-THANH\BATDEN_MIX_nhac+SFX_-14LUFS.wav"
$TenFile = "AIMM_L1_BATDEN_MOTION_H1_40s_CTA-L1_9x16_${Ver}_1311"
$Xuat = "$DuAn\03_XUAT"
if (-not $BoQuaMaster) {
	# 1. master ProRes 422 + âm thanh PCM
	& ffmpeg -y -loglevel error -i $VideoGoc -i $AmThanh -map 0:v -map 1:a -c:v copy -c:a pcm_s24le -shortest "$Xuat\${TenFile}_MASTER_ProRes422.mov"
	# 2. bản upload H.264 ~20 Mbps
	& ffmpeg -y -loglevel error -i $VideoGoc -i $AmThanh -map 0:v -map 1:a -vf "format=yuv420p" -c:v libx264 -preset slow -b:v 20M -maxrate 24M -bufsize 40M -profile:v high -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 320k -movflags +faststart -shortest "$Xuat\${TenFile}.mp4"
}
# 3. bản xem điện thoại < 10 MB (để up Drive qua trình duyệt)
$PassLog = "$Scratch\p2log"
& ffmpeg -y -loglevel error -i $VideoGoc -vf "format=yuv420p" -c:v libx264 -preset slow -b:v 1650k -pass 1 -passlogfile $PassLog -an -f null NUL
& ffmpeg -y -loglevel error -i $VideoGoc -i $AmThanh -map 0:v -map 1:a -vf "format=yuv420p" -c:v libx264 -preset slow -b:v 1650k -pass 2 -passlogfile $PassLog -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 128k -movflags +faststart -shortest "$Xuat\${TenFile}_xem-dien-thoai.mp4"
# 4. ba still cho ad tĩnh
New-Item -ItemType Directory -Force "$Xuat\still" | Out-Null
$StillList = @(@("47-lan-generate", 158), @("bat-den", 190), @("card-level-1", 790))
foreach ($MotStill in $StillList) { & ffmpeg -y -loglevel error -ss ($MotStill[1] / 24) -i $VideoGoc -frames:v 1 "$Xuat\still\BATDEN_still_$($MotStill[0])_1080x1920.png" }
# 5. tờ soát: giữa mỗi bar (24 bar)
$ThuMucSoat = "$Scratch\qc\final"; New-Item -ItemType Directory -Force $ThuMucSoat | Out-Null; Remove-Item "$ThuMucSoat\f*.png" -ErrorAction SilentlyContinue
foreach ($SoBar in 0..23) { $SoFrame = $SoBar * 40 + 24; & ffmpeg -y -loglevel error -ss ($SoFrame / 24) -i $VideoGoc -frames:v 1 -vf "scale=360:-1" ("$ThuMucSoat\f{0:D4}.png" -f $SoFrame) }
& "G:\Duc Viet\setup\CLAUDE\venv-depth\Scripts\python.exe" -I -X utf8 -W ignore "$Scratch\sheet.py" $ThuMucSoat 8 225 400
Copy-Item "$ThuMucSoat\_sheet.jpg" "$Xuat\BATDEN_to-soat_24-bar_$Ver.jpg" -Force
# 6. chép sang thư mục up Drive
$ThuMucUp = "G:\Duc Viet\CLAUDE CODE\viet-motion\viet-motion\xuat\batden-20261113"
Copy-Item "$Xuat\${TenFile}_xem-dien-thoai.mp4", "$Xuat\BATDEN_to-soat_24-bar_$Ver.jpg" $ThuMucUp -Force
Get-ChildItem $Xuat -File | Select-Object Name, @{n = 'MB'; e = { [math]::Round($_.Length / 1MB, 1) } } | Format-Table -AutoSize
foreach ($MotFile in "$Xuat\${TenFile}.mp4", "$Xuat\${TenFile}_xem-dien-thoai.mp4") { & ffprobe -v error -select_streams v:0 -show_entries "stream=codec_name,width,height,r_frame_rate,nb_frames:format=duration" -of csv=p=0 $MotFile }
& ffmpeg -hide_banner -i "$Xuat\${TenFile}.mp4" -af "ebur128=peak=true" -f null - 2>&1 | Select-String -Pattern "^\s+I:|^\s+Peak:" | Select-Object -Last 2 | ForEach-Object { $_.Line.Trim() }
