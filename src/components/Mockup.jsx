import Icon from './Icons.jsx'

export default function Mockup() {
  return (
    <div className="mockup" aria-label="College website preview on laptop and mobile">
      <div className="mockup__halo" aria-hidden="true" />

      <div className="laptop">
        <div className="laptop__screen">
          <div className="browser-bar">
            <span className="browser-bar__dots" aria-hidden="true">
              <i /> <i /> <i />
            </span>
            <span className="browser-bar__url">
              <Icon name="lock" size={9} /> bdic.vercel.app
            </span>
            <span className="browser-bar__actions" aria-hidden="true" />
          </div>

          <div className="laptop__viewport">
            <div className="mk-site">
              <div className="mk-top">
                <div className="mk-brand">
                  <span className="mk-logo">B</span>
                  <span className="mk-brand-text">
                    <strong>Bhagwan Das</strong>
                    <small>Inter College</small>
                  </span>
                </div>
                <div className="mk-nav">
                  <span className="is-active">Home</span>
                  <span>About</span>
                  <span>Courses</span>
                  <span>Gallery</span>
                  <span>Contact</span>
                </div>
                <span className="mk-apply">Apply Now</span>
              </div>

              <div className="mk-hero">
                <img src="/images/campus.jpg" alt="" loading="lazy" />
                <div className="mk-hero__shade" />
                <div className="mk-hero__copy">
                  <span className="mk-pill">Admissions Open 2027–28</span>
                  <h3>
                    Gyan se hi badhega
                    <br />
                    <em>Uttar Pradesh</em>
                  </h3>
                  <p>Quality education, modern facilities aur ek bright future.</p>
                  <div className="mk-btns">
                    <span className="mk-btn">Apply Online</span>
                    <span className="mk-btn mk-btn--ghost">Virtual Tour</span>
                  </div>
                </div>
              </div>

              <div className="mk-stats">
                <div><strong>1,240+</strong><span>Students</span></div>
                <div><strong>48+</strong><span>Faculty</span></div>
                <div><strong>96%</strong><span>Results</span></div>
                <div><strong>1978</strong><span>Established</span></div>
              </div>

              <div className="mk-cards">
                <div className="mk-card">
                  <span className="mk-card__icon">🎓</span>
                  <strong>Courses</strong>
                  <small>Science, Commerce, Arts</small>
                </div>
                <div className="mk-card">
                  <span className="mk-card__icon">🏫</span>
                  <strong>Facilities</strong>
                  <small>Library, Labs, Sports</small>
                </div>
                <div className="mk-card">
                  <span className="mk-card__icon">📢</span>
                  <strong>Notice Board</strong>
                  <small>Latest updates</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="laptop__base" aria-hidden="true">
          <span />
        </div>
      </div>

      <div className="phone">
        <div className="phone__frame">
          <div className="phone__notch" aria-hidden="true" />
          <div className="phone__screen">
            <div className="m-top">
              <span className="m-logo">B</span>
              <span className="m-lines">
                <i style={{ width: '70%' }} />
                <i style={{ width: '46%' }} />
              </span>
              <span className="m-burger" aria-hidden="true">
                <i /><i /><i />
              </span>
            </div>
            <div className="m-hero">
              <img src="/images/campus.jpg" alt="" loading="lazy" />
              <div className="m-hero__copy">
                <span className="m-pill">Admissions Open</span>
                <strong>Gyan se hi badhega UP</strong>
                <span className="m-btn">Apply Online</span>
              </div>
            </div>
            <div className="m-stats">
              <span><strong>1,240+</strong><small>Students</small></span>
              <span><strong>48+</strong><small>Faculty</small></span>
              <span><strong>96%</strong><small>Results</small></span>
            </div>
            <div className="m-cards">
              <span><i>🎓</i>Courses</span>
              <span><i>🏫</i>Campus</span>
              <span><i>📢</i>Notices</span>
            </div>
            <div className="m-bar" aria-hidden="true">
              <i className="is-on" /><i /><i /><i />
            </div>
          </div>
        </div>
      </div>

      <div className="float-chip float-chip--live">
        <span className="dot-pulse" /> Website Live
      </div>
      <div className="float-chip float-chip--mobile">
        <Icon name="smartphone" size={15} /> 100% Mobile Ready
      </div>
      <div className="float-chip float-chip--enquiry">
        <span className="float-chip__ico">
          <Icon name="whatsapp" size={16} />
        </span>
        <span>
          <strong>New Admission Enquiry</strong>
          <small>WhatsApp par turant alert</small>
        </span>
      </div>
    </div>
  )
}
