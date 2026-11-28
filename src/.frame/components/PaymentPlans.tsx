import React, { useState } from 'react'
import { motion } from 'framer-motion'

import { formatPrice, type Currency } from './data'

const MONTH_OPTIONS = [3, 6, 12, 18, 24]

const PLANS = [
  { name: 'Outright', detail: 'Pay in full within 30 days', note: '5% discount' },
  { name: 'Up to 12 months', detail: 'From 30% deposit', note: '0% interest' },
  { name: '18–24 months', detail: 'Off-plan homes only, from 40% deposit', note: '8% fixed premium' },
]

export function PaymentPlans({ currency }: { currency: Currency }) {
  const [price, setPrice] = useState(165_000_000)
  const [depositPct, setDepositPct] = useState(30)
  const [months, setMonths] = useState(12)

  const deposit = (price * depositPct) / 100
  const premium = months > 12 ? 0.08 : 0
  const balance = (price - deposit) * (1 + premium)
  const monthly = balance / months
  const total = deposit + balance

  return (
    <section id="payment" className="scroll-mt-20 bg-paper">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:py-32">
        <div>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-[44px] sm:leading-[1.1]">Pay as we build</h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            Spread the cost of your home over up to 24 months, with fixed naira pricing locked the day you pay your deposit. No bank loan, no hidden charges.
          </p>
          <ul className="mt-10 border-t border-line">
            {PLANS.map((p) => (
              <li key={p.name} className="flex items-start justify-between gap-4 border-b border-line py-5">
                <div>
                  <p className="font-display text-lg font-semibold text-ink">{p.name}</p>
                  <p className="mt-1 text-sm text-muted">{p.detail}</p>
                </div>
                <span className="whitespace-nowrap rounded-full bg-bone px-3 py-1 text-xs font-semibold text-forest">{p.note}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-[0_1px_0_rgba(20,32,26,0.06),0_30px_60px_-30px_rgba(10,42,33,0.25)] ring-1 ring-line sm:p-10">
          <h3 className="font-display text-xl font-semibold text-ink">Instalment calculator</h3>

          <div className="mt-8 space-y-8">
            <Slider
              label="Property price"
              display={formatPrice(price, 'NGN', false)}
              min={20_000_000}
              max={900_000_000}
              step={1_000_000}
              value={price}
              onChange={setPrice}
            />
            <Slider label="Initial deposit" display={`${depositPct}%`} min={10} max={60} step={5} value={depositPct} onChange={setDepositPct} />

            <div>
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium text-muted">Duration</span>
                <span className="font-display text-base font-semibold text-ink">{months} months</span>
              </div>
              <div className="mt-3 grid grid-cols-5 gap-2">
                {MONTH_OPTIONS.map((m) => (
                  <button
                    key={m}
                    onClick={() => setMonths(m)}
                    className={`rounded-xl border py-2.5 text-sm font-semibold transition-colors duration-150 ${
                      months === m ? 'border-forest bg-forest text-white' : 'border-line text-ink hover:border-forest/40'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-2xl bg-forest p-6 text-white sm:p-8">
            <p className="text-sm text-white/70">Monthly payment</p>
            <motion.p
              key={Math.round(monthly)}
              initial={{ opacity: 0.4, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              className="mt-1 font-display text-4xl font-semibold tracking-tight sm:text-5xl"
            >
              {formatPrice(monthly, 'NGN', false)}
            </motion.p>
            {currency !== 'NGN' && (
              <p className="mt-2 text-sm text-brass-light">≈ {formatPrice(monthly, currency, false)} per month at today’s rate</p>
            )}
            <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-white/15 pt-5 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-white/60">Deposit today</dt>
                <dd className="mt-1 font-semibold">{formatPrice(deposit, 'NGN')}</dd>
              </div>
              <div>
                <dt className="text-white/60">Balance{premium ? ' (incl. 8%)' : ''}</dt>
                <dd className="mt-1 font-semibold">{formatPrice(balance, 'NGN')}</dd>
              </div>
              <div>
                <dt className="text-white/60">Total cost</dt>
                <dd className="mt-1 font-semibold">{formatPrice(total, 'NGN')}</dd>
              </div>
            </dl>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            Indicative only. Your final schedule is set out in the contract of sale and depends on the property and phase.
          </p>
        </div>
      </div>
    </section>
  )
}

function Slider(props: { label: string; display: string; min: number; max: number; step: number; value: number; onChange: (v: number) => void }) {
  const pct = ((props.value - props.min) / (props.max - props.min)) * 100
  return (
    <label className="block">
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-sm font-medium text-muted">{props.label}</span>
        <span className="font-display text-base font-semibold text-ink">{props.display}</span>
      </div>
      <input
        type="range"
        min={props.min}
        max={props.max}
        step={props.step}
        value={props.value}
        onChange={(e) => props.onChange(Number(e.target.value))}
        className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-forest [&::-webkit-slider-thumb]:shadow-[0_1px_4px_rgba(0,0,0,0.3)] [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:duration-150 [&::-webkit-slider-thumb]:active:scale-110 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-[3px] [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-forest"
        style={{ background: `linear-gradient(to right, var(--color-forest) ${pct}%, var(--color-line) ${pct}%)` }}
      />
    </label>
  )
}
