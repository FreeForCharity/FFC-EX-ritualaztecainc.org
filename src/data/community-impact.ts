// Content for the "Community Impact & Past Gatherings" section. State only what
// the charity has confirmed: grant reviewers and event organizers read it.

export const impactMetrics = [
  { value: '2022', label: 'Practice Established' },
  { value: '2x Weekly', label: 'Free Classes' },
  { value: '104', label: 'People Have Joined Our Practice' },
  { value: '9', label: 'Past Community Hosts' },
]

export const communityHosts = [
  'Santa Monica College',
  'El Sereno Community Arts',
  'Frogtown Arts',
  'Boyle Heights Youth Fest',
  'Mujeres de la Tierra',
  'City of Rosemead',
  'Dance Ojai',
  'Healing in Spanglish Podcast',
  'Superchief Gallery',
]

export type Gathering = {
  title: string
  location: string
  caption: string
  /** ISO date (YYYY-MM-DD). Cards are listed newest first; undated ones go last. */
  date?: string
  /** Optional videos in public/Images/gatherings/; `name` covers the .mp4 and its .webp poster. */
  videos?: { name: string; label: string; description?: string }[]
  /** Name of a video whose poster is the card's cover; it also opens the gallery. */
  coverVideo?: string
  /** Optional photos in public/Images/gatherings/, the first is the card's cover unless `coverVideo` is set. */
  photos?: { file: string; alt: string; width: number; height: number; credit?: string }[]
}

const allGatherings: Gathering[] = [
  {
    title: 'Sacred Not Illegal: A Protest Fashion Experience',
    location: 'Los Angeles, CA',
    date: '2025-07-13',
    caption:
      'Ritual Azteca Inc was honored to lead the opening blessing and join Indigenous, Latino, and Black artists, designers, and organizers at Superchief Gallery in Los Angeles for Sacred Not Illegal: A Protest Fashion Experience, presented by Creator’s Favorite LLC alongside Vividus Runway. Opening the gathering in ceremony and bringing our communities together in solidarity, our calpulli shared traditional Danza Azteca and live huehuetl drumming in support of an event whose proceeds benefited immigrant families through CIELO and CHIRLA.',
    photos: [
      {
        file: 'sacred-trio-2025.webp',
        alt: 'Two dancers in regalia with feathered shields standing beside a woman at the gallery',
        width: 1200,
        height: 1600,
      },
      {
        file: 'sacred-duo-2025.webp',
        alt: 'A dancer in a feathered headdress with a woman in a yellow headscarf and floral skirt',
        width: 1200,
        height: 1600,
      },
      {
        file: 'sacred-conch-2025.webp',
        alt: 'A kneeling dancer sounding a conch shell as guests watch in the gallery',
        width: 1200,
        height: 1595,
      },
      {
        file: 'sacred-outside-2025.webp',
        alt: 'Friends and a child outside beside a mural in the evening',
        width: 646,
        height: 860,
      },
    ],
  },
  {
    title: 'Healing in Spanglish Birthday Fundraiser',
    location: 'Boyle Heights, CA',
    date: '2026-07-25',
    caption:
      'Ritual Azteca Inc was honored to participate in the birthday fundraiser for Healing in Spanglish, a podcast local to Boyle Heights, joining local artists, small businesses, and neighbors in support of community-centered wellness and cultural storytelling. Through traditional Danza Azteca and live huehuetl drumming, our calpulli helped celebrate collective healing, ancestral connection, and grassroots Eastside community care.',
    photos: [
      {
        file: 'spanglish-group-2026.webp',
        alt: 'The dance group and guests posing on the wooden steps at night',
        width: 1200,
        height: 800,
      },
      {
        file: 'spanglish-circle-2026.webp',
        alt: 'Dancers in regalia dancing in a courtyard under string lights',
        width: 1200,
        height: 960,
      },
      {
        file: 'spanglish-audience-2026.webp',
        alt: 'Guests watching the dancers perform in the courtyard',
        width: 1200,
        height: 1500,
      },
      {
        file: 'spanglish-drum-2026.webp',
        alt: 'A dancer in an orange feathered headdress playing a hand drum',
        width: 1200,
        height: 1500,
      },
      {
        file: 'spanglish-trio-2026.webp',
        alt: 'Three dancers in feathered headdresses dancing side by side',
        width: 1200,
        height: 960,
      },
      {
        file: 'spanglish-offering-2026.webp',
        alt: 'Dancers raising incense smoke and sounding a conch shell',
        width: 1200,
        height: 1500,
      },
      {
        file: 'spanglish-portrait-2026.webp',
        alt: 'The group gathered for a photo after dancing',
        width: 1200,
        height: 900,
      },
    ],
  },
  {
    title: 'Ojai World Dance Festival',
    location: 'Ojai, CA',
    date: '2026-05-09',
    caption:
      'Ritual Azteca Inc was honored to lead the opening blessing and represent traditional Danza Azteca at the Ojai World Dance Festival, hosted by Dance Ojai at Libbey Park and Libbey Bowl. Joining cultural artists and dance troupes from across Southern California, our calpulli opened the gathering in ceremony and shared living Indigenous traditions, regalia, and live huehuetl drumming with families and festivalgoers of all ages.',
    photos: [
      {
        file: 'ojai-stage-2026.webp',
        alt: 'Dancers in feathered headdresses performing on a lit stage beside a huehuetl drummer',
        width: 1200,
        height: 774,
      },
      {
        file: 'ojai-group-2026.webp',
        alt: 'Six dancers in regalia posing with a huehuetl drum under oak trees',
        width: 917,
        height: 1158,
      },
      {
        file: 'ojai-dancer-2026.webp',
        alt: 'A dancer kneeling on a tree stump, raising a feathered rattle',
        width: 1200,
        height: 1600,
      },
    ],
  },
  {
    title: 'Día de los Muertos community festival',
    location: 'Cypress Park, CA',
    date: '2026-10-20',
    caption:
      'Ritual Azteca Inc participated in the Día de los Muertos community festival hosted by Mujeres de la Tierra at the Los Angeles River Center and Gardens, dancing alongside the group Xipe Totec to share traditional songs and dances in support of the local community.',
    photos: [
      {
        file: 'river-center-arch-2026.webp',
        alt: 'The dance group in front of the lit archway of the Los Angeles River Center and Gardens',
        width: 1200,
        height: 900,
      },
      {
        file: 'river-center-courtyard-2026.webp',
        alt: 'Dancers in regalia posing in the courtyard at night',
        width: 1200,
        height: 900,
      },
    ],
  },
  {
    title: 'Día de los Muertos celebration',
    location: 'Santa Monica, CA',
    date: '2026-11-05',
    caption:
      'Ritual Azteca Inc joined the campus community for the Día de los Muertos celebration hosted by the Santa Monica College Student Equity Center, Latino Center Adelante Program, and Basic Needs Program, leading a small procession to the student-made altar in the main quad where we offered traditional prayers for the photos displayed, shared traditional songs and dances, and invited those present to participate by teaching them the permission dance, El Permiso.',
    photos: [
      {
        file: 'smc-muertos-community-2026.webp',
        alt: 'Dancers and community members with painted faces gathered around the altar',
        width: 1200,
        height: 900,
      },
      {
        file: 'smc-muertos-remarks-2026.webp',
        alt: 'Dancers in regalia standing behind speakers at the Santa Monica College podium',
        width: 1200,
        height: 675,
      },
      {
        file: 'smc-muertos-group-2026.webp',
        alt: 'The dance group around the altar of photos and marigolds in the main quad',
        width: 1200,
        height: 900,
      },
    ],
  },
  {
    title: 'Boyle Heights Youth Fest',
    location: 'Boyle Heights, CA',
    date: '2026-06-06',
    caption:
      'Ritual Azteca Inc led the opening blessing ceremony at the Boyle Heights Youth Fest—a festival completely organized by local Boyle Heights youth—joining community organizations to uplift neighborhood families through culture, live music, resource booths, and fun activities for children of all ages.',
    photos: [
      {
        file: 'boyle-heights-street-2026.webp',
        alt: 'Dancers in regalia dancing down a street during the youth festival',
        width: 1200,
        height: 793,
        credit: 'Photo: Boyle Heights Beat',
      },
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
    title: 'Latine Heritage Kick-Off',
    location: 'Santa Monica, CA',
    date: '2026-09-17',
    caption:
      'Ritual Azteca Inc stood alongside guest speakers to celebrate with students and faculty at the Latine Heritage Month Kick-Off hosted by the Santa Monica College Student Equity Center and the Latino Center Adelante Program at Santa Monica College, sharing traditional songs and dances and inviting the students present to join a community dance where they were taught the dance dedicated to Tonatiuh, our father sun.',
    photos: [
      {
        file: 'smc-kickoff-2026.webp',
        alt: 'A speaker at the Santa Monica College podium with dancers in regalia behind her',
        width: 1050,
        height: 1400,
      },
    ],
    coverVideo: 'smc-community-dance-2026',
    videos: [
      {
        name: 'smc-community-dance-2026',
        label: 'Video: students and dancers in the community dance',
        description:
          'Under strings of colorful papel picado on a sunny campus lawn, students and dancers in feathered headdresses form a large circle and dance while others watch and take photos.',
      },
      {
        name: 'smc-kickoff-remarks-2026',
        label: 'Video: the group standing with guest speakers at the podium',
        description:
          'Dancers in regalia stand in a row in front of a blue backdrop while speakers talk at a wooden podium, with tall palm trees overhead.',
      },
    ],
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
    title: 'Día de los Muertos',
    location: 'Elysian Valley, CA',
    date: '2026-11-01',
    caption:
      'Ritual Azteca Inc joined local artists and families at the Día de los Muertos celebration hosted by Frogtown Arts, sharing traditional Danza Azteca alongside a community altar where members of the community were invited to place pictures of loved ones who have passed away.',
    photos: [
      {
        file: 'frogtown-altar-2026.webp',
        alt: 'A dancer in a feathered headdress facing the candlelit community altar',
        width: 1200,
        height: 1600,
      },
      {
        file: 'frogtown-dance-2026.webp',
        alt: 'A dancer performing beside the altar of marigolds and candles',
        width: 720,
        height: 960,
      },
      {
        file: 'frogtown-group-2026.webp',
        alt: 'The dance group posing at night under string lights and papel picado',
        width: 1600,
        height: 1025,
      },
    ],
  },
  {
    title: 'Fall Fiesta',
    location: 'Rosemead, CA',
    date: '2026-10-03',
    caption:
      'Ritual Azteca Inc presented at the Fall Fiesta hosted by the City of Rosemead, offering a short opening blessing ceremony and sharing traditional culture in support of a neighboring community.',
    photos: [
      {
        file: 'rosemead-group-2026.webp',
        alt: 'Five dancers in feathered regalia posing on the grass beside a City of Rosemead trailer',
        width: 1050,
        height: 1400,
      },
      {
        file: 'rosemead-dancers-2026.webp',
        alt: 'Dancers in regalia getting ready outside their tent, seen from a low angle',
        width: 1200,
        height: 900,
      },
    ],
  },
]

export const gatherings: Gathering[] = [...allGatherings].sort((a, b) =>
  (b.date ?? '').localeCompare(a.date ?? '')
)
