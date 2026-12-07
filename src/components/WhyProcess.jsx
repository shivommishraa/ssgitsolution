import Icon from './Icons.jsx'
import { whyUs, process, PHONE, whatsappMessage } from '../data.js'

export function WhyUs() {
  return (
    <section className="section why" id="why">
      <div className="container">
        <header className="sec-head" data-reveal>
          <span className="eyebrow">
            <Icon name="shield" size={15} /> Why Choose Us
          </span>
          <h2 className="h2">
            Kyun Institutions Chunte Hain <span className="grad-text">SSG IT Solutions</span>?
          </h2>
          <p>
            Hum sirf website nahi banate — hum aapke institution ki digital pehchaan banate hain, aur uske
            baad bhi saath rehte hain.
          </p>
        </header>

        <div className="why__grid">
          {whyUs.map((w, i) => (
            <article
              key={w.title}
              className="why-card"
              style={{ '--d': `${i * 60}ms` }}
              data-reveal
            >
              <span className="why-card__ico">
                <Icon name={w.icon} size={22} />
              </span>
              <h3>{w.title}</h3>
              <p>{w.desc}</p>
            </article>
          ))}
        </div>

        <div className="why__banner" data-reveal>
          <div className="why__banner-copy">
            <span className="why__banner-ico">
              <Icon name="headset" size={22} />
            </span>
            <div>
              <strong>“Website ban gayi, ab aage ka kya?”</strong>
              <p>
                Ghabrayein nahi. Hum aapko domain, hosting, Google listing aur website chalane ki training
                bhi dete hain — simple Hindi mein.
              </p>
            </div>
          </div>
          <div className="why__banner-actions">
            <a href="tel:+918953000895" className="btn btn-dark">
              <Icon name="phone" size={16} /> {PHONE}
            </a>
            <a
              className="btn btn-primary"
              href={whatsappMessage('Namaste! Mujhe website ke baare mein kuch sawaal poochhne hain.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" size={17} /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Process() {
  return (
    <section className="section process" id="process">
      <div className="container">
        <header className="sec-head" data-reveal>
          <span className="eyebrow">
            <Icon name="zap" size={15} /> Our Working Process
          </span>
          <h2 className="h2">
            Ekdum Simple — <span className="grad-text">4 Easy Steps</span>
          </h2>
          <p>
            Pehli baar website banwa rahe hain? Koi tension nahi. Hum aapko har step par saath rakhte hain,
            bilkul aasaan bhasha mein.
          </p>
        </header>

        <div className="process__grid">
          <div className="process__line" aria-hidden="true" />
          {process.map((p, i) => (
            <article key={p.step} className="step" style={{ '--d': `${i * 90}ms` }} data-reveal>
              <div className="step__top">
                <span className="step__num">{p.step}</span>
                <span className="step__ico">
                  <Icon name={p.icon} size={22} />
                </span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </article>
          ))}
        </div>

        <div className="process__note" data-reveal>
          <Icon name="clock" size={16} />
          <span>
            Average timeline: <strong>7–15 din</strong> — aapke content aur approvals par depend karta hai.
          </span>
          <a href="#contact">
            Start karein <Icon name="arrow-right" size={15} />
          </a>
        </div>
      </div>
    </section>
  )
}
