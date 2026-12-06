import { Check } from 'lucide-react'
import { projects } from '../data.js'
import { visuals } from './ProjectVisuals.jsx'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

export default function Projects() {
  return (
    <section id="projects" className="bg-neutral">
      <div className="section">
        <SectionHeading title="Featured projects" subtitle="Industrial and government software, built and deployed for real clients." />
        <div className="space-y-8">
          {projects.map((p) => {
            const Visual = visuals[p.id]
            return (
              <Reveal key={p.id} className="card group overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-olive/40 hover:shadow-2xl hover:shadow-forest/10">
                <div className="grid lg:grid-cols-[1fr_1.2fr]">
                  <Visual />
                  <div className="p-7 sm:p-9">
                    <h3 className="font-display text-2xl font-semibold leading-snug">{p.title}</h3>
                    <div className="mt-4 flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="badge">{t}</span>)}</div>
                    <ul className="mt-6 space-y-3">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex gap-3 text-[15px] leading-relaxed text-forest/80">
                          <Check size={18} className="mt-0.5 shrink-0 text-olive" />{pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
