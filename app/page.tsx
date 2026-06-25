import Navbar from '@/components/site/Navbar'
import Hero from '@/components/site/Hero'
import Services from '@/components/site/Services'
import About from '@/components/site/About'
import Philosophy from '@/components/site/Philosophy'
import Portfolio from '@/components/site/Portfolio'
import WhyUs from '@/components/site/WhyUs'
import Reviews from '@/components/site/Reviews'
import Faq from '@/components/site/Faq'
import CtaBanner from '@/components/site/CtaBanner'
import Contact from '@/components/site/Contact'
import Footer from '@/components/site/Footer'
import ChatWidget from '@/components/ChatWidget'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Philosophy />
      <Portfolio />
      <WhyUs />
      <Reviews />
      <Faq />
      <CtaBanner />
      <Contact />
      <Footer />
      <ChatWidget />
    </main>
  )
}
