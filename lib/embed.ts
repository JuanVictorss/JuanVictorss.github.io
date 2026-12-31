import type { MouseEvent } from 'react'

/** Em telas pequenas, ou com Ctrl/Cmd, a demo segue o link normal e abre em nova aba. */
export function canEmbed(event: MouseEvent): boolean {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return false
  return window.matchMedia('(min-width: 900px)').matches
}
