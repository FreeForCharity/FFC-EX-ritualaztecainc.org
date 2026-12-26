import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { usePathname } from 'next/navigation'
import Header from '../../src/components/header'
import Home from '../../src/app/es/page'
import About from '../../src/app/es/about/page'
import Programs from '../../src/app/es/programs/page'
import Impact from '../../src/app/es/community-impact/page'
import { gatherings } from '../../src/data/community-impact'
import { gatheringText, mediaText } from '../../src/data/spanish'
import { localHref } from '../../src/lib/i18n'

expect.extend(toHaveNoViolations)

jest.mock('next/navigation', () => ({ usePathname: jest.fn(() => '/') }))

describe('English and Spanish pages', () => {
  afterEach(() => jest.mocked(usePathname).mockReturnValue('/'))

  it('maps each English link to its Spanish twin', () => {
    expect(localHref('/#calendar', 'es')).toBe('/es#calendar')
    expect(localHref('/about#mission', 'es')).toBe('/es/about#mission')
    expect(localHref('/about#mission')).toBe('/about#mission')
  })

  it('switches to the same page in the other language', () => {
    jest.mocked(usePathname).mockReturnValue('/about/')
    const { unmount } = render(<Header />)
    expect(screen.getByRole('link', { name: 'Español' })).toHaveAttribute('href', '/es/about')
    unmount()
    jest.mocked(usePathname).mockReturnValue('/es/programs/')
    render(<Header />)
    expect(screen.getByRole('link', { name: 'English' })).toHaveAttribute('href', '/programs')
    expect(screen.getByRole('link', { name: 'Sobre nosotros' })).toHaveAttribute(
      'href',
      '/es/about#mission'
    )
  })

  it('keeps the switch in view while search is open', () => {
    render(<Header />)
    fireEvent.click(screen.getByRole('button', { name: 'Search' }))
    expect(screen.getByRole('link', { name: 'Español' })).toBeInTheDocument()
  })

  it.each([
    ['home', Home],
    ['about', About],
    ['programs', Programs],
    ['community impact', Impact],
  ])(
    'marks the %s page as Spanish with one h1 and no violations',
    async (_name, Page) => {
      const { container } = render(<Page />)
      expect(container.querySelector('[lang="es"]')).not.toBeNull()
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
      expect(await axe(container)).toHaveNoViolations()
    },
    20000
  )

  it('has Spanish wording for every gathering, photo and video', () => {
    for (const gathering of gatherings) {
      expect(gatheringText[gathering.date ?? '']).toBeDefined()
      for (const photo of gathering.photos ?? []) expect(mediaText[photo.file]).toBeDefined()
      for (const video of gathering.videos ?? []) expect(mediaText[video.name]).toBeDefined()
    }
  })
})
