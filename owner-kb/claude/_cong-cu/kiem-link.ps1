<#
  kiem-link.ps1 - Kiem moi link tuong doi trong cac file tong hop (*.md o goc bo nao, 08_hoi-thoai\INDEX.md,
  README trong _RIENG-TU / 07_asset / _LUU-TRU / 06_xuong\runtime-manifest) co tro toi file/thu muc that khong.
#>
param([string]$Root = (Split-Path $PSScriptRoot -Parent), [string]$Report)
if (-not $Report) { $Report = Join-Path $Root '_log\link.txt' }

$docs = @(Get-ChildItem -LiteralPath $Root -File -Filter *.md)
foreach ($extra in @('08_hoi-thoai\INDEX.md','_RIENG-TU\README.md','07_asset\README.md','_LUU-TRU\README.md','06_xuong\runtime-manifest\README.md')) {
  $p = Join-Path $Root $extra; if (Test-Path -LiteralPath $p) { $docs += Get-Item -LiteralPath $p }
}
$bad = New-Object System.Collections.Generic.List[string]; $ok = 0
foreach ($d in $docs) {
  $t = [IO.File]::ReadAllText($d.FullName)
  foreach ($m in [regex]::Matches($t, '\]\(<?([^)>]+?)>?\)')) {
    $target = $m.Groups[1].Value.Trim()
    if ($target -match '^(https?:|mailto:|#)') { continue }
    $target = ($target -split '#')[0]
    if (-not $target) { continue }
    $rel = [uri]::UnescapeDataString($target) -replace '/', '\'
    $full = Join-Path $d.DirectoryName $rel
    if (Test-Path -LiteralPath $full) { $ok++ } else { $bad.Add("$($d.Name) -> $target") }
  }
}
$head = "Kiem link $(Get-Date -Format s): $($docs.Count) file, $ok link dung, $($bad.Count) link hong."
@($head) + $bad | Set-Content -LiteralPath $Report -Encoding UTF8
Write-Host "== $head  -> $Report"
