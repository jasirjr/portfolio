import { about } from '../data.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

export default function About() {
  return (
    <section id="about" className="bg-neutral">
      <div className="section">
        <SectionHeading title="About me" />
        <Reveal className="card max-w-3xl space-y-5 p-7 text-base leading-relaxed text-forest/80 sm:p-10 sm:text-lg">
          {about.map((p) => <p key={p}>{p}</p>)}
        </Reveal>
      </div>
    </section>
  )
}
