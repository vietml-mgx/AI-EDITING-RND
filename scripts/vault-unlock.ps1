<#
.SYNOPSIS
  Decrypt vault/*.age into a local plaintext folder using your age identity (private key).
.DESCRIPTION
  Inputs  : -Identity  path to your age private key file (keep it OFF the repo, back it up)
            -OutDir    destination folder (OUTSIDE the repo)
  Requires: age >= 1.1 on PATH. Refuses to overwrite existing plaintext unless -Force.
.EXAMPLE
  ./scripts/vault-unlock.ps1 -Identity $HOME\.age\owner.key -OutDir $HOME\rnd-vault
#>
param(
  [Parameter(Mandatory=$true)][string]$Identity,
  [Parameter(Mandatory=$true)][string]$OutDir,
  [switch]$Force
)
$ErrorActionPreference = 'Stop'
if (-not (Get-Command age -ErrorAction SilentlyContinue)) { throw 'age not found on PATH' }
$repoVault = (Resolve-Path (Join-Path $PSScriptRoot '..\vault')).Path
$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
New-Item -ItemType Directory -Force $OutDir | Out-Null
$out = (Resolve-Path $OutDir).Path
if ($out.StartsWith($repoRoot, [StringComparison]::OrdinalIgnoreCase)) { throw 'OutDir must be OUTSIDE the repository.' }
Get-ChildItem $repoVault -Recurse -File -Filter *.age | ForEach-Object {
  $rel = $_.FullName.Substring($repoVault.Length).TrimStart('\','/') -replace '\.age$',''
  $dest = Join-Path $out $rel
  if ((Test-Path $dest) -and -not $Force) { "skip (exists): $rel"; return }
  New-Item -ItemType Directory -Force (Split-Path $dest) | Out-Null
  & age --decrypt -i $Identity -o $dest $_.FullName
  if ($LASTEXITCODE -ne 0) { throw "age failed for $rel" }
  "decrypted: $rel"
}
