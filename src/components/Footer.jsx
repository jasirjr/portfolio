import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data.js'

export default function Footer() {
  const links = [[Github, 'GitHub', profile.github], [Linkedin, 'LinkedIn', profile.linkedin], [Mail, 'Email', `mailto:${profile.email}`]]
  return (
    <footer className="border-t border-cream/10 bg-forest text-cream">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 text-center sm:px-8 md:flex-row md:text-left">
        <div>
          <p className="font-display text-lg font-semibold">JASIR A</p>
          <p className="text-sm text-cream/70">Software Engineer | Full Stack Developer</p>
          <p className="mt-2 text-sm italic text-cream/60">&ldquo;Designed and developed with passion.&rdquo;</p>
        </div>
        <div className="flex flex-col items-center gap-3 md:items-end">
          <div className="flex gap-3">
            {links.map(([Icon, label, href]) => (
              <a key={label} href={href} aria-label={label} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="rounded-full border border-cream/25 p-2.5 transition hover:border-olive hover:bg-olive"><Icon size={16} /></a>
            ))}
          </div>
          <p className="text-xs text-cream/60">&copy; {new Date().getFullYear()} Jasir A. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
