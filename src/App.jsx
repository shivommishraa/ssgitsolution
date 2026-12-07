import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import TrustMarquee from './components/TrustMarquee.jsx'
import CollegeSpotlight from './components/CollegeSpotlight.jsx'
import Services from './components/Services.jsx'
import Portfolio from './components/Portfolio.jsx'
import Seminar from './components/Seminar.jsx'
import { WhyUs, Process } from './components/WhyProcess.jsx'
import Pricing from './components/Pricing.jsx'
import FAQ from './components/FAQ.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import FloatingActions from './components/FloatingActions.jsx'
import { useReveal } from './hooks/useReveal.js'

export default function App() {
  useReveal()

  return (
    <div className="page">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustMarquee />
        <CollegeSpotlight />
        <Services />
        <Portfolio />
        <Seminar />
        <WhyUs />
        <Process />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  )
}
