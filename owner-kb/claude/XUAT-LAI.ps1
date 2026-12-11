<#
  XUAT-LAI.ps1 - Xuat (lai) "bo nao" Claude cua Viet vao thu muc chua script nay (mac dinh D:\claude)
  ------------------------------------------------------------------
  - Chi DOC nguon. Chi THEM / CAP NHAT o dich. KHONG xoa gi (khong /MIR, khong /PURGE).
  - KHONG dung kho draft CapCut (G:\Duc Viet\setup\CapCut Drafts). Thu vien preset chi doc.
  - KHONG copy ~\.claude\.credentials.json (token dang nhap).
  - Sau khi chep: so SHA-256 tung file dich voi nguon, file lech -> chep lai (o G va USB tung loi ghi).
  - Muc 04_kien-thuc\drive-claude-knowledge tai tay qua Chrome, script nay khong dong vao.

  Chay:  powershell -ExecutionPolicy Bypass -File "D:\claude\XUAT-LAI.ps1"
  Muon xuat sang noi khac: chep ca thu muc nay sang do roi chay ban XUAT-LAI.ps1 o noi moi.
  Tuy chon:
    -BoQuaAsset       bo qua 07_asset (preset, font, logo, SFX ~1 GB)
    -BoQuaHoiThoai    bo qua _RIENG-TU (hoi thoai goc ~2 GB) va 08_hoi-thoai
    -BoQuaKiemHash    khong so hash nguon <-> dich sau khi chep
    -BoQuaManifest    khong tinh lai MANIFEST.csv (sha256)
    -ChiCopy          chi copy (+ so hash), khong chay buoc sau
#>
param([switch]$BoQuaAsset, [switch]$BoQuaHoiThoai, [switch]$BoQuaKiemHash, [switch]$BoQuaManifest, [switch]$ChiCopy)

$ErrorActionPreference = 'Continue'
$DST = if ($PSScriptRoot) { $PSScriptRoot } else { 'D:\claude' }
if ($DST -like 'G:\*' -or $DST -like "$env:USERPROFILE\.claude*") { throw "Dich khong hop le: $DST" }

# ---------- Nguon ----------
$G   = 'G:\Duc Viet'
$CC  = "$G\CLAUDE CODE"
$VMO = "$CC\viet-motion"
$VM  = "$VMO\viet-motion"
$SC  = "$G\setup\CLAUDE"
$XT  = "$SC\xuong-thu"
$MX  = "$G\MagentX"
$U   = Join-Path $env:USERPROFILE '.claude'
$VW  = Join-Path $env:USERPROFILE 'viet-work'

$ts  = Get-Date -Format 'yyyyMMdd_HHmmss'
New-Item -ItemType Directory -Force "$DST\_log" | Out-Null
$LOG = "$DST\_log\robocopy_$ts.log"
$SUM  = New-Object System.Collections.Generic.List[object]
$JOBS = New-Object System.Collections.Generic.List[object]

$XF_ALL = @('.credentials.json', '*.bak', '*.tmp', '*.remotion-in-progress', 'Thumbs.db', 'desktop.ini')
$XD_ALL = @('node_modules', '.git', '__pycache__')
$CODE   = @('*.js','*.mjs','*.cjs','*.ts','*.tsx','*.jsx','*.jsxinc','*.py','*.ps1','*.json','*.md','*.txt','*.tsv','*.csv')

function Copy-Job {
  # Luu y: PowerShell khong phan biet hoa/thuong -> khong dat ten tham so trung $DST
  param([string]$Nhom, [string]$Tu, [string]$Den, [string[]]$Files = @('*.*'),
        [string]$Mode = '/E', [string[]]$XD = @(), [string[]]$Extra = @())
  $rel = $Den.Substring($script:DST.Length)
  if (-not (Test-Path -LiteralPath $Tu)) {
    $SUM.Add([pscustomobject]@{Nhom=$Nhom; Nguon=$Tu; Dich=$rel; Ma='THIEU-NGUON'; ChepLai=0}); return
  }
  $a = @($Tu, $Den) + $Files
  if ($Mode) { $a += $Mode }
  $a += @('/COPY:DAT','/DCOPY:T','/R:1','/W:1','/XJ','/NP','/NDL','/FP',"/UNILOG+:$LOG")
  $a += @('/XF') + $XF_ALL
  $a += @('/XD') + $XD_ALL + $XD
  $a += $Extra
  & robocopy @a | Out-Null
  $code = $LASTEXITCODE
  $row = [pscustomobject]@{Nhom=$Nhom; Nguon=$Tu; Dich=$rel; Ma=$code; ChepLai=0}
  $SUM.Add($row)
  $JOBS.Add([pscustomobject]@{Tu=$Tu; Den=$Den; Recurse=($Mode -eq '/E' -or $Mode -eq '/S'); Files=$Files; Row=$row})
  Write-Host ("[{0,-9}] {1,3}  {2}" -f $Nhom, $code, $rel)
}

# So SHA-256 file dich voi file nguon cung duong dan tuong doi; lech -> chep lai bang Copy-Item.
function Test-Job($j) {
  if (-not (Test-Path -LiteralPath $j.Den)) { return }
  $list = if ($j.Recurse) { Get-ChildItem -LiteralPath $j.Den -Recurse -File -Force } else { Get-ChildItem -LiteralPath $j.Den -File -Force }
  foreach ($f in $list) {
    if (-not $j.Recurse -and -not ($j.Files | Where-Object { $f.Name -like $_ })) { continue }
    $src = $j.Tu + $f.FullName.Substring($j.Den.Length)
    if (-not (Test-Path -LiteralPath $src -PathType Leaf)) { continue }
    $hs = (Get-FileHash -LiteralPath $src -Algorithm SHA256).Hash
    if ($hs -ne (Get-FileHash -LiteralPath $f.FullName -Algorithm SHA256).Hash) {
      Copy-Item -LiteralPath $src -Destination $f.FullName -Force
      $ok = ($hs -eq (Get-FileHash -LiteralPath $f.FullName -Algorithm SHA256).Hash)
      $j.Row.ChepLai++
      Add-Content -LiteralPath "$script:DST\_log\chep-lai_$script:ts.txt" -Encoding UTF8 -Value ("{0}  {1}" -f $(if ($ok) {'DA SUA'} else {'VAN LECH'}), $f.FullName)
    }
  }
}

Write-Host "== XUAT bo nao -> $DST  ($ts)"

# ---------- 01_luat ----------
Copy-Job luat $CC              "$DST\01_luat\CLAUDE-CODE"               @('CLAUDE.md') ''
Copy-Job luat "$CC\.claude"    "$DST\01_luat\CLAUDE-CODE\.claude"       @('settings.json','settings.local.json') ''
Copy-Job luat "$CC\work"       "$DST\01_luat\CLAUDE-CODE\work"          @('settings.new.json','SETUP-QUYEN.md') ''
Copy-Job luat $VM              "$DST\01_luat\viet-motion"               @('CLAUDE.md','HUONG-DAN.md','NOTICE.md','viet.config.json','skills-lock.json') ''
Copy-Job luat "$VM\.claude"    "$DST\01_luat\viet-motion\.claude"       @('*.json') ''
Copy-Job luat $VMO             "$DST\01_luat\viet-motion-ngoai"         @('.mcp.json','package.json') ''
Copy-Job luat "$VMO\.claude"   "$DST\01_luat\viet-motion-ngoai\.claude" @('*.json') ''
Copy-Job luat $XT              "$DST\01_luat\xuong-thu"                 @('CLAUDE.md','HUONG-DAN.md','NOTICE.md','viet.config.json') ''
Copy-Job luat $SC              "$DST\01_luat\setup-claude"              @('README.md','env.ps1') ''
Copy-Job luat $U               "$DST\01_luat\user-claude"               @('settings.json') ''

# ---------- 02_skill ----------
Copy-Job skill "$CC\.claude\skills"      "$DST\02_skill\claude-code"
Copy-Job skill "$U\skills\viet-moi-lung" "$DST\02_skill\claude-code\viet-moi-lung"
$syn = Get-ChildItem -LiteralPath "$U\skills\synced" -Directory -ErrorAction SilentlyContinue | Where-Object { $_.Name -notlike '.*' } | Select-Object -First 1
if ($syn) {
  $man = Get-Content -Raw -Encoding UTF8 (Join-Path $syn.FullName 'manifest.json') | ConvertFrom-Json
  foreach ($s in ($man.skills | Where-Object { $_.source -eq 'plugin' })) {
    Copy-Job skill (Join-Path $syn.FullName $s.name) "$DST\02_skill\claude-ai\$($s.name)"
  }
  Copy-Job skill $syn.FullName "$DST\02_skill\claude-ai\_synced-manifest" @('manifest.json') ''
}
Copy-Job skill "$MX\skill ai\byviet" "$DST\02_skill\claude-ai\_goc-file-skill"
Copy-Job skill "$VM\.claude\skills"  "$DST\02_skill\remotion"

# ---------- 03_memory ----------
Get-ChildItem -LiteralPath "$U\projects" -Directory | ForEach-Object {
  $m = Join-Path $_.FullName 'memory'
  if (Test-Path -LiteralPath $m) { Copy-Job memory $m ("$DST\03_memory\" + ($_.Name -replace '^G--Duc-Viet-','')) }
}

# ---------- 04_kien-thuc ----------
Copy-Job kienthuc "$CC\notes"          "$DST\04_kien-thuc\notes-capcut"
Copy-Job kienthuc "$SC\notes"          "$DST\04_kien-thuc\notes-cong-cu"
Copy-Job kienthuc "$G\CLAUDE CONTENT"  "$DST\04_kien-thuc\content"
Copy-Job kienthuc "$MX\skill ai"       "$DST\04_kien-thuc\tai-lieu-goc-viet" -XD @("$MX\skill ai\ai editing")

# ---------- 05_kho-ref ----------
Copy-Job ref "$VM\refs" "$DST\05_kho-ref"

# ---------- 06_xuong ----------
Copy-Job xuong $VM  "$DST\06_xuong\viet-motion" -XD @("$VM\node_modules","$VM\.tools","$VM\.tmp","$VM\qa","$VM\xuat","$VM\refs","$VM\.claude\skills")
Copy-Job xuong $VMO "$DST\06_xuong\viet-motion-ngoai" @('package.json','package-lock.json','.mcp.json') ''
Copy-Job xuong $XT  "$DST\06_xuong\xuong-thu" -XD @("$XT\node_modules","$XT\public","$XT\qa","$XT\xuat","$XT\.tmp")
Copy-Job xuong "$SC\scripts" "$DST\06_xuong\setup-claude\scripts"
Copy-Job xuong "$SC\fonts"   "$DST\06_xuong\setup-claude\fonts"
Copy-Job xuong $SC           "$DST\06_xuong\setup-claude" @('README.md','env.ps1') ''
Copy-Job xuong "$CC\tools"   "$DST\06_xuong\capcut-tools\tools"
Copy-Job xuong "$CC\work"    "$DST\06_xuong\capcut-tools\work" $CODE '/S' -Extra @('/MAX:2097152')
Copy-Job kitae "$MX\TRAM"           "$DST\06_xuong\kit-ae\MagentX-TRAM"           $CODE '/S' -Extra @('/MAX:2097152')
Copy-Job kitae "$MX\TEST ANIMATION" "$DST\06_xuong\kit-ae\MagentX-TEST-ANIMATION" $CODE '/S' -Extra @('/MAX:2097152')
Copy-Job kitae $VW                  "$DST\06_xuong\kit-ae\viet-work"              $CODE '/S' -Extra @('/MAX:2097152')

# ---------- 07_asset ----------
if (-not $BoQuaAsset) {
  Copy-Job asset "$G\setup\Preset\JianyingPro Presets" "$DST\07_asset\preset-capcut"
  Copy-Job asset "$MX\font"         "$DST\07_asset\font\MagentX-font"
  Copy-Job asset "$MX\MAGENTX LOGO" "$DST\07_asset\logo-magentx"
  Copy-Job asset "$G\SFX"           "$DST\07_asset\sfx\SFX"
  Copy-Job asset "$MX\sfx"          "$DST\07_asset\sfx\MagentX-sfx"
}

# ---------- _LUU-TRU (skill da xoa) ----------
Get-ChildItem -LiteralPath "$U\skills\.trash" -Directory -ErrorAction SilentlyContinue | ForEach-Object {
  Get-ChildItem -LiteralPath $_.FullName -Directory | ForEach-Object {
    Copy-Job luutru $_.FullName "$DST\_LUU-TRU\skill-da-xoa\$($_.Name)"
  }
}

# ---------- _RIENG-TU (hoi thoai goc) ----------
if (-not $BoQuaHoiThoai) {
  Copy-Job riengtu "$U\projects"    "$DST\_RIENG-TU\hoi-thoai-goc\projects"
  Copy-Job riengtu $U               "$DST\_RIENG-TU\hoi-thoai-goc" @('history.jsonl') ''
  Copy-Job riengtu "$U\uploads"     "$DST\_RIENG-TU\uploads"
  Copy-Job riengtu "$U\paste-cache" "$DST\_RIENG-TU\paste-cache"
  Copy-Job riengtu "$U\plans"       "$DST\_RIENG-TU\plans"
}

# ---------- So hash nguon <-> dich ----------
if (-not $BoQuaKiemHash) {
  Write-Host '== So SHA-256 nguon <-> dich...'
  foreach ($j in $JOBS) { Test-Job $j }
}

$SUM | Export-Csv -NoTypeInformation -Encoding UTF8 "$DST\_log\tom-tat_$ts.csv"
$bad  = @($SUM | Where-Object { $_.Ma -is [int] -and $_.Ma -ge 8 })
$miss = @($SUM | Where-Object { $_.Ma -eq 'THIEU-NGUON' })
$fix  = ($SUM | Measure-Object ChepLai -Sum).Sum
Write-Host ("== Copy xong: {0} job, {1} loi robocopy (ma>=8), {2} thieu nguon, {3} file chep lai sau khi so hash. Log: {4}" -f $SUM.Count, $bad.Count, $miss.Count, $fix, $LOG)
if ($ChiCopy) { return }

# ---------- Buoc sau ----------
$TOOLS = "$DST\_cong-cu"

# runtime manifest (chi doc)
& "$TOOLS\runtime-manifest.ps1" -Out "$DST\06_xuong\runtime-manifest"

# trich hoi thoai -> markdown + bao cao bi mat trong ban goc
if (-not $BoQuaHoiThoai) {
  & node "$TOOLS\trich-hoi-thoai.mjs" "$DST\_RIENG-TU\hoi-thoai-goc\projects" "$DST\08_hoi-thoai" "$DST\_log\bi-mat-rieng-tu.txt"
}

# quet + che bi mat ngoai _RIENG-TU
& "$TOOLS\quet-bi-mat.ps1" -Root $DST -Report "$DST\_log\bi-mat_$ts.txt"

# kiem link trong cac file tong hop
& "$TOOLS\kiem-link.ps1" -Root $DST -Report "$DST\_log\link_$ts.txt"

# manifest sha256
if (-not $BoQuaManifest) {
  Write-Host '== Tinh MANIFEST.csv (sha256)...'
  $rows = Get-ChildItem -LiteralPath $DST -Recurse -File -Force |
    Where-Object { $_.FullName -notlike "$DST\_log\*" -and $_.Name -ne 'MANIFEST.csv' } |
    ForEach-Object {
      $rel = $_.FullName.Substring($DST.Length + 1)
      [pscustomobject]@{ Path = $rel; Nhom = $rel.Split('\')[0]; Bytes = $_.Length;
                         SHA256 = (Get-FileHash -LiteralPath $_.FullName -Algorithm SHA256).Hash }
    }
  $rows | Export-Csv -NoTypeInformation -Encoding UTF8 "$DST\MANIFEST.csv"
  $rows | Group-Object Nhom | Sort-Object Name | Select-Object Name, Count, @{n='MB';e={[math]::Round(($_.Group | Measure-Object Bytes -Sum).Sum/1MB,1)}} | Format-Table -AutoSize
}
Write-Host "== XONG. Xem $DST\00_DOC-TRUOC.md"
