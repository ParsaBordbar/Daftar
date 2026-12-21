import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import test from 'node:test'

const publicDir = fileURLToPath(new URL('../public/', import.meta.url))
const manifest = JSON.parse(await readFile(join(publicDir, 'site.webmanifest'), 'utf8'))

test('manifest supports installs from a root or a nested static-host path', () => {
  assert.equal(manifest.id, './')
  assert.equal(manifest.start_url, './')
  assert.equal(manifest.scope, './')
  assert.equal(manifest.display, 'standalone')
})

test('manifest metadata and icon assets are complete', async () => {
  assert.ok(manifest.name)
  assert.ok(manifest.short_name)
  assert.ok(manifest.description)
  assert.ok(manifest.lang)
  assert.ok(manifest.dir)
  assert.ok(manifest.theme_color)
  assert.ok(manifest.background_color)
  assert.ok(manifest.categories.length > 0)

  for (const icon of manifest.icons) {
    const iconPath = join(publicDir, icon.src.replace(/^\.\//, ''))
    const bytes = await readFile(iconPath)
    assert.equal(bytes.toString('hex', 0, 8), '89504e470d0a1a0a', `${icon.src} must be a PNG`)
    assert.equal(`${bytes.readUInt32BE(16)}x${bytes.readUInt32BE(20)}`, icon.sizes)
  }

  assert.ok(manifest.icons.some(({ purpose }) => purpose === 'maskable'))
})

test('manifest screenshots are available for narrow and wide displays', async () => {
  assert.deepEqual(
    new Set(manifest.screenshots.map(({ form_factor }) => form_factor)),
    new Set(['narrow', 'wide']),
  )

  for (const screenshot of manifest.screenshots) {
    assert.ok(screenshot.label)
    await readFile(join(publicDir, screenshot.src.replace(/^\.\//, '')))
  }
})

test('SEO and social metadata identify Daftar and point to its public share image', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8')
  const imageUrl = 'https://daftare-man.ir/og-image.png'

  assert.match(html, /<html lang="fa" dir="rtl">/)
  assert.match(html, /<link rel="canonical" href="https:\/\/daftare-man\.ir\/"/)
  assert.match(html, /<meta property="og:locale" content="fa_IR"/)
  assert.match(html, /<meta property="og:url" content="https:\/\/daftare-man\.ir\/"/)
  assert.match(html, /<meta property="og:title" content="Daftar!/)
  assert.match(html, /<meta property="og:description" content="شعر فارسی/)
  assert.match(html, /<meta name="twitter:card" content="summary_large_image"/)
  assert.match(html, /<meta name="twitter:title" content="Daftar!/)
  assert.match(html, /<meta name="twitter:description" content="شعر فارسی/)
  assert.ok(html.includes(`<meta property="og:image" content="${imageUrl}"`))
  assert.ok(html.includes(`<meta name="twitter:image" content="${imageUrl}"`))
  assert.match(html, /<meta property="og:image:type" content="image\/png"/)
  assert.match(html, /<meta property="og:image:width" content="1200"/)
  assert.match(html, /<meta property="og:image:height" content="630"/)
  assert.match(html, /<meta property="og:image:alt" content="Daftar!/)

  const image = await readFile(join(publicDir, 'og-image.png'))
  assert.equal(image.toString('hex', 0, 8), '89504e470d0a1a0a')
  assert.equal(image.readUInt32BE(16), 1200)
  assert.equal(image.readUInt32BE(20), 630)
  assert.doesNotMatch(html, /The Booklet|the-booklet\.app/)
})

test('Fal invitations have a standalone social card and open the app', async () => {
  const html = await readFile(join(publicDir, 'fal/index.html'), 'utf8')
  const url = 'https://daftare-man.ir/fal/'
  assert.ok(html.includes(`<link rel="canonical" href="${url}"`))
  assert.ok(html.includes(`property="og:url" content="${url}"`))
  assert.ok(html.includes(`property="og:image" content="${url}cover.png"`))
  assert.ok(html.includes(`name="twitter:image" content="${url}cover.png"`))
  assert.match(html, /name="twitter:card" content="summary_large_image"/)
  assert.match(html, /href="\.\.\/#fal"/)
  const image = await readFile(join(publicDir, 'fal/cover.png'))
  assert.equal(image.readUInt32BE(16), 1200)
  assert.equal(image.readUInt32BE(20), 630)
})
