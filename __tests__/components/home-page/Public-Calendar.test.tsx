import React from 'react'
import { render, screen } from '@testing-library/react'
import PublicCalendar from '../../../src/components/home-page/Public-Calendar'
import { asCharitySite, CHARITY, restoreSiteConfig } from '../../helpers/site-identity'

describe('Public-Calendar', () => {
  afterEach(restoreSiteConfig)

  it('embeds the Google Calendar with an accessible title', () => {
    asCharitySite()
    render(<PublicCalendar />)
    expect(screen.getByRole('heading', { level: 2, name: 'Xiuhpohualli' })).toBeInTheDocument()
    const frame = screen.getByTitle(`${CHARITY.name} public calendar`)
    expect(frame.getAttribute('src')).toMatch(/^https:\/\/calendar\.google\.com\/calendar\/embed\?/)
    expect(frame).toHaveAttribute('loading', 'lazy')
  })
})
