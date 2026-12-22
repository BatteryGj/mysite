import type { ReactNode } from 'react'

export function Section({
  id,
  heading,
  children,
}: {
  id: string
  heading: string
  children: ReactNode
}) {
  const headingId = `${id}-heading`
  return (
    <section id={id} aria-labelledby={headingId} className="border-t border-border">
      <div className="mx-auto grid max-w-5xl gap-8 px-5 py-16 md:grid-cols-[180px_1fr] md:gap-12 md:px-8 md:py-24">
        <h2
          id={headingId}
          className="text-2xl font-bold tracking-tight text-foreground md:text-3xl"
        >
          {heading}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}
