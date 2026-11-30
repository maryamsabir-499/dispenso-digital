import { useCallback, useState } from 'react'
import { ArrowRight, MessageCircle } from 'lucide-react'
import Reveal from './Reveal'
import ContactModal from './ContactModal'
import { hero, whatsappLink } from '../data/siteConfig'

export default function CTABand() {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const wa = whatsappLink(hero.whatsappMessage)

  return (
    <section className="px-4 py-16">
      <Reveal className="mx-auto max-w-6xl">
        <div
          className="overflow-hidden rounded-3xl border border-white/60 px-6 py-14 text-center shadow-xl sm:py-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(239,246,255,0.88), rgba(239,246,255,0.88)), url('/images/cta-bg.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold text-brand-dark sm:text-4xl">
            Have a project in mind? Let's talk.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-600">
            Tell us about your goals, and we will map out a clear next step.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-brand-dark px-7 py-3 font-semibold text-white transition hover:bg-brand"
            >
              Start Your Project <ArrowRight size={18} />
            </button>
            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-brand-dark bg-white px-7 py-3 font-semibold text-brand-dark transition hover:bg-brand-dark hover:text-white"
              >
                <MessageCircle size={18} /> WhatsApp
              </a>
            )}
          </div>
        </div>
      </Reveal>
      <ContactModal open={open} onClose={close} />
    </section>
  )
}