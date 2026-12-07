import Icon from './Icons.jsx'
import Mockup from './Mockup.jsx'
import { PHONE, whatsappMessage } from '../data.js'

const trust = [
  { icon: 'smartphone', label: 'Mobile-Friendly' },
  { icon: 'headset', label: 'Personal Support' },
  { icon: 'wallet', label: 'Affordable Packages' },
  { icon: 'shield', label: 'Safe & Reliable' },
]

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <div className="orb orb--violet" />
        <div className="orb orb--blue" />
        <div className="orb orb--cyan" />
        <div className="hero__beam" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <a href="#seminar" className="eyebrow eyebrow--glass" data-reveal>
            <span className="dot-pulse" />
            Uttar Pradesh ka apna Digital Growth Partner
            <Icon name="arrow-up-right" size={14} />
          </a>

          <h1 className="hero__title" data-reveal style={{ '--d': '70ms' }}>
            Aapka Institution,
            <span className="grad-text">Ab Digital India Ki</span>
            <em className="hero__serif">Pehchaan!</em>
          </h1>

          <p className="hero__sub" data-reveal style={{ '--d': '140ms' }}>
            College ho, School ho, Hospital ho ya Business – ab apni professional website banwayein
            <strong> SSG IT Solutions</strong> ke saath. Simple process, affordable budget aur personal
            support — gaon se lekar shehar tak.
          </p>

          <div className="hero__ctas" data-reveal style={{ '--d': '210ms' }}>
            <a href="#contact" className="btn btn-primary btn-lg">
              <Icon name="sparkles" size={18} /> Free Consultation
            </a>
            <a
              className="btn btn-wa btn-lg"
              href={whatsappMessage('Namaste SSG IT Solutions! Mujhe apni website ke liye jaankari chahiye.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" size={19} /> WhatsApp Now
            </a>
            <a href="#work" className="btn btn-ghost btn-lg">
              <Icon name="play" size={15} /> View Our Work
            </a>
          </div>

          <div className="hero__proof" data-reveal style={{ '--d': '265ms' }}>
            <strong>6</strong>
            <span>
              <b>Live client websites</b> — Raebareli · Lucknow · Kanpur · Greater Noida · Barabanki
            </span>
          </div>

          <div className="hero__trust" data-reveal style={{ '--d': '280ms' }}>
            {trust.map((t) => (
              <span key={t.label} className="trust-pill">
                <Icon name={t.icon} size={15} /> {t.label}
              </span>
            ))}
          </div>

          <div className="hero__call" data-reveal style={{ '--d': '340ms' }}>
            <span className="hero__call-avatars" aria-hidden="true">
              <span><Icon name="graduation-cap" size={15} /></span>
              <span><Icon name="hospital" size={15} /></span>
              <span><Icon name="store" size={15} /></span>
            </span>
            <p>
              Colleges, schools, hospitals aur local businesses ke liye
              <br />
              <a href="tel:+918953000895">
                <Icon name="phone" size={14} /> {PHONE}
              </a>{' '}
              par seedha baat karein
            </p>
          </div>
        </div>

        <div className="hero__visual" data-reveal style={{ '--d': '180ms' }}>
          <Mockup />
        </div>
      </div>
    </section>
  )
}
