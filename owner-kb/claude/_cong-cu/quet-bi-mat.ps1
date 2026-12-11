<#
  quet-bi-mat.ps1 - Quet token/key trong bo nao (tru _RIENG-TU, _log) va CHE ngay trong ban copy.
  Mau chac chan (sk-ant, ghp_, AIza, hf_, ya29., Bearer...) -> che bang ***DA-CHE***.
  Mau "key": "..." trong JSON -> chi BAO CAO de nguoi xem lai (khong che, vi hay bao nham).
#>
param([string]$Root = (Split-Path $PSScriptRoot -Parent), [string]$Report)
if (-not $Report) { $Report = Join-Path $Root '_log\bi-mat.txt' }

$pats = [ordered]@{
  'anthropic'    = 'sk-ant-[A-Za-z0-9_\-]{20,}'
  'openai'       = '\bsk-[A-Za-z0-9]{32,}'
  'github'       = '\b(?:ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})'
  'google-api'   = '\bAIza[0-9A-Za-z_\-]{35}'
  'slack'        = '\bxox[abpr]-[A-Za-z0-9-]{10,}'
  'huggingface'  = '\bhf_[A-Za-z0-9]{30,}'
  'google-oauth' = '\bya29\.[A-Za-z0-9_\-]{20,}'
  'bearer'       = 'Bearer\s+[A-Za-z0-9._\-]{30,}'
}
$review = '"(api[_-]?key|apikey|access[_-]?token|refresh[_-]?token|client[_-]?secret|password|secret)"\s*:\s*"([^"]{8,})"'
$ext = @('.md','.json','.js','.mjs','.cjs','.ts','.tsx','.jsx','.jsxinc','.py','.ps1','.txt','.csv','.tsv','.yaml','.yml','.env','.ini','.cfg','.toml','.html')
$skip = @((Join-Path $Root '_RIENG-TU') + '\', (Join-Path $Root '_log') + '\')
$utf8 = New-Object System.Text.UTF8Encoding($false)

$out = New-Object System.Collections.Generic.List[string]
$masked = 0; $reviewed = 0; $scanned = 0
Get-ChildItem -LiteralPath $Root -Recurse -File -Force | Where-Object {
  $p = $_.FullName; ($ext -contains $_.Extension.ToLower()) -and -not ($skip | Where-Object { $p.StartsWith($_) }) -and $_.Length -lt 50MB
} | ForEach-Object {
  $scanned++
  $f = $_.FullName
  try { $t = [IO.File]::ReadAllText($f) } catch { $out.Add("KHONG DOC DUOC: $f"); return }
  $new = $t; $hit = @()
  foreach ($k in $pats.Keys) {
    $m = [regex]::Matches($new, $pats[$k])
    if ($m.Count) { $hit += "$k=$($m.Count)"; $new = [regex]::Replace($new, $pats[$k], '***DA-CHE***') }
  }
  if ($hit.Count) { [IO.File]::WriteAllText($f, $new, $utf8); $masked++; $out.Add("DA CHE  $($f.Substring($Root.Length+1)): $($hit -join ', ')") }
  foreach ($m in [regex]::Matches($new, $review, 'IgnoreCase')) {
    $v = $m.Groups[2].Value
    if ($v -match '^\*+|DA-CHE|^<|^\$\{|^your|^xxx|example') { continue }
    $reviewed++
    $out.Add("XEM LAI $($f.Substring($Root.Length+1)): $($m.Groups[1].Value) = $($v.Substring(0,[Math]::Min(4,$v.Length)))...")
  }
}
$head = "Quet bi mat $(Get-Date -Format s) - $scanned file van ban (tru _RIENG-TU, _log). Da che: $masked file. Can xem lai: $reviewed cho."
@($head) + $out | Set-Content -LiteralPath $Report -Encoding UTF8
Write-Host "== $head  -> $Report"
