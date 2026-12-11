import AppKit
import Foundation

let width = 1200
let height = 630
let root = URL(fileURLWithPath: FileManager.default.currentDirectoryPath)
let imageURL = root.appendingPathComponent("public/og-image.png")
let logoURL = root.appendingPathComponent("public/brand/daftar-wordmark.png")

func color(_ hex: UInt32, alpha: CGFloat = 1) -> NSColor {
  NSColor(
    red: CGFloat((hex >> 16) & 0xff) / 255,
    green: CGFloat((hex >> 8) & 0xff) / 255,
    blue: CGFloat(hex & 0xff) / 255,
    alpha: alpha
  )
}

func roundedRect(_ rect: NSRect, radius: CGFloat, fill: NSColor, stroke: NSColor? = nil, lineWidth: CGFloat = 1) {
  let path = NSBezierPath(roundedRect: rect, xRadius: radius, yRadius: radius)
  fill.setFill()
  path.fill()
  if let stroke {
    stroke.setStroke()
    path.lineWidth = lineWidth
    path.stroke()
  }
}

func drawText(
  _ text: String,
  in rect: NSRect,
  size: CGFloat,
  fontName: String = "GeezaPro",
  textColor: NSColor,
  alignment: NSTextAlignment = .left,
  direction: NSWritingDirection = .natural
) {
  let paragraph = NSMutableParagraphStyle()
  paragraph.alignment = alignment
  paragraph.baseWritingDirection = direction
  let font = NSFont(name: fontName, size: size) ?? NSFont.systemFont(ofSize: size)
  (text as NSString).draw(
    in: rect,
    withAttributes: [
      .font: font,
      .foregroundColor: textColor,
      .paragraphStyle: paragraph,
    ]
  )
}

guard
  let bitmap = NSBitmapImageRep(
    bitmapDataPlanes: nil,
    pixelsWide: width,
    pixelsHigh: height,
    bitsPerSample: 8,
    samplesPerPixel: 4,
    hasAlpha: true,
    isPlanar: false,
    colorSpaceName: .deviceRGB,
    bytesPerRow: 0,
    bitsPerPixel: 0
  ),
  let graphics = NSGraphicsContext(bitmapImageRep: bitmap),
  let logo = NSImage(contentsOf: logoURL)
else {
  fatalError("Could not initialize the Daftar share image renderer.")
}

NSGraphicsContext.saveGraphicsState()
NSGraphicsContext.current = graphics
graphics.imageInterpolation = .high

let paper = color(0xf7f2e9)
let ink = color(0x44392e)
let muted = color(0x837665)
let gold = color(0xb58a4d)
let paleGold = color(0xe4d4b8)
let white = color(0xfffdf8)

paper.setFill()
NSRect(x: 0, y: 0, width: width, height: height).fill()

let wash = NSBezierPath(ovalIn: NSRect(x: -210, y: 250, width: 620, height: 620))
color(0xe9dfcf, alpha: 0.62).setFill()
wash.fill()

let accent = NSBezierPath()
accent.move(to: NSPoint(x: 62, y: 60))
accent.curve(to: NSPoint(x: 565, y: 60), controlPoint1: NSPoint(x: 215, y: 6), controlPoint2: NSPoint(x: 405, y: 122))
color(0xc8ad7b, alpha: 0.72).setStroke()
accent.lineWidth = 1.4
accent.stroke()

drawText(
  "PERSIAN POETRY · PAGE MAKER",
  in: NSRect(x: 76, y: 566, width: 450, height: 22),
  size: 12,
  fontName: "AvenirNext-DemiBold",
  textColor: muted
)

logo.draw(in: NSRect(x: 70, y: 340, width: 350, height: 188))

drawText(
  "شعر پارسی، در قاب یک صفحه",
  in: NSRect(x: 70, y: 260, width: 470, height: 58),
  size: 32,
  textColor: ink,
  alignment: .right,
  direction: .rightToLeft
)

drawText(
  "قلم‌های فارسی، طرح‌های کاغذ، و خروجیِ تصویر — همه در مرورگر شما.",
  in: NSRect(x: 72, y: 197, width: 460, height: 46),
  size: 17,
  textColor: muted,
  alignment: .right,
  direction: .rightToLeft
)

drawText(
  "daftare-man.ir",
  in: NSRect(x: 75, y: 83, width: 300, height: 24),
  size: 15,
  fontName: "AvenirNext-Medium",
  textColor: ink
)

let shadow = NSShadow()
shadow.shadowColor = color(0x352a1e, alpha: 0.16)
shadow.shadowBlurRadius = 24
shadow.shadowOffset = NSSize(width: 0, height: -10)
NSGraphicsContext.saveGraphicsState()
shadow.set()
roundedRect(NSRect(x: 630, y: 57, width: 500, height: 516), radius: 8, fill: white)
NSGraphicsContext.restoreGraphicsState()

roundedRect(
  NSRect(x: 650, y: 77, width: 460, height: 476),
  radius: 4,
  fill: white,
  stroke: paleGold,
  lineWidth: 1
)

let headerRule = NSBezierPath()
headerRule.move(to: NSPoint(x: 700, y: 491))
headerRule.line(to: NSPoint(x: 1060, y: 491))
gold.setStroke()
headerRule.lineWidth = 1
headerRule.stroke()

drawText(
  "دفتر",
  in: NSRect(x: 700, y: 503, width: 360, height: 28),
  size: 18,
  textColor: gold,
  alignment: .center,
  direction: .rightToLeft
)

drawText(
  "شعر را",
  in: NSRect(x: 705, y: 350, width: 350, height: 72),
  size: 43,
  textColor: ink,
  alignment: .center,
  direction: .rightToLeft
)

drawText(
  "آن‌گونه که دوست دارید",
  in: NSRect(x: 685, y: 286, width: 390, height: 62),
  size: 34,
  textColor: ink,
  alignment: .center,
  direction: .rightToLeft
)

let ornament = NSBezierPath()
ornament.move(to: NSPoint(x: 828, y: 244))
ornament.line(to: NSPoint(x: 930, y: 244))
gold.setStroke()
ornament.lineWidth = 1.5
ornament.stroke()
for x in [821.0, 937.0] {
  let dot = NSBezierPath(ovalIn: NSRect(x: x, y: 240, width: 8, height: 8))
  gold.setFill()
  dot.fill()
}

drawText(
  "بیت · قلم · کاغذ",
  in: NSRect(x: 700, y: 183, width: 360, height: 36),
  size: 20,
  textColor: muted,
  alignment: .center,
  direction: .rightToLeft
)

graphics.flushGraphics()
NSGraphicsContext.restoreGraphicsState()

guard let png = bitmap.representation(using: .png, properties: [:]) else {
  fatalError("Could not encode the Daftar share image.")
}
try png.write(to: imageURL, options: .atomic)
