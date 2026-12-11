<#
.SYNOPSIS
  Measure-Loudness.ps1 - Do loudness (integrated LUFS, true peak, LRA, short-term max) cua file audio/video. CHI DOC, khong ghi file media.

.DESCRIPTION
  Purpose : Dong goi lenh do LUFS cua SOUND LAB (research\2026-12-11_cycle01-sfx-loudness\README.md muc 5.1)
            thanh 1 script an toan, tra ve 1 dong ket qua / file (+ tuy chon CSV) va PASS/FAIL theo chuan nha.
  Inputs  : -Path  mot hoac nhieu file audio/video (wav, mp3, m4a, mp4, mov, mkv...). Duong dan co '&' (vd "r&d") van chay.
  Outputs : Object PowerShell moi file: File, Ffmpeg, Engine, IntegratedLUFS, TruePeakDBTP, LRA, ShortTermMaxLUFS,
            MomentaryMaxLUFS, Target, Pass, Note. Tuy chon -CsvPath ghi CSV (khong ghi de neu khong co -Force).
  Engines : loudnorm  (luon co trong ffmpeg ban Remotion n7.1)   -> I, TP, LRA
            ebur128   (chi co o ffmpeg ban day du, vd ffmpeg 8.1 kem Topaz Video) -> them Short-term max, Momentary max
  Dependencies (da kiem tren may lab 2026-12-11):
            Windows PowerShell 5.1; ffmpeg n7.1 (Remotion compositor, D:\EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu\...)
            hoac ffmpeg 8.1 (C:\Program Files\Topaz Labs LLC\Topaz Video\ffmpeg.exe, signed Topaz Labs LLC).
            Thu tu tim ffmpeg: -FfmpegPath > $env:FFMPEG_PATH > ffmpeg tren PATH > Topaz 8.1 > Remotion n7.1.
  Usage   :
    .\Measure-Loudness.ps1 -Path 'D:\exports\reel.mp4'
    .\Measure-Loudness.ps1 -Path (Get-ChildItem 'D:\exports\*.mp4').FullName -CsvPath .\loudness.csv
    .\Measure-Loudness.ps1 -Path .\a.wav -Engine loudnorm -FfmpegPath 'D:\...\ffmpeg.exe'
    .\Measure-Loudness.ps1 -SelfTest     # tu tao sine trong %TEMP%, do, xoa file tam cua chinh no
    Luu y: nhieu file cung luc -> goi trong PowerShell (& .\Measure-Loudness.ps1 -Path $a,$b). Che do 'powershell -File' KHONG nhan mang cho -Path.
  Known limitations:
    - loudnorm khong cho Short-term max; can ffmpeg co ebur128.
    - ffmpeg Topaz build ghi '--disable-decoder=h264/hevc': do AUDIO trong mp4 van duoc (script dung -vn),
      nhung KHONG dung ban nay de giai ma hinh H.264/HEVC.
    - Ban Remotion khong decode moi codec (vd khong co pcm_alaw, dts...). Gap loi 'Decoder not found' thi doi -FfmpegPath.
    - Integrated duoi -70 LUFS (im lang) ffmpeg tra -inf / -70; script bao Note.
    - Chuan PASS mac dinh = chuan nha cua owner (-14 LUFS +-0.5, TP <= -1.0 dBTP), muc L1, KHONG phai chuan nen tang.
  Safety  : Khong cai gi, khong sua/xoa file dau vao. Lenh ffmpeg luon xuat ra '-f null -' (khong ghi file).
            Chi -SelfTest tao 1 file wav tam trong %TEMP%\measure-loudness-selftest-<guid>.wav va xoa dung file do.
  Author  : PIPELINE ENGINEER, 2026-12-11. Version 1.0.
#>
[CmdletBinding()]
param(
  [Parameter(Position=0)][string[]]$Path,
  [string]$FfmpegPath,
  [ValidateSet('auto','loudnorm','ebur128')][string]$Engine = 'auto',
  [double]$TargetLUFS = -14.0,
  [double]$ToleranceLU = 0.5,
  [double]$MaxTruePeak = -1.0,
  [string]$CsvPath,
  [switch]$Force,
  [switch]$SelfTest
)
Set-StrictMode -Version 2
$ErrorActionPreference = 'Stop'
$inv = [Globalization.CultureInfo]::InvariantCulture

function Find-Ffmpeg {
  param([string]$Explicit)
  $cands = @()
  if ($Explicit) { $cands += $Explicit }
  if ($env:FFMPEG_PATH) { $cands += $env:FFMPEG_PATH }
  $onPath = Get-Command ffmpeg -ErrorAction SilentlyContinue | Select-Object -First 1
  if ($onPath) { $cands += $onPath.Source }
  $cands += 'C:\Program Files\Topaz Labs LLC\Topaz Video\ffmpeg.exe'
  $cands += 'D:\EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu\node_modules\@remotion\compositor-win32-x64-msvc\ffmpeg.exe'
  foreach ($c in $cands) { if ($c -and (Test-Path -LiteralPath $c -PathType Leaf)) { return $c } }
  throw 'Khong tim thay ffmpeg. Dung -FfmpegPath hoac dat $env:FFMPEG_PATH.'
}

function Invoke-Ff {
  param([string]$Exe, [string[]]$ArgList)
  # Chay ffmpeg, bat stderr (ffmpeg in ket qua do vao stderr). Tra ve @{Code; Err}
  $psi = New-Object System.Diagnostics.ProcessStartInfo
  $psi.FileName = $Exe
  $psi.Arguments = ($ArgList | ForEach-Object { if ($_ -match '[\s"&|]') { '"' + ($_ -replace '"','\"') + '"' } else { $_ } }) -join ' '
  $psi.UseShellExecute = $false
  $psi.RedirectStandardError = $true
  $psi.RedirectStandardOutput = $true
  $psi.CreateNoWindow = $true
  $p = [System.Diagnostics.Process]::Start($psi)
  $errTask = $p.StandardError.ReadToEndAsync()
  $null = $p.StandardOutput.ReadToEnd()
  $p.WaitForExit()
  return @{ Code = $p.ExitCode; Err = $errTask.Result }
}

function Measure-One {
  param([string]$Exe, [string]$File, [string]$UseEngine)
  $res = [ordered]@{ File = $File; Ffmpeg = $Exe; Engine = $UseEngine; IntegratedLUFS = $null; TruePeakDBTP = $null; LRA = $null;
                     ShortTermMaxLUFS = $null; MomentaryMaxLUFS = $null; Target = ('{0} LUFS +-{1}, TP<={2}' -f $TargetLUFS,$ToleranceLU,$MaxTruePeak); Pass = $false; Note = '' }
  if (-not (Test-Path -LiteralPath $File -PathType Leaf)) { $res.Note = 'File khong ton tai'; return [pscustomobject]$res }

  # 1) loudnorm (co o moi ban) -> I, TP, LRA
  $r = Invoke-Ff -Exe $Exe -ArgList @('-hide_banner','-nostats','-i',$File,'-vn','-af','loudnorm=I=-14:TP=-1.0:LRA=11:print_format=json','-f','null','-')
  if ($r.Code -ne 0) { $res.Note = 'ffmpeg loi (exit ' + $r.Code + '): ' + (($r.Err -split "\r?\n" | Where-Object { $_ } | Select-Object -Last 2) -join ' / '); return [pscustomobject]$res }
  $m = [regex]::Match($r.Err, '\{[^{}]*"input_i"[^{}]*\}')
  if (-not $m.Success) { $res.Note = 'Khong doc duoc JSON loudnorm'; return [pscustomobject]$res }
  $j = $m.Value | ConvertFrom-Json
  foreach ($k in @(@('IntegratedLUFS','input_i'),@('TruePeakDBTP','input_tp'),@('LRA','input_lra'))) {
    $v = 0.0
    if ([double]::TryParse([string]$j.($k[1]), [Globalization.NumberStyles]::Float, $inv, [ref]$v)) { $res[$k[0]] = [math]::Round($v,2) } else { $res.Note += ($k[1] + '=' + $j.($k[1]) + '; ') }
  }

  # 2) ebur128 (neu co) -> Short-term max, Momentary max (log 10 lan/giay)
  if ($UseEngine -eq 'ebur128') {
    $r2 = Invoke-Ff -Exe $Exe -ArgList @('-hide_banner','-nostats','-i',$File,'-vn','-af','ebur128=peak=true:framelog=info','-f','null','-')
    if ($r2.Code -eq 0) {
      $sMax = [double]::NegativeInfinity; $mMax = [double]::NegativeInfinity
      foreach ($mm in [regex]::Matches($r2.Err, 'M:\s*(-?[\d\.]+|-inf)\s+S:\s*(-?[\d\.]+|-inf)')) {
        $mv = 0.0; $sv = 0.0
        if ([double]::TryParse($mm.Groups[1].Value, [Globalization.NumberStyles]::Float, $inv, [ref]$mv) -and $mv -gt $mMax) { $mMax = $mv }
        if ([double]::TryParse($mm.Groups[2].Value, [Globalization.NumberStyles]::Float, $inv, [ref]$sv) -and $sv -gt $sMax) { $sMax = $sv }
      }
      if ($sMax -gt -200) { $res.ShortTermMaxLUFS = [math]::Round($sMax,1) }
      if ($mMax -gt -200) { $res.MomentaryMaxLUFS = [math]::Round($mMax,1) }
      # Kiem cheo: Integrated theo ebur128 (summary)
      $ie = [regex]::Matches($r2.Err, '(?m)^\s*I:\s*(-?[\d\.]+)\s*LUFS')
      if ($ie.Count -gt 0) { $res.Note += ('ebur128 I=' + $ie[$ie.Count-1].Groups[1].Value + ' LUFS; ') }
      # Ghi chu: S chi co gia tri sau 3 s dau; file < 3 s thi S max khong dang tin
    } else { $res.Note += 'ebur128 loi; ' }
  }

  if ($res.IntegratedLUFS -ne $null -and $res.TruePeakDBTP -ne $null) {
    $res.Pass = ([math]::Abs($res.IntegratedLUFS - $TargetLUFS) -le $ToleranceLU) -and ($res.TruePeakDBTP -le $MaxTruePeak)
    if ($res.IntegratedLUFS -le -70) { $res.Note += 'Gan nhu im lang (<= -70 LUFS); ' }
  }
  return [pscustomobject]$res
}

$ff = Find-Ffmpeg -Explicit $FfmpegPath
$hasEbu = ((& $ff -hide_banner -filters 2>$null) -match '\sebur128\s').Count -gt 0
$useEngine = switch ($Engine) {
  'auto'     { if ($hasEbu) { 'ebur128' } else { 'loudnorm' } }
  'ebur128'  { if (-not $hasEbu) { throw "ffmpeg nay ($ff) khong co filter ebur128. Dung -Engine loudnorm hoac -FfmpegPath ban day du." }; 'ebur128' }
  default    { 'loudnorm' }
}
Write-Verbose "ffmpeg: $ff | engine: $useEngine"

if ($SelfTest) {
  # Tao sine 1 kHz stereo 20 s o -23 dBFS (ky vong -23.0 LUFS +-0.1 theo EBU Tech 3341 case 1 - xem README)
  $tmp = Join-Path $env:TEMP ('measure-loudness-selftest-' + [guid]::NewGuid().ToString('N') + '.wav')
  try {
    $g = Invoke-Ff -Exe $ff -ArgList @('-hide_banner','-nostats','-y','-f','lavfi','-i','sine=frequency=1000:duration=20:sample_rate=48000','-af','volume=-4.9382dB,pan=stereo|c0=c0|c1=c0','-c:a','pcm_s24le',$tmp)
    if ($g.Code -ne 0) { throw 'SelfTest: khong tao duoc sine' }
    $o = Measure-One -Exe $ff -File $tmp -UseEngine $useEngine
    $o | Add-Member -NotePropertyName SelfTestPass -NotePropertyValue ([math]::Abs($o.IntegratedLUFS - (-23.0)) -le 0.1) -Force
    $o
  } finally { if (Test-Path -LiteralPath $tmp) { Remove-Item -LiteralPath $tmp -Force } }
  return
}

if (-not $Path) { throw 'Can -Path <file> (hoac -SelfTest).' }
$all = foreach ($p in $Path) { Measure-One -Exe $ff -File $p -UseEngine $useEngine }
if ($CsvPath) {
  if ((Test-Path -LiteralPath $CsvPath) -and -not $Force) { throw "CSV da ton tai: $CsvPath (dung -Force de ghi de)." }
  $all | Export-Csv -LiteralPath $CsvPath -NoTypeInformation -Encoding UTF8
}
$all
