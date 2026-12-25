// The charity's own programs, shown in the home page's "Our Programs" section
// (src/components/home-page/Charity-Programs). Edit this list to change them.
// Leave it empty and the section hides itself. Each program needs a title; the
// description is one or two plain sentences.

export type Program = {
  title: string
  /** English translation shown in small text under a Nahuatl title. */
  translation?: string
  description: string
  // Optional class details, shown under the description.
  location?: { name: string; address: string }
  schedule?: { day: string; time: string; about: string }[]
  note?: string
  // Optional button under the card, opening in a new tab.
  link?: { label: string; href: string }
}

// Empty in the template: the site build (701) and the refill run (708) write
// the charity's programs from its application.
export const programs: Program[] = [
  {
    title: 'Macehualiztli Nemachtilli',
    translation: 'Danza Azteca Practices / Ensayos',
    description:
      "These are free weekly classes where members of the community gather to practice music, songs, and dances. The classes are open to all ages and from any background. The space is safe, has ample parking, convenient restrooms, and is indoors. We teach attendees the forms in which our ancestors would pray so that these customs and traditions aren't lost.",
    location: {
      name: 'The Los Angeles River Center & Gardens',
      address: '570 W Ave 26, Los Angeles, CA 90065',
    },
    schedule: [
      {
        day: 'Tuesday',
        time: '7:00 PM - 9:00 PM',
        about:
          'Tuesday is an upbeat full-on ofrenda/prayer wherein we open the circle in our traditional ways, offer our dances, songs, the smoke of sacred incense, and the music of our venerable Huehuetl, and close the circle in the same way we opened with the intention of gratitude.',
      },
      {
        day: 'Thursday',
        time: '7:00 PM - 8:30 PM',
        about:
          'Thursday is a step by step class, wherein we cover one song for the duration of the class, going over each movement several times until those in attendance are familiar with the step before we move on to the next step of the dance.',
      },
    ],
    note: 'Both classes are open to the public and we encourage all members of the community to participate.',
  },
  {
    title: 'Teotequitl & Tepehualli',
    translation: 'Public Cultural Presentations & Opening Blessings',
    description:
      'We bring authentic Mesoamerican music, traditional songs, and ceremonial Aztec dance to parks, schools, and community gatherings across Southern California. Designed for audiences of all ages, each presentation shares the stories and meaning behind our dances, regalia, and ancestral instruments. Attendees are invited not only to witness these time-honored rituals, but also to step into the circle and take part in the movements themselves.',
    link: {
      label: 'Request a Presentation or Blessing',
      href: 'https://docs.google.com/forms/d/1c8-JUcyg8A69DYIdw_d6HjXNQ_xgF4BloTtwMdqEjf0/viewform',
    },
  },
  {
    title: 'Tlamachtilli',
    translation: 'Traditional Arts & Regalia Workshops',
    description:
      'We host hands-on educational workshops where community members and youth learn the craftsmanship and cultural significance behind traditional Aztec regalia, featherwork, and percussion instruments such as the huehuetl. Participants explore ancestral artistry in a welcoming, hands-on environment designed to keep indigenous creative traditions alive for future generations.',
  },
]

/** Programs with a title; the section and its nav link key off this list. */
export const configuredPrograms: Program[] = programs.filter(
  (program) => typeof program.title === 'string' && program.title.trim().length > 0
)
