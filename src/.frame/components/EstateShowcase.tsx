import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Droplets, FileCheck2, Route, ShieldCheck, Zap, Fence } from 'lucide-react'

import { IMAGES } from './data'

const FEATURES = [
  { icon: Fence, title: 'Gated & fenced', body: 'Perimeter wall with a single controlled entrance and resident access cards.' },
  { icon: FileCheck2, title: 'Certificate of Occupancy', body: 'Lagos State C of O on the entire 14-hectare parcel. Deed of assignment on allocation.' },
  { icon: Route, title: 'Asphalt roads', body: '7.3 m dual-lane estate roads with kerbs, street lighting and walkways.' },
  { icon: Droplets, title: 'Engineered drainage', body: 'Covered concrete channels sized for Lagos rainfall, discharging to the lagoon outfall.' },
  { icon: ShieldCheck, title: '24/7 security', body: 'Manned gatehouse, CCTV on every street and a dedicated patrol team.' },
  { icon: Zap, title: 'Independent power', body: 'Estate-wide 1.5 MVA gas plant with solar backup on common areas.' },
]

const UPDATES = [
  { date: 'Oct 2024', title: 'Phase II roofing complete', body: 'All 48 semi-detached units roofed. Window installation begins on Block C.', done: true },
  { date: 'Aug 2024', title: 'Clubhouse frame topped out', body: 'Pool excavation and tennis court base laid.', done: true },
  { date: 'May 2024', title: 'Drainage network finished', body: '3.2 km of covered channels inspected and signed off by LASBCA.', done: true },
  { date: 'Q1 2025', title: 'Phase II handover', body: 'Keys to first 24 owners, with snag-list walkthroughs on video for diaspora buyers.', done: false },
]

type Tab = 'plan' | 'progress'

export function EstateShowcase() {
  const [tab, setTab] = useState<Tab>('plan')
  return (
    <section id="estate" className="scroll-mt-20 bg-forest-deep text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div>
            <p className="text-sm font-medium text-brass-light">Featured estate · Chevron, Lekki</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-[44px] sm:leading-[1.1]">Crestview Gardens</h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/75">
              A 112-home gated community ten minutes from the Lekki–Epe Expressway, built around a two-acre central park, clubhouse and pool.
            </p>

            <dl className="mt-10 grid grid-cols-3 gap-6 border-y border-white/15 py-6">
              <div>
                <dt className="text-xs text-white/60">Homes</dt>
                <dd className="mt-1 font-display text-2xl font-semibold">112</dd>
              </div>
              <div>
                <dt className="text-xs text-white/60">Sold</dt>
                <dd className="mt-1 font-display text-2xl font-semibold">87</dd>
              </div>
              <div>
                <dt className="text-xs text-white/60">From</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-brass-light">₦118M</dd>
              </div>
            </dl>

            <ul className="mt-4 divide-y divide-white/10">
              {FEATURES.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex gap-4 py-4">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brass-light" strokeWidth={1.75} />
                  <div className="min-w-0">
                    <p className="font-semibold">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/65">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <div className="flex gap-1 rounded-full bg-white/10 p-1 sm:inline-flex" role="tablist">
              {(
                [
                  { id: 'plan', label: 'Site plan' },
                  { id: 'progress', label: 'Construction progress' },
                ] as { id: Tab; label: string }[]
              ).map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={tab === t.id}
                  onClick={() => setTab(t.id)}
                  className="relative flex-1 whitespace-nowrap rounded-full px-5 py-2 text-sm font-semibold sm:flex-none"
                >
                  {tab === t.id && (
                    <motion.span layoutId="estate-tab" className="absolute inset-0 rounded-full bg-paper" transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }} />
                  )}
                  <span className={`relative transition-colors duration-200 ${tab === t.id ? 'text-forest-deep' : 'text-white/80'}`}>{t.label}</span>
                </button>
              ))}
            </div>

            <div className="mt-6">
              <AnimatePresence mode="wait" initial={false}>
                {tab === 'plan' ? (
                  <motion.div
                    key="plan"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <div className="overflow-hidden rounded-2xl bg-paper">
                      <img src={IMAGES.sitePlan} alt="Crestview Gardens site plan with central park, clubhouse and 112 plots" className="w-full" />
                    </div>
                    <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
                      <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm bg-paper" /> Residential plots</span>
                      <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm bg-forest-soft ring-1 ring-white/30" /> Park & landscaping</span>
                      <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm bg-brass" /> Gatehouse & clubhouse</span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="progress"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                    className="grid gap-6 sm:grid-cols-[1fr_1fr]"
                  >
                    <div className="sm:col-span-2">
                      <div className="flex items-baseline justify-between">
                        <span className="font-semibold">Phase II · 48 homes</span>
                        <span className="font-display text-2xl font-semibold text-brass-light">72%</span>
                      </div>
                      <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '72%' }}
                          transition={{ duration: 0.3, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
                          className="h-full rounded-full bg-brass"
                        />
                      </div>
                    </div>
                    <div className="overflow-hidden rounded-2xl">
                      <img src={IMAGES.construction} alt="Block work on a Phase II duplex at Crestview Gardens" className="aspect-[4/5] h-full w-full object-cover" />
                    </div>
                    <ol className="relative border-l border-white/15 pl-6">
                      {UPDATES.map((u) => (
                        <li key={u.title} className="relative pb-6 last:pb-0">
                          <span
                            className={`absolute -left-[29px] top-1 h-2.5 w-2.5 rounded-full ${u.done ? 'bg-brass' : 'border border-white/50 bg-forest-deep'}`}
                          />
                          <p className="text-xs font-medium text-white/55">{u.date}</p>
                          <p className="mt-1 font-semibold">{u.title}</p>
                          <p className="mt-1 text-sm leading-relaxed text-white/65">{u.body}</p>
                        </li>
                      ))}
                    </ol>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
