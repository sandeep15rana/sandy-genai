# Requires: Windows with Microsoft PowerPoint installed.
# Usage: powershell -ExecutionPolicy Bypass -File scripts/make-architecture-ppt.ps1 -Output "docs/IndiaChat-Architecture.pptx"

param(
  [string]$Output = "docs/IndiaChat-Architecture.pptx",
  [string]$DiagramPath = "docs/architecture-diagram.txt"
)

function New-TextBox($slide, $left, $top, $width, $height, $text, $fontName, $fontSize, $bold=$false) {
  $shape = $slide.Shapes.AddTextbox(1, $left, $top, $width, $height)
  $shape.TextFrame2.TextRange.Text = $text
  $shape.TextFrame2.TextRange.Font.Name = $fontName
  $shape.TextFrame2.TextRange.Font.Size = $fontSize
  $shape.TextFrame2.TextRange.Font.Bold = [Microsoft.Office.Core.MsoTriState]::msoTrue
  if (-not $bold) { $shape.TextFrame2.TextRange.Font.Bold = [Microsoft.Office.Core.MsoTriState]::msoFalse }
  return $shape
}

try {
  if (-not (Test-Path $DiagramPath)) {
    throw "Diagram file not found: $DiagramPath"
  }

  $diagram = Get-Content -Raw $DiagramPath
  $absOutput = Resolve-Path -LiteralPath (Split-Path -Parent $Output) -ErrorAction SilentlyContinue
  if (-not $absOutput) { New-Item -ItemType Directory -Force -Path (Split-Path -Parent $Output) | Out-Null }

  $pp = New-Object -ComObject PowerPoint.Application
  $pp.Visible = [Microsoft.Office.Core.MsoTriState]::msoTrue
  $pres = $pp.Presentations.Add()

  # Slide 1: Title
  $slide1 = $pres.Slides.Add(1, [Microsoft.Office.Interop.PowerPoint.PpSlideLayout]::ppLayoutTitle)
  $slide1.Shapes.Title.TextFrame2.TextRange.Text = "IndiaChat – Architecture"
  $slide1.Shapes.Title.TextFrame2.TextRange.Font.Size = 44
  $subtitle = $slide1.Shapes.Item(2)
  $subtitle.TextFrame2.TextRange.Text = "Web-first chat (Next.js + NestJS)"

  # Slide 2: Diagram
  $slide2 = $pres.Slides.Add(2, [Microsoft.Office.Interop.PowerPoint.PpSlideLayout]::ppLayoutBlank)
  New-TextBox -slide $slide2 -left 20 -top 20 -width 900 -height 520 -text $diagram -fontName "Consolas" -fontSize 12 | Out-Null

  # Slide 3: Flow Summary
  $slide3 = $pres.Slides.Add(3, [Microsoft.Office.Interop.PowerPoint.PpSlideLayout]::ppLayoutText)
  $slide3.Shapes.Title.TextFrame2.TextRange.Text = "Flow Summary"
  $bullets = @(
    "Web fetches chats/messages (SSR) and uses Socket.IO for live updates",
    "API exposes /chats and /chats/:id/messages; emits message:new",
    "ChatsService uses Prisma→Postgres when DATABASE_URL is set",
    "MockStore fallback when DB is not configured",
    "Redis reserved for Socket.IO adapter/presence (future)"
  ) -join "`r`n"
  $slide3.Shapes.Item(2).TextFrame2.TextRange.Text = $bullets
  $slide3.Shapes.Item(2).TextFrame2.TextRange.ParagraphFormat.Bullet.Visible = $true

  $fullOutput = Resolve-Path .\ | Join-Path -ChildPath $Output
  $pres.SaveAs($fullOutput)
  $pres.Close()
  $pp.Quit()

  Write-Host "Saved PowerPoint to: $fullOutput"
} catch {
  Write-Error $_
  exit 1
}

