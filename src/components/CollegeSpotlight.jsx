import Icon from './Icons.jsx'
import { collegeFeatures, whatsappMessage } from '../data.js'

const pages = [
  { icon: 'layout', label: 'Home' },
  { icon: 'graduation-cap', label: 'About' },
  { icon: 'school', label: 'Courses' },
  { icon: 'check', label: 'Admission Form' },
  { icon: 'users', label: 'Faculty' },
  { icon: 'award', label: 'Gallery' },
  { icon: 'chat', label: 'Notice Board' },
  { icon: 'download', label: 'Downloads' },
  { icon: 'phone', label: 'Contact' },
]

export default function CollegeSpotlight() {
  return (
    <section className="section college" id="college">
      <div className="container">
        <div className="college__panel" data-reveal>
          <div className="college__glow" aria-hidden="true" />
          <div className="college__copy">
            <span className="eyebrow eyebrow--glass">
              <Icon name="graduation-cap" size={15} /> Hamari Flagship Service
            </span>
            <h2 className="h2">
              College Website
              <span className="grad-text">Development</span>
            </h2>
            <p className="college__lede">
              Aaj parents aur students college dhoondhne se pehle <strong>Google par</strong> dekhte hain.
              Ek professional college website aapki credibility banati hai — admission enquiries badhati
              hai aur aapki poori jaankari 24 ghante online rakhti hai.
            </p>
            <p className="college__note">
              Colleges hamara sabse zyada demand wala service hai. Isliye humne college websites ke liye
              ek dedicated process aur team banayi hai.
            </p>

            <ul className="check-grid">
              {collegeFeatures.map((f) => (
                <li key={f}>
                  <span className="check-grid__ico">
                    <Icon name="check" size={13} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <div className="college__ctas">
              <a href="#contact" className="btn btn-primary">
                <Icon name="graduation-cap" size={18} /> Apne College Ki Website Banwayein
              </a>
              <a
                href={whatsappMessage(
                  'Namaste! Mujhe apne college ki professional website banwani hai. Please details bhejein.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-glass"
              >
                <Icon name="whatsapp" size={18} /> WhatsApp Karein
              </a>
            </div>
          </div>

          <div className="college__visual">
            <div className="college__photo">
              <img
                src="/images/campus.jpg"
                alt="Indian college campus with students walking between classes"
                loading="lazy"
                width="1184"
                height="880"
              />
              <div className="college__photo-shade" aria-hidden="true" />
              <div className="college__photo-tag">
                <span className="dot-pulse" /> Admissions 2026–27
              </div>
              <div className="college__photo-caption">
                <strong>Bhagwan Das Inter College, Raebareli</strong>
                <span>Est. 1978 • 1,240+ students • bdic.vercel.app</span>
              </div>
            </div>

            <div className="pages-card">
              <header>
                <span className="pages-card__title">
                  <Icon name="layout" size={16} /> Pages aapki website mein
                </span>
                <span className="pages-card__badge">Ready</span>
              </header>
              <div className="pages-grid">
                {pages.map((p) => (
                  <span key={p.label} className="pages-grid__item">
                    <Icon name={p.icon} size={14} /> {p.label}
                  </span>
                ))}
              </div>
              <footer>
                <Icon name="sparkles" size={14} /> Aapki zaroorat ke hisaab se pages add ya remove ho sakte hain.
              </footer>
            </div>
          </div>
        </div>

        <div className="college__stats" data-reveal>
          {[
            { icon: 'clock', value: '7–15 din', label: 'Website live hone ka average time' },
            { icon: 'smartphone', value: '100%', label: 'Mobile-friendly design' },
            { icon: 'search', value: 'SEO Ready', label: 'Google par dikhne ke liye' },
            { icon: 'headset', value: '1 Saal', label: 'Personal support ke saath' },
          ].map((s) => (
            <div key={s.label} className="college__stat">
              <span className="college__stat-ico">
                <Icon name={s.icon} size={18} />
              </span>
              <div>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
