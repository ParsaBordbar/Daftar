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
