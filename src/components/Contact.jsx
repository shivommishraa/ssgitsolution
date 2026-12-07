import { useState } from 'react'
import Icon from './Icons.jsx'
import { EMAIL, EMAIL_HREF, PHONE, PHONE_HREF, whatsappMessage } from '../data.js'

const roles = [
  'College / Inter College',
  'School',
  'Hospital / Clinic',
  'Grocery / Supermarket',
  'Local Business',
  'Custom Web Application',
  'Free AI Seminar',
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', role: roles[0], city: '', message: '' })
  const [link, setLink] = useState('')

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = [
      'Namaste SSG IT Solutions!',
      '',
      `Naam: ${form.name}`,
      `Phone: ${form.phone}`,
      `Institution / Business: ${form.role}`,
      form.city ? `City / Village: ${form.city}` : '',
      form.message ? `Message: ${form.message}` : '',
      '',
      'Mujhe free consultation chahiye.',
    ]
      .filter(Boolean)
      .join('\n')

    const url = whatsappMessage(text)
    setLink(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="section contact" id="contact">
      <div className="contact__bg" aria-hidden="true">
        <div className="orb orb--violet" />
        <div className="orb orb--blue" />
        <div className="contact__grid-lines" />
      </div>

      <div className="container">
        <div className="contact__layout">
          <div className="contact__info" data-reveal>
            <span className="eyebrow eyebrow--glass">
              <Icon name="sparkles" size={14} /> Free Consultation
            </span>
            <h2 className="h2">
              Chaliye, Aapki Website <span className="grad-text">Shuru Karein</span>
            </h2>
            <p className="contact__lede">
              Sirf naam aur phone number bata dijiye — hum aapko call karke sab kuch aasaan bhasha mein
              samjha denge. Consultation bilkul free hai, koi obligation nahi.
            </p>

            <div className="contact__cards">
              <a href={PHONE_HREF} className="contact-card">
                <span className="contact-card__ico contact-card__ico--blue">
                  <Icon name="phone" size={20} />
                </span>
                <span>
                  <small>Direct call karein</small>
                  <strong>{PHONE}</strong>
                </span>
                <Icon name="arrow-up-right" size={16} className="contact-card__arrow" />
              </a>

              <a
                href={whatsappMessage('Namaste SSG IT Solutions! Mujhe website ke baare mein baat karni hai.')}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
              >
                <span className="contact-card__ico contact-card__ico--green">
                  <Icon name="whatsapp" size={20} />
                </span>
                <span>
                  <small>WhatsApp par message</small>
                  <strong>Turant reply</strong>
                </span>
                <Icon name="arrow-up-right" size={16} className="contact-card__arrow" />
              </a>

              <a href={EMAIL_HREF} className="contact-card">
                <span className="contact-card__ico contact-card__ico--violet">
                  <Icon name="mail" size={20} />
                </span>
                <span>
                  <small>Email karein</small>
                  <strong>{EMAIL}</strong>
                </span>
                <Icon name="arrow-up-right" size={16} className="contact-card__arrow" />
              </a>

              <div className="contact-card contact-card--static">
                <span className="contact-card__ico contact-card__ico--amber">
                  <Icon name="clock" size={20} />
                </span>
                <span>
                  <small>Baithak ka samay</small>
                  <strong>Mon–Sat, 9 AM – 8 PM</strong>
                </span>
              </div>
            </div>

            <div className="contact__seminar" >
              <Icon name="graduation-cap" size={18} />
              <p>
                <strong>School / College principal hain?</strong> FREE AI seminar ke liye form mein
                “Free AI Seminar” chunein.
              </p>
              <a href="#seminar">Details <Icon name="arrow-right" size={14} /></a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} data-reveal>
            <div className="contact-form__head">
              <h3>Apni enquiry bhejein</h3>
              <p>Form bharne par WhatsApp khulega, jahan se message seedha hum tak pahunchega.</p>
            </div>

            <div className="form__row">
              <label className="field">
                <span>Aapka naam *</span>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Jaise: Ramesh Kumar"
                  value={form.name}
                  onChange={update}
                  autoComplete="name"
                />
              </label>
              <label className="field">
                <span>Phone number *</span>
                <input
                  type="tel"
                  name="phone"
                  required
                  inputMode="tel"
                  pattern="[0-9+ -]{10,15}"
                  placeholder="10 digit mobile number"
                  value={form.phone}
                  onChange={update}
                  autoComplete="tel"
                />
              </label>
            </div>

            <div className="form__row">
              <label className="field">
                <span>Aap kya banwana chahte hain?</span>
                <select name="role" value={form.role} onChange={update}>
                  {roles.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>City / Village</span>
                <input
                  type="text"
                  name="city"
                  placeholder="Jaise: Gorakhpur"
                  value={form.city}
                  onChange={update}
                  autoComplete="address-level2"
                />
              </label>
            </div>

            <label className="field">
              <span>Aap kya kehna chahte hain? (optional)</span>
              <textarea
                name="message"
                rows="3"
                placeholder="Jaise: Mere college ke liye website banwani hai, admission form ke saath..."
                value={form.message}
                onChange={update}
              />
            </label>

            <button type="submit" className="btn btn-primary btn-lg contact-form__submit">
              <Icon name="whatsapp" size={18} /> Send on WhatsApp
            </button>

            {link && (
              <p className="form__success" role="status">
                <Icon name="check" size={15} /> WhatsApp khul gaya hai. Agar na khule to{' '}
                <a href={link} target="_blank" rel="noopener noreferrer">
                  yahan click karein
                </a>
                .
              </p>
            )}

            <p className="form__note">
              <Icon name="lock" size={13} /> Aapki detail sirf consultation ke liye use hoti hai. Koi spam
              nahi, koi hidden charge nahi.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
