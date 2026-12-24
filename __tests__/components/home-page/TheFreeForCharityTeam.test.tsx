import React from 'react'
import { render, screen } from '@testing-library/react'
import Team, { teamHeading } from '../../../src/components/home-page/TheFreeForCharityTeam'
import { configuredTeam } from '@/data/team'
import { siteConfig } from '@/lib/site.config'
import { teamSectionVisible } from '@/lib/section-visibility'
import { asCharitySite, CHARITY, restoreSiteConfig } from '../../helpers/site-identity'

// The section renders when the checked-in roster has a member (or is pending);
// a charity with neither gets nothing, covered by the empty-roster tests.
const itWhenVisible = teamSectionVisible() ? it : it.skip

describe('TheFreeForCharityTeam', () => {
  itWhenVisible('renders the section heading', () => {
    render(<Team />)
    expect(screen.getByRole('heading', { name: teamHeading(siteConfig.name) })).toBeInTheDocument()
  })

  // A pending team renders the heading whatever the roster holds, so these
  // heading tests hold on the template and on a fork that has no members yet.
  it("names a charity's team after the charity", () => {
    asCharitySite({ pending: ['team'] })
    try {
      render(<Team />)
      expect(screen.getByRole('heading', { name: teamHeading(CHARITY.name!) })).toBeInTheDocument()
    } finally {
      restoreSiteConfig()
    }
  })

  itWhenVisible('mounts under the #team section landmark id', () => {
    const { container } = render(<Team />)
    expect(container.querySelector('#team')).not.toBeNull()
  })

  itWhenVisible('renders a card per member, with a photo only where one is supplied', () => {
    const { container } = render(<Team />)
    // One card per configured member, each exposing its name as a heading.
    // Counted from the data rather than from the template's sample roster: a
    // provisioned charity may list a single board member.
    // queryAll, not getAll: a pending roster has no configured member yet.
    const names = screen.queryAllByRole('heading', { level: 3 })
    expect(names.map((n) => n.textContent?.trim())).toEqual(
      configuredTeam.map((m) => m.name.replace(' - ', ' '))
    )
    // Members without a photo keep their initials monogram.
    expect(container.querySelectorAll('img').length).toBe(
      configuredTeam.filter((m) => m.photo).length
    )
  })
})

describe('TheFreeForCharityTeam with an empty roster', () => {
  beforeEach(() => {
    jest.resetModules()
  })

  it('renders nothing when the team array is empty', () => {
    jest.isolateModules(() => {
      jest.doMock('@/data/team', () => ({ team: [], configuredTeam: [] }))
      // This registry loads its own site.config: clear a fork's checked-in
      // `pending`, since a pending team keeps the section visible.
      require('@/lib/site.config').siteConfig.pending = []
      const EmptyTeam = require('../../../src/components/home-page/TheFreeForCharityTeam').default
      const { container } = render(<EmptyTeam />)
      expect(container.firstChild).toBeNull()
    })
  })
})

describe('teamHeading', () => {
  it('names the section after the organization', () => {
    expect(teamHeading('  Example Pantry ')).toBe('Example Pantry Calpolli')
  })
})
