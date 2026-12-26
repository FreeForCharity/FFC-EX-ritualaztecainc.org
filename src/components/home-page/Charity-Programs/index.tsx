import type { Lang } from '@/lib/i18n'
import { spanishPrograms } from '@/data/spanish'
import React from 'react'
import { configuredPrograms } from '@/data/programs'
import { charityProgramsSectionVisible } from '@/lib/section-visibility'

// The charity's own programs (src/data/programs.ts). Hidden when the list is
// empty, so a site never shows an empty heading, and on the supporting
// organization's own site, which has its own #programs block.
const CharityPrograms = ({ lang }: { lang?: Lang }) => {
  const es = lang === 'es'
  if (!charityProgramsSectionVisible()) return null
  return (
    <section id="programs" aria-labelledby="charity-programs-heading" className="py-[52px]">
      <div className="w-[90%] mx-auto max-w-[1280px]">
        <h2
          id="charity-programs-heading"
          className="font-[400] text-[2.5rem] lg:text-[3rem] leading-[100%] tracking-[0] text-center mb-[8px] faustina-font"
        >
          Totlatecpan
        </h2>
        <p className="mb-[50px] text-center text-[18px] text-gray-600 lato-font">
          {es ? 'Nuestros programas' : 'Our Programs'}
        </p>
        <ul className="grid gap-8 md:grid-cols-3">
          {(es ? spanishPrograms : configuredPrograms).map((program) => (
            <li
              key={program.title}
              className={`rounded-lg border border-[#1D6358]/30 bg-white p-8 shadow-sm ${
                program.schedule ? 'md:col-span-3' : ''
              }`}
            >
              <h3 className="mb-1 text-[1.625rem] font-[600] leading-[120%] cinzel-font">
                {program.title}
              </h3>
              {program.translation && (
                <p className="text-[1rem] text-gray-600 lato-font">{program.translation}</p>
              )}
              <div className="mb-4" />
              <p className="text-[1.125rem] leading-[150%] lato-font">{program.description}</p>
              {program.link && (
                <a
                  href={program.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-block rounded-full bg-[#1D6358] px-6 py-3 text-center text-[1.125rem] font-[600] text-white lato-font hover:opacity-90"
                >
                  {program.link.label}
                  <span className="sr-only">
                    {' '}
                    {es ? '(se abre en una pestaña nueva)' : '(opens in new tab)'}
                  </span>
                </a>
              )}
              {es && program.link && (
                <p className="mt-3 text-[1rem] text-gray-700 lato-font">
                  El formulario está en inglés.
                </p>
              )}
              {program.location && (
                <address className="mt-6 not-italic text-[1.125rem] leading-[150%] lato-font">
                  <strong>{program.location.name}</strong>
                  <br />
                  {program.location.address}
                </address>
              )}
              {program.schedule && (
                <dl className="mt-6 grid gap-6 md:grid-cols-2 text-[1.125rem] leading-[150%] lato-font">
                  {program.schedule.map((session) => (
                    <div key={session.day}>
                      <dt className="font-[600]">
                        {session.day}, {session.time}
                      </dt>
                      <dd className="mt-2">{session.about}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {program.note && (
                <p className="mt-6 text-[1.125rem] leading-[150%] lato-font">{program.note}</p>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div className="w-[95%] mt-[80px] mx-auto border border-[#1D6358]"></div>
    </section>
  )
}

export default CharityPrograms
