# TRAM 5 · render 3 bản full đã grade (bật lần lượt look 1/2/3 trong GOC → lưu → tắt AE → aerender P2_TR_MIX) rồi trả GOC về gốc (look 0)
$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')
$AEX = "C:\Program Files\Adobe\Adobe After Effects 2027\Support Files\AfterFX.exe"; $g = "C:\Users\ceomg\viet-work\tram5\grade"; $x = "C:\Users\ceomg\viet-work\tram5\xuat"; $r = "C:\Users\ceomg\viet-work\tram5\render"
$TEN = @{ 1 = "TEAL-TOI"; 2 = "FILM-AM-MEM"; 3 = "MOODY-TUONG-PHAN" }
Add-Type @"
using System; using System.Text; using System.Runtime.InteropServices;
public class WG { public delegate bool CB(IntPtr h, IntPtr l);
[DllImport("user32.dll")] public static extern bool EnumWindows(CB cb, IntPtr l);
[DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr h, out uint pid);
[DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr h);
[DllImport("user32.dll")] public static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
[DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
public static IntPtr Untitled(uint pid) { IntPtr f = IntPtr.Zero; EnumWindows((h, l) => { uint p; GetWindowThreadProcessId(h, out p); if (p == pid && IsWindowVisible(h)) { var sb = new StringBuilder(256); GetWindowText(h, sb, 256); if (sb.Length == 0) { f = h; return false; } } return true; }, IntPtr.Zero); return f; } }
"@
Add-Type -AssemblyName System.Windows.Forms
function Open-AE {
	if (-not (Get-Process AfterFX -ErrorAction SilentlyContinue)) { Start-Process $AEX }
	$t0 = Get-Date
	do { Start-Sleep 4; $p = Get-Process AfterFX -ErrorAction SilentlyContinue | Select-Object -First 1
		if ($p -and $p.MainWindowTitle -notlike "Adobe After Effects*" -and ((Get-Date) - $t0).TotalSeconds -gt 40) { $h = [WG]::Untitled([uint32]$p.Id); if ($h -ne [IntPtr]::Zero) { [WG]::SetForegroundWindow($h) | Out-Null; Start-Sleep -Milliseconds 400; [System.Windows.Forms.SendKeys]::SendWait("{ENTER}"); "  (bam Continue hop thoai khoi dong)" } }
	} while (-not ($p -and $p.MainWindowTitle -like "Adobe After Effects*") -and ((Get-Date) - $t0).TotalSeconds -lt 240)
	Start-Sleep 8
}
. "G:\Duc Viet\MagentX\TRAM\2\QC\_AE\script\ae.ps1"; $S = "G:\Duc Viet\MagentX\TRAM\5\_AE\script\jsx"
foreach ($n in 1, 2, 3, 0) {
	Open-AE; Set-Content "$g\_look.txt" "$n" -Encoding ascii; Run-AE "grade_set.jsx" "gset" 300; Run-AE "_luu_tat_ae.jsx" "tatae" 120; Start-Sleep 8
	if ($n -eq 0) { "GOC tra ve goc"; break }
	& "G:\Duc Viet\MagentX\TRAM\5\_AE\script\p1_render.ps1" -Ten "TRAM5_GRADE-$n-$($TEN[$n])" -Comp "P2_TR_MIX" -Ghep
	Copy-Item "$r\TRAM5_GRADE-$n-$($TEN[$n]).mp4", "$r\TRAM5_GRADE-$n-$($TEN[$n])_nhe.mp4" $x -Force
}
Get-ChildItem $x -Filter "TRAM5_GRADE*" | ForEach-Object { "{0}  {1:N1} MB" -f $_.Name, ($_.Length / 1MB) }
