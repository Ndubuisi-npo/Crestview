import React from 'react'
import { ArrowRight } from 'lucide-react'

const STEPS = [
  {
    title: 'Inspect live, on video',
    body: 'A Crestview agent walks the site with you on WhatsApp or Zoom — the plot beacons, the road, the neighbours’ gates. Recordings are yours to share with family.',
  },
  {
    title: 'Pay in pounds, dollars or naira',
    body: 'Transfer GBP, USD or CAD to our escrow account with Stanbic IBTC. We convert at the published rate on the day and send a dated receipt in both currencies.',
  },
  {
    title: 'Sign with legal support',
    body: 'Our conveyancing team prepares your contract, deed of assignment and survey. Use your own lawyer, or ours, and sign by DocuSign or at the Nigerian High Commission.',
  },
  {
    title: 'Receive your title and keys',
    body: 'Original documents are couriered by DHL or held in our vault. Keys go to you, a relative, or our property management team for letting.',
  },
]

const HOURS = [
  { city: 'London', hours: '8am – 7pm' },
  { city: 'Toronto · New York', hours: '6am – 2pm' },
  { city: 'Houston', hours: '5am – 1pm' },
]

export function Diaspora() {
  return (
    <section id="diaspora" className="scroll-mt-20 bg-paper">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:py-32">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-medium text-brass-dark">For Nigerians in the UK, US and Canada</p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-[44px] sm:leading-[1.1]">Buy at home without flying home</h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            Over 60% of our buyers live abroad. The process below is how a nurse in Manchester or an engineer in Calgary owns a Lekki home without a single trip.
          </p>

          <div className="mt-10 rounded-2xl bg-forest p-6 text-white">
            <p className="text-sm font-semibold">Our diaspora desk is open in your time zone</p>
            <ul className="mt-4 divide-y divide-white/10 text-sm">
              {HOURS.map((h) => (
                <li key={h.city} className="flex justify-between gap-4 py-2.5">
                  <span className="text-white/75">{h.city}</span>
                  <span className="whitespace-nowrap font-medium">{h.hours}</span>
                </li>
              ))}
            </ul>
            <a
              href="#booking"
              className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brass-light transition-colors duration-150 hover:text-white"
            >
              Book a video call
              <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        <ol className="relative">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative grid grid-cols-[auto_1fr] gap-x-6 pb-12 last:pb-0">
              <div className="flex flex-col items-center">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brass font-display text-base font-semibold text-brass-dark">
                  {i + 1}
                </span>
                {i < STEPS.length - 1 && <span className="mt-3 w-px flex-1 bg-line" />}
              </div>
              <div className="pt-2.5">
                <h3 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">{s.title}</h3>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
