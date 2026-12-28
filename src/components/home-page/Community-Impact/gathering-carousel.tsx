'use client'

import React, { useRef } from 'react'
import type { Lang } from '@/lib/i18n'

/**
 * A swipeable row of event cards: one at a time on phones, three on desktop.
 * The buttons move one card and wrap around at either end.
 */
const GatheringCarousel = ({ children, lang }: { children: React.ReactNode; lang?: Lang }) => {
  const es = lang === 'es'
  const trackRef = useRef<HTMLDivElement>(null)

  const step = (by: 1 | -1) => {
    const track = trackRef.current
    const cards = track?.querySelector('ul')?.children
    if (!track || !cards?.length) return
    const card = cards[0] as HTMLElement
    const next = cards[1] as HTMLElement | undefined
    const distance = next ? next.offsetLeft - card.offsetLeft : card.offsetWidth
    const end = track.scrollWidth - track.clientWidth
    let left = track.scrollLeft + by * distance
    if (by === 1 && track.scrollLeft >= end - 1) left = 0
    if (by === -1 && track.scrollLeft <= 1) left = end
    track.scrollTo({ left })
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
        className="snap-x snap-mandatory overflow-x-auto pb-2 motion-safe:scroll-smooth"
      >
        <ul className="relative flex gap-8">{children}</ul>
      </div>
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
