import { test, expect } from '@playwright/test'

/**
 * Header scroll behaviour, driven by IntersectionObserver instead of scroll
 * listeners: the header shrinks once the page scrolls, and the menu link for
 * the section under the header is highlighted (scroll spy).
 */

test.use({ viewport: { width: 1280, height: 800 } })

test.describe('Header scroll behaviour', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('domcontentloaded')
  })

  test('shrinks after scrolling and grows back at the top', async ({ page }) => {
    const header = page.locator('header#header')
    await expect(header).toHaveClass(/h-\[80px\]/)

    // Retry the scroll: until the page hydrates, Next.js may reset it to the top.
    await expect(async () => {
      await page.evaluate(() => window.scrollTo(0, 400))
      await expect(header).toHaveClass(/h-\[55px\]/, { timeout: 1000 })
    }).toPass({ timeout: 15_000 })

    await page.evaluate(() => window.scrollTo(0, 0))
    await expect(header).toHaveClass(/h-\[80px\]/)
  })

  test('highlights the menu link for the section under the header', async ({ page }) => {
    await page.goto('/programs')
    const nav = page.getByRole('navigation', { name: 'Primary navigation' })
    const programs = nav.getByRole('link', { name: 'Programs', exact: true })
    const calendar = nav.getByRole('link', { name: 'Calendar', exact: true })

    const scrollToSection = (id: string) =>
      page.evaluate((sectionId) => {
        const el = document.getElementById(sectionId)
        if (!el) throw new Error(`#${sectionId} missing`)
        // Put the section top just above the 100px spy line.
        window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 80)
      }, id)

    await expect(async () => {
      await scrollToSection('calendar')
      await expect(calendar).toHaveClass(/text-blue-600/, { timeout: 1000 })
    }).toPass({ timeout: 15_000 })
    await expect(programs).not.toHaveClass(/text-blue-600/)

    await scrollToSection('programs')
    await expect(programs).toHaveClass(/text-blue-600/)
    await expect(calendar).not.toHaveClass(/text-blue-600/)
  })

  test('keeps highlighting after moving from another page', async ({ page }) => {
    // Header links on the policy pages are client-side links to the other pages.
    await page.goto('/privacy-policy/')
    const nav = page.getByRole('navigation', { name: 'Primary navigation' })
    const about = nav.getByRole('link', { name: 'About Us', exact: true })
    await about.click()
    await expect(page).toHaveURL(/\/about\/?#mission$/)
    await expect(about).toHaveClass(/text-blue-600/)

    await nav.getByRole('link', { name: 'Home', exact: true }).click()
    await expect(nav.getByRole('link', { name: 'Home', exact: true })).toHaveClass(/text-blue-600/)
    await expect(about).not.toHaveClass(/text-blue-600/)
  })
})
