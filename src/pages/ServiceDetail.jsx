import { Link, useParams } from 'react-router-dom'
import { Check } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import CTABand from '../components/CTABand'
import { services } from '../data/content'
import { whatsappLink } from '../data/siteConfig'

export default function ServiceDetail() {
  const { id } = useParams()
  const service = services.find((s) => String(s.id) === id)

  if (!service) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-3xl font-bold text-brand-dark">Service not found</h1>
        <Link
          to="/services"
          className="mt-6 inline-block font-semibold text-brand hover:text-brand-dark"
        >
          ← Back to Services
        </Link>
      </section>
    )
  }

  const wa = whatsappLink(
    `Hello Dispenso Digital, I would like to know more about ${service.title}.`,
  )
  const others = services.filter((s) => s.id !== service.id)

  return (
    <>
      <PageHeader eyebrow="Our Services" title={service.title} />

      <section className="mx-auto max-w-4xl px-4 pb-16">
        {service.image && (
          <img
            src={service.image}
            alt={service.title}
            className="h-64 w-full rounded-2xl object-cover sm:h-80"
          />
        )}
        <p className="mt-8 text-lg text-slate-600">{service.description}</p>

        {service.points && service.points.length > 0 && (
          <>
            <h2 className="mt-10 text-2xl font-bold text-brand-dark">How we can help</h2>
            <ul className="mt-4 space-y-3">
              {service.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-slate-700">
                  <Check size={20} className="mt-0.5 shrink-0 text-brand" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            to="/contact"
            className="rounded-full bg-brand-dark px-6 py-3 font-semibold text-white transition hover:bg-brand"
          >
            Contact Us
          </Link>
          {wa && (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
            >
              WhatsApp
            </a>
          )}
        </div>
      </section>

      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="mb-6 text-xl font-bold text-brand-dark">Other services</h2>
          <div className="flex flex-wrap gap-3">
            {others.map((s) => (
              <Link
                key={s.id}
                to={`/services/${s.id}`}
                className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-brand hover:text-brand"
              >
                {s.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  )
}