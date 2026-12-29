import React from 'react'
import { render, waitFor } from '@testing-library/react'
import CookieConsent from '../../src/components/cookie-consent'

const OWN = 'https://www.googletagmanager.com/gtag/js?id=G-R50P84B5FL'
const OTHER = 'https://www.googletagmanager.com/gtag/js?id=G-OTHER00000'

const scripts = (src: string) => document.querySelectorAll(`script[src="${src}"]`)
const clear = () =>
  document.querySelectorAll('script[src*="googletagmanager.com/gtag"]').forEach((s) => s.remove())
const addScript = (src: string) => {
  const script = document.createElement('script')
  script.src = src
  document.head.appendChild(script)
}

describe("CookieConsent and the charity's GA4 property", () => {
  beforeEach(clear)
  afterEach(clear)

  it('loads it even when another property is already on the page', async () => {
    addScript(OTHER)
    render(<CookieConsent />)
    await waitFor(() => expect(scripts(OWN)).toHaveLength(1))
  })

  it('does not add it a second time', async () => {
    addScript(OWN)
    const append = jest.spyOn(document.head, 'appendChild')
    render(<CookieConsent />)
    await waitFor(() => expect(scripts(OWN)).toHaveLength(1))
    expect(append).not.toHaveBeenCalled()
    append.mockRestore()
  })
})
