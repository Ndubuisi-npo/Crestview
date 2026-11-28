import React from 'react'

import { Logo } from './Logo'

const OFFICES = [
  { city: 'Lagos — Head office', lines: ['Plot 14, Admiralty Way', 'Lekki Phase 1, Lagos'], phone: '+234 809 000 1234' },
  { city: 'Abuja', lines: ['22 Aminu Kano Crescent', 'Wuse II, Abuja FCT'], phone: '+234 809 000 5678' },
  { city: 'London — Diaspora desk', lines: ['3rd Floor, 1 Canada Square', 'Canary Wharf, E14 5AB'], phone: '+44 20 3870 4410' },
]

const COLUMNS = [
  { title: 'Properties', links: ['Lekki', 'Ibeju-Lekki', 'Ikoyi', 'Abuja-Gwarinpa', 'Lugbe'] },
  { title: 'Company', links: ['About Crestview', 'Completed estates', 'Careers', 'Press'] },
  { title: 'Buyers', links: ['Payment plans', 'Diaspora buyers', 'Title documents', 'FAQs'] },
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
              Titled homes and land in Lagos and Abuja, for Nigerians at home and abroad. RC 845219.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {COLUMNS.map((c) => (
              <div key={c.title}>
                <p className="text-sm font-semibold text-brass-light">{c.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a href="#top" className="text-sm text-white/70 transition-colors duration-150 hover:text-white">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-8 border-t border-white/10 pt-10 sm:grid-cols-3">
          {OFFICES.map((o) => (
            <address key={o.city} className="not-italic">
              <p className="text-sm font-semibold">{o.city}</p>
              {o.lines.map((line) => (
                <p key={line} className="mt-1 text-sm text-white/65">
                  {line}
                </p>
              ))}
              <p className="mt-2 text-sm text-brass-light">{o.phone}</p>
            </address>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:justify-between">
          <p>© 2024 Crestview Properties Ltd. Registered with LASRERA (LASRERA/DEV/0418) and REDAN.</p>
          <p>Prices and exchange rates are indicative and subject to contract.</p>
        </div>
      </div>
    </footer>
  )
}
