import type { Lang } from '@/lib/i18n'
import React from 'react'
import { calendarEmbedUrl } from '@/data/calendar'
import { isSupportingOrgSite, siteConfig } from '@/lib/site.config'

const PublicCalendar = ({ lang }: { lang?: Lang }) => {
  const es = lang === 'es'
  if (!calendarEmbedUrl || isSupportingOrgSite()) return null

  return (
    <div id="calendar" className="py-[50px]">
      <div className="w-[90%] mx-auto max-w-[1000px]">
        <h2 className="mb-[8px] text-[30px] md:text-[48px] font-[400] leading-[120%] text-center faustina-font">
          Xiuhpohualli
        </h2>
        <p className="mb-[20px] text-center text-[18px] text-gray-600 lato-font">
          {es ? 'Nuestro calendario público' : 'Our Public Calendar'}
        </p>
        <p className="mb-[30px] text-[20px] leading-[150%] text-center lato-font">
          {es ? (
            <>
              Acompáñenos en nuestras prácticas semanales, presentaciones públicas y ceremonias
              organizadas por grupos de nuestra conformidad que están abiertas al público.
              <br />
              Haga clic en cualquier evento para ver todos los detalles.
              <br />
              Antes de asistir a su primera práctica o ceremonia, comuníquese con nosotros por medio
              de nuestros{' '}
              <a href="#contact" className="underline">
                contactos
              </a>{' '}
              o redes sociales para compartirle nuestra etiqueta y protocolo.
            </>
          ) : (
            <>
              Join us for our weekly practices, public presentations, and ceremonies hosted by
              groups within our conformidad that are open to the public.
              <br />
              Click any event below for full details.
              <br />
              Please reach out through our {/* The contact details are in the footer. */}
              <a href="#contact" className="underline">
                contacts
              </a>{' '}
              or social media before attending your first practice or ceremony so we can share our
              etiquette and protocol with you.
            </>
          )}
        </p>
        <iframe
          src={es ? `${calendarEmbedUrl}&hl=es` : calendarEmbedUrl}
          title={
            es ? `Calendario público de ${siteConfig.name}` : `${siteConfig.name} public calendar`
          }
          loading="lazy"
          className="w-full h-[600px] border-0"
        />
      </div>
    </div>
  )
}

export default PublicCalendar
