param([int]$Port = 8816)

$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot

$lanIps = Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
    Where-Object {
        $_.IPAddress -notlike '127.*' -and
        $_.IPAddress -notlike '169.254.*' -and
        $_.InterfaceAlias -notmatch 'Loopback|vEthernet|WSL|Bluetooth'
    } | Select-Object -ExpandProperty IPAddress -Unique

Write-Host ""
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "  语析 · LexiRead 英语教材课文精读工坊 · 本地/局域网服务" -ForegroundColor White
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "  本机电脑访问 : http://127.0.0.1:$Port/" -ForegroundColor Green
if ($lanIps) {
    foreach ($ip in $lanIps) {
        Write-Host "  手机/平板访问: http://${ip}:$Port/  (同一 Wi-Fi 下拍照上传)" -ForegroundColor Cyan
    }
}
Write-Host "  提示：按 Ctrl+C 可随时停止服务。" -ForegroundColor Gray
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host ""

$listener = New-Object System.Net.HttpListener
try {
    $listener.Prefixes.Add("http://+:$Port/")
    $listener.Start()
} catch {
    $listener = New-Object System.Net.HttpListener
    $listener.Prefixes.Add("http://127.0.0.1:$Port/")
    $listener.Start()
    Write-Host "  [提示] 如需手机局域网访问，请右键以管理员身份运行 启动英语精读助手.bat，或直接访问 GitHub Pages 在线版。" -ForegroundColor Yellow
}

$mime = @{
    '.html' = 'text/html; charset=utf-8'
    '.css'  = 'text/css; charset=utf-8'
    '.js'   = 'application/javascript; charset=utf-8'
    '.json' = 'application/manifest+json; charset=utf-8'
    '.svg'  = 'image/svg+xml'
    '.png'  = 'image/png'
    '.ico'  = 'image/x-icon'
}

while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $rel = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/'))
    if ([string]::IsNullOrEmpty($rel)) { $rel = 'index.html' }
    $file = Join-Path $root ($rel -replace '/', '\')
    if (Test-Path -LiteralPath $file -PathType Leaf) {
        $ext = [System.IO.Path]::GetExtension($file).ToLowerInvariant()
        $ctx.Response.ContentType = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { 'application/octet-stream' }
        $bytes = [System.IO.File]::ReadAllBytes($file)
        $ctx.Response.ContentLength64 = $bytes.Length
        $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
        $ctx.Response.StatusCode = 404
    }
    $ctx.Response.Close()
}
