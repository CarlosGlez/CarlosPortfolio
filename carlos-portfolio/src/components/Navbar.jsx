import { useState, useEffect } from 'react'
import { useLang } from '../context/LangContext'
import { content } from '../data/content'

export default function Navbar() {
  const { lang, toggle } = useLang()
  const t = content[lang].nav
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: t.about, href: '#about' },
    { label: t.skills, href: '#skills' },
    { label: t.projects, href: '#projects' },
    { label: t.education, href: '#education' },
    { label: t.contact, href: '#contact' },
  ]

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="wrap nav-inner">
          <a className="nav-logo" href="#top">carlos.gz</a>

          <ul className="nav-links">
            {links.map(l => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
            <li>
              <button className="lang-btn" onClick={toggle} aria-label="Toggle language">
                {lang === 'en' ? 'ES' : 'EN'}
              </button>
            </li>
          </ul>

          <button
            className={`hamburger${menuOpen ? ' open' : ''}`}
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {links.map(l => (
          <a key={l.href} href={l.href} onClick={closeMenu}>{l.label}</a>
        ))}
        <button className="lang-btn mobile-lang" onClick={() => { toggle(); closeMenu() }}>
          {lang === 'en' ? 'Español' : 'English'}
        </button>
      </div>
    </>
  )
}
