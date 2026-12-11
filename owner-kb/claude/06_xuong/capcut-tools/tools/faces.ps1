# READ-ONLY: detect face boxes over time with the built-in Windows face detector (WinRT, no install).
# Output JSON: [{t, faces:[{x,y,w,h}]}] with x,y,w,h as FRACTIONS of the frame (top-left origin).
# Usage: powershell -File faces.ps1 -Video <file> -Out faces.json [-Step 0.25] [-Width 640]
param([Parameter(Mandatory)][string]$Video, [Parameter(Mandatory)][string]$Out, [double]$Step = 0.25, [int]$Width = 640)
$ErrorActionPreference = 'Stop'
$env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [Environment]::GetEnvironmentVariable('Path', 'User')
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Media.FaceAnalysis.FaceDetector, Windows.Media.FaceAnalysis, ContentType = WindowsRuntime]
$null = [Windows.Graphics.Imaging.BitmapDecoder, Windows.Graphics.Imaging, ContentType = WindowsRuntime]
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
$asTaskGeneric = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
function Await($op, [Type]$t) { $task = $asTaskGeneric.MakeGenericMethod($t).Invoke($null, @($op)); $task.Wait(-1) | Out-Null; $task.Result }
$detector = Await ([Windows.Media.FaceAnalysis.FaceDetector]::CreateAsync()) ([Windows.Media.FaceAnalysis.FaceDetector])
$fmt = [Windows.Graphics.Imaging.BitmapPixelFormat]::Gray8
$tmp = Join-Path ([IO.Path]::GetTempPath()) ('faces_' + [guid]::NewGuid().ToString('N').Substring(0, 6)); New-Item -ItemType Directory -Force $tmp | Out-Null
$fps = 1 / $Step
ffmpeg -hide_banner -loglevel error -y -i $Video -vf "fps=$fps,scale=${Width}:-2" (Join-Path $tmp 'f%05d.png')
$res = @()
$files = Get-ChildItem $tmp -Filter 'f*.png' | Sort-Object Name
foreach ($f in $files) {
  $i = [int]($f.BaseName.Substring(1)) - 1; $t = [math]::Round($i * $Step, 3)
  $sf = Await ([Windows.Storage.StorageFile]::GetFileFromPathAsync($f.FullName)) ([Windows.Storage.StorageFile])
  $stream = Await ($sf.OpenAsync([Windows.Storage.FileAccessMode]::Read)) ([Windows.Storage.Streams.IRandomAccessStream])
  $dec = Await ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($stream)) ([Windows.Graphics.Imaging.BitmapDecoder])
  $bmp = Await ($dec.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
  $gray = [Windows.Graphics.Imaging.SoftwareBitmap]::Convert($bmp, $fmt)
  $faces = Await ($detector.DetectFacesAsync($gray)) ([System.Collections.Generic.IList[Windows.Media.FaceAnalysis.DetectedFace]])
  $W = $gray.PixelWidth; $H = $gray.PixelHeight
  $list = @(); foreach ($fc in $faces) { $b = $fc.FaceBox; $list += [pscustomobject]@{ x = [math]::Round($b.X / $W, 4); y = [math]::Round($b.Y / $H, 4); w = [math]::Round($b.Width / $W, 4); h = [math]::Round($b.Height / $H, 4) } }
  $res += [pscustomobject]@{ t = $t; faces = $list }
  $stream.Dispose(); $bmp.Dispose(); $gray.Dispose()
}
Remove-Item $tmp -Recurse -Force -Confirm:$false
$res | ConvertTo-Json -Depth 4 -Compress | Out-File $Out -Encoding utf8
"faces: $($res.Count) frames, with face: $(@($res | Where-Object { $_.faces.Count -gt 0 }).Count) -> $Out"
