import { flushSync } from 'react-dom'

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Aplica a mudança com View Transition quando o navegador e a pessoa permitem. */
export function morph(update: () => void): Promise<void> {
  if (!document.startViewTransition || reducedMotion()) {
    flushSync(update)
    return Promise.resolve()
  }
  return document.startViewTransition(() => flushSync(update)).finished.catch(() => {})
}

let partial = 0

/** Anima só os itens da lista. O resto da página segue respondendo a cliques. */
export async function morphRows(update: () => void) {
  const root = document.documentElement
  partial++
  root.classList.add('rows-only')
  await morph(update)
  if (--partial === 0) root.classList.remove('rows-only')
}
