param([string]$Dir,[string]$Out,[string]$TextFile)
# TYPE LAB cycle02: render Vietnamese test string from font FILES via GDI+ PrivateFontCollection (no install; per-process only)
Add-Type -AssemblyName System.Drawing
$cov = Get-Content -Raw -Encoding UTF8 (Join-Path $Dir '_coverage.json') | ConvertFrom-Json
$txt = (Get-Content -Raw -Encoding UTF8 $TextFile).Trim()
$rowH = 130; $W = 1900
$bmp = New-Object System.Drawing.Bitmap $W, ($rowH * $cov.Count + 20)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$g.Clear([System.Drawing.Color]::FromArgb(20,20,24))
$lab = New-Object System.Drawing.Font 'Arial', 16
$white = [System.Drawing.Brushes]::White; $gray=[System.Drawing.Brushes]::Gray
$y = 10; $log=@()
foreach ($r in $cov) {
  if ($r.err) { continue }
  $pfc = New-Object System.Drawing.Text.PrivateFontCollection
  $pfc.AddFontFile($r.local)
  $fam = $pfc.Families[0]
  $style = [System.Drawing.FontStyle]::Regular
  if (-not $fam.IsStyleAvailable($style)) { $style = [System.Drawing.FontStyle]::Italic }
  $f = New-Object System.Drawing.Font $fam, 54, $style, ([System.Drawing.GraphicsUnit]::Pixel)
  $g.DrawString(($r.label + '  [' + $fam.Name + ']  vi-missing ' + $r.viMissing + '/' + $r.viTotal), $lab, $gray, 10, $y)
  $g.DrawString($txt, $f, $white, 10, ($y + 28))
  $log += ($r.label + ' -> ' + $fam.Name + ' ' + $style)
  $y += $rowH
  $f.Dispose(); $pfc.Dispose()
}
$bmp.Save($Out, [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $bmp.Dispose()
$log -join '; '
