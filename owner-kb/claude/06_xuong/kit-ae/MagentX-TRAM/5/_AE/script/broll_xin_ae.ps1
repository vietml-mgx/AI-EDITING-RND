# TRAM 5 · mở AE → thay B-roll "prompt đi xin" (p2_thay_broll_xin.jsx) → chụp QC P2_TR_MIX
$AEX = "C:\Program Files\Adobe\Adobe After Effects 2027\Support Files\AfterFX.exe"
Add-Type @"
using System; using System.Text; using System.Runtime.InteropServices;
public class WG2 { public delegate bool CB(IntPtr h, IntPtr l);
[DllImport("user32.dll")] public static extern bool EnumWindows(CB cb, IntPtr l);
[DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr h, out uint pid);
[DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr h);
[DllImport("user32.dll")] public static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
[DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
public static IntPtr Untitled(uint pid) { IntPtr f = IntPtr.Zero; EnumWindows((h, l) => { uint p; GetWindowThreadProcessId(h, out p); if (p == pid && IsWindowVisible(h)) { var sb = new StringBuilder(256); GetWindowText(h, sb, 256); if (sb.Length == 0) { f = h; return false; } } return true; }, IntPtr.Zero); return f; } }
"@
Add-Type -AssemblyName System.Windows.Forms
if (-not (Get-Process AfterFX -ErrorAction SilentlyContinue)) { Start-Process $AEX }
$t0 = Get-Date
do { Start-Sleep 4; $p = Get-Process AfterFX -ErrorAction SilentlyContinue | Select-Object -First 1
	if ($p -and $p.MainWindowTitle -notlike "Adobe After Effects*" -and ((Get-Date) - $t0).TotalSeconds -gt 40) { $h = [WG2]::Untitled([uint32]$p.Id); if ($h -ne [IntPtr]::Zero) { [WG2]::SetForegroundWindow($h) | Out-Null; Start-Sleep -Milliseconds 400; [System.Windows.Forms.SendKeys]::SendWait("{ENTER}"); "  (bam Continue hop thoai khoi dong)" } }
} while (-not ($p -and $p.MainWindowTitle -like "Adobe After Effects*") -and ((Get-Date) - $t0).TotalSeconds -lt 240)
Start-Sleep 8
. "G:\Duc Viet\MagentX\TRAM\2\QC\_AE\script\ae.ps1"; $S = "G:\Duc Viet\MagentX\TRAM\5\_AE\script\jsx"
Run-AE "p2_thay_broll_xin.jsx" "thaybx" 400
$q = "C:\Users\ceomg\viet-work\tram5\broll_xin\qc"; Remove-Item "$q\moi_f*.png" -ErrorAction SilentlyContinue
Run-AE "_qc_broll_xin.jsx" "qcbx" 400
$t1 = Get-Date; while (-not (Test-Path "$q\moi_f1280.png") -and ((Get-Date) - $t1).TotalSeconds -lt 120) { Start-Sleep 1 }
Start-Sleep 3; Get-ChildItem $q -Filter "moi_f*.png" | ForEach-Object { $_.Name }
