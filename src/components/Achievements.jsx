import { Briefcase, Gauge, Power, Rocket } from 'lucide-react'
import { achievements } from '../data.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

const icons = { Briefcase, Gauge, Power, Rocket }

export default function Achievements() {
  return (
    <section id="achievements">
      <div className="section">
        <SectionHeading title="Key achievements" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((a, i) => {
            const Icon = icons[a.icon]
            return (
              <Reveal
                key={a.label}
                delay={i * 80}
                className={`rounded-2xl p-7 transition duration-300 hover:-translate-y-1 ${
                  a.featured ? 'bg-forest text-cream shadow-xl shadow-forest/20 lg:scale-105' : 'card hover:border-olive/40 hover:shadow-lg'
                }`}
              >
                <Icon size={22} className={a.featured ? 'text-[#BCC98A]' : 'text-olive'} />
                <p className={`mt-5 font-display font-semibold leading-none ${a.featured ? 'text-6xl' : 'text-4xl'}`}>{a.big}</p>
                <p className={`mt-2 text-sm font-semibold ${a.featured ? 'text-[#BCC98A]' : 'text-olive'}`}>{a.label}</p>
                <p className={`mt-3 text-sm leading-relaxed ${a.featured ? 'text-cream/80' : 'text-forest/70'}`}>{a.text}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
