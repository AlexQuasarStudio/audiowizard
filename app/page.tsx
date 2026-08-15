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

/** Sections rendered inside a scroll-reveal wrapper, in page order. */
const SECTIONS = [
  { key: 'advantages', Component: Advantages },
  { key: 'how', Component: HowItWorks },
  { key: 'compare', Component: Comparison },
  { key: 'services', Component: Services },
  { key: 'calculator', Component: CalculatorSection },
  { key: 'reviews', Component: Reviews },
  { key: 'faq', Component: Faq },
  { key: 'contact', Component: Contact },
]

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        {SECTIONS.map(({ key, Component }) => (
          <Reveal key={key}>
            <Component />
          </Reveal>
        ))}
      </main>
      <SiteFooter />
    </>
  )
}
