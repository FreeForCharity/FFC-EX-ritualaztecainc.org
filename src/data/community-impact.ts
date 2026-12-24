// Content for the "Community Impact & Past Gatherings" section. State only what
// the charity has confirmed: grant reviewers and event organizers read it.

export const impactMetrics = [
  { value: 'Free', label: 'Weekly Classes' },
  { value: '2x Weekly', label: 'Public Practices & Classes' },
  { value: '4', label: 'Community Hosts' },
]

export const communityHosts = [
  'Santa Monica College',
  'El Sereno Community Arts',
  'Frogtown Arts',
  'Boyle Heights Youth Fest',
]

export type Gathering = {
  title: string
  location: string
  caption: string
  /** ISO date (YYYY-MM-DD). Cards are listed newest first; undated ones go last. */
  date?: string
  /** Optional photos in public/Images/gatherings/, shown uncropped above the text. */
  photos?: { file: string; alt: string; width: number; height: number }[]
}

const allGatherings: Gathering[] = [
  {
    title: 'Boyle Heights Youth Fest',
    location: 'Boyle Heights, CA',
    date: '2026-06-06',
    caption:
      'Ritual Azteca Inc led the opening blessing ceremony at the Boyle Heights Youth Fest—a festival completely organized by local Boyle Heights youth—joining community organizations to uplift neighborhood families through culture, live music, resource booths, and fun activities for children of all ages.',
    photos: [
      {
        file: 'boyle-heights-dancers-2026.webp',
        alt: 'Dancers in feathered regalia standing with a huehuetl drum on a closed street',
        width: 1180,
        height: 1572,
      },
      {
        file: 'boyle-heights-group-2026.webp',
        alt: 'The dance group gathered with its drums under the trees',
        width: 1179,
        height: 884,
      },
    ],
  },
  {
    title: 'Cultural Presentations',
    location: 'Santa Monica College',
    caption: 'We have presented twice at Santa Monica College.',
  },
  {
    title: 'Día de los Muertos Festival',
    location: 'El Sereno, CA',
    date: '2026-10-17',
    caption:
      'Ritual Azteca Inc. performed the opening blessing ceremony at the free Día de los Muertos Festival hosted by El Sereno Community Arts, joining local schools, businesses, and organizations whose resource booths gave the public event an authentic tianguis atmosphere.',
    photos: [
      {
        file: 'el-sereno-blessing-2026.webp',
        alt: 'A dancer in feathered regalia raising a smoking incense burner during a blessing',
        width: 1169,
        height: 1106,
      },
      {
        file: 'el-sereno-group-2026.webp',
        alt: 'Dancers in regalia and community members posing together on the festival grounds',
        width: 1200,
        height: 900,
      },
    ],
  },
  {
    title: 'Día de los Muertos Community Altar',
    location: 'Frogtown Arts',
    caption:
      'We took part in the Día de los Muertos community altar event hosted by Frogtown Arts.',
  },
]

export const gatherings: Gathering[] = [...allGatherings].sort((a, b) =>
  (b.date ?? '').localeCompare(a.date ?? '')
)
