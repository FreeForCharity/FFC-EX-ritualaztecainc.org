import React from 'react'
import { render, screen } from '@testing-library/react'
import CharityPrograms from '../../../src/components/home-page/Charity-Programs'
import { asCharitySite, restoreSiteConfig } from '../../helpers/site-identity'

// Fixture data, so editing the real class times never breaks this test.
jest.mock('@/data/programs', () => ({
  configuredPrograms: [
    {
      title: 'Weekly Practice',
      description: 'Practice description',
      location: { name: 'Example Hall', address: '1 Example St' },
      schedule: [{ day: 'Tuesday', time: '7:00 PM - 9:00 PM', about: 'Session description' }],
      note: 'Open to the public',
    },
    {
      title: 'Workshops',
      translation: 'English name',
      description: 'Workshop description',
      link: { label: 'Request a visit', href: 'https://example.com/form' },
    },
  ],
}))

describe('Charity-Programs', () => {
  beforeEach(() => asCharitySite())
  afterEach(() => restoreSiteConfig())

  it('renders the location, schedule and note', () => {
    render(<CharityPrograms />)
    expect(screen.getByRole('heading', { level: 2, name: 'Totlatecpan' })).toBeInTheDocument()
    expect(screen.getByText('Example Hall')).toBeInTheDocument()
    expect(screen.getByText(/1 Example St/)).toBeInTheDocument()
    expect(screen.getByText('Tuesday, 7:00 PM - 9:00 PM', { exact: false })).toBeInTheDocument()
    expect(screen.getByText('Session description')).toBeInTheDocument()
    expect(screen.getByText('Open to the public')).toBeInTheDocument()
  })

  it('shows a translation only for programs that have one', () => {
    render(<CharityPrograms />)
    const [practice, workshops] = screen.getAllByRole('listitem')
    expect(workshops).toHaveTextContent('WorkshopsEnglish name')
    expect(practice).not.toHaveTextContent('English name')
  })

  it('links to the request form in a new tab', () => {
    render(<CharityPrograms />)
    const link = screen.getByRole('link', { name: 'Request a visit (opens in new tab)' })
    expect(link).toHaveAttribute('href', 'https://example.com/form')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('gives only the card with a schedule the full row', () => {
    render(<CharityPrograms />)
    const [practice, workshops] = screen.getAllByRole('listitem')
    expect(practice).toHaveClass('md:col-span-3')
    expect(workshops).not.toHaveClass('md:col-span-3')
  })
})
