import { ArrowRight, Download, Github, Linkedin, MapPin, Mail } from 'lucide-react'
import { profile, heroTech } from '../data.js'

function CodeCard() {
  const k = 'text-[#BCC98A]', s = 'text-[#F5F3E8]', c = 'text-cream/45'
  return (
    <div className="rounded-2xl bg-forest shadow-2xl shadow-forest/25 ring-1 ring-forest">
      <div className="flex items-center gap-2 border-b border-cream/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-cream/30" /><span className="h-3 w-3 rounded-full bg-cream/30" /><span className="h-3 w-3 rounded-full bg-olive" />
        <span className="ml-3 font-mono text-xs text-cream/60">jasir.config.js</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 text-cream/90 sm:text-sm">
{`const `}<span className={k}>developer</span>{` = {
  name: `}<span className={s}>'Jasir A'</span>{`,
  role: `}<span className={s}>'Software Engineer'</span>{`,
  stack: [`}<span className={s}>'React'</span>{`, `}<span className={s}>'Bun.js'</span>{`, `}<span className={s}>'Python'</span>{`],
  databases: [`}<span className={s}>'MySQL'</span>{`],
  deploy: [`}<span className={s}>'Docker'</span>{`, `}<span className={s}>'Linux'</span>{`],
  clients: [`}<span className={s}>'ICF'</span>{`, `}<span className={s}>'SAIL Durgapur'</span>{`,
            `}<span className={s}>'TTDC'</span>{`],
  metersMonitored: `}<span className={k}>300</span>{`+,
  openToWork: `}<span className={k}>true</span>{`, `}<span className={c}>// remote & Chennai</span>{`
}`}<span className="caret ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-cream/80" />
      </pre>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 sm:px-8 md:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-28">
        <div>
          <p className="badge"><span className="h-2 w-2 rounded-full bg-olive" />{profile.title}</p>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl xl:text-6xl">
            Building Practical Software Solutions That Connect Technology With the Real World.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-forest/75">
            Full Stack Developer with 1+ year of experience building web applications, REST APIs, real-time dashboards, and industrial software solutions.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">{heroTech.map((t) => <span key={t} className="badge">{t}</span>)}</div>
          <p className="mt-5 flex items-center gap-2 text-sm text-forest/70"><MapPin size={16} className="text-olive" />{profile.location}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">Explore My Projects <ArrowRight size={16} /></a>
            <a href="#contact" className="btn btn-outline"><Mail size={16} />Let&apos;s Connect</a>
            <a href={profile.resume} download="Jasir-A-Resume.pdf" className="btn btn-outline"><Download size={16} />Download Resume</a>
          </div>
          <div className="mt-8 flex gap-3">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full border border-forest/20 p-3 text-forest transition hover:border-olive hover:bg-olive hover:text-white"><Github size={18} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full border border-forest/20 p-3 text-forest transition hover:border-olive hover:bg-olive hover:text-white"><Linkedin size={18} /></a>
          </div>
        </div>
        <CodeCard />
      </div>
    </section>
  )
}
