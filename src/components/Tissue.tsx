import { forwardRef, useImperativeHandle, useRef } from 'react'
import { stage } from '../content'
import { smooth } from '../lib/scroll'

export type Drawn = { draw: (t: number) => void }

const TOP = 92
const MM = 44 // 1 mm = 44 birim
const y = (mm: number) => TOP + mm * MM
const t = stage.tissue

/** Zarf içinde sönümlenen dalga. Genlik derinlikle azalır. */
function wave(cx: number, depth: number, amp: number, decay: number, len: number) {
  let d = `M${cx} ${TOP}`
  for (let v = 0; v <= depth * MM; v += 3) {
    const a = amp * Math.exp(-v / MM / decay) * Math.min(1, v / 24)
    d += `L${(cx + a * Math.sin((v / len) * Math.PI * 2)).toFixed(1)} ${(TOP + v).toFixed(1)}`
  }
  return d
}

export const Tissue = forwardRef<Drawn>((_, ref) => {
  const red = useRef<SVGPathElement>(null)
  const nir = useRef<SVGPathElement>(null)
  const line = useRef<SVGGElement>(null)
  const read = useRef<SVGTextElement>(null)
  const target = useRef<SVGGElement>(null)

  useImperativeHandle(ref, () => ({
    draw(p) {
      const nd = 10 * smooth(0.05, 0.9, p)
      const rd = 3.4 * smooth(0.05, 0.42, p)
      red.current!.setAttribute('d', wave(215, rd, 40, 1.35, 33))
      nir.current!.setAttribute('d', wave(395, nd, 40, 9, 42.5))
      line.current!.setAttribute('transform', `translate(0 ${y(nd)})`)
      read.current!.textContent = `${nd.toFixed(1)} mm`
      target.current!.style.opacity = String(smooth(0.45, 0.6, p))
    },
  }))

  return (
    <svg viewBox="0 0 640 580" className="diagram h-full w-full" role="img" aria-label={`${t.note} 660 nm diş etinde soğurulur, 850 nm 5–10 mm derinliğe ulaşır.`}>
      <defs>
        <linearGradient id="gum" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b1a1f" /><stop offset="1" stopColor="#24131a" /></linearGradient>
        <pattern id="bone" width="26" height="22" patternUnits="userSpaceOnUse">
          <rect width="26" height="22" fill="#1b1a1c" />
          <ellipse cx="7" cy="6" rx="4.5" ry="3" fill="#121114" /><ellipse cx="20" cy="16" rx="5" ry="3.4" fill="#121114" />
        </pattern>
        <pattern id="pdl" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(24)">
          <rect width="10" height="10" fill="#1d1618" /><path d="M0 5H10" stroke="#4a3a3b" strokeWidth="1.5" />
        </pattern>
      </defs>

      <rect x="80" y={y(0)} width="480" height={3 * MM} fill="url(#gum)" />
      <rect x="80" y={y(3)} width="480" height={5 * MM} fill="url(#bone)" />
      <rect x="80" y={y(8)} width="480" height={2 * MM} fill="url(#pdl)" />
      {[0, 3, 8].map((d) => <path key={d} d={`M80 ${y(d)}H560`} stroke="rgba(255,255,255,.2)" />)}

      <g fontFamily="var(--font-mono)" fontSize="13" fill="#a3a2a6">
        {[0, 2, 4, 6, 8, 10].map((d) => (
          <g key={d}><path d={`M66 ${y(d)}H80`} stroke="rgba(255,255,255,.4)" /><text x="58" y={y(d) + 4} textAnchor="end">{d}</text></g>
        ))}
        <path d={`M80 ${y(0)}V${y(10)}`} stroke="rgba(255,255,255,.4)" />
        <text x="58" y={y(10) + 30} textAnchor="end">mm</text>
      </g>

      {/* LED'ler */}
      {[215, 395].map((x, i) => (
        <g key={x}>
          <rect x={x - 30} y="66" width="60" height="20" rx="3" fill="#cfcac2" />
          <path d={`M${x - 15} 86a15 6 0 0 0 30 0z`} fill={i ? '#5a0d18' : '#ff2e4c'} />
          <text x={x} y={i ? 28 : 48} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="17" fill="#edeae6">{i ? '850 nm' : '660 nm'}</text>
        </g>
      ))}
      <text x="395" y="54" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="13" fill="#a3a2a6">{t.nir}</text>

      <path ref={red} fill="none" stroke="#ff2e4c" strokeWidth="2.6" strokeLinejoin="round" />
      <path ref={nir} fill="none" stroke="#edeae6" strokeWidth="2.2" strokeDasharray="7 4" strokeLinejoin="round" />

      <g ref={target} style={{ opacity: 0 }}>
        <path d={`M572 ${y(5)}h8V${y(10)}h-8`} fill="none" stroke="#edeae6" />
        <text transform={`translate(602 ${y(7.5)}) rotate(90)`} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="15" fill="#edeae6">5–10 mm</text>
      </g>

      <g fontFamily="var(--font-mono)" fontSize="12" letterSpacing="1.2" fill="#d6d2cd" paintOrder="stroke" stroke="#141216" strokeWidth="5" strokeLinejoin="round">
        <text x="94" y={y(3) - 12}>{t.layers[0]}</text>
        <text x="94" y={y(8) - 12}>{t.layers[1]}</text>
        <text x="94" y={y(10) - 12}>{t.layers[2]}</text>
      </g>

      <text x="80" y={y(10) + 30} fontFamily="var(--font-sans)" fontSize="13" fill="#a3a2a6">{t.note}</text>

      <g ref={line}>
        <path d="M80 0H560" stroke="#edeae6" strokeOpacity=".55" />
        <rect x="474" y="-26" width="86" height="26" fill="#edeae6" />
        <text ref={read} x="517" y="-8" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="14" fill="#060609">0.0 mm</text>
      </g>
    </svg>
  )
})
