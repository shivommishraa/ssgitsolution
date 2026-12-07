import { useEffect, useState } from 'react'
import Icon from './Icons.jsx'
import { navLinks, PHONE, PHONE_HREF, EMAIL_HREF, EMAIL, whatsappMessage } from '../data.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16)
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open)
    return () => document.body.classList.remove('no-scroll')
  }, [open])

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <p className="topbar__note">
            <span className="dot-pulse" aria-hidden="true" />
            <strong>Free AI &amp; Computer Awareness Seminar</strong> — schools &amp; colleges ke liye
            <a href="#seminar"> details dekhein</a>
          </p>
          <div className="topbar__links">
            <a href={EMAIL_HREF}>
              <Icon name="mail" size={14} /> {EMAIL}
            </a>
            <a href={PHONE_HREF}>
              <Icon name="phone" size={14} /> {PHONE}
            </a>
          </div>
        </div>
      </div>

      <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
        <div className="container nav__inner">
          <a href="#home" className="brand" onClick={() => setOpen(false)} aria-label="SSG IT Solutions home">
            <span className="brand__mark" aria-hidden="true">
              <span>SSG</span>
            </span>
            <span className="brand__text">
              <strong>SSG IT Solutions</strong>
              <small>Digital partner for UP</small>
            </span>
          </a>

          <nav className="nav__menu" aria-label="Main navigation">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <div className="nav__menu-extra">
              <a className="btn btn-wa btn-sm" href={whatsappMessage('Namaste SSG IT Solutions! Mujhe website ke baare mein jaankari chahiye.')} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" size={18} /> WhatsApp Now
              </a>
              <a className="nav__menu-phone" href={PHONE_HREF}>
                <Icon name="phone" size={16} /> {PHONE}
              </a>
            </div>
          </nav>

          <div className="nav__actions">
            <a className="nav__call" href={PHONE_HREF}>
              <span className="nav__call-icon">
                <Icon name="phone" size={16} />
              </span>
              <span>
                <small>Free Consultation</small>
                <strong>{PHONE}</strong>
              </span>
            </a>
            <a
              className="btn btn-primary btn-sm nav__cta"
              href={whatsappMessage('Namaste! Mujhe apni website ke liye free consultation chahiye.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Started <Icon name="arrow-right" size={16} />
            </a>
            <button
              className="nav__burger"
              type="button"
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <Icon name={open ? 'x' : 'menu'} size={24} />
            </button>
          </div>
        </div>
        <div className="nav__progress" style={{ transform: `scaleX(${progress / 100})` }} />
      </header>

      <div className={`mobile-sheet ${open ? 'is-open' : ''}`}>
        <nav aria-label="Mobile navigation">
          {navLinks.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {l.label}
              <Icon name="arrow-up-right" size={18} />
            </a>
          ))}
        </nav>
        <div className="mobile-sheet__cta">
          <a href={PHONE_HREF} className="btn btn-primary" onClick={() => setOpen(false)}>
            <Icon name="phone" size={18} /> Call {PHONE}
          </a>
          <a
            className="btn btn-wa"
            href={whatsappMessage('Namaste! Mujhe apni website ke baare mein baat karni hai.')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            <Icon name="whatsapp" size={18} /> WhatsApp Now
          </a>
        </div>
        <p className="mobile-sheet__note">College • School • Hospital • Business — sab ke liye websites</p>
      </div>
    </>
  )
}
