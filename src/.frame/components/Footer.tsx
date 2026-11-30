import React from 'react'

import { Logo } from './Logo'
import { WHATSAPP, WHATSAPP_NUMBER } from './data'

const COLUMNS: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: 'Properties',
    links: [
      { label: 'Lekki', href: '#properties' },
      { label: 'Ibeju-Lekki', href: '#properties' },
      { label: 'Ikoyi', href: '#properties' },
      { label: 'Abuja-Gwarinpa', href: '#properties' },
      { label: 'Lugbe', href: '#properties' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Crestview', href: '#trust' },
      { label: 'Completed estates', href: '#estate' },
      {
        label: 'Careers',
        href: `${WHATSAPP}?text=${encodeURIComponent('Hi, I would like to ask about careers at Crestview.')}`,
        external: true,
      },
      {
        label: 'Press',
        href: `${WHATSAPP}?text=${encodeURIComponent('Hi, I have a press inquiry for Crestview.')}`,
        external: true,
      },
    ],
  },
  {
    title: 'Buyers',
    links: [
      { label: 'Payment plans', href: '#payment' },
      { label: 'Diaspora buyers', href: '#diaspora' },
      { label: 'Title documents', href: '#trust' },
      { label: 'FAQs', href: '#booking' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="bg-forest-deep text-white">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-20 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[4fr_8fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <Logo className="h-9 w-9 text-forest-soft" />
              <span className="font-display text-xl font-semibold tracking-tight">Crestview Properties</span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">
              A real estate website demo. Details shown are illustrative.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {COLUMNS.map((c) => (
              <div key={c.title}>
                <p className="text-sm font-semibold text-brass-light">{c.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        target={l.external ? '_blank' : undefined}
                        rel={l.external ? 'noreferrer' : undefined}
                        className="text-sm text-white/70 transition-colors duration-150 hover:text-white"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-10">
          <p className="text-sm font-semibold">Demo contact</p>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            aria-label={`Chat or call Crestview on WhatsApp at ${WHATSAPP_NUMBER}`}
            className="mt-2 inline-block text-sm text-brass-light transition-colors hover:text-white"
          >
            Chat or call on WhatsApp · {WHATSAPP_NUMBER}
          </a>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Crestview Properties.</p>
          <p>Property, progress, and market details are illustrative demo content.</p>
        </div>
      </div>
    </footer>
  )
}
