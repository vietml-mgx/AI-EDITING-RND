<#
 classify.ps1 — PURPOSE: assign every inventoried file to A (push), B (owner decides), C (exclude), R (third-party repo -> submodule).
 INPUTS: data\files.csv (from inventory.ps1). OUTPUTS: data\classified.csv (+Class, Reason), data\class_summary.csv
 DEPENDENCIES: PowerShell 5.1. USAGE: powershell -File classify.ps1
 LIMITATIONS: rule-based on path + extension + size; secret-scan results are applied later (scan.ps1). Read-only on sources.
 NOTE: PowerShell variables are case-insensitive — never name a flag $E/$C next to $e (bug found 2026-12-11).
#>
$d = Join-Path $PSScriptRoot 'data'
$cat = @{}
function Add($k,$v){ foreach($x in $v){ $cat[$x]=$k } }
Add 'font' @('.ttf','.otf','.woff','.woff2','.ttc','.fon','.eot','.pfb')
Add 'audio' @('.wav','.mp3','.aac','.m4a','.flac','.ogg','.aif','.aiff','.opus','.wma')
Add 'exe' @('.exe','.msi','.dll','.pyd','.so','.dylib','.sys','.node','.com','.appx','.msix','.aex','.zxp')
Add 'model' @('.pt','.pth','.safetensors','.onnx','.ckpt','.gguf','.bin','.h5','.tflite','.pb','.npz','.npy','.ggml','.engine')
Add 'compiled' @('.pyc','.pyo','.jsxbin','.class','.wasm','.o','.obj','.lib','.a')
Add 'archive' @('.zip','.rar','.7z','.tar','.gz','.tgz','.bz2','.xz','.skill','.whl','.nupkg','.crx')
Add 'preset' @('.ffx','.prfpset','.mogrt','.cube','.3dl','.look','.lut','.epr')
Add 'image' @('.png','.jpg','.jpeg','.gif','.webp','.bmp','.tif','.tiff','.svg','.ico','.psd','.ai','.exr','.hdr','.tga','.heic','.avif','.eps')
Add 'video' @('.mp4','.mov','.mkv','.webm','.avi','.m4v','.mxf','.flv','.wmv')
Add 'project' @('.aep','.aepx','.prproj','.drp','.blend','.blend1','.c4d','.draft')
Add 'pdf' @('.pdf')
$reasonC = @{ font='Font (nhiều font thương mại: SFU Futura, SF Pro) — không phát hành lại'; audio='Audio/SFX (asset có license/nguồn không rõ)'; exe='File thực thi / thư viện nhị phân / plugin AE (.aex)'; model='Model AI (nặng, có license riêng)'; compiled='Mã đã biên dịch (tạo lại được)'; archive='File nén (trùng nội dung hoặc gói asset/cài đặt)'; preset='Preset/LUT (.ffx/.cube…) — license không rõ' }
$rows = Import-Csv (Join-Path $d 'files.csv')
$out = New-Object System.Collections.Generic.List[object]
foreach($r in $rows){
  $root = Split-Path $r.Root -Leaf; $p = $r.RelPath.ToLower(); $x = $r.Ext; $b=[int64]$r.Bytes
  $k = $cat[$x]; if(-not $k){ $k='other' }
  $isE = ($root -eq 'EDITOR-THOIDAIMOI'); $isC = ($root -eq 'claude')
  $cls=$null; $why=$null
  if($x -eq '<reparse>'){ $cls='C'; $why='Junction (đường tắt) — trùng, không đi theo' }
  elseif($isE -and $p.StartsWith('04_cai-dat\repos\')){ $cls='R'; $why='Repo bên thứ ba (bản giải nén zip, không có .git) → dùng git submodule' }
  elseif($isE -and $p -match '^04_cai-dat\\(tools|cache|models|venv-[^\\]+)\\'){ $cls='C'; $why='Runtime cài đặt: Python/Blender/uv/npm, venv, cache, model AI' }
  elseif($isE -and $p.StartsWith('04_cai-dat\surehand\')){ $cls='C'; $why='Bản build MCP bên thứ ba (Surehand)' }
  elseif($isE -and $p.StartsWith('04_cai-dat\fonts\')){ $cls='C'; $why=$reasonC['font'] }
  elseif($isE -and $p.StartsWith('04_cai-dat\ae-plugins\') -and $x -notin @('.txt','.ps1','.md')){ $cls='C'; $why='Plugin/preset/project AE bên thứ ba (.aex/.ffx/.zip/.aep/.pdf)' }
  elseif($isE -and $p -match '^04_cai-dat\\xuong-thu\\(node_modules|xuat|qa|\.tmp)\\'){ $cls='C'; $why='Xưởng thử: node_modules / video xuất / ảnh soát QA / file tạm (không phải kiến thức, rất nặng)' }
  elseif($p -match '\\bundle\\[^\\]+\.js$'){ $cls='C'; $why='Bundle JS đã build (webpack) — chứa code thư viện bên thứ ba, tạo lại được' }
  elseif($p -match '\\(node_modules|__pycache__|\.venv|site-packages)\\'){ $cls='C'; $why='Thư mục phụ thuộc/cache tạo lại được' }
  elseif($isE -and $p.StartsWith('06_phat-hanh\')){ $cls='C'; $why='Bản zip phát hành đã đóng gói (trùng nội dung, >50 MB)' }
  elseif($isC -and $p -match '^07_asset\\(font|sfx|preset-capcut)\\'){ $cls='C'; $why='Asset thương mại/có license (font SFU Futura, SF Pro; SFX; preset CapCut)' }
  elseif($isC -and $p -eq 'manifest.csv'){ $cls='C'; $why='Chứa 311 dòng tên/hash file trong _RIENG-TU — tạo manifest mới cho bản sạch' }
  elseif($b -gt 52428800){ $cls='C'; $why='File > 50 MB' }
  elseif($reasonC.ContainsKey($k)){ $cls='C'; $why=$reasonC[$k] }
  elseif($isC -and $p.StartsWith('03_memory\')){ $cls='B'; $why='Memory cá nhân của Claude (03_memory)' }
  elseif($isE -and $p.StartsWith('03_setting\memory\')){ $cls='B'; $why='Memory cá nhân của Claude (bản sao 03_SETTING\memory)' }
  elseif($isC -and $p.StartsWith('08_hoi-thoai\')){ $cls='B'; $why='Trích hội thoại owner + Claude (08_hoi-thoai)' }
  elseif($p.StartsWith('_log\')){ $cls='B'; $why='Log máy (robocopy, báo cáo quét) — chứa đường dẫn máy; đề xuất không đưa' }
  elseif($isC -and $p.StartsWith('04_kien-thuc\content\')){ $cls='B'; $why='Dữ liệu/chiến lược kênh, analytics IG/TikTok (04_kien-thuc\content)' }
  elseif($isC -and $p -match '^02_skill\\claude-ai\\higgsfield-'){ $cls='B'; $why='Skill ghi phương pháp của người khác (Tigran/Victor) — 00_DOC-TRUOC bảo hỏi quyền trước khi chia sẻ' }
  elseif($isC -and $p.StartsWith('02_skill\remotion\')){ $cls='B'; $why='Skill Remotion (bên thứ ba, chép từ remotion-dev/skills — repo không có file LICENSE) — nên dẫn link' }
  elseif($isC -and $p.StartsWith('06_xuong\capcut-tools\work\')){ $cls='B'; $why='Draft CapCut thử nghiệm (JSON lớn, chứa đường dẫn máy/media)' }
  elseif($p -match 'kho-ref\\' -and ($x -eq '.srt' -or $p -match '\\transcript\\')){ $cls='B'; $why='Transcript reel của creator khác — bản quyền' }
  elseif(($k -eq 'image' -or $k -eq 'video') -and $p -match 'kho-ref\\'){ $cls='B'; $why='Frame sheet / ảnh / clip chụp từ reel của creator khác — bản quyền' }
  elseif($isC -and $p.StartsWith('07_asset\logo-magentx\')){ $cls='B'; $why='Logo/intro thương hiệu MagentX — owner quyết' }
  elseif($k -eq 'image'){ $cls='B'; $why='Ảnh (chụp màn hình, ảnh người, footage mẫu) — owner quyết' }
  elseif($k -eq 'video'){ $cls='B'; $why='Video — owner quyết' }
  elseif($k -eq 'pdf'){ $cls='B'; $why='PDF tài liệu (có thể là tài liệu mua/của người khác)' }
  elseif($k -eq 'project'){ $cls='B'; $why='File project nhị phân (.blend/.aep) — owner quyết' }
  elseif($k -eq 'other' -and $b -gt 1048576){ $cls='B'; $why='Định dạng lạ > 1 MB' }
  else { $cls='A'; $why='Kiến thức dạng chữ / code tự viết' }
  $out.Add([pscustomobject]@{Root=$root;RelPath=$r.RelPath;Ext=$x;Bytes=$b;Class=$cls;Reason=$why})
}
$out | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $d 'classified.csv')
$out | group Root,Class,Reason | % { $f=$_.Group[0]; [pscustomobject]@{Root=$f.Root;Class=$f.Class;Reason=$f.Reason;Files=$_.Count;MB=[math]::Round((($_.Group|measure Bytes -Sum).Sum)/1MB,2)} } | sort Root,Class,Reason | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $d 'class_summary.csv')
'ok'
