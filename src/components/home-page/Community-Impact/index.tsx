import React from 'react'
import { isSupportingOrgSite } from '@/lib/site.config'
import { communityHosts, gatherings, impactMetrics } from '@/data/community-impact'
import { metricText, spanishGatherings } from '@/data/spanish'
import type { Lang } from '@/lib/i18n'
import GatheringMedia from './gathering-media'
import GatheringCarousel from './gathering-carousel'

// UTC on both sides, so the day never shifts with the builder's time zone.
const formatDate = (iso: string, lang?: Lang) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString(lang === 'es' ? 'es-US' : 'en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })

const CommunityImpact = ({ lang }: { lang?: Lang }) => {
  const es = lang === 'es'
  if (isSupportingOrgSite()) return null

  return (
    <section id="impact" aria-labelledby="community-impact-heading" className="py-[52px]">
      <div className="w-[90%] mx-auto max-w-[1280px]">
        <h2
          id="community-impact-heading"
          className="font-[400] text-[2.5rem] lg:text-[3rem] leading-[120%] text-center mb-[8px]"
        >
          Altepetl &amp; Centlaliliztli
        </h2>
        <p className="mb-[40px] text-center text-[18px] text-gray-600 lato-font">
          {es ? 'Impacto comunitario y encuentros pasados' : 'Community Impact & Past Gatherings'}
        </p>

        {/* One block per number; the host names sit under their own count. */}
        <ul className="grid grid-cols-3 gap-y-8 text-center">
          {impactMetrics.map((metric) => {
            const { value, label } = es ? { ...metric, ...metricText[metric.label] } : metric
            return (
              <li
                key={metric.label}
                className={`border-b border-[#1D6358]/30 px-1 pb-8 md:px-2 ${
                  metric.label === 'Past Community Hosts' ? 'col-span-3' : ''
                }`}
              >
                <p
                  className={`${
                    metric.label === 'Past Community Hosts' ? 'text-[1.5rem]' : 'text-[1.125rem]'
                  } md:text-[2.5rem] font-[700] text-primary cinzel-font`}
                >
                  {value}
                </p>
                <p className="text-[0.875rem] md:text-[1.125rem] leading-[140%] lato-font">
                  {label}
                </p>
                {metric.label === 'Past Community Hosts' && (
                  <p className="mt-4 text-[1.125rem] leading-[150%] lato-font">
                    {communityHosts.join(' · ')}
                  </p>
                )}
              </li>
            )
          })}
        </ul>

        <GatheringCarousel lang={lang}>
          {(es ? spanishGatherings : gatherings).map((gathering) => (
            <li
              key={gathering.title}
              className="w-full shrink-0 snap-start overflow-hidden rounded-lg md:w-[calc((100%-4rem)/3)] border border-[#1D6358]/30 bg-white shadow-sm"
            >
              <GatheringMedia
                lang={lang}
                gathering={gathering}
                date={gathering.date && formatDate(gathering.date, lang)}
              />
              <div className="p-8">
                <h3 className="mb-2 text-[1.5rem] leading-[120%] cinzel-font">{gathering.title}</h3>
                <p className="mb-4 font-[600] text-primary lato-font">
                  {gathering.location}
                  {gathering.date && (
                    <>
                      {' · '}
                      <time dateTime={gathering.date}>{formatDate(gathering.date, lang)}</time>
                    </>
                  )}
                </p>
                <p className="text-[1.125rem] leading-[150%] lato-font">{gathering.caption}</p>
              </div>
            </li>
          ))}
        </GatheringCarousel>
      </div>
      <div className="w-[95%] mt-[80px] mx-auto border border-[#1D6358]"></div>
    </section>
  )
}

export default CommunityImpact
