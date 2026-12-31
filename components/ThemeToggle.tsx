'use client'

import type { MouseEvent } from 'react'
import { reducedMotion } from '@/lib/motion'

export function ThemeToggle({ label }: { label: string }) {
  function apply() {
    const root = document.documentElement
    const current =
      root.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    const next = current === 'dark' ? 'light' : 'dark'
    root.dataset.theme = next
    try {
      localStorage.setItem('portfolio-theme', next)
    } catch {
      // Sem armazenamento, o tema vale só para esta visita.
    }
  }

  async function toggle(event: MouseEvent<HTMLButtonElement>) {
    if (!document.startViewTransition || reducedMotion()) return apply()
    const box = event.currentTarget.getBoundingClientRect()
    const at = `${box.left + box.width / 2}px ${box.top + box.height / 2}px`
    const root = document.documentElement
    root.classList.add('theme-wipe')
    const transition = document.startViewTransition(apply)
    try {
      await transition.ready
      root.animate(
        { clipPath: [`circle(0 at ${at})`, `circle(150vmax at ${at})`] },
        { duration: 650, easing: 'cubic-bezier(.6,0,.2,1)', pseudoElement: '::view-transition-new(root)' },
      )
      await transition.finished
    } catch {
      // Transição interrompida: o tema já foi aplicado.
    } finally {
      root.classList.remove('theme-wipe')
    }
  }

  return (
    <button type="button" className="icon-button" onClick={toggle} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
      </svg>
    </button>
  )
}
