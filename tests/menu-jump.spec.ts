import { test, expect } from '@playwright/test'

// Each drop-down entry must land its section just under the fixed header.
test.use({ viewport: { width: 390, height: 844 } })

const entries = [
  ['Mission', 'mission'],
  ['Programs', 'programs'],
  ['Calendar', 'calendar'],
  ['Community Impact', 'impact'],
  ['Volunteer', 'volunteer'],
  ['Donate', 'donate'],
  ['FAQ', 'faq'],
  ['Team', 'team'],
] as const

for (const [label, id] of entries) {
  test(`drop-down "${label}" jumps to its section`, async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Open menu' }).click()
    await page.locator('#mobile-menu').getByRole('link', { name: label, exact: true }).click()
    const top = () =>
      page.evaluate((i) => document.getElementById(i)!.getBoundingClientRect().top, id)
    // Wait for the smooth scroll (and anything loading above) to settle.
    await page.waitForTimeout(4000)
    const landed = await top()
    expect(landed, `${id} top is ${landed}px`).toBeGreaterThan(-5)
    expect(landed, `${id} top is ${landed}px`).toBeLessThan(140)
  })
}
