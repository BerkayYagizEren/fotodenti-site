import Lenis from 'lenis'

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
/** a→b aralığında 0→1 yumuşak geçiş */
export const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

type Tick = (time: number) => void
const ticks = new Set<Tick>()
let lenis: Lenis | null = null

/** Sayfadaki tek rAF döngüsü. Tüm sahneler buraya abone olur. */
export function startLoop() {
  if (!reducedMotion()) lenis = new Lenis({ lerp: 0.11 })
  let id = 0
  const run = (t: number) => {
    lenis?.raf(t)
    ticks.forEach((f) => f(t))
    id = requestAnimationFrame(run)
  }
  id = requestAnimationFrame(run)
  return () => {
    cancelAnimationFrame(id)
    lenis?.destroy()
    lenis = null
  }
}

export function onTick(f: Tick) {
  ticks.add(f)
  return () => void ticks.delete(f)
}

export function goTo(href: string) {
  const el = document.querySelector<HTMLElement>(href)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { duration: 1.4 })
  else el.scrollIntoView()
  history.replaceState(null, '', href)
}

/** Sabitlenmiş bölümün ilerlemesi (0→1). Hareket azaltılmışsa faz ortalarına oturur. */
export function sectionProgress(el: HTMLElement, reduced: boolean) {
  const r = el.getBoundingClientRect()
  const p = clamp01(-r.top / (r.height - innerHeight))
  return reduced ? [0.12, 0.4, 0.71, 0.97][Math.min(3, Math.floor(p * 4))] : p
}
