import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

import type { Currency } from './data'
import { Logo } from './Logo'

const LINKS = [
  { label: 'Properties', href: '#properties' },
  { label: 'Estates', href: '#estate' },
  { label: 'Payment plans', href: '#payment' },
  { label: 'Diaspora', href: '#diaspora' },
  { label: 'Insights', href: '#insights' },
]

const CURRENCIES: Currency[] = ['NGN', 'GBP', 'USD', 'CAD']

export function Nav({ currency, onCurrencyChange }: { currency: Currency; onCurrencyChange: (c: Currency) => void }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:h-20">
        <a href="#top" className="flex shrink-0 items-center gap-2.5">
          <Logo className="h-8 w-8 text-forest" />
          <span className="font-display text-[17px] font-semibold tracking-tight text-forest">Crestview</span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="whitespace-nowrap text-sm font-medium text-muted transition-colors duration-150 hover:text-forest"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center rounded-full border border-line bg-white p-0.5 sm:flex" role="group" aria-label="Display currency">
            {CURRENCIES.map((c) => (
              <button
                key={c}
                onClick={() => onCurrencyChange(c)}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors duration-150 ${
                  currency === c ? 'bg-forest text-white' : 'text-muted hover:text-forest'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <a
            href="#booking"
            className="hidden whitespace-nowrap rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-forest-soft active:scale-[0.97] md:inline-flex"
          >
            Book inspection
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-forest lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="border-t border-line bg-paper px-5 pb-6 pt-2 lg:hidden"
          >
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-line py-3.5 font-display text-lg font-medium text-ink">
                {l.label}
              </a>
            ))}
            <div className="mt-5 flex items-center gap-1 rounded-full border border-line bg-white p-0.5 sm:hidden">
              {CURRENCIES.map((c) => (
                <button
                  key={c}
                  onClick={() => onCurrencyChange(c)}
                  className={`flex-1 rounded-full py-1.5 text-xs font-semibold ${currency === c ? 'bg-forest text-white' : 'text-muted'}`}
                >
                  {c}
                </button>
              ))}
            </div>
            <a href="#booking" onClick={() => setOpen(false)} className="mt-4 flex justify-center rounded-full bg-forest py-3 text-sm font-semibold text-white">
              Book inspection
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
