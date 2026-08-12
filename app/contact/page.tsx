import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ContactChat } from '@/components/contact-chat'
import { PageIntro, SiteFooter } from '@/components/site-shell'

export default function ContactPage() {
  return <main className="inner-page"><PageIntro eyebrow="Contact SHINE" title={<>Start a<br /><em>conversation.</em></>}>Have an idea, a question, a project, or a place where SHINE could add value? Choose the right pathway and send the team a clear first note.</PageIntro><section className="section-pad page-contact" id="pathways"><div className="shell contact-grid"><div><p className="section-label"><span />Find a pathway</p><h2>There is a place<br /><em>for your question.</em></h2><p className="lead">Each route leads to the part of the site that can help you move next.</p></div><div className="contact-paths"><Link href="/partner#partnership-models"><strong>Partnerships</strong><span>Explore working together <ArrowRight size={15} /></span></Link><Link href="/our-work#portfolio"><strong>Projects & ideas</strong><span>See where your work could fit <ArrowRight size={15} /></span></Link><Link href="/news#updates"><strong>Press & updates</strong><span>Follow SHINE news <ArrowRight size={15} /></span></Link><Link href="#site-chat"><strong>Site chat</strong><span>Send a focused message <ArrowRight size={15} /></span></Link></div></div></section><ContactChat /><SiteFooter /></main>
}
