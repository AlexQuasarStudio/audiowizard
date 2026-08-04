import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Advantages } from '@/components/advantages'
import { HowItWorks } from '@/components/how-it-works'
import { Comparison } from '@/components/comparison'
import { Services } from '@/components/services'
import { CalculatorSection } from '@/components/calculator'
import { Reviews } from '@/components/reviews'
import { Faq } from '@/components/faq'
import { Contact } from '@/components/contact'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Advantages />
        <HowItWorks />
        <Comparison />
        <Services />
        <CalculatorSection />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
