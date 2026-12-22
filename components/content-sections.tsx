import { site } from '@/lib/site-data'
import { Section } from '@/components/section'

function Tags({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null
  return (
    <ul className="flex flex-wrap gap-2" aria-label="사용 기술">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-md border border-border px-2 py-0.5 font-mono text-xs text-muted-foreground"
        >
          {tag}
        </li>
      ))}
    </ul>
  )
}

export function About() {
  const { about } = site
  return (
    <Section id="about" heading={about.heading}>
      <dl className="grid gap-x-10 sm:grid-cols-2">
        {about.items.map((item) => (
          <div key={item.label} className="flex flex-col gap-1 border-b border-border py-5">
            <dt className="text-sm text-muted-foreground">{item.label}</dt>
            <dd className="text-lg font-semibold text-foreground">{item.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

export function Projects() {
  const { projects } = site
  return (
    <Section id="projects" heading={projects.heading}>
      <div className="flex flex-col gap-6">
        <ul className="grid gap-6 lg:grid-cols-2">
          {projects.featured.map((p) => (
            <li
              key={p.title}
              className="flex flex-col gap-6 rounded-xl border border-border bg-card p-6 md:p-8"
            >
              <div className="flex flex-col gap-2">
                <span className="font-mono text-sm text-primary">{p.year}</span>
                <h3 className="text-balance text-xl font-bold text-foreground md:text-2xl">
                  {p.title}
                </h3>
              </div>
              {p.metrics.length > 0 ? (
                <dl className="grid grid-cols-2 gap-4 border-t border-border pt-6">
                  {p.metrics.map((m) => (
                    <div key={m.label} className="flex flex-col-reverse gap-1">
                      <dt className="text-sm text-muted-foreground">{m.label}</dt>
                      <dd className="whitespace-nowrap text-2xl font-bold sm:text-3xl tracking-tight text-primary md:text-4xl lg:text-3xl xl:text-4xl">
                        {m.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="border-t border-border pt-6 leading-relaxed text-foreground">
                  {p.description}
                </p>
              )}
              {p.metrics.length > 0 && (
                <p className="sr-only">{p.description}</p>
              )}
              <div className="mt-auto">
                <Tags tags={p.tags} />
              </div>
            </li>
          ))}
        </ul>

        <ul className="grid gap-6 sm:grid-cols-2">
          {projects.compact.map((p) => (
            <li
              key={p.title}
              className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5"
            >
              <span className="font-mono text-xs text-primary">{p.year}</span>
              <h3 className="text-lg font-semibold text-foreground">{p.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              <div className="mt-auto pt-1">
                <Tags tags={p.tags} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

export function Activities() {
  const { activities } = site
  return (
    <Section id="activities" heading={activities.heading}>
      <ol className="flex flex-col border-l border-border">
        {activities.items.map((item) => (
          <li key={item.title} className="relative flex flex-col gap-2 pb-10 pl-6 last:pb-0">
            <span
              className="absolute top-1.5 -left-[5px] size-[9px] rounded-full border-2 border-primary bg-background"
              aria-hidden="true"
            />
            <span className="font-mono text-sm text-primary">{item.period}</span>
            <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
            {'detail' in item && item.detail && (
              <p className="leading-relaxed text-muted-foreground">{item.detail}</p>
            )}
            {item.roles.length > 0 && (
              <ul className="flex flex-col gap-1.5 pt-1">
                {item.roles.map((role) => (
                  <li key={role.label} className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-medium text-foreground">{role.label}</span>
                    <span className="font-mono text-sm text-muted-foreground">
                      {role.period}
                      {role.current && ', 현재'}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Skills() {
  const { skills } = site
  return (
    <Section id="skills" heading={skills.heading}>
      <dl className="flex flex-col">
        {skills.groups.map((g) => (
          <div
            key={g.label}
            className="flex flex-col gap-2 border-b border-border py-5 first:pt-0 sm:flex-row sm:items-baseline sm:gap-8"
          >
            <dt className="text-sm text-muted-foreground sm:w-36 sm:shrink-0">{g.label}</dt>
            <dd className="font-mono text-lg text-foreground">{g.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
