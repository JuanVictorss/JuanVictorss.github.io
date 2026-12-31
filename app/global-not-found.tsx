import type { Metadata } from 'next'
import { Shell } from './shell'

export const metadata: Metadata = { title: 'Página não encontrada | Juan Victor', robots: { index: false } }

export default function NotFound() {
  return (
    <Shell lang="pt-BR">
      <main className="not-found wrap">
        <h1>Esta página não existe.</h1>
        <p>O endereço pode ter mudado. Os projetos e contatos estão na página inicial.</p>
        <p lang="en">This page does not exist. You can find everything on the home page.</p>
        <p className="actions">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- o 404 fica fora dos layouts de idioma */}
          <a className="button" href="/">Ir para o início</a>
          <a className="button quiet" href="/en/" lang="en">Go to the home page</a>
        </p>
      </main>
    </Shell>
  )
}
