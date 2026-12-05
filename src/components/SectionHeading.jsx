export default function SectionHeading({ title, children }) {
  return (
    <div className="mb-12 max-w-2xl">
      <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h2>
      <div className="mt-4 h-1 w-16 rounded-full bg-brand-500" aria-hidden="true" />
      {children && <p className="mt-5 text-lg leading-relaxed text-white/70">{children}</p>}
    </div>
  )
}
