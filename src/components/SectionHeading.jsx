import Reveal from './Reveal.jsx'

export default function SectionHeading({ title, subtitle }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">{title}</h2>
      {subtitle && <p className="mt-4 text-base leading-relaxed text-forest/70">{subtitle}</p>}
    </Reveal>
  )
}
