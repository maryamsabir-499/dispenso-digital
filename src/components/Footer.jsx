import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin } from 'lucide-react'
import icon from '../assets/dispenso-icon.png'
import { siteConfig, navLinks } from '../data/siteConfig'
import { services } from '../data/content'

export default function Footer() {
  const { email, phone, address, social } = siteConfig

  const socials = [
    { label: 'Instagram', href: social.instagram },
    { label: 'Facebook', href: social.facebook },
    { label: 'LinkedIn', href: social.linkedin },
  ].filter((s) => s.href)

  const hasContact = email || phone || address

  return (
    <footer className="bg-brand-dark text-blue-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <span className="rounded-lg bg-white p-1.5">
              <img src={icon} alt="Dispenso Digital logo" className="h-9 w-auto" />
            </span>
            <span className="text-lg font-bold text-white">{siteConfig.name}</span>
          </Link>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Explore
          </h3>
          <ul className="space-y-2">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Our Services
          </h3>
          <ul className="space-y-2">
            {services.map((s) => (
              <li key={s.id}>
                <Link to={`/services/${s.id}`} className="transition hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {hasContact && (
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="space-y-3">
              {email && (
                <li className="flex items-center gap-2">
                  <Mail size={18} className="shrink-0" />
                  <a
                    href={`mailto:${email}`}
                    className="break-all transition hover:text-white"
                  >
                    {email}
                  </a>
                </li>
              )}
              {phone && (
                <li className="flex items-center gap-2">
                  <Phone size={18} className="shrink-0" />
                  <a
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="transition hover:text-white"
                  >
                    {phone}
                  </a>
                </li>
              )}
              {address && (
                <li className="flex items-start gap-2">
                  <MapPin size={18} className="mt-0.5 shrink-0" />
                  <span>{address}</span>
                </li>
              )}
            </ul>
          </div>
        )}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 pb-24 pt-5 text-sm sm:flex-row sm:pb-5 sm:pr-24">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          {socials.length > 0 && (
            <div className="flex gap-5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  {s.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  )
}