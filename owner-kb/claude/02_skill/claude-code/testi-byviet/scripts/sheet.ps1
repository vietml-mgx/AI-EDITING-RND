# READ-ONLY helper: compose jpg frames of a folder into contact sheets (labels = file base name)
#   sheet.ps1 -Dir <folder> -Out <prefix> [-Cols 6] [-TileW 220] [-PerSheet 24] [-Match '^\d{3}_\d\.jpg$']
param([string]$Dir, [string]$Out, [int]$Cols = 6, [int]$TileW = 220, [int]$PerSheet = 24, [string]$Match = '^\d{3}_\d\.jpg$')
Add-Type -AssemblyName System.Drawing
$files = @(Get-ChildItem -LiteralPath $Dir -Filter '*.jpg' | Where-Object { $_.Name -match $Match } | Sort-Object Name)
$probe = [System.Drawing.Image]::FromFile($files[0].FullName); $TileH = [int]($TileW * $probe.Height / $probe.Width); $probe.Dispose()
if ($TileH -gt 2 * $TileW) { $TileH = 2 * $TileW }
$font = New-Object System.Drawing.Font('Arial', 11, [System.Drawing.FontStyle]::Bold)
$n = 0
for ($start = 0; $start -lt $files.Count; $start += $PerSheet) {
  $chunk = @($files[$start..([math]::Min($start + $PerSheet, $files.Count) - 1)])
  $rows = [math]::Ceiling($chunk.Count / $Cols)
  $W = [int]($Cols * ($TileW + 4)); $H = [int]($rows * ($TileH + 20))
  $bmp = New-Object System.Drawing.Bitmap -ArgumentList $W, $H
  $g = [System.Drawing.Graphics]::FromImage($bmp); $g.Clear([System.Drawing.Color]::Black)
  for ($k = 0; $k -lt $chunk.Count; $k++) {
    $im = [System.Drawing.Image]::FromFile($chunk[$k].FullName)
    $x = ($k % $Cols) * ($TileW + 4); $y = [math]::Floor($k / $Cols) * ($TileH + 20)
    $s = [math]::Min($TileW / $im.Width, $TileH / $im.Height)
    $g.DrawImage($im, [single]($x + ($TileW - $im.Width * $s) / 2), [single]($y + 18), [single]($im.Width * $s), [single]($im.Height * $s))
    $g.DrawString($chunk[$k].BaseName, $font, [System.Drawing.Brushes]::Yellow, [single]$x, [single]$y)
    $im.Dispose()
  }
  $n++; $bmp.Save("$Out`_$n.jpg", [System.Drawing.Imaging.ImageFormat]::Jpeg); $g.Dispose(); $bmp.Dispose()
}
"$($files.Count) frames -> $n sheets"
