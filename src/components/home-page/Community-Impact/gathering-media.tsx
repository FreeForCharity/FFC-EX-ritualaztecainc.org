'use client'

import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { assetPath } from '@/lib/assetPath'
import type { Gathering } from '@/data/community-impact'

type Props = { gathering: Gathering; date?: string }

const count = (n: number, noun: string) => `${n} ${noun}${n === 1 ? '' : 's'}`

/** One same-size cover per card; events with more media open a gallery. */
const GatheringMedia = ({ gathering, date }: Props) => {
  const photos = gathering.photos ?? []
  const videos = gathering.videos ?? []
  const items = [
    ...photos.map((photo) => ({ photo, video: undefined })),
    ...videos.map((video) => ({ photo: undefined, video })),
  ]
  const [index, setIndex] = useState<number | null>(null)
  const open = index !== null
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      const onVideo = (event.target as HTMLElement).tagName === 'VIDEO'
      const step = (by: number) =>
        setIndex((i) => (i === null ? i : (i + by + items.length) % items.length))
      if (event.key === 'Escape') setIndex(null)
      else if (event.key === 'ArrowRight' && !onVideo) step(1)
      else if (event.key === 'ArrowLeft' && !onVideo) step(-1)
      else if (event.key === 'Tab') {
        // Keep keyboard focus inside the gallery while it is open.
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('button, video')
        if (!focusable?.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        const inside = dialogRef.current?.contains(document.activeElement)
        if (event.shiftKey && (document.activeElement === first || !inside)) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && (document.activeElement === last || !inside)) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = overflow
      opener?.focus()
    }
  }, [open, items.length])

  const cover = photos[0]
  if (!cover) return null

  const hasGallery = items.length > 1
  const badge = [count(photos.length, 'photo'), videos.length ? count(videos.length, 'video') : '']
    .filter(Boolean)
    .join(' · ')
  const src = assetPath(`/Images/gatherings/${cover.file}`)
  const current = index === null ? undefined : items[index]

  // The whole photo is shown (nothing cropped off the headdresses); a blurred
  // copy fills the rest of the 16:9 frame.
  const frame = (
    <span className="relative block aspect-video w-full overflow-hidden bg-black">
      <Image
        src={src}
        alt=""
        width={cover.width}
        height={cover.height}
        loading="lazy"
        className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl"
      />
      <Image
        src={src}
        alt={cover.alt}
        width={cover.width}
        height={cover.height}
        loading="lazy"
        className="relative h-full w-full object-contain"
      />
    </span>
  )

  const arrow =
    'rounded-full border border-white/60 px-4 py-2 text-white hover:bg-white/10 lato-font'

  return (
    <figure>
      {hasGallery ? (
        <button
          type="button"
          onClick={() => setIndex(0)}
          aria-label={`View gallery for ${gathering.title}, ${gathering.location}: ${badge}`}
          className="relative block w-full cursor-pointer"
        >
          {frame}
          <span className="absolute bottom-2 right-2 rounded-full bg-black/75 px-3 py-1 text-[0.875rem] text-white lato-font">
            {badge}
          </span>
        </button>
      ) : (
        frame
      )}
      {cover.credit && (
        <figcaption className="px-4 py-1 text-right text-[0.875rem] text-gray-600 lato-font">
          {cover.credit}
        </figcaption>
      )}

      {index !== null &&
        current &&
        createPortal(
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${gathering.title} gallery`}
            onClick={(event) => event.target === event.currentTarget && setIndex(null)}
            className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/90 p-4"
          >
            <div className="flex max-h-full w-full max-w-[900px] flex-col gap-3 overflow-y-auto text-center text-white">
              <button
                ref={closeRef}
                type="button"
                onClick={() => setIndex(null)}
                aria-label="Close gallery"
                className={`${arrow} self-end`}
              >
                ×
              </button>
              <p className="text-[1.25rem] cinzel-font">{gathering.title}</p>
              {date && <p className="text-[0.875rem] lato-font">{date}</p>}
              {current.photo ? (
                <>
                  <Image
                    key={current.photo.file}
                    src={assetPath(`/Images/gatherings/${current.photo.file}`)}
                    alt={current.photo.alt}
                    width={current.photo.width}
                    height={current.photo.height}
                    className="mx-auto h-auto max-h-[60vh] w-auto max-w-full"
                  />
                  <p className="text-[0.875rem] lato-font">{current.photo.alt}</p>
                  {current.photo.credit && (
                    <p className="text-[0.875rem] lato-font">{current.photo.credit}</p>
                  )}
                </>
              ) : (
                <>
                  <video
                    key={current.video.name}
                    controls
                    playsInline
                    preload="none"
                    width={540}
                    height={960}
                    poster={assetPath(`/Images/gatherings/${current.video.name}.webp`)}
                    aria-label={current.video.label}
                    className="mx-auto h-auto max-h-[60vh] w-auto max-w-full bg-black"
                  >
                    <source
                      src={assetPath(`/Images/gatherings/${current.video.name}.mp4`)}
                      type="video/mp4"
                    />
                  </video>
                  <p className="text-[0.875rem] lato-font">{current.video.label}</p>
                </>
              )}
              <div className="flex items-center justify-center gap-6">
                <button
                  type="button"
                  onClick={() => setIndex((index - 1 + items.length) % items.length)}
                  className={arrow}
                >
                  Previous
                </button>
                <span aria-live="polite" className="lato-font">
                  {index + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={() => setIndex((index + 1) % items.length)}
                  className={arrow}
                >
                  Next
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </figure>
  )
}

export default GatheringMedia
