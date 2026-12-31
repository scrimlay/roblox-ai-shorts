$ErrorActionPreference = "Stop"
Set-Location -LiteralPath $PSScriptRoot
$env:W = '1080'
python sound.py
node run.cjs frames 0 4500 | Tee-Object -FilePath render.log
if ($LASTEXITCODE -ne 0) { throw 'Frame render failed' }
if ((Get-ChildItem -LiteralPath frames -Filter '*.jpg').Count -ne 4500) {throw 'Missing frames'}
& (Join-Path $PSScriptRoot 'encode.ps1')

