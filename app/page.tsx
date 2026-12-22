import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { About, Activities, Projects, Skills } from '@/components/content-sections'
import { Contact } from '@/components/contact'
import { site } from '@/lib/site-data'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Projects />
        <Activities />
        <Skills />
        <Contact />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto max-w-5xl px-5 py-8 font-mono text-xs text-muted-foreground md:px-8">
          {'© 2026 '}
          {site.name}
        </div>
      </footer>
    </>
  )
}
