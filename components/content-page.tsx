import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { CtaBand, PageIntro, SiteFooter } from './site-shell'

export type ContentPageProps = {
  eyebrow: string
  title: React.ReactNode
  intro: string
  sections: {
    id: string
    label?: string
    title: React.ReactNode
    copy: string
    items?: string[]
    ctaLabel: string
    ctaHref: string
  }[]
  cta?: React.ReactNode
  ctaHref?: string
}

export function ContentPage({ eyebrow, title, intro, sections, cta, ctaHref = '/contact#site-chat' }: ContentPageProps) {
  return <main className="inner-page"><PageIntro eyebrow={eyebrow} title={title}>{intro}</PageIntro><div className="page-sections">{sections.map((section, index) => <section id={section.id} className={`page-section section-pad ${index % 2 ? 'page-section-tint' : ''}`} key={section.id}><div className="shell page-section-grid"><p className="section-label"><span />{section.label || String(index + 1).padStart(2, '0')}</p><div><h2>{section.title}</h2><p className="lead">{section.copy}</p>{section.items && <ul className="page-list">{section.items.map(item => <li key={item}><Check size={16} />{item}</li>)}</ul>}<Link className="text-link" href={section.ctaHref}>{section.ctaLabel} <ArrowRight size={16} /></Link></div></div></section>)}</div><CtaBand title={cta} href={ctaHref} /><SiteFooter /></main>
}
