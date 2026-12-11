<#
 limiter-test.ps1 - SOUND LAB, 2026-12-11 (cycle02). Thu dua 1 file nhac len -14 LUFS / -1 dBTP bang alimiter (ffmpeg Topaz 8.1).
 KHONG sua file goc: chi doc -Src, ghi ket qua vao -OutDir (Download Vault). Chay:
   powershell -NoProfile -ExecutionPolicy Bypass -File .\limiter-test.ps1
 (-ExecutionPolicy Bypass chi co hieu luc cho tien trinh nay, khong doi cau hinh may.)
#>
param(
  [string]$Src = 'D:\claude\06_xuong\viet-motion\public\mv\magentx-mv.wav',
  [string]$OutDir = 'D:\r&d OpenClaw\EDITING LAB\04_SOUND-LAB\2026-12-11_cycle02-sound-cards\03_audio',
  [string]$Ff = 'C:\Program Files\Topaz Labs LLC\Topaz Video\ffmpeg.exe',
  [double]$Target = -14.0
)
$ErrorActionPreference = 'Stop'
$inv = [Globalization.CultureInfo]::InvariantCulture
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

function Run-Ff([string[]]$a) {
  $psi = New-Object System.Diagnostics.ProcessStartInfo
  $psi.FileName = $Ff
  $psi.Arguments = ($a | ForEach-Object { if ($_ -match '[\s"&|]') { '"' + $_ + '"' } else { $_ } }) -join ' '
  $psi.UseShellExecute = $false; $psi.RedirectStandardError = $true; $psi.RedirectStandardOutput = $true; $psi.CreateNoWindow = $true
  $p = [System.Diagnostics.Process]::Start($psi); $e = $p.StandardError.ReadToEndAsync(); $null = $p.StandardOutput.ReadToEnd(); $p.WaitForExit()
  if ($p.ExitCode -ne 0) { throw ("ffmpeg exit " + $p.ExitCode + ": " + (($e.Result -split [char]10 | Select-Object -Last 3) -join ' ')) }
  return $e.Result
}
function Get-Lufs([string]$f) {
  $err = Run-Ff @('-hide_banner','-nostats','-i',$f,'-af','ebur128=peak=true:framelog=info','-f','null','-')
  $I = [regex]::Matches($err,'(?m)^\s*I:\s*(-?[\d\.]+)\s*LUFS'); $L = [regex]::Matches($err,'(?m)^\s*LRA:\s*(-?[\d\.]+)\s*LU'); $P = [regex]::Matches($err,'(?m)^\s*Peak:\s*(-?[\d\.]+|-inf)\s*dBFS')
  $sMax = -999.0; $mMax = -999.0
  foreach ($mm in [regex]::Matches($err, 'M:\s*(-?[\d\.]+)\s+S:\s*(-?[\d\.]+)')) { $mv=[double]::Parse($mm.Groups[1].Value,$inv); $sv=[double]::Parse($mm.Groups[2].Value,$inv); if($mv -gt $mMax){$mMax=$mv}; if($sv -gt $sMax){$sMax=$sv} }
  $ln = Run-Ff @('-hide_banner','-nostats','-i',$f,'-af','loudnorm=I=-14:TP=-1:LRA=11:print_format=json','-f','null','-')
  $j = ([regex]::Match($ln,'\{[^{}]*"input_i"[^{}]*\}').Value | ConvertFrom-Json)
  [pscustomobject]@{ I_ebur128=[double]::Parse($I[$I.Count-1].Groups[1].Value,$inv); LRA_ebur128=[double]::Parse($L[$L.Count-1].Groups[1].Value,$inv); TP_ebur128=$P[$P.Count-1].Groups[1].Value; ShortTermMax=$sMax; MomentaryMax=$mMax; I_loudnorm=[double]$j.input_i; TP_loudnorm=[double]$j.input_tp; LRA_loudnorm=[double]$j.input_lra }
}

$srcM = Get-Lufs $Src
$rows = @([pscustomobject]@{ Variant='00_source'; GainDb=0; Chain='(none)'; Iter=0; File=$Src; M=$srcM })

# limit -1 dBFS = 0.891251 ; -1.5 dBFS = 0.841395
$variants = @(
  @{ Name='A_plain-gain'; Tpl='volume=GdB' },
  @{ Name='B_alimiter-1dB_no-oversample'; Tpl='volume=GdB,alimiter=limit=0.891251:level=0:attack=5:release=50' },
  @{ Name='C_alimiter-1dB_os4x'; Tpl='aresample=176400,volume=GdB,alimiter=limit=0.891251:level=0:attack=5:release=50,aresample=44100' },
  @{ Name='D_alimiter-1.5dB_os4x'; Tpl='aresample=176400,volume=GdB,alimiter=limit=0.841395:level=0:attack=5:release=50,aresample=44100' },
  @{ Name='E_alimiter-default-level-on'; Tpl='volume=GdB,alimiter=limit=0.891251:attack=5:release=50' }
)
foreach ($v in $variants) {
  $g = $Target - $srcM.I_ebur128
  $iters = 4; if ($v.Name -like 'A_*' -or $v.Name -like 'E_*') { $iters = 1 }
  for ($k = 1; $k -le $iters; $k++) {
    $out = Join-Path $OutDir ("2026-12-11_derived_sound-lab_magentx-mv_" + $v.Name + ".wav")
    $chain = $v.Tpl.Replace('volume=GdB', ('volume=' + $g.ToString('0.00',$inv) + 'dB'))
    $null = Run-Ff @('-hide_banner','-nostats','-y','-i',$Src,'-af',$chain,'-c:a','pcm_s24le',$out)
    $m = Get-Lufs $out
    $rows += [pscustomobject]@{ Variant=$v.Name; GainDb=[math]::Round($g,2); Chain=$chain; Iter=$k; File=$out; M=$m }
    if ([math]::Abs($m.I_ebur128 - $Target) -le 0.1) { break }
    $g = $g + ($Target - $m.I_ebur128)
  }
}
$rows | ForEach-Object { [pscustomobject]@{ Variant=$_.Variant; Iter=$_.Iter; GainDb=$_.GainDb; I_ebur128=$_.M.I_ebur128; I_loudnorm=$_.M.I_loudnorm; TP_ebur128=$_.M.TP_ebur128; TP_loudnorm=$_.M.TP_loudnorm; LRA_ebur128=$_.M.LRA_ebur128; LRA_loudnorm=$_.M.LRA_loudnorm; S_max=$_.M.ShortTermMax; M_max=$_.M.MomentaryMax; Chain=$_.Chain; File=$_.File } } | ConvertTo-Json -Depth 4
