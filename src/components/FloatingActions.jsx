import Icon from './Icons.jsx'
import { PHONE_HREF, whatsappMessage } from '../data.js'

const wa = whatsappMessage('Namaste SSG IT Solutions! Mujhe apni website ke baare mein jaankari chahiye.')

export default function FloatingActions() {
  return (
    <>
      <a className="float-wa" href={wa} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <span className="float-wa__ring" aria-hidden="true" />
        <Icon name="whatsapp" size={28} />
        <span className="float-wa__label">WhatsApp</span>
      </a>

      <div className="mobile-bar">
        <a href={PHONE_HREF} className="mobile-bar__item">
          <Icon name="phone" size={19} />
          <span>Call</span>
        </a>
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-bar__item mobile-bar__item--wa"
        >
          <Icon name="whatsapp" size={19} />
          <span>WhatsApp</span>
        </a>
        <a href="#contact" className="mobile-bar__item mobile-bar__item--cta">
          <Icon name="sparkles" size={19} />
          <span>Free Consult</span>
        </a>
      </div>

    </>
  )
}
