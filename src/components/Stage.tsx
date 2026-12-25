import { useEffect, useRef } from 'react'
import { stage } from '../content'
import { onTick, reducedMotion, sectionProgress, smooth } from '../lib/scroll'
import { thermal } from '../lib/thermal'
import { Tissue, type Drawn } from './Tissue'
import { Cell } from './Cell'

const FADE = 0.028
/** Metnin belirdiği an. 03, kamera LED'e dalışı bitirince gelir. */
const IN = [0, 0.25, 0.555, 0.75]
/** i. fazın görünürlüğü: ilk faz açık başlar, son faz kapanmaz */
const windowOf = (i: number, p: number) =>
  (i === 0 ? 1 : smooth(IN[i], IN[i] + FADE, p)) * (i === 3 ? 1 : 1 - smooth((i + 1) / 4 - FADE, (i + 1) / 4, p))

const CALLOUTS = [
  { id: 'mcu', side: 'right', from: 0.29, to: 0.355 },
  { id: 'fpcb', side: 'right', from: 0.29, to: 0.355 },
  { id: 'led', side: 'right', from: 0.41, to: 0.47 },
] as const

export function Stage() {
  const root = useRef<HTMLElement>(null)
  const phases = useRef<(HTMLDivElement | null)[]>([])
  const calls = useRef<(HTMLDivElement | null)[]>([])
  const count = useRef<HTMLSpanElement>(null)
  const bar = useRef<HTMLSpanElement>(null)
  const hud = useRef<HTMLDivElement>(null)
  const temp = useRef<HTMLSpanElement>(null)
  const tempBar = useRef<HTMLSpanElement>(null)
  const state = useRef<HTMLSpanElement>(null)
  const tissueBox = useRef<HTMLDivElement>(null)
  const cellBox = useRef<HTMLDivElement>(null)
  const tissue = useRef<Drawn>(null)
  const cell = useRef<Drawn>(null)

  useEffect(() => {
    const still = reducedMotion()
    let last = -1
    const show = (el: HTMLElement | null, v: number) => {
      if (!el) return
      el.style.opacity = String(v)
      el.style.visibility = v > 0.01 ? 'visible' : 'hidden'
    }
    return onTick(() => {
      const p = sectionProgress(root.current!, still)
      if (p === last) return
      last = p
      phases.current.forEach((el, i) => {
        const v = windowOf(i, p)
        show(el, v)
        if (el && !still) el.style.transform = `translateY(${(1 - v) * (p > (i + 0.5) / 4 ? -14 : 14)}px)`
      })
      CALLOUTS.forEach((c, i) => show(calls.current[i], smooth(c.from, c.from + 0.02, p) * (1 - smooth(c.to, c.to + 0.02, p))))
      count.current!.textContent = `0${Math.min(4, Math.floor(p * 4) + 1)}`
      bar.current!.style.transform = `scaleY(${p})`

      const th = thermal(p)
      show(hud.current, smooth(0.31, 0.34, p) * (1 - smooth(0.49, 0.51, p)))
      temp.current!.textContent = `${th.temp.toFixed(1)}°C`
      tempBar.current!.style.transform = `scaleX(${(th.temp - 35) / 7})`
      state.current!.textContent = th.cut ? stage.hud.cut : stage.hud.ok
      hud.current!.dataset.cut = String(th.cut)

      show(tissueBox.current, smooth(0.55, 0.585, p) * (1 - smooth(0.735, 0.76, p)))
      show(cellBox.current, smooth(0.76, 0.785, p))
      tissue.current!.draw((p - 0.57) / 0.15)
      cell.current!.draw((p - 0.775) / 0.185)
    })
  }, [])

  const visual = 'invisible absolute inset-x-4 top-[72px] h-[46svh] short:h-[40svh] opacity-0 lg:inset-x-auto lg:right-[7vw] lg:top-[calc(50%+32px)] lg:h-[min(76svh,50vw)] lg:w-[52vw] lg:-translate-y-1/2'

  return (
    <section ref={root} id="mekanizma" className="relative h-[500vh]" aria-label="Mekanizma">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div ref={tissueBox} className={visual}><Tissue ref={tissue} /></div>
        <div ref={cellBox} className={visual}><Cell ref={cell} /></div>

        {CALLOUTS.map((c, i) => (
          <div key={c.id} ref={(el) => { calls.current[i] = el }} className="invisible absolute inset-0 hidden opacity-0 lg:block" aria-hidden>
            <div data-anchor={c.id} className="absolute left-0 top-0">
              <span className="absolute -left-[3px] -top-[3px] size-1.5 rounded-full bg-ink" />
              <span className="absolute bottom-0 left-0 h-14 w-px bg-ink/50" />
              <span className="absolute bottom-14 left-0 whitespace-nowrap rounded-chip border border-line-strong bg-ground/85 px-2.5 py-1 font-mono text-[13px]">{stage.callouts[c.id]}</span>
            </div>
          </div>
        ))}

        <div className="wrap pointer-events-none relative h-full">
          {stage.phases.map((ph, i) => (
            <div key={ph.tag} ref={(el) => { phases.current[i] = el }} className="absolute inset-x-5 bottom-8 max-w-[430px] short:bottom-4 max-lg:md:inset-x-8 lg:inset-x-auto lg:bottom-auto lg:top-[calc(50%+32px)]" style={{ opacity: i ? 0 : 1 }}>
              <div className="lg:-translate-y-1/2">
                <p className="label mb-3 text-[11px] text-accent lg:mb-5 lg:text-xs">{ph.tag}</p>
                <h3 className="font-display text-[clamp(25px,2.9vw,42px)] font-[560] leading-[1.08] tracking-[-0.03em] text-balance">{ph.title}</h3>
                <p className={`mt-3 text-[15px] text-[#b9b7ba] ${ph.list ? 'short:hidden' : ''} lg:mt-5 lg:text-[16px]`}>{ph.body}</p>
                {ph.list && (
                  <dl className="mt-3 lg:mt-5">
                    {ph.list.map((l) => (
                      <div key={l.k} className="grid grid-cols-[72px_1fr] gap-3 border-t border-line-strong py-2.5 text-[14px] lg:py-3.5 lg:text-[15px]">
                        <dt className="num">{l.k}</dt>
                        <dd className="text-[#b9b7ba]">{l.v}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </div>
          ))}
        </div>

        <div ref={hud} aria-hidden className="group invisible absolute left-5 right-5 top-20 rounded-chip border border-line-strong bg-ground/80 p-3.5 font-mono opacity-0 data-[cut=true]:border-accent sm:left-auto sm:w-[300px] lg:bottom-10 lg:right-[7vw] lg:top-auto">
          <div className="flex justify-between text-[12px] tracking-[0.04em]"><span>{stage.hud.title}</span></div>
          <div className="mt-2 flex items-baseline justify-between">
            <span ref={temp} className="num text-[28px] group-data-[cut=true]:text-accent">36.6°C</span>
            <span ref={state} className="text-[12px] text-mute group-data-[cut=true]:text-accent">{stage.hud.ok}</span>
          </div>
          <div className="relative mt-2 h-1 bg-line-strong">
            <span ref={tempBar} className="absolute inset-0 origin-left bg-ink group-data-[cut=true]:bg-accent" />
            <span className="absolute -top-1 h-3 w-0.5 bg-accent" style={{ left: `${(6 / 7) * 100}%` }} />
          </div>
          <p className="mt-2.5 font-sans text-[12px] text-mute">{stage.hud.note}</p>
        </div>

        <div aria-hidden className="absolute right-[2.4vw] top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 font-mono text-[12px] text-mute lg:flex">
          <span ref={count} className="text-ink">01</span>
          <span className="relative h-36 w-px bg-line-strong"><span ref={bar} className="absolute inset-0 origin-top bg-accent" /></span>
          <span>04</span>
        </div>
      </div>
    </section>
  )
}
