'use client'

import React, { useEffect, useRef, useState } from 'react'
import type { Lang } from '@/lib/i18n'

/**
 * A swipeable row of event cards: one at a time on phones, three on desktop.
 * The buttons move one card and wrap around at either end.
 */
const GatheringCarousel = ({ children, lang }: { children: React.ReactNode; lang?: Lang }) => {
  const es = lang === 'es'
  const trackRef = useRef<HTMLDivElement>(null)

  // Where the last press is heading, so a quick second press counts from there
  // and not from wherever the smooth scroll has got to.
  const target = useRef<number | null>(null)
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [status, setStatus] = useState('')
  useEffect(() => () => clearTimeout(settle.current), [])

  const forget = () => {
    target.current = null
  }

  const step = (by: 1 | -1) => {
    const track = trackRef.current
    const cards = track?.querySelector('ul')?.children
    if (!track || !cards?.length) return
    const card = cards[0] as HTMLElement
    const next = cards[1] as HTMLElement | undefined
    const distance = next ? next.offsetLeft - card.offsetLeft : card.offsetWidth
    const end = track.scrollWidth - track.clientWidth
    // The last position that still fills the row.
    const last = distance ? Math.round(end / distance) : 0
    let index = (target.current ?? Math.round(track.scrollLeft / (distance || 1))) + by
    if (index > last) index = 0
    if (index < 0) index = last
    target.current = index
    track.scrollTo({ left: index === last ? end : index * distance })
    const title = cards[index]?.querySelector('h3')?.textContent
    setStatus(`${title} (${index + 1} ${es ? 'de' : 'of'} ${cards.length})`)
  }

  const button =
    'rounded-full border-2 border-[#1D6358] px-5 py-2 font-[600] text-primary hover:bg-[#1D6358]/10 lato-font'

  return (
    <div className="mt-[40px]">
      <div
        ref={trackRef}
        role="region"
        aria-label={es ? 'Encuentros pasados' : 'Past gatherings'}
        tabIndex={0}
        onScroll={() => {
          clearTimeout(settle.current)
          settle.current = setTimeout(forget, 150)
        }}
        // A swipe or wheel takes over from the buttons.
        onPointerDown={forget}
        onWheel={forget}
        className="snap-x snap-mandatory overflow-x-auto pb-2 motion-safe:scroll-smooth"
      >
        <ul className="relative flex gap-8">{children}</ul>
      </div>
      <p aria-live="polite" className="sr-only">
        {status}
      </p>
      <div className="mt-4 flex justify-center gap-4">
        <button type="button" onClick={() => step(-1)} className={button}>
          <span aria-hidden="true">‹ </span>
          {es ? 'Evento anterior' : 'Previous event'}
        </button>
        <button type="button" onClick={() => step(1)} className={button}>
          {es ? 'Evento siguiente' : 'Next event'}
          <span aria-hidden="true"> ›</span>
        </button>
      </div>
    </div>
  )
}

export default GatheringCarousel
