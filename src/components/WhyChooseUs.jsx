import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { whyUs } from '../data/content'

export default function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
      <SectionHeading eyebrow="Why Choose Us" title="Why work with us" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {whyUs.map((w, i) => (
          <Reveal key={w.id} delay={i * 0.1}>
            <div className="h-full rounded-2xl bg-brand-dark p-6 text-blue-100">
              <span className="text-sm font-bold text-blue-300">
                {String(w.id).padStart(2, '0')}
              </span>
              <h3 className="mt-3 text-lg font-bold text-white">{w.title}</h3>
              <p className="mt-2 text-sm">{w.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}