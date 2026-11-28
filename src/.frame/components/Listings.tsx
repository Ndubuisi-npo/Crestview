import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Bath, BedDouble, MapPin, Ruler } from 'lucide-react'

import { LISTINGS, PRICE_RANGES, formatPrice, type Currency, type Filters, type Listing } from './data'

export function Listings({ filters, currency, onReset }: { filters: Filters; currency: Currency; onReset: () => void }) {
  const range = PRICE_RANGES.find((p) => p.label === filters.price)
  const results = LISTINGS.filter(
    (l) =>
      (filters.location === 'Any' || l.location === filters.location) &&
      (filters.type === 'Any' || l.type === filters.type) &&
      (!range || (l.price >= range.min && l.price < range.max)),
  )
  const filtered = filters.location !== 'Any' || filters.type !== 'Any' || filters.price !== 'Any'

  return (
    <section id="properties" className="mx-auto max-w-7xl scroll-mt-20 px-5 pb-24 pt-20 sm:px-8 lg:pb-32 lg:pt-28">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-[44px] sm:leading-[1.1]">Featured homes & land</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Every listing sits on land we hold title to, inspected and documented before it goes on sale.
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span className="whitespace-nowrap text-muted">
            {results.length} of {LISTINGS.length} properties
          </span>
          {filtered && (
            <button onClick={onReset} className="whitespace-nowrap font-semibold text-forest underline decoration-brass underline-offset-4 hover:decoration-forest">
              Clear filters
            </button>
          )}
        </div>
      </div>

      {results.length === 0 ? (
        <div className="mt-12 border-y border-line py-16 text-center">
          <p className="font-display text-xl font-semibold text-ink">Nothing matches those filters yet.</p>
          <p className="mx-auto mt-2 max-w-md text-muted">New phases open every quarter. Tell us what you’re looking for and we’ll call you first.</p>
          <a href="#booking" className="mt-6 inline-flex rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white">
            Register interest
          </a>
        </div>
      ) : (
        <motion.div layout className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {results.map((l, i) => (
              <ListingCard key={l.id} listing={l} currency={currency} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  )
}

function ListingCard({ listing: l, currency, index }: { listing: Listing; currency: Currency; index: number }) {
  return (
    <motion.a
      layout
      href="#booking"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.04, 0.2), ease: [0.23, 1, 0.32, 1] }}
      className="group flex flex-col"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-bone">
        <img
          src={l.image}
          alt={`${l.title} at ${l.estate}`}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${
            l.status === 'Ready' ? 'bg-forest text-white' : 'bg-brass-light text-forest-deep'
          }`}
        >
          {l.status}
        </span>
        <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-forest opacity-0 transition-[opacity,transform] duration-200 ease-out group-hover:opacity-100 sm:translate-y-1 sm:group-hover:translate-y-0">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-center gap-1.5 text-sm text-muted">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">
            {l.estate} · {l.location}
          </span>
        </div>
        <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-ink">{l.title}</h3>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
          {l.beds !== undefined && (
            <span className="flex items-center gap-1.5">
              <BedDouble className="h-4 w-4" /> {l.beds} beds
            </span>
          )}
          {l.baths !== undefined && (
            <span className="flex items-center gap-1.5">
              <Bath className="h-4 w-4" /> {l.baths} baths
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <Ruler className="h-4 w-4" /> {l.sqm} sqm
          </span>
        </div>
        <div className="mt-auto pt-5">
          <div className="flex items-baseline justify-between gap-3 border-t border-line pt-4">
            <span className="font-display text-2xl font-semibold text-forest">{formatPrice(l.price, currency)}</span>
            <span className="text-xs font-medium text-brass-dark">{l.title_doc}</span>
          </div>
        </div>
      </div>
    </motion.a>
  )
}
