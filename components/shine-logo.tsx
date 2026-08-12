'use client'

import Link from 'next/link'

type ShineLogoProps = { href?: string; light?: boolean; compact?: boolean; className?: string }

export const officialLogoPath = '/shine-official-logo.png'

export function ShineLogo({ href = '/', light = false, compact = false, className = '' }: ShineLogoProps) {
  const content = <span className={`shine-logo ${light ? 'shine-logo-light' : ''} ${compact ? 'shine-logo-compact' : ''} ${className}`}>
    <span className="shine-logo-seal" aria-hidden="true"><img src={officialLogoPath} alt="" /></span>
    <span className="shine-logo-text"><span className="shine-logo-name">SHINE</span><span className="shine-logo-line">People. Ideas. Futures.</span></span>
  </span>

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
