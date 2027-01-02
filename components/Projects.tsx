'use client'

import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import { content } from '@/lib/content'
import { canEmbed } from '@/lib/embed'
import { morph, morphRows } from '@/lib/motion'
import { projects, type Category, type Lang, type Project } from '@/lib/projects'

const CATEGORIES: Category[] = ['fullstack', 'api', 'cs', 'games']

const normalize = (value: string) =>
  value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

interface Stage {
  title: string
  url: string
  image: boolean
}
type Open = (event: MouseEvent, stage: Stage, source?: HTMLElement | null) => void

export function Projects({ lang }: { lang: Lang }) {
  const t = content[lang].projects
  const [stage, setStage] = useState<Stage | null>(null)

  const open: Open = (event, next, source) => {
    if (!canEmbed(event)) return
    event.preventDefault()
    // A imagem do projeto cresce até virar o painel da demo.
    if (source) source.style.viewTransitionName = 'stage'
    morph(() => {
      if (source) source.style.viewTransitionName = ''
      setStage(next)
    })
  }

  return (
    <>
      <section id="projetos" aria-labelledby="projects-title">
        <div className="wrap projects-head">
          <h2 id="projects-title">{t.title}</h2>
          <p>{t.intro}</p>
        </div>
        <Showcase lang={lang} onOpen={open} />
      </section>
      <Index lang={lang} onOpen={open} />
      <StageDialog stage={stage} labels={content[lang].stage} onClose={() => setStage(null)} />
    </>
  )
}

interface ItemProps {
  project: Project
  lang: Lang
  onOpen: Open
}

function Actions({ project: p, lang, onOpen, source }: ItemProps & { source: () => HTMLElement | null }) {
  const t = content[lang].projects
  const name = p.name[lang]
  return (
    <p className="actions">
      <a
        className="button"
        href={p.demo}
        target="_blank"
        rel="noopener"
        onClick={(e) => onOpen(e, { title: name, url: p.demo, image: false }, source())}
      >
        {t.demo}
        <span className="sr-only">: {name}</span>
      </a>
      {p.repos.map((r) => (
        <a key={r.url} className="text-link" href={r.url} target="_blank" rel="noopener">
          {r.label[lang]}
          <span className="sr-only">: {name}</span>
        </a>
      ))}
      {p.gif && (
        <a
          className="text-link"
          href={p.gif}
          target="_blank"
          rel="noopener"
          onClick={(e) => onOpen(e, { title: `${name} (Unity)`, url: p.gif ?? '', image: true })}
        >
          {t.gif}
        </a>
      )}
    </p>
  )
}

function Flow({ project: p, lang }: { project: Project; lang: Lang }) {
  return (
    <ol className="flow" aria-label={content[lang].projects.flow}>
      {p.flow.map((step) => (
        <li key={step.pt}>{step[lang]}</li>
      ))}
    </ol>
  )
}

const featured = projects.filter((p) => p.featured)

/** Os textos rolam e a moldura fixa ao lado troca de tela para o projeto em leitura. */
function Showcase({ lang, onOpen }: { lang: Lang; onOpen: Open }) {
  const t = content[lang].projects
  const [active, setActive] = useState(0)
  const cases = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const items = [...(cases.current?.children ?? [])]
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(items.indexOf(entry.target))
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="showcase wrap">
      <div ref={cases} className="cases">
        {featured.map((p, i) => (
          <article key={p.id} className="case" data-active={i === active}>
            <img
              className="case-shot"
              src={`/shots/${p.id}-960.webp`}
              srcSet={`/shots/${p.id}-480.webp 480w, /shots/${p.id}-960.webp 960w`}
              sizes="100vw"
              width={960}
              height={600}
              loading="lazy"
              alt={`${t.shot}: ${p.name[lang]}`}
            />
            <h3>{p.name[lang]}</h3>
            <p className="year"><time>{p.year}</time></p>
            <p className="summary">{p.summary[lang]}</p>
            <p>{p.details[lang]}</p>
            <Flow project={p} lang={lang} />
            <Actions project={p} lang={lang} onOpen={onOpen} source={() => frame.current} />
          </article>
        ))}
      </div>
      <div className="frame-column" aria-hidden="true">
        <div className="frame-sticky">
          <div ref={frame} className="frame">
            {featured.map((p, i) => (
              <img
                key={p.id}
                src={`/shots/${p.id}-960.webp`}
                srcSet={`/shots/${p.id}-960.webp 960w, /shots/${p.id}-1920.webp 1920w`}
                sizes="38vw"
                width={960}
                height={600}
                loading="lazy"
                alt=""
                data-shown={i <= active}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function Index({ lang, onOpen }: { lang: Lang; onOpen: Open }) {
  const t = content[lang].projects
  const [category, setCategory] = useState<Category | 'others' | 'all'>('others')
  const [query, setQuery] = useState('')

  const terms = normalize(query).split(/\s+/).filter(Boolean)
  const visible = projects.filter((p) => {
    // Os destaques acabaram de aparecer acima: a lista abre sem eles, mas a busca alcança todos.
    if (category === 'others') {
      if (p.featured && terms.length === 0) return false
    } else if (category !== 'all' && p.category !== category) return false
    const haystack = normalize([p.name[lang], p.summary[lang], ...p.stack].join(' '))
    return terms.every((term) => haystack.includes(term))
  })

  return (
    <section className="index wrap" aria-labelledby="index-title">
      <h2 id="index-title">{t.indexTitle}</h2>
      <p>{t.indexText}</p>
      <div className="filters">
        <div role="group" aria-label={t.filterLabel} className="tabs">
          {(['others', 'all', ...CATEGORIES] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => morphRows(() => setCategory(c))}
            >
              {c === 'others' || c === 'all' ? t[c](c === 'all' ? projects.length : projects.length - featured.length) : t.categories[c]}
            </button>
          ))}
        </div>
        <label className="search">
          <span>{t.searchLabel}</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} autoComplete="off" />
        </label>
        <p role="status" className="count">{t.count(visible.length)}</p>
      </div>

      {visible.length === 0 && (
        <div className="empty">
          <p>{t.empty}</p>
          <button
            type="button"
            className="button"
            onClick={() => {
              setCategory('others')
              setQuery('')
            }}
          >
            {t.reset}
          </button>
        </div>
      )}

      <ul className="rows">
        {visible.map((p) => (
          <Row key={p.id} project={p} lang={lang} onOpen={onOpen} />
        ))}
      </ul>
    </section>
  )
}

function Row({ project: p, lang, onOpen }: ItemProps) {
  const shot = useRef<HTMLImageElement>(null)
  const t = content[lang].projects
  return (
    <li style={{ viewTransitionName: `row-${p.id}` }}>
      <div className="thumb">
        <img
          ref={shot}
          src={`/shots/${p.id}-480.webp`}
          srcSet={`/shots/${p.id}-480.webp 480w, /shots/${p.id}-960.webp 960w, /shots/${p.id}-1280.webp 1280w`}
          sizes="(min-width: 1200px) 22vw, (min-width: 704px) 45vw, 100vw"
          width={480}
          height={300}
          loading="lazy"
          alt=""
        />
      </div>
      <div>
        <h3>{p.name[lang]}</h3>
        <p className="year">
          <time>{p.year}</time>
          {p.featured && <span className="mark">{t.featured}</span>}
        </p>
        <p>{p.summary[lang]}</p>
        <Actions project={p} lang={lang} onOpen={onOpen} source={() => shot.current} />
        <details>
          <summary>
            {t.details}
            <span className="sr-only">: {p.name[lang]}</span>
          </summary>
          <Flow project={p} lang={lang} />
          <p>{p.details[lang]}</p>
          <p className="stack">
            <span className="sr-only">{t.stack}: </span>
            {p.stack.join(', ')}
          </p>
        </details>
      </div>
    </li>
  )
}

interface DialogProps {
  stage: Stage | null
  labels: { close: string; newTab: string; loading: string }
  onClose: () => void
}

function StageDialog({ stage, labels, onClose }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)

  // Layout effect: o painel precisa estar aberto quando a transição tira a foto final.
  useLayoutEffect(() => {
    if (stage && !ref.current?.open) ref.current?.showModal()
  }, [stage])

  return (
    <dialog ref={ref} className="stage" aria-labelledby="stage-title" onClose={onClose}>
      {stage && (
        <>
          <header>
            <h2 id="stage-title">{stage.title}</h2>
            <a className="text-link" href={stage.url} target="_blank" rel="noopener">{labels.newTab}</a>
            <button type="button" className="button" onClick={() => morph(() => ref.current?.close())}>
              {labels.close}
            </button>
          </header>
          <div className="stage-body">
            <p>{labels.loading}</p>
            {stage.image ? (
              <img src={stage.url} alt={stage.title} />
            ) : (
              <iframe src={stage.url} title={stage.title} allow="autoplay; fullscreen" />
            )}
          </div>
        </>
      )}
    </dialog>
  )
}
