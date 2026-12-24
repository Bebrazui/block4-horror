param(
  [string]$Message = "OTA update"
)
$ErrorActionPreference = "Stop"
$proj = (Resolve-Path "$PSScriptRoot\..").Path
Set-Location $proj

npm run build
if ($LASTEXITCODE -ne 0) { throw "vite build failed" }

$otaDir = "$proj\ota"
$verPath = "$otaDir\version.json"
$nextVer = 1
if (Test-Path $verPath) {
  $prev = Get-Content $verPath -Raw | ConvertFrom-Json
  $nextVer = [int]$prev.version + 1
  Get-ChildItem $otaDir | Remove-Item -Recurse -Force
} else {
  New-Item -ItemType Directory -Force -Path $otaDir | Out-Null
}

Copy-Item -Recurse -Force "$proj\dist\*" $otaDir
$distRoot = (Resolve-Path "$proj\dist").Path
$files = @(Get-ChildItem -Recurse -File $distRoot | ForEach-Object {
  $_.FullName.Substring($distRoot.Length + 1).Replace('\', '/')
} | Sort-Object)

$manifest = @{
  version = $nextVer
  files = $files
} | ConvertTo-Json -Depth 4
[System.IO.File]::WriteAllText($verPath, $manifest, (New-Object System.Text.UTF8Encoding($false)))

git add -A
git commit -m "$Message (OTA v$nextVer)"
git push origin master
"OTA_PUBLISHED: v$nextVer ($($files.Count) files)"
