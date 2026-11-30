import { motion } from 'framer-motion'

export default function PageHeader({ eyebrow, title, text }) {
  return (
    <section className="bg-linear-to-b from-blue-50 to-white">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-6xl px-4 py-16 text-center sm:py-20"
      >
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand">
          {eyebrow}
        </p>
        <h1 className="text-4xl font-extrabold text-brand-dark sm:text-5xl">{title}</h1>
        {text && <p className="mx-auto mt-4 max-w-2xl text-slate-600">{text}</p>}
      </motion.div>
    </section>
  )
}