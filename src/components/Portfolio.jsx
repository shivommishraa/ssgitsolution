import { useMemo, useState } from 'react'
import Icon from './Icons.jsx'
import { portfolio } from '../data.js'

const shots = {
  'Bhagwan Das Inter College': { img: '/images/campus.jpg', emoji: '🎓' },
  'New SKY Model Public Inter College': { img: '/images/school.jpg', emoji: '🏫' },
  'SSG Hyper Mart': { img: '/images/grocery.jpg', emoji: '🛒' },
  'Career Alfa': { img: '/images/teachers.jpg', emoji: '📚' },
  'AURA Clinic': { img: '/images/hospital.jpg', emoji: '🩺' },
  'Maa Durga Sewa Samiti': { img: '/images/samiti.jpg', emoji: '🪔' },
}

const filters = ['All', 'Education', 'Healthcare', 'Commerce', 'Community']

export default function Portfolio() {
  const [active, setActive] = useState('All')

  const items = useMemo(
    () => (active === 'All' ? portfolio : portfolio.filter((p) => p.category === active)),
    [active]
  )

  return (
    <section className="section work" id="work">
      <div className="work__bg" aria-hidden="true">
        <div className="orb orb--violet work__orb-a" />
        <div className="orb orb--blue work__orb-b" />
      </div>

      <div className="container">
        <header className="sec-head sec-head--light" data-reveal>
          <span className="eyebrow eyebrow--glass">
            <Icon name="award" size={15} /> Our Real Work
          </span>
          <h2 className="h2">
            Live Projects, <span className="grad-text">Real Results</span>
          </h2>
          <p>
            Yeh koi demo templates nahi hain — yeh websites humne banayi hain aur yeh aaj bhi live hain.
            Har project par click karke khud dekh sakte hain.
          </p>
        </header>

        <div className="work__filters" role="tablist" aria-label="Portfolio categories" data-reveal>
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={active === f}
              className={`chip ${active === f ? 'is-active' : ''}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className={`work__grid ${items.length < 2 ? 'is-single' : ''}`}>
          {items.map((p, i) => {
            const shot = shots[p.name] || {}
            return (
              <article
                key={p.name}
                className={`work-card ${i === 0 ? 'work-card--lead' : ''} ${
                  active === 'All' && i === items.length - 1 ? 'work-card--lead' : ''
                }`}
                style={{ '--accent': p.accent, '--d': `${i * 70}ms` }}
              >
                <a
                  className="work-card__frame"
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${p.name} — live website kholein`}
                >
                  <div className="work-card__chrome">
                    <span className="work-card__dots" aria-hidden="true">
                      <i /> <i /> <i />
                    </span>
                    <span className="work-card__url">
                      <Icon name="lock" size={10} /> {p.domain}
                    </span>
                    <Icon name="arrow-up-right" size={14} className="work-card__open-ico" />
                  </div>

                  <div className="work-card__shot">
                    <img src={shot.img} alt={`${p.name} website preview`} loading="lazy" />
                    <div className="work-card__scrim" aria-hidden="true" />
                    <div className="work-card__mini" aria-hidden="true">
                      <div className="mini-nav">
                        <span className="mini-logo">{p.initial}</span>
                        <span className="mini-links">
                          <i /><i /><i />
                        </span>
                        <span className="mini-cta">Apply</span>
                      </div>
                      <div className="mini-hero">
                        <span className="mini-pill">{shot.emoji} {p.type}</span>
                        <strong>{p.name}</strong>
                        <span className="mini-bars"><i /><i /></span>
                      </div>
                    </div>
                    <span className="work-card__visit">
                      <Icon name="globe" size={15} /> Live Website Dekhein
                    </span>
                  </div>
                </a>

                <div className="work-card__body">
                  <div className="work-card__head">
                    <span className="work-card__type">{p.type}</span>
                    <span className="work-card__live">
                      <span className="dot-pulse" /> Live
                    </span>
                  </div>
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                  {p.facts?.length ? (
                    <dl className="work-card__facts">
                      {p.facts.map((f) => (
                        <div key={f.label}>
                          <dt>{f.label}</dt>
                          <dd>{f.value}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                  <div className="work-card__foot">
                    <div className="work-card__tags">
                      {p.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <a className="work-card__link" href={p.url} target="_blank" rel="noopener noreferrer">
                      Visit <Icon name="arrow-up-right" size={15} />
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <div className="work__foot" data-reveal>
          <p>
            Aapki website bhi is list mein ho sakti hai.{' '}
            <strong>Pehla step sirf ek WhatsApp message hai.</strong>
          </p>
          <a href="#contact" className="btn btn-primary">
            Apni Website Shuru Karein <Icon name="arrow-right" size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
