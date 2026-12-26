import React from 'react'
import type { Metadata } from 'next'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import { calendarEmbedUrl } from '@/data/calendar'
import { programs } from '@/data/programs'
import { pageMetadata } from '@/lib/page-metadata'
import { donateHref, publishedPhone, siteConfig, volunteerHref } from '@/lib/site.config'

// The essentials in Spanish. Wording changes to the English classes or
// programs (src/data/programs.ts) need the same change here.
const PAGE_NAME = 'Español'
const CANONICAL_PATH = '/es'

export const metadata: Metadata = pageMetadata({
  title: PAGE_NAME,
  description: `Clases, presentaciones y bendiciones de ${siteConfig.name} en Los Ángeles`,
  canonical: CANONICAL_PATH,
})

const H2 = 'mb-[8px] text-[30px] md:text-[48px] leading-[120%] text-center faustina-font'
const SUBTITLE = 'mb-[24px] text-center text-[18px] text-gray-600 lato-font'
const TEXT = 'mb-[16px] text-[19px] leading-[160%] lato-font'
const SECTION = 'w-[90%] mx-auto max-w-[800px] py-[40px]'
const BUTTON =
  'mx-auto mt-[24px] flex w-full max-w-[400px] items-center justify-center rounded-full bg-[#1D6358] px-[28px] py-[18px] text-center text-[20px] font-[600] text-white lato-font hover:opacity-90'

export default function Spanish() {
  const location = programs[0]?.location
  const requestForm = programs[1]?.link?.href
  const phone = publishedPhone()

  return (
    <div lang="es" className="subpage-es pt-[80px]">
      <BreadcrumbSchema name={PAGE_NAME} path={CANONICAL_PATH} />

      <section id="inicio" className={`${SECTION} text-center`}>
        <h1 className="mb-[16px] text-[34px] md:text-[52px] leading-[120%] faustina-font">
          Bienvenidos a <span className="whitespace-nowrap">{siteConfig.name}</span>
        </h1>
        <p className={TEXT}>
          El propósito de {siteConfig.name} es preservar, enseñar y practicar la cultura indígena
          mesoamericana a través de la tradición azteca incluyendo la danza, la música y el arte.
        </p>
      </section>

      <section id="clases" className={SECTION}>
        <h2 className={H2}>Macehualiztli Nemachtilli</h2>
        <p className={SUBTITLE}>Clases de danza azteca</p>
        <p className={TEXT}>
          Organizamos clases semanales gratuitas donde los miembros de la comunidad se reúnen para
          practicar música, cantos, y danzas. Las clases están abiertas a todas las edades y desde
          cualquier origen. El espacio es seguro, tiene un amplio estacionamiento, baños
          convenientes y está dentro de un hermoso edificio. Enseñamos las formas en que nuestros
          ancestros rezaban para que estas costumbres y tradiciones no se pierdan.
        </p>
        {location && (
          <p className={`${TEXT} text-center`}>
            <strong>{location.name}</strong>
            <br />
            {location.address}
          </p>
        )}
        <h3 className="mb-[8px] text-[22px] font-[700] lato-font">Martes, 7:00 a 9:00 p. m.</h3>
        <p className={TEXT}>
          El martes es una ofrenda u oración llena de energía: abrimos el círculo a nuestra manera
          tradicional, ofrecemos nuestras danzas, cantos, el humo del sahumerio sagrado y la música
          de nuestro venerable Huehuetl, y cerramos el círculo tal como lo abrimos, con la intención
          de gratitud.
        </p>
        <h3 className="mb-[8px] text-[22px] font-[700] lato-font">Jueves, 7:00 a 8:30 p. m.</h3>
        <p className={TEXT}>
          El jueves es una clase paso a paso: durante toda la clase trabajamos un solo canto,
          repitiendo cada movimiento varias veces hasta que los asistentes se familiaricen con el
          paso antes de continuar con el siguiente.
        </p>
        <p className={TEXT}>
          Las dos clases están abiertas al público e invitamos a todos los miembros de la comunidad
          a participar.
        </p>
      </section>

      <section id="presentaciones" className={SECTION}>
        <h2 className={H2}>Teotequitl &amp; Teochihualiztli</h2>
        <p className={SUBTITLE}>Presentaciones culturales y bendiciones de apertura</p>
        <p className={TEXT}>
          Llevamos música mesoamericana auténtica, cantos tradicionales y danza ceremonial azteca a
          parques, escuelas y eventos comunitarios en todo el sur de California. Cada presentación,
          pensada para personas de todas las edades, comparte las historias y el significado de
          nuestras danzas, nuestros trajes y nuestros instrumentos ancestrales. Invitamos al público
          no solo a presenciar estos rituales, sino también a entrar en el círculo y participar en
          los movimientos.
        </p>
        {requestForm && (
          <>
            <a href={requestForm} target="_blank" rel="noopener noreferrer" className={BUTTON}>
              Solicitar una presentación o bendición
            </a>
            <p className="mt-[12px] text-center text-[16px] text-gray-700 lato-font">
              El formulario está en inglés. Si prefiere, comuníquese con nosotros en{' '}
              <a href="#contacto" className="underline">
                Contacto
              </a>
              .
            </p>
          </>
        )}
      </section>

      {calendarEmbedUrl && (
        <section id="calendario" className={SECTION}>
          <h2 className={H2}>Xiuhpohualli</h2>
          <p className={SUBTITLE}>Nuestro calendario público</p>
          <p className={TEXT}>
            Antes de asistir a su primera práctica o ceremonia, comuníquese con nosotros para
            compartirle nuestra etiqueta y protocolo.
          </p>
          <iframe
            src={`${calendarEmbedUrl}&hl=es`}
            title={`Calendario público de ${siteConfig.name}`}
            loading="lazy"
            className="w-full h-[600px] border-0"
          />
        </section>
      )}

      <section id="participe" className={SECTION}>
        <h2 className={H2}>Participe</h2>
        <p className={SUBTITLE}>Voluntariado y donaciones</p>
        <p className={TEXT}>
          Su tiempo y sus habilidades pueden dejar un impacto duradero. Sus donativos nos ayudan a
          mantener nuestras prácticas, presentaciones y talleres abiertos a la comunidad.
        </p>
        <a href={volunteerHref()} target="_blank" rel="noopener noreferrer" className={BUTTON}>
          Ser voluntario
        </a>
        <a href={donateHref()} target="_blank" rel="noopener noreferrer" className={BUTTON}>
          Donar
        </a>
      </section>

      <section id="contacto" className={`${SECTION} text-center`}>
        <h2 className={H2}>Contacto</h2>
        <p className={TEXT}>
          <a href={`mailto:${siteConfig.contactEmail}`} className="underline break-all">
            {siteConfig.contactEmail}
          </a>
          {phone && (
            <>
              <br />
              <a href={`tel:${phone.tel}`} className="underline">
                {phone.display}
              </a>
            </>
          )}
        </p>
      </section>
    </div>
  )
}
