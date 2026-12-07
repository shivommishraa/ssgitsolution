import Icon from './Icons.jsx'
import { services, whatsappMessage } from '../data.js'

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <header className="sec-head" data-reveal>
          <span className="eyebrow">
            <Icon name="layout" size={15} /> Hamari Services
          </span>
          <h2 className="h2">
            Har Institution Ka Apna <span className="grad-text">Digital Ghar</span>
          </h2>
          <p>
            College se lekar grocery store tak — har business ki zaroorat alag hoti hai. Isliye hum har
            sector ke liye alag design aur features banate hain, ek hi template copy-paste nahi.
          </p>
        </header>

        <div className="svc-grid">
          <a href="#college" className="svc svc--college" data-reveal>
            <img
              className="svc__bg"
              src="/images/campus.jpg"
              alt=""
              loading="lazy"
              width="1184"
              height="880"
            />
            <div className="svc__scrim" aria-hidden="true" />
            <div className="svc__top">
              <span className="svc__badge">
                <Icon name="star" size={13} /> Sabse Popular
              </span>
              <span className="svc__icon">
                <Icon name="graduation-cap" size={22} />
              </span>
            </div>
            <div className="svc__body">
              <span className="svc__kicker">Primary Focus</span>
              <h3>College Website Development</h3>
              <p>
                Admissions, courses, faculty, gallery, notice board aur enquiry form ke saath — ek complete
                college website jo parents aur students ka bharosa jeete.
              </p>
              <div className="svc__tags">
                <span>Admission Form</span>
                <span>Courses</span>
                <span>Gallery</span>
                <span>Notices</span>
              </div>
              <span className="svc__more">
                College service dekhein <Icon name="arrow-right" size={16} />
              </span>
            </div>
          </a>

          {services.map((s, i) => (
            <article
              key={s.id}
              className={`svc ${s.image ? '' : 'svc--code'} ${s.id === 'custom' ? 'svc--wide' : ''}`}
              style={{ '--accent': s.accent, '--d': `${i * 60}ms` }}
              data-reveal
            >
              {s.image ? (
                <div className="svc__media">
                  <img src={s.image} alt={s.title} loading="lazy" width="1248" height="832" />
                  <span className="svc__icon">
                    <Icon name={s.icon} size={20} />
                  </span>
                </div>
              ) : (
                <div className="svc__media svc__media--code">
                  <span className="svc__icon">
                    <Icon name={s.icon} size={20} />
                  </span>
                  <pre aria-hidden="true">
                    <code>
                      <span className="c-key">const</span> dashboard = {'{'}
                      {'\n'}  students: <span className="c-num">2450</span>,
                      {'\n'}  fees: <span className="c-str">'auto'</span>,
                      {'\n'}  results: <span className="c-bool">true</span>
                      {'\n'}
                      {'}'};
                    </code>
                  </pre>
                </div>
              )}

              <div className="svc__text">
                <span className="svc__tagline">{s.tagline}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <ul className="svc__points">
                  {s.points.map((p) => (
                    <li key={p}>
                      <Icon name="check" size={12} /> {p}
                    </li>
                  ))}
                </ul>
                <a
                  className="svc__link"
                  href={whatsappMessage(`Namaste! Mujhe ${s.title} ke baare mein jaankari chahiye.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Enquiry karein <Icon name="arrow-up-right" size={15} />
                </a>
              </div>
            </article>
          ))}

          <aside className="svc-cta" data-reveal>
            <span className="svc-cta__ico">
              <Icon name="sparkles" size={22} />
            </span>
            <h3>Aapka kaam list mein nahi hai?</h3>
            <p>
              Coaching, hotel, temple, NGO, gym — koi bhi ho, hum aapke liye sahi website bana sakte hain.
              Bas ek baar baat karein.
            </p>
            <a
              className="btn btn-primary btn-sm"
              href={whatsappMessage('Namaste! Mujhe apne business ke liye custom website chahiye.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" size={16} /> Baat Karein
            </a>
          </aside>
        </div>
      </div>
    </section>
  )
}
