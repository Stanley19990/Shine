'use client'

import Link from 'next/link'

type ShineLogoProps = { href?: string; light?: boolean; compact?: boolean; className?: string }

export function ShineLogo({ href = '/', light = false, compact = false, className = '' }: ShineLogoProps) {
  const mark = <svg className={`shine-mark ${compact ? 'shine-mark-compact' : ''}`} viewBox="0 0 100 100" role="img" aria-labelledby="shine-logo-title" focusable="false">
    <title id="shine-logo-title">SHINE circular emblem with a radiant light</title>
    <defs>
      <filter id="shine-glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="3.5" /></filter>
      <radialGradient id="shine-light" cx="50%" cy="45%" r="58%"><stop offset="0" stopColor="#fff2bd" /><stop offset=".34" stopColor="var(--gold)" /><stop offset="1" stopColor="#b87937" /></radialGradient>
    </defs>
    <circle cx="50" cy="50" r="42" fill="none" stroke="var(--gold)" strokeWidth="5" opacity=".45" filter="url(#shine-glow)" />
    <path d="M50 8a42 42 0 1 1-18 80" fill="none" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" />
    <path d="M50 8a42 42 0 0 1 38 58" fill="none" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" />
    <path d="M81 75c5 3 8 6 11 11M77 82c4 4 5 7 7 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="50" cy="37" r="11" fill="url(#shine-light)" stroke="var(--gold)" strokeWidth="2" />
    <path d="M50 18v-7M34 22l-5-5M66 22l5-5M27 37h-7M73 37h7" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" />
    <path d="M17 73c10-4 18-10 24-18l9 6c-7 12-17 20-28 24M83 73c-10-4-18-10-24-18l-9 6c7 12 17 20 28 24" fill="currentColor" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    <path d="M25 82c8 1 16 5 24 10M75 82c-8 1-16 5-24 10" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
  </svg>
  const content = <span className={`shine-logo ${light ? 'shine-logo-light' : ''} ${className}`}><span className="shine-logo-mark">{mark}</span><span className="shine-logo-name">SHINE<span className="shine-logo-reg">R</span></span></span>

  return href ? <Link href={href} aria-label="SHINE home">{content}</Link> : content
}

export function ArrowMark() { return <span aria-hidden="true">-&gt;</span> }

export const routeLinks = [
  ['About', '/about'],
  ['What we do', '/what-we-do'],
  ['Our work', '/our-work'],
  ['Stories', '/stories'],
  ['News', '/news'],
] as const
