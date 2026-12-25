import React from 'react'
import { render, screen } from '@testing-library/react'
import Mission from '../../../src/components/home-page/Mission'
import CharityPrograms from '../../../src/components/home-page/Charity-Programs'
import PublicCalendar from '../../../src/components/home-page/Public-Calendar'
import Impact from '../../../src/components/home-page/Community-Impact'
import Volunteer from '../../../src/components/home-page/Volunteer-with-Us'
import Support from '../../../src/components/home-page/SupportFreeForCharity'
import Team from '../../../src/components/home-page/TheFreeForCharityTeam'
import { siteConfig } from '@/lib/site.config'
import { asCharitySite, restoreSiteConfig } from '../../helpers/site-identity'

describe('English translations under the Nahuatl headings', () => {
  beforeEach(() => asCharitySite())
  afterEach(() => restoreSiteConfig())

  it.each([
    ['Mission', Mission, () => 'Our Mission'],
    ['Programs', CharityPrograms, () => 'Our Programs'],
    ['Calendar', PublicCalendar, () => 'Our Public Calendar'],
    ['Community Impact', Impact, () => 'Community Impact & Past Gatherings'],
    ['Volunteer', Volunteer, () => 'Volunteer with Us'],
    ['Support', Support, () => `Support ${siteConfig.name}`],
    ['Team', Team, () => `The ${siteConfig.name} Team`],
  ])('%s', (_name, Section, translation) => {
    render(<Section />)
    expect(screen.getByText(translation())).toBeInTheDocument()
  })
})
