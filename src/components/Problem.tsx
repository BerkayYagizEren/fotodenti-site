import { problem } from '../content'

export function Problem() {
  return (
    <section id="klinik-etki" className="flex min-h-svh items-center border-t border-line bg-surface">
      <div className="wrap py-28">
        <h2 className="h2 max-w-[15ch]">{problem.title}</h2>
        <dl className="mt-16 grid border-y border-line md:mt-24 md:grid-cols-3">
          {problem.items.map((it) => (
            <div key={it.value} className="flex flex-col border-line py-8 not-first:border-t md:px-8 md:py-10 md:first:pl-0 md:last:pr-0 md:not-first:border-l md:not-first:border-t-0">
              <dt className="order-2 mt-4 font-medium">{it.label}</dt>
              <dd className="num order-1 whitespace-nowrap text-[clamp(32px,3.3vw,46px)] leading-none">{it.value}</dd>
              <dd className="order-3 mt-2 max-w-[44ch] text-mute">{it.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
