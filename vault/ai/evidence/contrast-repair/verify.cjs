const { chromium } = require('@playwright/test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

function luminance(rgb) {
  return rgb.slice(0, 3).map(n => n / 255).map(n => n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4)
    .reduce((sum, n, i) => sum + n * [0.2126, 0.7152, 0.0722][i], 0)
}
function contrast(a, b) {
  const values = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (values[0] + 0.05) / (values[1] + 0.05)
}

async function main() {
  const browser = await chromium.launch({ headless: true })
  const results = []
  try {
    for (const [size, viewport] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
      const context = await browser.newContext({ viewport, deviceScaleFactor: 1 })
      const page = await context.newPage()
      const errors = []
      page.on('pageerror', e => errors.push(e.message))
      page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
      for (const [route, ids] of [
        ['estimator', ['estimator-project-type', 'estimator-area', 'estimator-finish-tier']],
        ['contact', ['contact-name', 'contact-email', 'contact-project-type', 'contact-brief']],
        ['projects', ['project-search']],
      ]) {
        await page.goto(`http://127.0.0.1:5190/${route}`)
        await page.evaluate(() => document.fonts.ready)
        if (route === 'contact') assert.equal(await page.getByTestId('contact-submit').count(), 1)
        for (const id of ids) {
          const field = page.getByTestId(id)
          for (const state of ['default', 'focus']) {
            if (state === 'focus') {
              await field.focus()
              await field.press('Shift')
            } else {
              await page.getByRole('heading', { level: 1 }).click()
            }
            const parent = field.locator('..')
            await parent.scrollIntoViewIfNeeded()
            const fieldBox = await field.boundingBox()
            const parentBox = await parent.boundingBox()
            const x = Math.round(fieldBox.x - parentBox.x + fieldBox.width / 2)
            // Sample the first fully covered border pixel, accounting for fractional layout.
            const y = Math.round(fieldBox.y) - Math.floor(parentBox.y)
            const image = await parent.screenshot()
            const pixels = await page.evaluate(async ({ base64, x, y }) => {
              const image = new Image()
              image.src = `data:image/png;base64,${base64}`
              await image.decode()
              const canvas = document.createElement('canvas')
              canvas.width = image.width
              canvas.height = image.height
              const ctx = canvas.getContext('2d')
              ctx.drawImage(image, 0, 0)
              const pixel = (dy) => Array.from(ctx.getImageData(x, y + dy, 1, 1).data)
              return { border: pixel(0), inside: pixel(4), outside: pixel(-6), rows: [-2, -1, 0, 1, 2].map(pixel) }
            }, { base64: image.toString('base64'), x, y })
            const css = await field.evaluate(element => {
              const style = getComputedStyle(element)
              return { border: style.borderTopColor, background: style.backgroundColor, outline: style.outlineColor, outlineWidth: style.outlineWidth, focusVisible: element.matches(':focus-visible') }
            })
            const insideRatio = contrast(pixels.border, pixels.inside)
            const outsideRatio = contrast(pixels.border, pixels.outside)
            assert.ok(insideRatio >= 3 && outsideRatio >= 3, JSON.stringify({ id, state, fieldBox, parentBox, x, y, pixels, insideRatio, outsideRatio }))
            if (state === 'focus') assert.equal(css.focusVisible, true)
            // Each changed shared class is represented in screenshots at both sizes/states.
            if (['estimator-area', 'contact-name', 'project-search'].includes(id)) {
              fs.writeFileSync(path.join(__dirname, `${size}-${route}-${state}.png`), image)
            }
            results.push({ size, id, state, css, pixels, insideRatio, outsideRatio })
          }
        }
      }
      assert.deepEqual(errors, [])
      await context.close()
    }
    fs.writeFileSync(path.join(__dirname, 'measurements.json'), JSON.stringify(results, null, 2) + '\n')
    console.log(`PASS: ${results.length} raster-sampled field states; all inside/outside border contrasts >=3:1; focus-visible and test identifiers preserved`)
  } finally { await browser.close() }
}
main().catch(error => { console.error(error); process.exitCode = 1 })
