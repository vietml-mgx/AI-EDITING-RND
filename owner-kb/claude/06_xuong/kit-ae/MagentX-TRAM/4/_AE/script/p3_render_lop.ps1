# TRAM 4 · render 1 lớp tách (ProRes 4444 + alpha premultiplied, template "High Quality with Alpha") theo 2 nửa rồi ghép -c copy
# Tắt AE GUI trước (_luu_tat_ae.jsx). Dùng: .\p3_render_lop.ps1 -Comp "P3_FINAL · UI" -Ten "TRAM4_P3-lan9_LOP-UI-tren-dau_prores4444-alpha" -Dir "C:\Users\ceomg\viet-work\tram4\lan9\ui_render"
param([string]$Comp, [string]$Ten, [string]$Dir)
$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')
New-Item -ItemType Directory -Force $Dir | Out-Null
$ar = "C:\Program Files\Adobe\Adobe After Effects 2027\Support Files\aerender.exe"; $proj = "G:\Duc Viet\MagentX\TRAM\4\_AE\TRAM4.aep"
$K = @(@(0, 815), @(816, 1631))
for ($i = 0; $i -lt $K.Count; $i++) {
	$o = "$Dir\k$i.mov"; $ok = $false; $t0 = Get-Date
	for ($try = 1; $try -le 3 -and -not $ok; $try++) {
		Remove-Item $o -ErrorAction SilentlyContinue
		& $ar -project $proj -comp $Comp -s $K[$i][0] -e $K[$i][1] -RStemplate "Best Settings" -OMtemplate "High Quality with Alpha" -mem_usage 40 60 -output $o *> "$Dir\k$i.log"
		$ok = (Test-Path $o) -and -not (Select-String -Path "$Dir\k$i.log" -Pattern "unexpected error" -Quiet)
		"khuc $i lan $try ok=$ok · " + [int]((Get-Date) - $t0).TotalSeconds + " s"
	}
}
$list = @(); for ($i = 0; $i -lt $K.Count; $i++) { $list += "file '$("$Dir\k$i.mov" -replace '\\','/')'" }
[IO.File]::WriteAllLines("$Dir\list.txt", $list)
ffmpeg -v error -y -f concat -safe 0 -i "$Dir\list.txt" -c copy "$Dir\$Ten.mov"
ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,profile,pix_fmt,width,height,r_frame_rate,nb_frames -show_entries format=duration,size -of compact=p=0 "$Dir\$Ten.mov"
