import assert from 'node:assert/strict'
import { chromium, expect } from '@playwright/test'

// Evidence capture, not a new test runner. Uses the project's installed
// Playwright and a fresh, explicitly headless, test-owned context per viewport.
const browser = await chromium.launch({ headless: true })
const errors = []
const base = 'http://127.0.0.1:5190'
const directory = new URL('./', import.meta.url).pathname
const projects = [
  ['cedar-ridge-residence', 'Cedar Ridge Residence'],
  ['meridian-warehouse-loft', 'Meridian Warehouse Loft'],
  ['north-lamar-studio', 'North Lamar Studio'],
]

try {
  for (const [name, viewport] of [
    ['desktop', { width: 1440, height: 900 }],
    ['mobile', { width: 390, height: 844 }],
  ]) {
    const context = await browser.newContext({ viewport, reducedMotion: 'reduce' })
    const page = await context.newPage()
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    page.on('requestfailed', (request) => errors.push(`${new Date().toISOString()} ${name} at ${page.url()} ${request.url()}: ${request.failure()?.errorText}`))

    async function screenshot(state) {
      await page.screenshot({ path: `${directory}${name}-${state}.png` })
    }

    async function checkPage() {
      await expect(page.getByRole('note')).toContainText('Portfolio Demo')
      await expect(page.getByRole('contentinfo')).toContainText('Sample content — not a real business')
      await expect(page.locator('h1')).toHaveCount(1)
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth),
        false,
        `${name} horizontal overflow on ${page.url()}`,
      )
      for (const image of await page.getByRole('main').locator('img').all()) {
        await image.scrollIntoViewIfNeeded()
        await expect(image).toHaveJSProperty('complete', true)
        assert.ok(await image.evaluate((element) => element.naturalWidth > 0), 'broken image')
      }
    }

    await page.goto(`${base}/projects`)
    await page.evaluate(() => document.fonts.ready)
    await expect(page.getByRole('link', { name: /^Sample Project:/ })).toHaveCount(3)
    await checkPage()
    await page.evaluate(() => window.scrollTo(0, 0))
    await screenshot('listing')
    await page.getByRole('group', { name: 'Filter by project type' }).evaluate((element) => element.scrollIntoView({ block: 'start' }))
    await screenshot('collection')

    const residential = page.getByRole('button', { name: 'Residential', exact: true })
    await residential.focus()
    await page.keyboard.press('Enter')
    await expect(residential).toHaveAttribute('aria-pressed', 'true')
    await expect(page.getByRole('status')).toHaveText('1 sample project · Residential')
    await expect(page.getByRole('link', { name: /^Sample Project:/ })).toHaveCount(1)
    await screenshot('filtered')

    for (const category of ['Adaptive reuse', 'Commercial']) {
      await page.getByRole('button', { name: category, exact: true }).click()
      await expect(page.getByRole('link', { name: /^Sample Project:/ })).toHaveCount(1)
    }
    await page.getByRole('searchbox', { name: 'Search sample projects' }).fill('no matching building')
    await expect(page.getByRole('heading', { name: 'No matching sample projects' })).toBeVisible()
    await page.getByRole('heading', { name: 'No matching sample projects' }).evaluate((element) => element.scrollIntoView({ block: 'center' }))
    await screenshot('empty')
    await page.getByRole('button', { name: 'Clear filters', exact: true }).click()
    await expect(page.getByRole('status')).toHaveText('3 sample projects')
    await expect(page.getByRole('searchbox')).toHaveValue('')
    await page.getByRole('searchbox').fill('courtyard')
    await expect(page.getByRole('link', { name: /^Sample Project:/ })).toHaveCount(1)
    await page.getByRole('searchbox').fill('')

    for (const [id, title] of projects) {
      await page.getByRole('link', { name: `Sample Project: ${title}`, exact: true }).click()
      await expect(page).toHaveURL(`${base}/projects/${id}`)
      await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible()
      // Route navigation can retain a scrolled position and start lazy images.
      // Settle and validate every image before intentionally reloading the route.
      await checkPage()
      await page.waitForLoadState('networkidle')
      await page.reload()
      await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible()
      await expect(page.getByRole('main')).toContainText('Sample Project')
      await checkPage()
      await page.evaluate(() => window.scrollTo(0, 0))
      await screenshot(id)
      if (id === 'cedar-ridge-residence') {
        await page.getByRole('complementary', { name: 'Fictional project specifications' }).evaluate((element) => element.scrollIntoView({ block: 'start' }))
        await screenshot('specifications')
        if (name === 'mobile') {
          await page.getByRole('heading', { name: 'The brief', exact: true }).evaluate((element) => element.scrollIntoView({ block: 'start' }))
          await screenshot('story')
        }
      }
      const secondImage = page.getByRole('button', { name: /^View reference image 2:/ })
      await secondImage.focus()
      await page.keyboard.press('Space')
      await expect(secondImage).toHaveAttribute('aria-pressed', 'true')
      await expect(page.locator('figcaption [aria-live]')).toContainText('2 / 3')
      if (id === 'cedar-ridge-residence') {
        await page.locator('figcaption [aria-live]').evaluate((element) => element.parentElement.parentElement.scrollIntoView({ block: 'start' }))
        await screenshot('gallery-selected')
      }
      await page.getByRole('link', { name: 'Back to all sample projects', exact: true }).click()
      await expect(page.getByRole('link', { name: /^Sample Project:/ })).toHaveCount(3)
    }
    await page.goto(`${base}/projects/cedar-ridge-residence`)
    await page.waitForLoadState('networkidle')
    await page.getByRole('button', { name: /^View reference image 3:/ }).click()
    await page.getByRole('link', { name: /Next Sample Project/ }).click()
    await expect(page.getByRole('heading', { name: 'Meridian Warehouse Loft', exact: true })).toBeVisible()
    await expect(page.getByRole('button', { name: /^View reference image 1:/ })).toHaveAttribute('aria-pressed', 'true')
    await page.waitForLoadState('networkidle')

    await page.goto(`${base}/projects/does-not-exist`)
    await expect(page.getByRole('heading', { name: 'Page not found', exact: true })).toBeVisible()
    await checkPage()
    await page.evaluate(() => window.scrollTo(0, 0))
    await screenshot('invalid-slug')
    await page.getByRole('link', { name: 'Back to home', exact: true }).click()
    await expect(page).toHaveURL(`${base}/`)
    await page.waitForLoadState('networkidle')
    console.log(`PASS ${name}: category/search/empty reset, 3 project links and refreshes, keyboard gallery, next-project state reset, 404, labels, images, overflow`)
    await context.close()
  }
  assert.deepEqual(errors, [])
  console.log('PASS: zero console errors, page errors or failed requests')
} finally {
  await browser.close()
}
