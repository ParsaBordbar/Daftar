import { coupletsToText, fetchCategory, fetchPoem, looksLikeVerse, splitFullTitle, toCouplets, type Poem } from './ganjoor'
import { fontStack, FONT_BY_ID } from './fonts'
import { FORMAT_BY_ID } from './formats'
import { fitFontSize, parseStanzas, type Layout, type PoemState } from './poem'

export const YALDA_PICKS = [
  { fullUrl: '/hafez/ghazal/sh232', poet: 'حافظ', title: 'غزل ۲۳۲',
    excerpt: 'صحبت حُکّام ظلمتِ شبِ یلداست' },
  { fullUrl: '/babataher/2beytiha/sh289', poet: 'باباطاهر', title: 'دوبیتی ۲۸۹',
    excerpt: 'شوم از شام یلدا تیره‌تر بی' },
  { fullUrl: '/saadi/divan/ghazals/sh264', poet: 'سعدی', title: 'غزل ۲۶۴',
    excerpt: 'صبح صادق ندمد تا شب یلدا نرود' },
  { fullUrl: '/saadi/divan/ghazals/sh423', poet: 'سعدی', title: 'غزل ۴۲۳',
    excerpt: 'که بگرفت این شب یلدا ملال از ماه و پروینم' },
]

export interface PickInsertion {
  text: string
  title: string
  poet: string
  source: string
  layout: Layout
}

export async function loadPick(fullUrl: string): Promise<PickInsertion> {
  return insertion(await fetchPoem(fullUrl))
}

function insertion(poem: Poem): PickInsertion {
  const couplets = toCouplets(poem)
  if (!couplets.length) throw new Error('empty poem')
  const names = splitFullTitle(poem.FullTitle)
  return {
    text: coupletsToText(couplets),
    title: poem.Title || names.title,
    poet: names.poet || poem.Title,
    source: names.source || '',
    layout: looksLikeVerse(couplets) ? 'single' : 'free',
  }
}

// فال حافظ — a random ghazal from the Divan.
export async function falHafez() {
  const cat = await fetchCategory('/hafez/ghazal')
  const ref = cat.Poems[Math.floor(Math.random() * cat.Poems.length)]
  const poem = await fetchPoem(ref.FullUrl)
  const summary = poem.PoemSummary?.trim()
  const notes = poem.Verses.map((v) => v.CoupletSummary?.trim()).filter(Boolean)
  return {
    ...insertion(poem),
    explanation: summary || [...new Set(notes)].join('\n'),
    explanationTitle: summary ? 'شرح غزل' : 'معنی بیت‌ها',
  }
}

// Keep couplets intact and use the denser half to size both reading pages.
export function hafezPages(base: PoemState, reading: Awaited<ReturnType<typeof falHafez>>): PoemState[] {
  const verses = parseStanzas(reading.text)
  const page: PoemState = {
    ...base,
    readingId: crypto.randomUUID?.() ?? Date.now().toString(36),
    text: reading.text,
    title: reading.title,
    poet: 'حافظ',
    source: '',
    layout: 'single',
    align: 'center',
    ornament: 'frame',
    fontId: 'tanha',
    lineHeight: 1.8,
    letterSpacing: 0,
    beitGap: 0.42,
    padding: 72,
    bgImage: '',
    showPageNumber: true,
  }
  const size = (part: typeof verses) =>
    fitFontSize(page, part.reduce((sum, v) => sum + v.lines.length, 0), part.length)
  const middle = Math.ceil(verses.length / 2)
  const parts = verses.length > 1 && (verses.length > 6 || size(verses) < 44)
    ? [verses.slice(0, middle), verses.slice(middle)]
    : [verses]
  // Measure the longest hemistich after the local reading font has loaded.
  const ctx = document.createElement('canvas').getContext('2d')
  const format = FORMAT_BY_ID.get(page.formatId)!
  const width = (1080 - 2 * page.padding) * (format.w / format.h > 1.2 ? 0.82 : 1)
  let widthLimit = 48
  if (ctx) {
    ctx.font = `100px ${fontStack(page.fontId)}`
    const longest = Math.max(...verses.flatMap((v) => v.lines.map((line) => ctx.measureText(line).width)))
    const adjust = FONT_BY_ID.get(page.fontId)?.sizeAdjust ?? 1
    widthLimit = Math.floor((width * 98) / (longest * adjust))
  }
  const fontSize = Math.max(16, Math.min(66, widthLimit, ...parts.map(size)))
  const cover: PoemState = {
    ...page,
    title: 'دیوان حافظ',
    text: 'فال حافظ',
    poet: '',
    source: reading.title,
    themeId: 'yalda',
    fontId: 'nastaliq',
    fontSize: 72,
    ornament: 'book',
    paperTexture: 'plain',
    showPageNumber: false,
  }
  const pages = [cover, ...parts.map((part, i) => ({
    ...page,
    text: part.map((v) => v.lines.join('\n')).join('\n\n'),
    fontSize,
    pageNumber: base.pageNumber + i + 1,
  }))]

  if (reading.explanation) {
    const explanation: PoemState = {
      ...page,
      title: reading.explanationTitle,
      text: reading.explanation,
      layout: 'free',
      align: 'start',
      poet: '',
      source: `گنجور · حافظ · ${reading.title}`,
      pageNumber: base.pageNumber + pages.length,
      beitGap: 0.2,
    }
    // Prose wraps within a paragraph, unlike the individually sized verse lines.
    const paragraphs = parseStanzas(explanation.text)
    const lines = paragraphs.flatMap((p) => p.lines)
    const adjust = FONT_BY_ID.get(page.fontId)?.sizeAdjust ?? 1
    for (let size = 46; size >= 16; size--) {
      explanation.fontSize = size
      if (ctx) ctx.font = `${size * adjust}px ${fontStack(page.fontId)}`
      let count = 0
      for (const line of lines) {
        let row = ''
        count++
        for (const word of line.split(/\s+/)) {
          const candidate = row ? `${row} ${word}` : word
          const length = ctx?.measureText(candidate).width ?? candidate.length * size * 0.6
          if (length > width * 0.97 && row) {
            count++
            row = word
          } else row = candidate
        }
      }
      if (size <= fitFontSize(explanation, count, paragraphs.length)) break
    }
    pages.push(explanation)
  }
  return pages
}
