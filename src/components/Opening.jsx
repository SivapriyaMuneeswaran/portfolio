import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/portfolio'
import { BlurFade } from './magicui/BlurFade'
import { ShimmerButton } from './magicui/ShimmerButton'

const navItems = [
  { href: '#work', label: 'Work' },
  { href: '#compare', label: 'Compare' },
  { href: '#index', label: 'Index' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export default function Opening() {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return
    closeRef.current?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const closeMenu = () => {
    setMenuOpen(false)
    toggleRef.current?.focus()
  }

  return (
    <section id="hero" className="ts-spectrum" aria-label="Introduction">
      <nav className="ts-nav" aria-label="Primary">
        <a href="#hero" rel="home" className="ts-nav-home">
          {profile.name}
        </a>

        <div className="ts-nav-links">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="ts-nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-sheet"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span>Menu</span>
          <span className="ts-nav-toggle-lines" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-nav-sheet"
          className="ts-nav-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="ts-nav-sheet-top">
            <span>{profile.name}</span>
            <button
              ref={closeRef}
              type="button"
              className="ts-nav-sheet-close"
              onClick={closeMenu}
              aria-label="Close menu"
            >
              Close
            </button>
          </div>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}

      <BlurFade className="title" delay={0.05} duration={0.5} offset={14}>
        <h1>{profile.name}</h1>
      </BlurFade>

      <BlurFade className="context" delay={0.14} duration={0.5} offset={12}>
        <p>
          Software developer in Madurai building Python, React, Django, and IoT systems. B.E. Computer Science, class of 2026.
        </p>
      </BlurFade>

      <div className="work" aria-hidden="true">
        <picture>
          <source media="(max-width: 760px)" srcSet="./images/spectrum-phone.webp" />
          <img
            src="./images/spectrum-wide.webp"
            alt=""
            width="2560"
            height="1600"
            loading="eager"
          />
        </picture>
      </div>

      <BlurFade className="action" delay={0.22} duration={0.5} offset={10}>
        <ShimmerButton href="#work">
          View selected work
        </ShimmerButton>
        <div className="hero-sub-action">
          Open to entry-level roles ·{' '}
          <a href={profile.cvHref} download={profile.cvFilename}>
            Download CV (PDF)
          </a>
        </div>
      </BlurFade>
    </section>
  )
}
