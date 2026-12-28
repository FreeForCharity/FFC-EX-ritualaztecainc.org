// Spanish wording for the charity's content. When an English program, team role
// or community gathering is added or changed, change it here too.
import { gatherings, type Gathering } from '@/data/community-impact'
import { configuredPrograms, type Program } from '@/data/programs'

export const description =
  'Ritual Azteca Inc fortalece a la comunidad de Los Ángeles al ofrecer acceso abierto y familiar a las artes tradicionales mesoamericanas, la educación cultural y las reuniones ceremoniales. Preservamos un patrimonio vivo y fortalecemos la identidad cultural, recibiendo a participantes de todos los niveles para honrar sus raíces ancestrales y llevar estas tradiciones sagradas a la siguiente generación.'

export const teamRoles: Record<string, string> = {
  'Chief Executive Officer': 'Director ejecutivo',
  'Chief Financial Officer': 'Director de finanzas',
  Secretary: 'Secretaria',
  'Board Director': 'Miembro de la junta directiva',
}

const programText: Record<string, Partial<Program>> = {
  'Macehualiztli Nemachtilli': {
    translation: 'Clases de danza azteca',
    description:
      'Organizamos clases semanales gratuitas donde los miembros de la comunidad se reúnen para practicar música, cantos, y danzas. Las clases están abiertas a todas las edades y desde cualquier origen. El espacio es seguro, tiene un amplio estacionamiento, baños convenientes y está dentro de un hermoso edificio. Enseñamos las formas en que nuestros ancestros rezaban para que estas costumbres y tradiciones no se pierdan.',
    note: 'Las dos clases están abiertas al público e invitamos a todos los miembros de la comunidad a participar.',
  },
  'Teotequitl & Teochihualiztli': {
    translation: 'Presentaciones culturales y bendiciones de apertura',
    description:
      'Llevamos música mesoamericana auténtica, cantos tradicionales y danza ceremonial azteca a parques, escuelas y eventos comunitarios en todo el sur de California. Cada presentación, pensada para personas de todas las edades, comparte las historias y el significado de nuestras danzas, nuestros trajes y nuestros instrumentos ancestrales. Invitamos al público no solo a presenciar estos rituales, sino también a entrar en el círculo y participar en los movimientos.',
  },
  Tlamachtilli: {
    translation: 'Talleres de artes tradicionales y trajes',
    description:
      'Ofrecemos talleres educativos prácticos donde los miembros de la comunidad y los jóvenes aprenden la artesanía y el significado cultural de los trajes tradicionales aztecas, el arte plumario y los instrumentos de percusión como el huehuetl. Los participantes exploran el arte ancestral en un ambiente acogedor, pensado para mantener vivas las tradiciones creativas indígenas para las futuras generaciones.',
  },
}

const sessions: Record<string, { day: string; time: string; about: string }> = {
  Tuesday: {
    day: 'Martes',
    time: '7:00 a 9:00 p. m.',
    about:
      'El martes es una ofrenda u oración llena de energía: abrimos el círculo a nuestra manera tradicional, ofrecemos nuestras danzas, cantos, el humo del sahumerio sagrado y la música de nuestro venerable Huehuetl, y cerramos el círculo tal como lo abrimos, con la intención de gratitud.',
  },
  Thursday: {
    day: 'Jueves',
    time: '7:00 a 8:30 p. m.',
    about:
      'El jueves es una clase paso a paso: durante toda la clase trabajamos un solo canto, repitiendo cada movimiento varias veces hasta que los asistentes se familiaricen con el paso antes de continuar con el siguiente.',
  },
}

export const spanishPrograms: Program[] = configuredPrograms.map((program) => ({
  ...program,
  ...programText[program.title],
  schedule: program.schedule?.map((session) => sessions[session.day] ?? session),
  link: program.link && { ...program.link, label: 'Solicitar una presentación o bendición' },
}))

export const metricText: Record<string, { value?: string; label: string }> = {
  'Free Classes': { value: '2 por semana', label: 'Clases gratuitas' },
  'People Have Joined Our Practice': { label: 'Personas se han unido a nuestra práctica' },
  'Practice Established': { label: 'Práctica establecida' },
  'Past Community Hosts': { label: 'Anfitriones comunitarios anteriores' },
}

// Keyed by the gathering's date.
export const gatheringText: Record<string, { title: string; caption: string }> = {
  '2025-07-13': {
    title: 'Sacred Not Illegal: una experiencia de moda de protesta',
    caption:
      'Ritual Azteca Inc tuvo el honor de dirigir la bendición de apertura y unirse a artistas, diseñadores y organizadores indígenas, latinos y afrodescendientes en Superchief Gallery de Los Ángeles para Sacred Not Illegal: A Protest Fashion Experience, presentado por Creator’s Favorite LLC junto con Vividus Runway. Abriendo el encuentro con una ceremonia y uniendo a nuestras comunidades en solidaridad, nuestro calpulli compartió la danza azteca tradicional y la música en vivo del huehuetl en apoyo a un evento cuyas ganancias beneficiaron a familias inmigrantes por medio de CIELO y CHIRLA.',
  },
  '2026-07-25': {
    title: 'Recaudación de fondos de cumpleaños de Healing in Spanglish',
    caption:
      'Ritual Azteca Inc tuvo el honor de participar en la recaudación de fondos de cumpleaños de Healing in Spanglish, un podcast local de Boyle Heights, uniéndose a artistas locales, pequeños negocios y vecinos en apoyo al bienestar comunitario y a la narración cultural. Por medio de la danza azteca tradicional y la música en vivo del huehuetl, nuestro calpulli ayudó a celebrar la sanación colectiva, la conexión ancestral y el cuidado comunitario del Este de Los Ángeles.',
  },
  '2026-05-09': {
    title: 'Ojai World Dance Festival',
    caption:
      'Ritual Azteca Inc tuvo el honor de dirigir la bendición de apertura y representar la danza azteca tradicional en el Ojai World Dance Festival, organizado por Dance Ojai en Libbey Park y Libbey Bowl. Junto a artistas culturales y grupos de danza de todo el sur de California, nuestro calpulli abrió el encuentro con una ceremonia y compartió tradiciones indígenas vivas, trajes y la música en vivo del huehuetl con familias y asistentes de todas las edades.',
  },
  '2026-10-20': {
    title: 'Festival comunitario de Día de los Muertos',
    caption:
      'Ritual Azteca Inc participó en el festival comunitario de Día de los Muertos organizado por Mujeres de la Tierra en el Los Angeles River Center and Gardens, danzando junto al grupo Xipe Totec para compartir cantos y danzas tradicionales en apoyo a la comunidad local.',
  },
  '2026-11-05': {
    title: 'Celebración de Día de los Muertos',
    caption:
      'Ritual Azteca Inc se unió a la comunidad universitaria en la celebración de Día de los Muertos organizada por el Student Equity Center, el programa Latino Center Adelante y el programa Basic Needs de Santa Monica College. Encabezamos una pequeña procesión hasta el altar hecho por los estudiantes en la plaza principal, donde ofrecimos oraciones tradicionales por las fotografías expuestas, compartimos cantos y danzas tradicionales e invitamos a los presentes a participar enseñándoles la danza del permiso, El Permiso.',
  },
  '2026-06-06': {
    title: 'Festival Juvenil de Boyle Heights',
    caption:
      'Ritual Azteca Inc dirigió la ceremonia de bendición de apertura del Boyle Heights Youth Fest, un festival organizado por completo por jóvenes de Boyle Heights, uniéndose a organizaciones comunitarias para apoyar a las familias del vecindario con cultura, música en vivo, puestos de recursos y actividades para niños de todas las edades.',
  },
  '2026-09-17': {
    title: 'Inauguración del Mes de la Herencia Latina',
    caption:
      'Ritual Azteca Inc acompañó a los oradores invitados para celebrar con estudiantes y profesores en la inauguración del Mes de la Herencia Latina, organizada por el Student Equity Center y el programa Latino Center Adelante de Santa Monica College. Compartimos cantos y danzas tradicionales e invitamos a los estudiantes presentes a una danza comunitaria donde aprendieron la danza dedicada a Tonatiuh, nuestro padre sol.',
  },
  '2026-10-17': {
    title: 'Festival de Día de los Muertos',
    caption:
      'Ritual Azteca Inc realizó la ceremonia de bendición de apertura del festival gratuito de Día de los Muertos organizado por El Sereno Community Arts, junto a escuelas, negocios y organizaciones locales cuyos puestos de recursos dieron al evento un auténtico ambiente de tianguis.',
  },
  '2026-11-01': {
    title: 'Día de los Muertos',
    caption:
      'Ritual Azteca Inc se unió a artistas y familias locales en la celebración de Día de los Muertos organizada por Frogtown Arts, compartiendo danza azteca tradicional junto a un altar comunitario donde se invitó a los miembros de la comunidad a colocar fotografías de sus seres queridos fallecidos.',
  },
  '2026-10-03': {
    title: 'Fiesta de Otoño',
    caption:
      'Ritual Azteca Inc se presentó en la Fiesta de Otoño (Fall Fiesta) organizada por la Ciudad de Rosemead, ofreciendo una breve ceremonia de bendición de apertura y compartiendo la cultura tradicional en apoyo a una comunidad vecina.',
  },
}

// Photo descriptions by file name, video labels by video name.
export const mediaText: Record<string, string> = {
  'spanglish-group-2026.webp':
    'El grupo de danza y sus invitados posan de noche en los escalones de madera',
  'spanglish-circle-2026.webp': 'Danzantes con sus trajes bailan en un patio bajo luces colgantes',
  'spanglish-audience-2026.webp': 'Los invitados observan a los danzantes en el patio',
  'spanglish-drum-2026.webp':
    'Un danzante con penacho de plumas anaranjadas toca un tambor de mano',
  'spanglish-trio-2026.webp': 'Tres danzantes con penachos de plumas bailan juntos',
  'spanglish-offering-2026.webp': 'Danzantes elevan el humo del sahumerio y tocan una caracola',
  'spanglish-portrait-2026.webp': 'El grupo reunido para una foto después de danzar',
  'sacred-trio-2025.webp':
    'Dos danzantes con trajes y escudos de plumas junto a una mujer en la galería',
  'sacred-duo-2025.webp':
    'Un danzante con penacho de plumas junto a una mujer con pañuelo amarillo y falda de flores',
  'sacred-conch-2025.webp':
    'Un danzante de rodillas toca una caracola mientras los invitados observan en la galería',
  'sacred-outside-2025.webp': 'Amigos y un niño afuera junto a un mural al anochecer',
  'ojai-stage-2026.webp':
    'Danzantes con penachos de plumas en un escenario iluminado junto a un tamborero de huehuetl',
  'ojai-group-2026.webp': 'Seis danzantes con sus trajes posan con un huehuetl bajo los encinos',
  'ojai-dancer-2026.webp': 'Una danzante arrodillada sobre un tronco levanta una sonaja con plumas',
  'river-center-arch-2026.webp':
    'El grupo de danza frente al arco iluminado del Los Angeles River Center and Gardens',
  'river-center-courtyard-2026.webp': 'Danzantes con sus trajes posando en el patio de noche',
  'smc-muertos-community-2026.webp':
    'Danzantes y miembros de la comunidad con las caras pintadas reunidos alrededor del altar',
  'smc-muertos-remarks-2026.webp':
    'Danzantes con sus trajes detrás de los oradores en el podio de Santa Monica College',
  'smc-muertos-group-2026.webp':
    'El grupo de danza alrededor del altar de fotografías y cempasúchil en la plaza principal',
  'boyle-heights-street-2026.webp':
    'Danzantes con sus trajes bailando por una calle durante el festival juvenil',
  'boyle-heights-dancers-2026.webp':
    'Danzantes con trajes de plumas junto a un huehuetl en una calle cerrada',
  'boyle-heights-group-2026.webp': 'El grupo de danza reunido con sus tambores bajo los árboles',
  'smc-kickoff-2026.webp':
    'Una oradora en el podio de Santa Monica College con danzantes detrás de ella',
  'smc-community-dance-2026': 'Video: estudiantes y danzantes en la danza comunitaria',
  'smc-kickoff-remarks-2026': 'Video: el grupo de pie con los oradores invitados en el podio',
  'el-sereno-blessing-2026.webp':
    'Un danzante con traje de plumas levanta un sahumador durante una bendición',
  'el-sereno-group-2026.webp':
    'Danzantes y miembros de la comunidad posando juntos en el lugar del festival',
  'frogtown-altar-2026.webp':
    'Un danzante con penacho de plumas frente al altar comunitario iluminado con velas',
  'frogtown-dance-2026.webp': 'Un danzante baila junto al altar de cempasúchil y velas',
  'frogtown-group-2026.webp': 'El grupo de danza posa de noche bajo luces y papel picado',
  'rosemead-group-2026.webp':
    'Cinco danzantes con trajes de plumas posan en el césped junto a un remolque de la Ciudad de Rosemead',
  'rosemead-dancers-2026.webp':
    'Danzantes preparándose fuera de su carpa, vistos desde un ángulo bajo',
}

export const videoDescriptions: Record<string, string> = {
  'smc-community-dance-2026':
    'Bajo tiras de papel picado de colores, en el césped soleado del campus, estudiantes y danzantes con penachos de plumas forman un gran círculo y bailan mientras otras personas observan y toman fotos.',
  'smc-kickoff-remarks-2026':
    'Danzantes con sus trajes, de pie en fila frente a un telón azul, mientras los oradores hablan en un podio de madera bajo altas palmeras.',
}

export const spanishGatherings: Gathering[] = gatherings.map((gathering) => ({
  ...gathering,
  ...gatheringText[gathering.date ?? ''],
  photos: gathering.photos?.map((photo) => ({
    ...photo,
    alt: mediaText[photo.file] ?? photo.alt,
    credit: photo.credit?.replace('Photo:', 'Foto:'),
  })),
  videos: gathering.videos?.map((video) => ({
    ...video,
    label: mediaText[video.name] ?? video.label,
    description: videoDescriptions[video.name] ?? video.description,
  })),
}))
