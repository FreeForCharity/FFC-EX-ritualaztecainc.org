import type { Lang } from '@/lib/i18n'
import { localHref } from '@/lib/i18n'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { sectionHref } from '@/lib/section-links'
import { assetPath } from '@/lib/assetPath'
import { cardDescription, isSupportingOrgSite, siteConfig } from '@/lib/site.config'
import { anyProgramsSectionVisible } from '@/lib/section-visibility'

const BUTTON =
  'flex h-[54px] items-center justify-center rounded-[27px] bg-[#FFFFFF] px-[8px] text-[#113563] text-[20px] font-[400] leading-[100%] whitespace-nowrap lato-font'

const CharityHeroBackground = ({ lang }: { lang?: Lang }) => {
  const es = lang === 'es'
  // The strapline is the supporting organization's own positioning; any other
  // site leads with its own description instead.
  const strapline = isSupportingOrgSite()
    ? 'Connecting Students, Professionals, & Businesses with Charities in Need'
    : es
      ? `El propósito de ${siteConfig.name} es preservar, enseñar y practicar la cultura indígena mesoamericana a través de la tradición azteca incluyendo la danza, la música y el arte.`
      : cardDescription()
  return (
    <div id="hero" className="relative w-full pb-[100px] overflow-hidden">
      {/* 1. Base Blue Layer */}
      <div className="absolute inset-0 bg-[#1D6358]" />
      {/* 2. ULTRA-THIN White Diagonal Strip - HALF HEIGHT */}
      <div
        className="absolute inset-0 bg-white"
        style={{
          clipPath: 'polygon(0% 108%, 100% 32%, 100% 35%, 0% 111%)',
        }}
      />

      {/* 3. Orange Bottom-Right Section - Starts exactly where white ends */}
      <div
        className="absolute inset-0 bg-[#134039]"
        style={{
          clipPath: 'polygon(0% 111%, 100% 35%, 100% 100%, 0% 100%)',
        }}
      />

      <div className="hero-container flex flex-col lg:flex-row gap-[40px] lg:gap-[0px] items-center justify-between relative z-10 text-white pt-[130px] w-[90%] mx-auto max-w-[1280px] lg:px-[20px]">
        <div className="w-full lg:w-[565px]">
          <h1 className="text-[length:min(8.5vw,50px)] lg:text-[54px] font-[500] text-[#FFFFFF] leading-[120%] mb-[20px] faustina-font">
            {es ? 'Bienvenidos a' : 'Welcome to'} <br />{' '}
            <span className="whitespace-nowrap">{siteConfig.name}</span>
          </h1>
          <p className="text-[24px] font-[400] leading-[120%] text-[#FFFFFF] mb-[20px] lato-font">
            {strapline}
          </p>
          {/* Four equal buttons, two to a row. */}
          <div className="grid w-full max-w-[351px] grid-cols-2 gap-[9px]">
            <a href="#volunteer" className={BUTTON}>
              {es ? 'Voluntariado' : 'Volunteer'}
            </a>
            <Link href={localHref(sectionHref('mission'), lang)} className={BUTTON}>
              {es ? 'Misión' : 'Mission'}
            </Link>
            <a href="#donate" className={BUTTON}>
              {es ? 'Donar' : 'Donate'}
            </a>
            {anyProgramsSectionVisible() && (
              <Link href={localHref(sectionHref('programs'), lang)} className={BUTTON}>
                {es ? 'Programas' : 'Our Programs'}
              </Link>
            )}
          </div>
        </div>

        {/* Fixed right side image section */}
        <div className="relative w-full max-w-[445px] shrink-0 aspect-square bg-white rounded-full">
          {/* Inset with absolute positioning, so nothing inside can stretch the circle. */}
          <div className="absolute inset-12">
            <Image
              src={assetPath('/Images/figma-hero-img.webp')}
              alt={es ? `Logotipo de ${siteConfig.name}` : `${siteConfig.name} logo`}
              fill
              className="object-contain"
              priority
              sizes="(max-width: 1024px) 100vw, 445px"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default CharityHeroBackground
