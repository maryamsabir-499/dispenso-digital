import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { services } from '../data/content'

export default function ServicesGrid() {
  return (
    <section className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="Our Services" title="What we offer" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 0.1}>
              <Link
                to={`/services/${s.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                {s.image && (
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    className="h-44 w-full object-cover"
                  />
                )}
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-sm font-bold text-brand">
                    {String(s.id).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-brand-dark">{s.title}</h3>
                  <p className="mt-2 flex-1 text-slate-600">{s.description}</p>
                  <span className="mt-4 font-semibold text-brand transition group-hover:text-brand-dark">
                    View details →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}