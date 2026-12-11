<#
 duck-test.ps1 - SOUND LAB, 2026-12-11 (cycle02). Do do duck THUC TE cua sidechaincompress (ffmpeg Topaz 8.1) tren tin hieu tong hop.
 Nhac gia = sine 500 Hz bien do 0.1 (-20 dBFS dinh, -23 dBFS RMS). Giong gia = sine 1 kHz (hoac pink noise) bat o 1-3 s, 5-7 s, 9-11 s.
 Do RMS cua NHAC SAU DUCK theo cua so 10 ms (astats reset moi frame 480 mau @48 kHz).
 Chay: powershell -NoProfile -ExecutionPolicy Bypass -File .\duck-test.ps1
#>
param(
  [string]$OutDir = 'D:\r&d OpenClaw\EDITING LAB\04_SOUND-LAB\2026-12-11_cycle02-sound-cards\03_audio',
  [string]$Ff = 'C:\Program Files\Topaz Labs LLC\Topaz Video\ffmpeg.exe'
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
  if ($p.ExitCode -ne 0) { throw ("ffmpeg exit " + $p.ExitCode + ": " + (($e.Result -split [char]10 | Select-Object -Last 4) -join ' ')) }
  return $e.Result
}
$gate = 'between(mod(t\,4)\,1\,3)'
$cases = @(
  @{ Name='C1_thr-26dB_r8_a100_r400_voice-10.5dBpk'; Voice=('0.3*sin(2*PI*1000*t)*' + $gate); Sc='threshold=0.05:ratio=8:attack=100:release=400' },
  @{ Name='C2_thr-26dB_r8_a100_r400_voice-16.5dBpk'; Voice=('0.15*sin(2*PI*1000*t)*' + $gate); Sc='threshold=0.05:ratio=8:attack=100:release=400' },
  @{ Name='C3_thr-20dB_r4_a100_r400_voice-10.5dBpk'; Voice=('0.3*sin(2*PI*1000*t)*' + $gate); Sc='threshold=0.1:ratio=4:attack=100:release=400' },
  @{ Name='C4_thr-34dB_r20_a100_r400_voice-10.5dBpk'; Voice=('0.3*sin(2*PI*1000*t)*' + $gate); Sc='threshold=0.02:ratio=20:attack=100:release=400' },
  @{ Name='C5_thr-26dB_r8_a10_r150_voice-10.5dBpk'; Voice=('0.3*sin(2*PI*1000*t)*' + $gate); Sc='threshold=0.05:ratio=8:attack=10:release=150' },
  @{ Name='C6_thr-26dB_r8_a100_r400_pinknoise-voice'; Voice='NOISE'; Sc='threshold=0.05:ratio=8:attack=100:release=400' }
)
$results = @()
foreach ($c in $cases) {
  $out = Join-Path $OutDir ("2026-12-11_synthetic_sound-lab_duck-" + $c.Name + ".wav")
  if ($c.Voice -eq 'NOISE') {
    $fc = "[1:a]volume='if(" + 'between(mod(t,4),1,3)' + ",1,0)':eval=frame[v];[0:a][v]sidechaincompress=" + $c.Sc + "[d]"
    $a2 = @('-hide_banner','-nostats','-y','-f','lavfi','-i','aevalsrc=0.1*sin(2*PI*500*t):s=48000:d=12','-f','lavfi','-i','anoisesrc=color=pink:amplitude=0.3:seed=42:r=48000:d=12','-filter_complex',$fc,'-map','[d]','-c:a','pcm_s24le',$out)
  } else {
    $fc = "[0:a][1:a]sidechaincompress=" + $c.Sc + "[d]"
    $a2 = @('-hide_banner','-nostats','-y','-f','lavfi','-i','aevalsrc=0.1*sin(2*PI*500*t):s=48000:d=12','-f','lavfi','-i',("aevalsrc=" + $c.Voice + ":s=48000:d=12"),'-filter_complex',$fc,'-map','[d]','-c:a','pcm_s24le',$out)
  }
  $null = Run-Ff $a2
  $err = Run-Ff @('-hide_banner','-nostats','-i',$out,'-af','asetnsamples=n=480:p=0,astats=metadata=1:reset=1:measure_overall=RMS_level:measure_perchannel=none,ametadata=mode=print:key=lavfi.astats.Overall.RMS_level','-f','null','-')
  $ts = [regex]::Matches($err,'pts_time:([\d\.]+)'); $vs = [regex]::Matches($err,'RMS_level=(-?[\d\.]+|-inf)')
  $n = [math]::Min($ts.Count,$vs.Count); $t = New-Object double[] $n; $r = New-Object double[] $n
  for($i=0;$i -lt $n;$i++){ $t[$i] = [double]::Parse($ts[$i].Groups[1].Value,$inv); $r[$i] = [double]::Parse($vs[$i].Groups[1].Value,$inv) }
  $avg = { param($lo,$hi) $s=0.0;$k=0; for($i=0;$i -lt $n;$i++){ if($t[$i] -ge $lo -and $t[$i] -lt $hi){$s+=$r[$i];$k++} }; if($k){[math]::Round($s/$k,2)}else{$null} }
  $base = & $avg 0.3 0.95; $duckv = & $avg 2.5 2.99; $rec = & $avg 3.9 4.95
  $gr = $duckv - $base
  $tA=$null; for($i=0;$i -lt $n;$i++){ if($t[$i] -ge 1.0 -and $t[$i] -lt 3.0 -and ($r[$i]-$base) -le 0.9*$gr){ $tA=[math]::Round(($t[$i]+0.01-1.0)*1000); break } }
  $tR=$null; for($i=0;$i -lt $n;$i++){ if($t[$i] -ge 3.0 -and $t[$i] -lt 5.0 -and ($base-$r[$i]) -le 1.0){ $tR=[math]::Round(($t[$i]+0.01-3.0)*1000); break } }
  $tR3=$null; for($i=0;$i -lt $n;$i++){ if($t[$i] -ge 3.0 -and $t[$i] -lt 5.0 -and ($base-$r[$i]) -le 3.0){ $tR3=[math]::Round(($t[$i]+0.01-3.0)*1000); break } }
  $results += [pscustomobject]@{ Case=$c.Name; Sidechain=$c.Sc; Music_RMS_noVoice_dBFS=$base; Music_RMS_ducked_dBFS=$duckv; Duck_dB=[math]::Round($gr,2); Music_RMS_after_release_dBFS=$rec; Attack_to90pct_ms=$tA; Release_to_within3dB_ms=$tR3; Release_to_within1dB_ms=$tR; Windows=$n; File=$out }
}
$vlev = @()
foreach ($vv in @(@('sine0.3','aevalsrc=0.3*sin(2*PI*1000*t):s=48000:d=2'),@('sine0.15','aevalsrc=0.15*sin(2*PI*1000*t):s=48000:d=2'),@('pink0.3','anoisesrc=color=pink:amplitude=0.3:seed=42:r=48000:d=2'))) {
  $e = Run-Ff @('-hide_banner','-nostats','-f','lavfi','-i',$vv[1],'-af','astats=measure_overall=RMS_level+Peak_level:measure_perchannel=none','-f','null','-')
  $vlev += [pscustomobject]@{ Voice=$vv[0]; RMS=([regex]::Match($e,'RMS level dB:\s*(-?[\d\.]+)').Groups[1].Value); Peak=([regex]::Match($e,'Peak level dB:\s*(-?[\d\.]+)').Groups[1].Value) }
}
[pscustomobject]@{ results=$results; voice_levels=$vlev } | ConvertTo-Json -Depth 4
