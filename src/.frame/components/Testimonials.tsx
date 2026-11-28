import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import { IMAGES } from './data'

const QUOTES = [
  {
    name: 'Dr. Adaeze Okonkwo',
    role: 'Consultant, NHS · London',
    bought: '4-bed semi-detached, Crestview Gardens Lekki',
    image: IMAGES.portrait1,
    quote:
      'I’d been burnt once before by a “developer” in Ajah. With Crestview I saw the C of O before I paid a kobo, watched my house go up on monthly video updates, and my mum collected the keys on my behalf. I didn’t fly home once.',
  },
  {
    name: 'Tunde Bakare',
    role: 'Software engineer · Toronto',
    bought: '600 sqm plot, Crestview Meadows Ibeju-Lekki',
    image: IMAGES.portrait2,
    quote:
      'Paying in Canadian dollars and getting receipts in both currencies made it easy to keep my accountant happy. The 12-month plan meant I didn’t touch my RRSP. The plot is already worth more than I paid.',
  },
  {
    name: 'Emeka & Halima Nwosu',
    role: 'Civil servant & architect · Abuja',
    bought: '4-bed terrace, Crestview Court Gwarinpa',
    image: IMAGES.portrait3,
    quote:
      'Halima is an architect, so she checked everything — the drainage falls, the slab, the finishes. She had very little to complain about, which says a lot. We moved in two weeks before the date in our contract.',
  },
]

export function Testimonials() {
  const [active, setActive] = useState(0)
  const q = QUOTES[active]
  return (
    <section className="border-t border-line bg-bone">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-[44px] sm:leading-[1.1]">From the people who own them</h2>

        <div className="mt-14 grid gap-10 lg:grid-cols-[4fr_8fr] lg:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-line lg:aspect-auto lg:min-h-[480px]">
            <AnimatePresence initial={false}>
              <motion.img
                key={q.image}
                src={q.image}
                alt={q.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
          </div>

          <div className="flex min-w-0 flex-col">
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              >
                <span className="font-display text-7xl leading-none text-brass" aria-hidden>
                  “
                </span>
                <blockquote className="-mt-4 font-display text-2xl font-medium leading-snug tracking-tight text-ink sm:text-[32px] sm:leading-[1.3]">
                  {q.quote}
                </blockquote>
                <figcaption className="mt-8">
                  <p className="font-semibold text-ink">{q.name}</p>
                  <p className="mt-0.5 text-sm text-muted">{q.role}</p>
                  <p className="mt-0.5 text-sm text-brass-dark">{q.bought}</p>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <div className="mt-auto flex flex-wrap gap-3 pt-10">
              {QUOTES.map((x, i) => (
                <button
                  key={x.name}
                  onClick={() => setActive(i)}
                  className={`flex items-center gap-3 rounded-full border py-1.5 pl-1.5 pr-4 transition-colors duration-150 ${
                    i === active ? 'border-forest bg-white' : 'border-line hover:border-forest/40'
                  }`}
                  aria-pressed={i === active}
                >
                  <img src={x.image} alt="" className="h-9 w-9 rounded-full object-cover" />
                  <span className={`whitespace-nowrap text-sm font-medium ${i === active ? 'text-ink' : 'text-muted'}`}>{x.name.split(' ')[0] === 'Dr.' ? 'Adaeze' : x.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
