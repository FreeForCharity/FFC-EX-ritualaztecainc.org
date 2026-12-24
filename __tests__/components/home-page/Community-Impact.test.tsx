import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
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

  it('shows the date and one cover per gathering, newest first', () => {
    render(<CommunityImpact />)
    expect(screen.getByText('November 5, 2026')).toHaveAttribute('datetime', '2026-11-05')
    expect(screen.getByText('Photo: Boyle Heights Beat')).toBeInTheDocument()
    expect(screen.getAllByRole('img').map((img) => img.getAttribute('alt'))).toEqual(
      gatherings.flatMap((g) => (g.photos ? [g.photos[0].alt] : []))
    )
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(gatherings[0].date).toBe('2026-11-05')
  })

  it('opens a gallery, steps through it with the keyboard and closes it', () => {
    render(<CommunityImpact />)
    const opener = screen.getByRole('button', { name: /View gallery for .*Santa Monica: 3 photos/ })
    opener.focus()
    fireEvent.click(opener)
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Close gallery' })).toHaveFocus()
    expect(screen.getByText('1 / 3')).toBeInTheDocument()
    fireEvent.keyDown(document, { key: 'ArrowLeft' })
    expect(screen.getByText('3 / 3')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(screen.getByText('1 / 3')).toBeInTheDocument()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(opener).toHaveFocus()
  })

  it('closes the gallery on a click outside its content', () => {
    render(<CommunityImpact />)
    fireEvent.click(screen.getAllByRole('button', { name: /View gallery/ })[0])
    fireEvent.click(screen.getByRole('dialog'))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('offers each video in the gallery with a poster and does not load it up front', () => {
    render(<CommunityImpact />)
    fireEvent.click(screen.getByRole('button', { name: /1 photo · 2 videos/ }))
    const kickoff = gatherings.find((g) => g.videos)!
    for (const { name, label } of kickoff.videos!) {
      fireEvent.click(screen.getByRole('button', { name: 'Next' }))
      const video = screen.getByLabelText(label)
      expect(video).toHaveAttribute('preload', 'none')
      expect(video.getAttribute('poster')).toContain(`${name}.webp`)
      expect(video.querySelector('source')?.getAttribute('src')).toContain(`${name}.mp4`)
    }
  })

  it("renders nothing on the supporting organization's own site", () => {
    asSupporterSite()
    const { container } = render(<CommunityImpact />)
    expect(container).toBeEmptyDOMElement()
  })
})
