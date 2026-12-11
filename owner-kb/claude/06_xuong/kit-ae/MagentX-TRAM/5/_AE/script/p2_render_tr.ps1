# TRAM 5 · Phase 2 · render DEMO 3 hệ chuyển cảnh (P2_TR_A/B/C) ở 3 cửa sổ có 7 điểm cắt → 3 mp4 có tiếng + 1 bản so sánh 3 cột
$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')
$W = "C:\Users\ceomg\viet-work\tram5\render\tr"; New-Item -ItemType Directory -Force $W | Out-Null
$ar = "C:\Program Files\Adobe\Adobe After Effects 2027\Support Files\aerender.exe"; $proj = "G:\Duc Viet\MagentX\TRAM\5\_AE\TRAM5.aep"
$giong = "C:\Users\ceomg\viet-work\tram5\giong_48k.wav"; $nhac = "C:\Users\ceomg\viet-work\tram5\nhac\nhac_ghep.wav"
$WIN = @(@(495, 585), @(729, 848), @(1278, 1431))
$TEN = @{ A = "A · THẺ BIẾN HÌNH"; B = "B · LƯỚT NHANH (WHIP)"; C = "C · PIXEL HOÁ (AI RENDER)" }
$FONT = "C\:/Users/ceomg/AppData/Local/Microsoft/Windows/Fonts/BRICOLAGEGROTESQUE_24PT-BOLD.TTF"
# tiếng: trộn giọng + nhạc như bản chính 1 lần
ffmpeg -v error -y -i $giong -i $nhac -filter_complex "[0:a]aformat=channel_layouts=stereo[v];[1:a]volume=-8dB[m];[v][m]amix=inputs=2:duration=first:normalize=0,volume=-3.5dB,aresample=192000,alimiter=limit=0.79:attack=1:release=60,aresample=48000[a]" -map "[a]" "$W\mix.wav"
foreach ($k in "A", "B", "C") {
	$parts = @()
	for ($i = 0; $i -lt $WIN.Count; $i++) {
		$a = $WIN[$i][0]; $b = $WIN[$i][1]; $o = "$W\$k`_w$i.mov"; $t0 = Get-Date
		& $ar -project $proj -comp "P2_TR_$k" -s $a -e $b -RStemplate "Best Settings" -OMtemplate "High Quality with Alpha" -mem_usage 40 60 -output $o *> "$W\$k`_w$i.log"
		"$k w$i ok=$(Test-Path $o) · " + [int]((Get-Date) - $t0).TotalSeconds + " s"
		$ss = "{0:F4}" -f ($a / 30); $du = "{0:F4}" -f (($b - $a + 1) / 30); $p = "$W\$k`_w$i.mp4"
		ffmpeg -v error -y -i $o -ss $ss -t $du -i "$W\mix.wav" -map 0:v -map 1:a -vf "format=yuv420p,drawtext=fontfile='$FONT':text='$($TEN[$k])':x=(w-text_w)/2:y=h-90:fontsize=40:fontcolor=white:box=1:boxcolor=0x07211F@0.75:boxborderw=18" -c:v libx264 -crf 18 -preset medium -c:a aac -b:a 192k -shortest $p
		$parts += "file '$($p -replace '\\','/')'"
	}
	[IO.File]::WriteAllLines("$W\$k`_list.txt", $parts)
	ffmpeg -v error -y -f concat -safe 0 -i "$W\$k`_list.txt" -c copy "$W\TRAM5_P2_chuyen-canh_$k.mp4"
}
# so sánh 3 cột (mỗi cột 540×960)
ffmpeg -v error -y -i "$W\TRAM5_P2_chuyen-canh_A.mp4" -i "$W\TRAM5_P2_chuyen-canh_B.mp4" -i "$W\TRAM5_P2_chuyen-canh_C.mp4" -filter_complex "[0:v]scale=540:960[a];[1:v]scale=540:960[b];[2:v]scale=540:960[c];[a][b][c]hstack=inputs=3[v]" -map "[v]" -map 0:a -c:v libx264 -crf 20 -preset medium -c:a aac -b:a 160k "$W\TRAM5_P2_chuyen-canh_SO-SANH-3-cot.mp4"
Get-ChildItem "$W\TRAM5_P2_chuyen-canh_*.mp4" | ForEach-Object { "{0}  {1:N1} MB" -f $_.Name, ($_.Length / 1MB) }
"xong"
