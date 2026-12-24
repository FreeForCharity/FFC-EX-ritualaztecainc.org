import React from 'react'
import Image from 'next/image'
import { assetPath } from '@/lib/assetPath'
import { isSupportingOrgSite } from '@/lib/site.config'
import { communityHosts, gatherings, impactMetrics } from '@/data/community-impact'

// UTC on both sides, so the day never shifts with the builder's time zone.
const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })

const CommunityImpact = () => {
  if (isSupportingOrgSite()) return null

  return (
    <section id="impact" aria-labelledby="community-impact-heading" className="py-[52px]">
      <div className="w-[90%] mx-auto max-w-[1280px]">
        <h2
          id="community-impact-heading"
          className="font-[400] text-[2.5rem] lg:text-[3rem] leading-[120%] text-center mb-[40px]"
        >
          Community Impact &amp; Past Gatherings
        </h2>

        <ul className="grid grid-cols-2 gap-4 text-center">
          {impactMetrics.map((metric) => (
            <li key={metric.label}>
              <p className="text-[1.5rem] md:text-[2.5rem] font-[700] text-primary cinzel-font">
                {metric.value}
              </p>
              <p className="text-[0.875rem] md:text-[1.125rem] leading-[140%] lato-font">
                {metric.label}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-[40px] border-y border-[#1D6358]/30 py-4 text-center text-[1.125rem] leading-[150%] lato-font">
          {communityHosts.join(' · ')}
        </p>

        <ul className="mt-[40px] grid items-start gap-8 md:grid-cols-3">
          {gatherings.map((gathering) => (
            <li
              key={gathering.title}
              className="overflow-hidden rounded-lg border border-[#1D6358]/30 bg-white shadow-sm"
            >
              {gathering.photos?.map((photo) => (
                <figure key={photo.file}>
                  <Image
                    src={assetPath(`/Images/gatherings/${photo.file}`)}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    className="w-full h-auto"
                  />
                  {photo.credit && (
                    <figcaption className="px-4 py-1 text-right text-[0.875rem] text-gray-600 lato-font">
                      {photo.credit}
                    </figcaption>
                  )}
                </figure>
              ))}
              {gathering.videos?.map((video) => (
                <video
                  key={video.name}
                  controls
                  playsInline
                  preload="none"
                  width={540}
                  height={960}
                  poster={assetPath(`/Images/gatherings/${video.name}.webp`)}
                  aria-label={video.label}
                  className="w-full h-auto bg-black"
                >
                  <source
                    src={assetPath(`/Images/gatherings/${video.name}.mp4`)}
                    type="video/mp4"
                  />
                </video>
              ))}
              <div className="p-8">
                <h3 className="mb-2 text-[1.5rem] leading-[120%] cinzel-font">{gathering.title}</h3>
                <p className="mb-4 font-[600] text-primary lato-font">
                  {gathering.location}
                  {gathering.date && (
                    <>
                      {' · '}
                      <time dateTime={gathering.date}>{formatDate(gathering.date)}</time>
                    </>
                  )}
                </p>
                <p className="text-[1.125rem] leading-[150%] lato-font">{gathering.caption}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="w-[95%] mt-[80px] mx-auto border border-[#1D6358]"></div>
    </section>
  )
}

export default CommunityImpact
