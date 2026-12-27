import React from 'react'
import type { Metadata } from 'next'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import Story from '@/components/about/Story'
import Mission from '@/components/home-page/Mission'
import Team from '@/components/home-page/TheFreeForCharityTeam'
import { pageMetadata } from '@/lib/page-metadata'
import { siteConfig } from '@/lib/site.config'

const PAGE_NAME = 'Sobre nosotros'
const CANONICAL_PATH = '/es/about'

export const metadata: Metadata = pageMetadata({
  title: PAGE_NAME,
  description: `Misión y liderazgo de ${siteConfig.name}`,
  canonical: CANONICAL_PATH,
})

export default function SpanishAbout() {
  return (
    <div lang="es" className="subpage-about pt-[80px]">
      <BreadcrumbSchema name={PAGE_NAME} path={CANONICAL_PATH} />
      <h1 className="sr-only">{PAGE_NAME}</h1>
      <Mission lang="es" />
      <Story lang="es" />
      <Team lang="es" />
    </div>
  )
}
