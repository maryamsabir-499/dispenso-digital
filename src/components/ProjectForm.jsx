import { useState } from 'react'
import { siteConfig } from '../data/siteConfig'
import { services } from '../data/content'

const empty = { name: '', email: '', phone: '', service: '', message: '' }

const field =
  'w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-800 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20'

export default function ContactForm() {
  const [data, setData] = useState(empty)
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const configured = Boolean(siteConfig.formEndpoint)

  const onChange = (e) =>
    setData((d) => ({ ...d, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!configured) return
    setStatus('sending')
    try {
      const payload = { ...data, subject: `New enquiry from ${data.name}` }
      if (siteConfig.formAccessKey) payload.access_key = siteConfig.formAccessKey
      const res = await fetch(siteConfig.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('success')
      setData(empty)
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-6 text-center">
        <h3 className="text-lg font-semibold text-green-800">Thank you!</h3>
        <p className="mt-1 text-green-700">
          We have received your message and will get back to you soon.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-4 rounded-full border border-green-700 px-5 py-2 text-sm font-semibold text-green-800"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-700">
            Full name *
          </label>
          <input id="name" name="name" required value={data.name} onChange={onChange} className={field} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
            Email *
          </label>
          <input id="email" name="email" type="email" required value={data.email} onChange={onChange} className={field} placeholder="you@example.com" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-medium text-slate-700">
            Phone / WhatsApp
          </label>
          <input id="phone" name="phone" type="tel" value={data.phone} onChange={onChange} className={field} placeholder="+92 ..." />
        </div>
        <div>
          <label htmlFor="service" className="mb-1 block text-sm font-medium text-slate-700">
            Service needed *
          </label>
          <select id="service" name="service" required value={data.service} onChange={onChange} className={field}>
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.id} value={s.title}>{s.title}</option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-slate-700">
          Project details *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={data.message}
          onChange={onChange}
          className={field}
          placeholder="Tell us about your project, goals and timeline."
        />
      </div>

      {status === 'error' && (
        <p className="text-sm text-red-600">
          Something went wrong. Please try again, or contact us on WhatsApp or email.
        </p>
      )}
      {!configured && (
        <p className="text-sm text-amber-700">
        </p>
      )}

      <button
        type="submit"
        disabled={!configured || status === 'sending'}
        className="w-full rounded-full bg-brand-dark px-6 py-3 font-semibold text-white transition hover:bg-brand disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === 'sending' ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  )
}