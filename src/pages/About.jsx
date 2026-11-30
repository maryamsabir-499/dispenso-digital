import PageHeader from '../components/PageHeader'
import AboutSection from '../components/AboutSection'
import WhyChooseUs from '../components/WhyChooseUs'
import Process from '../components/Process'
import CTABand from '../components/CTABand'
import usePageMeta from '../hooks/usePageMeta'

export default function About() {
    usePageMeta(
    'About Us | Dispenso Digital',
    'Learn more about Dispenso Digital and our story.'
  )
  return (
    <>
      <PageHeader eyebrow="About" title="About Us" />
      <AboutSection />
      <WhyChooseUs />
      <Process />
      <CTABand />
    </>
  )
}