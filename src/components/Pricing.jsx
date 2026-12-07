import Icon from './Icons.jsx'
import { packages, whatsappMessage } from '../data.js'

export default function Pricing() {
  return (
    <section className="section pricing" id="pricing">
      <div className="container">
        <header className="sec-head" data-reveal>
          <span className="eyebrow">
            <Icon name="wallet" size={15} /> Affordable Website Solutions
          </span>
          <h2 className="h2">
            Aapke Budget Mein, <span className="grad-text">Aapke Hisaab Se</span>
          </h2>
          <p>
            Har institution chhote se shuru karta hai. Isliye hamare packages flexible hain — aap sirf
            wahi features lein jo aapko chahiye.
          </p>
        </header>

        <div className="pricing__grid">
          {packages.map((p, i) => (
            <article
              key={p.name}
              className={`price-card ${p.featured ? 'price-card--featured' : ''}`}
              style={{ '--d': `${i * 80}ms` }}
              data-reveal
            >
              {p.featured && (
                <span className="price-card__badge">
                  <Icon name="star" size={12} /> Most Popular
                </span>
              )}
              <span className="price-card__for">{p.for}</span>
              <h3>{p.name}</h3>
              <p className="price-card__intro">{p.intro}</p>

              <div className="price-card__price">
                <span className="price-card__price-label">Transparent quote</span>
                <strong>Free consultation ke baad</strong>
                <small>Aapke budget • Koi hidden charge nahi</small>
              </div>

              <ul className="price-card__features">
                {p.features.map((f) => (
                  <li key={f}>
                    <span>
                      <Icon name="check" size={12} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                className={`btn ${p.featured ? 'btn-primary' : 'btn-outline'} price-card__cta`}
                href={whatsappMessage(
                  `Namaste! Mujhe "${p.name}" package ke baare mein jaankari chahiye. Please price aur details bhejein.`
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                {p.cta} <Icon name="arrow-right" size={16} />
              </a>
            </article>
          ))}
        </div>

        <div className="pricing__trust" data-reveal>
          {[
            { icon: 'chat', text: 'Free consultation, koi pressure nahi' },
            { icon: 'wallet', text: 'Transparent pricing, hidden charge nahi' },
            { icon: 'headset', text: 'Personal support, bhasha aapki' },
            { icon: 'shield', text: 'Aapki website, aapka control' },
          ].map((t) => (
            <span key={t.text}>
              <Icon name={t.icon} size={15} /> {t.text}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
