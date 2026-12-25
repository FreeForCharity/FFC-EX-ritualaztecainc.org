import React from 'react'
import type { Metadata } from 'next'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import CommunityImpact from '@/components/home-page/Community-Impact'
import { pageMetadata } from '@/lib/page-metadata'
import { siteConfig } from '@/lib/site.config'

const PAGE_NAME = 'Community Impact'
const CANONICAL_PATH = '/community-impact'

export const metadata: Metadata = pageMetadata({
  title: PAGE_NAME,
  description: `Past gatherings of ${siteConfig.name}`,
  canonical: CANONICAL_PATH,
})

export default function CommunityImpactPage() {
  return (
    <div className="subpage-community-impact pt-[80px]">
      <BreadcrumbSchema name={PAGE_NAME} path={CANONICAL_PATH} />
      <h1 className="sr-only">{PAGE_NAME}</h1>
      <CommunityImpact />
    </div>
  )
}
