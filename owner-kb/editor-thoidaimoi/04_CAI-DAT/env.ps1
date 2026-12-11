# Mi trng c lp: mi th ci/cache nm trong D:\EDITOR-THOIDAIMOI\04_CAI-DAT (Vit cht 2026-11-10).
# Dng: . "D:\EDITOR-THOIDAIMOI\04_CAI-DAT\env.ps1"
$global:CLAUDE_SETUP = 'D:\EDITOR-THOIDAIMOI\04_CAI-DAT'
$env:UV_PYTHON_INSTALL_DIR = "$CLAUDE_SETUP\tools\python"
$env:UV_CACHE_DIR          = "$CLAUDE_SETUP\cache\uv"
$env:UV_TOOL_DIR           = "$CLAUDE_SETUP\tools\uv-tools"
$env:UV_TOOL_BIN_DIR       = "$CLAUDE_SETUP\tools\uv-tools\bin"
$env:UV_PYTHON_PREFERENCE  = 'only-managed'
$env:UV_NO_MODIFY_PATH     = '1'
$env:NUMBA_CACHE_DIR       = "$CLAUDE_SETUP\cache\numba"
$env:HF_HOME               = "$CLAUDE_SETUP\cache\hf"
$env:npm_config_cache      = "$CLAUDE_SETUP\cache\npm"
$env:PIP_CACHE_DIR         = "$CLAUDE_SETUP\cache\pip"
$env:PATH = "$CLAUDE_SETUP\tools\uv;$CLAUDE_SETUP\tools\uv-tools\bin;$CLAUDE_SETUP\venv\Scripts;$env:PATH"
function global:Check-Space([int]$needGB = 2) {
	$g = [math]::Round((Get-PSDrive G).Free / 1GB, 1); $c = [math]::Round((Get-PSDrive C).Free / 1GB, 1)
	if ($g - $needGB -lt 20 -or $c -lt 15) { throw "DUNG: o G con $g GB, o C con $c GB (nguong G>=20 - Viet cho phep 2026-11-11, C>=15)" }
	"o G con $g GB, o C con $c GB - du cho buoc can $needGB GB"
}
$env:UV_PYTHON_BIN_DIR = "$CLAUDE_SETUP\tools\python\bin"
$global:PY = "$CLAUDE_SETUP\tools\python\cpython-3.12.16-windows-x86_64-none\python.exe"
