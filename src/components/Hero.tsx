import { hero } from '../content'
import { goTo } from '../lib/scroll'

export function Hero() {
  const go = (h: string) => (e: React.MouseEvent) => { e.preventDefault(); goTo(h) }
  return (
    <section id="hero" className="relative min-h-svh">
      <div className="wrap flex min-h-svh flex-col justify-start pb-[max(44svh,64vw)] pt-24 lg:justify-center lg:pb-16 lg:pt-24">
        <div className="hero-in max-w-[600px] lg:max-w-[min(600px,43vw)]">
          <p className="label mb-6 text-[11px] !tracking-[0.05em] text-accent sm:text-xs sm:!tracking-[0.14em]">{hero.eyebrow}</p>
          <h1 className="font-display text-[clamp(38px,4.9vw,76px)] font-[560] leading-[1.02] tracking-[-0.035em]">
            {hero.title}{' '}
            <em className="font-serif text-[1.1em] font-normal tracking-[-0.02em]">{hero.titleAccent}</em>
          </h1>
          <p className="mt-6 max-w-[50ch] text-[16px] text-mute lg:text-[17px]">{hero.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#mekanizma" onClick={go('#mekanizma')} className="pill pill-solid">{hero.primary}</a>
            <a href="#donanim" onClick={go('#donanim')} className="pill pill-ghost">{hero.secondary}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
