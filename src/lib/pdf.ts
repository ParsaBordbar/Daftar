import { PDFDocument } from 'pdf-lib'
import { renderJpeg } from './export'
import { loadFont } from './fonts'
import { FORMAT_BY_ID } from './formats'
import type { PoemState } from './poem'
import { withStagedPage } from './stage'

// Render sequentially so only one full-size canvas is needed at a time.
// The browser shapes Persian text and ornaments exactly as in the editor.
export async function bookPdf(pages: PoemState[], name: string, scale: number) {
  const pdf = await PDFDocument.create()
  pdf.setTitle(name)
  pdf.setLanguage('fa')
  for (const page of pages) {
    await loadFont(page.fontId)
    const { w, h } = FORMAT_BY_ID.get(page.formatId)!
    const jpeg = await withStagedPage(page, (node) => renderJpeg(node, {
      width: w, height: h, scale: Math.min(scale, 3200 / Math.max(w, h)), filename: name,
    }))
    const image = await pdf.embedJpg(jpeg)
    const ratio = 842 / Math.max(w, h)
    const sheet = pdf.addPage([w * ratio, h * ratio])
    sheet.drawImage(image, { x: 0, y: 0, ...sheet.getSize() })
  }
  const bytes = await pdf.save()
  return new File([new Uint8Array(bytes)], name + '.pdf', { type: 'application/pdf' })
}
