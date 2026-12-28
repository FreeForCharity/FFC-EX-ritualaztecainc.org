import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import CommunityImpact from '../../../src/components/home-page/Community-Impact'
import { communityHosts, gatherings } from '@/data/community-impact'
import { spanishGatherings } from '@/data/spanish'
import { asCharitySite, asSupporterSite, restoreSiteConfig } from '../../helpers/site-identity'

describe('Community-Impact', () => {
  beforeEach(() => asCharitySite())
  afterEach(() => restoreSiteConfig())

  it('renders the heading and a card for each gathering', () => {
    render(<CommunityImpact />)
    expect(
      screen.getByRole('heading', { level: 2, name: 'Altepetl & Centlaliliztli' })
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
      gatherings.flatMap((g) => {
        const video = g.videos?.find((v) => v.name === g.coverVideo)
        if (video) return [video.label.replace(/^Video: /, '')]
        return g.photos ? [g.photos[0].alt] : []
      })
    )
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(gatherings[0].date).toBe('2026-11-05')
  })

  it('opens a gallery, steps through it and closes it', () => {
    render(<CommunityImpact />)
    fireEvent.click(screen.getByRole('button', { name: /Santa Monica, CA: 3 photos/ }))
    expect(screen.getByRole('dialog')).toHaveAttribute('open')
    expect(screen.getByText('1 / 3')).toBeInTheDocument()
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'ArrowLeft' })
    expect(screen.getByText('3 / 3')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(screen.getByText('1 / 3')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Close gallery' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('offers each video in the gallery with a poster and does not load it up front', () => {
    render(<CommunityImpact />)
    fireEvent.click(screen.getByRole('button', { name: /1 photo · 2 videos/ }))
    const kickoff = gatherings.find((g) => g.videos)!
    // The cover video comes first, so the gallery opens on it.
    expect(kickoff.videos![0].name).toBe(kickoff.coverVideo)
    for (const { name, label, description } of kickoff.videos!) {
      // Step past any photo between the videos.
      const total = kickoff.photos!.length + kickoff.videos!.length
      for (let step = 0; step < total && !screen.queryByLabelText(label); step++) {
        fireEvent.click(screen.getByRole('button', { name: 'Next' }))
      }
      const video = screen.getByLabelText(label)
      expect(video).toHaveAttribute('preload', 'none')
      expect(video.getAttribute('poster')).toContain(`${name}.webp`)
      expect(video.querySelector('source')?.getAttribute('src')).toContain(`${name}.mp4`)
      expect(description).toBeTruthy()
      expect(video).toHaveAccessibleDescription(description)
    }
  })

  it('describes each video in Spanish on the Spanish page', () => {
    render(<CommunityImpact lang="es" />)
    const kickoff = spanishGatherings.find((g) => g.videos)!
    fireEvent.click(screen.getByRole('button', { name: /1 foto · 2 videos/ }))
    const english = gatherings.find((g) => g.videos)!.videos!
    const total = kickoff.photos!.length + kickoff.videos!.length
    for (const [i, { label, description }] of kickoff.videos!.entries()) {
      // Step past any photo between the videos.
      for (let step = 0; step < total && !screen.queryByLabelText(label); step++) {
        fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }))
      }
      expect(description).not.toBe(english[i].description)
      expect(screen.getByLabelText(label)).toHaveAccessibleDescription(description)
    }
  })

  it.each([
    [undefined, 'Past Community Hosts'],
    ['es' as const, 'Anfitriones comunitarios anteriores'],
  ])('lists every host under the host count (%s)', (lang, label) => {
    render(<CommunityImpact lang={lang} />)
    const block = screen.getByText(label).closest('li')!
    expect(block).toHaveTextContent(String(communityHosts.length))
    expect(block).toHaveTextContent(communityHosts.join(' · '))
  })

  it.each([
    [undefined, 'People Have Joined Our Practice'],
    ['es' as const, 'Personas se han unido a nuestra práctica'],
  ])('shows how many people have attended practice (%s)', (lang, label) => {
    render(<CommunityImpact lang={lang} />)
    expect(screen.getByText(label).closest('li')).toHaveTextContent('104')
  })

  it.each([
    [undefined, 'Practice Established'],
    ['es' as const, 'Práctica establecida'],
  ])('shows the year the practice was established (%s)', (lang, label) => {
    render(<CommunityImpact lang={lang} />)
    expect(screen.getByText(label).closest('li')).toHaveTextContent('2022')
  })

  it.each([
    [undefined, ['Practice Established', 'Free Classes', 'People Have Joined Our Practice']],
    [
      'es' as const,
      ['Práctica establecida', 'Clases gratuitas', 'Personas se han unido a nuestra práctica'],
    ],
  ])('shows the first three numbers in one row (%s)', (lang, labels) => {
    render(<CommunityImpact lang={lang} />)
    const row = labels.map((label) => screen.getByText(label).closest('li')!)
    expect(row[0].parentElement).toHaveClass('grid-cols-3')
    for (const item of row) expect(item).not.toHaveClass('col-span-3')
    expect(row[0].parentElement!.lastElementChild).toHaveClass('col-span-3')
  })

  it.each([
    [undefined, 'Past gatherings', 'Previous event', 'Next event'],
    ['es' as const, 'Encuentros pasados', 'Evento anterior', 'Evento siguiente'],
  ])('moves the event carousel and wraps at the ends (%s)', (lang, name, previous, next) => {
    render(<CommunityImpact lang={lang} />)
    const track = screen.getByRole('region', { name })
    const scrollTo = jest.fn()
    Object.defineProperties(track, {
      scrollWidth: { value: gatherings.length * 332 - 32 },
      clientWidth: { value: 300 },
      scrollLeft: { value: 0, writable: true },
      scrollTo: { value: scrollTo },
    })
    const cards = track.querySelector('ul')!.children
    Object.defineProperty(cards[1], 'offsetLeft', { value: 332 })

    const end = gatherings.length * 332 - 32 - 300
    const titles = (lang === 'es' ? spanishGatherings : gatherings).map((g) => g.title)
    const of = lang === 'es' ? 'de' : 'of'

    // Two quick presses move two cards, though the scroll has not moved yet.
    fireEvent.click(screen.getByRole('button', { name: next }))
    fireEvent.click(screen.getByRole('button', { name: next }))
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 664 })
    expect(screen.getByText(`${titles[2]} (3 ${of} ${titles.length})`)).toHaveAttribute(
      'aria-live',
      'polite'
    )
    fireEvent.click(screen.getByRole('button', { name: previous }))
    fireEvent.click(screen.getByRole('button', { name: previous }))
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 0 })
    fireEvent.click(screen.getByRole('button', { name: previous }))
    expect(scrollTo).toHaveBeenLastCalledWith({ left: end })
    fireEvent.click(screen.getByRole('button', { name: next }))
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 0 })
  })

  it("renders nothing on the supporting organization's own site", () => {
    asSupporterSite()
    const { container } = render(<CommunityImpact />)
    expect(container).toBeEmptyDOMElement()
  })
})
