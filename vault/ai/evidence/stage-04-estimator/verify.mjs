import { chromium, expect } from '@playwright/test'
import { mkdir, writeFile } from 'node:fs/promises'

// Test-owned, headless contexts only; caller clears desktop display variables.
const output = new URL('./', import.meta.url).pathname
await mkdir(output, { recursive: true })
const browser = await chromium.launch({ headless: true })
const events = []
const scenarios = []
try {
  for (const [name, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    const context = await browser.newContext({ viewport: { width, height } })
    const page = await context.newPage()
    page.on('pageerror', error => events.push(error.message))
    page.on('console', message => { if (message.type() === 'error') events.push(message.text()) })
    page.on('requestfailed', request => events.push(`${request.url()}: ${request.failure()?.errorText}`))
    page.on('response', response => { if (response.status() >= 400) events.push(`${response.status()} ${response.url()}`) })
    await page.goto('http://127.0.0.1:5190/estimator')
    const area = page.getByLabel('Floor area')
    const calculate = page.getByRole('button', { name: 'Calculate illustrative range' })
    const result = page.getByRole('heading', { name: 'Illustrative base breakdown' })
    // Align viewport with the document top before full-page captures so fixed,
    // off-screen shared chrome isn't composited at an intermediate scroll offset.
    const screenshot = async state => {
      await page.locator('header').scrollIntoViewIfNeeded()
      await page.mouse.move(0, 0)
      await page.screenshot({ path: `${output}${name}-${state}.png`, fullPage: true, animations: 'disabled' })
    }
    await expect(area).toHaveValue('1200')
    await expect(result).toHaveCount(0)
    await screenshot('input')
    await calculate.click()
    await expect(result).toBeVisible()
    await expect(page.getByText('$204,000', { exact: true })).toBeVisible()
    await expect(page.getByText('$276,000', { exact: true })).toBeVisible()
    await screenshot('result')
    await page.getByLabel('Project type').selectOption('commercial')
    await expect(result).toHaveCount(0)
    await page.getByLabel('Finish tier').selectOption('signature')
    await area.fill('1000')
    await calculate.click()
    await expect(page.getByText('$318,750', { exact: true })).toBeVisible()
    await expect(page.getByText('$431,250', { exact: true })).toBeVisible()
    await area.fill('')
    await expect(result).toHaveCount(0)
    await calculate.click()
    await expect(page.getByRole('alert')).toContainText('Enter an area from 100 to 10,000')
    await expect(area).toBeFocused()
    await screenshot('error')
    for (const value of ['99.99', '10000.01', '-1', '1e309']) {
      await area.fill(value)
      await calculate.click()
      await expect(page.getByRole('alert')).toBeVisible()
      await expect(result).toHaveCount(0)
    }
    await page.getByRole('button', { name: 'Reset', exact: true }).click()
    await expect(area).toHaveValue('1200')
    await expect(page.getByLabel('Project type')).toHaveValue('residential')
    await expect(page.getByLabel('Finish tier')).toHaveValue('standard')
    await expect(page.getByRole('alert')).toHaveCount(0)
    await expect(result).toHaveCount(0)
    await area.fill('123.45')
    await page.getByLabel('Finish tier').selectOption('premium')
    // Real keyboard submission from the area field.
    await area.focus()
    await area.press('Enter')
    await expect(page.getByText('$26,234', { exact: true })).toBeVisible()
    await expect(page.getByText('$35,492', { exact: true })).toBeVisible()
    // Keyboard traversal between each input and actions.
    await page.getByLabel('Project type').focus()
    await page.keyboard.press('Tab')
    await expect(area).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(page.getByLabel('Finish tier')).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(calculate).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(page.getByRole('button', { name: 'Reset', exact: true })).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(result).toHaveCount(0)
    const dimensions = await page.evaluate(() => ({
      viewport: innerWidth, document: document.documentElement.scrollWidth,
      storage: { local: localStorage.length, session: sessionStorage.length },
    }))
    expect(dimensions.document).toBeLessThanOrEqual(width)
    expect(dimensions.storage).toEqual({ local: 0, session: 0 })
    await expect(page.locator('body')).not.toContainText(/NaN|Infinity/)
    await expect(page.getByText('Portfolio Demo', { exact: false }).first()).toBeVisible()
    scenarios.push({ name, width, height, passed: [
      'fresh direct-route defaults', 'default calculation', 'changed inputs clear stale result',
      'commercial signature calculation', 'blank/invalid area errors and focus',
      'reset defaults and clears result/errors', 'fractional area exact rounding',
      'keyboard submit and tab order', 'no overflow or storage', 'no NaN/Infinity',
    ], dimensions })
    await context.close()
  }
  expect(events).toEqual([])
  await writeFile(`${output}browser-results.json`, JSON.stringify({
    headless: true, display: process.env.DISPLAY ?? null, wayland: process.env.WAYLAND_DISPLAY ?? null,
    freshContexts: 2, scenarios, browserErrors: events,
  }, null, 2))
  console.log(JSON.stringify({ scenarios, browserErrors: events }, null, 2))
} finally {
  await browser.close()
}
