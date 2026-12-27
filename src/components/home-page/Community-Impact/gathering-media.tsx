'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { assetPath } from '@/lib/assetPath'
import type { Gathering } from '@/data/community-impact'
import type { Lang } from '@/lib/i18n'
import { useDialogLightDismiss } from '@/lib/useDialogLightDismiss'

type Props = { gathering: Gathering; date?: string; lang?: Lang }

const count = (n: number, noun: string) => `${n} ${noun}${n === 1 ? '' : 's'}`

/** One same-size cover per card; events with more media open a gallery. */
const GatheringMedia = ({ gathering, date, lang }: Props) => {
  const es = lang === 'es'
  const photos = gathering.photos ?? []
  const videos = gathering.videos ?? []
  const coverVideo = videos.find((video) => video.name === gathering.coverVideo)
  const media = [
    ...photos.map((photo) => ({ photo, video: undefined })),
    ...videos.map((video) => ({ photo: undefined, video })),
  ]
  // The gallery opens on whatever the cover shows.
  const items = coverVideo
    ? [...media].sort((x, y) => Number(y.video === coverVideo) - Number(x.video === coverVideo))
    : media
  const [index, setIndex] = useState<number | null>(null)
  const open = index !== null
  const dialogRef = useRef<HTMLDialogElement>(null)
  const lightDismiss = useDialogLightDismiss(dialogRef)
  const step = (by: number) =>
    setIndex((i) => (i === null ? i : (i + by + items.length) % items.length))

  // Native modal dialog: the browser makes the page behind inert, handles
  // Escape and returns focus to the cover when it closes.
  useEffect(() => {
    const dialog = dialogRef.current
    if (open && dialog && !dialog.open) dialog.showModal()
  }, [open])

  // Video posters are 540x960.
  const cover = coverVideo
    ? {
        file: `${coverVideo.name}.webp`,
        alt: coverVideo.label.replace(/^Video: /, ''),
        width: 540,
        height: 960,
        credit: undefined,
      }
    : photos[0]
  if (!cover) return null

  const hasGallery = items.length > 1
  const badge = [
    count(photos.length, es ? 'foto' : 'photo'),
    videos.length ? count(videos.length, 'video') : '',
  ]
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
          aria-label={`${es ? 'Ver galería de' : 'View gallery for'} ${gathering.title}, ${gathering.location}: ${badge}`}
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

      {index !== null && current && (
        <dialog
          ref={dialogRef}
          {...{ closedby: 'any' }}
          onClose={() => setIndex(null)}
          {...lightDismiss}
          onKeyDown={(event) => {
            // Arrow keys on a video seek it, so leave those alone.
            if ((event.target as HTMLElement).tagName === 'VIDEO') return
            if (event.key === 'ArrowRight') step(1)
            if (event.key === 'ArrowLeft') step(-1)
          }}
          aria-label={es ? `Galería de ${gathering.title}` : `${gathering.title} gallery`}
          className="m-auto max-h-[95vh] w-[calc(100%-2rem)] max-w-[900px] overflow-y-auto rounded-lg bg-black p-0 backdrop:bg-black/80"
        >
          <div className="flex flex-col gap-3 p-4 text-center text-white">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={es ? 'Cerrar galería' : 'Close gallery'}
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
                  aria-describedby={
                    current.video.description ? `${current.video.name}-description` : undefined
                  }
                  className="mx-auto h-auto max-h-[60vh] w-auto max-w-full bg-black"
                >
                  <source
                    src={assetPath(`/Images/gatherings/${current.video.name}.mp4`)}
                    type="video/mp4"
                  />
                </video>
                <p className="text-[0.875rem] lato-font">{current.video.label}</p>
                {current.video.description && (
                  <p id={`${current.video.name}-description`} className="text-[0.875rem] lato-font">
                    {current.video.description}
                  </p>
                )}
              </>
            )}
            <div className="flex items-center justify-center gap-6">
              <button type="button" onClick={() => step(-1)} className={arrow}>
                {es ? 'Anterior' : 'Previous'}
              </button>
              <span aria-live="polite" className="lato-font">
                {index + 1} / {items.length}
              </span>
              <button type="button" onClick={() => step(1)} className={arrow}>
                {es ? 'Siguiente' : 'Next'}
              </button>
            </div>
          </div>
        </dialog>
      )}
    </figure>
  )
}

export default GatheringMedia
