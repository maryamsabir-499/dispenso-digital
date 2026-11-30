import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'
import { about } from '../data/content'

export default function AboutSection({ showLink = false }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
      <Reveal>
        <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-lg sm:p-8 lg:grid-cols-2 lg:gap-12">
          <img
            src="/images/services/about.jpg"
            alt="Our team at work"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
            }}
            className="h-64 w-full rounded-2xl object-cover sm:h-80 lg:h-96"
          />

          <div>
            <span className="inline-block rounded-full border border-brand/40 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand">
              Who we are
            </span>
            <h2 className="mt-5 text-3xl font-extrabold uppercase text-brand-dark sm:text-4xl">
              About Dispenso Digital
            </h2>
            <div className="mt-4 space-y-4 text-lg text-slate-600">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <p className="mt-4 font-semibold text-brand-dark">Mission: {about.mission}</p>
            {showLink && (
              <Link
                to="/about"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-dark px-7 py-3 font-semibold text-white transition hover:bg-brand"
              >
                More About Us <ArrowRight size={18} />
              </Link>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  )
}