import Hero from '../components/Hero'
import AboutSection from '../components/AboutSection'
import ServicesGrid from '../components/ServicesGrid'
import WhyChooseUs from '../components/WhyChooseUs'
import Process from '../components/Process'
import CTABand from '../components/CTABand'
import usePageMeta from '../hooks/usePageMeta'

export default function Home() {
    usePageMeta(
    'Dispenso Digital | Digital Agency',
    'E-commerce, import, export, logistics, sourcing and web development support.'
  )
  return (
    <>
      <Hero />
      <AboutSection showLink />
      <ServicesGrid />
      <WhyChooseUs />
      <Process />
      <CTABand />
    </>
  )
}