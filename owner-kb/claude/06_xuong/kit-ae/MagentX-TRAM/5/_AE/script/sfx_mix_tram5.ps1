# TRAM 5 · dựng 3 stem SFX → mix với giọng + nhạc → bản xem mp4 + file SFX riêng (24-bit, đã limiter) + cue.csv + đo mức từng tầng
$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')
$py = "G:\Duc Viet\setup\CLAUDE\venv-depth\Scripts\python.exe"; $P = "G:\Duc Viet\MagentX\TRAM\5\_AE\script\py"
$w = "C:\Users\ceomg\viet-work\tram5\sfx"; $x = "C:\Users\ceomg\viet-work\tram5\xuat"; $mixGN = "$x\_mix_giong_nhac_48k24.wav"; $vid = "C:\Users\ceomg\viet-work\tram5\render\P2_TR_MIX.mov"
$TEN = @{ 1 = "THUA-NANG"; 2 = "UI-GION"; 3 = "DIEN-ANH" }
& $py -I -X utf8 "$P\sfx_tram5_events.py" $w
foreach ($o in 1, 2, 3) {
	& $py -I -X utf8 "$P\sfx_dung.py" "$w\sfx$o.json" "$w\out$o"
	$raw = "$w\out$o\_sfx_raw.wav"; $stem = "$x\TRAM5_SFX-$o-$($TEN[$o])_48k.wav"
	# stem riêng: limiter oversample, đỉnh ≤ −1 dBFS
	ffmpeg -v error -y -i $raw -af "aresample=192000,alimiter=limit=0.89:attack=1:release=50:level=false,aresample=48000" -c:a pcm_s24le $stem
	# mix xem: giọng + nhạc + SFX → limiter
	$au = "$w\out$o\_mix_full.wav"
	ffmpeg -v error -y -i $mixGN -i $raw -filter_complex "[0:a][1:a]amix=inputs=2:duration=first:normalize=0,aresample=192000,alimiter=limit=0.85:attack=1:release=60:level=false,aresample=48000[a]" -map "[a]" -c:a pcm_s24le $au
	& $py -I -X utf8 "$P\sfx_qc_muc.py" $mixGN $raw "$w\out$o\sfx_cue.csv" 0 "$w\out$o\_qc_muc.png"
	Copy-Item "$w\out$o\sfx_cue.csv" "$x\TRAM5_SFX-$o-$($TEN[$o])_cue.csv" -Force
	ffmpeg -v error -y -i $vid -i $au -map 0:v -map 1:a -vf "scale=720:1280,format=yuv420p" -c:v libx264 -crf 22 -preset medium -c:a aac -b:a 192k -movflags +faststart -shortest "$x\TRAM5_SFX-$o-$($TEN[$o])_ban-xem.mp4"
	"SFX $o xong"
}
Get-ChildItem $x -Filter "TRAM5_SFX*" | ForEach-Object { "{0}  {1:N1} MB" -f $_.Name, ($_.Length / 1MB) }
