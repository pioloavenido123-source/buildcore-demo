import { expect, test } from '@playwright/test'

/**
 * T-13 scripted human-path smoke: cold-start dev server (scripts/smoke.sh does
 * down → up before this spec runs) → load `/` → transparency chrome present →
 * every nav link routes to a rendered page → zero console/page errors.
 *
 * This is the reusable gate for all feature work: transparent fictional status
 * (SPEC.md hard requirement) must survive every change, and no feature may
 * introduce a console error on the primary human path.
 */

const NAV_LINKS = [
  { name: 'Projects', url: '/projects' },
  { name: 'Services', url: '/services' },
  { name: 'Estimator', url: '/estimator' },
  { name: 'About', url: '/about' },
  { name: 'Contact', url: '/contact' },
] as const

test('cold start renders transparency chrome, routes nav, zero console errors', async ({
  page,
}) => {
  const consoleErrors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text())
  })
  page.on('pageerror', (error) => consoleErrors.push(String(error)))

  await page.goto('/')

  // Transparency invariants (SPEC.md; ADR-001 enforcement points).
  const disclosure = page.getByRole('note')
  await expect(disclosure).toBeVisible()
  await expect(disclosure).toContainText('Portfolio Demo')
  await expect(disclosure).toContainText('Buildcore is a fictional company created by Piolo')
  // The disclosure is non-dismissible — no close button may exist.
  await expect(disclosure.getByRole('button')).toHaveCount(0)

  await expect(page.getByRole('banner')).toBeVisible()
  await expect(page.getByRole('banner')).toContainText('Buildcore')
  await expect(page.getByRole('contentinfo')).toContainText(
    'Sample content — not a real business',
  )
  await expect(page.locator('h1')).toHaveCount(1)

  // Human path: click each nav link, land on a rendered page.
  for (const link of NAV_LINKS) {
    await page
      .getByRole('navigation', { name: 'Primary' })
      .getByRole('link', { name: link.name })
      .click()
    await expect(page).toHaveURL(new RegExp(`${link.url}/?$`))
    await expect(page.getByRole('main')).toBeVisible()
    // Chrome persists across routes — re-check the disclosure after navigation.
    await expect(page.getByRole('note')).toContainText('Portfolio Demo')
  }

  expect(consoleErrors, `console/page errors: ${consoleErrors.join(' | ')}`).toEqual([])
})
