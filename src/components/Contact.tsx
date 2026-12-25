import { useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { contact } from '../content'
import { GradientSurface } from './GradientSurface'

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT as string | undefined
const f = contact.form

function Wordmark() {
  const box = useRef<HTMLDivElement>(null)
  const text = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const fit = () => {
      const el = text.current!
      el.style.fontSize = '100px'
      el.style.fontSize = `${(100 * box.current!.clientWidth) / el.getBoundingClientRect().width}px`
    }
    fit()
    document.fonts.ready.then(fit)
    const ro = new ResizeObserver(fit)
    ro.observe(box.current!)
    return () => ro.disconnect()
  }, [])
  return (
    <div ref={box} aria-hidden className="overflow-hidden">
      <span ref={text} className="inline-block whitespace-nowrap font-display font-bold leading-none tracking-[-0.045em]">{contact.wordmark}</span>
    </div>
  )
}

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mail' | 'error'>('idle')

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (!ENDPOINT) {
      const body = `${data.get('message')}\n\n${f.org}: ${data.get('org')}\n${f.email}: ${data.get('email')}`
      location.href = `mailto:${contact.email}?subject=${encodeURIComponent(contact.title)}&body=${encodeURIComponent(body)}`
      return setStatus('mail')
    }
    setStatus('sending')
    try {
      const r = await fetch(ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!r.ok) throw new Error(String(r.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const message = { idle: '', sending: '', sent: f.sent, mail: f.mailOpened, error: f.error }[status]

  return (
    <footer id="iletisim" className="relative z-10 overflow-hidden border-t border-line bg-ground">
      <GradientSurface />
      <div className="wrap relative pb-8 pt-28 lg:pt-40">
        <div className="grid gap-14 lg:grid-cols-[5fr_6fr] lg:gap-24">
          <div className="flex flex-col">
            <h2 className="h2">{contact.title}</h2>
            <p className="mt-6 max-w-[42ch] text-[17px] text-[#cfccc9]">{contact.body}</p>
            <address className="mt-10 space-y-2 not-italic lg:mt-auto">
              <p>{contact.place}</p>
              <p><a className="underline decoration-ink/40 underline-offset-4 hover:decoration-ink" href={`mailto:${contact.email}`}>{contact.email}</a></p>
              <p><a className="underline decoration-ink/40 underline-offset-4 hover:decoration-ink" href={contact.site.href} target="_blank" rel="noreferrer">{contact.site.label}</a></p>
            </address>
          </div>
          <form onSubmit={submit} className="space-y-5 rounded-card border border-line-strong bg-ground/75 p-6 backdrop-blur-xl sm:p-9">
            <label className="block"><span className="mb-2 block text-[15px]">{f.email}</span><input className="field" type="email" name="email" autoComplete="email" required /></label>
            <label className="block"><span className="mb-2 block text-[15px]">{f.org}</span><input className="field" type="text" name="org" autoComplete="organization" required /></label>
            <label className="block"><span className="mb-2 block text-[15px]">{f.message}</span><textarea className="field block resize-y" name="message" rows={4} required /></label>
            <button className="pill pill-solid w-full disabled:opacity-60" disabled={status === 'sending'}>
              {status === 'sending' ? f.sending : ENDPOINT ? f.submit : f.submitMail}
            </button>
            <p role="status" className={message ? 'text-[15px]' : 'sr-only'}>{message}</p>
          </form>
        </div>
        <div className="mt-24 lg:mt-36"><Wordmark /></div>
        <p className="mt-6 max-w-[90ch] text-[14px] text-[#b9b7ba]">{contact.legal}</p>
      </div>
    </footer>
  )
}
