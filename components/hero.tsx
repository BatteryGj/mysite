import Image from 'next/image'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { site } from '@/lib/site-data'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

function ProfilePhoto() {
  const { photo } = site.hero
  return (
    <div className="relative size-[184px] shrink-0 md:size-[272px]">
      <svg
        className="absolute inset-0 size-full -rotate-90"
        viewBox="0 0 100 100"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="50" cy="50" r="49" fill="none" className="stroke-border" strokeWidth="0.6" />
        <circle
          cx="50"
          cy="50"
          r="49"
          fill="none"
          className="totp-ring stroke-primary"
          strokeWidth="0.9"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray="100"
        />
      </svg>
      <div className="absolute inset-3 overflow-hidden rounded-full border border-border md:inset-4">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority
          sizes="(min-width: 768px) 240px, 160px"
          className="object-cover"
        />
      </div>
    </div>
  )
}

export function Hero() {
  const { hero } = site
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="mx-auto flex max-w-5xl flex-col-reverse items-start gap-10 px-5 pt-32 pb-20 md:flex-row md:items-center md:justify-between md:gap-16 md:px-8 md:pt-44 md:pb-32"
    >
      <div className="flex flex-col gap-6">
        <h1
          id="hero-title"
          className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl"
        >
          {hero.title}
        </h1>
        <p className="text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          {hero.subtitle}
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={`#${hero.primaryCta.target}`}
            className={cn(buttonVariants({ size: 'lg' }), 'h-11 px-5 text-sm')}
          >
            {hero.primaryCta.label}
            <ArrowDown aria-hidden />
          </a>
          <a
            href={hero.githubCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11 px-5 text-sm')}
          >
            {hero.githubCta.label}
            <ArrowUpRight aria-hidden />
            <span className="sr-only">(새 탭에서 열림)</span>
          </a>
        </div>
      </div>
      <ProfilePhoto />
    </section>
  )
}
