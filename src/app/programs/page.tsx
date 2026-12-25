import React from 'react'
import type { Metadata } from 'next'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import CharityPrograms from '@/components/home-page/Charity-Programs'
import PublicCalendar from '@/components/home-page/Public-Calendar'
import { pageMetadata } from '@/lib/page-metadata'
import { siteConfig } from '@/lib/site.config'

const PAGE_NAME = 'Programs & Schedule'
const CANONICAL_PATH = '/programs'

export const metadata: Metadata = pageMetadata({
  title: PAGE_NAME,
  description: `Classes, presentations and calendar of ${siteConfig.name}`,
  canonical: CANONICAL_PATH,
})

export default function Programs() {
  return (
    <div className="subpage-programs pt-[80px]">
      <BreadcrumbSchema name={PAGE_NAME} path={CANONICAL_PATH} />
      <h1 className="sr-only">{PAGE_NAME}</h1>
      <CharityPrograms />
      <PublicCalendar />
    </div>
  )
}
