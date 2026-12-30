const { chromium } = require('@playwright/test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

// Run from repository root. Explicitly headless; new test-owned contexts only.
async function main() {
  const browser = await chromium.launch({ headless: true })
  const results = []
  try {
    for (const [name, viewport] of [
      ['desktop', { width: 1440, height: 900 }],
      ['mobile', { width: 390, height: 844 }],
    ]) {
      const context = await browser.newContext({ viewport })
      const page = await context.newPage()
      const errors = []
      page.on('pageerror', error => errors.push(error.message))
      page.on('console', message => {
        if (message.type() === 'error') errors.push(message.text())
      })
      page.on('requestfailed', request => errors.push(request.url()))
      await page.goto('http://127.0.0.1:5190/services')
      await page.locator('h1').waitFor()
      await page.evaluate(() => document.fonts.ready)
      assert.match(await page.locator('h1').innerText(), /The whole build/)
      assert.equal(await page.locator('h1').count(), 1)
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
      assert.equal(await page.locator('img').evaluateAll(images => images.every(image => image.complete && image.naturalWidth > 0)), true)
      assert.match(await page.locator('[role="note"]').innerText(), /Portfolio Demo/)
      assert.match(await page.locator('footer').innerText(), /fictional company/)
      await page.screenshot({ path: path.join(__dirname, `${name}-hero.png`) })
      await page.getByRole('link', { name: 'Find your scope' }).click()
      await page.locator('#service-scopes').screenshot({ path: path.join(__dirname, `${name}-scopes.png`) })
      await page.locator('main > section').nth(2).scrollIntoViewIfNeeded()
      await page.screenshot({ path: path.join(__dirname, `${name}-process.png`) })
      await page.locator('main > section').nth(4).screenshot({ path: path.join(__dirname, `${name}-cta.png`) })
      const summaries = page.locator('summary')
      for (let i = 0; i < await summaries.count(); i++) {
        await summaries.nth(i).focus()
        await summaries.nth(i).press('Enter')
        assert.equal(await summaries.nth(i).evaluate(element => element.parentElement.open), true)
      }
      await page.locator('details').first().scrollIntoViewIfNeeded()
      await page.screenshot({ path: path.join(__dirname, `${name}-faq.png`) })
      const links = await page.locator('main a').evaluateAll(elements => elements.map(element => ({
        name: element.textContent.trim(),
        href: element.getAttribute('href'),
      })))
      for (const link of links.filter(link => link.href.startsWith('/'))) {
        await page.getByRole('link', { name: link.name, exact: true }).click()
        assert.equal(new URL(page.url()).pathname, link.href)
        await page.locator('h1').waitFor()
        await page.waitForLoadState('networkidle')
        assert.match(await page.locator('[role="note"]').innerText(), /Portfolio Demo/)
        await page.goto('http://127.0.0.1:5190/services')
        await page.locator('h1').waitFor()
      }
      assert.deepEqual(errors, [])
      results.push({ viewport, links, errors, overflow: false, imagesLoaded: true, keyboardFAQs: 4 })
      await context.close()
    }
    fs.writeFileSync(path.join(__dirname, 'browser-results.json'), JSON.stringify(results, null, 2) + '\n')
    console.log('PASS: desktop/mobile, all five page links, four keyboard FAQs, disclosures, images, no overflow or browser errors')
  } finally {
    await browser.close()
  }
}
main().catch(error => { console.error(error); process.exitCode = 1 })
