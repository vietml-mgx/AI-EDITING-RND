# Ghép BẢN XEM THỬ (1080×1920) bằng ffmpeg đúng như cách Việt sẽ xếp lớp trong CapCut:
#   cat_tho (footage gốc) → B-roll hook (nếu có) → lớp chữ ProRes 4444 → các đoạn MG / B-roll full khung → tiếng.
# Dùng: ghep.ps1 -Out <file.mp4> -Audio <wav> [-HookBroll <mov>] [-NoMG]
param([string]$Out, [string]$Audio, [string]$HookBroll = "", [switch]$NoMG)
$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')
$W = "C:\Users\ceomg\AppData\Local\Temp\viet-tram-work"
$seg = @(@("MG1",252,322), @("MG2",591,812), @("MG3",918,1108), @("MG4",1171,1264), @("BR1",1326,1402), @("MG5",1402,1468))
$in = @("-i", "G:\Duc Viet\MagentX\TRAM\2\cat_tho.mp4"); $fc = "[0:v]scale=1080:1920:flags=lanczos[b0]"; $idx = 1; $cur = "b0"
if ($HookBroll) {   # B-roll hook nằm DƯỚI lớp chữ (frame 26–53)
	$in += @("-i", $HookBroll); $a = 26 / 30; $b = (53 - 0.5) / 30
	$fc += ";[$($idx):v]scale=1080:1920,tpad=stop_mode=clone:stop_duration=0.5,setpts=PTS+$a/TB[h];[$cur][h]overlay=enable='between(t,$a,$b)':eof_action=pass[b1]"; $cur = "b1"; $idx++
}
$in += @("-i", "$W\p2\P2_chu_1080.mov"); $fc += ";[$cur][$($idx):v]overlay=alpha=premultiplied:format=auto[v0]"; $idx++; $k = 0
if (-not $NoMG) {
	foreach ($s in $seg) {   # tpad: giữ khung cuối thêm 0,5 s để khung cuối của đoạn không bị rớt ở mép (enable mới là thứ quyết định lúc tắt)
		$in += @("-i", "$W\p3\$($s[0])_1080.mov"); $a = $s[1] / 30; $b = ($s[2] - 0.5) / 30
		$fc += ";[$($idx):v]tpad=stop_mode=clone:stop_duration=0.5,setpts=PTS+$a/TB[m$k];[v$k][m$k]overlay=enable='between(t,$a,$b)':eof_action=pass[v$($k + 1)]"; $k++; $idx++
	}
}
$fc += ";[v$k]format=yuv420p[v]"
ffmpeg -v error -y @in -i $Audio -filter_complex $fc -map "[v]" -map "$($idx):a" -c:v libx264 -crf 18 -preset fast -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 256k -movflags +faststart -t 55.833 $Out
$nhe = $Out -replace '\.mp4$', '_nhe.mp4'
ffmpeg -v error -y -i $Out -vf "scale=720:1280" -c:v libx264 -crf 24 -preset medium -c:a aac -b:a 192k -movflags +faststart $nhe
"xong: $Out ($([math]::Round((Get-Item $Out).Length/1MB,1)) MB) + ban nhe ($([math]::Round((Get-Item $nhe).Length/1MB,1)) MB)"
