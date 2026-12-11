<#
 inventory.ps1 — PURPOSE: read-only file inventory of D:\claude and D:\EDITOR-THOIDAIMOI for the owner-KB-to-Git task.
 INPUTS: none (roots hard-coded). OUTPUTS: data\files.csv (Root,RelPath,Ext,Bytes,LastWrite,InGit), data\gitdirs.txt
 DEPENDENCIES: Windows PowerShell 5.1+. USAGE: powershell -File inventory.ps1
 LIMITATIONS: skips D:\claude\_RIENG-TU entirely (private; never enumerated). Read-only; writes only into this task folder.
#>
$ErrorActionPreference='SilentlyContinue'
$out = Join-Path $PSScriptRoot 'data'; New-Item -ItemType Directory -Force $out | Out-Null
$roots = @('D:\claude','D:\EDITOR-THOIDAIMOI')
$rows = New-Object System.Collections.Generic.List[object]
$gitdirs = New-Object System.Collections.Generic.List[string]
foreach($root in $roots){
  $top = Get-ChildItem -LiteralPath $root -Force | Where-Object { $_.FullName -ne 'D:\claude\_RIENG-TU' }
  $stack = New-Object System.Collections.Stack
  foreach($t in $top){ $stack.Push($t) }
  while($stack.Count -gt 0){
    $it = $stack.Pop()
    if($it.PSIsContainer){
      if($it.Name -eq '.git'){ $gitdirs.Add($it.FullName); continue }
      if($it.Attributes -band [IO.FileAttributes]::ReparsePoint){ $rows.Add([pscustomobject]@{Root=$root;RelPath=$it.FullName.Substring($root.Length+1)+'\';Ext='<reparse>';Bytes=0;LastWrite=$it.LastWriteTime.ToString('s')}); continue }
      foreach($c in (Get-ChildItem -LiteralPath $it.FullName -Force)){ $stack.Push($c) }
    } else {
      if($it.Name -eq '.git'){ $gitdirs.Add($it.FullName+' (file)') }
      $rows.Add([pscustomobject]@{Root=$root;RelPath=$it.FullName.Substring($root.Length+1);Ext=$it.Extension.ToLower();Bytes=$it.Length;LastWrite=$it.LastWriteTime.ToString('s')})
    }
  }
}
$rows | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $out 'files.csv')
$gitdirs | Set-Content -Encoding UTF8 (Join-Path $out 'gitdirs.txt')
"files=$($rows.Count) gitdirs=$($gitdirs.Count)"
