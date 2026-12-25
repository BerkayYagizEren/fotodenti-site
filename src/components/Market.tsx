import { market } from '../content'

export function Market() {
  const { lead, cost, channels } = market
  return (
    <section id="pazar" className="border-t border-line bg-ground">
      <div className="wrap py-24 lg:py-36">
        <h2 className="label text-accent">{market.tag}</h2>
        <p className="num mt-8 text-[clamp(56px,13vw,196px)] leading-[0.9] !tracking-[-0.07em]">{lead.value}</p>
        <div className="mt-8 grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <p className="font-display text-[clamp(22px,2vw,28px)] font-medium leading-tight tracking-[-0.02em]">{lead.label}</p>
          <div>
            <p className="max-w-[60ch] text-mute">{lead.body}</p>
            <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
              {lead.facts.map((f) => (
                <div key={f.k} className="flex flex-col"><dt className="order-2 text-[15px] text-mute">{f.k}</dt><dd className="num text-[20px]">{f.v}</dd></div>
              ))}
            </dl>
          </div>
        </div>
        <div className="mt-20 grid gap-4 lg:grid-cols-[5fr_7fr]">
          <div className="flex flex-col rounded-card border border-line bg-surface p-7 lg:p-10">
            <p className="num text-[64px] leading-none">{cost.value}</p>
            <h3 className="mt-auto pt-10 text-[18px] font-medium">{cost.label}</h3>
            <p className="mt-2 text-mute">{cost.body}</p>
          </div>
          <div className="rounded-card border border-line bg-surface p-7 lg:p-10">
            <h3 className="flex flex-wrap items-baseline justify-between gap-3"><span className="num text-[30px]">{channels.value}</span><span className="text-mute">{channels.label}</span></h3>
            <ul className="mt-7">
              {channels.items.map((c) => <li key={c} className="border-t border-line py-4 text-[17px]">{c}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
