import React from 'react'
import type { Lang } from '@/lib/i18n'

const STORY: Record<Lang, string[]> = {
  en: [
    'Ritual Azteca Inc is a Los Angeles-based 501(c)(3) nonprofit dedicated to keeping indigenous Mesoamerican traditions alive through ceremonial practice, traditional music, and community education.',
    'Our circle is grounded in protocol, rhythms, and ceremonial forms passed down by elders across central and western Mexico—including Mexico City, Querétaro, and Guadalajara. Seeking to learn these traditions firsthand, our founder moved to Mexico City to study directly under elders there before bringing those teachings home to Southern California. Today, we maintain strong ties with the Mesas Generales (traditional ceremonial councils and lineages) in Mexico City, Querétaro, and Guadalajara, and walk with the respaldo (blessing and backing) of two Mexico City-based mesas: La Mesa General del Príncipe Señor San Miguel de la familia Pineda and La Mesa General de la Virgen de la Soledad del General Felipe Aranda. Rather than treating danza solely as a stage performance, we practice it as a living tradition that fosters discipline, wellness, cultural identity, and intergenerational connection.',
    'Led entirely by dedicated volunteers, board members, and practitioners, Ritual Azteca Inc keeps our doors open to families, youth, and beginners of all backgrounds. Whether gathered for weekly practices at The Los Angeles River Center & Gardens or sharing an opening blessing at a neighborhood festival, we work to ensure these ancestral arts remain accessible, respected, and rooted in community service.',
  ],
  es: [
    'Ritual Azteca Inc es una organización sin fines de lucro 501(c)(3) con sede en Los Ángeles, dedicada a mantener vivas las tradiciones indígenas mesoamericanas por medio de la práctica ceremonial, la música tradicional y la educación comunitaria.',
    'Nuestro círculo se sostiene en el protocolo, los ritmos y las formas ceremoniales transmitidas por los abuelos y abuelas del centro y occidente de México, incluyendo la Ciudad de México, Querétaro y Guadalajara. Buscando aprender estas tradiciones de primera mano, nuestro fundador se mudó a la Ciudad de México para estudiar directamente con los mayores antes de traer esas enseñanzas de regreso al sur de California. Hoy mantenemos fuertes lazos con las Mesas Generales (consejos y linajes ceremoniales tradicionales) de la Ciudad de México, Querétaro y Guadalajara, y caminamos con el respaldo de dos mesas de la Ciudad de México: La Mesa General del Príncipe Señor San Miguel de la familia Pineda y La Mesa General de la Virgen de la Soledad del General Felipe Aranda. En lugar de tratar la danza únicamente como un espectáculo de escenario, la practicamos como una tradición viva que fomenta la disciplina, el bienestar, la identidad cultural y la conexión entre generaciones.',
    'Dirigida en su totalidad por voluntarios, miembros de la junta directiva y practicantes comprometidos, Ritual Azteca Inc mantiene sus puertas abiertas a familias, jóvenes y principiantes de todos los orígenes. Ya sea reunidos en las prácticas semanales en The Los Angeles River Center & Gardens o compartiendo una bendición de apertura en un festival del vecindario, trabajamos para que estas artes ancestrales sigan siendo accesibles, respetadas y arraigadas en el servicio a la comunidad.',
  ],
}

const Story = ({ lang = 'en' }: { lang?: Lang }) => (
  <section id="story" aria-labelledby="story-heading" className="py-[52px]">
    <div className="w-[90%] mx-auto max-w-[1280px] mb-[60px]">
      <h2
        id="story-heading"
        className="mb-[8px] text-center text-[40px] lg:text-[48px] font-[400] leading-[100%] faustina-font"
      >
        Totlahtol
      </h2>
      <p className="mb-[50px] text-center text-[18px] text-gray-600 lato-font">
        {lang === 'es' ? 'Nuestra historia' : 'Our Story'}
      </p>
      {STORY[lang].map((paragraph) => (
        <p key={paragraph} className="mb-[20px] text-[19px] leading-[160%] lato-font">
          {paragraph}
        </p>
      ))}
    </div>
    <div className="w-[95%] mx-auto border border-[#1D6358]"></div>
  </section>
)

export default Story
