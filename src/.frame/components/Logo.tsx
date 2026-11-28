import React from 'react'

/** A crest: a roofline chevron over a square plot. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden>
      <rect x="1" y="1" width="30" height="30" rx="7" fill="currentColor" />
      <path d="M8 15.5 16 9l8 6.5" stroke="#D9BF8C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11 23v-5.5h10V23" stroke="#FAF8F3" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
