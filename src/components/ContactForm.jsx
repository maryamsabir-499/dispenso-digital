import { useState } from 'react'
import { siteConfig } from '../data/siteConfig'

const empty = { name: '', email: '', phone: '', message: '' }

export default function ContactForm() {
  const [values, setValues] = useState(empty)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const configured = Boolean(siteConfig.formEndpoint)

  const onChange = (e) => setValues({ ...values, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!configured || status === 'sending') return
    setStatus('sending')
    try {
      const res = await fetch(siteConfig.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...values,
          ...(siteConfig.formAccessKey && { access_key: siteConfig.formAccessKey }),
        }),
      })
      if (!res.ok) throw new Error('Request failed')
      setValues(empty)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const field =
    'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20'

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-700">Name *</label>
        <input id="name" name="name" required value={values.name} onChange={onChange} className={field} />
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">Email *</label>
        <input id="email" name="email" type="email" required value={values.email} onChange={onChange} className={field} />
      </div>
      <div>
        <label htmlFor="phone" className="mb-1 block text-sm font-medium text-slate-700">Phone</label>
        <input id="phone" name="phone" type="tel" value={values.phone} onChange={onChange} className={field} />
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-slate-700">Message *</label>
        <textarea id="message" name="message" rows={5} required value={values.message} onChange={onChange} className={field} />
      </div>

      <button
        type="submit"
        disabled={!configured || status === 'sending'}
        className="w-full rounded-full bg-brand-dark px-6 py-3 font-semibold text-white transition hover:bg-brand disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === 'sending' ? 'Sending...' : 'Send Message'}
      </button>

      {!configured && (
        <p className="text-sm text-amber-700">
          
        </p>
      )}
      {status === 'success' && (
        <p className="text-sm font-medium text-emerald-700">Thank you! Your message has been sent.</p>
      )}
      {status === 'error' && (
        <p className="text-sm font-medium text-red-600">Something went wrong. Please try again.</p>
      )}
    </form>
  )
}