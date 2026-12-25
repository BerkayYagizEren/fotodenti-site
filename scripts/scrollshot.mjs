// Kullanım: npm run dev -- --port 5180, ardından npm run shots
// Masaüstü, mobil ve azaltılmış hareket modlarını paralel gezer; taşma ve konsol hatalarını raporlar.
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const URL = process.env.URL ?? 'http://localhost:5180'
const only = process.argv[2]
mkdirSync('shots', { recursive: true })
const STAGE = [0.02, 0.12, 0.33, 0.43, 0.46, 0.53, 0.64, 0.72, 0.86, 0.96]
const launch = () => chromium.launch({ args: ['--use-angle=metal', '--enable-gpu'] }).catch(() => chromium.launch({ channel: 'chrome' }))
const browser = await launch()

async function run(name, viewport, extra = {}) {
  const page = await browser.newPage({ viewport, ...extra })
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1500)
  const shot = (n) => page.screenshot({ path: `shots/${name}-${n}.jpg`, type: 'jpeg', quality: 80 })
  const to = async (y) => { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(450) }
  await shot('00-hero')
  const m = await page.evaluate(() => {
    const top = (s) => document.querySelector(s).getBoundingClientRect().top + scrollY
    const st = document.querySelector('#mekanizma')
    return {
      stage: top('#mekanizma'), stageH: st.offsetHeight - innerHeight, end: document.documentElement.scrollHeight - innerHeight,
      s: ['#klinik-etki', '#donanim', '#pazar', '#ekip', '#iletisim'].map((q) => [q.slice(1), top(q), document.querySelector(q).offsetHeight]),
    }
  })
  for (const p of STAGE) { await to(m.stage + m.stageH * p); await shot(`stage-${String(p * 100).padStart(2, '0').slice(0, 2)}`) }
  await to(m.stage + m.stageH + viewport.height * 0.5); await shot('stage-apron')
  for (const [id, y, h] of m.s)
    for (let i = 0; i * viewport.height * 0.9 < h; i++) { await to(Math.min(m.end, y + i * viewport.height * 0.9)); await shot(`${id}-${i}`) }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  console.log(name, { overflow, errors })
  await page.close()
}

const jobs = {
  desktop: () => run('desktop', { width: 1440, height: 900 }),
  mobile: () => run('mobile', { width: 390, height: 844 }, { isMobile: true, hasTouch: true }),
  reduced: () => run('reduced', { width: 1440, height: 900 }, { reducedMotion: 'reduce' }),
}
await Promise.all(Object.entries(jobs).filter(([k]) => !only || k === only).map(([, f]) => f()))
await browser.close()
