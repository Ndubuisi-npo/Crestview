import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Search, Video } from 'lucide-react'

import { IMAGES, LOCATIONS, PRICE_RANGES, TYPES, type Filters } from './data'

const ease = [0.23, 1, 0.32, 1] as const

export function Hero({ filters, onFiltersChange }: { filters: Filters; onFiltersChange: (f: Filters) => void }) {
  return (
    <section id="top" className="relative">
      <div className="relative isolate overflow-hidden bg-forest-deep">
        <img src={IMAGES.hero} alt="Aerial view of a Crestview gated estate beside the Lekki lagoon at sunset" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-forest-deep/55 sm:bg-forest-deep/45" />

        <div className="mx-auto flex min-h-[600px] max-w-7xl flex-col justify-end px-5 pb-36 pt-24 sm:px-8 lg:min-h-[760px] lg:pb-44">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease }}
            className="mb-5 text-sm font-medium text-brass-light"
          >
            Lagos · Abuja — titled homes and land since 2009
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.05, ease }}
            className="max-w-4xl font-display text-[40px] font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[76px]"
          >
            Own a Home in Nigeria — From Anywhere in the World
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1, ease }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
          >
            Verified titles, transparent instalment plans and live video inspections — so you can buy in Lekki or Gwarinpa with the same confidence as buying in London or Toronto.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.15, ease }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#properties"
              className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brass px-7 py-4 text-sm font-semibold text-forest-deep transition-[background-color,transform] duration-150 hover:bg-brass-light active:scale-[0.97]"
            >
              View Properties
              <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
            </a>
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/40 bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-[background-color,transform] duration-150 hover:bg-white/20 active:scale-[0.97]"
            >
              <Video className="h-4 w-4" />
              Schedule Virtual Inspection
            </a>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-24 max-w-7xl px-5 sm:px-8 lg:-mt-28">
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2, ease }}
          onSubmit={(e) => {
            e.preventDefault()
            document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' })
          }}
          className="grid grid-cols-1 gap-1 rounded-2xl bg-white p-2 shadow-[0_24px_60px_-20px_rgba(10,42,33,0.35)] sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]"
        >
          <FilterSelect label="Location" value={filters.location} options={LOCATIONS} onChange={(v) => onFiltersChange({ ...filters, location: v })} />
          <FilterSelect label="Property type" value={filters.type} options={TYPES} onChange={(v) => onFiltersChange({ ...filters, type: v })} />
          <FilterSelect label="Price range" value={filters.price} options={PRICE_RANGES.map((p) => p.label)} onChange={(v) => onFiltersChange({ ...filters, price: v })} />
          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-xl bg-forest px-8 py-4 text-sm font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-forest-soft active:scale-[0.98] sm:col-span-2 lg:col-span-1"
          >
            <Search className="h-4 w-4" />
            Search
          </button>
        </motion.form>
      </div>
    </section>
  )
}

function FilterSelect({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <label className="relative block cursor-pointer rounded-xl px-4 py-3 transition-colors duration-150 hover:bg-paper lg:border-r lg:border-line lg:last-of-type:border-r-0">
      <span className="block text-xs font-medium text-muted">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-0.5 w-full cursor-pointer appearance-none bg-transparent pr-6 font-display text-[15px] font-semibold text-ink outline-none"
      >
        <option value="Any">Any {label.toLowerCase()}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute bottom-3.5 right-4 h-4 w-4 text-muted" />
    </label>
  )
}
