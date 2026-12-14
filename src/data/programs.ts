// The charity's own programs, shown in the home page's "Our Programs" section
// (src/components/home-page/Charity-Programs). Edit this list to change them.
// Leave it empty and the section hides itself. Each program needs a title; the
// description is one or two plain sentences.

export type Program = {
  title: string
  description: string
}

// Empty in the template: the site build (701) and the refill run (708) write
// the charity's programs from its application.
export const programs: Program[] = [
  {
    title: 'Danza Azteca Practices / Ensayos',
    description:
      "These are weekly classes where members of the community gather to practice music, songs, and dances. The classes are open to all ages and from any background. The space is safe, has ample parking, convenient restrooms, and is indoors. We teach attendees the forms in which our ancestors would pray so that these customs and traditions aren't lost.",
  },
  {
    title: 'Public Cultural Presentations & Opening Blessings',
    description:
      'We share authentic Mesoamerican music, traditional songs, and ceremonial Aztec dance with the broader Los Angeles community through free public performances and event opening blessings. Hosted at local parks, schools, and cultural gatherings, these family-friendly presentations educate audiences on the meaning behind our dances, regalia, and ancestral instruments while celebrating living indigenous heritage.',
  },
  {
    title: 'Traditional Arts & Regalia Workshops',
    description:
      'We host hands-on educational workshops where community members and youth learn the craftsmanship and cultural significance behind traditional Aztec regalia, featherwork, and percussion instruments such as the huehuetl. Participants explore ancestral artistry in a welcoming, hands-on environment designed to keep indigenous creative traditions alive for future generations.',
  },
]

/** Programs with a title; the section and its nav link key off this list. */
export const configuredPrograms: Program[] = programs.filter(
  (program) => typeof program.title === 'string' && program.title.trim().length > 0
)
