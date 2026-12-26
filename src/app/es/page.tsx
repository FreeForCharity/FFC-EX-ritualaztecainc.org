import React from 'react'
import type { Metadata } from 'next'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import Hero from '@/components/home-page/Hero'
import PublicCalendar from '@/components/home-page/Public-Calendar'
import QuickLinks from '@/components/home-page/Quick-Links'
import VolunteerWithUs from '@/components/home-page/Volunteer-with-Us'
import Support from '@/components/home-page/SupportFreeForCharity'
import { pageMetadata } from '@/lib/page-metadata'
import { siteConfig } from '@/lib/site.config'

const PAGE_NAME = 'Español'
const CANONICAL_PATH = '/es'

export const metadata: Metadata = pageMetadata({
  title: PAGE_NAME,
  description: `Cultura, danza y música aztecas en Los Ángeles con ${siteConfig.name}`,
  canonical: CANONICAL_PATH,
})

export default function SpanishHome() {
  return (
    <div lang="es">
      <BreadcrumbSchema name={PAGE_NAME} path={CANONICAL_PATH} />
      <Hero lang="es" />
      <PublicCalendar lang="es" />
      <QuickLinks lang="es" />
      <VolunteerWithUs lang="es" />
      <Support lang="es" />
    </div>
  )
}
