import { forwardRef, useImperativeHandle, useRef } from 'react'
import { stage } from '../content'
import { smooth } from '../lib/scroll'
import type { Drawn } from './Tissue'

const c = stage.cell
const mono = 'var(--font-mono)'

/** Foton → mitokondri → ATP → gerilim (OPG) ve basınç (RANKL) tarafları */
export const Cell = forwardRef<Drawn>((_, ref) => {
  const root = useRef<SVGSVGElement>(null)

  useImperativeHandle(ref, () => ({
    draw(p) {
      root.current!.querySelectorAll<SVGElement>('[data-a]').forEach((el) => {
        const v = smooth(Number(el.dataset.a), Number(el.dataset.b), p)
        if (el.hasAttribute('pathLength')) {
          el.style.strokeDashoffset = String(1 - v)
          el.style.opacity = v > 0 ? '1' : '0'
        } else el.style.opacity = String(v)
      })
      root.current!.querySelector<SVGElement>('[data-tooth]')!.setAttribute('transform', `translate(${14 * smooth(0.6, 0.95, p)} 0)`)
    },
  }))

  const line = (d: string, a: number, b: number, stroke = '#edeae6', w = 2) => (
    <path d={d} pathLength={1} strokeDasharray="1" data-a={a} data-b={b} fill="none" stroke={stroke} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
  )

  return (
    <svg ref={root} viewBox="0 0 640 580" className="diagram h-full w-full" role="img" aria-label="Foton, Sitokrom c Oksidaz enzimini uyarır, ATP artar. Gerilim tarafında OPG ile kemik yapımı, basınç tarafında RANKL ile kemik döngüsü gerçekleşir.">
      {/* fotonlar */}
      {line('M40 60q14 -20 28 0t28 0t28 0t28 0t28 0t28 0', 0, 0.18, '#ff2e4c', 2.6)}
      {line('M40 118q18 -20 36 0t36 0t36 0t36 0t24 0', 0.03, 0.2, '#edeae6', 2.2)}
      <g fontFamily={mono} fontSize="14" fill="#a3a2a6" data-a={0} data-b={0.1}><text x="40" y="36">660 nm</text><text x="40" y="150">850 nm</text></g>

      {/* mitokondri */}
      <rect x="220" y="28" width="300" height="146" rx="73" fill="#14151c" stroke="rgba(255,255,255,.35)" strokeWidth="2" />
      {line('M250 101C250 62 276 44 306 44C322 44 318 118 332 118S342 44 358 44S368 118 382 118S392 44 408 44S418 118 432 118S440 44 452 46C478 50 492 72 492 101C492 136 468 158 436 158H306C274 158 250 138 250 101Z', 0.1, 0.36, '#8d8a8c', 1.8)}
      <circle cx="306" cy="44" r="9" fill="#ff2e4c" data-a={0.18} data-b={0.26} />
      <g data-a={0.24} data-b={0.34}>
        <path d="M313 38L340 16H350" fill="none" stroke="#ff2e4c" />
        <text x="356" y="18" fontFamily="var(--font-sans)" fontSize="16" fontWeight="550" fill="#edeae6">{c.cco}</text>
      </g>
      <text x="500" y="198" textAnchor="end" fontFamily={mono} fontSize="12" letterSpacing="1" fill="#a3a2a6">{c.mito}</text>

      {/* ATP */}
      {line('M320 174V212', 0.34, 0.42)}
      <g data-a={0.38} data-b={0.46}>
        <rect x="272" y="212" width="96" height="42" rx="4" fill="#edeae6" />
        <text x="320" y="240" textAnchor="middle" fontFamily={mono} fontSize="20" fontWeight="600" fill="#060609">{c.atp} ↑</text>
      </g>
      {line('M272 233H150Q122 233 122 261V300', 0.44, 0.58)}
      {line('M368 233H490Q518 233 518 261V300', 0.44, 0.58)}

      {/* kemik ve diş */}
      <path d="M40 380H252C244 460 262 520 320 552C378 520 396 460 388 380H600V572H40Z" fill="#1b1a1c" stroke="rgba(255,255,255,.16)" />
      <g data-tooth>
        <path d="M262 380C258 350 262 318 284 312C300 308 308 318 320 318S340 308 356 312C378 318 382 350 378 380C376 446 350 528 320 536C290 528 264 446 262 380Z" fill="#d9d3ca" />
        <path d="M320 350C312 400 312 470 320 508C328 470 328 400 320 350Z" fill="#a89e95" />
        <g data-a={0.6} data-b={0.7}>
          <path d="M288 336H346M336 327l11 9-11 9" fill="none" stroke="#060609" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
      <text x="320" y="296" textAnchor="middle" fontFamily={mono} fontSize="12" letterSpacing="1" fill="#a3a2a6" data-a={0.6} data-b={0.7}>{c.move} →</text>

      {/* gerilim: yeni kemik */}
      <g data-a={0.56} data-b={0.68}>
        <text x="122" y="326" textAnchor="middle" fontFamily={mono} fontSize="22" fontWeight="600" fill="#edeae6">{c.opg}</text>
        <text x="122" y="350" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="15" fill="#a3a2a6">{c.build}</text>
        <text x="518" y="326" textAnchor="middle" fontFamily={mono} fontSize="22" fontWeight="600" fill="#edeae6">{c.rankl}</text>
        <text x="518" y="350" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="15" fill="#a3a2a6">{c.resorb}</text>
      </g>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <circle cx={244 + i * 6} cy={408 + i * 27} r="6.5" fill="#edeae6" data-a={0.64 + i * 0.05} data-b={0.72 + i * 0.05} />
          <circle cx={412 - i * 6} cy={408 + i * 27} r="7.5" fill="#060609" stroke="#a3a2a6" strokeWidth="1.5" strokeDasharray="3 3" data-a={0.64 + i * 0.05} data-b={0.72 + i * 0.05} />
        </g>
      ))}
      <g fontFamily={mono} fontSize="12" letterSpacing="1" fill="#d6d2cd" data-a={0.6} data-b={0.7}>
        <text x="58" y="552">{c.tension}</text>
        <text x="582" y="552" textAnchor="end">{c.pressure}</text>
      </g>
    </svg>
  )
})
