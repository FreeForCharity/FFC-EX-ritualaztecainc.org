import { test, expect, type Page } from '@playwright/test'

// Each drop-down entry must land its section just under the fixed header.
test.use({ viewport: { width: 390, height: 844 } })

const entries = [
  ['Mission', 'mission'],
  ['Programs', 'programs'],
  ['Calendar', 'calendar'],
  ['Community Impact', 'impact'],
  ['Volunteer', 'volunteer'],
  ['Donate', 'donate'],
  ['Team', 'team'],
] as const

const jump = async (page: Page, label: string, id: string) => {
  await page.getByRole('button', { name: 'Open menu' }).click()
  await page.locator('#mobile-menu').getByRole('link', { name: label, exact: true }).click()
  // Wait for the smooth scroll (and anything loading above) to settle.
  await page.waitForTimeout(3000)
  const landed = await page.evaluate(
    (i) => document.getElementById(i)!.getBoundingClientRect().top,
    id
  )
  const where = `${id} top is ${landed}px at ${page.url()}`
  expect.soft(landed, where).toBeGreaterThan(-5)
  expect.soft(landed, where).toBeLessThan(140)
}

const scrollToEnd = async (page: Page) => {
  await page.evaluate(() =>
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' })
  )
  await page.waitForTimeout(500)
}

for (const start of ['/', '/index.html']) {
  for (const [label, id] of entries) {
    test(`"${label}" from ${start}: first tap, then again after scrolling away`, async ({
      page,
    }) => {
      await page.goto(start)
      await jump(page, label, id)
      await scrollToEnd(page)
      await jump(page, label, id)
    })
  }
}
