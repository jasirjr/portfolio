import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data.js'

export default function Navbar({ active }) {
  const [open, setOpen] = useState(false)
  const link = (id, label, mobile) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={() => setOpen(false)}
      aria-current={active === id ? 'page' : undefined}
      className={`relative text-sm font-medium transition-colors ${
        active === id ? 'text-white' : 'text-cream/70 hover:text-white'
      } ${mobile ? 'block py-3' : 'py-1 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-cream after:transition-all after:duration-300 ' + (active === id ? 'after:w-full' : 'after:w-0 hover:after:w-full')}`}
    >
      {label}
    </a>
  )
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-forest/95 shadow-lg shadow-forest/10 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="#home" className="font-display text-lg font-semibold tracking-wide text-cream">JASIR A</a>
        <div className="hidden items-center gap-7 lg:flex">{navLinks.map(([id, l]) => link(id, l))}</div>
        <button
          className="rounded-md p-2 text-cream lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-cream/10 bg-forest px-5 pb-4 lg:hidden">{navLinks.map(([id, l]) => link(id, l, true))}</div>
      )}
    </header>
  )
}
