'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { site } from '@/lib/site-data'
import { Section } from '@/components/section'

export function Contact() {
  const { contact } = site
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current)
  }, [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      if (timer.current) clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <Section id="contact" heading={contact.heading}>
      <dl className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-border pb-5 sm:flex-row sm:items-center sm:gap-8">
          <dt className="text-sm text-muted-foreground sm:w-36 sm:shrink-0">Email</dt>
          <dd className="flex min-w-0 flex-wrap items-center gap-3">
            <a
              href={`mailto:${contact.email}`}
              className="rounded-sm break-all text-lg font-semibold text-foreground underline-offset-4 hover:text-primary hover:underline md:text-xl"
            >
              {contact.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-sm text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
              {copied ? contact.copiedLabel : contact.copyLabel}
              <span className="sr-only">이메일 주소</span>
            </button>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? contact.copiedLabel : ''}
            </span>
          </dd>
        </div>
        <div className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:gap-8">
          <dt className="text-sm text-muted-foreground sm:w-36 sm:shrink-0">GitHub</dt>
          <dd className="min-w-0">
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm break-all font-mono text-base text-foreground underline-offset-4 hover:text-primary hover:underline md:text-lg"
            >
              {contact.github.replace('https://', '')}
              <span className="sr-only"> (새 탭에서 열림)</span>
            </a>
          </dd>
        </div>
      </dl>
    </Section>
  )
}
