// Warm-runtime verification, using the project's installed Playwright.
// Run from the repository: node vault/ai/evidence/stage-05-content/verify-contact.cjs
const { chromium, expect } = require('@playwright/test')
const assert = require('node:assert/strict')
const path = require('node:path')

;(async () => {
  const browser = await chromium.launch({ headless: true })
  try {
    for (const [label, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
      const context = await browser.newContext({ viewport: { width, height } })
      const page = await context.newPage()
      const errors = []
      page.on('pageerror', error => errors.push(error.message))
      page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
      page.on('requestfailed', request => errors.push(request.url()))
      const shot = async name => {
        // Verify the unfocused shared skip link is outside the real viewport.
        // Full-page Chromium captures can paint offscreen fixed elements into the
        // expanded canvas; viewport evidence matches what a visitor actually sees.
        assert.equal(await page.locator('.skip-link').evaluate(element => element.getBoundingClientRect().bottom <= 0), true)
        await page.screenshot({ path: path.join(__dirname, `${label}-${name}.png`) })
      }
      const noOverflow = async () => assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
      await page.goto('http://127.0.0.1:5190/about')
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Good buildings start with good decisions.')
      await page.evaluate(() => document.fonts.ready)
      await noOverflow()
      await shot('about')
      await page.screenshot({ path: path.join(__dirname, `${label}-about-full.png`), fullPage: true })
      await page.goto('http://127.0.0.1:5190/contact')
      await expect(page.getByRole('heading', { name: 'Your fictional project' })).toBeVisible()
      await page.evaluate(() => document.fonts.ready)
      await noOverflow()
      await shot('contact-empty')
      const before = await context.storageState({ indexedDB: true })
      const sessionBefore = await page.evaluate(() => JSON.stringify(sessionStorage))
      const requests = []
      page.on('request', request => requests.push(`${request.method()} ${request.url()}`))
      const submit = page.getByRole('button', { name: 'Preview demo acknowledgement' })
      await submit.focus()
      await page.keyboard.press('Enter')
      await expect(page.getByRole('alert')).toBeVisible()
      await expect(page.getByLabel('Invented name', { exact: true })).toBeFocused()
      assert.equal(await page.locator('[aria-invalid="true"]').count(), 4)
      await shot('contact-required')
      await page.getByLabel('Invented name', { exact: true }).fill('Alex Example')
      await page.getByLabel('Fictional email', { exact: true }).fill('not-an-email')
      await submit.click()
      await expect(page.getByLabel('Fictional email', { exact: true })).toBeFocused()
      await expect(page.getByText('Use an email format such as alex@example.com.')).toBeVisible()
      await shot('contact-invalid-email')
      await page.getByLabel('Fictional email', { exact: true }).fill('alex@example.com')
      await page.getByLabel('Sample project type', { exact: true }).selectOption('home')
      await page.getByLabel('Fictional project brief', { exact: true }).fill('A fictional courtyard home with shaded rooms and warm timber finishes.')
      await submit.focus()
      await page.keyboard.press('Enter')
      await expect(page.getByRole('heading', { name: 'Demo complete. Nothing was sent.' })).toBeVisible()
      await expect(page.locator('div[tabindex="-1"]').filter({ has: page.getByRole('heading', { name: 'Demo complete. Nothing was sent.' }) })).toBeFocused()
      await noOverflow()
      await shot('contact-acknowledgement')
      await page.getByRole('button', { name: 'Try another fictional brief' }).click()
      await expect(page.getByLabel('Invented name', { exact: true })).toBeFocused()
      for (const field of ['Invented name', 'Fictional email', 'Sample project type', 'Fictional project brief']) {
        await expect(page.getByLabel(field, { exact: true })).toHaveValue('')
      }
      await page.getByLabel('Invented name', { exact: true }).fill('Temporary Fiction')
      await page.getByRole('button', { name: 'Clear form', exact: true }).click()
      await expect(page.getByLabel('Invented name', { exact: true })).toHaveValue('')
      await expect(page.getByLabel('Invented name', { exact: true })).toBeFocused()
      await shot('contact-reset')
      assert.deepEqual(await context.storageState({ indexedDB: true }), before)
      assert.equal(await page.evaluate(() => JSON.stringify(sessionStorage)), sessionBefore)
      assert.deepEqual(requests, [])
      assert.deepEqual(errors, [])
      console.log(`PASS ${label} ${width}x${height}: About; empty/required/format/valid/reset/clear; keyboard focus; no overflow; 0 submit requests; unchanged cookies/localStorage/IndexedDB/sessionStorage; 0 browser errors`)
      await context.close()
    }
  } finally {
    await browser.close()
  }
})().catch(error => { console.error(error); process.exitCode = 1 })
