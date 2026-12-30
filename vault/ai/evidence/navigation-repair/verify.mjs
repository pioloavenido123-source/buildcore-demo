import { chromium, expect } from '@playwright/test'
import assert from 'node:assert/strict'
import { writeFileSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const directory = fileURLToPath(new URL('.', import.meta.url))
const browser = await chromium.launch({ headless: true })
const results = []

async function geometry(page) {
  return page.evaluate(() => ({
    path: location.pathname + location.hash,
    scrollY,
    rootY: document.getElementById('root').getBoundingClientRect().y,
    mainY: document.querySelector('main').getBoundingClientRect().y,
    headingY: document.querySelector('h1').getBoundingClientRect().y,
    focus: document.activeElement.id || document.activeElement.tagName,
    overflow: document.documentElement.scrollWidth > innerWidth,
  }))
}

async function settled(page, path) {
  await expect(page).toHaveURL(`http://127.0.0.1:5190${path}`)
  await page.waitForLoadState('networkidle')
  await page.evaluate(() => document.fonts.ready)
}

async function beginning(page) {
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
  await expect(page.locator('main')).toBeFocused()
  const state = await geometry(page)
  assert.ok(state.mainY >= 0 && state.headingY >= state.mainY)
  assert.ok(state.headingY < page.viewportSize().height)
  assert.equal(state.overflow, false)
  return state
}

try {
  for (const [name, width, height, reducedMotion] of [
    ['desktop', 1440, 900, 'no-preference'],
    ['mobile', 390, 844, 'reduce'],
  ]) {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion })
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', error => errors.push(String(error)))
    page.on('console', message => {
      if (message.type() === 'error') errors.push(message.text())
    })
    page.on('requestfailed', request => errors.push({
      url: request.url(), failure: request.failure(),
    }))
    await page.goto('http://127.0.0.1:5190/')
    await settled(page, '/')
    assert.equal((await geometry(page)).focus, 'BODY', 'Initial load must not steal focus')
    const reach = page.getByRole('link', { name: 'Reach Buildcore', exact: true })
    await reach.scrollIntoViewIfNeeded()
    const homeBefore = await geometry(page)
    assert.ok(homeBefore.scrollY > 1000)
    await reach.click()
    await settled(page, '/contact')
    const homeContact = await beginning(page)
    const screenshots = []
    async function screenshot(suffix) {
      const path = `${directory}${name}-${suffix}.png`
      await page.screenshot({ path })
      screenshots.push({ path, bytes: statSync(path).size })
    }
    await screenshot('home-to-contact')
    await page.goBack()
    await settled(page, '/')
    await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(homeBefore.scrollY, 0)
    const homeBack = await geometry(page)
    await page.goForward()
    await settled(page, '/contact')
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
    const contactForward = await geometry(page)

    await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Services', exact: true }).click()
    await settled(page, '/services')
    await beginning(page)
    await page.getByRole('link', { name: 'Find your scope ↓', exact: true }).click()
    await settled(page, '/services#service-scopes')
    // Native anchor scrolling rounds scrollY to device pixels; layout boxes can
    // retain fractional CSS pixels around the 160px scroll-margin.
    await expect.poll(() => page.locator('#service-scopes').evaluate(element => element.getBoundingClientRect().y)).toBeCloseTo(160, 0)
    const anchor = await geometry(page)
    await page.goBack()
    await settled(page, '/services')
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
    await page.goForward()
    await settled(page, '/services#service-scopes')
    await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(anchor.scrollY, 0)
    const anchorForward = await geometry(page)

    const enquiry = page.getByRole('link', { name: 'Explore the demo enquiry', exact: true })
    await enquiry.scrollIntoViewIfNeeded()
    const serviceBefore = await geometry(page)
    assert.ok(serviceBefore.scrollY > 1000)
    await enquiry.click()
    await settled(page, '/contact')
    const serviceContact = await beginning(page)
    await screenshot('services-to-contact')
    await page.goBack()
    await settled(page, '/services#service-scopes')
    await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(serviceBefore.scrollY, 0)
    const serviceBack = await geometry(page)

    await page.goto('http://127.0.0.1:5190/')
    await settled(page, '/')
    await page.keyboard.press('Tab')
    await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.locator('main')).toBeFocused()
    assert.equal(new URL(page.url()).hash, '#main-content')
    const skip = await geometry(page)
    assert.equal(skip.overflow, false)
    assert.deepEqual(errors, [])
    results.push({
      name, width, height, reducedMotion, initialFocus: 'BODY',
      homeBefore, homeContact, homeBack, contactForward,
      anchor, anchorForward, serviceBefore, serviceContact, serviceBack, skip,
      errors, screenshots,
    })
    await context.close()
  }
  writeFileSync(`${directory}results.json`, JSON.stringify(results, null, 2) + '\n')
  console.log(JSON.stringify(results, null, 2))
} finally {
  await browser.close()
}
