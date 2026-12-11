<#
Render-ViSpecimen.ps1 — vẽ câu thử tiếng Việt bằng font từ FILE (PrivateFontCollection, không cài font) → PNG để nhìn dấu.
PURPOSE : bước "nhìn" sau vi-font-check.js (cmap đủ chưa chắc dấu đặt đúng). Gói lại tool_render-vi-specimen.ps1 của TYPE LAB.
INPUTS  : -Fonts <file1,file2,...> -Out <png> [-Text "..."] [-SizePx 54]
OUTPUTS : PNG, mỗi font 1 dòng: nhãn (tên file + family) + câu thử.
DEPENDS : Windows PowerShell 5.1, System.Drawing (GDI+). Không cần mạng.
USAGE   : powershell -ExecutionPolicy Bypass -File Render-ViSpecimen.ps1 -Fonts C:\Windows\Fonts\arial.ttf -Out D:\...\specimen.png
LIMITS  : GDI+ không hỗ trợ trục variable font (chỉ instance mặc định) và không shaping OpenType đầy đủ → ảnh là kiểm tra thô;
          kết quả cuối phải xem trong NLE/CapCut. Font OTF-CFF có thể không nạp được bằng GDI+.
#>
param([Parameter(Mandatory)][string[]]$Fonts, [Parameter(Mandatory)][string]$Out,
      [string]$Text = 'Tiếng Việt: Ừ, Ở Đâu Đó? Quỳnh Hương ơi — ằ ẳ ẵ ặ ấ ầ ẩ ẫ ậ ệ ể ễ ộ ổ ỗ ợ ở ỡ ự ử ữ ỳ ỷ ỹ ỵ',
      [int]$SizePx = 54)
Add-Type -AssemblyName System.Drawing
$Fonts = @($Fonts | ForEach-Object { $_ -split ',' } | Where-Object { $_ })   # -File passes arrays as one comma string
$rowH = [int]($SizePx * 2.4); $W = 2000
$bmp = New-Object System.Drawing.Bitmap $W, ($rowH * $Fonts.Count + 20)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$g.Clear([System.Drawing.Color]::FromArgb(20,20,24))
$lab = New-Object System.Drawing.Font 'Arial', 16
$y = 10; $log = @()
foreach ($f in $Fonts) {
  try {
    $pfc = New-Object System.Drawing.Text.PrivateFontCollection
    $pfc.AddFontFile($f); $fam = $pfc.Families[0]
    $style = [System.Drawing.FontStyle]::Regular
    if (-not $fam.IsStyleAvailable($style)) { $style = [System.Drawing.FontStyle]::Italic }
    $font = New-Object System.Drawing.Font $fam, $SizePx, $style, ([System.Drawing.GraphicsUnit]::Pixel)
    $g.DrawString(((Split-Path $f -Leaf) + '  [' + $fam.Name + ']'), $lab, [System.Drawing.Brushes]::Gray, 10, $y)
    $g.DrawString($Text, $font, [System.Drawing.Brushes]::White, 10, ($y + 26))
    $log += "$((Split-Path $f -Leaf)) -> $($fam.Name) $style"
    $font.Dispose(); $pfc.Dispose()
  } catch { $log += "$f -> ERROR $($_.Exception.Message)" }
  $y += $rowH
}
$bmp.Save($Out, [System.Drawing.Imaging.ImageFormat]::Png); $g.Dispose(); $bmp.Dispose()
$log -join [Environment]::NewLine
