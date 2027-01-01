import type { Content } from '@/lib/content'
import { Carousel } from './Carousel'

const SCENES = ['moon', 'graveyard', 'sunrise', 'morning'] as const

export function InProgress({ t }: { t: Content['wip'] }) {
  return (
    <section id="desenvolvendo" className="wip wrap">
      <h2>{t.title}</h2>
      <p>{t.intro}</p>
      <article>
        <div>
          <h3>{t.game.name}</h3>
          <p className="summary">{t.game.summary}</p>
          <p>{t.game.text}</p>
          <p className="stack">{t.game.tech}</p>
        </div>
        <Carousel
          labels={t.carousel}
          slides={SCENES.map((scene) => ({ src: `/dev/${scene}`, alt: t.game[scene] }))}
        />
      </article>
      <article>
        <div>
          <h3>{t.diary.name}</h3>
          <p className="summary">{t.diary.summary}</p>
          <p>{t.diary.text}</p>
          <p className="stack">{t.diary.tech}</p>
        </div>
        <img className="phone" src="/dev/diary-640.webp" width={640} height={1385} loading="lazy" alt={t.diary.screen} />
      </article>
    </section>
  )
}
