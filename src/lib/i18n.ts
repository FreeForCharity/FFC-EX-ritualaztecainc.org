export type Lang = 'en' | 'es'

/** The Spanish pages live under /es and mirror the English ones. */
export function localHref(href: string, lang: Lang = 'en'): string {
  if (lang !== 'es' || !href.startsWith('/')) return href
  return href === '/' || href.startsWith('/#') ? `/es${href.slice(1)}` : `/es${href}`
}
