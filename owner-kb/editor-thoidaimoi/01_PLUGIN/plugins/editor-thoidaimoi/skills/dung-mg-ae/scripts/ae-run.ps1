# ae-run.ps1: chạy script .jsx trong After Effects đang mở (Windows PowerShell 5.1+).
# Dùng:
#   . "<thư mục skill>\scripts\ae-run.ps1"
#   Set-AEWork "D:\du-an\_AE\work"                      # thư mục chứa launcher + file done (không cần dấu)
#   Invoke-AE "D:\du-an\_AE\script\canh1.jsx" "canh1"   # chạy, chờ, in log mà script ghi qua KF.done()
#   Invoke-AE "$PSScriptRoot\audit-keys.jsx" "audit" -ArgsText "COMP 1|COMP 2"
#   Save-AEFrames @(@("COMP 1", 30), @("COMP 1", 60)) "vong1"   # PNG vào <work>\qc\vong1\
# Trong .jsx: $.global.__KF (đường dẫn kf.jsx), $.global.__DONE (file báo xong), $.global.__ARGS, $.global.__TAG.
$script:KFDir = $PSScriptRoot
$script:AEWork = Join-Path $env:TEMP "ae-run"
function Find-AEExe {
	$c = Get-ChildItem "C:\Program Files\Adobe" -Directory -Filter "Adobe After Effects*" -ErrorAction SilentlyContinue |
		Sort-Object Name -Descending | ForEach-Object { Join-Path $_.FullName "Support Files\AfterFX.exe" } | Where-Object { Test-Path $_ } | Select-Object -First 1
	if (-not $c) { throw "Không tìm thấy AfterFX.exe trong C:\Program Files\Adobe" }
	$c
}
$script:AEX = $null   # tìm khi cần; đặt tay: Set-AEExe "<đường dẫn AfterFX.exe>" hoặc $env:AE_EXE
function Set-AEExe([string]$p) { $script:AEX = $p }
function Get-AEExe { if (-not $script:AEX) { $script:AEX = if ($env:AE_EXE) { $env:AE_EXE } else { Find-AEExe } }; $script:AEX }
function Set-AEWork([string]$dir) { $script:AEWork = $dir; New-Item -ItemType Directory -Force $dir | Out-Null }

if (-not ("AEWin" -as [type])) {
Add-Type @"
using System; using System.Text; using System.Runtime.InteropServices;
public class AEWin { public delegate bool EP(IntPtr h, IntPtr l);
 [DllImport("user32.dll")] public static extern bool EnumWindows(EP f, IntPtr l);
 [DllImport("user32.dll")] public static extern int GetClassName(IntPtr h, StringBuilder s, int n);
 [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr h, out uint p);
 [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr h);
 [DllImport("user32.dll")] public static extern bool PostMessage(IntPtr h, uint m, IntPtr w, IntPtr l);
 [DllImport("user32.dll")] public static extern bool EnumChildWindows(IntPtr p, EP f, IntPtr l);
 [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
 public static string Last = "";
 public static int CloseDialogs(uint pid){ int n=0; Last=""; EnumWindows((h,l)=>{ uint p; GetWindowThreadProcessId(h,out p);
  if(p==pid && IsWindowVisible(h)){ var c=new StringBuilder(256); GetClassName(h,c,256);
   if(c.ToString()=="#32770"){ var t=new StringBuilder(512); GetWindowText(h,t,512); if(t.ToString().StartsWith("Executing Script")) return true;
    Last += "[" + t + "] "; EnumChildWindows(h,(ch,l2)=>{ var s=new StringBuilder(2048); GetWindowText(ch,s,2048); if(s.Length>0) Last += s.ToString().Replace("\r"," ").Replace("\n"," ") + " | "; return true;}, IntPtr.Zero);
    PostMessage(h,0x0010,IntPtr.Zero,IntPtr.Zero); n++; } } return true;}, IntPtr.Zero); return n; } }
"@
}
function Confirm-AE {
	# chỉ giữ 1 AfterFX, mở nếu chưa có, chờ cửa sổ chính, tự đóng hộp thoại chặn
	# lệnh "AfterFX -r" tạo 1 tiến trình chuyển tiếp sống vài giây → chờ nó tự thoát trước khi đếm
	$t1 = Get-Date
	do { $ps = @(Get-Process AfterFX -ErrorAction SilentlyContinue); if ($ps.Count -gt 1) { Start-Sleep 1 } } while ($ps.Count -gt 1 -and ((Get-Date) - $t1).TotalSeconds -lt 20)
	if ($ps.Count -gt 1) { throw "Đang có $($ps.Count) cửa sổ After Effects chạy. Hãy lưu và tắt bớt, chỉ để 1 bản (không tự tắt để tránh mất dữ liệu)." }
	if ($ps.Count -eq 0) { Start-Process (Get-AEExe); Start-Sleep 20 }
	$t0 = Get-Date
	do {
		$p = Get-Process AfterFX -ErrorAction SilentlyContinue | Select-Object -First 1
		if ($p) { $n = [AEWin]::CloseDialogs([uint32]$p.Id); if ($n) { "đóng $n hộp thoại AE: " + [AEWin]::Last; Start-Sleep 4 } }
		$ok = $p -and ($p.MainWindowTitle -like "Adobe After Effects*")
		if (-not $ok) { Start-Sleep 3 }
	} while (-not $ok -and ((Get-Date) - $t0).TotalSeconds -lt 240)
	if (-not $ok) { "AE chưa sẵn sàng sau 240 s" }
}
function ConvertTo-JsPath([string]$p) {
	$p = $p -replace '\\', '/'
	-join ($p.ToCharArray() | ForEach-Object { if ([int]$_ -gt 127) { '\u{0:x4}' -f [int]$_ } elseif ($_ -eq '"') { '\"' } else { $_ } })
}
function Invoke-AE([string]$Jsx, [string]$Tag = "run", [string]$ArgsText = "", [int]$Timeout = 600) {
	New-Item -ItemType Directory -Force $script:AEWork | Out-Null
	Confirm-AE
	$done = Join-Path $script:AEWork "_done_$Tag.txt"; Remove-Item $done -ErrorAction SilentlyContinue
	$kf = ConvertTo-JsPath (Join-Path $script:KFDir "kf.jsx"); $js = ConvertTo-JsPath $Jsx; $dn = ConvertTo-JsPath $done
	$ar = ConvertTo-JsPath $ArgsText
	$launch = '$.global.__TAG="' + $Tag + '"; $.global.__KF="' + $kf + '"; $.global.__DONE="' + $dn + '"; $.global.__ARGS="' + $ar + '"; ' +
		'try { app.beginUndoGroup("' + $Tag + '"); $.evalFile(new File("' + $js + '")); app.endUndoGroup(); } catch (e) { try{app.endUndoGroup();}catch(e2){} var f = new File("' + $dn + '"); f.encoding = "UTF-8"; f.open("w"); f.write("LỖI " + e.toString() + " @dòng " + e.line + " " + e.fileName); f.close(); }'
	$run = Join-Path $script:AEWork "_run.jsx"
	[IO.File]::WriteAllText($run, $launch, (New-Object System.Text.UTF8Encoding($true)))
	$t0 = Get-Date
	& (Get-AEExe) -r $run
	while (-not (Test-Path $done) -and ((Get-Date) - $t0).TotalSeconds -lt $Timeout) {
		Start-Sleep -Milliseconds 800
		$p = Get-Process AfterFX -ErrorAction SilentlyContinue | Select-Object -First 1
		if ($p -and ((Get-Date) - $t0).TotalSeconds -gt 20) { $n = [AEWin]::CloseDialogs([uint32]$p.Id); if ($n) { "!! đóng $n hộp thoại giữa chừng: " + [AEWin]::Last } }
	}
	if (Test-Path $done) { "[$Tag] $([int]((Get-Date) - $t0).TotalSeconds)s"; Get-Content $done -Encoding UTF8 } else { "[$Tag] HẾT GIỜ sau $Timeout s (script chưa gọi KF.done?)" }
}
function Save-AEFrames([object[]]$Jobs, [string]$Tag, [int]$Div = 2) {
	# nhận @(@("COMP",30), @("COMP",60)) hoặc 1 job @("COMP",30) hoặc chuỗi "COMP|30"
	if ($Jobs.Count -gt 0 -and -not ($Jobs[0] -is [array]) -and -not ("$($Jobs[0])".Contains("|"))) { $Jobs = , $Jobs }
	$Jobs = @($Jobs | ForEach-Object { if ($_ -is [string]) { $x = $_.Split("|"); , @($x[0], [int]$x[1]) } else { , $_ } })
	$dir = Join-Path $script:AEWork "qc\$Tag"; New-Item -ItemType Directory -Force $dir | Out-Null
	$arr = @(); $k = 0
	foreach ($j in $Jobs) { $o = (Join-Path $dir ("q{0:D3}_{1}_{2}.png" -f $k, ($j[0] -replace '[^\w]', '_'), $j[1])) -replace '\\', '/'; $arr += @{ comp = $j[0]; frame = $j[1]; out = $o }; $k++ }
	$json = Join-Path $script:AEWork "qc_$Tag.json"
	[IO.File]::WriteAllText($json, (@{ div = $Div; jobs = $arr } | ConvertTo-Json -Depth 4), (New-Object System.Text.UTF8Encoding($false)))
	Invoke-AE (Join-Path $script:KFDir "qc-frames.jsx") "qc_$Tag" -ArgsText $json -Timeout 900
	$t1 = Get-Date; while (((Get-ChildItem $dir -Filter *.png).Count -lt $Jobs.Count) -and ((Get-Date) - $t1).TotalSeconds -lt 90) { Start-Sleep 1 }
	"PNG: " + (Get-ChildItem $dir -Filter *.png).Count + "/" + $Jobs.Count + " → $dir"
}
function Test-Space([string]$Drive = "", [int]$MinGB = 10, [int]$NeedGB = 0) {
	if (-not $Drive) { $Drive = (Split-Path -Qualifier $script:AEWork).TrimEnd(":") }
	$free = [math]::Round((Get-PSDrive $Drive).Free / 1GB, 1)
	if ($free - $NeedGB -lt $MinGB) { throw "DỪNG: ổ $Drive còn $free GB, cần giữ ≥ $MinGB GB (bước này cần thêm $NeedGB GB)" }
	"ổ $Drive còn $free GB: đủ"
}
