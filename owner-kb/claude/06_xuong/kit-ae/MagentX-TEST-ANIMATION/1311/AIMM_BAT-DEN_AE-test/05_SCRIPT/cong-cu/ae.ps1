# Tiện ích chạy script After Effects + soát frame (dot-source file này)
$A = "C:\Users\ceomg\AppData\Local\Temp\claude\345157b07edba9f2\d2ddeb26-1fdd-4f2e-bd8e-184ef08b96ba\scratchpad\ae"
$S = "G:\Duc Viet\MagentX\TEST ANIMATION\1311\AIMM_BAT-DEN_AE-test\05_SCRIPT"
$AEX = "C:\Program Files\Adobe\Adobe After Effects 2027\Support Files\AfterFX.exe"
$PYI = "G:\Duc Viet\setup\CLAUDE\venv-depth\Scripts\python.exe"
function Run-AE([string]$name, [string]$tag, [int]$timeout = 240) {
	$done = "$A\_done_$tag.txt"; Remove-Item $done -ErrorAction SilentlyContinue
	if (-not (Get-Process AfterFX -ErrorAction SilentlyContinue)) { Start-Process $AEX; Start-Sleep -Seconds 30 }
	$t0 = Get-Date
	# AE không nhận đường dẫn có dấu cách qua -r → chạy 1 launcher ở scratchpad, launcher evalFile script thật và bắt lỗi cú pháp
	$sp = ("$S\$name" -replace '\\', '/'); $dn = ($done -replace '\\', '/')
	$launch = 'try { $.evalFile("' + $sp + '"); } catch (e) { var f = new File("' + $dn + '"); f.encoding = "UTF-8"; f.open("w"); f.write("LAUNCH ERROR " + e.toString() + " @line " + e.line + " file " + e.fileName); f.close(); }'
	[IO.File]::WriteAllText("$A\_run.jsx", $launch, (New-Object System.Text.UTF8Encoding($false)))
	& $AEX -r "$A\_run.jsx"
	while (-not (Test-Path $done) -and ((Get-Date) - $t0).TotalSeconds -lt $timeout) { Start-Sleep -Milliseconds 600 }
	if (Test-Path $done) { "[$tag] $([int]((Get-Date)-$t0).TotalSeconds)s"; Get-Content $done -Encoding UTF8 } else { "[$tag] TIMEOUT sau $timeout s" }
}
function QC([string]$comp, [int[]]$frames, [int]$cols = 4, [int]$div = 2, [int]$tw = 300) {
	$dir = "$A\qc\$comp"; New-Item -ItemType Directory -Force $dir | Out-Null; Remove-Item "$dir\f*.png" -ErrorAction SilentlyContinue
	$job = '{"comp":"' + $comp + '","frames":[' + ($frames -join ',') + '],"dir":"' + ($dir -replace '\\', '/') + '","div":' + $div + '}'
	[IO.File]::WriteAllText("$A\qc_job.json", $job, (New-Object System.Text.UTF8Encoding($false)))
	Run-AE "qc.jsx" "qc" 400
	$last = "$dir\f{0:D4}.png" -f $frames[-1]
	$t0 = Get-Date; while (-not (Test-Path $last) -and ((Get-Date) - $t0).TotalSeconds -lt 90) { Start-Sleep -Milliseconds 500 }
	Start-Sleep -Milliseconds 400
	& $PYI -I -X utf8 -W ignore "$A\sheet.py" $dir $cols $tw
}

# Soát nhiều comp: $pairs = @("COMP:frame", ...) → 1 tờ, ô đánh số theo thứ tự
function QCM([string[]]$pairs, [int]$cols = 4, [int]$div = 2, [int]$tw = 300, [string]$tag = "multi") {
	$dir = "$A\qc\$tag"; New-Item -ItemType Directory -Force $dir | Out-Null; Remove-Item "$dir\f*.png" -ErrorAction SilentlyContinue
	$jobs = ($pairs | ForEach-Object { $p = $_ -split ':'; '{"comp":"' + $p[0] + '","frame":' + $p[1] + '}' }) -join ','
	$job = '{"jobs":[' + $jobs + '],"dir":"' + ($dir -replace '\\', '/') + '","div":' + $div + '}'
	[IO.File]::WriteAllText("$A\qc_job.json", $job, (New-Object System.Text.UTF8Encoding($false)))
	Run-AE "qc.jsx" "qc" 400
	$last = "$dir\f{0:D4}.png" -f ($pairs.Count - 1)
	$t0 = Get-Date; while (-not (Test-Path $last) -and ((Get-Date) - $t0).TotalSeconds -lt 90) { Start-Sleep -Milliseconds 500 }
	Start-Sleep -Milliseconds 400
	& $PYI -I -X utf8 -W ignore "$A\sheet.py" $dir $cols $tw
}