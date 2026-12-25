import { comparison, specs } from '../content'

export function Specs() {
  const [, ...cols] = comparison.head
  return (
    <section id="donanim" className="apron scroll-mt-16 bg-surface">
      <div className="wrap py-24 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="label mb-5 text-accent">{specs.tag}</p>
            <h2 className="h2">{specs.title}</h2>
            <p className="mt-6 max-w-[46ch] text-mute">{specs.note}</p>
          </div>
          <dl className="border-t border-line-strong">
            {specs.rows.map((r) => (
              <div key={r.k} className="grid gap-x-6 border-b border-line py-5 sm:grid-cols-[1fr_auto]">
                <dt className="font-medium">{r.k}</dt>
                <dd className="num text-[22px] sm:row-span-2 sm:self-center sm:text-right">{r.v}</dd>
                <dd className="text-[15px] text-mute">{r.d}</dd>
              </div>
            ))}
          </dl>
        </div>

        <h2 className="h2 mt-28 max-w-[18ch] lg:mt-44">{comparison.title}</h2>
        <table className="mt-12 hidden w-full table-fixed border-collapse text-left md:table">
          <thead>
            <tr className="border-b border-line-strong text-[15px] text-mute">
              <th scope="col" className="w-[19%] py-4 pr-4 font-normal">{comparison.head[0]}</th>
              {cols.map((h, i) => <th key={h} scope="col" className={`px-5 py-4 ${i ? 'font-normal' : 'bg-raised font-display text-[18px] font-semibold text-ink'}`}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map(([k, ...v]) => (
              <tr key={k} className="border-b border-line align-top">
                <th scope="row" className="py-6 pr-4 font-normal text-mute">{k}</th>
                {v.map((x, i) => <td key={i} className={`px-5 py-6 ${i ? 'text-mute' : 'bg-raised font-medium'}`}>{x}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-10 md:hidden">
          {comparison.rows.map(([k, ...v]) => (
            <div key={k} className="border-t border-line-strong py-6">
              <h3 className="font-display text-xl font-semibold">{k}</h3>
              <dl className="mt-3 space-y-2.5">
                {v.map((x, i) => (
                  <div key={i} className="grid grid-cols-[116px_1fr] gap-3 text-[15px]">
                    <dt className="text-mute">{cols[i]}</dt><dd className={i ? 'text-mute' : 'font-medium'}>{x}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <p className="mt-5 text-[14px] text-mute">{comparison.note}</p>
      </div>
    </section>
  )
}
