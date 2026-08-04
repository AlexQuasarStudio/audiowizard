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
import { Reveal } from '@/components/reveal'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Reveal>
          <Advantages />
        </Reveal>
        <Reveal>
          <HowItWorks />
        </Reveal>
        <Reveal>
          <Comparison />
        </Reveal>
        <Reveal>
          <Services />
        </Reveal>
        <Reveal>
          <CalculatorSection />
        </Reveal>
        <Reveal>
          <Reviews />
        </Reveal>
        <Reveal>
          <Faq />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
      </main>
      <SiteFooter />
    </>
  )
}
