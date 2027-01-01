'use client'

import { useRef, useState } from 'react'

interface Props {
  slides: { src: string; alt: string }[]
  labels: { region: string; previous: string; next: string; go: string }
}

/** Rolagem nativa com encaixe: arrastar, setas do teclado e botões movem a mesma lista. */
export function Carousel({ slides, labels }: Props) {
  const track = useRef<HTMLUListElement>(null)
  const [current, setCurrent] = useState(0)

  function go(index: number) {
    const el = track.current
    if (el) el.scrollTo({ left: ((index + slides.length) % slides.length) * el.clientWidth })
  }

  return (
    <div className="carousel" role="group" aria-label={labels.region}>
      <ul
        ref={track}
        className="track"
        tabIndex={0}
        aria-label={labels.region}
        onScroll={(e) => setCurrent(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        onKeyDown={(e) => {
          if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
          e.preventDefault()
          go(current + (e.key === 'ArrowRight' ? 1 : -1))
        }}
      >
        {slides.map(({ src, alt }) => (
          <li key={src}>
            <img
              src={`${src}-1280.webp`}
              srcSet={`${src}-640.webp 640w, ${src}-1280.webp 1280w, ${src}-1600.webp 1600w`}
              sizes="(min-width: 900px) 38vw, 100vw"
              width={1280}
              height={720}
              loading="lazy"
              draggable={false}
              alt={alt}
            />
          </li>
        ))}
      </ul>
      <div className="carousel-bar">
        <div className="dots">
          {slides.map(({ src }, i) => (
            <button
              key={src}
              type="button"
              aria-label={`${labels.go} ${i + 1}`}
              aria-current={i === current}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button type="button" className="icon-button" aria-label={labels.previous} onClick={() => go(current - 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
        </button>
        <button type="button" className="icon-button" aria-label={labels.next} onClick={() => go(current + 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
        </button>
      </div>
    </div>
  )
}
