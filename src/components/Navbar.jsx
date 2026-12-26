import { useEffect, useRef, useState } from 'react'
import { FiDownload, FiMenu, FiX } from 'react-icons/fi'
import { profile } from '../data/portfolio'

const navLinks = [
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('hero')
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      let current = 'hero'
      for (const link of navLinks) {
        const el = document.getElementById(link.id)
        if (!el) continue
        const docTop = el.getBoundingClientRect().top + window.scrollY
        if (window.scrollY >= docTop - 160) {
          current = link.id
        }
      }
      setActive(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className={`topbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="topbar-inner">
        <a href="#hero" className="brand-link" rel="home">
          <span className="brand-mark" aria-hidden="true">SB</span>
          <span>{profile.name}</span>
        </a>

        <nav className="topbar-nav" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={active === link.id ? 'is-active' : ''}
              aria-current={active === link.id ? 'location' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="topbar-actions">
          <a
            href={profile.cvHref}
            download={profile.cvFilename}
            className="btn-solid topbar-cv"
          >
            <FiDownload aria-hidden="true" />
            <span>Download CV</span>
          </a>

          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-bento-drawer"
            aria-label="Open navigation menu"
            onClick={() => setOpen(true)}
          >
            <span>Menu</span>
            <FiMenu aria-hidden="true" />
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-bento-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="mobile-drawer-head">
            <span className="brand-link" style={{ color: '#fafafa' }}>
              <span className="brand-mark" aria-hidden="true">SB</span>
              <span>{profile.name}</span>
            </span>
            <button
              ref={closeRef}
              type="button"
              className="mobile-drawer-close"
              onClick={() => {
                setOpen(false)
                toggleRef.current?.focus()
              }}
              aria-label="Close navigation menu"
            >
              <FiX aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 4 }} />
              Close
            </button>
          </div>

          <div className="mobile-drawer-links">
            <a href="#hero" onClick={() => setOpen(false)}>Home</a>
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={profile.cvHref}
              download={profile.cvFilename}
              onClick={() => setOpen(false)}
            >
              Download CV (PDF)
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
