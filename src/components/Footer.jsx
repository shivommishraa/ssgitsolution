import Icon from './Icons.jsx'
import { EMAIL, EMAIL_HREF, PHONE, PHONE_HREF, navLinks, whatsappMessage } from '../data.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <a href="#home" className="brand">
            <span className="brand__mark" aria-hidden="true">
              <span>SSG</span>
            </span>
            <span className="brand__text">
              <strong>SSG IT Solutions</strong>
              <small>Digital partner for UP</small>
            </span>
          </a>
          <p>
            Uttar Pradesh ke colleges, schools, hospitals aur local businesses ke liye professional
            websites — affordable budget mein, personal support ke saath.
          </p>
          <a
            className="footer__wa"
            href={whatsappMessage('Namaste SSG IT Solutions!')}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" size={17} /> Chat on WhatsApp
          </a>
        </div>

        <div className="footer__col">
          <h4>Quick Links</h4>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <a href="#pricing">Packages</a>
        </div>

        <div className="footer__col">
          <h4>Services</h4>
          <a href="#college">College Websites</a>
          <a href="#services">School Websites</a>
          <a href="#services">Hospital &amp; Clinic Websites</a>
          <a href="#services">Grocery &amp; Supermarket</a>
          <a href="#services">Business Websites</a>
          <a href="#services">Custom Web Applications</a>
        </div>

        <div className="footer__col footer__col--contact">
          <h4>Contact</h4>
          <a href={PHONE_HREF}>
            <Icon name="phone" size={15} /> {PHONE}
          </a>
          <a href={EMAIL_HREF}>
            <Icon name="mail" size={15} /> {EMAIL}
          </a>
          <span>
            <Icon name="map-pin" size={15} /> Uttar Pradesh, India
          </span>
          <span>
            <Icon name="clock" size={15} /> Mon–Sat, 9 AM – 8 PM
          </span>
          <a href="#seminar" className="footer__seminar">
            <Icon name="graduation-cap" size={15} /> Free AI Seminar — Book karein
          </a>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} SSG IT Solutions. All rights reserved.</p>
        <p className="footer__made">
          <Icon name="heart" size={13} /> Made in Uttar Pradesh, for Uttar Pradesh
        </p>
        <a href="#home" className="footer__top-link">
          Top <Icon name="arrow-up-right" size={14} />
        </a>
      </div>
    </footer>
  )
}
