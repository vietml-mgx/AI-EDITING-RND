<#
.SYNOPSIS
  Encrypt the owner's private vault (plaintext .md files) into vault/*.age using age.
.DESCRIPTION
  Purpose : Keep owner memory / error log / feedback log private inside a public repo.
  Inputs  : -PlainDir  folder with plaintext *.md (OUTSIDE the repo; never committed)
            -Recipients path to recipients file (public keys, one per line). Default: vault/recipients.txt
  Output  : vault/<name>.md.age for every changed plaintext file.
  Requires: age >= 1.1 on PATH (https://github.com/FiloSottile/age)
  Notes   : Only re-encrypts files whose plaintext changed (state kept in <PlainDir>/.lockstate.json,
            which stays local), to avoid noisy commits. Never deletes plaintext. Use -DryRun to preview.
.EXAMPLE
  ./scripts/vault-lock.ps1 -PlainDir C:\path\to\_private\vault
#>
param(
  [Parameter(Mandatory=$true)][string]$PlainDir,
  [string]$Recipients = '',
  [switch]$DryRun
)
$ErrorActionPreference = 'Stop'
# Note: $PSScriptRoot is not available in param defaults on Windows PowerShell 5.1
if (-not $Recipients) { $Recipients = Join-Path $PSScriptRoot '..\vault\recipients.txt' }
$repoVault = Join-Path $PSScriptRoot '..\vault'
if (-not (Get-Command age -ErrorAction SilentlyContinue)) { throw 'age not found on PATH' }
if (-not (Test-Path $Recipients)) { throw "Recipients file not found: $Recipients" }
$plain = (Resolve-Path $PlainDir).Path
$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
if ($plain.StartsWith($repoRoot, [StringComparison]::OrdinalIgnoreCase)) { throw 'PlainDir must be OUTSIDE the repository.' }
$stateFile = Join-Path $plain '.lockstate.json'
$state = @{}
if (Test-Path $stateFile) { (Get-Content $stateFile -Raw | ConvertFrom-Json).psobject.Properties | ForEach-Object { $state[$_.Name] = $_.Value } }
$recipHash = (Get-FileHash $Recipients -Algorithm SHA256).Hash
$changed = 0
Get-ChildItem $plain -Recurse -File -Filter *.md | ForEach-Object {
  $rel = $_.FullName.Substring($plain.Length).TrimStart('\','/')
  $key = $rel -replace '\\','/'
  $hash = (Get-FileHash $_.FullName -Algorithm SHA256).Hash + ':' + $recipHash
  $out = Join-Path $repoVault ($rel + '.age')
  if ($state[$key] -eq $hash -and (Test-Path $out)) { return }
  $changed++
  if ($DryRun) { "would encrypt: $key"; return }
  New-Item -ItemType Directory -Force (Split-Path $out) | Out-Null
  & age --encrypt -R $Recipients -o $out $_.FullName
  if ($LASTEXITCODE -ne 0) { throw "age failed for $key" }
  $state[$key] = $hash
  "encrypted: $key"
}
if (-not $DryRun) { $state | ConvertTo-Json | Set-Content $stateFile -Encoding UTF8 }
"done ($changed changed)"
