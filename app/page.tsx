import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Ticker from '@/components/Ticker'
import WhoWeHelp from '@/components/WhoWeHelp'
import Problem from '@/components/Problem'
import HowItWorks from '@/components/HowItWorks'
import Features from '@/components/Features'
import BeforeAfter from '@/components/BeforeAfter'
import FAQ from '@/components/FAQ'
import CTAFinal from '@/components/CTAFinal'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <WhoWeHelp />
        <Problem />
        <HowItWorks />
        <Features />
        <BeforeAfter />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
    </>
  )
}
