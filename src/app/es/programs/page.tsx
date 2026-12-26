import React from 'react'
import type { Metadata } from 'next'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import CharityPrograms from '@/components/home-page/Charity-Programs'
import { pageMetadata } from '@/lib/page-metadata'
import { siteConfig } from '@/lib/site.config'

const PAGE_NAME = 'Programas'
const CANONICAL_PATH = '/es/programs'

export const metadata: Metadata = pageMetadata({
  title: PAGE_NAME,
  description: `Clases y presentaciones de ${siteConfig.name}`,
  canonical: CANONICAL_PATH,
})

export default function SpanishPrograms() {
  return (
    <div lang="es" className="subpage-programs pt-[80px]">
      <BreadcrumbSchema name={PAGE_NAME} path={CANONICAL_PATH} />
      <h1 className="sr-only">{PAGE_NAME}</h1>
      <CharityPrograms lang="es" />
    </div>
  )
}
