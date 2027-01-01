import { content, site } from '@/lib/content'
import type { Lang } from '@/lib/projects'
import { CopyEmail } from './CopyEmail'
import { Projects } from './Projects'
import { ThemeToggle } from './ThemeToggle'
import { InProgress } from './InProgress'

export function Home({ lang }: { lang: Lang }) {
  const t = content[lang]
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle: lang === 'pt' ? 'Desenvolvedor full stack' : 'Full stack developer',
    url: site.url,
    email: `mailto:${site.email}`,
    sameAs: [site.github, site.linkedin],
  }

  return (
    <>
      <a className="skip" href="#conteudo">{t.skip}</a>
      <header className="top">
        <div className="wrap">
          <a className="brand" href={lang === 'pt' ? '/' : '/en/'}>
            Juan Victor
          </a>
          <nav aria-label={t.nav.label}>
            <a href="#projetos">{t.nav.projects}</a>
            <a href="#desenvolvendo">{t.nav.wip}</a>
            <a href="#trajetoria">{t.nav.career}</a>
            <a href="#contato">{t.nav.contact}</a>
          </nav>
          <div className="controls">
            <a className="icon-button" href={t.otherLang.href} hrefLang={t.otherLang.lang} lang={t.otherLang.lang}>
              <span aria-hidden="true">{t.otherLang.short}</span>
              <span className="sr-only">{t.otherLang.label}</span>
            </a>
            <ThemeToggle label={t.theme} />
          </div>
        </div>
      </header>

      <main id="conteudo" tabIndex={-1}>
        <section className="hero wrap">
          <div className="hero-text">
            <h1><span>Juan Victor</span></h1>
            <p className="headline">{t.hero.title}</p>
            <p className="lead">{t.hero.lead}</p>
            <p className="actions">
              <a className="button" href="#projetos">{t.hero.cta}</a>
              <a className="text-link" href={site.github}>GitHub</a>
              <a className="text-link" href={site.linkedin}>LinkedIn</a>
            </p>
            <p className="status">{t.hero.status}</p>
          </div>
          <div className="portrait">
            <img
              src="/juan-640.webp"
              srcSet="/juan-320.webp 320w, /juan-640.webp 640w"
              sizes="(min-width: 900px) 23rem, 12rem"
              width={640}
              height={800}
              fetchPriority="high"
              alt={t.hero.photo}
            />
          </div>
        </section>

        <Projects lang={lang} />
        <InProgress t={t.wip} />

        <section id="trajetoria" className="career">
          <div className="wrap">
            <h2>{t.career.title}</h2>
            <ol className="jobs">
              {t.career.jobs.map((job) => (
                <li key={job.period}>
                  <p className="period">{job.period}</p>
                  <div>
                    <h3>{job.org}</h3>
                    <p className="role">{job.role}</p>
                    {job.points.map((point) => <p key={point}>{point}</p>)}
                    {job.tech && <p className="stack">{job.tech}</p>}
                  </div>
                </li>
              ))}
            </ol>
            <div className="facts">
              <section>
                <h3>{t.career.educationTitle}</h3>
                {t.career.education.map((e) => (
                  <div key={e.org} className="fact">
                    <h4>{e.org}</h4>
                    <p>{e.role}, {e.period}</p>
                    {e.points.map((point) => <p key={point}>{point}</p>)}
                  </div>
                ))}
              </section>
              <section>
                <h3>{t.skills.title}</h3>
                <div className="fact">
                  <h4>{t.skills.work}</h4>
                  <p>{t.skills.workItems}</p>
                </div>
                <div className="fact">
                  <h4>{t.skills.own}</h4>
                  <p>{t.skills.ownItems}</p>
                </div>
              </section>
            </div>
          </div>
        </section>

        <section id="contato" className="contact">
          <div className="wrap">
            <h2>{t.contact.title}</h2>
            <p>{t.contact.text}</p>
            <p><a className="email" href={`mailto:${site.email}`}>{site.email}</a></p>
            <div className="actions">
              <CopyEmail email={site.email} labels={t.contact} />
              <a className="text-link" href={site.linkedin}>LinkedIn</a>
              <a className="text-link" href={site.github}>GitHub</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <p>{site.name}, Caetés, PE</p>
          <p>{t.footer.made} <a href={site.source}>{t.footer.source}</a></p>
        </div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
    </>
  )
}
