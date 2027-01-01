import type { Content } from '@/lib/content'

const SCENES = ['moon', 'graveyard', 'sunrise', 'morning'] as const

export function InProgress({ t }: { t: Content['wip'] }) {
  return (
    <section id="desenvolvendo" className="wip wrap">
      <h2>{t.title}</h2>
      <p>{t.intro}</p>
      <article className="game">
        <div className="scenes">
          {SCENES.map((scene) => (
            <img
              key={scene}
              src={`/wip/${scene}-1280.webp`}
              srcSet={`/wip/${scene}-640.webp 640w, /wip/${scene}-1280.webp 1280w`}
              sizes="(min-width: 1312px) 37rem, 50vw"
              width={1280}
              height={800}
              loading="lazy"
              alt={t.game[scene]}
            />
          ))}
        </div>
        <h3>{t.game.name}</h3>
        <p>{t.game.text}</p>
        <p className="stack">{t.game.tech}</p>
      </article>
      <article className="diary">
        <div>
          <h3>{t.diary.name}</h3>
          <p>{t.diary.text}</p>
          <p className="stack">{t.diary.tech}</p>
        </div>
        <img src="/wip/diary-640.webp" width={640} height={1385} loading="lazy" alt={t.diary.screen} />
      </article>
    </section>
  )
}
