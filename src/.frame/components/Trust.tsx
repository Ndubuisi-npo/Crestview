import React from 'react'
import { BadgeCheck } from 'lucide-react'

import { IMAGES } from './data'

const TITLES = [
  { name: 'Certificate of Occupancy (C of O)', body: 'Issued by the state governor. Every Crestview estate in Lagos is covered by one before a single plot is sold.' },
  { name: 'Governor’s Consent', body: 'For resale homes, we perfect the transfer in your name and hand you the registered consent — not a promise of one.' },
  { name: 'Registered Survey & Deed of Assignment', body: 'Surveyed by a licensed surveyor, charted at the Surveyor-General’s office, executed with your lawyer present.' },
]

const PARTNERS = ['Stanbic IBTC', 'Access Bank', 'FBNQuest', 'Zenith Bank', 'Lagos HOMS', 'FMBN']

export function Trust() {
  return (
    <section id="trust" className="scroll-mt-20 border-t border-line bg-bone">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[7fr_5fr] lg:items-end">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-[44px] sm:leading-[1.1]">Why buyers trust Crestview</h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
              In Nigerian real estate, the paperwork is the property. We built our business on getting it right first.
            </p>
          </div>
          <div className="flex items-end gap-5">
            <span className="font-display text-7xl font-semibold leading-none tracking-tight text-forest sm:text-8xl">1,240</span>
            <span className="pb-2 text-sm leading-snug text-muted">
              homes and plots handed over
              <br />
              with full title, since 2009
            </span>
          </div>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div className="overflow-hidden rounded-2xl">
            <img src={IMAGES.documents} alt="A certificate of title, fountain pen and house key on a desk" className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto" />
          </div>
          <div>
            <ul className="border-t border-line">
              {TITLES.map((t) => (
                <li key={t.name} className="flex gap-4 border-b border-line py-6">
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-brass-dark" strokeWidth={1.75} />
                  <div>
                    <p className="font-display text-lg font-semibold text-ink">{t.name}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{t.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <dl className="mt-8 grid grid-cols-3 gap-6">
              <div>
                <dt className="text-xs text-muted">Years building</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-ink">15</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Estates delivered</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-ink">11</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Title disputes</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-ink">0</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-20 border-t border-line pt-10">
          <p className="text-sm text-muted">Example financial institutions · No affiliation implied</p>
          <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            {PARTNERS.map((p) => (
              <span key={p} className="whitespace-nowrap font-display text-lg font-semibold tracking-tight text-ink/45">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
