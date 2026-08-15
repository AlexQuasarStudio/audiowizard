import { cn } from '@/lib/utils'

export function Section({
  id,
  children,
  className,
  width = 'wide',
  muted = false,
}: {
  id?: string
  children: React.ReactNode
  /** classes for the inner container */
  className?: string
  width?: 'wide' | 'narrow'
  /** renders the section on the muted page background */
  muted?: boolean
}) {
  const container = cn(
    'mx-auto w-full px-5 py-20 lg:px-8 lg:py-24',
    width === 'narrow' ? 'max-w-4xl' : 'max-w-7xl',
    className,
  )

  if (muted) {
    return (
      <section id={id} className="bg-secondary/50">
        <div className={container}>{children}</div>
      </section>
    )
  }

  return (
    <section id={id} className={container}>
      {children}
    </section>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'start',
  className,
}: {
  eyebrow: string
  title: React.ReactNode
  lead?: React.ReactNode
  align?: 'start' | 'center'
  className?: string
}) {
  return (
    <div className={cn(align === 'center' ? 'text-center' : 'max-w-2xl', className)}>
      <p className="text-sm font-semibold uppercase tracking-widest text-brand">{eyebrow}</p>
      <h2 className="mt-3 text-balance text-3xl font-bold sm:text-4xl">{title}</h2>
      {lead && <p className="mt-4 text-pretty text-muted-foreground">{lead}</p>}
    </div>
  )
}
