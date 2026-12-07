import { GraduationCap, MapPin } from 'lucide-react'
import { education } from '../data.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

export default function Education() {
  return (
    <section id="education" className="bg-neutral">
      <div className="section">
        <SectionHeading title="Education" />

        <div className="mx-auto flex max-w-3xl flex-col gap-5">

          {education.map((ed, index) => (
            <Reveal
              key={`${ed.degree}-${index}`}
              className="card flex flex-col gap-5 p-7 sm:flex-row sm:items-start sm:p-9"
            >
              <span className="w-fit rounded-2xl bg-forest p-4 text-cream">
                <GraduationCap size={28} />
              </span>

              <div className="flex-1">
                <h3 className="font-display text-xl font-semibold sm:text-2xl">
                  {ed.degree}
                </h3>

                <p className="mt-1 text-lg text-forest/80">
                  {ed.school}
                </p>

                <p className="mt-2 flex items-center gap-2 text-sm text-forest/65">
                  <MapPin size={15} className="text-olive" />
                  {ed.place}
                </p>
              </div>

              <span className="badge w-fit">
                {ed.year}
              </span>

            </Reveal>
          ))}

        </div>
      </div>
    </section>
  )
}