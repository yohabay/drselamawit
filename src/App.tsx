import { TopBar } from './components/layout/TopBar'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { Services } from './components/sections/Services'
import { About } from './components/sections/About'
import { BeforeAfter } from './components/sections/BeforeAfter'
import { Team } from './components/sections/Team'
import { Gallery } from './components/sections/Gallery'
import { Testimonials } from './components/sections/Testimonials'
import { PlanVisit } from './components/sections/PlanVisit'
import { FAQ } from './components/sections/FAQ'
import { ContactSection } from './components/sections/ContactSection'
import { EmergencyBanner } from './components/sections/EmergencyBanner'
import { WhatsAppButton } from './components/floating/WhatsAppButton'
import { StickyBookBar } from './components/floating/StickyBookBar'

function App() {
  return (
    <>
      <TopBar />
      <Header />
      <main className="pb-20 md:pb-0">
        <Hero />
        <Services />
        <About />
        <BeforeAfter />
        <Team />
        <Gallery />
        <Testimonials />
        <PlanVisit />
        <EmergencyBanner />
        <FAQ />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
      <StickyBookBar />
    </>
  )
}

export default App
