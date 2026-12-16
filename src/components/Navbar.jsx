import { useRef, useState } from 'react'

const links = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  function dismiss(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      toggle.current.focus()
    }
  }

  return (
    <header className="site-header" onKeyDown={dismiss}>
      <div className="shell header-inner">
        <a className="wordmark" href="#home" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">A<span>/</span>A</span>
          <span>Aaryan Awasthi</span>
        </a>
        <button className="menu-toggle" ref={toggle} aria-controls="site-navigation"
          aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'} <span aria-hidden="true">{open ? '−' : '+'}</span>
        </button>
        <nav id="site-navigation" className={open ? 'site-nav is-open' : 'site-nav'} aria-label="Main">
          {links.map(({ label, href }) => (
            <a href={href} key={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="mobile-contact" href="#contact" onClick={() => setOpen(false)}>Contact <span className="arrow arrow-up-right" aria-hidden="true" /></a>
        </nav>
        <a className="header-contact" href="#contact">Let’s talk <span className="arrow arrow-up-right" aria-hidden="true" /></a>
      </div>
    </header>
  )
}
