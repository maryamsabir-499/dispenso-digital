import PageHeader from '../components/PageHeader'
import ServicesGrid from '../components/ServicesGrid'
import Process from '../components/Process'
import CTABand from '../components/CTABand'
import usePageMeta from '../hooks/usePageMeta'

export default function Services() {
      usePageMeta(
    'Services | Dispenso Digital',
    'Our services: e-commerce, import, export, logistics, sourcing and web development.'
  )
  return (
    <>
      <PageHeader eyebrow="Services" title="Our Services" />
      <ServicesGrid />
      <Process />
      <CTABand />
    </>
  )
}