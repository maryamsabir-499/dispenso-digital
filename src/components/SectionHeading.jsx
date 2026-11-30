import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, text }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-extrabold text-brand-dark sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-slate-600">{text}</p>}
    </Reveal>
  )
}