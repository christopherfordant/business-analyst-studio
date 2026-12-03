# Bridge to the ChatGPT desktop app (protocols/chatgpt-communication.md). Win32 only, no third-party installs.
# Usage:
#   .\chatgpt_bridge.ps1 -Action snap  -Out <png>
#   .\chatgpt_bridge.ps1 -Action send  -Image <png> -TextFile <utf8 txt>
#   .\chatgpt_bridge.ps1 -Action read  -OutDir <dir> -Steps 12 -Notches 3   (scrolls UP from current position, one capture per step)
#   .\chatgpt_bridge.ps1 -Action bottom                                      (scrolls to the latest message)
param([string]$Action, [string]$Out, [string]$Image, [string]$TextFile, [string]$OutDir, [int]$Steps = 10, [int]$Notches = 3)
Add-Type -AssemblyName System.Drawing, System.Windows.Forms
Add-Type @"
using System; using System.Runtime.InteropServices;
public class CB {
 [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
 [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
 [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
 [DllImport("user32.dll")] public static extern bool SetCursorPos(int x,int y);
 [DllImport("user32.dll")] public static extern bool GetCursorPos(out POINT p);
 [DllImport("user32.dll")] public static extern void mouse_event(uint f,int x,int y,int d,IntPtr e);
 [DllImport("user32.dll")] public static extern void keybd_event(byte v,byte s,uint f,IntPtr e);
 [DllImport("user32.dll")] public static extern bool PrintWindow(IntPtr h, IntPtr dc, uint f);
 [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr h, out RECT r);
 public struct RECT { public int L,T,R,B; } public struct POINT { public int X,Y; } }
"@
[CB]::SetProcessDPIAware() | Out-Null
$p = Get-Process | Where-Object { $_.MainWindowTitle -like 'ChatGPT*' } | Select-Object -First 1
if (-not $p) { Write-Error 'ChatGPT window not found'; exit 2 }
$h = $p.MainWindowHandle
function Get-Rect { $r = New-Object CB+RECT; [CB]::GetWindowRect($h, [ref]$r) | Out-Null; $r }
function Save-Snap([string]$path) { $r = Get-Rect; $b = New-Object System.Drawing.Bitmap ($r.R-$r.L), ($r.B-$r.T); $g = [System.Drawing.Graphics]::FromImage($b); $dc = $g.GetHdc(); [CB]::PrintWindow($h, $dc, 2) | Out-Null; $g.ReleaseHdc($dc); $g.Dispose(); $b.Save($path); $b.Dispose() }
function Key([byte]$vk, [switch]$Ctrl) { if ($Ctrl) { [CB]::keybd_event(0x11,0,0,[IntPtr]::Zero) }; [CB]::keybd_event($vk,0,0,[IntPtr]::Zero); [CB]::keybd_event($vk,0,2,[IntPtr]::Zero); if ($Ctrl) { [CB]::keybd_event(0x11,0,2,[IntPtr]::Zero) } }
$prev = [CB]::GetForegroundWindow(); $pt = New-Object CB+POINT; [CB]::GetCursorPos([ref]$pt) | Out-Null
function Focus-Chat { [CB]::keybd_event(0x12,0,0,[IntPtr]::Zero); [CB]::SetForegroundWindow($h) | Out-Null; [CB]::keybd_event(0x12,0,2,[IntPtr]::Zero); Start-Sleep -Milliseconds 400 }
function Restore { [CB]::SetCursorPos($pt.X, $pt.Y) | Out-Null; [CB]::SetForegroundWindow($prev) | Out-Null }
$r = Get-Rect; $w = $r.R - $r.L; $ht = $r.B - $r.T
$convX = [int]($r.L + $w * 0.68); $convY = [int]($r.T + $ht * 0.5)
switch ($Action) {
  'snap' { Save-Snap $Out }
  'bottom' { Focus-Chat; [CB]::SetCursorPos($convX, $convY) | Out-Null; for ($i=0; $i -lt 60; $i++) { [CB]::mouse_event(0x0800,0,0,-360,[IntPtr]::Zero); Start-Sleep -Milliseconds 30 }; Restore }
  'read' { New-Item -ItemType Directory -Force $OutDir | Out-Null; Focus-Chat; [CB]::SetCursorPos($convX, $convY) | Out-Null
    for ($i=1; $i -le $Steps; $i++) { for ($k=0; $k -lt $Notches; $k++) { [CB]::mouse_event(0x0800,0,0,120,[IntPtr]::Zero); Start-Sleep -Milliseconds 70 }; Start-Sleep -Milliseconds 600; Save-Snap (Join-Path $OutDir ("r{0:D2}.png" -f $i)) }
    Restore }
  'send' {
    # Composer: bottom centre of the conversation pane (verified on capture before use).
    $inX = [int]($r.L + $w * 0.48); $inY = [int]($r.B - 58)
    # Scroll to the latest message first: when the view is scrolled up, the composer click can miss (q8, 2026-12-02).
    Focus-Chat; [CB]::SetCursorPos($convX, $convY) | Out-Null; for ($i=0; $i -lt 60; $i++) { [CB]::mouse_event(0x0800,0,0,-360,[IntPtr]::Zero); Start-Sleep -Milliseconds 20 }; Start-Sleep -Milliseconds 400
    [CB]::SetCursorPos($inX, $inY) | Out-Null; [CB]::mouse_event(0x0002,0,0,0,[IntPtr]::Zero); [CB]::mouse_event(0x0004,0,0,0,[IntPtr]::Zero); Start-Sleep -Milliseconds 300
    if ($Image) { [System.Windows.Forms.Clipboard]::SetImage([System.Drawing.Image]::FromFile($Image)); Key 0x56 -Ctrl; Start-Sleep -Seconds 4 }
    if ($TextFile) { [System.Windows.Forms.Clipboard]::SetText([IO.File]::ReadAllText($TextFile, [Text.Encoding]::UTF8)); Key 0x56 -Ctrl; Start-Sleep -Milliseconds 800 }
    Save-Snap ($Out); Key 0x0D; Start-Sleep -Milliseconds 800; Restore }
}
