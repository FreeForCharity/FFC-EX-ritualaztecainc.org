import React from 'react'
import { render, screen } from '@testing-library/react'
import CommunityImpact from '../../../src/components/home-page/Community-Impact'
import { gatherings } from '@/data/community-impact'
import { asCharitySite, asSupporterSite, restoreSiteConfig } from '../../helpers/site-identity'

describe('Community-Impact', () => {
  beforeEach(() => asCharitySite())
  afterEach(() => restoreSiteConfig())

  it('renders the heading and a card for each gathering', () => {
    render(<CommunityImpact />)
    expect(
      screen.getByRole('heading', { level: 2, name: 'Community Impact & Past Gatherings' })
    ).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(
      gatherings.map((g) => g.title)
    )
  })

  it('shows the date and photos, newest gathering first', () => {
    render(<CommunityImpact />)
    expect(screen.getByText('November 1, 2026')).toHaveAttribute('datetime', '2026-11-01')
    expect(screen.getByText('Photo: Boyle Heights Beat')).toBeInTheDocument()
    expect(screen.getAllByRole('img')).toHaveLength(
      gatherings.flatMap((g) => g.photos ?? []).length
    )
    expect(gatherings[0].date).toBe('2026-11-01')
  })

  it("renders nothing on the supporting organization's own site", () => {
    asSupporterSite()
    const { container } = render(<CommunityImpact />)
    expect(container).toBeEmptyDOMElement()
  })
})
