export type Currency = 'NGN' | 'GBP' | 'USD' | 'CAD'

export type Filters = { location: string; type: string; price: string }

export const LOCATIONS = ['Lekki', 'Ibeju-Lekki', 'Ikoyi', 'Abuja-Gwarinpa', 'Lugbe']
export const TYPES = ['Land', 'Terrace', 'Semi-detached', 'Detached Duplex']
export const PRICE_RANGES: { label: string; min: number; max: number }[] = [
  { label: 'Under ₦50M', min: 0, max: 50_000_000 },
  { label: '₦50M – ₦150M', min: 50_000_000, max: 150_000_000 },
  { label: '₦150M – ₦300M', min: 150_000_000, max: 300_000_000 },
  { label: 'Above ₦300M', min: 300_000_000, max: Infinity },
]

/** Indicative naira per unit, for display only. */
export const RATES: Record<Currency, { perUnit: number; symbol: string }> = {
  NGN: { perUnit: 1, symbol: '₦' },
  GBP: { perUnit: 2010, symbol: '£' },
  USD: { perUnit: 1550, symbol: '$' },
  CAD: { perUnit: 1125, symbol: 'C$' },
}

export function formatPrice(naira: number, currency: Currency, compact = true) {
  const { perUnit, symbol } = RATES[currency]
  const value = naira / perUnit
  if (!compact) {
    return symbol + Math.round(value).toLocaleString('en-GB')
  }
  if (value >= 1_000_000_000) return `${symbol}${trim(value / 1_000_000_000)}B`
  if (value >= 1_000_000) return `${symbol}${trim(value / 1_000_000)}M`
  if (value >= 1_000) return `${symbol}${trim(value / 1_000)}k`
  return `${symbol}${Math.round(value).toLocaleString('en-GB')}`
}

function trim(n: number) {
  return n >= 100 ? Math.round(n).toString() : n.toFixed(1).replace(/\.0$/, '')
}

export type Listing = {
  id: string
  title: string
  estate: string
  location: string
  type: string
  beds?: number
  baths?: number
  sqm: number
  price: number
  status: 'Off-plan' | 'Ready'
  title_doc: string
  image: string
}

export const LISTINGS: Listing[] = [
  {
    id: 'ikoyi-crest',
    title: '5-Bedroom Detached Duplex',
    estate: 'The Crest, Bourdillon',
    location: 'Ikoyi',
    type: 'Detached Duplex',
    beds: 5,
    baths: 6,
    sqm: 620,
    price: 850_000_000,
    status: 'Ready',
    title_doc: 'Governor’s Consent',
    image: 'https://cdn.magicpatterns.com/patterns/generated-images/f6ce501d-a6db-4f78-b0b6-9b3db09f4adc.jpg',
  },
  {
    id: 'lekki-semi',
    title: '4-Bedroom Semi-detached',
    estate: 'Crestview Gardens, Chevron',
    location: 'Lekki',
    type: 'Semi-detached',
    beds: 4,
    baths: 5,
    sqm: 320,
    price: 210_000_000,
    status: 'Ready',
    title_doc: 'C of O',
    image: 'https://cdn.magicpatterns.com/patterns/generated-images/36a28fe4-8e53-4182-8de6-55e47565abbb.jpg',
  },
  {
    id: 'gwarinpa-terrace',
    title: '4-Bedroom Terrace + BQ',
    estate: 'Crestview Court, 6th Avenue',
    location: 'Abuja-Gwarinpa',
    type: 'Terrace',
    beds: 4,
    baths: 5,
    sqm: 290,
    price: 165_000_000,
    status: 'Off-plan',
    title_doc: 'C of O',
    image: 'https://cdn.magicpatterns.com/patterns/generated-images/fd4e9889-7861-4922-8e1b-3f44257973d2.jpg',
  },
  {
    id: 'ibeju-land',
    title: '600 sqm Residential Plot',
    estate: 'Crestview Meadows, Eleko',
    location: 'Ibeju-Lekki',
    type: 'Land',
    sqm: 600,
    price: 28_500_000,
    status: 'Ready',
    title_doc: 'C of O',
    image: 'https://cdn.magicpatterns.com/patterns/generated-images/84c89257-fee9-41e8-944c-998233d3dde3.jpg',
  },
  {
    id: 'lekki-terrace',
    title: '3-Bedroom Terrace Maisonette',
    estate: 'Crestview Gardens, Chevron',
    location: 'Lekki',
    type: 'Terrace',
    beds: 3,
    baths: 4,
    sqm: 240,
    price: 118_000_000,
    status: 'Off-plan',
    title_doc: 'C of O',
    image: 'https://cdn.magicpatterns.com/patterns/generated-images/9d0f33a8-a7c5-4e7e-af34-c142476c58e7.jpg',
  },
  {
    id: 'lugbe-semi',
    title: '3-Bedroom Semi-detached',
    estate: 'Crestview Park, Airport Road',
    location: 'Lugbe',
    type: 'Semi-detached',
    beds: 3,
    baths: 4,
    sqm: 260,
    price: 78_000_000,
    status: 'Off-plan',
    title_doc: 'R of O',
    image: 'https://cdn.magicpatterns.com/patterns/generated-images/910e013c-38bc-4b03-8b6b-c80cd1f2dafc.jpg',
  },
]

export const IMAGES = {
  hero: 'https://cdn.magicpatterns.com/patterns/generated-images/8d0f2e33-58e9-4fcd-adbf-1885e71fd98c.jpg',
  sitePlan: 'https://cdn.magicpatterns.com/patterns/generated-images/ee143016-61d1-4304-8abc-ebc4922b593c.jpg',
  construction: 'https://cdn.magicpatterns.com/patterns/generated-images/93a4eeb9-aa0e-4420-b35e-b4b66f293e8e.jpg',
  interior: 'https://cdn.magicpatterns.com/patterns/generated-images/9d0f33a8-a7c5-4e7e-af34-c142476c58e7.jpg',
  abuja: 'https://cdn.magicpatterns.com/patterns/generated-images/910e013c-38bc-4b03-8b6b-c80cd1f2dafc.jpg',
  documents: 'https://cdn.magicpatterns.com/patterns/generated-images/54186db5-82cb-433a-8443-452274439b45.jpg',
  land: 'https://cdn.magicpatterns.com/patterns/generated-images/84c89257-fee9-41e8-944c-998233d3dde3.jpg',
  portrait1: 'https://cdn.magicpatterns.com/patterns/generated-images/48cf451e-2da9-424c-bcb9-cb54bcbdea28.jpg',
  portrait2: 'https://cdn.magicpatterns.com/patterns/generated-images/2eb1b4b4-7019-4dc1-b03a-d98c927f1265.jpg',
  portrait3: 'https://cdn.magicpatterns.com/patterns/generated-images/0ce0b524-8959-4e3e-bd19-d708d78e2637.jpg',
}

export const WHATSAPP_NUMBER = '+234 9110124673'
export const WHATSAPP = 'https://wa.me/2349110124673'
