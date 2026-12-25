import { useEffect } from 'react'
import { startLoop } from './lib/scroll'
import { DeviceCanvas } from './components/DeviceCanvas'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Problem } from './components/Problem'
import { Stage } from './components/Stage'
import { Specs } from './components/Specs'
import { Market } from './components/Market'
import { Team } from './components/Team'
import { Contact } from './components/Contact'

export default function App() {
  useEffect(startLoop, [])
  return (
    <>
      <DeviceCanvas />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Problem />
        <Stage />
        <Specs />
        <Market />
        <Team />
      </main>
      <Contact />
    </>
  )
}
