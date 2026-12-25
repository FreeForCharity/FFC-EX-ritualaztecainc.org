import React from 'react'
import Link from 'next/link'
import { configuredPrograms } from '@/data/programs'
import { calendarEmbedUrl } from '@/data/calendar'
import { isSupportingOrgSite } from '@/lib/site.config'
import { anyProgramsSectionVisible } from '@/lib/section-visibility'
import { sectionHref } from '@/lib/section-links'

const BUTTON =
  'rounded-full bg-[#1D6358] px-6 py-4 text-center text-[1.125rem] font-[600] text-white lato-font hover:opacity-90'

/** Home-page shortcuts to joining, booking and the other pages. */
const QuickLinks = () => {
  if (isSupportingOrgSite()) return null
  const booking = configuredPrograms.find((program) => program.link)?.link

  return (
    <nav aria-label="Get involved" className="w-[90%] mx-auto mb-[60px] max-w-[900px]">
      <ul className="grid gap-4 sm:grid-cols-2">
        {anyProgramsSectionVisible() && (
          <li className="grid">
            <Link href={sectionHref('programs')} className={BUTTON}>
              Join a Class
            </Link>
          </li>
        )}
        {booking && (
          <li className="grid">
            <a href={booking.href} target="_blank" rel="noopener noreferrer" className={BUTTON}>
              {booking.label}
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </li>
        )}
        {calendarEmbedUrl && (
          <li className="grid">
            <Link href={sectionHref('calendar')} className={BUTTON}>
              View the Calendar
            </Link>
          </li>
        )}
        <li className="grid">
          <Link href={sectionHref('impact')} className={BUTTON}>
            Community Impact
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default QuickLinks
