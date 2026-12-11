<#
  runtime-manifest.ps1 - Ghi lai "can cai gi de chay lai xuong" (CHI DOC, khong cai, khong sua).
  Ra: <Out>\versions.txt, pip-*.txt, npm-*.txt, models.csv, repos.csv
#>
param([string]$Out = (Join-Path (Split-Path $PSScriptRoot -Parent) '06_xuong\runtime-manifest'))

New-Item -ItemType Directory -Force $Out | Out-Null
$SC = 'G:\Duc Viet\setup\CLAUDE'
$VM = 'G:\Duc Viet\CLAUDE CODE\viet-motion\viet-motion'
$XT = "$SC\xuong-thu"
$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
$env:UV_CACHE_DIR = "$SC\cache\uv"   # dung cache san co, khong tao thu muc moi

function First([scriptblock]$b) { try { (& $b 2>$null | Select-Object -First 1) } catch { 'khong co' } }

$v = @()
$v += "Ngay ghi: $(Get-Date -Format s)"
$os = Get-CimInstance Win32_OperatingSystem
$v += "Windows: $($os.Caption) $($os.Version)"
$v += "Node: $(First { node --version })"
$v += "npm: $(First { npm.cmd --version })"
$v += "ffmpeg: $(First { ffmpeg -hide_banner -version })"
$v += "capcut-cli: $(First { capcut --version })"
$v += "uv: $(First { & "$SC\tools\uv\uv.exe" --version })"
$bl = Get-Item "$SC\tools\blender\blender.exe" -ErrorAction SilentlyContinue
$v += "Blender (portable): $(if ($bl) { $bl.VersionInfo.ProductVersion } else { 'khong co' })"
$cap = Get-ChildItem "$env:LOCALAPPDATA\CapCut\Apps" -Directory -ErrorAction SilentlyContinue | Where-Object { $_.Name -match '^\d' } | Sort-Object Name | Select-Object -Last 1
$v += "CapCut: $(if ($cap) { $cap.Name } else { 'xem 01_luat (9.7.1.4203)' })"
$ae = Get-ChildItem 'C:\Program Files\Adobe' -Directory -Filter 'Adobe After Effects*' -ErrorAction SilentlyContinue | Select-Object -ExpandProperty Name
$v += "After Effects: $(if ($ae) { $ae -join ', ' } else { 'khong thay' })"
$v | Set-Content -LiteralPath "$Out\versions.txt" -Encoding UTF8

# Python: tung moi truong
$pys = [ordered]@{
  'python-chinh' = "$SC\tools\python\cpython-3.12.16-windows-x86_64-none\python.exe"
  'python-tts'   = "$SC\tools\python-tts\cpython-3.12.16-windows-x86_64-none\python.exe"
  'venv-vision'  = "$SC\venv-vision\Scripts\python.exe"
  'venv-da3'     = "$SC\venv-da3\Scripts\python.exe"
  'venv-depth'   = "$SC\venv-depth\Scripts\python.exe"
}
foreach ($k in $pys.Keys) {
  if (Test-Path -LiteralPath $pys[$k]) {
    $r = & "$SC\tools\uv\uv.exe" pip freeze --python $pys[$k] 2>$null
    @("# $k  ($($pys[$k]))  - uv pip freeze $(Get-Date -Format s)") + $r | Set-Content -LiteralPath "$Out\pip-$k.txt" -Encoding UTF8
  }
}

# npm: goi da cai (top level)
foreach ($p in @(@{n='viet-motion'; d=$VM}, @{n='xuong-thu'; d=$XT}, @{n='viet-motion-ngoai'; d=(Split-Path $VM -Parent)})) {
  if (Test-Path -LiteralPath (Join-Path $p.d 'package.json')) {
    Push-Location -LiteralPath $p.d
    $r = & npm.cmd ls --depth=0 2>$null
    Pop-Location
    @("# npm ls --depth=0  ($($p.d))") + $r | Set-Content -LiteralPath "$Out\npm-$($p.n).txt" -Encoding UTF8
  }
}

# Model AI (chi liet ke, khong copy)
Get-ChildItem -LiteralPath "$SC\models" -Recurse -File -ErrorAction SilentlyContinue |
  Select-Object @{n='Path';e={$_.FullName.Replace("$SC\",'setup\CLAUDE\')}}, @{n='MB';e={[math]::Round($_.Length/1MB,1)}} |
  Export-Csv -NoTypeInformation -Encoding UTF8 "$Out\models.csv"
Get-ChildItem -LiteralPath "$VM\.tools" -Recurse -File -ErrorAction SilentlyContinue | Where-Object { $_.Length -gt 1MB } |
  Select-Object @{n='Path';e={$_.FullName.Replace("$VM\",'viet-motion\')}}, @{n='MB';e={[math]::Round($_.Length/1MB,1)}} |
  Export-Csv -NoTypeInformation -Encoding UTF8 "$Out\models-viet-motion-tools.csv"

# Repo GitHub da tai ve doc (owner__repo)
Get-ChildItem -LiteralPath "$SC\repos" -Directory -ErrorAction SilentlyContinue | ForEach-Object {
  $o, $r = $_.Name -split '__', 2
  [pscustomobject]@{ Folder = $_.Name; GitHub = "https://github.com/$o/$r" }
} | Export-Csv -NoTypeInformation -Encoding UTF8 "$Out\repos.csv"

Write-Host "== runtime manifest -> $Out"
