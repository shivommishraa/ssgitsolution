import Icon from './Icons.jsx'

const clients = [
  'Bhagwan Das Inter College',
  'New SKY Model Public Inter College',
  'SSG Hyper Mart',
  'Career Alfa',
  'Maa Durga Sewa Samiti',
  'AURA Clinic',
]

export default function TrustMarquee() {
  const row = (
    <div className="marquee__row" aria-hidden="true">
      {clients.map((c) => (
        <span key={c} className="marquee__item">
          <Icon name="check" size={15} />
          {c}
        </span>
      ))}
    </div>
  )

  return (
    <section className="marquee" aria-label="Institutions we have worked with">
      <div className="marquee__label">
        <span className="dot-pulse" /> 6 live client websites
      </div>
      <div className="marquee__track">
        {row}
        {row}
      </div>
      <div className="marquee__fade" aria-hidden="true" />
    </section>
  )
}
