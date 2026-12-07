import Icon from './Icons.jsx'
import { faqs, PHONE, whatsappMessage } from '../data.js'

export default function FAQ() {
  return (
    <section className="section faq" id="faq">
      <div className="container faq__layout">
        <div className="faq__side" data-reveal>
          <span className="eyebrow">
            <Icon name="chat" size={15} /> FAQs
          </span>
          <h2 className="h2">
            Aapke Sawaal, <span className="grad-text">Seedhe Jawaab</span>
          </h2>
          <p>
            Website ke baare mein jo baatein aksar poochhi jaati hain. Agar aapka sawaal yahan nahi hai, to
            seedha call ya WhatsApp karein — hum aasaan bhasha mein samjhayenge.
          </p>

          <div className="faq__help">
            <span className="faq__help-ico">
              <Icon name="headset" size={22} />
            </span>
            <div>
              <strong>Abhi baat karni hai?</strong>
              <p>Mon–Sat, 9 AM – 8 PM</p>
              <a href="tel:+918953000895">
                <Icon name="phone" size={14} /> {PHONE}
              </a>
            </div>
          </div>
        </div>

        <div className="faq__list" data-reveal>
          {faqs.map((f, i) => (
            <details key={f.q} className="faq-item" open={i === 0}>
              <summary>
                <span>{f.q}</span>
                <span className="faq-item__ico">
                  <Icon name="chevron-down" size={18} />
                </span>
              </summary>
              <div className="faq-item__body">
                <p>{f.a}</p>
              </div>
            </details>
          ))}

          <a
            className="faq__more"
            href={whatsappMessage('Namaste! Mera website ke baare mein ek sawaal hai...')}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" size={17} /> Aur koi sawaal? WhatsApp par poochhein
            <Icon name="arrow-right" size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
