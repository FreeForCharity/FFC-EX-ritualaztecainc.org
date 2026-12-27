import React from 'react'
import { render, screen } from '@testing-library/react'
import Story from '../../../src/components/about/Story'

describe('Story', () => {
  it('titles the English story and renders it', () => {
    render(<Story />)
    expect(screen.getByRole('region', { name: 'Totlahtol' })).toBeInTheDocument()
    expect(screen.getByText('Our Story')).toBeInTheDocument()
    expect(screen.getByText(/our founder moved to Mexico City/)).toBeInTheDocument()
  })

  it('renders the Spanish story on the Spanish page', () => {
    render(<Story lang="es" />)
    expect(screen.getByRole('region', { name: 'Totlahtol' })).toBeInTheDocument()
    expect(screen.getByText('Nuestra historia')).toBeInTheDocument()
    expect(screen.getByText(/nuestro fundador se mudó/)).toBeInTheDocument()
  })
})
