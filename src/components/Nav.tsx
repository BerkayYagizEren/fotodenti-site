import { useState } from 'react'
import { nav } from '../content'
import { goTo } from '../lib/scroll'

export function Nav() {
  const [open, setOpen] = useState(false)
  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    goTo(href)
  }
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ground/70 backdrop-blur-xl">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#hero" onClick={go('#hero')} className="flex items-center gap-3">
          <span className="font-display text-[19px] font-semibold tracking-[-0.03em]">{nav.brand}</span>
          <span className="hidden items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-mute sm:flex">
            <span className="size-1.5 rounded-full bg-accent" />
            {nav.status}
          </span>
        </a>
        <nav className="hidden gap-8 text-[15px] text-mute lg:flex">
          {nav.links.map((l) => (
            <a key={l.href} href={l.href} onClick={go(l.href)} className="transition-colors duration-200 hover:text-ink">{l.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#iletisim" onClick={go('#iletisim')} className="pill pill-solid !hidden !min-h-10 !px-5 !text-sm sm:!inline-flex">{nav.cta}</a>
          <button className="pill pill-ghost !min-h-11 !px-5 !text-sm lg:!hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{nav.menu}</button>
        </div>
      </div>
      {open && (
        <nav id="menu" className="wrap flex flex-col border-t border-line pb-6 pt-2 lg:hidden">
          {nav.links.map((l) => (
            <a key={l.href} href={l.href} onClick={go(l.href)} className="border-b border-line py-3.5 font-display text-xl">{l.label}</a>
          ))}
          <a href="#iletisim" onClick={go('#iletisim')} className="pill pill-solid mt-5">{nav.cta}</a>
        </nav>
      )}
    </header>
  )
}
