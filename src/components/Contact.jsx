import { Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react'
import { profile } from '../data.js'
import Reveal from './Reveal.jsx'

export default function Contact() {
  const rows = [
    [Mail, 'Email', profile.email, `mailto:${profile.email}`],
    [Phone, 'Phone', profile.phone, profile.phoneHref],
    [MapPin, 'Location', profile.location, null],
  ]
  return (
    <section id="contact" className="bg-forest text-cream">
      <div className="section">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">Let&apos;s Build Something Great Together.</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-cream/75">
              I&apos;m open to Software Engineer and Full Stack Developer opportunities, including remote and Chennai-based roles.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="btn bg-cream text-forest hover:bg-white"><Mail size={16} />Email me</a>
              <a href={profile.phoneHref} className="btn border border-cream/30 text-cream hover:border-olive hover:bg-olive"><Phone size={16} />Call</a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn border border-cream/30 text-cream hover:border-olive hover:bg-olive"><Github size={16} />GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn border border-cream/30 text-cream hover:border-olive hover:bg-olive"><Linkedin size={16} />LinkedIn</a>
            </div>
          </Reveal>
          <Reveal delay={100} className="space-y-4">
            {rows.map(([Icon, label, value, href]) => {
              const inner = (
                <>
                  <span className="rounded-xl bg-olive p-3"><Icon size={20} /></span>
                  <span><span className="block text-xs text-cream/60">{label}</span><span className="break-all font-medium">{value}</span></span>
                </>
              )
              const cls = 'flex items-center gap-4 rounded-2xl border border-cream/15 bg-cream/5 p-5 transition'
              return href
                ? <a key={label} href={href} className={`${cls} hover:border-cream/40 hover:bg-cream/10`}>{inner}</a>
                : <div key={label} className={cls}>{inner}</div>
            })}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
