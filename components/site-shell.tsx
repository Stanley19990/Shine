'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { ArrowMark, officialLogoPath, routeLinks, ShineLogo } from './shine-logo'

export function SiteHeader({ dark = false }: { dark?: boolean }) {
  const [open, setOpen] = useState(false)

  return <header className={`page-header ${dark ? 'page-header-dark' : ''}`}>
    <ShineLogo light={dark} />
    <nav className={`page-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
      {routeLinks.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
      <Link className="header-cta" href="/partner#partnership-models" onClick={() => setOpen(false)}>Partner with us <ArrowMark /></Link>
    </nav>
    <button className="page-menu" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button>
  </header>
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="shell footer-top"><ShineLogo light /><p>Empowering people.<br />Building futures.</p><div className="footer-links">{routeLinks.slice(0, 4).map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</div><div className="footer-social"><Link href="/contact#site-chat">Site chat</Link><Link href="/partner#partnership-models">Partner with us</Link><Link href="/news#updates">News & updates</Link></div></div><div className="shell footer-bottom"><span>Copyright 2026 SHINE.</span><span>Built for possibility.</span><Link href="/">Back to home</Link></div></footer>
}

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: React.ReactNode; children: React.ReactNode }) {
  return <section className="page-hero"><SiteHeader dark /><img className="page-hero-seal" src={officialLogoPath} alt="" aria-hidden="true" /><div className="shell page-hero-content"><p className="section-label"><span />{eyebrow}</p><h1>{title}</h1><p className="page-hero-copy">{children}</p></div></section>
}

export function CtaBand({ title = <>Good change<br /><em>needs good company.</em></>, href = '/contact#site-chat' }: { title?: React.ReactNode; href?: string }) {
  return <section className="partner section-pad"><div className="shell partner-inner"><p className="section-label"><span />Make something meaningful</p><h2>{title}</h2><p>Whether you have an idea, a resource, or a question, there is a place for you in this work.</p><div className="partner-actions"><Link className="button button-dark" href="/partner#partnership-models">Partner with SHINE <ArrowMark /></Link><Link className="text-link" href={href}>Start a conversation</Link></div></div></section>
}
