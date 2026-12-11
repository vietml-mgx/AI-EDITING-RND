<#
 summarize.ps1 — PURPOSE: aggregate tools\data\files.csv into dir tree (depth 1-3) and category tables.
 INPUTS: tools\data\files.csv. OUTPUTS: tools\data\tree.csv, tools\data\cats.csv, tools\data\cats_top2.csv
 DEPENDENCIES: PowerShell 5.1. USAGE: powershell -File summarize.ps1. LIMITATIONS: category by extension only.
#>
$d = Join-Path $PSScriptRoot 'data'
$map = @{}
function Add($k,$v){ foreach($e in $v){ $map[$e]=$k } }
Add 'markdown' @('.md','.markdown','.mdx')
Add 'text-data' @('.txt','.csv','.tsv','.json','.jsonl','.yaml','.yml','.toml','.ini','.cfg','.conf','.xml','.html','.htm','.srt','.vtt','.log','.rst','.docx','.pdf','.ipynb','.lock','.env','.gitignore','.gitattributes','.editorconfig')
Add 'code' @('.py','.js','.ts','.tsx','.jsx','.jsxinc','.mjs','.cjs','.ps1','.psm1','.bat','.cmd','.sh','.css','.scss','.lua','.c','.h','.cpp','.hpp','.cs','.java','.go','.rs','.glsl','.frag','.vert','.hlsl','.osl','.sql','.r','.vbs','.pyi')
Add 'compiled-code' @('.pyc','.pyo','.jsxbin','.map','.class','.wasm','.o','.obj','.lib','.a')
Add 'image' @('.png','.jpg','.jpeg','.gif','.webp','.bmp','.tif','.tiff','.svg','.ico','.psd','.ai','.exr','.hdr','.tga','.heic','.avif','.eps')
Add 'video' @('.mp4','.mov','.mkv','.webm','.avi','.m4v','.mxf','.flv','.wmv','.gifv')
Add 'audio' @('.wav','.mp3','.aac','.m4a','.flac','.ogg','.aif','.aiff','.opus','.wma')
Add 'font' @('.ttf','.otf','.woff','.woff2','.ttc','.fon','.eot','.pfb')
Add 'preset-lut' @('.ffx','.prfpset','.mogrt','.cube','.3dl','.look','.lut','.epr','.aex','.plugin','.prm','.xmp','.dat')
Add 'nle-project' @('.aep','.aepx','.prproj','.drp','.fcpxml','.blend','.blend1','.c4d','.draft','.edl','.otio','.aet')
Add 'archive' @('.zip','.rar','.7z','.tar','.gz','.tgz','.bz2','.xz','.skill','.whl','.nupkg','.crx','.zxp')
Add 'executable-lib' @('.exe','.msi','.dll','.pyd','.so','.dylib','.sys','.node','.bin2','.com','.appx','.msix','.cat','.manifest','.mui')
Add 'ai-model' @('.pt','.pth','.safetensors','.onnx','.ckpt','.gguf','.bin','.h5','.tflite','.pb','.npz','.npy','.model','.ggml','.engine')
$rows = Import-Csv (Join-Path $d 'files.csv')
$tree=@{}; $cats=@{}; $cat2=@{}
foreach($r in $rows){
  $b=[int64]$r.Bytes; $cat = $map[$r.Ext]; if(-not $cat){ $cat='other' }
  $rootn = Split-Path $r.Root -Leaf
  $parts = $r.RelPath.Split('\')
  $n = [Math]::Min(3, $parts.Length-1)
  for($i=1;$i -le $n;$i++){
    $k = $rootn + '\' + (($parts[0..($i-1)]) -join '\')
    if(-not $tree.ContainsKey($k)){ $tree[$k]=@(0,[int64]0,$i) }
    $tree[$k][0]++; $tree[$k][1]+=$b
  }
  $ck = $rootn+'|'+$cat
  if(-not $cats.ContainsKey($ck)){ $cats[$ck]=@(0,[int64]0) }; $cats[$ck][0]++; $cats[$ck][1]+=$b
  $top = if($parts.Length -gt 1){ $parts[0] } else { '(root files)' }
  $c2 = $rootn+'|'+$top+'|'+$cat
  if(-not $cat2.ContainsKey($c2)){ $cat2[$c2]=@(0,[int64]0) }; $cat2[$c2][0]++; $cat2[$c2][1]+=$b
}
$tree.GetEnumerator() | % { [pscustomobject]@{Path=$_.Key;Depth=$_.Value[2];Files=$_.Value[0];MB=[math]::Round($_.Value[1]/1MB,2)} } | sort Path | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $d 'tree.csv')
$cats.GetEnumerator() | % { $p=$_.Key.Split('|'); [pscustomobject]@{Root=$p[0];Category=$p[1];Files=$_.Value[0];MB=[math]::Round($_.Value[1]/1MB,2)} } | sort Root,Category | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $d 'cats.csv')
$cat2.GetEnumerator() | % { $p=$_.Key.Split('|'); [pscustomobject]@{Root=$p[0];Top=$p[1];Category=$p[2];Files=$_.Value[0];MB=[math]::Round($_.Value[1]/1MB,2)} } | sort Root,Top,Category | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $d 'cats_top.csv')
# unknown extensions top list
$rows | ? { -not $map[$_.Ext] } | group Ext | sort Count -desc | select -first 40 Name,Count | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $d 'other_ext.csv')
'done'
