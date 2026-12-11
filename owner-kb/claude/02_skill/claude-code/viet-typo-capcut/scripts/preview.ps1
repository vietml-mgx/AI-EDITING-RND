# Render the rest state of each cluster from <staging>\preview.json with SFU Futura (approximation of CapCut).
# Output: <staging>\preview\cNN.png + sheet.png. Optional -Background <image> (e.g. a footage frame, 9:16).
param([Parameter(Mandatory)][string]$Staging, [string]$Background = '', [string]$BgVideo = '')   # -BgVideo: a render of the timeline -> real frame per cluster
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$pv = Get-Content (Join-Path $Staging 'preview.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$W = [int]$pv.canvas[0]; $H = [int]$pv.canvas[1]; $BL = [double]$pv.baseline; $LS = [double]$pv.letterSp
$out = Join-Path $Staging 'preview'; New-Item -ItemType Directory -Force $out | Out-Null
$pfc = New-Object System.Drawing.Text.PrivateFontCollection
$pfc.AddFontFile("$env:LOCALAPPDATA\Microsoft\Windows\Fonts\SFUFuturaRegular.TTF"); $fam = $pfc.Families[0]
$ASC = $fam.GetCellAscent(0) / $fam.GetEmHeight(0)
$fmt = [System.Drawing.StringFormat]::GenericTypographic
$fmt.FormatFlags = $fmt.FormatFlags -bor [System.Drawing.StringFormatFlags]::MeasureTrailingSpaces
$tmp = New-Object System.Drawing.Bitmap 8, 8; $mg = [System.Drawing.Graphics]::FromImage($tmp)
function Adv([string]$ch, [double]$em) { $f = New-Object System.Drawing.Font($fam, [single]$em, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel); $a = $mg.MeasureString($ch, $f, 100000, $fmt).Width; $f.Dispose(); $a }
function DrawPiece($g, $p) {
  $em = [double]$p.em; $chars = ([string]$p.text).ToCharArray(); $tot = 0.0
  foreach ($c in $chars) { $tot += (Adv ([string]$c) $em) - $LS * $em }
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $x = $W / 2 + [double]$p.x - $tot / 2; $base = $H / 2 + [double]$p.y + $BL * $em; $top = $base - $ASC * $em
  foreach ($c in $chars) { $path.AddString([string]$c, $fam, 0, [single]$em, (New-Object System.Drawing.PointF ([single]$x), ([single]$top)), $fmt); $x += (Adv ([string]$c) $em) - $LS * $em }
  if ($p.italic) { $mx = New-Object System.Drawing.Drawing2D.Matrix 1, 0, -0.2, 1, ([single](0.2 * $base)), 0; $path.Transform($mx) }   # CapCut italic ≈ 11° shear about the baseline
  $col = [System.Drawing.ColorTranslator]::FromHtml([string]$p.color)
  $g.FillPath((New-Object System.Drawing.SolidBrush $col), $path); $g.DrawPath((New-Object System.Drawing.Pen($col, [single]($em * 0.03))), $path)
}
$groups = $pv.items | Group-Object cluster | Sort-Object { [int]$_.Name }
foreach ($gr in $groups) {
  $bmp = New-Object System.Drawing.Bitmap $W, $H; $g = [System.Drawing.Graphics]::FromImage($bmp); $g.SmoothingMode = 'AntiAlias'
  $bgp = $null; if ($pv.bg) { $bgp = $pv.bg.($gr.Name) }
  if ($Background -and (Test-Path -LiteralPath $Background)) { $bgp = $Background }
  if ($BgVideo -and (Test-Path -LiteralPath $BgVideo)) {
    $tmid = [math]::Min((($gr.Group | Measure-Object at -Maximum).Maximum + 0.6), (($gr.Group | Measure-Object end -Minimum).Minimum - 0.05))
    $bgp = Join-Path $out ("bg{0:D2}.jpg" -f [int]$gr.Name)
    $env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [Environment]::GetEnvironmentVariable('Path', 'User')
    ffmpeg -hide_banner -loglevel error -y -ss $tmid -i $BgVideo -frames:v 1 -vf "scale=${W}:${H}" $bgp
  }
  if ($bgp -and (Test-Path -LiteralPath $bgp)) { $bg = [System.Drawing.Image]::FromFile($bgp); $g.DrawImage($bg, 0, 0, $W, $H); $bg.Dispose() } else { $g.Clear([System.Drawing.Color]::FromArgb(255, 35, 38, 45)) }
  $sp = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(200, 255, 60, 60)), 4
  $g.DrawLine($sp, 0, $H * 0.125, $W, $H * 0.125); $g.DrawLine($sp, 0, $H * 0.875, $W, $H * 0.875)
  foreach ($p in $gr.Group) { DrawPiece $g $p }
  $lab = New-Object System.Drawing.Font('Arial', 30); $t0 = ($gr.Group | Measure-Object at -Minimum).Minimum
  $g.DrawString(("#{0}  {1:N2}s" -f $gr.Name, $t0), $lab, [System.Drawing.Brushes]::Gray, 20, 20)
  $bmp.Save((Join-Path $out ("c{0:D2}.png" -f [int]$gr.Name)), [System.Drawing.Imaging.ImageFormat]::Png); $g.Dispose(); $bmp.Dispose()
}
$n = $groups.Count; $land = $W -gt $H; $cols = [math]::Min($(if ($land) { 3 } else { 6 }), $n); $rows = [math]::Ceiling($n / $cols)
$tw = if ($land) { 480 } else { 270 }; $th = [int]($tw * $H / $W)
$sheet = New-Object System.Drawing.Bitmap ($cols * ($tw + 4)), ($rows * ($th + 4)); $sg = [System.Drawing.Graphics]::FromImage($sheet); $sg.Clear([System.Drawing.Color]::Black)
$k = 0; foreach ($gr in $groups) { $im = [System.Drawing.Image]::FromFile((Join-Path $out ("c{0:D2}.png" -f [int]$gr.Name))); $sg.DrawImage($im, ($k % $cols) * ($tw + 4), [math]::Floor($k / $cols) * ($th + 4), $tw, $th); $im.Dispose(); $k++ }
$sheet.Save((Join-Path $out 'sheet.png'), [System.Drawing.Imaging.ImageFormat]::Png); $sg.Dispose(); $sheet.Dispose()
"preview: $n clusters -> $out\sheet.png"
