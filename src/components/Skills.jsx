import { Code2, Layout, Server, Database, Container, ShieldCheck } from 'lucide-react'
import { SiJavascript, SiTypescript, SiPython, SiPhp, SiMysql, SiHtml5, SiCss, SiReact, SiTailwindcss, SiDocker, SiLinux, SiGit, SiPostman } from 'react-icons/si'
import { skills } from '../data.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

const groupIcons = { Code2, Layout, Server, Database, Container, ShieldCheck }
const techIcons = {
  JavaScript: SiJavascript, TypeScript: SiTypescript, Python: SiPython, PHP: SiPhp, MySQL: SiMysql,
  HTML5: SiHtml5, CSS3: SiCss, 'React.js': SiReact, 'Tailwind CSS': SiTailwindcss,
  Docker: SiDocker, Linux: SiLinux, Git: SiGit, Postman: SiPostman,
}

export default function Skills() {
  return (
    <section id="skills">
      <div className="section">
        <SectionHeading title="Technical skills" subtitle="The languages, frameworks and tools I use to build and ship software." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, i) => {
            const Icon = groupIcons[g.icon]
            return (
              <Reveal key={g.group} delay={(i % 3) * 80} className="card group p-6 transition duration-300 hover:-translate-y-1 hover:border-olive/40 hover:shadow-xl hover:shadow-olive/10">
                <div className="mb-5 flex items-center gap-3">
                  <span className="rounded-xl bg-forest p-2.5 text-cream transition group-hover:bg-olive"><Icon size={20} /></span>
                  <h3 className="font-display text-lg font-semibold">{g.group}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((t) => {
                    const TI = techIcons[t]
                    return <span key={t} className="badge">{TI && <TI className="text-olive" size={14} />}{t}</span>
                  })}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
