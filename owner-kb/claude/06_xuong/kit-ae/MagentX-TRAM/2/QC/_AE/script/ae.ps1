# Tiện ích chạy script After Effects + soát frame cho TRAM 2 (dot-source file này)
$A = "C:\Users\ceomg\AppData\Local\Temp\viet-tram-work\ae"
$S = "G:\Duc Viet\MagentX\TRAM\2\QC\_AE\script\jsx"
$PYS = "G:\Duc Viet\MagentX\TRAM\2\QC\_AE\script\py"
$AEX = "C:\Program Files\Adobe\Adobe After Effects 2027\Support Files\AfterFX.exe"
$PYI = "G:\Duc Viet\setup\CLAUDE\venv-depth\Scripts\python.exe"
New-Item -ItemType Directory -Force "$A\qc" | Out-Null
function Run-AE([string]$name, [string]$tag, [int]$timeout = 240) {
	$done = "$A\_done_$tag.txt"; Remove-Item $done -ErrorAction SilentlyContinue
	if (-not (Get-Process AfterFX -ErrorAction SilentlyContinue)) { Start-Process $AEX; Start-Sleep -Seconds 40 }
	$t0 = Get-Date
	$sp = ("$S\$name" -replace '\\', '/'); $dn = ($done -replace '\\', '/')
	$launch = 'try { $.evalFile("' + $sp + '"); } catch (e) { var f = new File("' + $dn + '"); f.encoding = "UTF-8"; f.open("w"); f.write("LAUNCH ERROR " + e.toString() + " @line " + e.line + " file " + e.fileName); f.close(); }'
	[IO.File]::WriteAllText("$A\_run.jsx", $launch, (New-Object System.Text.UTF8Encoding($false)))
	& $AEX -r "$A\_run.jsx"
	while (-not (Test-Path $done) -and ((Get-Date) - $t0).TotalSeconds -lt $timeout) { Start-Sleep -Milliseconds 600 }
	if (Test-Path $done) { "[$tag] $([int]((Get-Date)-$t0).TotalSeconds)s"; Get-Content $done -Encoding UTF8 } else { "[$tag] TIMEOUT sau $timeout s" }
}
# Soát 1 comp nhiều frame → tờ ảnh. $ch = chiều cao ô (mặc định theo 9:16)
function QC([string]$comp, [int[]]$frames, [int]$cols = 6, [int]$div = 2, [int]$tw = 320) {
	$dir = "$A\qc\$comp"; New-Item -ItemType Directory -Force $dir | Out-Null; Remove-Item "$dir\f*.png" -ErrorAction SilentlyContinue
	$job = '{"comp":"' + $comp + '","frames":[' + ($frames -join ',') + '],"dir":"' + ($dir -replace '\\', '/') + '","div":' + $div + '}'
	[IO.File]::WriteAllText("$A\qc_job.json", $job, (New-Object System.Text.UTF8Encoding($false)))
	Run-AE "qc.jsx" "qc" 900
	$last = "$dir\f{0:D4}.png" -f $frames[-1]
	$t0 = Get-Date; while (-not (Test-Path $last) -and ((Get-Date) - $t0).TotalSeconds -lt 120) { Start-Sleep -Milliseconds 500 }
	Start-Sleep -Milliseconds 500
	& $PYI -I -X utf8 -W ignore "$PYS\sheet.py" $dir $cols $tw
}
function QCM([string[]]$pairs, [int]$cols = 6, [int]$div = 2, [int]$tw = 320, [string]$tag = "multi") {
	$dir = "$A\qc\$tag"; New-Item -ItemType Directory -Force $dir | Out-Null; Remove-Item "$dir\f*.png" -ErrorAction SilentlyContinue
	$jobs = ($pairs | ForEach-Object { $p = $_ -split ':'; '{"comp":"' + $p[0] + '","frame":' + $p[1] + '}' }) -join ','
	$job = '{"jobs":[' + $jobs + '],"dir":"' + ($dir -replace '\\', '/') + '","div":' + $div + '}'
	[IO.File]::WriteAllText("$A\qc_job.json", $job, (New-Object System.Text.UTF8Encoding($false)))
	Run-AE "qc.jsx" "qc" 900
	$last = "$dir\f{0:D4}.png" -f ($pairs.Count - 1)
	$t0 = Get-Date; while (-not (Test-Path $last) -and ((Get-Date) - $t0).TotalSeconds -lt 120) { Start-Sleep -Milliseconds 500 }
	Start-Sleep -Milliseconds 500
	& $PYI -I -X utf8 -W ignore "$PYS\sheet.py" $dir $cols $tw
}
