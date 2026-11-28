import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarCheck, ChevronDown, MapPin, Video } from 'lucide-react'

import { LISTINGS } from './data'

type Mode = 'virtual' | 'in-person'

export function Booking({ initialState = 'default' }: { initialState?: 'default' | 'submitted' }) {
  const [submitted, setSubmitted] = useState(initialState === 'submitted')
  const [sending, setSending] = useState(false)
  const [mode, setMode] = useState<Mode>('virtual')
  const [name, setName] = useState('Adaeze')

  useEffect(() => setSubmitted(initialState === 'submitted'), [initialState])

  return (
    <section id="booking" className="scroll-mt-20 border-t border-line bg-bone">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:py-32">
        <div>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-[44px] sm:leading-[1.1]">Book an inspection</h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            See the land, the road and the neighbourhood before you commit. Inspections are free, and our site buses leave the Lekki office at 10am every Saturday.
          </p>
          <div className="mt-10 space-y-6 border-t border-line pt-8">
            <div className="flex gap-4">
              <Video className="mt-0.5 h-5 w-5 shrink-0 text-forest" strokeWidth={1.75} />
              <div>
                <p className="font-semibold text-ink">Virtual inspection</p>
                <p className="mt-1 text-sm text-muted">45-minute live walk-through on WhatsApp video or Zoom, recorded for you.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-forest" strokeWidth={1.75} />
              <div>
                <p className="font-semibold text-ink">On-site visit</p>
                <p className="mt-1 text-sm text-muted">Free pick-up from our Lekki or Wuse II office, Monday to Saturday.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 ring-1 ring-line sm:p-10">
          <AnimatePresence mode="wait" initial={false}>
            {submitted ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="flex min-h-[420px] flex-col items-start justify-center"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-forest text-brass-light">
                  <CalendarCheck className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold text-ink sm:text-3xl">Thank you, {name.split(' ')[0] || 'there'}.</h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-muted">
                  Your {mode === 'virtual' ? 'virtual' : 'on-site'} inspection request is in. A Crestview advisor will confirm your slot on WhatsApp within two working hours, with the
                  estate’s C of O and survey plan attached.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-sm font-semibold text-forest underline decoration-brass underline-offset-4"
                >
                  Book another inspection
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                onSubmit={(e) => {
                  e.preventDefault()
                  setSending(true)
                  setTimeout(() => {
                    setSending(false)
                    setSubmitted(true)
                  }, 700)
                }}
                className="grid grid-cols-1 gap-5 sm:grid-cols-2"
              >
                <div className="sm:col-span-2">
                  <span className="text-sm font-medium text-ink">Inspection type</span>
                  <div className="mt-2 grid grid-cols-2 gap-1 rounded-xl bg-paper p-1">
                    {(
                      [
                        { id: 'virtual', label: 'Virtual', icon: Video },
                        { id: 'in-person', label: 'On-site', icon: MapPin },
                      ] as { id: Mode; label: string; icon: typeof Video }[]
                    ).map(({ id, label, icon: Icon }) => (
                      <button
                        type="button"
                        key={id}
                        onClick={() => setMode(id)}
                        className="relative flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold"
                      >
                        {mode === id && (
                          <motion.span layoutId="booking-mode" className="absolute inset-0 rounded-lg bg-white shadow-sm ring-1 ring-line" transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }} />
                        )}
                        <Icon className={`relative h-4 w-4 ${mode === id ? 'text-forest' : 'text-muted'}`} />
                        <span className={`relative ${mode === id ? 'text-ink' : 'text-muted'}`}>{label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <Field label="Full name" className="sm:col-span-2">
                  <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Adaeze Okonkwo" className={inputCls} />
                </Field>
                <Field label="Email">
                  <input required type="email" defaultValue="adaeze.okonkwo@nhs.net" className={inputCls} />
                </Field>
                <Field label="WhatsApp number">
                  <div className="flex">
                    <div className="relative">
                      <select defaultValue="+44" className={`${inputCls} w-[88px] appearance-none rounded-r-none border-r-0 pr-7`}>
                        <option>+44</option>
                        <option>+1</option>
                        <option>+234</option>
                        <option>+353</option>
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                    </div>
                    <input required type="tel" defaultValue="7700 900 412" className={`${inputCls} min-w-0 flex-1 rounded-l-none`} />
                  </div>
                </Field>
                <Field label="Property of interest" className="sm:col-span-2">
                  <div className="relative">
                    <select defaultValue="lekki-semi" className={`${inputCls} appearance-none pr-10`}>
                      {LISTINGS.map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.title} — {l.estate}
                        </option>
                      ))}
                      <option value="unsure">Not sure yet — advise me</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  </div>
                </Field>
                <Field label="Preferred date">
                  <input type="date" defaultValue="2024-12-07" className={inputCls} />
                </Field>
                <Field label="Your time zone">
                  <div className="relative">
                    <select defaultValue="London (GMT)" className={`${inputCls} appearance-none pr-10`}>
                      <option>Lagos (WAT)</option>
                      <option>London (GMT)</option>
                      <option>Toronto / New York (EST)</option>
                      <option>Houston (CST)</option>
                      <option>Calgary (MST)</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  </div>
                </Field>

                <button
                  type="submit"
                  disabled={sending}
                  className="mt-2 rounded-full bg-forest py-4 text-sm font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-forest-soft active:scale-[0.98] disabled:opacity-70 sm:col-span-2"
                >
                  {sending ? 'Sending request…' : mode === 'virtual' ? 'Request virtual inspection' : 'Request site visit'}
                </button>
                <p className="text-xs text-muted sm:col-span-2">We’ll only use your details to arrange this inspection. No mailing lists.</p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

const inputCls =
  'w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-muted/60 focus:border-forest focus:ring-4 focus:ring-forest/10'

function Field({ label, className = '', children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm font-medium text-ink">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  )
}
