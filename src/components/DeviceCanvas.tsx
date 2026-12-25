import { useEffect, useRef } from 'react'
import type { Anchor, Device } from '../three/device'
import { onTick, reducedMotion, sectionProgress, smooth } from '../lib/scroll'
import { thermal } from '../lib/thermal'

/** Hero ve sabitlenmiş sahnenin arkasındaki tek WebGL kanvası. */
export function DeviceCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const still = reducedMotion()
    const pointer = { x: 0, y: 0 }
    let device: Device | null = null
    let dead = false

    import('../three/device')
      .then(({ createDevice }) => {
        if (dead) return
        device = createDevice(canvas)
      })
      .catch((e) => console.warn('3B sahne açılamadı, sayfa metinle devam ediyor.', e))

    const stage = document.getElementById('mekanizma')!
    const hero = document.getElementById('hero')!
    const heroText = hero.querySelector('.hero-in')!
    const callouts = [...document.querySelectorAll<HTMLElement>('[data-anchor]')]

    const move = (e: PointerEvent) => {
      if (still || e.pointerType !== 'mouse') return
      pointer.x = (e.clientX / innerWidth) * 2 - 1
      pointer.y = (e.clientY / innerHeight) * 2 - 1
    }
    const resize = () => device?.resize()
    addEventListener('pointermove', move)
    addEventListener('resize', resize)

    const off = onTick((time) => {
      if (!device) return
      const s = stage.getBoundingClientRect()
      const heroOn = hero.getBoundingClientRect().bottom > 0
      const stageOn = s.top < innerHeight && s.bottom > 0
      const p = sectionProgress(stage, still)
      const opacity = heroOn && s.top >= innerHeight ? 1 : 1 - smooth(0.535, 0.57, p)
      const on = (heroOn || stageOn) && opacity > 0
      canvas.style.opacity = on ? String(opacity) : '0'
      if (!on) return
      const mode = s.top < innerHeight ? 'stage' : 'hero'
      device.render({ mode, progress: p, time, pointer, still, textBottom: heroText.getBoundingClientRect().bottom, power: mode === 'stage' ? thermal(p).power : 1 })
      if (mode === 'stage')
        for (const el of callouts) {
          const { x, y } = device.project(el.dataset.anchor as Anchor)
          el.style.transform = `translate(${x}px, ${y}px)`
        }
    })

    return () => {
      dead = true
      off()
      removeEventListener('pointermove', move)
      removeEventListener('resize', resize)
      device?.dispose()
    }
  }, [])

  return <canvas ref={ref} aria-hidden className="fixed inset-0 z-0 h-svh w-full opacity-0" />
}
