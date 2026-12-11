# Tiện ích chạy script After Effects cho AIMM "HỎI THĂM HỌC VIÊN" (dot-source file này)
$A = "C:\Users\ceomg\viet-work\hoitham\ae"
$S = "G:\Duc Viet\MagentX\TEST ANIMATION\1411\AIMM_HOI-THAM\05_SCRIPT\ae\jsx"
$AEX = "C:\Program Files\Adobe\Adobe After Effects 2027\Support Files\AfterFX.exe"
$AER = "C:\Program Files\Adobe\Adobe After Effects 2027\Support Files\aerender.exe"
New-Item -ItemType Directory -Force "$A\qc" | Out-Null
function Run-AE([string]$name, [string]$tag, [int]$timeout = 300) {
	$done = "$A\_done_$tag.txt"; if (Test-Path $done) { Remove-Item $done }
	if (-not (Get-Process AfterFX -ErrorAction SilentlyContinue)) { Start-Process $AEX; Start-Sleep -Seconds 45 }
	$t0 = Get-Date
	$sp = ("$S\$name" -replace '\\', '/'); $dn = ($done -replace '\\', '/')
	$launch = 'try { $.evalFile("' + $sp + '"); } catch (e) { var f = new File("' + $dn + '"); f.encoding = "UTF-8"; f.open("w"); f.write("LAUNCH ERROR " + e.toString() + " @line " + e.line + " file " + e.fileName); f.close(); }'
	[IO.File]::WriteAllText("$A\_run.jsx", $launch, (New-Object System.Text.UTF8Encoding($false)))
	& $AEX -r "$A\_run.jsx"
	while (-not (Test-Path $done) -and ((Get-Date) - $t0).TotalSeconds -lt $timeout) { Start-Sleep -Milliseconds 600 }
	if (Test-Path $done) { "[$tag] $([int]((Get-Date)-$t0).TotalSeconds)s"; Get-Content $done -Encoding UTF8 } else { "[$tag] TIMEOUT sau $timeout s" }
}
