import Icon from './Icons.jsx'
import { seminarTopics, whatsappMessage } from '../data.js'

const photos = [
  {
    src: '/images/lab.jpg',
    alt: 'Village school students learning on computers in a classroom',
    caption: 'Computer lab session — village school',
    span: 'tall',
  },
  {
    src: '/images/presenter.jpg',
    alt: 'Presenter explaining AI on a projector to school students',
    caption: 'AI explain karte hue — projector session',
  },
  {
    src: '/images/teachers.jpg',
    alt: 'Teachers and principal attending a technology seminar',
    caption: 'Teachers bhi le rahe hain training',
  },
  {
    src: '/images/certificates.jpg',
    alt: 'Students receiving participation certificates at a school',
    caption: 'Certificate distribution',
  },
]

export default function Seminar() {
  return (
    <section className="section seminar" id="seminar">
      <div className="seminar__bg" aria-hidden="true">
        <div className="orb orb--violet" />
        <div className="orb orb--cyan" />
        <div className="seminar__grid-lines" />
      </div>

      <div className="container">
        <header className="seminar__head" data-reveal>
          <span className="eyebrow eyebrow--glass">
            <Icon name="heart" size={14} /> Community Initiative • 100% Free
          </span>
          <h2 className="h2">
            FREE <span className="grad-text">AI &amp; Computer Awareness</span> Seminar
          </h2>
          <p className="seminar__tagline">
            “Gaon ke Students ko bhi milegi Future Technology ki Jaankari!”
          </p>
          <p className="seminar__intro">
            Aaj AI poori duniya badal raha hai — lekin hamare gaon aur kasbon ke students tak yeh
            jaankari nahi pahunchti. Isliye hum schools aur colleges mein <strong>bilkul free</strong>{' '}
            seminars le kar jaate hain: Artificial Intelligence, ChatGPT, computer basics aur digital
            skills — simple bhasha mein, live demo ke saath.
          </p>
        </header>

        <div className="seminar__layout">
          <div className="seminar__collage" data-reveal>
            <span className="seminar__demo-badge">
              <Icon name="sparkles" size={13} /> Demo seminar visuals
            </span>
            {photos.map((p, i) => (
              <figure key={p.src} className={`sem-photo sem-photo--${p.span || i}`}>
                <img src={p.src} alt={p.alt} loading="lazy" width="1248" height="832" />
                <figcaption>{p.caption}</figcaption>
              </figure>
            ))}
            <div className="seminar__collage-glow" aria-hidden="true" />
          </div>

          <div className="seminar__panel" data-reveal>
            <div className="seminar__panel-head">
              <span className="seminar__panel-ico">
                <Icon name="graduation-cap" size={22} />
              </span>
              <div>
                <h3>Seminar mein kya milta hai?</h3>
                <p>60–90 minute, aapke school/college ke students ke liye.</p>
              </div>
            </div>

            <ul className="seminar__topics">
              {seminarTopics.map((t) => (
                <li key={t}>
                  <Icon name="check" size={12} /> {t}
                </li>
              ))}
            </ul>

            <div className="seminar__facts">
              <div>
                <Icon name="clock" size={18} />
                <strong>60–90 min</strong>
                <span>Interactive session</span>
              </div>
              <div>
                <Icon name="wallet" size={18} />
                <strong>₹0</strong>
                <span>Bilkul free</span>
              </div>
              <div>
                <Icon name="award" size={18} />
                <strong>Certificate</strong>
                <span>Har participant ko</span>
              </div>
            </div>

            <div className="seminar__invite">
              <p className="seminar__invite-label">
                <Icon name="users" size={15} /> Principals &amp; Directors ke liye special invitation
              </p>
              <h3>Apne School/College Mein FREE AI Seminar Karwane Ke Liye Aaj Hi Sampark Karein.</h3>
              <p className="seminar__invite-sub">
                Aapko sirf ek hall/room, projector aur students ki vyavastha karni hai — baaki sab hum
                sambhalte hain.
              </p>
              <div className="seminar__invite-ctas">
                <a
                  className="btn btn-wa"
                  href={whatsappMessage(
                    'Namaste! Hum apne school/college mein FREE AI & Computer Awareness Seminar karwana chahte hain. Please details bhejein.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="whatsapp" size={18} /> WhatsApp Karein
                </a>
                <a className="btn btn-glass" href="#contact">
                  Seminar Request Form <Icon name="arrow-right" size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="cert-row" data-reveal>
          <div className="cert">
            <div className="cert__paper">
              <div className="cert__watermark" aria-hidden="true">
                <span>SAMPLE</span>
                <span>SAMPLE</span>
                <span>SAMPLE</span>
              </div>
              <span className="cert__ribbon">SAMPLE CERTIFICATE</span>
              <div className="cert__emblem" aria-hidden="true">
                SSG
              </div>
              <p className="cert__small">CERTIFICATE OF PARTICIPATION</p>
              <h3>AI &amp; Computer Awareness Seminar</h3>
              <p className="cert__text">This certificate is proudly presented to</p>
              <p className="cert__name">Student Name</p>
              <p className="cert__body">
                for actively participating in the free AI &amp; Computer Awareness Seminar conducted by
                SSG IT Solutions.
              </p>
              <div className="cert__footer">
                <div>
                  <span />
                  <small>Programme Head</small>
                </div>
                <div className="cert__seal">
                  <Icon name="award" size={18} />
                </div>
                <div>
                  <span />
                  <small>SSG IT Solutions</small>
                </div>
              </div>
            </div>
          </div>

          <div className="cert__copy">
            <span className="eyebrow eyebrow--glass">
              <Icon name="award" size={14} /> Participation Certificate
            </span>
            <h3>Har student ko milega certificate</h3>
            <p>
              Seminar ke baad har participant ko participation certificate diya jaata hai — students ke
              liye ek proud moment aur school ke liye ek achhi yaad.
            </p>
            <ul className="cert__points">
              <li>
                <Icon name="check" size={12} /> School/college ke naam ke saath custom certificate
              </li>
              <li>
                <Icon name="check" size={12} /> Print-ready design, aap khud print karwa sakte hain
              </li>
              <li>
                <Icon name="check" size={12} /> Photo session &amp; school social media ke liye content
              </li>
            </ul>
            <p className="cert__note">
              <Icon name="lock" size={13} /> Yeh ek sample design hai, sirf preview ke liye. Asli
              certificate seminar ke baad participants ke naam se banaya jaata hai.
            </p>
          </div>
        </div>

        <p className="seminar__disclaimer">
          Note: Upar di gayi photos demo/representative visuals hain jo seminar ke environment ko dikhati
          hain. Yeh kisi specific school ya event ki claim nahi karti.
        </p>
      </div>
    </section>
  )
}
