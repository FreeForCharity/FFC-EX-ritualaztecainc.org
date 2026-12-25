import { programsSectionVisible } from '@/lib/section-visibility'

/**
 * Where each section lives now that the site has several pages. Every menu,
 * footer and button link to a section comes from here.
 */
export function sectionHref(id: string): string {
  if (id === 'mission' || id === 'team') return `/about#${id}`
  // The supporting organization's own programs block stays on its home page.
  if (id === 'programs' && programsSectionVisible()) return '/#programs'
  if (id === 'programs' || id === 'calendar') return `/programs#${id}`
  if (id === 'impact') return '/community-impact#impact'
  return `/#${id}`
}
