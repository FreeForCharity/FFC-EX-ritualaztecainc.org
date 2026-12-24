// Content for the "Community Impact & Past Gatherings" section. State only what
// the charity has confirmed: grant reviewers and event organizers read it.

export const impactMetrics = [
  { value: 'Free', label: 'Weekly Classes' },
  { value: '2x Weekly', label: 'Public Practices & Classes' },
  { value: '3', label: 'Community Hosts' },
]

export const communityHosts = ['Santa Monica College', 'El Sereno Community Arts', 'Frogtown Arts']

export type Gathering = {
  title: string
  location: string
  caption: string
  /** Optional photo under public/, e.g. "/Images/gatherings/name.webp". */
  photo?: { src: string; alt: string; width: number; height: number }
}

export const gatherings: Gathering[] = [
  {
    title: 'Cultural Presentations',
    location: 'Santa Monica College',
    caption: 'We have presented twice at Santa Monica College.',
  },
  {
    title: 'Día de los Muertos Opening Blessing',
    location: 'El Sereno Community Arts',
    caption:
      'We gave the opening blessing at the Día de los Muertos event hosted by El Sereno Community Arts.',
  },
  {
    title: 'Día de los Muertos Community Altar',
    location: 'Frogtown Arts',
    caption:
      'We took part in the Día de los Muertos community altar event hosted by Frogtown Arts.',
  },
]
