import { team } from '../content'

export function Team() {
  return (
    <section id="ekip" className="scroll-mt-16 border-t border-line bg-surface">
      <div className="wrap py-24 lg:py-36">
        <h2 className="h2 max-w-[20ch]">{team.title}</h2>
        <div className="mt-16 grid gap-x-8 gap-y-20 md:grid-cols-3 lg:gap-x-12">
          {team.members.map((m) => (
            <article key={m.name}>
              <img src={m.photo} alt={m.name} width={720} height={900} loading="lazy" className="aspect-[4/5] w-full rounded-card object-cover contrast-[1.05] grayscale" />
              <h3 className="mt-6 font-display text-[26px] font-semibold leading-tight tracking-[-0.02em]">{m.name}</h3>
              <p className="mt-1">{m.role}</p>
              <p className="text-mute">{m.field}</p>
              <p className="mt-5 border-t border-line-strong pt-4 text-[15px]"><span className="text-mute">{team.ownsLabel}: </span>{m.owns}</p>
              <ul className="mt-4 space-y-2 text-[15px] text-mute">
                {m.facts.map((f) => <li key={f}>{f}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
