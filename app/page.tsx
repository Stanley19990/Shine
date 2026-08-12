'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowDownRight, ArrowRight, ArrowUpRight as ArrowUpRightIcon, Check, Menu, X } from 'lucide-react'
import { officialLogoPath, routeLinks, ShineLogo } from '@/components/shine-logo'

const impactAreas = [
  ['People', 'Back leaders and communities with the agency to shape what comes next.', '01', '/what-we-do#focus-areas'],
  ['Ideas', 'Strengthen ideas that can move a community from need toward opportunity.', '02', '/what-we-do#approach'],
  ['Support', 'Bring practical help to the people closest to the work.', '03', '/partner#for-builders'],
  ['Investment', 'Connect patient capital to grounded, accountable progress.', '04', '/partner#for-funders'],
  ['Development', 'Build capability so momentum can keep moving after launch.', '05', '/our-work#portfolio'],
  ['Impact', 'Make learning visible and keep the work honest.', '06', '/what-we-do#impact'],
]

const process = [
  ['Identify', 'We listen first, mapping the people, place, and possibility already present.'],
  ['Empower', 'We put agency in the hands of local leaders and create room for ideas to grow.'],
  ['Invest', 'We bring a useful mix of capital, expertise, and patience to unlock action.'],
  ['Support', 'We stay close with practical partnership through the moments that matter.'],
  ['Measure', 'We make learning visible so decisions become sharper and more accountable.'],
  ['Scale', 'When something works, we help it travel without losing the context that made it work.'],
]

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="section-label"><span />{children}</p>
}

function ImageFrame({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return <div className={`image-frame ${className}`}><img src={src} alt={alt} loading="lazy" /></div>
}

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeProcess, setActiveProcess] = useState(0)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  function submitNewsletter(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (email.trim()) setSubscribed(true)
  }

  return (
    <main className="shine-site">
      <section className="hero" id="top">
        <div className="hero-image" aria-hidden="true" />
        <header className="site-header">
          <ShineLogo href="/" light />
          <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            {routeLinks.map(([item, href]) => <Link key={href} href={href} onClick={() => setMenuOpen(false)}>{item}</Link>)}
            <Link href="/contact#site-chat" onClick={() => setMenuOpen(false)}>Site chat</Link>
            <Link href="/partner#partnership-models" className="header-cta" onClick={() => setMenuOpen(false)}>Partner with us <UpRightIcon /></Link>
          </nav>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </header>
        <div className="hero-content shell">
          <img className="hero-brand-seal" src={officialLogoPath} alt="" aria-hidden="true" />
          <SectionLabel>People / Ideas / Possibility</SectionLabel>
          <h1>Empowering people.<br /><em>Building futures.</em><br />Transforming communities.</h1>
          <div className="hero-bottom">
            <p>SHINE connects community-rooted ideas with the support, relationships, and patient investment needed to become lasting progress.</p>
            <div className="hero-actions"><Link className="button button-gold" href="/our-work#portfolio">Explore our work <ArrowDownRight /></Link><Link className="text-link light" href="/about#purpose">Discover SHINE <ArrowRight /></Link></div>
          </div>
        </div>
        <Link className="scroll-cue" href="/about#purpose"><span>Explore SHINE</span><ArrowDownRight /></Link>
      </section>

      <section className="statement section-pad" id="about">
        <div className="shell statement-grid"><SectionLabel>Our point of view</SectionLabel><div><h2>Potential exists <em>everywhere.</em><br />Opportunity does not.</h2><p className="lead">The people closest to a challenge are often closest to its answer. SHINE connects their potential to the opportunity, capital, and long-term partnership needed to make change possible.</p><Link className="text-link" href="/what-we-do#approach">The SHINE approach <ArrowRight /></Link></div></div>
      </section>

      <section className="areas section-pad" id="what-we-do"><div className="shell"><div className="section-heading"><SectionLabel>What we move</SectionLabel><h2>From possibility<br /><em>to momentum.</em></h2></div><div className="areas-grid">{impactAreas.map(([title, copy, number, href]) => <Link href={href} className="area-item" key={title}><span className="area-number">{number}</span><div><h3>{title}</h3><p>{copy}</p></div><UpRightIcon /></Link>)}</div></div></section>

      <section className="intro section-pad"><div className="shell intro-grid"><ImageFrame src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1400&q=85" alt="Hands holding a seedling in rich soil" className="intro-photo" /><div className="intro-copy"><SectionLabel>The SHINE difference</SectionLabel><h2>Turn potential<br /><em>into impact.</em></h2><p>We are a platform for meaningful progress. We find the signal in the noise, bring the right people together, and stay in the work long enough to see what becomes possible.</p><div className="signature">S<span>H</span>I<span>N</span>E</div></div></div></section>

      <section className="feature section-pad" id="work"><div className="shell"><div className="feature-top"><SectionLabel>Featured work</SectionLabel><Link className="text-link" href="/our-work#portfolio">View all projects <ArrowRight /></Link></div><div className="feature-card"><ImageFrame src="https://images.unsplash.com/photo-1494386346843-e12284507169?auto=format&fit=crop&w=1800&q=85" alt="People gathered around a table planning community work" /><div className="feature-overlay"><span className="eyebrow">Featured pathway / Community portfolio</span><h2>Where good ideas<br /><em>find their footing.</em></h2><p>SHINE supports projects with the local trust, clear purpose, and practical structure needed to grow responsibly.</p><Link className="circle-arrow" href="/our-work#featured" aria-label="Read featured work"><UpRightIcon /></Link></div></div></div></section>

      <section className="stats section-pad"><div className="shell stats-grid"><SectionLabel>Impact, made visible</SectionLabel><div className="stats-content"><h2>The work is<br /><em>always human.</em></h2><p className="muted">Impact at SHINE is designed around evidence, accountability, and lived experience. Every number should tell a story, and every story should be treated with care.</p><div className="metric-row"><div><strong>6</strong><span>Focus areas</span></div><div><strong>3</strong><span>Partner routes</span></div><div><strong>1</strong><span>Long view</span></div></div><Link className="text-link light" href="/what-we-do#impact">How we track impact <ArrowRight /></Link></div></div></section>

      <section className="projects section-pad" id="projects"><div className="shell"><div className="section-heading row"><div><SectionLabel>Across places</SectionLabel><h2>Work that meets<br /><em>the moment.</em></h2></div><div className="rail-controls"><Link href="/stories#field-notes" aria-label="Read stories">Stories</Link><Link href="/our-work#portfolio" aria-label="View projects">Projects</Link></div></div><div className="project-rail"><article><Link href="/our-work#portfolio"><ImageFrame src="https://images.unsplash.com/photo-1472162072942-cd5147eb3902?auto=format&fit=crop&w=1000&q=85" alt="Children smiling outdoors" /><span>Community / Opportunity</span><h3>A place to begin again.</h3></Link></article><article><Link href="/partner#partnership-models"><ImageFrame src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1000&q=85" alt="Community members in conversation" /><span>Partnership / Trust</span><h3>Building with, not for.</h3></Link></article><article><Link href="/stories#field-notes"><ImageFrame src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1000&q=85" alt="Sunlit landscape and trees" /><span>Learning / Patience</span><h3>What grows from patience.</h3></Link></article></div></div></section>

      <section className="map-section section-pad"><div className="shell map-grid"><div><SectionLabel>Our horizon</SectionLabel><h2>Local roots.<br /><em>Global reach.</em></h2><p>SHINE is rooted in the belief that place matters. The platform is designed to connect local knowledge with wider relationships, resources, and learning.</p><Link className="text-link light" href="/partner#partnership-models">Talk to us about your place <ArrowRight /></Link></div><div className="map-graphic" role="img" aria-label="Abstract map-inspired network visualization"><div className="map-grid-lines" /><span className="node n1" /><span className="node n2" /><span className="node n3" /><span className="node n4" /><span className="node n5" /><span className="map-word">AFRICA<br /><i>and beyond</i></span></div></div></section>

      <section className="process section-pad" id="how-we-work"><div className="shell process-grid"><div className="process-intro"><SectionLabel>How SHINE works</SectionLabel><h2>Progress is<br /><em>a practice.</em></h2><p>A connected, considered process that keeps people and possibility at the centre.</p><Link className="text-link" href="/what-we-do#approach">See the full approach <ArrowRight /></Link></div><div className="process-steps"><div className="process-list">{process.map(([title], index) => <button key={title} type="button" className={activeProcess === index ? 'active' : ''} onClick={() => setActiveProcess(index)}><span>0{index + 1}</span>{title}<ArrowRight /></button>)}</div><div className="process-detail"><span className="process-kicker">0{activeProcess + 1} / 06</span><h3>{process[activeProcess][0]}</h3><p>{process[activeProcess][1]}</p><div className="progress-line"><i style={{ width: `${((activeProcess + 1) / process.length) * 100}%` }} /></div></div></div></div></section>

      <section className="stories section-pad" id="stories"><div className="shell"><div className="feature-top"><SectionLabel>From the field</SectionLabel><Link className="text-link" href="/stories#field-notes">All stories <ArrowRight /></Link></div><div className="stories-grid"><article className="story-large"><Link href="/stories#field-notes"><ImageFrame src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1400&q=85" alt="Young people standing together outdoors" /><span>Field notes / The people behind progress</span><h3>Listen closely.<br /><em>There is a future being built.</em></h3></Link></article><div className="story-list"><article><Link href="/stories#conversations"><span>01 / Journal</span><h3>What does it mean to invest in possibility?</h3><UpRightIcon /></Link></article><article><Link href="/what-we-do#approach"><span>02 / Conversation</span><h3>The wisdom of staying close to the work.</h3><UpRightIcon /></Link></article><article><Link href="/news#updates"><span>03 / Dispatch</span><h3>Notes from a changing landscape.</h3><UpRightIcon /></Link></article></div></div></div></section>

      <section className="partner section-pad" id="partner"><div className="shell partner-inner"><SectionLabel>Make something meaningful</SectionLabel><h2>Good change<br /><em>needs good company.</em></h2><p>Whether you have an idea, a resource, or a question, there is a place for you in this work.</p><div className="partner-actions"><Link className="button button-dark" href="/partner#partnership-models">Partner with SHINE <UpRightIcon /></Link><Link className="text-link" href="/contact#site-chat">Start a conversation <ArrowRight /></Link></div></div></section>

      <section className="newsletter section-pad" id="contact"><div className="shell newsletter-grid"><div><SectionLabel>Stay close</SectionLabel><h2>Notes on<br /><em>what is possible.</em></h2></div><div><p>Occasional letters from the people, ideas, and places moving us forward.</p>{subscribed ? <div className="success-message"><Check /> You are on the list. Thank you.</div> : <form onSubmit={submitNewsletter}><label className="sr-only" htmlFor="email">Your email address</label><input id="email" type="email" required placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} /><button type="submit" aria-label="Subscribe"><ArrowRight /></button></form>}<small>By subscribing, you agree to receive occasional updates from SHINE.</small><p className="newsletter-chat"><Link className="text-link" href="/contact#site-chat">Need a direct conversation? Use site chat <ArrowRight /></Link></p></div></div></section>

      <footer className="site-footer"><div className="shell footer-top"><ShineLogo href="/" light /><p>Empowering people.<br />Building futures.</p><div className="footer-links"><Link href="/about#purpose">About</Link><Link href="/what-we-do#focus-areas">What we do</Link><Link href="/our-work#portfolio">Our work</Link><Link href="/stories#field-notes">Stories</Link></div><div className="footer-social"><Link href="/contact#site-chat">Site chat</Link><Link href="/partner#partnership-models">Partner with us</Link><Link href="/news#updates">News & updates</Link></div></div><div className="shell footer-bottom"><span>Copyright 2026 SHINE.</span><span>Built for possibility.</span><Link href="#top">Back to top</Link></div></footer>
    </main>
  )
}

function UpRightIcon() { return <ArrowUpRightIcon size={16} /> }
