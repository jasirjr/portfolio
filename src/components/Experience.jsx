import { Building2, MapPin, CalendarDays } from 'lucide-react'
import { experience as e } from '../data.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

export default function Experience() {
  return (
    <section id="experience" className="bg-forest text-cream">
      <div className="section">
        <div className="[&_p]:text-cream/70"><SectionHeading title="Professional experience" /></div>
        <div className="relative ml-3 border-l-2 border-olive pl-8 sm:ml-5 sm:pl-12">
          <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-4 border-forest bg-cream ring-2 ring-olive" />
          <Reveal>
            <h3 className="font-display text-2xl font-semibold sm:text-3xl">{e.role}</h3>
            <p className="mt-1 flex items-center gap-2 text-lg text-cream/90"><Building2 size={18} className="text-[#BCC98A]" />{e.company}</p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream/70">
              <span className="flex items-center gap-2"><CalendarDays size={15} />{e.duration}</span>
              <span className="flex items-center gap-2"><MapPin size={15} />{e.location}</span>
            </div>
            <ul className="mt-8 space-y-4">
              {e.points.map((p, i) => (
                <li key={i} className="flex gap-3 leading-relaxed text-cream/85">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#BCC98A]" />{p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
