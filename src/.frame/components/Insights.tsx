import React from 'react'
import { ArrowUpRight } from 'lucide-react'

import { IMAGES } from './data'

const LEAD = {
  category: 'Market report',
  title: 'Gwarinpa or Lugbe? Where Abuja’s next decade of growth is heading',
  excerpt:
    'With the Airport Road expansion complete and rents in Gwarinpa up 34% since 2022, we compare yields, title security and commute times for buyers choosing between Abuja’s two busiest corridors.',
  read: '9 min read',
  date: '14 Nov 2024',
  image: IMAGES.abuja,
}

const POSTS = [
  {
    category: 'Lagos',
    title: 'Ibeju-Lekki after the Dangote refinery: what land prices are really doing',
    read: '6 min read',
    date: '28 Oct 2024',
    image: IMAGES.land,
  },
  {
    category: 'Buyer’s guide',
    title: 'Buying off-plan from abroad: seven things to check before you pay a deposit',
    read: '7 min read',
    date: '9 Oct 2024',
    image: IMAGES.construction,
  },
]

export function Insights() {
  return (
    <section id="insights" className="scroll-mt-20 bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-[44px] sm:leading-[1.1]">Insights</h2>
          <a href="#insights" className="whitespace-nowrap text-sm font-semibold text-forest underline decoration-brass underline-offset-4 hover:decoration-forest">
            All articles
          </a>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-12">
          <a href="#insights" className="group block">
            <div className="overflow-hidden rounded-2xl">
              <img src={LEAD.image} alt="" className="aspect-[3/2] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]" />
            </div>
            <p className="mt-6 text-sm text-muted">
              <span className="font-semibold text-brass-dark">{LEAD.category}</span> · {LEAD.date} · {LEAD.read}
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold leading-snug tracking-tight text-ink transition-colors duration-150 group-hover:text-forest sm:text-3xl">
              {LEAD.title}
            </h3>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">{LEAD.excerpt}</p>
          </a>

          <div className="flex flex-col divide-y divide-line border-t border-line lg:border-t-0">
            {POSTS.map((p) => (
              <a key={p.title} href="#insights" className="group grid grid-cols-[1fr_120px] gap-5 py-6 first:pt-6 lg:first:pt-0 sm:grid-cols-[1fr_160px]">
                <div className="min-w-0">
                  <p className="text-sm text-muted">
                    <span className="font-semibold text-brass-dark">{p.category}</span> · {p.read}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug tracking-tight text-ink transition-colors duration-150 group-hover:text-forest">
                    {p.title}
                  </h3>
                  <p className="mt-3 flex items-center gap-1 text-sm font-semibold text-forest">
                    Read
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </p>
                </div>
                <div className="overflow-hidden rounded-xl">
                  <img src={p.image} alt="" className="aspect-square h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
