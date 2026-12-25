import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { usePathname } from 'next/navigation'
import Header from '../../src/components/header'
import Spanish from '../../src/app/es/page'

expect.extend(toHaveNoViolations)

jest.mock('next/navigation', () => ({ usePathname: jest.fn(() => '/') }))

describe('English/Spanish switch', () => {
  it('offers Español on English pages', () => {
    render(<Header />)
    expect(screen.getByRole('link', { name: 'Español' })).toHaveAttribute('href', '/es')
  })

  it('keeps the switch in view while search is open', () => {
    render(<Header />)
    fireEvent.click(screen.getByRole('button', { name: 'Search' }))
    expect(screen.getByRole('link', { name: 'Español' })).toBeInTheDocument()
  })

  it('offers English, with a Spanish menu, on the Spanish page', () => {
    jest.mocked(usePathname).mockReturnValue('/es/')
    render(<Header />)
    expect(screen.getByRole('link', { name: 'English' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Clases' })).toHaveAttribute('href', '/es#clases')
    expect(screen.queryByRole('link', { name: 'Home' })).not.toBeInTheDocument()
  })

  it('marks the Spanish page as Spanish and keeps it accessible', async () => {
    const { container } = render(<Spanish />)
    expect(container.querySelector('[lang="es"]')).not.toBeNull()
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(await axe(container)).toHaveNoViolations()
  })
})
