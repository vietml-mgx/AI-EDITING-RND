# READ-ONLY: contact sheets for learning. 1) a video sampled every N s (or at -At times); 2) one middle frame per media file.
param([string]$Video = '', [double]$Every = 2, [string[]]$Media = @(), [string]$Out, [int]$Cols = 9, [int]$TileW = 216, [double[]]$At = @())
$ErrorActionPreference = 'Stop'
$env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [Environment]::GetEnvironmentVariable('Path', 'User')
Add-Type -AssemblyName System.Drawing
New-Item -ItemType Directory -Force (Split-Path $Out) | Out-Null
function Compose($files, $labels) {
  $n = $files.Count; $rows = [math]::Ceiling($n / $Cols); $sheet = New-Object System.Drawing.Bitmap ($Cols * ($TileW + 3)), ($rows * ($TileW + 3))
  $g = [System.Drawing.Graphics]::FromImage($sheet); $g.Clear([System.Drawing.Color]::Black); $font = New-Object System.Drawing.Font('Arial', 9)
  for ($k = 0; $k -lt $n; $k++) {
    $x = ($k % $Cols) * ($TileW + 3); $y = [math]::Floor($k / $Cols) * ($TileW + 3)
    if (Test-Path -LiteralPath $files[$k]) { $im = [System.Drawing.Image]::FromFile($files[$k]); $s = [math]::Min($TileW / $im.Width, $TileW / $im.Height); $w = $im.Width * $s; $h = $im.Height * $s; $g.DrawImage($im, [single]($x + ($TileW - $w) / 2), [single]($y + ($TileW - $h) / 2), [single]$w, [single]$h); $im.Dispose() }
    else { $g.FillRectangle([System.Drawing.Brushes]::DarkRed, $x, $y, $TileW, $TileW) }
    $g.FillRectangle((New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(170, 0, 0, 0))), $x, $y + $TileW - 15, $TileW, 15)
    $g.DrawString($labels[$k], $font, [System.Drawing.Brushes]::White, $x + 2, $y + $TileW - 15)
  }
  $sheet.Save($Out, [System.Drawing.Imaging.ImageFormat]::Png); $g.Dispose(); $sheet.Dispose()
}
$tmp = Join-Path (Split-Path $Out) ('_tiles_' + [guid]::NewGuid().ToString('N').Substring(0, 6)); New-Item -ItemType Directory -Force $tmp | Out-Null
$files = @(); $labels = @()
if ($Video) {
  $dur = [double](ffprobe -v error -show_entries format=duration -of csv=p=0 $Video)
  $times = if ($At.Count) { $At } else { @(for ($t = 0; $t -lt $dur; $t += $Every) { $t }) }
  $i = 0
  foreach ($t in $times) { $i++; $f = Join-Path $tmp ('t{0:D3}.jpg' -f $i); ffmpeg -hide_banner -loglevel error -y -ss $t -i $Video -frames:v 1 -vf "scale=${TileW}:${TileW}:force_original_aspect_ratio=decrease" $f; $files += $f; $labels += ('{0:N1}s' -f $t) }
} else {
  $i = 0
  foreach ($m in $Media) {
    $i++; $f = Join-Path $tmp ('t{0:D3}.jpg' -f $i)
    $isImg = $m -match '\.(png|jpg|jpeg|webp|image)$'
    $ss = if ($isImg) { 0 } else { [double](ffprobe -v error -show_entries format=duration -of csv=p=0 $m) / 2 }
    ffmpeg -hide_banner -loglevel error -y -ss $ss -i $m -frames:v 1 -vf "scale=${TileW}:${TileW}:force_original_aspect_ratio=decrease" $f
    $files += $f; $name = [IO.Path]::GetFileNameWithoutExtension($m); if ($name.Length -gt 30) { $name = $name.Substring(0, 30) }; $labels += "$i $name"
  }
}
Compose $files $labels
Remove-Item $tmp -Recurse -Force -Confirm:$false
"sheet: $Out ($($files.Count) tiles)"
