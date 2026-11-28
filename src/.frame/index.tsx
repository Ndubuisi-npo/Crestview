import React, { useState } from 'react'

import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Listings } from './components/Listings'
import { EstateShowcase } from './components/EstateShowcase'
import { PaymentPlans } from './components/PaymentPlans'
import { Trust } from './components/Trust'
import { Diaspora } from './components/Diaspora'
import { Testimonials } from './components/Testimonials'
import { Insights } from './components/Insights'
import { Booking } from './components/Booking'
import { Footer } from './components/Footer'
import { WhatsAppButton } from './components/WhatsAppButton'
import type { Currency, Filters } from './components/data'

type Props = Partial<typeof args>

export default function Home(props: Props) {
  const { currency: initialCurrency, bookingState } = { ...args, ...props }
  const [currency, setCurrency] = useState<Currency>(initialCurrency as Currency)
  const [filters, setFilters] = useState<Filters>({ location: 'Any', type: 'Any', price: 'Any' })

  React.useEffect(() => setCurrency(initialCurrency as Currency), [initialCurrency])

  return (
    <div className="min-w-0 bg-paper font-sans text-ink">
      <Nav currency={currency} onCurrencyChange={setCurrency} />
      <Hero filters={filters} onFiltersChange={setFilters} />
      <Listings filters={filters} currency={currency} onReset={() => setFilters({ location: 'Any', type: 'Any', price: 'Any' })} />
      <EstateShowcase />
      <PaymentPlans currency={currency} />
      <Trust />
      <Diaspora />
      <Testimonials />
      <Insights />
      <Booking initialState={bookingState as 'default' | 'submitted'} />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export const args = {
  currency: 'NGN',
  bookingState: 'default',
}

export const argTypes = {
  currency: { control: 'radio', options: ['NGN', 'GBP', 'USD', 'CAD'] },
  bookingState: { control: 'radio', options: ['default', 'submitted'] },
}
