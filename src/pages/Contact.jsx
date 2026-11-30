import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import ContactForm from '../components/ContactForm'
import { siteConfig, hero, whatsappLink } from '../data/siteConfig'
import usePageMeta from '../hooks/usePageMeta'

export default function Contact() {
    usePageMeta(
    'Contact Us | Dispenso Digital',
    'Get in touch with Dispenso Digital.'
  )
  const { email, phone, address } = siteConfig
  const wa = whatsappLink(hero.whatsappMessage)
  const hasInfo = email || phone || address || wa

  return (
    <>
      <PageHeader eyebrow="Contact" title="Contact Us" />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-2">
        <div className="space-y-5">
          <h2 className="text-2xl font-bold text-brand-dark">Get in touch</h2>
          {!hasInfo && (
            <p className="text-amber-700">TODO: management se contact details milna baqi hain.</p>
          )}
          {email && (
            <p className="flex items-center gap-3">
              <Mail size={20} className="text-brand" />
              <a href={`mailto:${email}`} className="hover:text-brand">{email}</a>
            </p>
          )}
          {phone && (
            <p className="flex items-center gap-3">
              <Phone size={20} className="text-brand" />
              <a href={`tel:${phone.replace(/\s+/g, '')}`} className="hover:text-brand">{phone}</a>
            </p>
          )}
          {address && (
            <p className="flex items-start gap-3">
              <MapPin size={20} className="mt-0.5 shrink-0 text-brand" />
              <span>{address}</span>
            </p>
          )}
          {wa && (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
          )}
        </div>
        <ContactForm />
      </section>
    </>
  )
}